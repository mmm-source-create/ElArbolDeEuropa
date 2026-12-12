// 8.1.0 · The data of the event pages and of their two indexes, in public/catalogos (evento-<slug>.json,
// event-<slug>.json, eventos.json, events-en.json). Runs after the person, story and English generators, whose
// output it reads: names, titles and paths of the people, houses, territories and stories it links to.
// Dates, calendars and the dating source come from the historical-dates model, never from the event file.
import fs from 'node:fs/promises';
import {EVENTOS} from '../../src/content/eventos/index.js';
import {EVENT_ROUTES, eventRouteById, eventPath, eventCatalogSlug, EVENT_INDEX, EVENT_INDEX_SLUG} from '../../src/content/eventos/rutas.js';
import {HISTORICAL_EVENTS} from '../../src/data/historicalEvents.js';
import {TERRITORIOS} from '../../src/data/territorios.js';
import {isNamedDynasty} from '../../src/data/dynastyNames.js';
import {profileEntityPath} from '../../src/features/english/profilePresentation.js';
import {TRANSLATED_PEOPLE, TRANSLATED_STORIES, englishRoute} from '../../src/features/english/routes.js';
import {buildBiographyLinkIndex, biographyLinks} from '../../src/domain/people/biographyLinks.js';

const readJson = async file => JSON.parse(await fs.readFile(file, 'utf8'));
const exists = file => fs.access(file).then(() => true, () => false);
const writeJson = (file, value) => fs.writeFile(file, JSON.stringify(value));

const DATED = new Map(HISTORICAL_EVENTS.map(item => [item.id, item]));
const slugs = await readJson('public/personas-meta/index.json');
const peopleEs = new Map(), peopleEn = new Map();
for (const [id, slug] of Object.entries(slugs)) peopleEs.set(id, await readJson(`public/personas-meta/${slug}.json`));
for (const route of TRANSLATED_PEOPLE) {
  const file = `public/english-meta/person-${route.en}.json`;
  if (await exists(file)) peopleEn.set(route.id, await readJson(file));
}
const englishPage = async path => {
  const route = englishRoute(path);
  return route && await exists(`public/english-meta/${route.slug}.json`) ? readJson(`public/english-meta/${route.slug}.json`) : null;
};

// Names in the texts of an event link to people, as in biographies (src/domain/people/biographyLinks.js); the
// event's protagonists settle shared names, and its year stands for the subject's lifetime.
const linkIndex = {
  es: buildBiographyLinkIndex([...peopleEs.values()].map(p => ({id: p.id, path: `/es/persona/${p.slug}`, names: [p.nombre, ...(p.aliases || [])], nac: p.nac, muer: p.muer}))),
  en: buildBiographyLinkIndex([...peopleEn.values()].map(p => ({id: p.id, path: p.path, names: [p.nombre, ...(p.aliases || [])], nac: p.nac, muer: p.muer}))),
};

// Stories: a chapter within two years of the event that names it (its full name, or for a battle the place).
const storiesEs = [];
for (const file of await fs.readdir('public/historias-meta')) if (file.endsWith('.json')) storiesEs.push(await readJson(`public/historias-meta/${file}`));
const storiesEn = [];
for (const route of TRANSLATED_STORIES) { const page = await englishPage(`/en/story/${route.en}`); if (page?.pasos) storiesEn.push({...page, esSlug: route.es}); }
const shortName = (name, tipo) => tipo === 'batalla' ? name.replace(/^(Batalla|Battle|Socorro|Relief) (de|of) (la |las |los |the )?/i, '') : name;
const mentions = (text, name) => new RegExp(`(?<![\\p{L}])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'u').test(text || '');
function relatedStories(event, year, locale) {
  const name = event[locale].nombre, short = shortName(name, event.tipo);
  const list = locale === 'en' ? storiesEn : storiesEs, out = [];
  for (const story of list) {
    const steps = story.pasos || [];
    const index = steps.findIndex((step, i) => {
      const stepYear = Number(step.anio ?? (locale === 'en' ? storiesEs.find(s => s.slug === story.esSlug)?.pasos?.[i]?.anio : NaN));
      const text = `${step.titulo || ''} ${step.texto || ''}`;
      return Number.isFinite(stepYear) && Math.abs(stepYear - year) <= 2 && (mentions(text, name) || mentions(text, short));
    });
    if (index < 0) continue;
    if (out.some(item => item.titulo === (story.nombre || story.titulo))) continue;
    const base = locale === 'en' ? story.path : `/es/historia/${story.slug}`;
    out.push({titulo: story.nombre || story.titulo, path: `${base}${locale === 'en' ? '/chapter/' : '/capitulo/'}${index + 1}`, capitulo: steps[index].titulo});
  }
  return out;
}

const personRef = (id, locale) => {
  const p = locale === 'en' ? peopleEn.get(id) : peopleEs.get(id);
  if (!p) return null;
  return locale === 'en'
    ? {id, nombre: p.nombre, path: p.path, role: p.role || '', dynasty: p.dynasty || ''}
    : {id, nombre: p.nombre, slug: p.slug, path: `/es/persona/${p.slug}`, titulo: p.titulo || '', dinastia: p.dinastia || ''};
};
async function entityRef(kind, name, locale) {
  const path = profileEntityPath(kind, name, locale);
  if (locale === 'es') return {nombre: name, path};
  if (!path.startsWith('/en/')) return {nombre: name, path, es: true};
  return {nombre: (await englishPage(path))?.nombre || name, path};
}

const year = value => Number(String(value).slice(0, 4));
const dated = EVENTOS.map(event => {
  const record = DATED.get(event.fecha);
  if (!record) throw new Error(`Evento ${event.id}: la fecha ${event.fecha} no está en el modelo de fechas`);
  if (!eventRouteById(event.id)) throw new Error(`Evento ${event.id}: sin ruta en src/content/eventos/rutas.js`);
  return {event, record, anio: year(record.inicio.valor)};
}).sort((a, b) => a.record.inicio.valor.localeCompare(b.record.inicio.valor));

const index = {es: [], en: []};
for (const [i, {event, record, anio}] of dated.entries()) {
  const route = eventRouteById(event.id);
  for (const locale of ['es', 'en']) {
    const text = event[locale], en = locale === 'en';
    if (route[locale] !== text.slug) throw new Error(`Evento ${event.id}: el slug ${locale} no coincide con rutas.js`);
    for (const id of event.personas) if (!peopleEs.has(id)) throw new Error(`Evento ${event.id}: persona desconocida ${id}`);
    for (const name of event.territorios) if (!TERRITORIOS[name]) throw new Error(`Evento ${event.id}: territorio desconocido ${name}`);
    const personas = event.personas.map(id => personRef(id, locale) || {...personRef(id, 'es'), es: true});
    const dynastyNames = [...new Set(event.personas.map(id => peopleEs.get(id).dinastia).filter(isNamedDynasty))];
    const source = record.fuentes?.[0];
    const neighbour = item => item && {nombre: item.event[locale].nombre, path: eventPath(eventRouteById(item.event.id), locale), anio: item.anio};
    const subject = {id: `evento:${event.id}`, nac: anio - 50, muer: anio + 10};
    const data = {
      id: event.id, slug: eventCatalogSlug(route, locale), path: eventPath(route, locale), alterna: eventPath(route, en ? 'es' : 'en'),
      nombre: text.nombre, tipo: event.tipo, anio, lugar: text.lugar, resumen: text.resumen,
      fecha: {valor: record.inicio.valor, calendario: record.inicio.calendario, precision: record.inicio.precision, ...(record.fin ? {fin: record.fin.valor} : {})},
      fechaFuente: source ? {titulo: source.title, url: source.url, localizador: en ? source.locatorEn || source.locator : source.locator} : null,
      secciones: text.secciones.map(part => ({titulo: part.titulo, texto: part.texto, fuentes: part.fuentes || []})),
      fuentes: event.fuentes.map(f => ({titulo: f.titulo, url: f.url, localizador: en ? f.localizadorEn || f.localizador : f.localizador})),
      enlaces: biographyLinks(subject, [text.resumen, ...text.secciones.map(part => part.texto)], linkIndex[locale], event.personas).map(({t, p}) => ({t, p})),
      personas,
      dinastias: await Promise.all(dynastyNames.map(name => entityRef('dinastia', name, locale))),
      territorios: await Promise.all(event.territorios.map(name => entityRef('territorio', name, locale))),
      historias: relatedStories(event, anio, locale),
      mapa: `/${locale}?atlas=1&escena=europa&anio=${event.anioAtlas || anio}`,
      anterior: neighbour(dated[i - 1]), siguiente: neighbour(dated[i + 1]),
    };
    await writeJson(`public/catalogos/${data.slug}.json`, data);
    index[locale].push({id: event.id, nombre: text.nombre, path: data.path, anio, fecha: data.fecha, tipo: event.tipo, lugar: text.lugar, resumen: text.resumen});
  }
}
await writeJson(`public/catalogos/${EVENT_INDEX_SLUG.es}.json`, {nombre: 'Acontecimientos de la historia de Europa', slug: EVENT_INDEX_SLUG.es, path: EVENT_INDEX.es, items: index.es});
await writeJson(`public/catalogos/${EVENT_INDEX_SLUG.en}.json`, {nombre: 'Events in European history', slug: EVENT_INDEX_SLUG.en, path: EVENT_INDEX.en, items: index.en});
if (EVENT_ROUTES.length !== EVENTOS.length) throw new Error('rutas.js y src/content/eventos no tienen los mismos acontecimientos');
console.log(`Acontecimientos: ${EVENTOS.length} páginas en cada idioma.`);
