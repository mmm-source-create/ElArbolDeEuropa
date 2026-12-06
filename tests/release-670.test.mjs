import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {CLAIM_REVIEWS} from '../src/evidence/reviewRecords.js';
import {SOURCES} from '../src/content/sources.js';
import {GOVERNMENT_DATES_670} from '../src/evidence/governmentDates670.js';
import {datedGovernmentClaimId} from '../src/evidence/successionDates619.js';
import {mandatoEn} from '../src/domain/government/crowns.js';
import {civilDay, mandatoEnDia} from '../src/domain/time/dayModel.js';
import {napoleonicPrecision, NAPOLEONIC_PENDING} from '../scripts/audits/audit-napoleonic-precision.mjs';

const byId = id => PERSONAS.find(p => p.id === id);
const gov = (id, territory, from) => byId(id).gobiernos.find(g => g.territorio === territory && (from === undefined || g.desde === from));

test('6.7.0: every new bound is cited, Gregorian and coherent with its year', () => {
  for (const record of GOVERNMENT_DATES_670) {
    const g = byId(record.person).gobiernos.find(g => g.territorio === record.territorio && g.desde === record.desde && g.hasta === record.hasta && g.titulo === record.titulo);
    assert(g, `${record.person} ${record.territorio}`);
    for (const [field, value] of Object.entries(record.dates)) {
      assert.equal(g[field], value, `${record.person} ${record.territorio}`);
      assert.equal(Number(value.slice(0, 4)), field === 'desdeFecha' ? g.desde : g.hasta, `${record.person} ${record.territorio}`);
    }
    assert.equal(g.calendarioFechas, 'gregoriano');
    const review = CLAIM_REVIEWS[datedGovernmentClaimId(record)];
    assert(Object.keys(record.dates).every(field => review.dateSources[field]?.length), record.person);
    assert(record.sources.every(s => s.locator && s.locatorEn && SOURCES.some(entry => entry.url === s.url)), record.person);
    assert(record.note && record.noteEn, record.person);
  }
});

test('6.7.0: a year the cited passage contradicts is corrected and keeps its review', () => {
  const corrected = GOVERNMENT_DATES_670.filter(r => r.previous);
  assert.equal(corrected.length, 8);
  for (const record of corrected) {
    assert.equal(CLAIM_REVIEWS[datedGovernmentClaimId({...record, ...record.previous})], undefined, record.person);
    assert(CLAIM_REVIEWS[datedGovernmentClaimId(record)], record.person);
  }
  // Pius VI kept Rome until the Roman Republic of 15 February 1798; Tolentino (1797) took only the Legations.
  const pius = gov('PAPA_PIO6', 'Estados Pontificios', 1775);
  assert.equal(pius.hasta, 1798);
  assert(mandatoEn(pius, 1798));
  assert.equal(mandatoEnDia(pius, civilDay('1798-02-15')), 'si');
  assert.equal(mandatoEnDia(pius, civilDay('1798-02-16')), 'no');
  // Ferdinand IV left Naples on 23 January 1806, not in 1805.
  assert.equal(gov('FERN4NAP', 'Nápoles', 1759).hastaFecha, '1806-01-23');
  assert.equal(gov('FERN4NAP', 'Nápoles', 1806).desdeFecha, '1806-01-23');
  // Title changes on 1 January hold on that day, as Bavaria's in 6.6.0.
  assert.equal(gov('GEORGE3GB', 'Gran Bretaña').hastaFecha, '1801-01-01');
  assert.equal(gov('FREDERIC1WURTTKING', 'Württemberg').hastaFecha, '1806-01-01');
  assert.equal(gov('LUIS16FRA', 'Navarra').hastaFecha, '1789-11-06');
});

test('6.7.0: successions meet on the same day', () => {
  assert.equal(gov('LEOP2HRE', 'Toscana').hastaFecha, gov('FERN3TOSC', 'Toscana').desdeFecha);
  assert.equal(gov('VICTORAMADEO3SAB', 'Cerdeña').hastaFecha, gov('CARLOSEMANUEL4SAB', 'Cerdeña').desdeFecha);
  assert.equal(gov('ABDULHAMID1OSM', 'Imperio otomano').hastaFecha, gov('SELIM3OSM', 'Imperio otomano').desdeFecha);
  assert.equal(gov('HERCULES3ESTE', 'Módena', 1780).hastaFecha, gov('HERCULES3ESTE', 'Módena', 1796).desdeFecha);
  // Norway: released from Danish allegiance on 7 February 1814, united with Sweden on 4 November.
  assert.equal(gov('FRED6DEN', 'Noruega').hastaFecha, '1814-02-07');
  assert.equal(gov('CARLOS13SUE', 'Noruega').desdeFecha, '1814-11-04');
});

test('6.7.0: the 1789–1815 audit is strict and every year-only bound has a reason', () => {
  const report = napoleonicPrecision();
  // 6.8.0 adds the governments of 1801–1815: more bounds, some of them year-only with a documented reason.
  assert(report.dia >= 167);
  assert.deepEqual(report.unexplained, []);
  assert.deepEqual(report.stale, []);
  for (const item of NAPOLEONIC_PENDING) assert(item.motivo && item.reason, item.people.join());
  // 7.0.4: Lodovico Manin's election follows Archontology; the Dizionario Biografico's 9 May stays in the note.
  assert.equal(gov('LODOVICO_MANIN_DOGE', 'Venecia').desdeFecha, '1789-03-09');
  // An unexplained year-only bound is reported.
  const fake = [{id: 'X', gobiernos: [{territorio: 'Y', desde: 1790, hasta: 1800}]}];
  assert.equal(napoleonicPrecision(fake).unexplained.length, 2);
});
