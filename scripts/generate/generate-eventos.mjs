import '../../src/features/public/tables/all.js';
import {HOUSE_MAPS} from '../../src/domain/genealogy/animatedHouses.js';
import {EXHIBITED} from '../../src/content/eventos/exhibit.js';
import {MARRIAGE_MILESTONES} from '../../src/data/datedEvents1020.js';
import {eventConnections} from '../../src/content/eventos/conexiones.js';
// 8.1.0 · The data of the event pages and of their two indexes, in public/catalogos (evento-<slug>.json,
// event-<slug>.json, eventos.json, events-en.json). Runs after the person, story and English generators, whose
// output it reads: names, titles and paths of the people, houses, territories and stories it links to.
// Dates, calendars and the dating source come from the historical-dates model, never from the event file.
import fs from 'node:fs/promises';
import {EVENT_ARTWORKS_831} from '../../src/content/eventos/artworks831.js';
import {EVENT_ARTWORKS_841} from '../../src/content/eventos/artworks841.js';
import {EVENT_ARTWORKS_V11} from '../../src/content/eventos/artworksV11.js';
import {EVENT_ARTWORKS_V13} from '../../src/content/eventos/artworksV13.js';
import {EVENT_ARTWORKS_V14} from '../../src/content/eventos/artworksV14.js';
const EVENT_ARTWORKS = {...EVENT_ARTWORKS_831, ...EVENT_ARTWORKS_841, ...EVENT_ARTWORKS_V11, ...EVENT_ARTWORKS_V13, ...EVENT_ARTWORKS_V14};
import {FICHAS_TERRITORIOS} from '../../src/content/territorios/fichas.js';
import {FICHAS_DINASTIAS} from '../../src/content/dinastias/fichas.js';
import {dynastyTexts} from '../../src/domain/genealogy/dynastyTexts.js';
import {EVENTOS} from '../../src/content/eventos/index.js';
import {EVENT_ROUTES, EVENT_BASE, eventRouteById, eventPath, eventCatalogSlug, EVENT_INDEX, EVENT_INDEX_SLUG} from '../../src/content/eventos/rutas.js';
import {HISTORICAL_EVENTS} from '../../src/data/historicalEvents.js';
import {TERRITORIOS} from '../../src/data/territorios.js';
import {isNamedDynasty} from '../../src/data/dynastyNames.js';
import {profileEntityPath} from '../../src/features/english/profilePresentation.js';
import {TRANSLATED_PEOPLE,TRANSLATED_STORIES} from '../../src/features/english/translatedRoutes.js';
import {englishRoute} from '../../src/features/english/routes.js';
import {buildBiographyLinkIndex, biographyLinks} from '../../src/domain/people/biographyLinks.js';
import {eventMentions} from '../../src/domain/events/eventMentions.js';

// 14.2.0 · The artwork of an event as the index and the neighbouring pages show it.
function artworkThumb(id, locale) {
  const art = EVENT_ARTWORKS[id];
  if (!art) return null;
  return {src: art.srcSet?.split(' ')[0] || art.src, full: art.src, width: art.width, height: art.height, title: art[locale]?.title || art.title, artist: art[locale]?.artist || art.artist};
}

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
for (const file of await fs.readdir('public/historias-meta')) if (file.endsWith('.json')) storiesEs.push({...await readJson(`public/historias-meta/${file}`), file: `public/historias-meta/${file}`});
const storiesEn = [];
for (const route of TRANSLATED_STORIES) { const page = await englishPage(`/en/story/${route.en}`); if (page?.pasos) storiesEn.push({...page, esSlug: route.es, file: `public/english-meta/${englishRoute(`/en/story/${route.en}`).slug}.json`}); }
const shortName = (name, tipo) => tipo === 'batalla' ? name.replace(/^(Batalla|Battle|Socorro|Relief) (de|of) (la |las |los |the )?/i, '') : name;
const mentions = (text, name) => new RegExp(`(?<![\\p{L}])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'u').test(text || '');
function relatedStories(event, year, locale) {
  const name = event[locale].nombre, short = shortName(name, event.tipo);
  const list = locale === 'en' ? storiesEn : storiesEs, out = [];
  for (const story of list) {
    const steps = story.pasos || [];
    const linked = steps.findIndex(step => step.evento === event.id);
    const index = linked >= 0 ? linked : steps.findIndex((step, i) => {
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
function weddingLinks(event, locale) {
  if (event.tipo !== 'matrimonio') return {};
  const [first, second] = event.personas;
  if (event.personas.length !== 2 || !peopleEs.get(first).conyugesIds.includes(second))
    throw Error('Marriage absent from family tree: '+event.id);
  const parents = event.personas.map(id => {
    const {padre,madre} = peopleEs.get(id);
    return [padre,madre].map(parent=>{
      const ref = personRef(parent,locale);
      if (!ref?.path) throw Error('Missing parent '+parent+' in '+event.id);
      return ref;
    });
  });
  const query = new URLSearchParams({atlas:'1'});
  for (const id of [...event.personas,...parents.flat().map(p=>p.id)]) query.append('seleccion',id);
  const phases = event.phases.map(([key,fuente,labels,personId])=>{
    const fecha = DATED.get(key === 'wedding' ? event.fecha : key)?.inicio || MARRIAGE_MILESTONES[key];
    const phase = {fecha,fuente,person:personId ? personRef(personId,locale) : undefined,texto:labels[locale==='en'?1:0]};
    if (!event.fuentes[phase.fuente]) throw Error('Missing source for '+event.id);
    return {...phase, mapa:`/${locale}?atlas=1&escena=europa&anio=${phase.fecha.valor.slice(0,4)}`};
  });
  const other = event.companion && EVENTOS.find(e=>e.id===event.companion);
  const related = other && {nombre:other[locale].nombre,path:eventPath(eventRouteById(other.id),locale)};
  return {matrimonio:{parents, phases, related, tree:`/${locale}?${query}`}};
}

async function entityRef(kind, name, locale) {
  const path = profileEntityPath(kind, name, locale);
  if (locale === 'es') return {nombre: name, path};
  if (!path.startsWith('/en/')) return {nombre: name, path, es: true};
  return {nombre: (await englishPage(path))?.nombre || name, path};
}

const year = value => Number(String(value).slice(0, 4));
// 8.2.0: the names by which a text may mention each event, per language (its name and its `alias`).
const mentionTargets = locale => EVENTOS.map(event => ({id: event.id, path: eventPath(eventRouteById(event.id), locale), names: [event[locale].nombre, ...(event[locale].alias || [])]}));
const MENTION_TARGETS = {es: mentionTargets('es'), en: mentionTargets('en')};
const inventory = {dates: HISTORICAL_EVENTS.map(r=>r.id), events:{}, reverse:{people:{}, houses:{}, territories:{}}};
if (DATED.size !== inventory.dates.length) throw Error('Duplicate historical date ID');
const eventEvidence = {es:new Map(),en:new Map()};
const dated = EVENTOS.map(event => {
  const record = DATED.get(event.fecha);
  if (!record) throw new Error(`Evento ${event.id}: la fecha ${event.fecha} no está en el modelo de fechas`);
  if (!eventRouteById(event.id)) throw new Error(`Evento ${event.id}: sin ruta en src/content/eventos/rutas.js`);
  return {event, record, anio: year(record.inicio.valor)};
}).sort((a, b) => a.record.inicio.valor.localeCompare(b.record.inicio.valor));

const {EVENTOS_HISTORICOS} = await import('../../src/data/historias.js');
const ATLAS_IDS = new Set(EVENTOS_HISTORICOS.map(item => item.id));
const index = {es: [], en: []};
for (const [i, {event, record, anio}] of dated.entries()) {
  if (inventory.events[event.id] || !event.tipo || !record.inicio.calendario) throw Error('Invalid event '+event.id);
  const entry = inventory.events[event.id] = {dateId:event.fecha, type:event.tipo, people:event.personas, territories:event.territorios, pages:{}};
  const route = eventRouteById(event.id);
  for (const locale of ['es', 'en']) {
    const text = event[locale], en = locale === 'en';
    if (route[locale] !== text.slug) throw new Error(`Evento ${event.id}: el slug ${locale} no coincide con rutas.js`);
    if (route.fecha !== event.fecha) throw new Error(`Evento ${event.id}: la fecha no coincide con rutas.js`);
    const atlasId = ATLAS_IDS.has(record.eventoBaseId) ? record.eventoBaseId : undefined;
    if (route.atlas !== atlasId) throw new Error(`Evento ${event.id}: rutas.js debe llevar atlas: ${atlasId || '(nada)'}`);
    for (const id of event.personas) if (!peopleEs.has(id)) throw new Error(`Evento ${event.id}: persona desconocida ${id}`);
    for (const name of event.territorios) if (!TERRITORIOS[name]) throw new Error(`Evento ${event.id}: territorio desconocido ${name}`);
    const personas = event.personas.map(id => personRef(id, locale) || {...personRef(id, 'es'), es: true});
    const dynastyNames = [...new Set(event.personas.map(id => peopleEs.get(id).dinastia).filter(isNamedDynasty))];
    const source = record.fuentes?.[0];
    const neighbour = item => item && {nombre: item.event[locale].nombre, path: eventPath(eventRouteById(item.event.id), locale), anio: item.anio, imagen: artworkThumb(item.event.id, locale)};
    const subject = {id: `evento:${event.id}`, nac: anio - 50, muer: anio + 10};
    const pactId = {'pirineos-1659':'san-juan-luz-1660','san-juan-luz-1660':'pirineos-1659'}[event.id];
    const pact = EVENTOS.find(e=>e.id===pactId);
    const data = {
      pacto:pact && {nombre:pact[locale].nombre,path:eventPath(eventRouteById(pactId),locale)},
      fechaId: event.fecha, ...eventConnections(event, locale), ...weddingLinks(event, locale),
      id: event.id, slug: eventCatalogSlug(route, locale), path: eventPath(route, locale), alterna: eventPath(route, en ? 'es' : 'en'),
      nombre: text.nombre, tipo: event.tipo, anio, lugar: text.lugar, resumen: text.resumen,
      fecha: {...record.inicio, ...(record.fin ? {fin: record.fin.valor} : {})},
      imagen: EVENT_ARTWORKS[event.id] ? {...EVENT_ARTWORKS[event.id], ...EVENT_ARTWORKS[event.id][locale], es: undefined, en: undefined} : null,
      fechaFuente: source ? {titulo: source.title, url: source.url, localizador: en ? source.locatorEn || source.locator : source.locator} : null,
      secciones: text.secciones.map(part => ({year:part.year, titulo: part.titulo, texto: part.texto, fuentes: part.fuentes || []})),
      fuentes: event.fuentes.map(f => ({titulo: f.titulo, url: f.url, localizador: en ? f.localizadorEn || f.localizador : f.localizador})),
      enlaces: [
        ...biographyLinks(subject, [text.resumen, ...text.secciones.map(part => part.texto)], linkIndex[locale], event.personas).map(({t, p}) => ({t, p})),
        ...eventMentions([text.resumen, ...text.secciones.map(part => part.texto)], MENTION_TARGETS[locale].filter(item => item.id !== event.id)).map(({t, p}) => ({t, p})),
      ],
      personas,
      dinastias: await Promise.all(dynastyNames.map(async name => {
        const ref = await entityRef('dinastia', name, locale);
        const map = HOUSE_MAPS[name];
        if (map && anio >= map.from && anio <= map.to) {
          ref.mapa = ref.path + '?anio=' + anio + (en && !ref.es ? '#lands' : '#tierras');
        }
        return ref;
      })),
      territorios: await Promise.all(event.territorios.map(name => entityRef('territorio', name, locale))),
      historias: relatedStories(event, anio, locale),
      mapa: `/${locale}?atlas=1&escena=europa&anio=${event.anioAtlas || anio}`,
      anterior: neighbour(dated[i - 1]), siguiente: neighbour(dated[i + 1]),
    };
    const opening = data.secciones[0];
    eventEvidence[locale].set(event.id, {
      id:event.id, name:data.nombre, path:data.path+'#evidence-section-1', year:anio,
      text:opening.texto, source:data.fuentes[opening.fuentes[0]]
    });
    entry.pages[locale] = {path:data.path, place:data.lugar, map:data.mapa};
    if (locale === 'es') {
      entry.houses = dynastyNames;
      for (const [kind, reverse] of Object.entries(inventory.reverse)) {
        for (const key of entry[kind]) (reverse[key] ??= []).push(event.id);
      }
    } else if (data.alterna !== entry.pages.es.path) throw Error('Invalid alternate '+event.id);
    await writeJson(`public/catalogos/${data.slug}.json`, data);
    const thumbnail = artworkThumb(event.id, locale);
    const imagen = thumbnail && EXHIBITED.includes(event.id) ? {...data.imagen, ...thumbnail} : thumbnail;
    index[locale].push({id: event.id, nombre: text.nombre, ...(text.alias ? {alias: text.alias} : {}), path: data.path, anio, fecha: data.fecha, tipo: event.tipo, lugar: text.lugar, resumen: text.resumen, imagen});
  }
}
await writeJson(`public/catalogos/${EVENT_INDEX_SLUG.es}.json`, {nombre: 'Acontecimientos de la historia de Europa', slug: EVENT_INDEX_SLUG.es, path: EVENT_INDEX.es, items: index.es});
await writeJson(`public/catalogos/${EVENT_INDEX_SLUG.en}.json`, {nombre: 'Events in European history', slug: EVENT_INDEX_SLUG.en, path: EVENT_INDEX.en, items: index.en});

// 8.2.0 · Person pages: the events each protagonist took part in (`eventos`), and the first mention of an
// event in the biography, added to its links (`enlacesBio`). Both are recomputed on every run, so running
// this generator again leaves the person files as one run would.
const isEventPath = path => path.startsWith(`${EVENT_BASE.es}/`) || path.startsWith(`${EVENT_BASE.en}/`);
const PERSON_PATH = /^\/(?:es\/persona|en\/person)\//;
// 14.5.0 · The card shows the event's artwork, in a size that suits a third of the page.
function eventPicture(id, locale) {
  const art = artworkThumb(id, locale);
  return art ? {imagen: {src: art.src, width: art.width, height: art.height, title: art.title}} : {};
}
const byPerson = new Map();
for (const {event, anio} of dated) for (const id of event.personas) {
  if (!byPerson.has(id)) byPerson.set(id, []);
  byPerson.get(id).push({event, anio});
}
let cards = 0, inBio = 0;
for (const locale of ['es', 'en']) {
  const people = locale === 'en' ? peopleEn : peopleEs;
  for (const [id, person] of people) {
    const file = locale === 'en' ? `public/english-meta/person-${TRANSLATED_PEOPLE.find(route => route.id === id).en}.json` : `public/personas-meta/${person.slug}.json`;
    const before = JSON.stringify(person);
    const list = (byPerson.get(id) || []).map(({event, anio}) => ({t: event[locale].nombre, p: eventPath(eventRouteById(event.id), locale), anio, ...eventPicture(event.id, locale)}));
    if (list.length) { person.eventos = list; cards++; } else delete person.eventos;
    const texts = person.biografiaExtensa?.length ? person.biografiaExtensa.map(part => part.texto) : [person.biografia || (locale === 'en' ? person.summary : person.resumen)];
    const own = (person.enlacesBio || []).filter(link => !isEventPath(link.p));
    // V13: «hijo de Felipe el Atrevido y Margarita de Flandes» names the couple, not their wedding: a person already linked keeps the words.
    const found = eventMentions(texts, MENTION_TARGETS[locale]).map(({t, p}) => ({t, p})).filter(({t}) => !own.some(link => PERSON_PATH.test(link.p) && t.includes(link.t)));
    inBio += found.length;
    if (own.length || found.length) person.enlacesBio = [...own, ...found]; else delete person.enlacesBio;
    if (JSON.stringify(person) !== before) await writeJson(file, person);
  }
}
// Story chapters: the first mention of each event in a chapter links to its page (`pasos[].enlaces`).
let inStories = 0;
for (const [locale, list] of [['es', storiesEs], ['en', storiesEn]]) for (const story of list) {
  const {file, esSlug, ...data} = story, before = JSON.stringify(data);
  for (const step of data.pasos || []) {
    const found = eventMentions([step.texto], MENTION_TARGETS[locale]).map(({t, p}) => ({t, p}));
    inStories += found.length;
    if (found.length) step.enlaces = found; else delete step.enlaces;
  }
  if (JSON.stringify(data) !== before) await writeJson(file, data);
}
console.log(`Acontecimientos en historias: ${inStories} menciones enlazadas en capítulos (es + en).`);
// 8.4.0 · Houses and territories: the first mention by name of a person or an event in their texts links to
// its page (`enlaces`), as in biographies. The house's members and the territory's rulers settle shared names,
// and the years they cover stand for the subject's lifetime. Recomputed on every run.
const entityTexts = (data, kind) => kind === 'dinastia'
  ? dynastyTexts(data)
  : [data.resumen, data.historia?.origen, data.historia?.gobierno, data.historia?.desenlace, ...(data.evolucion || []).map(item => item.texto), ...(data.instituciones || []).map(item => item.texto)];
const entityPeople = (data, kind) => kind === 'dinastia' ? (data.miembros || []).map(p => p.id) : (data.gobiernos || []).map(g => g.persona?.id);
function entitySubject(data, kind, key) {
  const years = [...(data.gobiernos || []).flatMap(g => [g.desde, g.hasta]), ...(data.miembros || []).flatMap(p => [p.nac, p.muer])].filter(Number.isFinite);
  return {id: `${kind}:${key}`, nac: years.length ? Math.min(...years) : undefined, muer: years.length ? Math.max(...years) : undefined};
}
// V12: `conEnlace` in a territory card (V13: or in a house profile) says who a name shared by several people means there («Carlos V» in the
// Low Countries, where two called Alejandro Farnesio governed): nobody else competes for the names of those people.
function settledIndex(index, chosen) {
  if (!chosen?.length) return index;
  const own = item => chosen.includes(item.entry.id) && item.principal && item.kind !== 'weak';
  return {...index, byForm: new Map([...index.byForm].map(([form, items]) => [form, items.some(own) ? items.filter(own) : items]))};
}
let entityLinks = 0, entityPages = 0;
const entityFiles = [
  ...(await fs.readdir('public/dinastias-meta')).filter(f => f.endsWith('.json') && f !== 'index.json').map(f => ({file: `public/dinastias-meta/${f}`, kind: 'dinastia', locale: 'es'})),
  ...(await fs.readdir('public/territorios-meta')).filter(f => f.endsWith('.json') && f !== 'index.json').map(f => ({file: `public/territorios-meta/${f}`, kind: 'territorio', locale: 'es'})),
  ...(await fs.readdir('public/english-meta')).filter(f => /^(dynasty|territory)-.+\.json$/.test(f)).map(f => ({file: `public/english-meta/${f}`, kind: f.startsWith('dynasty-') ? 'dinastia' : 'territorio', locale: 'en'})),
];
for (const {file, kind, locale} of entityFiles) {
  const data = await readJson(file);
  if (!data?.nombre) continue;
  const before = JSON.stringify(data), texts = entityTexts(data, kind).filter(text => typeof text === 'string' && text.trim());
  const related = inventory.reverse[kind==='dinastia'?'houses':'territories'][data.key||data.nombre] || [];
  if(related.length) data.eventEvidence=related.map(id=>eventEvidence[locale].get(id));
  else delete data.eventEvidence;
  const settled = (kind === 'territorio' ? FICHAS_TERRITORIOS : FICHAS_DINASTIAS)[data.key || data.nombre]?.conEnlace || [];
  const people = biographyLinks(entitySubject(data, kind, data.key || data.nombre), texts, settledIndex(linkIndex[locale], settled), [...settled, ...entityPeople(data, kind)]).filter(({t}) => !data.sinEnlace?.includes(t)).map(({t, p}) => ({t, p}));
  const events = eventMentions(texts, MENTION_TARGETS[locale]).map(({t, p}) => ({t, p}));
  const found = [...people, ...events.filter(event => !people.some(person => person.t === event.t))];
  if (found.length) { data.enlaces = found; entityPages++; entityLinks += found.length; } else delete data.enlaces;
  if (JSON.stringify(data) !== before) await writeJson(file, data);
}
console.log(`Casas y territorios: ${entityLinks} enlaces en ${entityPages} fichas (es + en).`);
console.log(`Acontecimientos en fichas: ${cards} tarjetas y ${inBio} menciones enlazadas en biografías (es + en).`);
if (EVENT_ROUTES.length !== EVENTOS.length) throw new Error('rutas.js y src/content/eventos no tienen los mismos acontecimientos');
console.log(`Acontecimientos: ${EVENTOS.length} páginas en cada idioma.`);

for (const [kind, reverse] of Object.entries(inventory.reverse)) {
  for (const [id, entry] of Object.entries(inventory.events)) {
    for (const key of entry[kind]) if (!reverse[key]?.includes(id)) throw Error('Missing link '+id+' '+key);
  }
}
await writeJson('public/event-connections.json', inventory);
