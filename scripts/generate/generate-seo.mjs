// 6.0.10: data for the static hub pages and sitemaps split by type.
// 1. public/catalogos: the Spanish home, catalogues and the A–Z people index
//    (both languages) as static page data.
// 2. lastmod: the date a page's data last changed, kept as a hash and a date per
//    URL; a new or changed hash takes today's date. 9.0.0: the dates are no
//    longer committed (every PR rewrote hundreds of lines and branches clashed).
//    src/data/sitemapLastmod.json is a frozen seed (8.8.0); the production build
//    (WORKERS_CI=1) also reads the dates the live site published in
//    /sitemap-lastmod.json, and every build writes public/sitemap-lastmod.json.
// 3. public/sitemap-full.xml (every URL, read by the static build) with lastmod,
//    one sitemap per type in public/sitemaps/ and public/sitemap.xml as index.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {loadEnv} from 'vite';
import {resolveSiteUrl} from '../../src/app/siteConfig.js';
import {STATIC_FOLDERS, staticRoute} from '../../src/features/public/staticData.js';
import {lifeDates} from '../../src/features/public/seoText.js';
import {isNamedDynasty} from '../../src/data/dynastyNames.js';
import {INFO_META} from '../../src/features/public/infoPages.js';
import {isThinTerritory} from '../../src/features/public/thinPages.js';
import {atlasStatistics} from '../lib/statistics.mjs';
import {CLAIM_FIELD_EN} from '../../src/evidence/claimFormat.js';
import {STATISTICS_META, STATISTICS_SLUG} from '../../src/features/public/statisticsRoutes.js';
import {englishLabel} from '../../src/features/english/presentationLabels.js';
import {createIndexNowManifest} from '../lib/indexnow-manifest.mjs';

const ROOT = process.cwd();
const SITE_URL = resolveSiteUrl(loadEnv('production', ROOT, 'VITE_').VITE_SITE_URL);
const PUBLIC = path.join(ROOT, 'public');
const LASTMOD_FILE = path.join(ROOT, 'src/data/sitemapLastmod.json');
const today = process.env.SITEMAP_DATE || new Date().toISOString().slice(0, 10);
const read = async file => JSON.parse(await fs.readFile(path.join(PUBLIC, file), 'utf8'));
const write = (file, data) => fs.writeFile(path.join(PUBLIC, file), JSON.stringify(data));

// 1. Static page data.
const home = JSON.parse(await fs.readFile(path.join(ROOT, 'src/generated/home.json'), 'utf8'));
await write('catalogos/inicio.json', {...home, nombre: 'Seis siglos de Europa, familia a familia', slug: 'inicio'});
const names = {personas: 'Personas', dinastias: 'Dinastías', territorios: 'Territorios', historias: 'Historias'};
for (const [slug, nombre] of Object.entries(names)) {
  const data = await read(`catalogos/${slug}.json`);
  await write(`catalogos/${slug}.json`, {...data, nombre, slug});
}
// 7.19.0: the Spanish information pages; their text lives in PublicSite.jsx.
// The About page shows the current counts, so they also date its lastmod.
for (const [slug, {title}] of Object.entries(INFO_META)) await write(`catalogos/${slug}.json`, {nombre: title, slug, ...(slug === 'proyecto' ? {stats: home.stats} : {})});
const compare = locale => (a, b) => a.n.localeCompare(b.n, locale, {sensitivity: 'base'});
const esPeople = (await read('catalogos/personas.json')).items;
await write('catalogos/indice.json', {nombre: 'Índice de personas de la A a la Z', slug: 'indice', items: esPeople.map(p => ({n: p.nombre, p: `/es/persona/${p.slug}`, d: lifeDates(p), c: isNamedDynasty(p.dinastia) ? p.dinastia : ''})).sort(compare('es'))});
const enPeople = (await read('catalogos/people-en.json')).items;
await write('catalogos/index-en.json', {nombre: 'People from A to Z', slug: 'index-en', items: enPeople.map(p => ({n: p.nombre, p: p.path, d: lifeDates(p, 'en'), c: isNamedDynasty(p.dinastia) ? p.dinastia : ''})).sort(compare('en'))});
// The Statistics page: names and addresses in each language, figures from the whole database.
const statistics = atlasStatistics();
for (const [locale, people, houses, lands] of [['es', esPeople, 'dinastias', 'territorios'], ['en', enPeople, 'dynasties-en', 'territories-en']]) {
  const en = locale === 'en', byKey = items => new Map(items.map(item => [item.id || item.key || item.nombre, item]));
  const persons = byKey(people), dynasties = byKey((await read(`catalogos/${houses}.json`)).items), territories = byKey((await read(`catalogos/${lands}.json`)).items);
  const link = (map, key, folder) => { const item = map.get(key); if (!item) throw Error(`Estadísticas: falta ${key}`); return {name: item.nombre, path: item.path || `/es/${folder}/${item.slug}`}; };
  const {coverage} = statistics;
  await write(`catalogos/${STATISTICS_SLUG[locale]}.json`, {
    ...statistics, nombre: STATISTICS_META[locale].heading, slug: STATISTICS_SLUG[locale],
    houses: statistics.houses.map(([key, total]) => ({...link(dynasties, key, 'dinastia'), total})),
    lands: statistics.lands.map(([key, total]) => ({...link(territories, key, 'territorio'), total})),
    longest: statistics.longest.map(({id, territory, ...reign}) => ({...link(persons, id, 'persona'), ...reign, territory: en ? territories.get(territory)?.nombre || englishLabel(territory) : territory})),
    children: statistics.children.map(({id, total}) => ({...link(persons, id, 'persona'), total})),
    coverage: {...coverage, fields: coverage.fields.map(([field, sourced, total]) => ({name: en ? CLAIM_FIELD_EN[field] : field, sourced, total}))},
  });
}

// 2. lastmod per URL.
const xml = await fs.readFile(path.join(PUBLIC, 'sitemap-full.xml'), 'utf8');
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
let previous = {};
try { previous = JSON.parse(await fs.readFile(LASTMOD_FILE, 'utf8')); } catch { /* no seed */ }
if (process.env.WORKERS_CI === '1' || process.env.SITEMAP_LASTMOD_REMOTE === '1') {
  try {
    const response = await fetch(`${SITE_URL}/sitemap-lastmod.json`, {signal: AbortSignal.timeout(20000)});
    if (response.ok) previous = {...previous, ...await response.json()};
    console.log(`SEO: fechas publicadas leídas de ${SITE_URL}/sitemap-lastmod.json (${response.status})`);
  } catch (error) { console.log(`SEO: sin fechas publicadas (${error.message}); se usa la semilla`); }
}
const lastmod = {};
async function pageHash(pathname) {
  const route = staticRoute(pathname);
  const file = route && path.join(PUBLIC, STATIC_FOLDERS[route.kind], `${route.slug}${route.chapter ? `/capitulo/${route.chapter}` : ''}.json`);
  let content = pathname;
  if (file) try { content = await fs.readFile(file, 'utf8'); } catch { /* pages without data keep their first date */ }
  return crypto.createHash('sha1').update(content).digest('hex').slice(0, 12);
}
for (const url of urls) {
  const pathname = new URL(url.replace(/&amp;/g, '&')).pathname;
  const hash = await pageHash(pathname);
  const [oldHash, oldDate] = previous[pathname] || [];
  lastmod[pathname] = [hash, oldHash === hash && oldDate ? oldDate : today];
}
await fs.writeFile(path.join(PUBLIC, 'sitemap-lastmod.json'), JSON.stringify(lastmod));

// 3. Sitemaps.
const GROUPS = [
  ['personas', p => p.startsWith('/es/persona/')],
  ['people-en', p => p.startsWith('/en/person/')],
  ['dinastias', p => p.startsWith('/es/dinastia/') || p.startsWith('/en/dynasty/')],
  ['territorios', p => p.startsWith('/es/territorio/') || p.startsWith('/en/territory/')],
  ['historias', p => p.startsWith('/es/historia/') || p.startsWith('/en/story/')],
  ['efemerides', p => p.startsWith('/es/hoy-en-la-historia/') || p.startsWith('/en/today-in-history/')],
  ['eventos', p => p.startsWith('/es/evento') || p.startsWith('/en/event')],
  ['paginas', () => true],
];
const entry = url => { const pathname = new URL(url.replace(/&amp;/g, '&')).pathname; return `  <url><loc>${url}</loc><lastmod>${lastmod[pathname][1]}</lastmod></url>`; };
const urlset = list => ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...list.map(entry), '</urlset>', ''].join('\n');
await fs.writeFile(path.join(PUBLIC, 'sitemap-full.xml'), urlset(urls));
await fs.mkdir(path.join(PUBLIC, 'sitemaps'), {recursive: true});
// 8.3.5: territory pages with no content of their own are noindex (ssg-entry.jsx)
// and stay out of the sitemaps sent to search engines; sitemap-full.xml keeps
// them, because the static build reads its pages from it.
const thin = new Set();
for (const url of urls) {
  const pathname = new URL(url.replace(/&amp;/g, '&')).pathname, route = staticRoute(pathname);
  const territory = route?.kind === 'territorio' || (route?.kind === 'english' && pathname.startsWith('/en/territory/'));
  if (!territory) continue;
  try { if (isThinTerritory(JSON.parse(await fs.readFile(path.join(PUBLIC, STATIC_FOLDERS[route.kind], `${route.slug}.json`), 'utf8')))) thin.add(url); } catch { /* without data, it stays */ }
}
const indexable = urls.filter(url => !thin.has(url));
// Publish this with the pages: the notifier never has to guess whether a build
// is already live, and it never submits the noindex pages in sitemap-full.xml.
let revision = process.env.CF_BUILD_COMMIT_SHA || process.env.GITHUB_SHA || null;
if (!revision) try { revision = execFileSync('git', ['rev-parse', 'HEAD'], {cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']}).trim(); } catch { /* local builds from a source archive */ }
await write('indexnow-manifest.json', createIndexNowManifest({site: SITE_URL, urls: indexable, lastmod, revision}));
const remaining = new Set(indexable), index = [];
for (const [name, test] of GROUPS) {
  const list = [...remaining].filter(url => test(new URL(url.replace(/&amp;/g, '&')).pathname));
  list.forEach(url => remaining.delete(url));
  if (!list.length) continue;
  await fs.writeFile(path.join(PUBLIC, 'sitemaps', `${name}.xml`), urlset(list));
  const newest = list.map(url => lastmod[new URL(url.replace(/&amp;/g, '&')).pathname][1]).sort().at(-1);
  index.push(`  <sitemap><loc>${SITE_URL}/sitemaps/${name}.xml</loc><lastmod>${newest}</lastmod></sitemap>`);
}
await fs.writeFile(path.join(PUBLIC, 'sitemap.xml'), ['<?xml version="1.0" encoding="UTF-8"?>', '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...index, '</sitemapindex>', ''].join('\n'));
console.log(`SEO: ${urls.length - thin.size} URL en ${index.length} sitemaps (${thin.size} territorios sin contenido fuera) · ${Object.values(lastmod).filter(([, d]) => d === today).length} con fecha ${today}`);
