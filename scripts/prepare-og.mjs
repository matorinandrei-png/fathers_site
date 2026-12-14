import sharp from 'sharp';
import { mkdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

// Builds 1200×630 Open Graph / Twitter / Pinterest covers from the published
// WebP paintings: one per artwork plus a cover for the site itself. The paper
// background matches the site so the painting sits on the same surface.
const width = 1200;
const height = 630;
const padding = 48;
const outDir = 'public/art/og';
const artworks = JSON.parse(await readFile('lib/artworks.json', 'utf8'));

await mkdir(outDir, { recursive: true });

async function render(source, name) {
  const art = await sharp(source)
    .rotate()
    .resize({ width: width - padding * 2, height: height - padding * 2, fit: 'inside', withoutEnlargement: true })
    .toBuffer();
  const { width: artWidth, height: artHeight } = await sharp(art).metadata();
  const left = Math.round((width - artWidth) / 2);
  const top = Math.round((height - artHeight) / 2);
  const dest = path.join(outDir, name);
  await sharp({ create: { width, height, channels: 3, background: '#fafaf9' } })
    .composite([{ input: art, left, top }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(dest);
  console.log(`${name} ${Math.round((await stat(dest)).size / 1024)} KB`);
}

for (const art of artworks) {
  await render(`public${art.images[0]}`, `${art.slug}.jpg`);
}
const cover = artworks.find(art => art.slug === 'awakening') ?? artworks[0];
await render(`public${cover.images[0]}`, 'cover.jpg');
console.log(`Open Graph covers written to ${outDir}: ${artworks.length} artworks + site cover.`);
