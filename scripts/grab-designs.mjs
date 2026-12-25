/**
 * Add the Facebook design posts listed in scripts/pending-designs.json to the
 * Graphic Design tab. Some posts only show to people logged in to Facebook, so
 * this uses the same saved login as `npm run grab-covers -- --login`
 * (kept in .fb-profile/ on this computer, never committed).
 *
 *   npm run grab-designs
 *
 * Each image is saved as public/portfolio/design/<id>.webp (+ -thumb.webp),
 * added to `designs` in src/data/portfolio.ts and removed from the pending list.
 * Set the "category" of an entry first if it isn't a social media post
 * (social-media, posters-flyers, branding, banners, menus, other).
 */
import fs from 'node:fs';
import readline from 'node:readline/promises';
import sharp from 'sharp';
import { chromium } from 'playwright-core';

const DATA = 'src/data/portfolio.ts';
const PENDING = 'scripts/pending-designs.json';
const OUT = 'public/portfolio/design';
const PROFILE = '.fb-profile';
const ALT = { 'social-media': 'Social media post design', 'posters-flyers': 'Poster design', branding: 'Branding design', banners: 'Banner design', menus: 'Menu design', other: 'Graphic design' };

const pending = JSON.parse(fs.readFileSync(PENDING, 'utf8'));
if (!pending.length) {
  console.log('No designs are waiting. Nothing to do.');
  process.exit(0);
}

async function open(headless) {
  const tries = process.env.CHROME_PATH ? [{ executablePath: process.env.CHROME_PATH }] : [{ channel: 'msedge' }, { channel: 'chrome' }];
  for (const opts of tries) {
    try {
      return await chromium.launchPersistentContext(PROFILE, { headless, viewport: { width: 1280, height: 1000 }, locale: 'en-US', ...opts });
    } catch (e) {
      if (/ProcessSingleton|already in use/.test(String(e))) throw new Error('The browser profile is in use. Close any Edge window from the last run and try again.');
    }
  }
  throw new Error('Could not start Microsoft Edge or Google Chrome. Install one, or set CHROME_PATH to a browser.');
}

// Log in once if needed (the login from grab-covers is reused), then work in a hidden browser.
let ctx = await open(process.env.FB_HEADLESS === '1');
if (process.env.FB_HEADLESS !== '1') {
  const page = ctx.pages()[0] ?? (await ctx.newPage());
  await page.goto('https://www.facebook.com/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(2000);
  if ((await page.locator('input[name="email"], input[name="pass"]').count()) > 0) {
    console.log('Log in to Facebook in the browser window that just opened.');
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    await rl.question('When you can see your Facebook feed, come back here and press Enter… ');
    rl.close();
  }
  await ctx.close().catch(() => {});
  ctx = await open(true);
}
console.log(`Fetching ${pending.length} design${pending.length > 1 ? 's' : ''}…\n`);

/** The largest Facebook image on the post's page (or its embed, for public posts). */
async function imageFor(item) {
  if (item.image) return item.image;
  const page = await ctx.newPage();
  try {
    const biggest = () =>
      page.evaluate(() => {
        const og = document.querySelector('meta[property="og:image"]')?.content;
        const imgs = [...document.images].filter((i) => i.src.includes('fbcdn') && i.naturalWidth > 250).sort((a, b) => b.naturalWidth * b.naturalHeight - a.naturalWidth * a.naturalHeight);
        return imgs[0]?.src || og || null;
      });
    await page.goto(item.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(4000);
    let src = await biggest();
    if (!src) {
      await page.goto(`https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(item.url)}&show_text=false&width=750`, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await page.waitForTimeout(3000);
      src = await biggest();
    }
    return src;
  } finally {
    await page.close().catch(() => {});
  }
}

fs.mkdirSync(OUT, { recursive: true });
let src = fs.readFileSync(DATA, 'utf8');
const left = [];
let done = 0;
for (const [n, item] of pending.entries()) {
  const label = `${String(n + 1).padStart(2)}/${pending.length}  ${item.id}`;
  try {
    const url = await imageFor(item);
    const res = url && (await ctx.request.get(url));
    if (!res || !res.ok()) throw new Error('no image found');
    const buf = Buffer.from(await res.body());
    const full = await sharp(buf).resize({ width: 1440, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer({ resolveWithObject: true });
    fs.writeFileSync(`${OUT}/${item.id}.webp`, full.data);
    await sharp(buf).resize({ width: 360, withoutEnlargement: true }).webp({ quality: 74 }).toFile(`${OUT}/${item.id}-thumb.webp`);
    const cat = item.category || 'social-media';
    const entry = `  { id: '${item.id}', category: '${cat}', image: { src: '/portfolio/design/${item.id}.webp', thumb: '/portfolio/design/${item.id}-thumb.webp', alt: '${ALT[cat] ?? ALT.other}', width: ${full.info.width}, height: ${full.info.height} } },`;
    // Append to the end of the designs list.
    src = src.replace(/(export const designs: DesignItem\[\] = \[\r?\n[\s\S]*?)(\r?\n\];)/, (m, a, b) => (a.includes(`id: '${item.id}'`) ? m : `${a}\n${entry}${b}`));
    fs.writeFileSync(DATA, src);
    done++;
    console.log(`  ✓ ${label}  ${full.info.width}x${full.info.height}`);
  } catch (e) {
    left.push(item);
    console.log(`  ✗ ${label}  (${e.message || e})`);
    if (ctx.closed) ctx = await open(true);
  }
}
await ctx.close().catch(() => {});
fs.writeFileSync(PENDING, JSON.stringify(left, null, 1) + '\n');

console.log(`\n${done} of ${pending.length} designs added.`);
if (done) console.log('Next: git add -A, git commit -m "Add design images", git push origin claude/hopeful-brahmagupta-erpnb0');
if (left.length) console.log('The ✗ ones are still in scripts/pending-designs.json: open their links to check they still exist.');
