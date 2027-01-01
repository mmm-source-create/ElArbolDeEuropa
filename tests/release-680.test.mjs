import test from 'node:test';
import {NOTES_702} from '../src/evidence/governments702.js';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {TERRITORIOS} from '../src/data/territorios.js';
import {CLAIM_REVIEWS} from '../src/evidence/reviewRecords.js';
import {SOURCES} from '../src/content/sources.js';
import {GOVERNMENTS_680, GOVERNMENT_DATES_680, TERRITORIES_680, NOTES_680} from '../src/evidence/governments680.js';
import {datedGovernmentClaimId} from '../src/evidence/successionDates619.js';
import {PROFILE_LABELS} from '../src/features/english/profileVocabulary.js';
import {ENGLISH_TERRITORIES} from '../src/features/english/entityTranslations.js';
import {civilDay, mandatoEnDia} from '../src/domain/time/dayModel.js';
import {napoleonicPrecision} from '../scripts/audits/audit-napoleonic-precision.mjs';

const byId = id => PERSONAS.find(p => p.id === id);
const gov = (id, territory, title) => byId(id).gobiernos.find(g => g.territorio === territory && (!title || g.titulo === title));

test('6.8.0: every new government of 1801–1815 is in the tree, cited and bilingual', () => {
  assert.equal(GOVERNMENTS_680.length, 34);
  for (const r of GOVERNMENTS_680) {
    const g = byId(r.person).gobiernos.find(g => g.territorio === r.territorio && g.desde === r.desde && g.hasta === r.hasta && g.titulo === r.titulo);
    assert(g, `${r.person} ${r.territorio}`);
    assert(TERRITORIOS[r.territorio], r.territorio);
    for (const [field, value] of Object.entries(r.dates)) {
      assert.equal(g[field], value);
      assert.equal(Number(value.slice(0, 4)), field === 'desdeFecha' ? g.desde : g.hasta, `${r.person} ${r.territorio}`);
    }
    assert.equal(g.calendarioFechas, 'gregoriano');
    // 7.0.2: Murat's Berg note is revised with the day he ceded the grand duchy.
    assert.equal(NOTES_680[g.nota] ?? NOTES_702[g.nota], r.person === 'JOAQUINMURAT' && r.territorio === 'Berg' ? NOTES_702[g.nota] : r.noteEn);
    const review = CLAIM_REVIEWS[datedGovernmentClaimId(r)];
    assert.equal(review?.certainty, 'documented', `${r.person} ${r.territorio}`);
    assert(r.sources.every(s => s.locator && s.locatorEn && SOURCES.some(entry => entry.url === s.url)), r.person);
  }
});

test('6.8.0: the new kingdoms have English pages, and the ranks change in 1803–1815', () => {
  for (const [key, t] of Object.entries(TERRITORIES_680)) {
    assert.equal(PROFILE_LABELS[key], t.en);
    assert(ENGLISH_TERRITORIES.some(e => e.key === key && e.en === t.slug && e.summary), key);
  }
  assert.deepEqual(TERRITORIOS.Baviera.etapas.at(-1), {desde: 1806, clase: 'reino'});
  assert.deepEqual(TERRITORIOS.Hannover.etapas.at(-1), {desde: 1814, clase: 'reino'});
  assert.equal(TERRITORIOS['Gran Bretaña'].clase, 'reino');
});

test('6.8.0: reigns continue on the day the title changed', () => {
  // George III: Great Britain ends and the United Kingdom begins on 1 January 1801.
  assert.equal(gov('GEORGE3GB', 'Gran Bretaña').hastaFecha, gov('GEORGE3GB', 'Reino Unido').desdeFecha);
  assert.equal(gov('MAX4JOSEBAV', 'Baviera', 'Elector').hastaFecha, gov('MAX4JOSEBAV', 'Baviera', 'Rey').desdeFecha);
  assert.equal(gov('FREDERIC1WURTTKING', 'Württemberg', 'Duque').hastaFecha, gov('FREDERIC1WURTTKING', 'Württemberg', 'Rey').desdeFecha);
  assert.equal(gov('FREDAUGUST3SAX', 'Sajonia', 'Elector').hastaFecha, gov('FREDAUGUST3SAX', 'Sajonia', 'Rey').desdeFecha);
  assert.equal(gov('LUDWIG10HESSEDARM', 'Hesse-Darmstadt', 'Landgrave').hastaFecha, gov('LUDWIG10HESSEDARM', 'Hesse-Darmstadt', 'Gran duque').desdeFecha);
  assert.equal(gov('FREDFRANZ1MECK', 'Mecklemburgo', 'Duque').hastaFecha, gov('FREDFRANZ1MECK', 'Mecklemburgo', 'Gran duque').desdeFecha);
  assert.equal(gov('MAX4JOSEBAV', 'Berg').hastaFecha, gov('JOAQUINMURAT', 'Berg').desdeFecha);
  assert.equal(gov('JOSEBONAPARTE', 'Nápoles').hastaFecha < gov('JOAQUINMURAT', 'Nápoles').desdeFecha, true);
  assert.equal(gov('WILLIAM1NETHERLANDS', 'Países Bajos', 'Soberano').hastaFecha, gov('WILLIAM1NETHERLANDS', 'Países Bajos', 'Rey').desdeFecha);
  // The Hundred Days are a separate reign.
  const hundredDays = byId('NAPOLEON1').gobiernos.find(g => g.territorio === 'Francia' && g.desde === 1815);
  assert.equal(mandatoEnDia(hundredDays, civilDay('1815-06-22')), 'si');
  assert.equal(mandatoEnDia(hundredDays, civilDay('1815-06-23')), 'no');
});

test('6.8.0: the 1800 cut of Transylvania and Galicia is gone, and Joseph’s Spain stays disputed', () => {
  for (const territory of ['Transilvania habsbúrgica', 'Reino de Galicia y Lodomeria']) {
    const g = gov('FRAN2HRE', territory);
    assert.equal(g.hasta, 1835);
    assert.equal(g.hastaFecha, '1835-03-02');
    assert(CLAIM_REVIEWS[datedGovernmentClaimId({person: 'FRAN2HRE', territorio: territory, desde: 1792, hasta: 1835, titulo: g.titulo})]);
    assert.equal(CLAIM_REVIEWS[datedGovernmentClaimId({person: 'FRAN2HRE', territorio: territory, desde: 1792, hasta: 1800, titulo: g.titulo})], undefined);
  }
  assert.equal(GOVERNMENT_DATES_680.filter(r => r.previous).length, 2);
  assert.equal(gov('JOSEBONAPARTE', 'Castilla').condicion, 'disputado');
});

test('6.8.0: the 1789–1815 audit stays strict with the new governments', () => {
  const report = napoleonicPrecision();
  assert(report.total >= 286);
  assert(report.dia >= 216);
  assert.equal(report.mes, 38); // V17.11: the Phanariot princes of Moldavia and Wallachia. 7.9.0: Oldenburg, November 1813. 7.0.4: sixteen bounds known to the month. 7.0.3: Karađorđe (February 1804, October 1813) and Miloš (April 1815).
  assert(report.ano >= 10);
  assert.deepEqual(report.unexplained, []);
  assert.deepEqual(report.stale, []);
});
