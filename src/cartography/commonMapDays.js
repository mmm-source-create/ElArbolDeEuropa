// 6.11.0 · The common map of 1789–1815 by change points.
// Instead of one map per month, the map is computed on each day it can change:
// 31 December of every year up to 1800 and the dated changes of those years (7.16.1) and, from
// 1801, the day of every dated transfer (cartography/napoleonic). A month shows
// the last change point on or before its last day. The runs reuse the format of
// the annual timeline with point indices instead of years.
import {buildCommonMapTimeline, paintAt} from './commonMapTimeline.js';
import {civilDay, civilDate, civilRange} from '../domain/time/dayModel.js';
import {napoleonicChangeDays, napoleonicImpreciseWindows} from './napoleonic/napoleonicMap.js';
import {revolutionaryChangeDays, revolutionaryImpreciseWindows} from './revolutionary/revolutionaryMap.js';

export const COMMON_MAP_DAYS_RANGE = Object.freeze({from: '1789-01-01', through: '1815-12-31'});

// 7.16.1: up to 1800 also every dated change of the annual map (cartography/revolutionary).
export function commonMapChangeDays(people = []) {
  const first = civilDay(COMMON_MAP_DAYS_RANGE.from), last = civilDay(COMMON_MAP_DAYS_RANGE.through);
  const days = new Set([first]);
  for (let year = 1789; year <= 1800; year++) days.add(civilRange(String(year)).last);
  for (const day of revolutionaryChangeDays(people)) if (day >= first && day <= last) days.add(day);
  for (const day of napoleonicChangeDays()) if (day >= first && day <= last) days.add(day);
  return [...days].sort((a, b) => a - b);
}

// mosaicOnDay(day) must return the panorama of that civil day (europeMosaicOnDay).
// annualAt(year), when given, returns the annual panorama: it finds the undated changes of 1789–1800.
export function buildCommonMapDays(mosaicOnDay, data, {onPoint = () => {}, people = [], annualAt = null} = {}) {
  const days = commonMapChangeDays(people);
  const timeline = buildCommonMapTimeline(index => mosaicOnDay(days[index]),
    {from: 0, through: days.length - 1, onYear: index => onPoint(civilDate(days[index]))});
  return {...timeline, unit: 'point', points: days.map(civilDate), range: COMMON_MAP_DAYS_RANGE,
    imprecise: [...(annualAt ? revolutionaryImpreciseWindows(annualAt, people) : []), ...napoleonicImpreciseWindows(data)].map(([first, start, id, ids]) => [civilDate(first), civilDate(start), id, ids.sort()])};
}

// Index of the last change point on or before a date (YYYY-MM-DD).
export function pointIndexOn(days, date) {
  let lo = 0, hi = days.points.length - 1, found = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (days.points[mid] <= date) { found = mid; lo = mid + 1; } else hi = mid - 1;
  }
  return found;
}

// The paint of every cell on a day, and the cells whose state that day is imprecise.
export function paintOnDay(days, date) {
  const index = pointIndexOn(days, date);
  const imprecise = new Set(days.imprecise.filter(([first, start]) => first <= date && date < start).flatMap(window => window[3]));
  return {point: index < 0 ? null : days.points[index], paint: index < 0 ? new Map() : paintAt(days, index), imprecise};
}

// A month shows its last day; its changes are the points inside it.
export function monthOnMap(days, month) {
  const {first, last} = civilRange(month);
  const from = civilDate(first), through = civilDate(last);
  return {...paintOnDay(days, through), changes: days.points.filter(point => point >= from && point <= through)};
}
