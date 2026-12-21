/**
 * Resize portfolio photos for the web.
 *
 *   1. Put original photos in  media/<folder>/  (e.g. media/chill-cafe/IMG_0412.jpg)
 *   2. Run  npm run optimize-images
 *   3. Optimised files appear in  public/portfolio/<folder>/  as
 *        <name>.webp        (max 1800px, for the lightbox)
 *        <name>-thumb.webp  (max 640px, for grids)
 *   4. Copy the printed snippet into src/data/portfolio.ts and write the alt text.
 *
 * The media/ folder is git-ignored so large originals stay out of the repo.
 */
import { readdir, mkdir, stat } from 'node:fs/promises';
import { join, parse, relative } from 'node:path';
import sharp from 'sharp';

const SRC = 'media';
const OUT = 'public/portfolio';
const exts = /\.(jpe?g|png|webp|heic|tiff?)$/i;

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (exts.test(e.name)) yield p;
  }
}

try {
  await stat(SRC);
} catch {
  console.log(`No "${SRC}/" folder found. Create it and add photos in sub-folders, e.g. ${SRC}/chill-cafe/photo.jpg`);
  process.exit(0);
}

const byFolder = new Map();
for await (const file of walk(SRC)) {
  const rel = relative(SRC, file);
  const { dir, name } = parse(rel);
  const outDir = join(OUT, dir);
  await mkdir(outDir, { recursive: true });
  const base = sharp(file).rotate(); // respect camera orientation
  const full = await base.clone().resize({ width: 1800, height: 1800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toFile(join(outDir, `${name}.webp`));
  await base.clone().resize({ width: 640, height: 640, fit: 'inside', withoutEnlargement: true }).webp({ quality: 72 }).toFile(join(outDir, `${name}-thumb.webp`));
  const url = `/portfolio/${dir ? dir.replaceAll('\\', '/') + '/' : ''}${name}`;
  if (!byFolder.has(dir)) byFolder.set(dir, []);
  byFolder.get(dir).push(`{ src: '${url}.webp', thumb: '${url}-thumb.webp', alt: 'TODO: describe photo', width: ${full.width}, height: ${full.height} },`);
  console.log(`✓ ${rel}  →  ${url}.webp (${full.width}×${full.height})`);
}

for (const [dir, lines] of byFolder) {
  console.log(`\n// ${dir || '(root)'}: paste into the matching entry's images: [ … ]\n${lines.join('\n')}`);
}
