// 7.16.1 · The map of 1789–1800 on a given day, between two annual maps.
// A cell that changes between 31 December of one year and 31 December of the next is drawn with the old
// map until the day of its change (REVOLUTIONARY_RULES) and with the new one from that day. A change known
// to the month is drawn from the month's last day; a change known only to the year, from 31 December; a
// change dated in an earlier year (the annual map records it late), from 1 January.
// Until it is drawn, the cell is marked as imprecise from the first day on which the change may have happened.
import {civilDay, civilRange, civilDate, boundDays} from '../../domain/time/dayModel.js';
import {gobiernosDe} from '../../domain/genealogy/personAccessors.js';
import {cellSignature} from '../commonMapTimeline.js';
import {REVOLUTIONARY_RULES, REVOLUTIONARY_EVENTS, REVOLUTIONARY_UNDATED_REASONS} from './dates1800.js';

export const REVOLUTIONARY_RANGE = Object.freeze({from: 1789, through: 1800});
export const isRevolutionaryYear = year => Number.isInteger(year) && year >= REVOLUTIONARY_RANGE.from && year <= REVOLUTIONARY_RANGE.through;

const yearFirst = year => civilRange(String(year)).first;
const yearLast = year => civilRange(String(year)).last;
export const cellLabel = layers => [...new Set((layers || []).map(layer => layer.politicalLabel || layer.displayName || layer.name))].join(' / ');

// The government bound a rule refers to, from the tree.
function governmentBound(rule, people) {
  const {persona, territorio, lado} = rule.gobierno;
  const person = people.find(p => p.id === persona);
  const government = person && gobiernosDe(person).find(g => g.territorio === territorio && (lado === 'desde' ? g.desdeFecha : g.hastaFecha));
  const bound = government && boundDays(government, lado);
  return bound && bound.precision !== 'ano' ? {person, government, bound} : null;
}

// When a rule draws its change: {first, start, precision, ...} or null if it has no day or month.
export function ruleWindow(rule, people = []) {
  if (!rule || typeof rule !== 'object') return null;
  if (rule.on) {
    if (rule.on.length === 10) { const day = civilDay(rule.on); return {first: day, start: day, precision: 'dia'}; }
    const {first, last} = civilRange(rule.on);
    return {first, start: last, precision: 'mes'};
  }
  if (rule.gobierno) {
    const found = governmentBound(rule, people);
    if (!found) return null;
    const {bound} = found;
    // A government that ends on a day is out of office from the next one.
    const shift = rule.gobierno.lado === 'hasta' ? 1 : 0;
    return {first: bound.first + shift, start: bound.last + shift, precision: bound.precision, persona: found.person, gobierno: found.government};
  }
  return null;
}

const matches = ([year, from, to, , ids], y, before, after, id) => year === y && from === before && to === after && (!ids || ids.includes(id));
export function revolutionaryRuleFor(year, before, after, id) {
  return REVOLUTIONARY_RULES.find(rule => matches(rule, year, before, after, id)) || null;
}

// Every cell that changes in a year of 1790–1800, with the window in which its change is drawn.
// mosaicAt(year) returns the annual panorama of that year.
const changesCache = new WeakMap();
export function revolutionaryChanges(mosaicAt, year, people = []) {
  if (!isRevolutionaryYear(year)) return [];
  let byYear = changesCache.get(mosaicAt);
  if (!byYear) changesCache.set(mosaicAt, byYear = new Map());
  if (byYear.has(year)) return byYear.get(year);
  const before = mosaicAt(year - 1), after = mosaicAt(year);
  const ids = new Set([...before.byLocation.keys(), ...after.byLocation.keys()]);
  const changes = [];
  for (const id of ids) {
    const a = before.byLocation.get(id) || [], b = after.byLocation.get(id) || [];
    const sa = a.length ? cellSignature(id, a) : '', sb = b.length ? cellSignature(id, b) : '';
    if (sa === sb) continue;
    const from = cellLabel(a), to = cellLabel(b);
    const rule = revolutionaryRuleFor(year, from, to, id);
    const window = rule && ruleWindow(rule[3], people);
    // A change dated before its year happened earlier than the annual map records it: it holds from 1 January.
    const earlier = window && window.start < yearFirst(year);
    const inYear = window && !earlier && window.start <= yearLast(year);
    changes.push({id, year, from, to, rule,
      first: earlier ? yearFirst(year) : inYear ? Math.max(window.first, yearFirst(year)) : yearFirst(year),
      start: earlier ? yearFirst(year) : inYear ? window.start : yearLast(year),
      precision: earlier ? 'previo' : inYear ? window.precision : 'ano',
      reason: earlier || inYear ? null : typeof rule?.[3] === 'string' ? rule[3] : 'solo-ano'});
  }
  byYear.set(year, changes);
  return changes;
}

// The panorama of a day of 1790–1800 that is not 31 December.
export function revolutionaryMosaicOnDay(mosaicAt, day, people = []) {
  const year = Number(civilDate(day).slice(0, 4));
  const before = mosaicAt(year - 1), after = mosaicAt(year);
  const byLocation = new Map(before.byLocation), impreciseIds = [];
  for (const change of revolutionaryChanges(mosaicAt, year, people)) {
    if (change.start <= day) byLocation.set(change.id, after.byLocation.get(change.id) || []);
    else if (change.first <= day) impreciseIds.push(change.id);
  }
  return {...before, byLocation, impreciseIds};
}

// The days on which the map of 1790–1800 changes, besides each 31 December.
export function revolutionaryChangeDays(people = []) {
  const days = new Set();
  for (const rule of REVOLUTIONARY_RULES) {
    const window = ruleWindow(rule[3], people);
    if (!window || window.start > yearLast(rule[0])) continue;
    days.add(Math.max(window.start, yearFirst(rule[0])));
  }
  return [...days].sort((a, b) => a - b);
}

// Cells drawn later than the first day on which their change may have happened: [first, start, key, ids].
export function revolutionaryImpreciseWindows(mosaicAt, people = []) {
  const windows = new Map();
  for (let year = REVOLUTIONARY_RANGE.from; year <= REVOLUTIONARY_RANGE.through; year++)
    for (const change of revolutionaryChanges(mosaicAt, year, people)) {
      if (change.first >= change.start) continue;
      const key = `${year}:${change.from} → ${change.to}`;
      if (!windows.has(key)) windows.set(key, [change.first, change.start, key, []]);
      windows.get(key)[3].push(change.id);
    }
  return [...windows.values()].sort((a, b) => a[0] - b[0] || a[2].localeCompare(b[2]));
}

// The dated changes with their own source (not those that follow a government bound, which «Cambios en
// este mes» already lists), one per year, date and labels: [{key, year, on, from, to, event, source}].
export function revolutionarySourcedChanges() {
  return REVOLUTIONARY_RULES.filter(rule => rule[3]?.on && Number(rule[3].on.slice(0, 4)) === rule[0]).map(([year, from, to, date]) => ({
    key: `${year}:${from} → ${to}`, year, on: date.on, from, to, event: REVOLUTIONARY_EVENTS[date.event], source: date.source,
  }));
}

export {REVOLUTIONARY_UNDATED_REASONS};
