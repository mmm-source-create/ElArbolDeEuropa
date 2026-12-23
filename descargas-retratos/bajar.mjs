// Downloads the portraits in lista.json from Wikimedia Commons, one at a time, identified with the project's web address.
//   node bajar.mjs            (resumes where it stopped)
import fs from 'node:fs';
const UA = {'User-Agent': 'TreeOfEurope/13.0 (https://www.treeofeurope.eu/)'};
const GAP = 8000, WIDTH = 960, wait = ms => new Promise(r => setTimeout(r, ms));
let refused = 0;
async function get(url) {
  for (let i = 0; i < 4; i++) {
    let r;
    try { r = await fetch(url, {headers: UA, signal: AbortSignal.timeout(120000)}); }
    catch (e) { console.log('red', e.message, url.slice(0, 120)); await wait(60000); continue; }
    if (r.ok) { refused = 0; return r; }
    console.log(r.status, (await r.text()).match(/Error: [^<]{0,160}/)?.[0] || '', url.slice(0, 120));
    if (r.status !== 429 && r.status < 500) return null;
    if (++refused >= 6) { console.log('PARADO: Commons sigue rechazando las peticiones.'); process.exit(2); }
    await wait(Math.max(60, Number(r.headers.get('retry-after')) || 0) * 1000);
  }
  return null;
}
const json = (file, d) => fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)) : d;
const save = (file, d) => fs.writeFileSync(file, JSON.stringify(d, null, 1));
fs.mkdirSync('img', {recursive: true});
const list = json('lista.json'), info = json('info.json', {});
const todo = list.filter(p => !(p.id in info));
for (let i = 0; i < todo.length; i += 40) {
  const part = todo.slice(i, i + 40);
  const r = await get('https://commons.wikimedia.org/w/api.php?action=query&format=json&redirects=1&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=' + WIDTH + '&titles=' + encodeURIComponent(part.map(p => 'File:' + p.file).join('|')));
  if (!r) continue;
  const {query} = await r.json(), alias = new Map([...(query.normalized || []), ...(query.redirects || [])].map(x => [x.from, x.to]));
  const pages = new Map(Object.values(query.pages).map(p => [p.title, p.imageinfo?.[0]]));
  for (const p of part) {
    let t = 'File:' + p.file; while (alias.has(t)) t = alias.get(t);
    const ii = pages.get(t); if (!ii) { info[p.id] = {file: p.file, missing: true}; console.log('sin archivo', p.id, p.file); continue; }
    const m = ii.extmetadata || {}, v = k => m[k]?.value?.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 500);
    info[p.id] = {file: t.slice(5), download: (ii.width <= WIDTH ? ii.url : ii.thumburl).split('?')[0], original: ii.url.split('?')[0], width: ii.width, height: ii.height, mime: ii.mime, page: ii.descriptionurl, artist: v('Artist'), date: v('DateTimeOriginal'), license: v('LicenseShortName'), licenseUrl: v('LicenseUrl'), credit: v('Credit'), description: v('ImageDescription')};
  }
  save('info.json', info); console.log('datos', Object.keys(info).length); await wait(GAP);
}
let ok = 0;
for (const p of list) {
  const i = info[p.id]; if (!i || i.missing) continue;
  if (fs.existsSync(`img/${p.id}.jpg`)) { ok++; continue; }
  const r = await get(i.download);
  if (r) { fs.writeFileSync(`img/${p.id}.jpg`, Buffer.from(await r.arrayBuffer())); console.log(new Date().toTimeString().slice(0, 5), 'ok', p.id, ++ok); }
  await wait(GAP);
}
console.log('FIN', ok, 'de', list.length);
