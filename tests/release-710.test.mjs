import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {HISTORICAL_EVENTS} from '../src/data/historicalEvents.js';
import {onThisDayDays, monthOfDays} from '../src/domain/time/onThisDay.js';
import {stepDay, formatDay} from '../src/features/public/onThisDayDates.js';

const ids = new Set(PERSONAS.map(p => p.id));
const person = id => ids.has(id) ? {es: {nombre: id, path: `/es/persona/${id}`}, en: {nombre: id, path: `/en/person/${id}`}} : null;
const days = onThisDayDays({personas: PERSONAS, eventos: HISTORICAL_EVENTS, person});
const all = Object.values(days).flat();

test('7.1.0: «Hoy en la Historia» groups the anniversaries by day, in the calendar of each source', () => {
  assert(Object.keys(days).length >= 300, 'most days of the year have an entry');
  assert(all.every(e => /^\d{4}-\d{2}-\d{2}$/.test(e.v) && ['juliano', 'gregoriano'].includes(e.c) && e.es.t && e.en.t && e.es.p && e.en.p));
  for (const [key, list] of Object.entries(days)) assert(list.every(e => e.v.slice(5) === key), key);
  // A Julian date after 1582 carries its Gregorian day.
  assert(all.filter(e => e.c === 'juliano' && e.v >= '1583').every(e => e.g));
  // 14 July: the Bastille, once.
  assert.equal(days['07-14'].filter(e => e.es.t === 'Toma de la Bastilla').length, 1);
  // Events lead the day.
  const rank = {acontecimiento: 0, nacimiento: 1, fallecimiento: 1, inicio: 2, fin: 3};
  for (const list of Object.values(days)) assert(list.every((e, i) => i === 0 || rank[e.k] >= rank[list[i - 1].k]));
});

test('7.1.0: one happening is one line', () => {
  // A registry death is not repeated from the person's own date, nor as the end of a government.
  const karl = all.filter(e => e.id === 'KARLFRIEDRICHBADEN' && e.v === '1811-06-10');
  assert.deepEqual(karl.map(e => e.k), ['fallecimiento']);
  const keys = all.map(e => [e.k, e.id, e.v, e.es.t].join('|'));
  assert.equal(new Set(keys).size, keys.length);
  // Several titles begun on one day share a line.
  const starts = all.filter(e => e.k === 'inicio');
  assert.equal(new Set(starts.map(e => `${e.id}|${e.v}`)).size, starts.length);
});

test('7.1.0: one file per month and a picker on a leap-year calendar', () => {
  assert.deepEqual(Object.keys(monthOfDays(days, 7)).every(key => key.startsWith('07-')), true);
  assert.deepEqual(stepDay({month: 2, day: 28}, 1), {month: 2, day: 29});
  assert.deepEqual(stepDay({month: 12, day: 31}, 1), {month: 1, day: 1});
  assert.deepEqual(stepDay({month: 1, day: 1}, -1), {month: 12, day: 31});
  assert.equal(formatDay({month: 7, day: 14}, 'es'), '14 de julio');
  assert.equal(formatDay({month: 7, day: 14}, 'en'), '14 July');
  const home = fs.readFileSync(new URL('../src/features/public/HomePage.jsx', import.meta.url), 'utf8');
  assert(home.includes('<OnThisDay locale={locale}/>'));
  const generator = fs.readFileSync(new URL('../scripts/generate/generate-home.mjs', import.meta.url), 'utf8');
  assert(generator.includes('public/catalogos/efemerides/'));
});
