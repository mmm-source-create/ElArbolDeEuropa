// 7.19.0: public/llms.txt (https://llmstxt.org), a plain Markdown summary of
// the site for language models and answer engines, which run no JavaScript.
// The counts and lists come from the catalogues of this build, so the file
// never goes stale. Runs after generate-seo.
import fs from 'node:fs/promises';
import path from 'node:path';
import {loadEnv} from 'vite';
import {resolveSiteUrl} from '../../src/app/siteConfig.js';
import {HISTORICAL_EVENTS} from '../../src/data/historicalEvents.js';
import {isNamedDynasty} from '../../src/data/dynastyNames.js';

const ROOT = process.cwd();
const SITE = resolveSiteUrl(loadEnv('production', ROOT, 'VITE_').VITE_SITE_URL);
const PUBLIC = path.join(ROOT, 'public');
const read = async file => JSON.parse(await fs.readFile(path.join(PUBLIC, file), 'utf8'));
const items = json => json.items || json;
const url = p => new URL(p, SITE).href;
const n = value => value.toLocaleString('en-GB');

const [home, peopleEn, peopleEs, dynastiesEn, stories, sitemap] = await Promise.all([
  read('catalogos/inicio.json'), read('catalogos/people-en.json').then(items), read('catalogos/personas.json').then(items),
  read('catalogos/dynasties-en.json').then(items), read('english-meta/stories.json'),
  fs.readFile(path.join(PUBLIC, 'sitemap-full.xml'), 'utf8'),
]);
const {stats} = home;
const pages = (sitemap.match(/<loc>/g) || []).length;
const born = peopleEs.map(p => p.nac).filter(Number.isFinite).sort((a, b) => a - b);
const topPeople = [...peopleEn].sort((a, b) => (b.relevancia || 0) - (a.relevancia || 0)).slice(0, 25);
const topHouses = dynastiesEn.filter(d => isNamedDynasty(d.key || d.nombre)).sort((a, b) => b.total - a.total).slice(0, 25);
const life = p => [p.nac, p.muer].every(v => v == null) ? '' : ` (${p.nacAprox ? 'c. ' : ''}${p.nac ?? '?'}–${p.muerAprox ? 'c. ' : ''}${p.muer ?? '?'})`;
const storyList = (stories.stories || []).filter(s => s.disponible !== false);

const text = `# The Tree of Europe (El Árbol de Europa)

> A free, interactive family tree of European royalty and nobility, joined to a year-by-year historical map of Europe. It covers ${n(stats.personas)} people, ${n(stats.dinastias)} royal and noble houses and ${n(stats.territorios)} territories, mainly between 1200 and 1800, with kinship, marriages, reigns and the sources that document them. Bilingual: English and Spanish.

The Tree of Europe answers questions such as "how were these two monarchs related?", "who ruled this kingdom in 1500?", "which houses descend from this marriage?" or "what happened in Europe on this day?". Every person has a static profile page with dates, parents, spouses, children, titles, reigns, a biography and its sources. Pages are plain HTML and readable without JavaScript; the interactive Atlas (tree, map and timeline) is an optional layer on top.

Key facts:

- People: ${n(stats.personas)} (every one with an English and a Spanish profile), born between ${born[0]} and ${born.at(-1)}; the main period is 1200–1800.
- Royal and noble houses: ${n(stats.dinastias)}, with branches, members and, where available, coats of arms.
- Territories: ${n(stats.territorios)} kingdoms, duchies, counties, cities and church states, with their rulers and successions.
- Guided stories: ${n(stats.historias)} narrated journeys told chapter by chapter with the map, in both languages.
- Dated events: ${n(HISTORICAL_EVENTS.length)}, used by the timeline and the "Today in History" pages (one per calendar day).
- Public pages: ${n(pages)} URLs in the sitemap.
- Free to use, no sign-up. Created and maintained by Manuel Muriel Cagigal. Original texts and data: all rights reserved; map base from MapChart (CC BY-SA 4.0).
- How to cite: "The Tree of Europe (El Árbol de Europa), ${url('/en')}", plus the address of the profile used.

Data caveats: a missing person or relationship does not mean it did not exist; it may not have been added yet. Approximate dates are marked "c.". Nominal titles and claims are kept apart from effective rule. The map is a simplified representation of political control.

## Explore (English)

- [Home](${url('/en')}): overview, person of the day and featured houses.
- [People](${url('/en/people')}): searchable catalogue of all profiles; [A–Z index](${url('/en/people/a-z')}).
- [Dynasties](${url('/en/dynasties')}): royal and noble houses, their branches and members.
- [Territories](${url('/en/territories')}): kingdoms, duchies and other polities with their rulers.
- [Stories](${url('/en/stories')}): guided historical journeys.
- [Today in History](${url('/en/today-in-history/1-january')}): births, deaths and events for each day of the year.
- [Questions of history](${url('/en/questions')}): short answers with a family tree and sources, such as how two monarchs were related or how a throne was inherited.
- [Interactive Atlas](${url('/en?atlas=1')}): family tree, map of Europe by year and timeline (requires JavaScript).

## Explorar (español)

- [Portada](${url('/es')}): presentación, persona del día y casas destacadas.
- [Personas](${url('/es/personas')}): catálogo con buscador; [índice de la A a la Z](${url('/es/personas/indice')}).
- [Dinastías](${url('/es/dinastias')}), [Territorios](${url('/es/territorios')}) e [Historias](${url('/es/historias')}).
- [Hoy en la Historia](${url('/es/hoy-en-la-historia/1-de-enero')}): efemérides de cada día del año.
- [Preguntas de historia](${url('/es/preguntas')}): respuestas breves con su árbol y sus fuentes.
- [Atlas interactivo](${url('/es?atlas=1')}): árbol genealógico, mapa de Europa por años y cronología.

## About and sources

- [About the project](${url('/en/about')}) · [Acerca del proyecto](${url('/es/proyecto')}): what the Atlas is, what it is for, scope and author.
- [Disputed genealogies](${url('/en/disputed-genealogies')}) · [Genealogías discutidas](${url('/es/genealogias-discutidas')}): parentages that historians dispute, with each hypothesis and its sources.
- [Sources and methodology](${url('/en/methodology')}) · [Fuentes y metodología](${url('/es/fuentes')}): bibliography and how dates, kinship and coverage are recorded.
- [Licences](${url('/en/licences')}) · [Licencias](${url('/es/licencias')}): rights over texts, data, maps, portraits and coats of arms.
- [Sitemap](${url('/sitemap.xml')}): every public page.

## Key people

${topPeople.map(p => `- [${p.nombre}](${url(p.path)})${life(p)}${p.role ? `: ${p.role}` : ''}`).join('\n')}

## Largest houses

${topHouses.map(d => `- [${d.nombre}](${url(d.path)}): ${n(d.total)} people`).join('\n')}

## Optional

${storyList.map(s => `- [${s.nombre}](${url(s.path)})${s.period ? ` (${s.period})` : ''}${s.description ? `: ${String(s.description).replace(/\s+/g, ' ').trim()}` : ''}`).join('\n')}
`;

await fs.writeFile(path.join(PUBLIC, 'llms.txt'), text);
console.log(`llms.txt: ${n(stats.personas)} personas, ${topPeople.length} destacadas, ${topHouses.length} casas, ${storyList.length} historias, ${n(Buffer.byteLength(text))} bytes.`);
