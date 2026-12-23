// Downloads images from Wikimedia Commons one at a time, slowly, identified with the project's web address.
//   node bajar.mjs            (resumes where it stopped)
import fs from 'node:fs';
const UA = {'User-Agent': 'TreeOfEurope/13.0 (https://www.treeofeurope.eu/)'};
const GAP = 8000, MAX_PEOPLE = 220, wait = ms => new Promise(r => setTimeout(r, ms));
let refused = 0;
async function get(url) {
  for (let i = 0; i < 4; i++) {
    const r = await fetch(url, {headers: UA});
    if (r.ok) { refused = 0; return r; }
    const text = (await r.text()).match(/Error: [^<]{0,160}/)?.[0] || '';
    console.log(r.status, text, url.slice(0, 120));
    if (r.status !== 429 && r.status < 500) return null;
    if (++refused >= 6) { console.log('PARADO: Commons sigue rechazando las peticiones.'); process.exit(2); }
    await wait(Math.max(60, Number(r.headers.get('retry-after')) || 0) * 1000);
  }
  return null;
}
const json = (file, d) => fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)) : d;
const save = (file, d) => fs.writeFileSync(file, JSON.stringify(d, null, 1));
fs.mkdirSync('img', {recursive: true});
const info = json('info.json', {});
async function image(id, file, width) {
  if (info[id] && fs.existsSync(`img/${id}.jpg`)) return true;
  const api = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=' + (width || 960) + '&titles=' + encodeURIComponent('File:' + file);
  const r = await get(api); if (!r) return false;
  const ii = Object.values((await r.json()).query.pages)[0].imageinfo?.[0];
  if (!ii) { console.log('sin archivo', id, file); return false; }
  await wait(GAP);
  const small = !Number(width) || ii.width <= Number(width), url = small ? ii.url : ii.thumburl;
  const img = await get(url.split('?')[0]); if (!img) return false;
  fs.writeFileSync(`img/${id}.jpg`, Buffer.from(await img.arrayBuffer()));
  const m = ii.extmetadata || {}, v = k => m[k]?.value?.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 500);
  info[id] = {file, download: url.split('?')[0], original: ii.url, width: ii.width, height: ii.height, mime: ii.mime, page: ii.descriptionurl, artist: v('Artist'), date: v('DateTimeOriginal'), license: v('LicenseShortName'), licenseUrl: v('LicenseUrl'), credit: v('Credit'), description: v('ImageDescription')};
  save('info.json', info); console.log(new Date().toTimeString().slice(0, 5), 'ok', id); await wait(GAP);
  return true;
}
for (const e of json('eventos.json', [])) await image('ev-' + e.id, e.file, e.width);
const people = json('personas.json', []), p18 = json('p18.json', {});
for (let i = 0; i < people.length; i += 50) {
  const part = people.slice(i, i + 50).filter(p => !(p.id in p18)); if (!part.length) continue;
  const r = await get('https://www.wikidata.org/w/api.php?action=wbgetentities&props=claims&format=json&ids=' + part.map(p => p.qid).join('|')); if (!r) continue;
  const {entities} = await r.json();
  for (const p of part) p18[p.id] = (entities[p.qid]?.claims?.P18 || []).map(c => c.mainsnak.datavalue?.value).filter(Boolean);
  save('p18.json', p18); await wait(GAP);
}
let n = 0;
for (const p of people) { if (n >= MAX_PEOPLE) break; const file = p18[p.id]?.[0]; if (file && await image(p.id, file, 960)) n++; }
console.log('FIN', Object.keys(info).length);
