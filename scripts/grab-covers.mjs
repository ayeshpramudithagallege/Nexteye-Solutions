/**
 * Fetch cover frames for Facebook videos that have no `poster` yet.
 *
 * Some reels are only visible inside Sri Lanka, so this has to run on a
 * computer there. It opens each video in your own Microsoft Edge (or Chrome),
 * reads the cover image Facebook gives the page, saves it as a small WebP in
 * public/portfolio/hospitality/, and adds `poster: …` to src/data/portfolio.ts.
 *
 *   npm run grab-covers
 *
 * Nothing is changed for a video whose cover can't be found.
 * Set CHROME_PATH to use a specific browser.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { chromium } from 'playwright-core';

const DATA = 'src/data/portfolio.ts';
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

async function launch() {
  const tries = process.env.CHROME_PATH
    ? [{ executablePath: process.env.CHROME_PATH }]
    : [{ channel: 'msedge' }, { channel: 'chrome' }];
  for (const opts of tries) {
    try {
      return await chromium.launch({ headless: true, ...opts });
    } catch {
      /* try the next browser */
    }
  }
  throw new Error('Could not start Microsoft Edge or Google Chrome. Install one, or set CHROME_PATH to a browser.');
}

async function coverFor(browser, url) {
  const ctx = await browser.newContext({ userAgent: UA, locale: 'en-US' });
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(1500);
    let img = await page.evaluate(() => document.querySelector('meta[property="og:image"]')?.content ?? null);
    if (!img) {
      // Facebook's video embed shows a poster frame for videos the page itself hides.
      await page.goto(`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(page.url())}&show_text=false`, {
        waitUntil: 'domcontentloaded',
        timeout: 45000,
      });
      await page.waitForTimeout(2500);
      img = await page.evaluate(
        () =>
          document.querySelector('video')?.poster ||
          [...document.querySelectorAll('img')].map((i) => i.src).find((s) => s.includes('fbcdn')) ||
          null
      );
    }
    if (!img) return null;
    const res = await ctx.request.get(img);
    return res.ok() ? Buffer.from(await res.body()) : null;
  } catch {
    return null;
  } finally {
    await ctx.close();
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
const browser = await launch();
let done = 0;
for (const [i, v] of todo.entries()) {
  const label = `${String(i + 1).padStart(2)}/${todo.length}  ${v.url}`;
  const buf = await coverFor(browser, v.url);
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
    `      // Limited to viewers in Sri Lanka / logged in to Facebook: no cover available.\n      { url: '${v.url}'`,
    `      { url: '${v.url}'`
  );
  done++;
  console.log(`  ✓ ${label}`);
  await new Promise((r) => setTimeout(r, 1500));
}
await browser.close();
fs.writeFileSync(DATA, src);

console.log(`\n${done} of ${todo.length} covers added.`);
if (done) console.log('Next: git add -A, git commit -m "Add video covers", git push origin claude/hopeful-brahmagupta-erpnb0');
if (done < todo.length) console.log('For any ✗ above, open the link in your browser to check it still plays.');
