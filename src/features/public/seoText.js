// 6.0.10: titles and descriptions built from each record's own data, so that
// every profile has a distinct search snippet with concrete facts.
import {isNamedDynasty} from '../../data/dynastyNames.js';

export const DESCRIPTION_LIMIT = 160;

// Cuts at a word boundary and closes with an ellipsis.
// 8.4.2: as many whole sentences of the parts, in order, as fit in the limit; clipped only when
// the first sentence alone is too long.
export function fitSentences(parts, limit = DESCRIPTION_LIMIT) {
  const sentences = parts.filter(Boolean).flatMap(part => String(part).replace(/\s+/g, ' ').trim().match(/[^.!?…]+(?:[.!?…]+|$)/g) || []).map(s => s.trim()).filter(Boolean);
  let out = '';
  for (const sentence of sentences) {
    const next = out ? `${out} ${sentence}` : sentence;
    if (next.length > limit) break;
    out = next;
  }
  return out || clip(sentences.join(' '), limit);
}

export function clip(text, limit = DESCRIPTION_LIMIT) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= limit) return clean;
  const cut = clean.slice(0, limit - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), limit * .6)).replace(/[\s,;:.·–-]+$/, '')}…`;
}

// 8.3.4: Bing reports titles over 70 characters as too long (243 pages in its
// site scan). A title is built from its parts and drops, in this order, what
// matters least: the site name, the descriptor and, last, the life dates.
export const TITLE_LIMIT = 70;
const BRANDS = ['El Árbol de Europa', 'The Tree of Europe'];
const brandOf = locale => locale === 'en' ? BRANDS[1] : BRANDS[0];
const chars = text => [...String(text)].length;
export function fitTitle({core, short = core, descriptor = '', brand = '', separator = ' | '}, limit = TITLE_LIMIT) {
  const options = [
    descriptor && brand && `${core}: ${descriptor}${separator}${brand}`,
    !descriptor && brand && `${core}${separator}${brand}`,
    descriptor && `${core}: ${descriptor}`,
    brand && `${core}${separator}${brand}`,
    core,
    descriptor && `${short}: ${descriptor}`,
    short,
  ].filter(Boolean);
  return options.find(option => chars(option) <= limit) || clip(short, limit);
}
// Any other title: without the site name if it does not fit, then cut at a word.
export function limitTitle(title, limit = TITLE_LIMIT) {
  const text = String(title || '');
  if (chars(text) <= limit) return text;
  for (const brand of BRANDS) for (const sep of [' | ', ' — ', ' - ']) {
    if (text.endsWith(`${sep}${brand}`)) return limitTitle(text.slice(0, -(sep.length + brand.length)), limit);
    if (text.startsWith(`${brand}${sep}`)) return limitTitle(text.slice(brand.length + sep.length), limit);
  }
  return clip(text, limit);
}

// "1194–1250", "c. 1339–1362", "† 1362", "n. 1339" / "b. 1339".
export function lifeDates(p, locale = 'es') {
  const year = (value, approx) => value == null ? null : `${approx ? 'c. ' : ''}${value}`;
  const born = year(p?.nac, p?.nacAprox), died = year(p?.muer, p?.muerAprox);
  if (born && died) return `${born}–${died}`;
  if (died) return `† ${died}`;
  if (born) return `${locale === 'en' ? 'b.' : 'n.'} ${born}`;
  return '';
}

const listJoin = (names, locale) => {
  const and = locale === 'en' ? 'and' : 'y';
  return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} ${and} ${names.at(-1)}`;
};
const names = (people, max = 3) => (people || []).map(p => p?.nombre).filter(Boolean).slice(0, max);
const unique = values => [...new Set(values.filter(Boolean))];
const firstSentence = text => String(text || '').replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s/)[0] || '';

export function personTitle(p, locale = 'es') {
  const dates = lifeDates(p, locale);
  const core = `${p.nombre}${dates ? ` (${dates})` : ''}`;
  return fitTitle({core, short: p.nombre, descriptor: locale === 'en' ? 'family and lineage' : 'familia y linaje', brand: brandOf(locale)});
}

export function personDescription(p, locale = 'es') {
  const en = locale === 'en';
  const label = value => (en && p.englishLabels?.[value]) || value;
  const nickname = en ? (p.nickname || label(p.sobrenombre)) : p.sobrenombre;
  const dates = lifeDates(p, locale);
  const role = en ? p.role : p.titulo;
  const house = isNamedDynasty(p.dinastia) ? label(p.dinastia) : '';
  const roleText = role && house ? (en ? `${role}, house of ${house}` : `${role} de la casa ${house}`) : role || (house ? (en ? `House of ${house}` : `Casa ${house}`) : '');
  const head = `${p.nombre}${nickname ? `, ${nickname}` : ''}${dates ? ` (${dates})` : ''}${roleText ? `: ${roleText}` : ''}.`;
  const territories = unique((p.gobiernos || []).map(g => label(g.territorio))).slice(0, 4);
  const parents = names(p.padres, 2), spouses = names(p.conyuges, 2), children = names(p.hijos, 3);
  const facts = [
    territories.length && `${en ? 'Ruled' : 'Gobernó'} ${listJoin(territories, locale)}.`,
    parents.length && `${en ? 'Parents' : 'Padres'}: ${listJoin(parents, locale)}.`,
    spouses.length && `${en ? (spouses.length > 1 ? 'Spouses' : 'Spouse') : (spouses.length > 1 ? 'Cónyuges' : 'Cónyuge')}: ${listJoin(spouses, locale)}.`,
    children.length && `${en ? 'Children' : 'Hijos'}: ${listJoin(children, locale)}${(p.hijos || []).length > children.length ? (en ? ' and others' : ' y otros') : ''}.`,
  ].filter(Boolean);
  const summary = firstSentence(en ? (p.summary || p.description || p.resumen) : (p.resumen || p.biografia));
  // Whole facts first, then the summary, while they fit: no fact is cut.
  let text = head;
  for (const part of [...facts, ...(summary && !facts.join(' ').includes(summary) ? [summary] : [])]) {
    if (`${text} ${part}`.length <= DESCRIPTION_LIMIT) text = `${text} ${part}`;
  }
  return clip(text);
}

// 6.4.7: house titles follow how people search for them ("barberini family",
// "casa de Saboya"): the family name, its history and the family tree.
// Houses that held a crown are searched as dynasties ("maccarthy dynasty"),
// other lineages as families ("barberini family").
export const isReigningHouse = d => (d.gobiernos || []).some(g => g.clase === 'reinado' || /^(Rey|Reina|Emperador|Emperatriz|Zar|Zarina)\b/.test(g.titulo || ''));
export function dynastyTitle(d, locale = 'es') {
  const core = locale === 'en' ? `${d.nombre} ${isReigningHouse(d) ? 'dynasty' : 'family'}` : `Casa de ${d.nombre}`;
  return fitTitle({core, descriptor: locale === 'en' ? 'history and family tree' : 'historia y árbol genealógico', brand: brandOf(locale)});
}

export function territoryTitle(t, locale = 'es') {
  return fitTitle({core: t.nombre, descriptor: locale === 'en' ? 'rulers and succession' : 'gobernantes y sucesión', brand: brandOf(locale)});
}

export function entityDescription(e, kind, locale = 'es') {
  if (kind === 'dinastia') return dynastyDescription(e, locale);
  const en = locale === 'en';
  const summary = e.resumen || e.description || e.summary;
  const rulers = unique((e.gobiernos || []).map(g => g.persona?.nombre)).length;
  const years = (e.gobiernos || []).flatMap(g => [g.desde, g.hasta]).filter(Number.isFinite);
  const span = years.length ? ` (${Math.min(...years)}–${Math.max(...years)})` : '';
  const counts = rulers ? (en ? `${rulers} recorded ${rulers === 1 ? 'ruler' : 'rulers'}${span}.` : `${rulers} ${rulers === 1 ? 'gobernante registrado' : 'gobernantes registrados'}${span}.`) : '';
  // 8.4.2: whole sentences when they fit, instead of a summary cut off mid-sentence; then the count.
  const room = counts ? DESCRIPTION_LIMIT - counts.length - 1 : DESCRIPTION_LIMIT;
  const lead = summary ? fitSentences([summary], room > 60 ? room : DESCRIPTION_LIMIT) : '';
  return fitSentences([lead, counts]) || (en ? 'Recorded governments, dynasties and historical connections.' : 'Gobiernos, dinastías y conexiones históricas registradas.');
}

// 6.4.7: a house snippet names what a searcher recognises: its best-known
// members, the lands it ruled and the period, before the general summary.
export function dynastyDescription(d, locale = 'es') {
  const en = locale === 'en';
  const summary = firstSentence(d.resumen || d.description || d.summary);
  const governments = d.gobiernos || [];
  const ruled = unique(governments.map(g => g.persona?.nombre));
  const people = unique([...(d.protagonistas || []).map(p => p?.nombre), ...ruled, ...(d.miembros || []).map(p => p?.nombre)]).slice(0, 3);
  // The lands held longest, not the first in the list.
  const held = new Map();
  for (const g of governments) {
    const name = (en ? g.englishTerritory : null) || g.territorio;
    if (name) held.set(name, (held.get(name) || 0) + Math.max(1, (g.hasta ?? g.desde) - g.desde + 1));
  }
  const territories = [...held].sort((x, y) => y[1] - x[1]).map(([name]) => name).slice(0, 2);
  const lived = (d.miembros || []).flatMap(p => [p.nac, p.muer]).filter(Number.isFinite);
  const years = [...governments.flatMap(g => [g.desde, g.hasta]), ...lived].filter(Number.isFinite);
  const span = years.length ? (Math.min(...years) === Math.max(...years) ? `${years[0]}` : `${Math.min(...years)}–${Math.max(...years)}`) : '';
  const total = d.total || (d.miembros || []).length;
  const head = summary || (en ? `The ${d.nombre} ${isReigningHouse(d) ? 'dynasty' : 'family'}${span ? ` (${span})` : ''}.` : `La casa ${d.nombre}${span ? ` (${span})` : ''}.`);
  const family = list => {
    const more = total - list.length;
    const named = more > 0 ? `${list.join(', ')} ${en ? 'and' : 'y'} ${more} ${en ? (more === 1 ? 'more member' : 'more members') : (more === 1 ? 'miembro más' : 'miembros más')}` : listJoin(list, locale);
    return `${en ? 'Family tree of' : 'Árbol genealógico de'} ${named}.`;
  };
  const ruledText = territories.length ? (en ? `Rulers of ${listJoin(territories, locale)}.` : `Gobernó ${listJoin(territories, locale)}.`) : '';
  // People first, as many as fit; then the lands.
  let text = head;
  for (let n = people.length; n > 0; n--) {
    const part = family(people.slice(0, n));
    if (`${text} ${part}`.length <= DESCRIPTION_LIMIT) { text = `${text} ${part}`; break; }
  }
  if (ruledText && `${text} ${ruledText}`.length <= DESCRIPTION_LIMIT) text = `${text} ${ruledText}`;
  return clip(text) || (en ? 'Members, branches and territories of a house in the Atlas.' : 'Personas, ramas y territorios de una casa en el Atlas.');
}
