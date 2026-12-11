// 7.0.6 · The month in the chronology, the protagonists and the profile.
// A month of 1789–1815 shows, besides the year's events, what the sources date inside that month:
// dated events of the registry (src/data/historicalEvents.js) and births and deaths documented to the
// day or the month. Each date keeps its own calendar; it belongs to a civil month when its day (or its
// whole month) falls inside it. Nothing known only to the year is placed in a month.
import {dayNumber} from './calendars.js';
import {civilRange} from './dayModel.js';
import {vidaEnAnio} from './europeYear.js';
import {documentaryDate} from './documentaryDates.js';

const pad = n => String(n).padStart(2, '0');
const KNOWN = new Set(['juliano', 'gregoriano']);

// Range of days of a dated value (YYYY-MM-DD or YYYY-MM) in its calendar, or null.
export function valueDays(valor, calendario) {
  if (!KNOWN.has(calendario) || typeof valor !== 'string') return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(valor)) { const day = dayNumber(valor, calendario); return day === null ? null : {first: day, last: day, precision: 'dia'}; }
  if (/^\d{4}-\d{2}$/.test(valor)) {
    const [y, m] = valor.split('-').map(Number), next = m === 12 ? `${y + 1}-01-01` : `${y}-${pad(m + 1)}-01`;
    const first = dayNumber(`${valor}-01`, calendario), after = dayNumber(next, calendario);
    return first === null || after === null ? null : {first, last: after - 1, precision: 'mes'};
  }
  return null;
}

// A day or a month belongs to the civil month when it lies wholly inside it.
const inMonth = (range, month) => !!range && range.first >= month.first && range.last <= month.last;

const EVENT_DONE = new Set(['nacimiento', 'fallecimiento']);

// Dated items of a month (YYYY-MM): {kind: 'evento'|'nacimiento'|'fallecimiento', valor, calendario,
// precision, dia, persona?, evento?, fin?, extremo?}, sorted by day (a month-only date after the days).
export function sucesosEnMes({personas = [], eventos = [], month}) {
  const range = civilRange(month);
  if (!range || !String(month).includes('-')) return [];
  const items = [], seen = new Set();
  for (const evento of eventos) {
    const {inicio, fin} = evento;
    if (inicio?.certeza !== 'documentada' || !['dia', 'mes'].includes(inicio.precision)) continue;
    const start = valueDays(inicio.valor, inicio.calendario);
    const end = fin && ['dia', 'mes'].includes(fin.precision) ? valueDays(fin.valor, fin.calendario) : null;
    // An event with an end (a pontificate, a vacancy, a siege) appears in the month it begins and in the
    // month it ends, not in every month between.
    if (inMonth(start, range)) items.push({kind: 'evento', evento, valor: inicio.valor, calendario: inicio.calendario, precision: start.precision, dia: start.first,
      fin: end && inMonth(end, range) ? fin : null});
    else if (end && inMonth(end, range)) items.push({kind: 'evento', extremo: 'fin', evento, valor: fin.valor, calendario: fin.calendario, precision: end.precision, dia: end.first});
    else continue;
    // A registry entry for a birth or a death stands for that person's own date.
    if (EVENT_DONE.has(evento.tipo)) for (const id of evento.personas || []) seen.add(`${evento.tipo}|${id}|${inicio.valor}`);
  }
  for (const persona of personas) for (const [field, kind] of [['nac', 'nacimiento'], ['muer', 'fallecimiento']]) {
    const date = persona.documentacion?.fechas?.[field];
    if (date?.tipo !== 'precisa' || date.certeza !== 'documentada' || !['dia', 'mes'].includes(date.precision)) continue;
    if (seen.has(`${kind}|${persona.id}|${date.valor}`)) continue;
    const days = valueDays(date.valor, date.calendario);
    if (!inMonth(days, range)) continue;
    items.push({kind, persona, valor: date.valor, calendario: date.calendario, precision: days.precision, dia: days.first, fuentes: date.fuentes || []});
  }
  const order = item => item.precision === 'dia' ? item.dia : range.last + 1;
  return items.sort((a, b) => order(a) - order(b) || a.valor.localeCompare(b.valor) || (a.persona?.id || a.evento?.id).localeCompare(b.persona?.id || b.evento?.id));
}

// 7.16.0 · Whether a day falls before a birth or after a death documented to the day or the month.
// The Atlas tree and its counts use it inside the monthly range; a year-only date never decides it.
export function fueraDeVidaEnDia(persona, day) {
  if (!Number.isInteger(day) || !persona) return false;
  const bound = field => {
    const date = documentaryDate(persona, field);
    return date?.tipo === 'precisa' && ['dia', 'mes'].includes(date.precision) && !(date.alternativas?.length) ? valueDays(date.valor, date.calendario) : null;
  };
  const birth = bound('nac'), death = bound('muer');
  return Boolean(birth && day < birth.first || death && day > death.last);
}

// Whether a person is alive on a civil day. A birth or a death documented to the day or the month
// decides it; otherwise the annual rule of the Atlas (vidaEnAnio) answers for the day's year.
export function vidaEnDia(persona, day, year) {
  if (!Number.isInteger(day)) return vidaEnAnio(persona, year);
  const bound = field => {
    const date = documentaryDate(persona, field);
    return date?.tipo === 'precisa' && ['dia', 'mes'].includes(date.precision) && !(date.alternativas?.length) ? valueDays(date.valor, date.calendario) : null;
  };
  const birth = bound('nac'), death = bound('muer');
  if (birth && day < birth.first) return null;
  if (death && day > death.last) return null;
  return vidaEnAnio(persona, year);
}
