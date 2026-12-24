/**
 * Fetch cover frames for Facebook videos that have no `poster` yet.
 *
 * Some reels are only visible inside Sri Lanka, so this has to run on a
 * computer there. It opens each video in your own Microsoft Edge (or Chrome),
 * reads the cover image Facebook gives the page, saves it as a small WebP in
 * public/portfolio/hospitality/, and adds `poster: …` to src/data/portfolio.ts.
 *
 *   npm run grab-covers            no login, for reels that are public
 *   npm run grab-covers -- --login logs in to Facebook once (in a window that opens),
 *                                  then screenshots each video frame. For reels that
 *                                  only logged-in viewers can see (e.g. age limits).
 *
 * The login is kept in .fb-profile/ on this computer only (git ignores it).
 * Nothing is changed for a video whose cover can't be found.
 * Set CHROME_PATH to use a specific browser.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import readline from 'node:readline/promises';
import { chromium } from 'playwright-core';

const DATA = 'src/data/portfolio.ts';
const LOGIN = process.argv.includes('--login');
const PROFILE = '.fb-profile';
const OUT_DIR = 'public/portfolio/hospitality';
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 Edg/131.0';

// Facebook video entries with no poster, e.g. { url: 'https://www.facebook.com/reel/123', orientation: 'vertical' }
const ENTRY = /\{ url: '(https:\/\/www\.facebook\.com\/[^']+)', orientation: '(vertical|horizontal)' \}/g;

const fileId = (url) => {
  const u = new URL(url);
  const id = u.pathname.match(/\/reel\/(\d+)/)?.[1] ?? u.searchParams.get('story_fbid') ?? u.pathname.split('/').filter(Boolean).pop();
  return `fb-${id}`;
};

const browserOptions = () =>
  process.env.CHROME_PATH ? [{ executablePath: process.env.CHROME_PATH }] : [{ channel: 'msedge' }, { channel: 'chrome' }];

/** A browser context: a fresh one, or (with --login) a saved profile you log in to once. */
async function open(hidden = false) {
  const headless = hidden || !LOGIN || process.env.FB_HEADLESS === '1';
  for (const opts of browserOptions()) {
    try {
      if (LOGIN)
        return await chromium.launchPersistentContext(PROFILE, { headless, viewport: { width: 1280, height: 900 }, locale: 'en-US', ...opts });
      const browser = await chromium.launch({ headless, ...opts });
      const ctx = await browser.newContext({ userAgent: UA, locale: 'en-US', viewport: { width: 1280, height: 900 } });
      return ctx;
    } catch (e) {
      if (String(e).includes('ProcessSingleton') || String(e).includes('already in use'))
        throw new Error('The browser profile is in use. Close the window from the last run and try again.');
    }
  }
  throw new Error('Could not start Microsoft Edge or Google Chrome. Install one, or set CHROME_PATH to a browser.');
}

async function ensureLoggedIn(ctx) {
  const page = ctx.pages()[0] ?? (await ctx.newPage());
  await page.goto('https://www.facebook.com/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(2000);
  const loggedOut = async () => (await page.locator('input[name="email"], input[name="pass"]').count()) > 0;
  if (await loggedOut()) {
    console.log('Log in to Facebook in the browser window that just opened.');
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    await rl.question('When you can see your Facebook feed, come back here and press Enter… ');
    rl.close();
  }
  console.log('Logged in. Closing the login window and fetching covers in the background…\n');
}

/** Cover image: Facebook's own cover if the page gives one, else a screenshot of the video frame. */
async function coverFor(ctx, url) {
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(3500);
    const og = process.env.FORCE_SHOT === '1' ? null : await page.evaluate(() => document.querySelector('meta[property="og:image"]')?.content ?? null);
    if (og) {
      const res = await ctx.request.get(og);
      if (res.ok()) return Buffer.from(await res.body());
    }
    // Screenshot the biggest video on the page, paused on an early frame.
    await page.waitForSelector('video', { timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(1500);
    const box = await page.evaluate(async () => {
      const vids = [...document.querySelectorAll('video')].filter((v) => v.getBoundingClientRect().width > 150);
      const v = vids.sort((a, b) => b.getBoundingClientRect().width * b.getBoundingClientRect().height - a.getBoundingClientRect().width * a.getBoundingClientRect().height)[0];
      if (!v) return null;
      v.muted = true;
      v.pause();
      if (v.readyState < 2) await new Promise((r) => { v.addEventListener('loadeddata', r, { once: true }); setTimeout(r, 6000); });
      if (v.duration > 2) {
        v.currentTime = Math.min(1.5, v.duration / 3);
        await new Promise((r) => { v.addEventListener('seeked', r, { once: true }); setTimeout(r, 4000); });
      }
      v.scrollIntoView({ block: 'center' });
      const r = v.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height };
    });
    if (!box || box.width < 150) return null;
    await page.mouse.move(0, 0); // keep Facebook's player controls hidden
    await page.waitForTimeout(800);
    // Leave out Facebook's caption bar (page name, post text) at the bottom and the corner icon at the top.
    const clip = { x: box.x, y: box.y + box.height * 0.04, width: box.width, height: box.height * 0.76 };
    return await page.screenshot({ clip, type: 'png' });
  } catch {
    return null;
  } finally {
    await page.close();
  }
}

let src = fs.readFileSync(DATA, 'utf8');
const todo = [...src.matchAll(ENTRY)].map((m) => ({ text: m[0], url: m[1], orientation: m[2] }));
if (!todo.length) {
  console.log('Every Facebook video already has a cover. Nothing to do.');
  process.exit(0);
}

console.log(`Looking for ${todo.length} cover${todo.length > 1 ? 's' : ''}…\n`);
fs.mkdirSync(OUT_DIR, { recursive: true });
const watch = (c) => (c.on('close', () => (c.closed = true)), c);
let ctx = watch(await open());
if (LOGIN && process.env.FB_HEADLESS !== '1') {
  await ensureLoggedIn(ctx);
  // The login is saved in the profile: carry on in a hidden browser, so closing the window can't stop the run.
  await ctx.close().catch(() => {});
  ctx = watch(await open(true));
}
let done = 0;
for (const [i, v] of todo.entries()) {
  const label = `${String(i + 1).padStart(2)}/${todo.length}  ${v.url}`;
  let buf = await coverFor(ctx, v.url).catch(() => null);
  if (buf === null && ctx.closed) {
    // The browser went away: start it again and retry this video once.
    await ctx.close().catch(() => {});
    ctx = watch(await open(true));
    buf = await coverFor(ctx, v.url).catch(() => null);
  }
  if (!buf) {
    console.log(`  ✗ ${label}  (no cover found)`);
    continue;
  }
  const name = fileId(v.url);
  await sharp(buf).resize({ width: 480, withoutEnlargement: true }).webp({ quality: 74 }).toFile(path.join(OUT_DIR, `${name}.webp`));
  const poster = `/portfolio/hospitality/${name}.webp`;
  src = src.replace(v.text, `{ url: '${v.url}', orientation: '${v.orientation}', poster: '${poster}' }`);
  // The "no cover available" note above the entry no longer applies.
  src = src.replace(
    new RegExp(`      // Limited to viewers in Sri Lanka / logged in to Facebook: no cover available\\.\\r?\\n(?=      \\{ url: '${v.url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}')`),
    ''
  );
  done++;
  fs.writeFileSync(DATA, src); // save as we go
  console.log(`  ✓ ${label}`);
  await new Promise((r) => setTimeout(r, 1500));
}
await ctx.close().catch(() => {});
fs.writeFileSync(DATA, src);

console.log(`\n${done} of ${todo.length} covers added.`);
if (done) console.log('Next: git add -A, git commit -m "Add video covers", git push origin claude/hopeful-brahmagupta-erpnb0');
if (done < todo.length)
  console.log(LOGIN ? 'For any ✗ above, open the link in your browser to check it still plays.' : 'For the ✗ above, try: npm run grab-covers -- --login');
