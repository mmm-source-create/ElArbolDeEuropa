// Data of the home page, in both languages:
// - Ten sovereigns of each year of the time line, and the houses and sovereigns of twelve kingdoms.
// - The line from Isabella I of Castile to Marie Antoinette, the great dynasties and the stories.
// - The pool for the person of the day: people with a painted portrait and an
//   extended biography in Spanish and English (public/catalogos/recomendaciones.json).
// Runs after generate-english, before generate-seo.
import '../../src/features/public/tables/all.js';
import fs from 'node:fs/promises';
import {PERSONAS} from '../../src/data/personas.js';
import {IMAGENES_PERSONAS} from '../../src/data/imagenesPersonas.js';
import portraitEntry from '../../src/features/public/tables/portraits.js';
import {escudoDe} from '../../src/content/dinastias/escudos.js';
import {isNamedDynasty} from '../../src/data/dynastyNames.js';
import {ENGLISH_DYNASTIES, ENGLISH_TERRITORIES} from '../../src/features/english/entityTranslations.js';
import {IBERIAN_LABELS} from '../../src/features/english/iberianVocabulary.js';
import {biografiaExtensaPersona} from '../../src/content/biografias-extensas.js';
import {HOME_YEARS} from '../../src/features/public/homeYears.js';
import {LINE, kingdomRows, sovereignsOf} from './home-history.mjs';

const KNOWN = ['ISAB1CAST', 'CARLOS5', 'ENRIQ8ING', 'LUIS14FRA'];
const HOUSES = ['Capeto', 'Wittelsbach', 'Habsburgo', 'Wettin', 'Piast', 'Nassau', 'Hohenzollern', 'Borbón', 'Oldemburgo', 'Valois'];

const readJson = async file => JSON.parse(await fs.readFile(file, 'utf8'));
const writeJson = (file, data) => fs.writeFile(file, JSON.stringify(data));
// Paintings and manuscript miniatures; prints, coins, statues and disputed
// identifications are left out of the daily pick.
export const PAINTED = /^(Retrato|Copia de un retrato|Autorretrato|Miniatura|Representación)/;

const home = await readJson('src/generated/home.json');
const englishHome = await readJson('public/english-meta/home.json');
const esPeople = (await readJson('public/catalogos/personas.json')).items;
const esDynasties = (await readJson('public/catalogos/dinastias.json')).items;
const esStories = (await readJson('public/catalogos/historias.json')).items;
const enStories = (await readJson('public/english-meta/stories.json')).stories;
const enPeople = (await readJson('public/catalogos/people-en.json')).items;
const enDynasties = (await readJson('public/catalogos/dynasties-en.json')).items;
const enById = new Map(enPeople.map(p => [p.id, p]));
const esById = new Map(esPeople.map(p => [p.id, p]));
const enHouse = Object.fromEntries(Object.values(ENGLISH_DYNASTIES).filter(d => d?.key).map(d => [d.key, d.name]));
const enTerritory = Object.fromEntries(Object.values(ENGLISH_TERRITORIES).filter(t => t?.key).map(t => [t.key, t.name]));
const life = p => ({nac: p.nac ?? null, muer: p.muer ?? null, nacAprox: Boolean(p.nacAprox), muerAprox: Boolean(p.muerAprox)});

const EDITIONS = {
  es: {name: id => esById.get(id)?.nombre, path: id => `/es/persona/${esById.get(id).slug}`, base: '/es/persona/', territory: name => name, house: name => name},
  en: {name: id => enById.get(id)?.nombre, path: id => enById.get(id).path, base: '/en/person/', territory: name => enTerritory[name] || name, house: name => enHouse[name] || IBERIAN_LABELS[name] || name},
};
// «Juan III», not «Juan III de Portugal»: the card already names the kingdom.
const REALMS = {
  es: / (?:de|del) (?:Portugal|Castilla|Aragón|España|Francia|Inglaterra|Gran Bretaña|Sacro Imperio|Dinamarca|Polonia|Hungría|Bohemia|Suecia|Escocia|Rusia|Navarra|Nápoles|Prusia|Kartli)$/,
  en: /(?: of (?:Portugal|Castile|Aragon|Spain|France|England|Great Britain|Denmark|Poland|Hungary|Bohemia|Sweden|Scotland|Scots|Russia|Navarre|Naples|Prussia|Kartli)|,? (?:of the )?Holy Roman Emp(?:eror|ire))$/,
};
const LINE_NAMES = {
  FRAN1HRE: {es: 'Francisco I Esteban', en: 'Francis I Stephen'}, MARIAANTONIETA: {es: 'María Antonieta', en: 'Marie Antoinette'},
  FELIPE1ORLEANS: {en: 'Philippe of Orléans'}, ISABELCARLOTAORL: {en: 'Elizabeth Charlotte'},
};
// Names too long for a card (two lines) or for a row of the chart (one).
const SHORT_NAMES = {
  'Estanislao II Augusto Poniatowski': 'Estanislao II Augusto', 'Stanisław II August Poniatowski': 'Stanisław II August',
  'Juan II Casimiro Vasa': 'Juan II Casimiro', 'John II Casimir Vasa': 'John II Casimir',
  'Miguel Korybut Wiśniowiecki': 'Miguel Korybut', 'Michał Korybut Wiśniowiecki': 'Michał Korybut',
  'Carlos III de Nápoles y II de Hungría': 'Carlos II', 'Federico II Hohenstaufen': 'Federico II',
  'Estanislao I Leszczyński': 'Estanislao I', 'Stanisław I Leszczyński': 'Stanisław I',
  'Segismundo de Luxemburgo': 'Segismundo', 'Sigismund of Luxembourg': 'Sigismund',
  // Two queens called Mary I reigned in 1556, one row above the other.
  'María I de Escocia': 'María Estuardo', 'Mary I of Scotland': 'Mary Stuart',
  'María Teresa de Austria': 'María Teresa', 'Maria Theresa of Austria': 'Maria Theresa',
};
// «Fernando I», not «Fernando I de Habsburgo»: with a number and the kingdom beside it, the rest is not needed.
const shortName = (name, locale) => SHORT_NAMES[name] || name.replace(/^(.*? [IVX]+(?: \p{Lu}\p{L}+)*),? (?:del?|of|Holy) .*$/u, '$1').replace(REALMS[locale], '');
const personById = new Map(PERSONAS.map(person => [person.id, person]));
for (const [index, id] of LINE.slice(1).entries()) {
  const {padre, madre} = personById.get(id);
  if (![padre, madre].includes(LINE[index])) throw new Error(`Portada: ${LINE[index]} no es padre ni madre de ${id}`);
}
const kingdoms = kingdomRows();
// The years are the same in both editions: the names go apart, once each.
const history = locale => {
  const edition = EDITIONS[locale], ids = [...new Set(kingdoms.flatMap(row => row.rulers.map(([, , id]) => id)))], position = new Map(ids.map((id, i) => [id, i]));
  return {
    sovereigns: Object.fromEntries(HOME_YEARS.map(year => [year, sovereignsOf(year).map(({id, territory, from, to}) => ({
      id, name: shortName(edition.name(id), locale), fullName: edition.name(id), path: edition.path(id), territory: edition.territory(territory), from, to}))])),
    kingdoms: {base: edition.base, people: ids.map(id => [shortName(edition.name(id), locale), edition.path(id).slice(edition.base.length)]), rows: kingdoms.map(({kingdom, rulers, houses}) => ({
      name: edition.territory(kingdom), rulers: rulers.map(([from, to, id]) => [from, to, position.get(id)]), houses: houses.map(([from, to, house, color]) => [from, to, edition.house(house), color])}))},
    line: LINE.map((id, i) => ({id, name: LINE_NAMES[id]?.[locale] || edition.name(id), path: edition.path(id), born: personById.get(id).nac, died: personById.get(id).muer,
      ...(LINE[i + 1] && {parent: personById.get(LINE[i + 1]).madre === id ? 'mother' : 'father'})})),
    known: KNOWN.map((id, i) => ({name: i ? edition.name(id).replace(REALMS[locale], '') : edition.name(id), path: edition.path(id)})),
  };
};
home.history = history('es');
englishHome.history = history('en');

// Ten of the largest and best-known houses, with their arms, in the order of the page.
home.dinastiasCarrusel = HOUSES.map(name => esDynasties.find(d => d.nombre === name)).map(d => ({key: d.nombre, nombre: d.nombre, path: `/es/dinastia/${encodeURIComponent(d.slug)}`, total: d.total}));
englishHome.dynasties = home.dinastiasCarrusel.map(({key}) => enDynasties.find(d => d.key === key)).map(d => ({key: d.key, nombre: d.nombre, path: d.path, total: d.total}));
if ([...HOUSES].some(name => !escudoDe(name))) throw new Error('Portada: falta el escudo de una dinastía');
// Each story shows the cover it has in the stories index (`portada`).
home.historiasCarrusel = esStories.filter(s => s.disponible).slice(0, 6).map(({retratos, ...s}) => s);
englishHome.stories = (englishHome.stories || []).slice(0, 6).map(({retratos, ...s}) => s);

// Every story, with only what its card needs: the home page shows a few of them each day.
const dayCard = ({id, slug, path, titulo, nombre, subtitulo, pasos, desde, hasta, portada}) => ({id, slug, path, titulo, nombre, subtitulo, pasos, desde, hasta, portada: portada && {tono: portada.tono, tipo: portada.tipo, obra: {src: portada.obra.src, srcSet: portada.obra.srcSet, width: portada.obra.width, height: portada.obra.height, foco: portada.obra.foco}}});
await writeJson('public/catalogos/historias-del-dia.json', {es: esStories.filter(s => s.disponible).map(dayCard), en: enStories.filter(s => s.disponible).map(dayCard)});

// 7.9.1: the «most searched» shortcuts under the search box were removed.
delete home.masBuscados;
delete englishHome.mostSearched;
// Lists of the first home page, in full records: the page is lighter without them.
for (const key of ['dinastiasDestacadas', 'territoriosDestacados', 'historiasDestacadas']) delete home[key];
delete englishHome.people;

// Person of the day.
const firstSection = sections => {
  const text = String(sections?.[0]?.texto || '').replace(/\s+/g, ' ').trim();
  if (text.length <= 420) return text;
  const cut = text.slice(0, 420), end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('; '));
  return end > 200 ? cut.slice(0, end + 1) : `${cut.slice(0, cut.lastIndexOf(' '))}…`;
};
const pool = [];
for (const p of PERSONAS) {
  const image = IMAGENES_PERSONAS[p.id], es = esById.get(p.id), en = enById.get(p.id);
  if (!image || !PAINTED.test(image.tipo || '') || !es || !en) continue;
  // Spanish biography from the source; English from the generated edition
  // (generate-english runs first, also before the tests).
  const esBiography = biografiaExtensaPersona(p);
  let enMeta;
  try { enMeta = await readJson(`public/english-meta/person-${en.path.split('/').pop()}.json`); } catch { continue; }
  if (!esBiography?.length || !enMeta.biografiaExtensa?.length) continue;
  const esMeta = {biografiaExtensa: esBiography};
  pool.push({id: p.id, ...life(p),
    es: {nombre: es.nombre, path: `/es/persona/${es.slug}`, titulo: es.titulo || '', casa: isNamedDynasty(p.dinastia) ? p.dinastia : '', texto: firstSection(esMeta.biografiaExtensa)},
    en: {nombre: en.nombre, path: en.path, titulo: en.role || '', casa: isNamedDynasty(p.dinastia) ? (enHouse[p.dinastia] || p.dinastia) : '', texto: firstSection(enMeta.biografiaExtensa)}});
}
pool.sort((a, b) => a.id.localeCompare(b.id));
if (pool.length < 30) throw new Error(`Solo ${pool.length} personas para la recomendación diaria`);
// 16.2.0: the browser reads one block of the pool, the one with the person of the day, and each block brings its portraits.
const portraitsOf = ids => ({portraits: Object.fromEntries([...new Set(ids)].map(id => [id, portraitEntry(id) ?? null]))});
const PICKS = 25;
await fs.rm('public/catalogos/recomendaciones', {recursive: true, force: true});
await fs.mkdir('public/catalogos/recomendaciones', {recursive: true});
for (let start = 0; start < pool.length; start += PICKS) {
  const items = pool.slice(start, start + PICKS);
  await writeJson(`public/catalogos/recomendaciones/${start / PICKS}.json`, {items, tables: portraitsOf(items.map(p => p.id))});
}
home.picks = englishHome.picks = {total: pool.length, size: PICKS};
// The complete list, for the filters of the catalogue of people (utils/pageTables.js).
await writeJson('public/catalogos/retratos.json', Object.fromEntries(Object.keys(IMAGENES_PERSONAS).map(id => [id, portraitEntry(id)])));
// The person of the day is chosen in the browser: the static page must not
// depend on the day it was built.
delete home.recomendacion;
delete englishHome.recommendation;
englishHome.nombre = 'The family tree of European royalty';

await writeJson('src/generated/home.json', home);
await writeJson('public/catalogos/home.json', home);
await writeJson('public/english-meta/home.json', englishHome);
console.log(`Portada: ${HOME_YEARS.length} años con sus soberanos, ${kingdoms.length} reinos, ${HOUSES.length} casas, ${home.historiasCarrusel.length} historias y ${pool.length} personas para la recomendación diaria.`);

// 7.1.0 · «Hoy en la Historia»: one light file per month with the anniversaries of each day, read in the
// browser for the chosen day (public/catalogos/efemerides/MM.json).
const {HISTORICAL_EVENTS} = await import('../../src/data/historicalEvents.js');
const {PROFILE_LABELS} = await import('../../src/features/english/profileVocabulary.js');
// 7.2.1: titles held in territories that have no English profile of their own.
const EXTRA_TERRITORIES = {'Sacro Imperio': 'the Holy Roman Empire', 'Güeldres': 'Guelders', 'Cléveris': 'Cleves'};
const {onThisDayDays, monthOfDays} = await import('../../src/domain/time/onThisDay.js');
const {eventPagesByDate} = await import('../../src/content/eventos/eventLinks.js');
const EVENT_PAGES = eventPagesByDate();
const days = onThisDayDays({eventPage: id => EVENT_PAGES.get(id) || null, personas: PERSONAS, eventos: HISTORICAL_EVENTS, territory: name => enTerritory[name] || EXTRA_TERRITORIES[name] || name, title: name => PROFILE_LABELS[name] || name,
  person: id => esById.has(id) && enById.has(id) ? {es: {nombre: esById.get(id).nombre, path: `/es/persona/${esById.get(id).slug}`}, en: {nombre: enById.get(id).nombre, path: enById.get(id).path}} : null});
const withPortraits = month => ({...month, tables: portraitsOf(Object.values(month).flat().map(entry => entry.id).filter(Boolean))});
await fs.mkdir('public/catalogos/efemerides', {recursive: true});
for (let month = 1; month <= 12; month++) await writeJson(`public/catalogos/efemerides/${String(month).padStart(2, '0')}.json`, withPortraits(monthOfDays(days, month)));
// 7.5.0: the data of the page of each day, in each language (public/catalogos/dia-MM-DD.json, day-MM-DD.json).
const {ALL_DAYS, dayKey, daySlug, dayTitle} = await import('../../src/features/public/onThisDayDates.js');
for (const date of ALL_DAYS) for (const locale of ['es', 'en']) {
  const items = days[dayKey(date)] || [];
  if (!items.length) throw new Error(`Hoy en la Historia: el ${dayKey(date)} no tiene ninguna fecha`);
  await writeJson(`public/catalogos/${daySlug(date, locale)}.json`, {nombre: dayTitle(date, locale), slug: daySlug(date, locale), month: date.month, day: date.day, items});
}
console.log(`Hoy en la Historia: ${Object.values(days).flat().length} efemérides en ${Object.keys(days).length} días.`);
