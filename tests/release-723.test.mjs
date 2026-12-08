import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {HISTORICAL_EVENTS, KEY_EVENTS_723} from '../src/data/historicalEvents.js';
import {auditHistoricalDates} from '../scripts/audits/audit-historical-dates.mjs';
import {onThisDayDays} from '../src/domain/time/onThisDay.js';
import {LENGTH} from '../src/features/public/onThisDayDates.js';

const byId = new Map(PERSONAS.map(p => [p.id, p]));
const person = id => byId.has(id) ? {es: {nombre: byId.get(id).nombre, path: `/es/persona/${id}`}, en: {nombre: id, path: `/en/person/${id}`}} : null;

test('7.2.3: every day of the year has at least one anniversary', () => {
  const days = onThisDayDays({personas: PERSONAS, eventos: HISTORICAL_EVENTS, person});
  const missing = [];
  LENGTH.forEach((n, m) => { for (let d = 1; d <= n; d++) { const k = `${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`; if (!days[k]?.length) missing.push(k); } });
  assert.deepEqual(missing, []);
  assert(days['07-30'].some(e => e.y === 1419 && /defenestración/.test(e.es.t)));
});

test('7.2.3: nineteen new dates, each with a living person, a source and a calendar', () => {
  assert.equal(KEY_EVENTS_723.length, 19);
  assert.deepEqual(auditHistoricalDates(), []);
  for (const e of KEY_EVENTS_723) {
    assert(e.personas.every(id => byId.has(id)), e.id);
    assert(e.fuentes[0].url.startsWith('https://') && e.fuentes[0].locator && e.fuentes[0].locatorEn, e.id);
    assert(e.titulo.es && e.titulo.en, e.id);
    if (e.inicio.valor < '1582-10-15') assert.equal(e.inicio.calendario, 'juliano', e.id);
    if (['nacimiento', 'fallecimiento'].includes(e.tipo)) assert.equal(+e.inicio.valor.slice(0, 4), byId.get(e.personas[0])[e.tipo === 'nacimiento' ? 'nac' : 'muer'], e.id);
  }
});
