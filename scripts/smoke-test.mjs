import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const build=JSON.parse(await readFile(new URL('../.next/static-site.json',import.meta.url),'utf8'));
const base=process.env.TEST_BASE_URL||('http://localhost:3000'+build.basePath);
const arts=JSON.parse(await readFile(new URL('../lib/artworks.json',import.meta.url),'utf8'));
const localeRoutes=[
  ['', 'ru', 'Андрей'],
  ['/en', 'en', 'Andrey'],
  ['/fr', 'fr', 'Œuvres'],
  ['/es', 'es', 'Obras'],
];
const routes=localeRoutes.flatMap(([prefix,,marker])=>[
  '/','/works','/works?series=flowers','/thoughts','/studio',...arts.map(a=>'/works/'+a.slug),
].map(path=>({path:prefix+path,marker})));
for(const {path,marker} of routes){const res=await fetch(base+path);assert.equal(res.status,200,path);assert.ok((await res.text()).includes(marker),path)}
assert.equal((await fetch(base+'/works/does-not-exist')).status,404);
assert.equal((await fetch(base+'/en/works/does-not-exist')).status,404);
assert.equal((await fetch(base+'/fr/works/does-not-exist')).status,404);
assert.equal((await fetch(base+'/es/works/does-not-exist')).status,404);
let count=0;
for(const a of arts)for(const img of a.images){assert.equal((await fetch(base+img,{method:'HEAD'})).status,200,img);count++}
assert.equal((await fetch(base+'/api/inquiry',{method:'POST'})).status,404,'static host has no API');
for(const page of ['/works','/en/works','/fr/works','/es/works']){const html=await (await fetch(base+page)).text();assert.ok(!html.includes('/_next/image?'),'catalog serves prepared images directly')}
console.log(`Passed: ${routes.length} pages in 4 languages, 404, ${count} artwork photos, direct image delivery, no server API.`);
