import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {HISTORICAL_EVENTS, KEY_EVENTS_721} from '../src/data/historicalEvents.js';
import {auditHistoricalDates} from '../scripts/audits/audit-historical-dates.mjs';
import {onThisDayDays, joinNames} from '../src/domain/time/onThisDay.js';
import {KIND, GROUPS, groupOf} from '../src/features/public/onThisDayDates.js';

const byId = new Map(PERSONAS.map(p => [p.id, p]));
const person = id => byId.has(id) ? {es: {nombre: byId.get(id).nombre, path: `/es/persona/${id}`}, en: {nombre: id, path: `/en/person/${id}`}} : null;
const days = onThisDayDays({personas: PERSONAS, eventos: HISTORICAL_EVENTS, person});
const all = Object.values(days).flat();
const on = (key, year) => days[key].filter(e => e.y === year);

test('7.2.1: a pontificate is one line, and so is the vacancy that follows it', () => {
  const pius = on('01-07', 1566);
  assert.deepEqual(pius.map(e => [e.k, e.es.t]), [['papado', 'Comienza el pontificado de Pío V']]);
  assert(!all.some(e => e.k === 'inicio' && /Estados Pontificios/.test(e.es.t) && all.some(o => o.k === 'papado' && o.id === e.id && o.v === e.v)));
  const vacancy = on('02-06', 1740);
  assert.equal(vacancy.length, 1);
  assert.equal(vacancy[0].id, 'PAPA_CLEMENTE12');
  assert.match(vacancy[0].es.t, /Clemente XII/);
  // No «Sede vacante» line without the pope it follows.
  assert(!all.some(e => e.es.t === 'Sede vacante'));
});

test('7.2.1: successions, changes of title and of condition read as one line', () => {
  assert.deepEqual(on('01-16', 1556).map(e => e.es.t), ['Felipe II de España sucede a Carlos V en Castilla y Aragón']);
  assert.deepEqual(on('01-01', 1806).map(e => e.k), ['cambio', 'cambio']);
  assert.match(on('01-01', 1806)[0].es.t, /pasa de duque a rey de Württemberg/);
  assert.deepEqual(on('03-24', 1814).filter(e => e.id === 'FERN7ESP').length, 1);
  assert.match(on('01-01', 1801)[0].es.t, /Gran Bretaña, Escocia e Irlanda y pasa a gobernar Reino Unido/);
  // An execution is the end of the reign: Charles I has a single line on 30 January 1649.
  assert.equal(on('01-30', 1649).filter(e => e.id === 'CARLOS1ING').length, 1);
  // The same person never starts and ends the same title on the same day.
  for (const list of Object.values(days)) for (const e of list) if (e.k === 'inicio')
    assert(!list.some(o => o.k === 'fin' && o.id === e.id && o.v === e.v), `${e.id} ${e.v}`);
  assert.equal(joinNames(['Escocia', 'Irlanda'], 'es'), 'Escocia e Irlanda');
  assert.equal(joinNames(['Castilla', 'Hierro'], 'es'), 'Castilla y Hierro');
});

test('7.2.1: 162 new dates with their source, and more days covered', () => {
  assert.equal(KEY_EVENTS_721.length, 162);
  assert.deepEqual(auditHistoricalDates(), []);
  for (const e of KEY_EVENTS_721) {
    assert(/historyofwar\.org|britannica\.com/.test(e.fuentes[0].url), e.id);
    assert(e.fuentes[0].locator && e.fuentes[0].locatorEn && e.titulo.es && e.titulo.en, e.id);
    if (e.inicio.valor < '1582-10-15') assert.equal(e.inicio.calendario, 'juliano', e.id);
    if (['nacimiento', 'fallecimiento'].includes(e.tipo)) assert.equal(+e.inicio.valor.slice(0, 4), byId.get(e.personas[0])[e.tipo === 'nacimiento' ? 'nac' : 'muer'], e.id);
  }
  assert(Object.keys(days).length >= 346, 'at least 346 days of the year have an entry');
  assert(on('08-15', 1769).some(e => e.k === 'nacimiento' && e.id === 'NAPOLEON1'));
  assert(on('05-04', 1471).some(e => e.es.t === 'Batalla de Tewkesbury'));
});

test('7.2.1: filters by kind and a date capsule on the home page', () => {
  for (const kind of Object.keys(KIND)) assert(GROUPS.includes(groupOf(kind)), kind);
  assert(all.every(e => KIND[e.k]), 'every entry has a label');
  const page = fs.readFileSync(new URL('../src/features/public/OnThisDay.jsx', import.meta.url), 'utf8');
  for (const piece of ['home-onthisday-filters', 'home-onthisday-today', 'aria-pressed', 'home-onthisday-select']) assert(page.includes(piece), piece);
});
