// 7.1.0 · «Hoy en la Historia». Turns the anniversary index (ephemerides.js) into short bilingual
// entries grouped by day and month, for the home page. Only dates known to the day enter, each counted
// in the calendar of its source; a Julian date after 1582 also carries its Gregorian day.
// One happening is listed once: a registry entry for a birth or a death stands for the person's own
// date, and the end of a government on the day its holder died is the death itself.
import {ephemeridesIndex} from './ephemerides.js';

// Order on a day: events first, then births and deaths, then the start and the end of governments.
const RANK = {acontecimiento: 0, nacimiento: 1, fallecimiento: 1, inicio: 2, fin: 3};

const TEXT = {
  nacimiento: [n => `Nace ${n}`, n => `Birth of ${n}`],
  fallecimiento: [n => `Muere ${n}`, n => `Death of ${n}`],
  inicio: [(n, t) => `${n} empieza a gobernar ${t}`, (n, t) => `${n} begins to rule ${t}`],
  fin: [(n, t) => `${n} deja de gobernar ${t}`, (n, t) => `${n} ceases to rule ${t}`],
};

// person(id) → {es: {nombre, path}, en: {nombre, path}} or null; territory(name) → English name.
export function onThisDayDays({personas = [], eventos = [], person, territory = name => name}) {
  const index = ephemeridesIndex(personas, eventos);
  const events = new Map(eventos.map(e => [e.id, e]));
  const deaths = new Set(index.filter(i => i.tipo === 'fallecimiento').map(i => `${i.persona}|${i.valor}`));
  // Registry births and deaths: the person's own date is the same happening.
  const registryVital = new Set();
  for (const item of index) {
    const event = item.tipo === 'acontecimiento' && events.get(item.evento);
    if (event && ['nacimiento', 'fallecimiento'].includes(event.tipo)) for (const id of event.personas || []) {
      registryVital.add(`${event.tipo}|${id}|${item.valor}`);
      if (event.tipo === 'fallecimiento') deaths.add(`${id}|${item.valor}`);
    }
  }
  // Every title begun or ended by one person on one day, in a single line.
  const titles = new Map();
  for (const item of index) if (item.tipo === 'inicio' || item.tipo === 'fin') {
    const key = `${item.tipo}|${item.persona}|${item.valor}`;
    if (!titles.has(key)) titles.set(key, []);
    if (!titles.get(key).includes(item.territorio)) titles.get(key).push(item.territorio);
  }
  const list = (names, locale) => names.length < 2 ? names[0] || ''
    : `${names.slice(0, -1).join(', ')} ${locale === 'en' ? 'and' : 'y'} ${names.at(-1)}`;
  const days = {}, seen = new Set();
  for (const item of index) {
    let entry;
    if (item.tipo === 'acontecimiento') {
      const event = events.get(item.evento), target = person(event?.destino?.id || event?.personas?.[0]);
      if (!event || !target) continue;
      entry = {k: event.tipo === 'nacimiento' || event.tipo === 'fallecimiento' ? event.tipo : 'acontecimiento', id: event.destino?.id || event.personas[0],
        es: {t: event.titulo.es, p: target.es.path}, en: {t: event.titulo.en, p: target.en.path},
        ...(event.fuentes?.[0]?.url ? {f: {t: event.fuentes[0].title, u: event.fuentes[0].url}} : {})};
    } else {
      if (['nacimiento', 'fallecimiento'].includes(item.tipo) && registryVital.has(`${item.tipo}|${item.persona}|${item.valor}`)) continue;
      if (item.tipo === 'fin' && deaths.has(`${item.persona}|${item.valor}`)) continue;
      const target = person(item.persona);
      if (!target) continue;
      const [es, en] = TEXT[item.tipo], names = titles.get(`${item.tipo}|${item.persona}|${item.valor}`) || [];
      entry = {k: item.tipo, id: item.persona,
        es: {t: es(target.es.nombre, list(names, 'es')), p: target.es.path}, en: {t: en(target.en.nombre, list(names.map(territory), 'en')), p: target.en.path}};
    }
    const key = [item.mesDia, item.anio, entry.k, entry.id, item.tipo === 'acontecimiento' ? item.evento : ''].join('|');
    if (seen.has(key)) continue;
    seen.add(key);
    (days[item.mesDia] ||= []).push({y: item.anio, v: item.valor, c: item.calendario, ...(item.gregoriano ? {g: item.gregoriano} : {}), ...entry});
  }
  for (const list of Object.values(days)) list.sort((a, b) => RANK[a.k] - RANK[b.k] || a.y - b.y || a.es.t.localeCompare(b.es.t, 'es'));
  return days;
}

// The entries of a month (1–12), as one file per month on the site.
export const monthOfDays = (days, month) => Object.fromEntries(Object.entries(days).filter(([key]) => Number(key.slice(0, 2)) === month));
