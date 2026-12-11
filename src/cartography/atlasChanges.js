// 7.0.0 · Recorded changes by day: the «Cambios en este mes» list and the
// «Siguiente cambio» button. A change is a government bound known at least to
// the month (dayModel) or a dated transfer of the map of 1801–1815. Bounds and
// transfers known only to their year are not changes of a day: they show as
// «fecha no precisa» and are never placed on 1 January or 31 December.
import {boundDays, cambiosEnMes, civilDate, civilDay, civilRange} from '../domain/time/dayModel.js';
import {gobiernosDe} from '../domain/genealogy/personAccessors.js';
import {NAPOLEONIC_TRANSFERS} from './napoleonic/transfers1815.js';
import {TRANSFER_DATES, DATE_EVENTS} from './napoleonic/dates1815.js';
import {revolutionarySourcedChanges} from './revolutionary/revolutionaryMap.js';
import {MONTHLY_THROUGH, isMonthlyYear, parseMonth, effectiveMonth, stepAtlasDate} from '../domain/time/atlasDate.js';

const transferDay = on => on.length === 10 ? civilDay(on) : civilRange(on).last;

// Transfers dated inside a month (YYYY-MM), grouped by date, event and source:
// a treaty that moved many cells is one change.
// 7.16.1 · The dated changes of the annual map of 1789–1800, as transfers: one per year, date and labels.
const REVOLUTIONARY = revolutionarySourcedChanges().map(change => ({
  transfer: {id: change.key, from: change.year, note: `${change.to} (antes: ${change.from})`, noteEn: `${change.to} (before: ${change.from})`},
  date: {on: change.on, event: change.event, source: change.source},
}));

export function transferChangesInMonth(month) {
  const groups = new Map();
  for (const {transfer, date} of REVOLUTIONARY) {
    if (date.on.slice(0, 7) !== month) continue;
    const key = `${date.on}|${date.event[0]}|${date.source.url}|${date.source.locator}`;
    if (!groups.has(key)) groups.set(key, {on: date.on, precision: date.on.length === 10 ? 'dia' : 'mes', event: date.event, source: date.source, transfers: []});
    groups.get(key).transfers.push({id: transfer.id, note: transfer.note, noteEn: transfer.noteEn});
  }
  for (const transfer of NAPOLEONIC_TRANSFERS) {
    const date = TRANSFER_DATES[transfer.id];
    if (!date || date.on.slice(0, 7) !== month) continue;
    const key = `${date.on}|${date.event}|${date.source.url}|${date.source.locator}`;
    if (!groups.has(key)) groups.set(key, {on: date.on, precision: date.on.length === 10 ? 'dia' : 'mes',
      event: DATE_EVENTS[date.event], source: date.source, transfers: []});
    groups.get(key).transfers.push({id: transfer.id, note: transfer.note, noteEn: transfer.noteEn});
  }
  // A change known only to the month goes after the days of that month.
  return [...groups.values()].sort((a, b) => (a.on.length === 7 ? a.on + '-99' : a.on).localeCompare(b.on.length === 7 ? b.on + '-99' : b.on));
}

// Everything that changed in a month: government bounds and transfers.
export function changesInMonth(personas, month) {
  return {governments: cambiosEnMes(personas, month), transfers: transferChangesInMonth(month)};
}

const cache = new WeakMap();

// Every recorded change, sorted by day: [{day, kind, ...}].
export function atlasChangeIndex(personas) {
  if (cache.has(personas)) return cache.get(personas);
  const entries = [];
  for (const persona of personas) for (const gobierno of gobiernosDe(persona)) for (const side of ['desde', 'hasta']) {
    const bound = boundDays(gobierno, side);
    if (!bound || bound.precision === 'ano') continue;
    entries.push({day: bound.first, precision: bound.precision, kind: 'gobierno', persona, gobierno, tipo: side === 'desde' ? 'inicio' : 'fin'});
  }
  for (const transfer of NAPOLEONIC_TRANSFERS) {
    const date = TRANSFER_DATES[transfer.id];
    if (date) entries.push({day: transferDay(date.on), precision: date.on.length === 10 ? 'dia' : 'mes', kind: 'traspaso', transfer, date});
  }
  for (const entry of REVOLUTIONARY)
    entries.push({day: transferDay(entry.date.on), precision: entry.date.on.length === 10 ? 'dia' : 'mes', kind: 'traspaso', ...entry});
  // Transfers first on a shared day: they are what changes the map.
  entries.sort((a, b) => a.day - b.day || (a.kind === b.kind ? 0 : a.kind === 'traspaso' ? -1 : 1));
  cache.set(personas, entries);
  return entries;
}

// The first change after a day (a civil day number), with the others of the same day.
export function nextAtlasChange(index, afterDay) {
  let lo = 0, hi = index.length;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (index[mid].day <= afterDay) lo = mid + 1; else hi = mid; }
  if (lo >= index.length) return null;
  const day = index[lo].day, same = [];
  for (let i = lo; i < index.length && index[i].day === day; i++) same.push(index[i]);
  const first = same[0];
  // A change known to the month is named by its month, not by an invented day.
  const date = first.precision === 'mes' ? civilDate(day).slice(0, 7) : civilDate(day);
  return {day, date, year: Number(date.slice(0, 4)), changes: same};
}

// 7.0.1 · The months of 1789–1815 with at least one recorded change (YYYY-MM).
const monthsCache = new WeakMap();
export function monthsWithChanges(index) {
  if (!monthsCache.has(index)) {
    const months = new Set();
    for (const entry of index) {
      const month = civilDate(entry.day).slice(0, 7);
      if (parseMonth(month)) months.add(month);
    }
    monthsCache.set(index, months);
  }
  return monthsCache.get(index);
}

// 7.0.1 · One step of the date player. `mode` 'meses' moves one month (one year
// before 1789); 'cambios' jumps to the month of the next recorded change. Returns
// null when there is nothing further to show: after December 1815.
export function playerStep({year, month}, mode, index, {min, max} = {}) {
  const current = effectiveMonth(year, month);
  if (mode === 'cambios') {
    const after = current ? civilRange(current).last : civilRange(String(year)).last;
    const next = nextAtlasChange(index, after);
    if (!next || next.year > MONTHLY_THROUGH) return null;
    return {year: next.year, month: isMonthlyYear(next.year) ? next.date.slice(0, 7) : null};
  }
  if (current === `${MONTHLY_THROUGH}-12`) return null;
  const next = stepAtlasDate({year, month: current}, 1, {min, max: MONTHLY_THROUGH});
  return next.year === year && next.month === current ? null : next;
}
