import { readFileSync } from 'node:fs';

const arts = JSON.parse(readFileSync('lib/artworks.json', 'utf8'));
const rateArg = process.argv.find((arg) => arg.startsWith('--rate='));
const rate = rateArg ? Number(rateArg.split('=')[1]) : 28;

// Small canvases carry more cost per dm²; large canvases get a modest volume
// discount. This keeps the ladder close to the market comparables.
function tierFactor(area) {
  if (area <= 15) return 1.2;
  if (area <= 27) return 1;
  return 0.9;
}

if (!Number.isFinite(rate) || rate <= 0) {
  console.error('Usage: npm run price:report -- --rate=28');
  process.exit(1);
}

// Canvas dimensions are stored in centimetres. 1 dm² = 100 cm².
function areaDm2(size) {
  if (!size) return null;
  const sides = [...size.matchAll(/(\d+(?:[.,]\d+)?)\s*[×x]\s*(\d+(?:[.,]\d+)?)/g)];
  if (!sides.length) return null;
  const canvases = /два|two|deux|dos/i.test(size) ? 2 : 1;
  const area = sides.reduce((sum, [, width, height]) => {
    return sum + (Number(width.replace(',', '.')) * Number(height.replace(',', '.'))) / 100;
  }, 0);
  return area * canvases;
}

const rows = arts.map((art) => {
  const area = areaDm2(art.size);
  const current = typeof art.price === 'number' ? art.price : null;
  return {
    slug: art.slug,
    size: art.size ?? '—',
    area: area === null ? '—' : area.toFixed(0),
    price: current === null ? 'on request' : `${current} ${art.currency}`,
    rate: current !== null && area ? (current / area).toFixed(1) : '—',
    factor: area === null ? '—' : tierFactor(area).toFixed(1),
    atRate: area === null ? '—' : `${Math.round((area * rate * tierFactor(area)) / 10) * 10} ${art.currency}`,
    status: art.status,
  };
});

console.table(rows);

const priced = arts
  .map((art) => ({ art, area: areaDm2(art.size) }))
  .filter(({ art, area }) => typeof art.price === 'number' && area)
  .map(({ art, area }) => art.price / area)
  .sort((a, b) => a - b);

if (priced.length) {
  const middle = Math.floor(priced.length / 2);
  const median = priced.length % 2 ? priced[middle] : (priced[middle - 1] + priced[middle]) / 2;
  console.log(`\nPriced works: ${priced.length} / ${arts.length}`);
  console.log(`Median catalogue rate (this catalogue, not market): ${median.toFixed(1)} EUR/dm²`);
  console.log(`Base rate (--rate): ${rate} EUR/dm²`);
  console.log('Tier factors: A <=15 dm² ×1.2, B 15–27 dm² ×1.0, C >27 dm² ×0.9');
  console.log(`Rate corridor in the catalogue: ${priced[0].toFixed(1)}–${priced[priced.length - 1].toFixed(1)} EUR/dm²`);
}

const missing = arts.filter((art) => typeof art.price !== 'number');
if (missing.length) {
  console.log(`\nPrice on request (no confirmed size or price): ${missing.map((art) => art.slug).join(', ')}`);
}
