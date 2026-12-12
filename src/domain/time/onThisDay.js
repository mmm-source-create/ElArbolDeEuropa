// 7.1.0 · «Hoy en la Historia». Turns the anniversary index (ephemerides.js) into short bilingual
// entries grouped by day and month, for the home page. Only dates known to the day enter, each counted
// in the calendar of its source; a Julian date after 1582 also carries its Gregorian day.
// One happening is listed once: a registry entry for a birth or a death stands for the person's own
// date, and the end of a government on the day its holder died is the death itself.
// 7.2.1 · Also one line for: a pontificate and the pope's start in the Papal States; a vacancy of the
// Holy See and the end of the previous pontificate (or the pope's death); an execution or an abdication
// and the end of a reign; a coronation, election or investiture and the start of a reign; the same
// person ending one title and beginning another (or the same title in another condition); and one
// person succeeding another in exactly the same territories.
import {ephemeridesIndex} from './ephemerides.js';

// Order on a day: events first, then births and deaths, then the changes of government.
export const RANK = {acontecimiento: 0, papado: 0, nacimiento: 1, fallecimiento: 1, sucesion: 2, inicio: 2, cambio: 2, fin: 3};

const PAPAL = new Set(['pontificado', 'pontificado_disputado']);
const STARTS = new Set(['sucesion', 'pontificado', 'pontificado_disputado', 'coronacion', 'eleccion', 'investidura']);
const lower = text => String(text || '').toLowerCase();

// «A, B y C»; in Spanish «y» becomes «e» before an /i/ sound (Escocia e Irlanda).
export function joinNames(names, locale) {
  if (names.length < 2) return names[0] || '';
  const last = names.at(-1), and = locale === 'en' ? 'and' : /^h?i(?![aeou])/i.test(last) ? 'e' : 'y';
  return `${names.slice(0, -1).join(', ')} ${and} ${last}`;
}

const TEXT = {
  nacimiento: [n => `Nace ${n}`, n => `Birth of ${n}`],
  fallecimiento: [n => `Muere ${n}`, n => `Death of ${n}`],
  inicio: [(n, t) => `${n} empieza a gobernar ${t}`, (n, t) => `${n} begins to rule ${t}`],
  fin: [(n, t) => `${n} deja de gobernar ${t}`, (n, t) => `${n} ceases to rule ${t}`],
  inicioTitular: [(n, t) => `${n} pasa a ser soberano titular de ${t}, sin gobernarlo`, (n, t) => `${n} becomes titular ruler of ${t}, without ruling it`],
  finTitular: [(n, t) => `${n} deja de ser soberano titular de ${t}`, (n, t) => `${n} ceases to be titular ruler of ${t}`],
  pierde: [(n, t) => `${n} pierde el gobierno efectivo de ${t} y conserva el título`, (n, t) => `${n} loses effective rule of ${t} and keeps the title`],
  recupera: [(n, t) => `${n} recupera el gobierno de ${t}`, (n, t) => `${n} regains the rule of ${t}`],
  traslado: [(n, a, b) => `${n} deja de gobernar ${a} y pasa a gobernar ${b}`, (n, a, b) => `${n} ceases to rule ${a} and begins to rule ${b}`],
  titulo: [(n, a, b, t) => `${n} pasa de ${a} a ${b} de ${t}`, (n, a, b, t) => `${n} changes from ${a} to ${b} of ${t}`],
  sucesion: [(n, p, t) => `${n} sucede a ${p} en ${t}`, (n, p, t) => `${n} succeeds ${p} in ${t}`],
  papado: [n => `Comienza el pontificado de ${n}`, n => `The pontificate of ${n} begins`],
  papadoDisputado: [n => `Comienza el pontificado disputado de ${n}`, n => `The disputed pontificate of ${n} begins`],
  vacante: [n => `Termina el pontificado de ${n} y queda vacante la Santa Sede`, n => `The pontificate of ${n} ends and the Holy See falls vacant`],
  vacanteMuerte: [n => `Muere ${n} y queda vacante la Santa Sede`, n => `Death of ${n}; the Holy See falls vacant`],
};

// A registry title «Fallecimiento de X» reads «Muere X», as the person's own dates do.
const vitalTitle = (title, tipo, locale) => {
  if (locale === 'en') return title;
  if (tipo === 'fallecimiento') return title.replace(/^Fallecimiento de /, 'Muere ');
  if (tipo === 'nacimiento') return title.replace(/^Nacimiento de /, 'Nace ');
  return title;
};


// person(id) → {es: {nombre, path}, en: {nombre, path}} or null; territory(name) and title(name) → English.
export function onThisDayDays({personas = [], eventos = [], person, territory = name => name, title = name => name, eventPage = () => null}) {
  const index = ephemeridesIndex(personas, eventos);
  const events = new Map(eventos.map(e => [e.id, e]));
  const target = event => event?.destino?.id || event?.personas?.[0];
  const day = item => `${item.persona}|${item.valor}`;
  // Deaths known for each person and day: own dates, registry deaths and single executions.
  const deaths = new Set(index.filter(i => i.tipo === 'fallecimiento').map(day));
  const registryVital = new Set(), endsCovered = new Set(), startsCovered = new Set(), papalStarts = new Set();
  for (const item of index) {
    const event = item.tipo === 'acontecimiento' && events.get(item.evento);
    if (!event) continue;
    if (['nacimiento', 'fallecimiento'].includes(event.tipo)) for (const id of event.personas || []) {
      registryVital.add(`${event.tipo}|${id}|${item.valor}`);
      if (event.tipo === 'fallecimiento') deaths.add(`${id}|${item.valor}`);
    }
    // A single execution is that person's death.
    if (event.tipo === 'ejecucion' && (event.personas || []).length === 1) {
      deaths.add(`${event.personas[0]}|${item.valor}`);
      registryVital.add(`fallecimiento|${event.personas[0]}|${item.valor}`);
    }
    if (event.tipo === 'abdicacion') endsCovered.add(`${target(event)}|${item.valor}`);
    if (STARTS.has(event.tipo)) startsCovered.add(`${target(event)}|${item.valor}`);
    if (PAPAL.has(event.tipo)) papalStarts.add(`${target(event)}|${item.valor}`);
    if (event.tipo === 'sede_vacante') endsCovered.add(`${event.personas?.[0]}|${item.valor}`);
  }
  // Each person's government bounds on each day, before deciding how they read.
  const bounds = new Map();
  for (const item of index) if (item.tipo === 'inicio' || item.tipo === 'fin') {
    const key = day(item);
    if (!bounds.has(key)) bounds.set(key, {item, inicio: [], fin: []});
    bounds.get(key)[item.tipo].push(item);
  }

  const days = {}, seen = new Set();
  const push = (item, entry, extra = '') => {
    const key = [item.mesDia, item.anio, entry.k, entry.id, extra].join('|');
    if (seen.has(key)) return;
    seen.add(key);
    (days[item.mesDia] ||= []).push({y: item.anio, v: item.valor, c: item.calendario, ...(item.gregoriano ? {g: item.gregoriano} : {}), ...entry});
  };
  const line = (k, id, es, en, target) => ({k, id, es: {t: es, p: target.es.path}, en: {t: en, p: target.en.path}});
  const names = (items, locale) => {
    const list = [...new Set(items.map(i => i.territorio))];
    return joinNames(locale === 'en' ? list.map(territory) : list, locale);
  };

  // Registry events and the people's own births and deaths.
  for (const item of index) {
    if (item.tipo === 'acontecimiento') {
      const event = events.get(item.evento);
      if (!event) continue;
      // An election that opens a pontificate is the pontificate itself.
      if (event.tipo === 'eleccion' && papalStarts.has(`${target(event)}|${item.valor}`)) continue;
      const source = event.fuentes?.[0]?.url ? {f: {t: event.fuentes[0].title, u: event.fuentes[0].url}} : {};
      if (event.tipo === 'sede_vacante') {
        const previous = event.personas?.[0], who = person(previous);
        if (!who) continue;
        const died = deaths.has(`${previous}|${item.valor}`);
        if (died) registryVital.add(`fallecimiento|${previous}|${item.valor}`);
        const [es, en] = died ? TEXT.vacanteMuerte : TEXT.vacante;
        push(item, {...line(died ? 'fallecimiento' : 'papado', previous, es(who.es.nombre), en(who.en.nombre), who), ...source}, item.evento);
        continue;
      }
      const id = target(event), who = person(id);
      if (!who) continue;
      let entry;
      if (PAPAL.has(event.tipo)) {
        const [es, en] = event.tipo === 'pontificado' ? TEXT.papado : TEXT.papadoDisputado;
        entry = line('papado', id, es(who.es.nombre), en(who.en.nombre), who);
      } else {
        const k = event.tipo === 'nacimiento' || event.tipo === 'fallecimiento' ? event.tipo : 'acontecimiento';
        entry = line(k, id, vitalTitle(event.titulo.es, event.tipo, 'es'), vitalTitle(event.titulo.en, event.tipo, 'en'), who);
      }
      // 8.2.0: an event with a page of its own opens it from the title (the portrait keeps the person).
      const page = eventPage(item.evento);
      if (page) entry = {...entry, es: {...entry.es, e: page.es}, en: {...entry.en, e: page.en}};
      push(item, {...entry, ...source}, item.evento);
    }
  }
  for (const item of index) if (item.tipo === 'nacimiento' || item.tipo === 'fallecimiento') {
    if (registryVital.has(`${item.tipo}|${item.persona}|${item.valor}`)) continue;
    const who = person(item.persona);
    if (!who) continue;
    const [es, en] = TEXT[item.tipo];
    push(item, line(item.tipo, item.persona, es(who.es.nombre), en(who.en.nombre), who));
  }

  // Changes of government, per person and day.
  const pending = [], silentEnds = [];
  const effective = list => list.filter(i => i.condicion !== 'titular'), titular = list => list.filter(i => i.condicion === 'titular');
  for (const [key, {item, inicio, fin}] of bounds) {
    const who = person(item.persona);
    if (!who) continue;
    const n = {es: who.es.nombre, en: who.en.nombre};
    const add = (k, es, en, extra, more = {}) => pending.push([item, {...line(k, item.persona, es, en, who), ...more}, extra]);
    // The end on the day of a death, an abdication or a vacancy is that happening; it still names the
    // predecessor of whoever begins that day.
    let ends = [...fin];
    if (deaths.has(key) || endsCovered.has(key)) {
      if (effective(fin).length) silentEnds.push({valor: item.valor, id: item.persona, n, terr: effective(fin).map(i => i.territorio)});
      ends = [];
    }
    // The start on the day of a pontificate, coronation, election or investiture is that happening.
    let starts = papalStarts.has(key) ? inicio.filter(i => i.territorio !== 'Estados Pontificios') : startsCovered.has(key) ? [] : [...inicio];
    // The same territory ended and begun: a change of condition or of title, or nothing at all.
    const lost = [], regained = [], retitled = new Map();
    for (const start of [...starts]) {
      const end = ends.find(e => e.territorio === start.territorio);
      if (!end) continue;
      starts = starts.filter(s => s !== start); ends = ends.filter(e => e !== end);
      if (end.condicion !== 'titular' && start.condicion === 'titular') lost.push(start);
      else if (end.condicion === 'titular' && start.condicion !== 'titular') regained.push(start);
      else if (end.titulo && start.titulo && end.titulo !== start.titulo) {
        const pair = `${end.titulo}|${start.titulo}`;
        retitled.set(pair, [...(retitled.get(pair) || []), start]);
      }
    }
    if (lost.length) add('cambio', TEXT.pierde[0](n.es, names(lost, 'es')), TEXT.pierde[1](n.en, names(lost, 'en')), 'pierde');
    if (regained.length) add('cambio', TEXT.recupera[0](n.es, names(regained, 'es')), TEXT.recupera[1](n.en, names(regained, 'en')), 'recupera');
    for (const [pair, list] of retitled) {
      const [from, to] = pair.split('|');
      add('cambio', TEXT.titulo[0](n.es, lower(from), lower(to), names(list, 'es')), TEXT.titulo[1](n.en, lower(title(from)), lower(title(to)), names(list, 'en')), pair);
    }
    const [startsOn, endsOn] = [effective(starts), effective(ends)];
    if (startsOn.length && endsOn.length) add('cambio', TEXT.traslado[0](n.es, names(endsOn, 'es'), names(startsOn, 'es')), TEXT.traslado[1](n.en, names(endsOn, 'en'), names(startsOn, 'en')), 'traslado');
    else {
      if (startsOn.length) add('inicio', TEXT.inicio[0](n.es, names(startsOn, 'es')), TEXT.inicio[1](n.en, names(startsOn, 'en')), '', {terr: startsOn.map(i => i.territorio)});
      if (endsOn.length) add('fin', TEXT.fin[0](n.es, names(endsOn, 'es')), TEXT.fin[1](n.en, names(endsOn, 'en')), '', {terr: endsOn.map(i => i.territorio), n});
    }
    if (titular(starts).length) add('inicio', TEXT.inicioTitular[0](n.es, names(titular(starts), 'es')), TEXT.inicioTitular[1](n.en, names(titular(starts), 'en')), 'titular');
    if (titular(ends).length) add('fin', TEXT.finTitular[0](n.es, names(titular(ends), 'es')), TEXT.finTitular[1](n.en, names(titular(ends), 'en')), 'titular');
  }
  // One person succeeding another in exactly the same territories, on the same day: one line. When the
  // predecessor died (or abdicated) that day, the death keeps its line and the start names the predecessor.
  const sameSet = (a, b) => new Set(a).size === new Set(b).size && a.every(x => b.includes(x));
  const merged = new Set();
  for (const [item, entry] of [...pending]) if (entry.k === 'inicio' && entry.terr) {
    const open = pending.filter(([other, e]) => e.k === 'fin' && e.terr && e.id !== entry.id && other.valor === item.valor && !merged.has(e)).map(([, e]) => e);
    const previous = open.find(e => sameSet(e.terr, entry.terr)) || silentEnds.find(e => e.valor === item.valor && e.id !== entry.id && sameSet(e.terr, entry.terr));
    if (!previous) continue;
    const who = person(entry.id), t = [...new Set(entry.terr)];
    merged.add(previous); merged.add(entry);
    pending.push([item, line('sucesion', entry.id, TEXT.sucesion[0](who.es.nombre, previous.n.es, joinNames(t, 'es')), TEXT.sucesion[1](who.en.nombre, previous.n.en, joinNames(t.map(territory), 'en')), who), previous.id]);
  }
  for (const [item, entry, extra] of pending) if (!merged.has(entry)) {
    const {terr, n, ...clean} = entry;
    push(item, clean, extra || '');
  }

  for (const list of Object.values(days)) list.sort((a, b) => RANK[a.k] - RANK[b.k] || a.y - b.y || a.es.t.localeCompare(b.es.t, 'es'));
  return days;
}

// The entries of a month (1–12), as one file per month on the site.
export const monthOfDays = (days, month) => Object.fromEntries(Object.entries(days).filter(([key]) => Number(key.slice(0, 2)) === month));
