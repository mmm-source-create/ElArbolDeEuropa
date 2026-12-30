// 6.0.10: schema.org data for the static HTML. People carry their dates,
// parents, spouses and children; every record carries its breadcrumb trail.
import {translatedEquivalent} from '../english/routes.js';
import {canonicalPath} from './publicMeta.js';
import {dayFromPath, formatDay, GROUPS, groupOf} from './onThisDayDates.js';
import {SITE_NAME, SITE_NAME_EN, SUPPORT_URL} from '../../app/siteConfig.js';
import {INFO_META} from './infoPages.js';
import {STATISTICS_META, statisticsLocale} from './statisticsRoutes.js';
import {DH_META, dhLocale} from './dhAwards.js';
import {yearFromCatalogSlug, YEAR_INDEX_SLUG} from '../../content/anios/rutas.js';
import {questionFromCatalogSlug, questionCard, QUESTION_INDEX, QUESTION_INDEX_SLUG} from '../../content/preguntas/rutas.js';
import {homeMapImage} from './homeMapAssets.js';
import {authorityLinks} from './authorityLinks.js';

const absolute = (path, siteUrl) => new URL(canonicalPath(path), siteUrl).href;
const year = (value, approx) => value == null || approx ? undefined : String(value);

function relative(p, locale, siteUrl) {
  if (!p?.nombre) return null;
  const es = p.slug ? `/es/persona/${p.slug}` : null;
  const path = locale === 'en' ? (p.path?.startsWith('/en/') ? p.path : es && translatedEquivalent(es, 'en')) : (p.path?.startsWith('/es/') ? p.path : es);
  return {'@type': 'Person', name: p.nombre, ...(path ? {url: absolute(path, siteUrl)} : {})};
}

const relatives = (list, locale, siteUrl) => (list || []).map(p => relative(p, locale, siteUrl)).filter(Boolean);

// 6.1.0: the works a page cites, as schema.org CreativeWorks. Only sources with
// a web address; at most 12, in the page's own order.
export function citations(fuentes, limit = 12) {
  const seen = new Set(), out = [];
  for (const f of fuentes || []) {
    const url = typeof f === 'object' && f ? f.url : null, name = typeof f === 'object' && f ? (f.titulo || f.label || f.title) : null;
    if (!url || !/^https?:\/\//.test(url) || seen.has(url)) continue;
    seen.add(url);
    out.push({'@type': 'CreativeWork', ...(name ? {name} : {}), url});
    if (out.length === limit) break;
  }
  return out;
}

const siteRef = siteUrl => ({'@id': `${new URL('/', siteUrl).href}#website`});
const publisherRef = siteUrl => ({'@id': `${new URL('/', siteUrl).href}#organization`});
// Articles name their author in full: a bare @id is not enough on a page without the Organization node.
const publisher = siteUrl => ({...publisherRef(siteUrl), '@type': 'Organization', name: SITE_NAME, url: new URL('/', siteUrl).href, logo: {'@type': 'ImageObject', url: new URL('/brand/apple-touch-icon.png', siteUrl).href}});

// The page that carries the record: language, site and the works it cites.
function webPage(type, {url, name, description, locale, about, cited, siteUrl, extra = {}}) {
  return {'@type': type, '@id': `${url}#webpage`, url, name, ...(description ? {description} : {}), inLanguage: locale === 'en' ? 'en' : 'es', isPartOf: siteRef(siteUrl), ...(about ? {about} : {}), ...(cited?.length ? {citation: cited} : {}), ...extra};
}

function breadcrumbs(items, siteUrl) {
  return {'@type': 'BreadcrumbList', itemListElement: items.map(([name, path], index) => ({'@type': 'ListItem', position: index + 1, name, item: absolute(path, siteUrl)}))};
}

export function personJsonLd(p, {locale = 'es', path, description, siteUrl}) {
  const en = locale === 'en';
  const label = value => (en && p.englishLabels?.[value]) || value;
  const person = {
    '@type': 'Person',
    '@id': `${absolute(path, siteUrl)}#person`,
    name: p.nombre,
    url: absolute(path, siteUrl),
    description,
    ...(p.aliases?.length || p.searchAliases?.length ? {alternateName: [...new Set([...(p.aliases || []), ...(p.searchAliases || [])])].filter(name => name !== p.nombre).slice(0, 8)} : {}),
    ...(year(p.nac, p.nacAprox) ? {birthDate: year(p.nac, p.nacAprox)} : {}),
    ...(year(p.muer, p.muerAprox) ? {deathDate: year(p.muer, p.muerAprox)} : {}),
    ...((en ? p.role : p.titulo) ? {jobTitle: en ? p.role : p.titulo} : {}),
    ...(p.imagen ? {image: absolute(p.imagen, siteUrl)} : {}),
    // 8.5.1: the identifiers the page shows, verified against the person's sources and dates.
    ...(authorityLinks(p.identificadores).length ? {sameAs: authorityLinks(p.identificadores).map(link => link.url)} : {}),
  };
  for (const [field, list] of [['parent', p.padres], ['spouse', p.conyuges], ['children', p.hijos]]) {
    const items = relatives(list, locale, siteUrl);
    if (items.length) person[field] = items;
  }
  const offices = [...new Set((p.gobiernos || []).map(g => `${label(g.titulo)} · ${label(g.territorio)}`))];
  if (offices.length) person.hasOccupation = offices.slice(0, 10).map(name => ({'@type': 'Occupation', name}));
  const trail = en ? [['Home', '/en'], ['People', '/en/people'], [p.nombre, path]] : [['Inicio', '/es'], ['Personas', '/es/personas'], [p.nombre, path]];
  // 8.5.1: the review the page shows (newest review of its claims), by the project.
  const review = /^\d{4}-\d{2}-\d{2}$/.test(p.revision?.fecha || '') ? {dateModified: p.revision.fecha, author: publisherRef(siteUrl)} : {};
  const page = webPage('WebPage', {url: absolute(path, siteUrl), name: p.nombre, locale, about: {'@id': person['@id']}, cited: citations(p.fuentes), siteUrl, extra: {...review, publisher: publisher(siteUrl)}});
  return {'@context': 'https://schema.org', '@graph': [person, page, breadcrumbs(trail, siteUrl)]};
}

export function entityJsonLd(kind, data, {locale = 'es', path, description, siteUrl}) {
  const en = locale === 'en';
  const catalogue = kind === 'dinastia' ? (en ? ['Dynasties', '/en/dynasties'] : ['Dinastías', '/es/dinastias']) : (en ? ['Territories', '/en/territories'] : ['Territorios', '/es/territorios']);
  const name = kind === 'dinastia' && !en ? `Casa de ${data.nombre}` : data.nombre;
  const url = absolute(path, siteUrl), cited = citations(data.fuentes);
  const trail = breadcrumbs([[en ? 'Home' : 'Inicio', en ? '/en' : '/es'], catalogue, [name, path]], siteUrl);
  if (kind === 'territorio') {
    // A historical polity: schema.org has no type for a kingdom that no longer
    // exists, and AdministrativeArea is the closest one search engines read.
    const place = {'@type': 'AdministrativeArea', '@id': `${url}#place`, name: data.nombre, url, ...(description ? {description} : {}), ...(data.aliases?.length ? {alternateName: data.aliases.filter(a => a && a !== data.nombre).slice(0, 8)} : {})};
    return {'@context': 'https://schema.org', '@graph': [place, webPage('WebPage', {url, name, description, locale, about: {'@id': place['@id']}, cited, siteUrl}), trail]};
  }
  // A house is a family, not an organisation: the page is a collection of its members.
  const members = (data.miembros || []).filter(m => m?.nombre).slice(0, 50).map((m, index) => {
    const ref = relative(m, locale, siteUrl);
    return {'@type': 'ListItem', position: index + 1, item: ref};
  });
  const list = {'@type': 'ItemList', name: en ? `Members of the ${data.nombre} house` : `Miembros de la casa de ${data.nombre}`, numberOfItems: data.total || members.length, itemListElement: members};
  return {'@context': 'https://schema.org', '@graph': [webPage('CollectionPage', {url, name, description, locale, cited, siteUrl, extra: {mainEntity: list}}), trail]};
}

// The site and its publisher, on both homes. The same @id lets every page refer to them.
export function siteJsonLd({locale = 'es', path, description, siteUrl, stats}) {
  const en = locale === 'en', root = new URL('/', siteUrl).href;
  // 7.19.0: the Spanish people catalogue filters by ?q= (the English catalogue has no search by address).
  const search = {'@type': 'SearchAction', target: {'@type': 'EntryPoint', urlTemplate: `${absolute('/es/personas', siteUrl)}?q={search_term_string}`}, 'query-input': 'required name=search_term_string'};
  const site = {'@type': 'WebSite', '@id': `${root}#website`, url: absolute(en ? '/en' : '/es', siteUrl), name: en ? SITE_NAME_EN : SITE_NAME, alternateName: en ? SITE_NAME : SITE_NAME_EN, inLanguage: ['es', 'en'], description, publisher: publisherRef(siteUrl), potentialAction: search};
  const organization = {'@type': 'Organization', '@id': `${root}#organization`, name: SITE_NAME, alternateName: SITE_NAME_EN, url: root, logo: {'@type': 'ImageObject', url: new URL('/brand/apple-touch-icon.png', siteUrl).href, width: 180, height: 180}, sameAs: [SUPPORT_URL]};
  const graph = [site, organization, webPage('WebPage', {url: absolute(path, siteUrl), name: en ? SITE_NAME_EN : SITE_NAME, description, locale, siteUrl, extra: stats ? {mainEntity: {'@id': `${root}#dataset`}} : {}})];
  if (stats) graph.push(datasetJsonLd({locale, siteUrl, stats}));
  return {'@context': 'https://schema.org', '@graph': graph};
}

// 7.19.0: the database behind the Atlas, described as a schema.org Dataset with
// its current size, so search and answer engines can cite what it covers.
export function datasetJsonLd({locale = 'es', siteUrl, stats}) {
  const en = locale === 'en', root = new URL('/', siteUrl).href;
  const fmt = value => Number(value || 0).toLocaleString(en ? 'en-GB' : 'es-ES');
  const description = en
    ? `Historical genealogy of European royalty and nobility, 1200–1800: ${fmt(stats.personas)} people with dates, parents, spouses, children, titles and reigns; ${fmt(stats.dinastias)} royal and noble houses; ${fmt(stats.territorios)} territories with their rulers and successions; and ${fmt(stats.historias)} guided stories, each record linked to its sources.`
    : `Genealogía histórica de la realeza y la nobleza europeas, 1200–1800: ${fmt(stats.personas)} personas con fechas, padres, cónyuges, hijos, títulos y reinados; ${fmt(stats.dinastias)} casas reales y nobles; ${fmt(stats.territorios)} territorios con sus gobernantes y sucesiones, y ${fmt(stats.historias)} historias guiadas, cada registro con sus fuentes.`;
  return {
    '@type': 'Dataset', '@id': `${root}#dataset`,
    name: en ? 'The Tree of Europe: genealogy of European royalty and nobility' : 'El Árbol de Europa: genealogía de la realeza y la nobleza europeas',
    alternateName: en ? SITE_NAME_EN : SITE_NAME,
    description, url: absolute(en ? '/en' : '/es', siteUrl), inLanguage: ['es', 'en'],
    keywords: en
      ? ['genealogy', 'European royalty', 'royal family tree', 'dynasties', 'nobility', 'monarchs', 'historical map of Europe', 'Middle Ages', 'early modern Europe']
      : ['genealogía', 'realeza europea', 'árbol genealógico', 'dinastías', 'nobleza', 'monarcas', 'mapa histórico de Europa', 'Edad Media', 'Edad Moderna'],
    temporalCoverage: '1200/1800',
    spatialCoverage: {'@type': 'Place', name: en ? 'Europe' : 'Europa'},
    variableMeasured: en ? ['birth and death dates', 'kinship', 'marriages', 'titles', 'reigns', 'territorial successions'] : ['fechas de nacimiento y muerte', 'parentescos', 'matrimonios', 'títulos', 'reinados', 'sucesiones territoriales'],
    isAccessibleForFree: true,
    license: absolute(en ? '/en/licences' : '/es/licencias', siteUrl),
    creator: publisherRef(siteUrl), publisher: publisherRef(siteUrl),
    isBasedOn: absolute(en ? '/en/methodology' : '/es/fuentes', siteUrl),
  };
}

// 7.19.0: the Spanish information pages. The About page says what the site is
// and who keeps it; the others are plain pages of the site.
const INFO_TRAIL = {proyecto: 'El proyecto', fuentes: 'Fuentes y metodología', licencias: 'Licencias', agradecimientos: 'Agradecimientos'};
export function infoJsonLd(slug, {locale = 'es', path, name, description, siteUrl}) {
  const en = locale === 'en', url = absolute(path, siteUrl), root = new URL('/', siteUrl).href;
  const about = slug === 'proyecto' || slug === 'about';
  const page = webPage(about ? 'AboutPage' : 'WebPage', {url, name, description, locale, siteUrl, ...(about ? {about: {'@id': `${root}#website`}} : {}), extra: about ? {mainEntity: {'@id': `${root}#organization`}} : {}});
  const trail = breadcrumbs([[en ? 'Home' : 'Inicio', en ? '/en' : '/es'], [en ? name : INFO_TRAIL[slug] || name, path]], siteUrl);
  return {'@context': 'https://schema.org', '@graph': [page, trail]};
}

// A story, or one of its chapters: an Article about its protagonists, with its sources.
export function storyJsonLd(data, {locale = 'es', path, description, siteUrl}) {
  const en = locale === 'en', url = absolute(path, siteUrl);
  const story = data.title || data.storyTitle || data.titulo || data.nombre;
  const step = data.chapter ? data.pasos?.[data.chapter - 1] : null;
  const storyPath = data.chapter ? path.replace(/\/(?:capitulo|chapter)\/\d+$/, '') : path;
  const about = relatives(data.protagonists, locale, siteUrl).slice(0, 20);
  const article = {
    '@type': 'Article', '@id': `${url}#article`, headline: (step?.titulo || story || '').slice(0, 110), url, ...(description ? {description} : {}),
    inLanguage: en ? 'en' : 'es', isPartOf: data.chapter ? {'@type': 'Article', '@id': `${absolute(storyPath, siteUrl)}#article`, headline: story, url: absolute(storyPath, siteUrl)} : siteRef(siteUrl),
    author: publisher(siteUrl), publisher: publisher(siteUrl), ...(about.length ? {about} : {}),
    ...(data.period ? {temporalCoverage: String(data.period).replace(/[–—]/g, '/')} : {}),
    ...(citations(data.fuentes).length ? {citation: citations(data.fuentes)} : {}),
  };
  const trail = en ? [['Home', '/en'], ['Stories', '/en/stories'], [story, storyPath]] : [['Inicio', '/es'], ['Historias', '/es/historias'], [story, storyPath]];
  if (data.chapter) trail.push([step?.titulo || `${en ? 'Chapter' : 'Capítulo'} ${data.chapter}`, path]);
  return {'@context': 'https://schema.org', '@graph': [article, breadcrumbs(trail, siteUrl)]};
}

function dayJsonLd(data, {path, description, siteUrl}, date) {
  const {locale} = date;
  const en = locale === 'en';
  const url = absolute(path, siteUrl);
  const items = GROUPS.flatMap(group => data.items.filter(entry => groupOf(entry.k) === group)).map((entry, index) => {
    const text = entry[locale];
    return {'@type': 'ListItem', position: index + 1, name: text.t, url: absolute(text.p, siteUrl)};
  });
  const list = {'@type': 'ItemList', numberOfItems: items.length, itemListElement: items};
  const page = webPage('CollectionPage', {url, name: data.nombre, description, locale, siteUrl, extra: {mainEntity: list}});
  const trail = [[en ? 'Home' : 'Inicio', en ? '/en' : '/es'], [formatDay(date, locale), path]];
  return {'@context': 'https://schema.org', '@graph': [page, breadcrumbs(trail, siteUrl)]};
}

// The JSON-LD for a static page, or null when the page type has none.
export function pageJsonLd(page, meta, site) {
  const {kind, data} = page;
  const siteUrl = site || new URL(meta.canonical).origin;
  const options = {path: meta.path, description: meta.meta.find(([, key]) => key === 'description')?.[2], siteUrl};
  if (kind === 'persona') return personJsonLd(data, {...options, locale: 'es'});
  if (kind === 'dinastia' || kind === 'territorio') return entityJsonLd(kind, data, {...options, locale: 'es'});
  if (kind === 'english' && data.type === 'person') return personJsonLd(data, {...options, locale: 'en'});
  if (kind === 'english' && ['dynasty', 'territory'].includes(data.type)) return entityJsonLd(data.type === 'dynasty' ? 'dinastia' : 'territorio', data, {...options, locale: 'en'});
  if (kind === 'historia') return storyJsonLd(data, {...options, locale: 'es'});
  if (kind === 'english' && data.type === 'story') return storyJsonLd(data, {...options, locale: 'en'});
  if (kind === 'catalogo' && page.slug === 'inicio') return siteJsonLd({...options, locale: 'es', stats: data.stats});
  if (kind === 'catalogo' && INFO_META[page.slug]) return infoJsonLd(page.slug, {...options, name: INFO_META[page.slug].title});
  if (kind === 'catalogo' && statisticsLocale(page.slug)) return infoJsonLd(page.slug, {...options, locale: statisticsLocale(page.slug), name: STATISTICS_META[statisticsLocale(page.slug)].heading});
  if (kind === 'catalogo' && dhLocale(page.slug)) return infoJsonLd(page.slug, {...options, locale: dhLocale(page.slug), name: DH_META[dhLocale(page.slug)].heading});
  if (kind === 'english' && ['about', 'methodology', 'licences', 'acknowledgements'].includes(data.type)) return infoJsonLd(data.type, {...options, locale: 'en', name: data.nombre});
  if (kind === 'catalogo' && /^(evento|event)-/.test(page.slug) && data?.path) return eventJsonLd(data, options);
  if (kind === 'catalogo' && yearFromCatalogSlug(page.slug) && data?.path) return yearJsonLd(data, options);
  if (kind === 'catalogo' && (page.slug === YEAR_INDEX_SLUG.es || page.slug === YEAR_INDEX_SLUG.en)) return yearsIndexJsonLd(data, {...options, name: meta.title});
  if (kind === 'catalogo' && questionFromCatalogSlug(page.slug) && data?.path) return questionJsonLd(data, options);
  if (kind === 'catalogo' && Object.values(QUESTION_INDEX_SLUG).includes(page.slug)) return yearsIndexJsonLd(data, {...options, name: meta.title});
  if (kind === 'catalogo') {
    const date = dayFromPath(meta.path);
    if (date) return dayJsonLd(data, options, date);
    return catalogJsonLd(page.slug, data, {...options, name: meta.title});
  }
  if (kind === 'english' && data.type === 'home') return siteJsonLd({...options, locale: 'en', stats: data.counts && {personas: data.counts.people, dinastias: data.counts.dynasties, territorios: data.counts.territories, historias: data.counts.stories}});
  return null;
}

// 6.2.4: the Spanish catalogues are collections of the records they list. The
// list names the first entries the page shows (at most 50) and the full count.
const CATALOG_ITEM_PATH = {personas: '/es/persona/', dinastias: '/es/dinastia/', territorios: '/es/territorio/', historias: '/es/historia/'};
export function catalogJsonLd(slug, data, {path, description, siteUrl, name}) {
  const items = (data?.items || []).filter(item => item && (item.p || (item.slug && CATALOG_ITEM_PATH[slug])));
  if (!items.length) return null;
  const url = absolute(path, siteUrl);
  const entries = items.slice(0, 50).map((item, index) => ({'@type': 'ListItem', position: index + 1, name: item.n || item.nombre || item.titulo, url: absolute(item.p || `${CATALOG_ITEM_PATH[slug]}${item.slug}`, siteUrl)}));
  const total = data.partial?.total || data.items.length;
  const label = String(name || '').split(' — ')[0];
  const trail = breadcrumbs(slug === 'indice' ? [['Inicio', '/es'], ['Personas', '/es/personas'], [label, path]] : [['Inicio', '/es'], [label, path]], siteUrl);
  return {'@context': 'https://schema.org', '@graph': [webPage('CollectionPage', {url, name: label, description, locale: 'es', siteUrl, extra: {mainEntity: {'@type': 'ItemList', numberOfItems: total, itemListElement: entries}}}), trail]};
}

// 8.4.0: an event page describes a historical event. ISO dates are Gregorian, so a
// day is given only when the source date is Gregorian; otherwise the year (the page
// shows the date in its own calendar).
export function eventDate(fecha, anio) {
  const value = String(fecha?.valor || '');
  if (/^\d{4}-\d{2}-\d{2}$/.test(value) && fecha.calendario === 'gregoriano' && fecha.precision === 'dia') return value;
  const y = value.match(/^(\d{4})/)?.[1] || (Number.isFinite(anio) ? String(anio).padStart(4, '0') : null);
  return y || undefined;
}
export function eventJsonLd(data, {path, description, siteUrl}) {
  const en = path.startsWith('/en/'), url = absolute(path, siteUrl);
  const start = eventDate(data.fecha, data.anio), end = data.fecha?.fin ? eventDate({...data.fecha, valor: data.fecha.fin}) : undefined;
  const event = {
    '@type': 'Event', '@id': `${url}#event`, name: data.nombre, url, ...(description ? {description} : {}),
    ...(start ? {startDate: start} : {}), ...(end && end !== start ? {endDate: end} : {}),
    ...(data.lugar ? {location: {'@type': 'Place', name: data.lugar}} : {}),
    ...(data.imagen?.src ? {image: absolute(data.imagen.src, siteUrl)} : {}),
  };
  const people = relatives(data.personas, en ? 'en' : 'es', siteUrl);
  return {'@context': 'https://schema.org', '@graph': [
    webPage('WebPage', {url, name: data.nombre, description, locale: en ? 'en' : 'es', about: {'@id': `${url}#event`}, cited: citations(data.fuentes), siteUrl, extra: people.length ? {mentions: people} : {}}),
    event,
    breadcrumbs([[en ? 'Home' : 'Inicio', en ? '/en' : '/es'], [en ? 'Events' : 'Acontecimientos', en ? '/en/events' : '/es/eventos'], [data.nombre, path]], siteUrl),
  ]};
}

// 8.5.0: a year page is a web page about Europe in that year: its map, the rulers it names and its sources.
export function yearJsonLd(data, {path, description, siteUrl}) {
  const en = path.startsWith('/en/'), url = absolute(path, siteUrl);
  const people = relatives(data.gobernantes, en ? 'en' : 'es', siteUrl);
  return {'@context': 'https://schema.org', '@graph': [
    webPage('WebPage', {url, name: data.nombre, description, locale: en ? 'en' : 'es', about: {'@type': 'Place', name: en ? 'Europe' : 'Europa'}, cited: citations(data.fuentes), siteUrl, extra: {
      temporalCoverage: String(data.anio),
      primaryImageOfPage: {'@type': 'ImageObject', url: absolute(homeMapImage(data.anio, false).split('?')[0], siteUrl), caption: data.mapa?.alt},
      ...(people.length ? {mentions: people} : {}),
    }}),
    breadcrumbs([[en ? 'Home' : 'Inicio', en ? '/en' : '/es'], [en ? 'Europe year by year' : 'Europa por años', en ? '/en/europe' : '/es/europa'], [String(data.anio), path]], siteUrl),
  ]};
}
// V17: a question page answers one question. It is a web page with its question and its short answer, not a list of
// frequent questions nor a forum, so it does not claim to be a FAQPage or a QAPage.
export function questionJsonLd(data, {path, description, siteUrl}) {
  const en = path.startsWith('/en/'), url = absolute(path, siteUrl);
  const people = relatives(data.personas, en ? 'en' : 'es', siteUrl);
  return {'@context': 'https://schema.org', '@graph': [
    webPage('WebPage', {url, name: data.nombre, description, locale: en ? 'en' : 'es', cited: citations(data.fuentes), siteUrl, extra: {
      primaryImageOfPage: {'@type': 'ImageObject', url: absolute(questionCard(questionFromCatalogSlug(data.slug).route, en ? 'en' : 'es'), siteUrl)},
      mainEntity: {'@type': 'Question', name: data.nombre, acceptedAnswer: {'@type': 'Answer', text: data.resumen, url}},
      ...(people.length ? {mentions: people} : {}),
    }}),
    breadcrumbs([[en ? 'Home' : 'Inicio', en ? '/en' : '/es'], [en ? 'Questions' : 'Preguntas', QUESTION_INDEX[en ? 'en' : 'es']], [data.nombre, path]], siteUrl),
  ]};
}
export function yearsIndexJsonLd(data, {path, description, siteUrl, name}) {
  const en = path.startsWith('/en/'), url = absolute(path, siteUrl), label = String(name || data.nombre).split(' — ')[0];
  const items = (data.items || []).map((item, index) => ({'@type': 'ListItem', position: index + 1, name: item.nombre, url: absolute(item.path, siteUrl)}));
  return {'@context': 'https://schema.org', '@graph': [
    webPage('CollectionPage', {url, name: label, description, locale: en ? 'en' : 'es', siteUrl, extra: {mainEntity: {'@type': 'ItemList', numberOfItems: items.length, itemListElement: items}}}),
    breadcrumbs([[en ? 'Home' : 'Inicio', en ? '/en' : '/es'], [label, path]], siteUrl),
  ]};
}
