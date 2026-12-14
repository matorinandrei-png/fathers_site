import {readFile,readdir,stat} from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';
const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
const root=`${base}/`;
async function files(dir){return (await Promise.all((await readdir(dir,{withFileTypes:true})).map(e=>e.isDirectory()?files(path.join(dir,e.name)):path.join(dir,e.name)))).flat()}
const manifest=JSON.parse(await readFile('out/manifest.webmanifest','utf8'));
assert.equal(manifest.scope,root);assert.equal(manifest.start_url,root);assert.equal(manifest.display,'standalone');
for(const icon of manifest.icons){assert.ok(icon.src.startsWith(root));assert.ok((await stat('out'+icon.src.slice(base.length))).size>0)}
const arts=JSON.parse(await readFile('lib/artworks.json','utf8'));
const rubPerEur=90;
const displayPrice=(art,lang)=>lang==='ru'&&art.price!==null?{price:Math.round(art.price*rubPerEur),currency:'RUB'}:{price:art.price,currency:art.currency};
const normalizeSpaces=s=>s.replace(/[\u00a0\u202f]/g,' ');
const statuses=new Set(['available','reserved','sold']);
for(const a of arts){
 assert.ok(statuses.has(a.status),`status ${a.slug}`);
 assert.equal(typeof a.currency,'string',`currency ${a.slug}`);
 assert.equal(a.currency.length,3,`currency code ${a.slug}`);
 assert.ok(a.price===null||(Number.isInteger(a.price)&&a.price>0),`price ${a.slug}`);
 if(a.price!==null)assert.ok(a.size,`size required for a priced work ${a.slug}`);
}
const languages=[['','ru','Андрей'],['en/','en','Andrey'],['fr/','fr','Œuvres'],['es/','es','Obras']];
const pages=languages.flatMap(([prefix,lang,marker])=>[
  `${prefix}index.html`,`${prefix}works/index.html`,`${prefix}thoughts/index.html`,`${prefix}studio/index.html`,...arts.map(a=>`${prefix}works/${a.slug}/index.html`),
].map(page=>({page,lang,marker})));
for(const {page,lang,marker} of pages){
 const html=await readFile('out/'+page,'utf8');assert.ok(html.includes(`<html lang="${lang}"`),`lang ${page}`);assert.ok(html.includes(marker),page);assert.ok(!html.includes('/api/inquiry'),page);
 assert.ok(html.includes('class="lang-switch"'),`language switch ${page}`);
 for(const label of ['RU','EN','FR','ES'])assert.ok(html.includes(`>${label}<`),`${label} switch ${page}`);
 for(const alternate of ['ru','en','fr','es'])assert.ok(new RegExp(`hreflang="${alternate}"`,'i').test(html),`hreflang ${alternate} ${page}`);
 assert.ok(!html.includes('Весной всё оживает'),`removed phrase ${page}`);
 for(const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)){
  const url=match[1].replaceAll('&amp;','&');if(!url.startsWith('/'))continue;
  assert.ok(url.startsWith(root)||url===base,`Incorrect base path: ${page}: ${url}`);
  const pathname=new URL(url,'https://example.test').pathname.slice(base.length);
  const target=pathname.endsWith('/')?pathname+'index.html':pathname;
  assert.ok((await stat('out'+target)).isFile(),`Missing ${url} from ${page}`);
 }
}
for(const a of arts)for(const img of a.images)assert.ok((await stat('out'+img)).size>0,img);
for(const a of arts)assert.ok((await stat(`out/art/og/${a.slug}.jpg`)).size>0,`open graph ${a.slug}`);
assert.ok((await stat('out/art/og/cover.jpg')).size>0,'open graph cover');
// Canonical URLs, hreflang and social cards must be absolute and language-aware.
const origin=(process.env.NEXT_PUBLIC_SITE_URL||'').replace(/\/+$/,'')||(base?'https://mohoinad.github.io':'https://andrei-matorin.art');
for(const {page,lang} of pages){
 const html=await readFile('out/'+page,'utf8');
 const canonical=html.match(/<link rel="canonical" href="([^"]+)"/);
 assert.ok(canonical,`canonical ${page}`);
 assert.equal(canonical[1],`${origin}${root}${page.replace(/index\.html$/,'')}`,`canonical ${page}`);
 const ogImage=html.match(/<meta property="og:image" content="([^"]+)"/);
 assert.ok(ogImage,`og:image ${page}`);
 assert.ok(ogImage[1].startsWith(origin+root),`og:image absolute ${page}`);
 assert.ok(html.includes('<meta property="og:locale"'),`og:locale ${page}`);
 assert.ok(html.includes(`<meta property="og:locale" content="${lang==='ru'?'ru_RU':lang==='en'?'en_US':lang==='fr'?'fr_FR':'es_ES'}"/>`),`og:locale value ${page}`);
 assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image"'),`twitter card ${page}`);
 const alternates=[...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi)];
 assert.equal(alternates.length,5,`hreflang count ${page}`);
 for(const [,code,href] of alternates)assert.ok(href.startsWith(origin+root),`hreflang absolute ${code} ${page}`);
 assert.ok(html.includes('application/ld+json'),`json-ld ${page}`);
 assert.ok(html.includes('"@type":"Person"'),`artist json-ld ${page}`);
 assert.ok(html.includes('"@type":"WebSite"'),`website json-ld ${page}`);
 if(lang==='ru')assert.ok(!html.includes('€'),`no euro prices on RU page ${page}`);

 const art=arts.find(a=>page.endsWith(`works/${a.slug}/index.html`));
 if(art){
  assert.ok(html.includes('"@type":"VisualArtwork"'),`artwork json-ld ${page}`);
  assert.ok(html.includes('"@type":"BreadcrumbList"'),`breadcrumb json-ld ${page}`);
  assert.equal(ogImage[1],`${origin}${root}art/og/${art.slug}.jpg`,`artwork og:image ${page}`);
  const ldBlocks=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
  const artwork=ldBlocks.flatMap(block=>block['@graph']??[block]).find(node=>node['@type']==='VisualArtwork');
  assert.ok(artwork,`artwork node ${page}`);
  assert.equal(artwork.offers?.['@type'],'Offer',`offer json-ld ${page}`);
  assert.equal(artwork.offers.availability,`https://schema.org/${art.status==='sold'?'SoldOut':art.status==='reserved'?'LimitedAvailability':'InStock'}`,`offer availability ${page}`);
  const expected=displayPrice(art,lang);
  if(art.status==='available'&&art.price!==null){assert.equal(artwork.offers.price,expected.price,`offer price ${page}`);assert.equal(artwork.offers.priceCurrency,expected.currency,`offer currency ${page}`);assert.ok(html.includes('class="purchase-price"'),`price block ${page}`)}
  else{assert.ok(!('price' in artwork.offers),`price hidden for ${art.slug}`);assert.ok(!html.includes('class="purchase-price"'),`no price block ${page}`)}
  if(lang==='ru'){
   assert.ok(!html.includes('€'),`no euro prices on RU page ${page}`);
   if(art.status==='available'&&art.price!==null){
    const formatted=normalizeSpaces(new Intl.NumberFormat('ru-RU',{style:'currency',currency:'RUB',minimumFractionDigits:0,maximumFractionDigits:0}).format(expected.price));
    assert.ok(normalizeSpaces(html).includes(formatted),`ruble price ${formatted} on ${page}`);
   }
  }
 }
 if(page.endsWith('works/index.html'))assert.ok(html.includes('"@type":"CollectionPage"'),`collection json-ld ${page}`);
 if(page.endsWith('studio/index.html'))assert.ok(html.includes('"@type":"AboutPage"'),`about json-ld ${page}`);
}
// sitemap.xml and robots.txt are generated metadata routes for the static export.
const sitemap=await readFile('out/sitemap.xml','utf8');
for(const prefix of ['','en/','fr/','es/']){
 assert.ok(sitemap.includes(`<loc>${origin}${root}${prefix}</loc>`),`sitemap home ${prefix}`);
 assert.ok(sitemap.includes(`<loc>${origin}${root}${prefix}works/</loc>`),`sitemap works ${prefix}`);
 for(const a of arts)assert.ok(sitemap.includes(`<loc>${origin}${root}${prefix}works/${a.slug}/</loc>`),`sitemap ${prefix}${a.slug}`);
}
assert.ok(sitemap.includes(`<image:loc>${origin}${root}art/awakening-0.webp</image:loc>`),'sitemap image');
assert.ok(sitemap.includes('hreflang="x-default"'),'sitemap x-default');
const robots=await readFile('out/robots.txt','utf8');
assert.ok(robots.includes('User-Agent: *'),'robots user agent');
assert.ok(robots.includes(`Sitemap: ${origin}${root}sitemap.xml`),'robots sitemap');
assert.ok(robots.includes(`Host: ${origin}`),'robots host');
const sw=await readFile('out/sw.js','utf8');assert.ok(!sw.includes('= BUILD_CONFIG;'));assert.ok(sw.includes('skipWaiting'));assert.ok(sw.includes('addAll'));
assert.ok((await stat('out/offline.html')).size>0);await stat('out/.nojekyll');
const htmlFiles=(await files('out')).filter(p=>p.endsWith('.html')).length;
console.log(`Static export passed: ${htmlFiles} HTML files, ${arts.length} works in 4 languages, scoped assets and links, PWA manifest/icons/worker, no API dependency. Base path: ${root}`);
