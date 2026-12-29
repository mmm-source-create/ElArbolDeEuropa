// 8.5.0 · «Europa por años»: the data of the year pages and of their two indexes, in public/catalogos
// (anio-<año>.json, year-<year>.json, europa-por-anos.json, europe-by-year.json). Runs after generate-eventos,
// whose event pages it links to. Everything but the written context (src/content/anios) is computed here from
// the data for that year: the states on the map (the same mosaic as the Atlas and the home maps), the rulers
// with an effective reign, the figures and the dated events around the year.
import '../../src/features/public/tables/all.js';
import fs from 'node:fs/promises';
import {PERSONAS} from '../../src/data/personas.js';
import {TERRITORIOS} from '../../src/data/territorios.js';
import {HISTORICAL_EVENTS} from '../../src/data/historicalEvents.js';
import {europeMosaicAt} from '../../src/cartography/europePanorama.js';
import {ANIOS} from '../../src/content/anios/anios850.js';
import {YEARS, yearPath, yearCatalogSlug, YEAR_INDEX, YEAR_INDEX_SLUG} from '../../src/content/anios/rutas.js';
import {EVENTOS} from '../../src/content/eventos/index.js';
import {eventRouteById, eventRouteByDate, eventPath} from '../../src/content/eventos/rutas.js';
import {profileEntityPath} from '../../src/features/english/profilePresentation.js';
import {TRANSLATED_PEOPLE} from '../../src/features/english/translatedRoutes.js';
import {englishRoute} from '../../src/features/english/routes.js';
import {buildBiographyLinkIndex, biographyLinks} from '../../src/domain/people/biographyLinks.js';
import {personThumbnail} from '../../src/features/public/personThumbnail.js';
import {eventMentions} from '../../src/domain/events/eventMentions.js';

const readJson = async file => JSON.parse(await fs.readFile(file, 'utf8'));
const exists = file => fs.access(file).then(() => true, () => false);
const writeJson = (file, value) => fs.writeFile(file, JSON.stringify(value));
const year = value => Number(String(value).slice(0, 4));

const DATED = new Map(HISTORICAL_EVENTS.map(item => [item.id, item]));
const EVENTS = new Map(EVENTOS.map(event => [event.id, event]));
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
const personRef = (id, locale) => {
  const p = locale === 'en' ? peopleEn.get(id) : peopleEs.get(id);
  if (!p) return locale === 'en' ? personRef(id, 'es') && {...personRef(id, 'es'), es: true} : null;
  return locale === 'en'
    ? {id, nombre: p.nombre, path: p.path, role: p.role || '', dynasty: p.dynasty || ''}
    : {id, nombre: p.nombre, slug: p.slug, path: `/es/persona/${p.slug}`, titulo: p.titulo || '', dinastia: p.dinastia || ''};
};
const territoryNames = new Map();
async function territoryRef(name, locale) {
  const key = `${locale}\u0000${name}`;
  if (!territoryNames.has(key)) {
    const path = profileEntityPath('territorio', name, locale);
    territoryNames.set(key, locale === 'es' ? {nombre: name, path}
      : path.startsWith('/en/') ? {nombre: (await englishPage(path))?.nombre || name, path} : {nombre: name, path, es: true});
  }
  return territoryNames.get(key);
}
const linkIndex = {
  es: buildBiographyLinkIndex([...peopleEs.values()].map(p => ({id: p.id, path: `/es/persona/${p.slug}`, names: [p.nombre, ...(p.aliases || [])], nac: p.nac, muer: p.muer}))),
  en: buildBiographyLinkIndex([...peopleEn.values()].map(p => ({id: p.id, path: p.path, names: [p.nombre, ...(p.aliases || [])], nac: p.nac, muer: p.muer}))),
};
const mentionTargets = locale => EVENTOS.map(event => ({id: event.id, path: eventPath(eventRouteById(event.id), locale), names: [event[locale].nombre, ...(event[locale].alias || [])]}));
const MENTION_TARGETS = {es: mentionTargets('es'), en: mentionTargets('en')};

const map = {...await readJson('data/cartography/corridor-locations.json'), burgundy: await readJson('data/cartography/burgundian-locations.json')};
// Effective rule over a territory in a year (reigns, principalities, sultanates, doges…, also as co-ruler or
// jure uxoris; not regencies, delegated governments, claims or titles). A rule that ends or begins in that year
// counts, so a year of succession shows both rulers.
const RULING = new Set(['efectivo', 'corregente', 'jure uxoris']);
const reignsIn = (territory, y) => PERSONAS.flatMap(p => (p.gobiernos || [])
  .filter(g => g.territorio === territory && RULING.has(g.condicion) && g.clase !== 'regencia' && g.desde <= y && g.hasta >= y)
  .map(g => ({persona: p, desde: g.desde, hasta: g.hasta, titulo: g.titulo || ''})));
// Dated events shown around each year: not births, marriages or pontificates; deaths only of the year's rulers.
const SKIP = new Set(['nacimiento', 'matrimonio', 'pontificado', 'pontificado_disputado', 'sede_vacante', 'fallecimiento']);
const WINDOW = 10, MAX_DATES = 24;

if (ANIOS.length !== YEARS.length || ANIOS.some((item, i) => item.anio !== YEARS[i])) throw new Error('src/content/anios no tiene los mismos años que rutas.js');
const index = {es: [], en: []};
for (const [i, text] of ANIOS.entries()) {
  const y = text.anio;
  const mosaic = europeMosaicAt(map, y, PERSONAS);
  const cells = new Map();
  for (const [, layers] of mosaic.byLocation) if (layers.length) cells.set(layers[0].entityId, (cells.get(layers[0].entityId) || 0) + 1);
  const states = [...cells].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'es'));
  // Rulers of the states on the map, grouped by person, the largest holdings first.
  const byPerson = new Map();
  for (const [name, count] of states) {
    if (!TERRITORIOS[name]) continue;
    for (const reign of reignsIn(name, y)) {
      if (!peopleEs.has(reign.persona.id)) continue;
      if (!byPerson.has(reign.persona.id)) byPerson.set(reign.persona.id, {id: reign.persona.id, celdas: 0, reinos: []});
      const entry = byPerson.get(reign.persona.id);
      entry.celdas += count;
      entry.reinos.push({territorio: name, desde: reign.desde, hasta: reign.hasta});
    }
  }
  const rulers = [...byPerson.values()].sort((a, b) => b.celdas - a.celdas || a.id.localeCompare(b.id)).slice(0, 30);
  const rulerIds = new Set(rulers.map(r => r.id));
  const sovereigns = PERSONAS.filter(p => (p.gobiernos || []).some(g => g.desde <= y && g.hasta >= y && g.condicion === 'efectivo')).length;
  const living = PERSONAS.filter(p => Number.isFinite(p.nac) && Number.isFinite(p.muer) && p.nac <= y && p.muer >= y).length;
  const around = HISTORICAL_EVENTS.filter(e => Math.abs(year(e.inicio.valor) - y) <= WINDOW && (!SKIP.has(e.tipo) || (e.tipo === 'fallecimiento' && (e.personas || []).some(id => rulerIds.has(id)))))
    .sort((a, b) => Math.abs(year(a.inicio.valor) - y) - Math.abs(year(b.inicio.valor) - y) || a.inicio.valor.localeCompare(b.inicio.valor))
    .slice(0, MAX_DATES).sort((a, b) => a.inicio.valor.localeCompare(b.inicio.valor));
  const largest = states.filter(([name]) => TERRITORIOS[name] && reignsIn(name, y).length).slice(0, 6).map(([name]) => name);

  for (const locale of ['es', 'en']) {
    const en = locale === 'en', t = text[locale];
    // Sources: the dated records first (the source of each date), then the event pages' own sources.
    const fuentes = [], keyOf = new Map();
    const addSource = (source, locator) => {
      if (!source?.url) return null;
      const key = source.url;
      if (!keyOf.has(key)) { keyOf.set(key, fuentes.length); fuentes.push({titulo: source.title || source.titulo, url: source.url, ...(locator ? {localizador: locator} : {})}); }
      return keyOf.get(key);
    };
    const secciones = t.secciones.map(part => {
      const refs = [];
      for (const id of part.fechas || []) {
        const record = DATED.get(id);
        if (!record) throw new Error(`Año ${y}: la fecha ${id} no está en el modelo de fechas`);
        const source = record.fuentes?.[0];
        if (!source) throw new Error(`Año ${y}: la fecha ${id} no tiene fuente`);
        refs.push(addSource(source, en ? source.locatorEn || source.locator : source.locator));
      }
      for (const id of part.eventos || []) {
        const event = EVENTS.get(id);
        if (!event) throw new Error(`Año ${y}: acontecimiento desconocido ${id}`);
        for (const f of event.fuentes.slice(0, 2)) refs.push(addSource({title: f.titulo, url: f.url}, en ? f.localizadorEn || f.localizador : f.localizador));
      }
      return {titulo: part.titulo, texto: part.texto, fuentes: [...new Set(refs.filter(n => n !== null))]};
    });
    const subject = {id: `anio:${y}`, nac: y - 60, muer: y + 20};
    const texts = [t.resumen, ...t.secciones.map(part => part.texto)];
    const related = t.secciones.flatMap(part => (part.fechas || []).flatMap(id => DATED.get(id).personas || []));
    const people = biographyLinks(subject, texts, linkIndex[locale], related).map(({t: text, p}) => ({t: text, p}));
    const events = eventMentions(texts, MENTION_TARGETS[locale]).map(({t: text, p}) => ({t: text, p}));
    const largestNames = await Promise.all(largest.map(name => territoryRef(name, locale)));
    const nombre = en ? `Europe in ${y}` : `Europa en ${y}`;
    const data = {
      id: y, anio: y, slug: yearCatalogSlug(y, locale), path: yearPath(y, locale), alterna: yearPath(y, en ? 'es' : 'en'),
      nombre, resumen: t.resumen,
      mapa: {
        atlas: `/${locale}?atlas=1&escena=europa&anio=${y}`,
        alt: en
          ? `Political map of Europe in ${y} from the Atlas data. The largest states on the map are ${largestNames.map(s => s.nombre).join(', ')}.`
          : `Mapa político de Europa en ${y} según los datos del Atlas. Los Estados más extensos del mapa son ${largestNames.map(s => s.nombre).join(', ')}.`,
      },
      cifras: {estados: states.length, soberanos: sovereigns, personas: living, fechas: around.length, ventana: WINDOW},
      secciones, fuentes,
      enlaces: [...people, ...events.filter(event => !people.some(person => person.t === event.t))],
      gobernantes: await Promise.all(rulers.map(async r => ({
        ...personRef(r.id, locale), retrato: personThumbnail(r.id),
        reinos: await Promise.all(r.reinos.map(async reign => ({...await territoryRef(reign.territorio, locale), desde: reign.desde, hasta: reign.hasta}))),
      }))),
      hitos: around.map(e => {
        const route = eventRouteByDate(e.id);
        return {fecha: e.inicio.valor, precision: e.inicio.precision, calendario: e.inicio.calendario, titulo: e.titulo?.[locale] || e.titulo?.es, tipo: e.tipo, ...(route ? {path: eventPath(route, locale)} : {})};
      }),
      anterior: YEARS[i - 1] ? {anio: YEARS[i - 1], path: yearPath(YEARS[i - 1], locale)} : null,
      siguiente: YEARS[i + 1] ? {anio: YEARS[i + 1], path: yearPath(YEARS[i + 1], locale)} : null,
    };
    if (!data.fuentes.length || data.secciones.some(part => !part.fuentes.length)) throw new Error(`Año ${y}: cada sección necesita fuentes`);
    await writeJson(`public/catalogos/${data.slug}.json`, data);
    index[locale].push({anio: y, nombre, path: data.path, resumen: t.resumen, estados: states.length, soberanos: sovereigns});
  }
}
await writeJson(`public/catalogos/${YEAR_INDEX_SLUG.es}.json`, {nombre: 'Europa por años', slug: YEAR_INDEX_SLUG.es, path: YEAR_INDEX.es, items: index.es});
await writeJson(`public/catalogos/${YEAR_INDEX_SLUG.en}.json`, {nombre: 'Europe year by year', slug: YEAR_INDEX_SLUG.en, path: YEAR_INDEX.en, items: index.en});
console.log(`Europa por años: ${YEARS.length} páginas en cada idioma (${YEARS.join(', ')}).`);
