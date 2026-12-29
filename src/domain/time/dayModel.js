// 6.6.0 · V7, first delivery: governments by day.
// A government bound may be known to the day, to the month or only to the year. Each bound becomes the
// range of days on which it may fall, in its own calendar, so no day or month is ever invented: a day
// inside an unresolved range is reported as «impreciso», never as in or out.
import {dayNumber, civilFromDay, GREGORIAN_REFORM_DAY} from './calendars.js';
import {validGovernmentDate} from './governmentDates.js';
import {gobiernosDe} from '../genealogy/personAccessors.js';
import {gobiernoEfectivo} from '../government/effectiveGovernment.js';

const pad = n => String(n).padStart(2, '0');

// Calendar of the date selector: the civil calendar of western Europe, Julian until 4 October 1582 and
// Gregorian from 15 October 1582. Source dates keep their own calendar; this only reads the selection.
export function civilDay(valor) {
  if (typeof valor !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) return null;
  if (valor > '1582-10-04' && valor < '1582-10-15') return null;
  return dayNumber(valor, valor < '1582-10-15' ? 'juliano' : 'gregoriano');
}

export function civilDate(day) {
  if (!Number.isInteger(day)) return null;
  return civilFromDay(day, day < GREGORIAN_REFORM_DAY ? 'juliano' : 'gregoriano');
}

// First and last civil day of a year or a month (YYYY or YYYY-MM).
export function civilRange(value) {
  const [year, month] = String(value).split('-').map(Number);
  if (!Number.isInteger(year)) return null;
  // Years before 1000 (the first Piasts) are written with four digits, as civilDay expects.
  const y = n => String(n).padStart(4, '0');
  if (month === undefined) return {first: civilDay(`${y(year)}-01-01`), last: civilDay(`${y(year + 1)}-01-01`) - 1};
  // October 1582 starts in the Julian calendar and ends in the Gregorian one.
  const next = month === 12 ? `${y(year + 1)}-01-01` : `${y(year)}-${pad(month + 1)}-01`;
  return {first: civilDay(`${y(year)}-${pad(month)}-01`), last: civilDay(next) - 1};
}

const calendarOf = (government, field) => government[field === 'desdeFecha' ? 'calendarioDesde' : 'calendarioHasta'] || government.calendarioFechas;

// Range of days on which a bound may fall: one day, a month in the source calendar, or a civil year.
export function boundDays(government, side) {
  const field = side === 'desde' ? 'desdeFecha' : 'hastaFecha', year = government[side], value = government[field];
  const calendar = calendarOf(government, field);
  if (value && validGovernmentDate(value, calendar)) {
    if (value.length === 10) { const day = dayNumber(value, calendar); return {first: day, last: day, precision: 'dia'}; }
    const [y, m] = value.split('-').map(Number), next = m === 12 ? `${y + 1}-01-01` : `${y}-${pad(m + 1)}-01`;
    return {first: dayNumber(`${value}-01`, calendar), last: dayNumber(next, calendar) - 1, precision: 'mes'};
  }
  if (!Number.isInteger(year)) return null;
  const {first, last} = civilRange(year);
  return {first, last, precision: 'ano'};
}

// «si», «no» or «impreciso». Both bounds are inclusive, as in the annual model: on the day of a
// succession the outgoing and the incoming ruler both hold the title.
export function mandatoEnDia(government, day) {
  const start = boundDays(government, 'desde'), end = boundDays(government, 'hasta');
  if (!start || !end || !Number.isInteger(day)) return 'no';
  if (day < start.first || day > end.last) return 'no';
  if (day >= start.last && day <= end.first) return 'si';
  return 'impreciso';
}

// 7.0.2: the person with only the governments in force on a day (an open-ended government counts from its
// start). Without a day, the person unchanged: the annual views keep their year.
export function personaEnDia(persona, day) {
  if (!Number.isInteger(day) || !persona) return persona;
  const inForce = government => government.hasta == null
    ? (boundDays(government, 'desde')?.first ?? Infinity) <= day
    : mandatoEnDia(government, day) !== 'no';
  return {...persona, gobiernos: gobiernosDe(persona).filter(inForce)};
}

export function coronasEnDia(persona, day) {
  const result = {efectivos: [], nominales: [], imprecisos: []};
  for (const government of gobiernosDe(persona)) {
    const state = mandatoEnDia(government, day);
    if (state === 'impreciso') result.imprecisos.push(government);
    else if (state === 'si') (gobiernoEfectivo(government, Number(civilDate(day).slice(0, 4))) ? result.efectivos : result.nominales).push(government);
  }
  return result;
}

// State shown for a month: the governments in force on its last day, plus those whose bound is not
// precise enough to decide. Monthly view rule of the V7 proposal (situation at the end of the month).
export function mandatosAlFinalDelMes(personas, month) {
  const range = civilRange(month);
  if (!range || !String(month).includes('-')) return [];
  return personas.flatMap(persona => gobiernosDe(persona).map(gobierno => ({persona, gobierno, estado: mandatoEnDia(gobierno, range.last)})))
    .filter(entry => entry.estado !== 'no');
}

// Bounds known at least to the month that fall inside the month: the «Changes this month» list.
export function cambiosEnMes(personas, month) {
  const range = civilRange(month);
  if (!range || !String(month).includes('-')) return [];
  const changes = [];
  for (const persona of personas) for (const gobierno of gobiernosDe(persona)) for (const side of ['desde', 'hasta']) {
    const bound = boundDays(gobierno, side);
    if (!bound || bound.precision === 'ano' || bound.first > range.last || bound.last < range.first) continue;
    // A month-precision bound belongs to its month; it is not spread over neighbouring ones.
    if (bound.precision === 'mes' && (bound.first < range.first || bound.last > range.last)) continue;
    changes.push({persona, gobierno, tipo: side === 'desde' ? 'inicio' : 'fin', dia: bound.precision === 'dia' ? bound.first : null,
      valor: gobierno[side === 'desde' ? 'desdeFecha' : 'hastaFecha'], calendario: calendarOf(gobierno, side === 'desde' ? 'desdeFecha' : 'hastaFecha')});
  }
  return changes.sort((a, b) => (a.dia ?? Infinity) - (b.dia ?? Infinity) || a.persona.id.localeCompare(b.persona.id));
}
