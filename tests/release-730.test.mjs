import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {HISTORICAL_EVENTS} from '../src/data/historicalEvents.js';
import {onThisDayDays} from '../src/domain/time/onThisDay.js';
import {auditHistoricalDates} from '../scripts/audits/audit-historical-dates.mjs';
import {PROFILE_NOTES} from '../src/features/english/profileVocabulary.js';

const byId = new Map(PERSONAS.map(p => [p.id, p]));
const IDS = ['ERASMOROT', 'SPINOZA', 'LEIBNIZ', 'VOLTAIRE', 'PASCAL', 'COPERNICO', 'GALILEO', 'KEPLER', 'NEWTON', 'DESCARTES',
  'EULER', 'SANTOTOMAS', 'SHAKESPEARE', 'GOETHE', 'ROUSSEAU', 'MIGUELANGEL', 'SORJUANA', 'GUTENBERG'];

test('7.3.0: thinkers and scientists carry their days of birth and death, with calendar, source and English note', () => {
  let count = 0;
  for (const id of IDS) {
    const fechas = byId.get(id).documentacion.fechas;
    for (const field of ['nac', 'muer']) {
      const d = fechas[field];
      if (!d) continue;
      count++;
      assert.equal(+d.valor.slice(0, 4), byId.get(id)[field], `${id}.${field}`);
      if (d.valor < '1582-10-15') assert.equal(d.calendario, 'juliano', `${id}.${field}`);
      assert(d.fuentes[0].url.startsWith('https://www.britannica.com/') && d.fuentes[0].locatorEn, `${id}.${field}`);
      assert(PROFILE_NOTES[d.nota], `${id}.${field}: English note`);
    }
  }
  assert.equal(count, 31);
  assert.deepEqual(auditHistoricalDates(), []);
});

test('7.3.0: the new days reach «Hoy en la Historia»', () => {
  const person = id => byId.has(id) ? {es: {nombre: byId.get(id).nombre, path: `/es/persona/${id}`}, en: {nombre: id, path: `/en/person/${id}`}} : null;
  const days = onThisDayDays({personas: PERSONAS, eventos: HISTORICAL_EVENTS, person});
  assert(days['11-21'].some(e => e.id === 'VOLTAIRE' && e.k === 'nacimiento'));
  assert(days['02-21'].some(e => e.id === 'SPINOZA' && e.k === 'fallecimiento'));
  assert(!(days['02-03'] || []).some(e => e.id === 'GUTENBERG'), 'a probable day stays out of the anniversaries');
});
