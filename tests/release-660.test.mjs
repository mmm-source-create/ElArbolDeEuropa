import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {HISTORICAL_EVENTS} from '../src/data/historicalEvents.js';
import {CLAIM_REVIEWS} from '../src/evidence/reviewRecords.js';
import {SOURCES} from '../src/content/sources.js';
import {GOVERNMENT_DATES_660} from '../src/evidence/governmentDates660.js';
import {datedGovernmentClaimId} from '../src/evidence/successionDates619.js';
import {mandatoEn} from '../src/domain/government/crowns.js';
import {civilDay, civilDate, civilRange, boundDays, mandatoEnDia, coronasEnDia, mandatosAlFinalDelMes, cambiosEnMes} from '../src/domain/time/dayModel.js';
import {ephemeridesIndex, ephemeridesOn} from '../src/domain/time/ephemerides.js';
import {napoleonicPrecision} from '../scripts/audits/audit-napoleonic-precision.mjs';

const byId = id => PERSONAS.find(p => p.id === id);
const gov = (id, territory, from) => byId(id).gobiernos.find(g => g.territorio === territory && (from === undefined || g.desde === from));

test('6.6.0: the selector calendar is Julian until 4 October 1582 and Gregorian from the 15th', () => {
  assert.equal(civilDay('1582-10-15') - civilDay('1582-10-04'), 1);
  assert.equal(civilDay('1582-10-10'), null);
  assert.equal(civilDate(civilDay('1808-03-19')), '1808-03-19');
  assert.equal(civilDate(civilDay('1300-02-29')), '1300-02-29'); // a Julian leap day
  const october = civilRange('1582-10');
  assert.equal(october.last - october.first + 1, 21);
});

test('6.6.0: bounds become day ranges without inventing a day or a month', () => {
  const g = {desde: 1806, hasta: 1808, desdeFecha: '1806-03', hastaFecha: '1808-07-07', calendarioFechas: 'gregoriano'};
  assert.deepEqual(boundDays(g, 'desde'), {first: civilDay('1806-03-01'), last: civilDay('1806-03-31'), precision: 'mes'});
  assert.equal(boundDays(g, 'hasta').precision, 'dia');
  assert.equal(boundDays({desde: 1700, hasta: 1710}, 'hasta').precision, 'ano');
  assert.equal(mandatoEnDia(g, civilDay('1806-02-28')), 'no');
  assert.equal(mandatoEnDia(g, civilDay('1806-03-15')), 'impreciso');
  assert.equal(mandatoEnDia(g, civilDay('1806-04-01')), 'si');
  assert.equal(mandatoEnDia(g, civilDay('1808-07-07')), 'si');
  assert.equal(mandatoEnDia(g, civilDay('1808-07-08')), 'no');
  // A Julian bound is compared on the absolute day axis: Paul I ends on 12 March 1801 Julian (24 March Gregorian).
  const paul = byId('PAUL1RUS').gobiernos.find(g => g.hastaFecha === '1801-03-12');
  assert.equal(mandatoEnDia(paul, civilDay('1801-03-24')), 'si');
  assert.equal(mandatoEnDia(paul, civilDay('1801-03-25')), 'no');
});

test('6.6.0: the daily model agrees with the annual one for every government', () => {
  for (const person of PERSONAS) for (const g of person.gobiernos || []) {
    if (!Number.isInteger(g.desde) || !Number.isInteger(g.hasta) || g.desde > g.hasta) continue;
    for (const year of [g.desde - 1, g.desde, g.hasta, g.hasta + 1]) {
      const {first, last} = civilRange(year);
      const someDay = [first, last, boundDays(g, 'desde').first, boundDays(g, 'desde').last, boundDays(g, 'hasta').first, boundDays(g, 'hasta').last]
        .filter(day => day >= first && day <= last).some(day => mandatoEnDia(g, day) !== 'no');
      assert.equal(someDay, mandatoEn(g, year), `${person.id} ${g.territorio} ${g.desde}–${g.hasta} in ${year}`);
    }
  }
});

test('6.6.0: a month shows the state on its last day and lists the dated changes inside it', () => {
  const march1808 = cambiosEnMes(PERSONAS, '1808-03');
  assert(march1808.some(c => c.persona.id === 'CARLOS4ESP' && c.tipo === 'fin' && c.valor === '1808-03-19'));
  assert(march1808.some(c => c.persona.id === 'FRED6DEN' && c.tipo === 'inicio' && c.valor === '1808-03-13'));
  const state = mandatosAlFinalDelMes(PERSONAS, '1808-03').filter(e => e.gobierno.territorio === 'Castilla');
  assert(!state.some(e => e.persona.id === 'CARLOS4ESP'));
  const gustav = coronasEnDia(byId('GUSTAV4ADOLF'), civilDay('1800-06-01'));
  assert.deepEqual(gustav.efectivos.map(g => g.territorio), ['Suecia']);
});

test('6.6.0: thirty new exact bounds, each cited, Gregorian and coherent with the annual years', () => {
  assert.equal(GOVERNMENT_DATES_660.length, 30);
  for (const record of GOVERNMENT_DATES_660) {
    const g = byId(record.person).gobiernos.find(g => g.territorio === record.territorio && g.desde === record.desde && g.titulo === record.titulo);
    for (const [field, value] of Object.entries(record.dates)) {
      assert.equal(g[field], value, `${record.person} ${record.territorio}`);
      assert.equal(Number(value.slice(0, 4)), field === 'desdeFecha' ? g.desde : g.hasta);
    }
    assert.equal(g.calendarioFechas, 'gregoriano');
    const review = CLAIM_REVIEWS[datedGovernmentClaimId(record)];
    assert(Object.keys(record.dates).every(field => review.dateSources[field]?.length), record.person);
    assert(record.sources.every(s => SOURCES.some(entry => entry.url === s.url)), record.person);
    assert(record.note && record.noteEn);
  }
  assert.equal(gov('GUSTAV4ADOLF', 'Suecia').hastaFecha, '1809-03-13');
  assert.equal(gov('LUIS16FRA', 'Francia').hastaFecha, '1792-09-21');
  // The Austrian Netherlands rose against Leopold II in 1790: no day is given there.
  assert.equal(gov('LEOP2HRE', 'Brabante').desdeFecha, undefined);
  // Lodovico Manin's election date is disputed and stays without a day.
  assert.equal(gov('LODOVICO_MANIN_DOGE', 'Venecia').desdeFecha, undefined);
  const report = napoleonicPrecision();
  // 6.6.0 left 100 year-only bounds and 130 exact days; later releases only add precision.
  assert(report.ano <= 100);
  assert(report.dia >= 130);
});

test('6.6.0: the anniversary index keeps each date in its own calendar', () => {
  const index = ephemeridesIndex(PERSONAS, HISTORICAL_EVENTS);
  assert(index.length >= 968);
  assert(index.every(item => /^\d{2}-\d{2}$/.test(item.mesDia) && ['juliano', 'gregoriano'].includes(item.calendario)));
  const march13 = ephemeridesOn(index, 3, 13);
  assert(march13.some(item => item.persona === 'FRED6DEN' && item.tipo === 'inicio' && item.anio === 1808));
  // Paul I's murder stays on 12 March (Julian), with its Gregorian day attached.
  const paul = ephemeridesOn(index, 3, 12).find(item => item.persona === 'PAUL1RUS' && item.tipo === 'fin');
  assert.equal(paul.calendario, 'juliano');
  assert.equal(paul.gregoriano, '1801-03-24');
  // Approximate and disputed vital dates are left out.
  assert(!index.some(item => item.tipo === 'nacimiento' && byId(item.persona).documentacion.fechas.nac.certeza !== 'documentada'));
});

test('6.6.0: NDB heading days enter only where a single calendar was in force', async () => {
  const {NDB_VITAL_660} = await import('../scripts/research/release660/ndb-vital-dates.mjs');
  assert.equal(NDB_VITAL_660.length, 23);
  for (const [id, field, valor, calendario] of NDB_VITAL_660) {
    const date = byId(id).documentacion.fechas[field];
    assert.equal(date.valor, valor, id);
    assert.equal(date.calendario, calendario, id);
    // Julian before the reform; Gregorian only after the German Protestant switch of 1700.
    assert(calendario === 'juliano' ? valor < '1582-10-15' : valor >= '1700-03-01', id);
    assert(date.fuentes[0].locator.includes('Encabezamiento'), id);
  }
  // Ambiguous or disputed days stay out: Peter III's Russian death and Hermann of Brandenburg's death.
  assert.equal(byId('PETER3RUS').documentacion.fechas.muer, undefined);
  assert.equal(byId('HERMANNBRAND').documentacion.fechas, undefined);
});
