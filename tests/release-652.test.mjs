import test from 'node:test';
import assert from 'node:assert/strict';
import {civilFromDay, convertDate, dayNumber, gregorianEquivalent, republicanDate, formatRepublicanDate, civilCalendarOn, GREGORIAN_REFORM_DAY} from '../src/domain/time/calendars.js';
import {governmentDateRange, validGovernmentDate} from '../src/domain/time/governmentDates.js';
import {PERSONAS} from '../src/data/personas.js';
import {HISTORICAL_EVENTS} from '../src/data/historicalEvents.js';
import {auditHistoricalDates} from '../scripts/audits/audit-historical-dates.mjs';
import {napoleonicPrecision} from '../scripts/audits/audit-napoleonic-precision.mjs';
import {CLAIM_REVIEWS} from '../src/evidence/reviewRecords.js';

const byId = id => PERSONAS.find(p => p.id === id);

test('6.5.2: conversions go through the day number and agree with the reform', () => {
  assert.equal(civilFromDay(GREGORIAN_REFORM_DAY, 'gregoriano'), '1582-10-15');
  assert.equal(civilFromDay(GREGORIAN_REFORM_DAY - 1, 'juliano'), '1582-10-04');
  assert.equal(convertDate('1709-06-27', 'juliano', 'gregoriano'), '1709-07-08');
  assert.equal(convertDate('1648-10-24', 'gregoriano', 'juliano'), '1648-10-14');
  // The gap grows from 11 to 12 days after 28 February 1800 (Julian), a leap day only in that calendar.
  assert.equal(gregorianEquivalent('1800-02-28', 'juliano'), '1800-03-11');
  assert.equal(gregorianEquivalent('1800-03-01', 'juliano'), '1800-03-13');
  assert.equal(gregorianEquivalent('1500-01-01', 'juliano'), null, 'no proleptic Gregorian equivalent');
  for (let day = 2268000; day < 2400000; day += 997) for (const c of ['juliano', 'gregoriano']) assert.equal(dayNumber(civilFromDay(day, c), c), day);
});

test('6.5.2: French Republican dates are calculated from the year starts', () => {
  const cases = {'1799-11-09': '18 de brumario del año VIII', '1799-12-25': '4 de nivoso del año VIII', '1804-05-18': '28 de floreal del año XII',
    '1794-07-27': '9 de termidor del año II', '1792-09-22': '1 de vendimiario del año I', '1805-12-31': '10 de nivoso del año XIV'};
  for (const [date, text] of Object.entries(cases)) assert.equal(formatRepublicanDate(republicanDate(date)), text);
  assert.equal(formatRepublicanDate(republicanDate('1799-11-09'), 'en'), '18 Brumaire Year VIII');
  assert.equal(republicanDate('1806-01-01'), null);
  assert.equal(republicanDate('1792-09-21'), null);
});

test('6.5.2: the calendar in force depends on the territory and the day', () => {
  assert.equal(civilCalendarOn('Inglaterra', '1649-01-30'), 'juliano');
  assert.equal(civilCalendarOn('Inglaterra', '1760-10-25'), 'gregoriano');
  assert.equal(civilCalendarOn('Rusia', '1801-03-12'), 'juliano');
  assert.equal(civilCalendarOn('Francia', '1582-12-21'), 'gregoriano');
  assert.equal(civilCalendarOn('Suecia', '1709-06-28'), null, 'the Swedish calendar of 1700–1712 is not judged');
  assert.equal(civilCalendarOn('Hungría', '1600-01-01'), null, 'territories without a listed adoption are not judged');
});

test('6.5.2: every recorded date is coherent with its calendar', () => {
  assert.deepEqual(auditHistoricalDates(), []);
  const proleptic = {...HISTORICAL_EVENTS[0], id: 'test-proleptic', inicio: {valor: '1500-05-01', calendario: 'gregoriano', precision: 'dia', certeza: 'documentada'}};
  assert.match(auditHistoricalDates([proleptic]).join(), /anterior a la reforma/);
  for (const p of PERSONAS) for (const g of p.gobiernos || []) for (const [field, cal] of [['desdeFecha', 'calendarioDesde'], ['hastaFecha', 'calendarioHasta']]) {
    if (!g[field]) continue;
    const calendar = g[cal] || g.calendarioFechas;
    const inForce = civilCalendarOn(g.territorio, g[field]);
    assert(!inForce || inForce === calendar, `${p.id} ${g.territorio} ${g[field]}`);
  }
});

test('6.5.2: Napoleonic-era bounds carry their sources and show computed equivalents', () => {
  const paul = byId('PAUL1RUS').gobiernos.find(g => g.territorio === 'Rusia');
  assert.equal(paul.calendarioFechas, 'juliano');
  assert.equal(governmentDateRange(paul), '6 de noviembre de 1796 (17 de noviembre de 1796 gregoriano) – 12 de marzo de 1801 (24 de marzo de 1801 gregoriano)');
  const consul = byId('NAPOLEON1').gobiernos.find(g => g.titulo === 'Primer cónsul');
  assert.equal(governmentDateRange(consul, 'en'), '25 December 1799 (4 Nivôse Year VIII) – 18 May 1804 (28 Floréal Year XII)');
  const max = byId('MAX4JOSEBAV').gobiernos.find(g => g.territorio === 'Baviera' && g.desde === 1799);
  assert.equal(max.desdeFecha, '1799-02');
  assert.equal(governmentDateRange(max), 'febrero de 1799 – 1 de enero de 1806'); // 6.6.0: end of the electorate from the NDB
  assert(validGovernmentDate('1799-02', 'gregoriano'));
  assert(!validGovernmentDate('1799-13', 'gregoriano'));
  const joseph = byId('JOSE2HRE').gobiernos.filter(g => g.hasta === 1790);
  assert(joseph.length >= 20 && joseph.every(g => g.hastaFecha === '1790-02-20'));
  const review = CLAIM_REVIEWS['person:CARLOS4ESP:government:Castilla:1788:1808:Rey'];
  assert(review.dateSources.desdeFecha.length && review.dateSources.hastaFecha.length);
  const report = napoleonicPrecision();
  assert(report.dia + report.mes >= 100, `${report.dia + report.mes} precise bounds`);
});

test('6.5.2: Constance I of Sicily is the wife of Henry VI and mother of Frederick II', () => {
  const constance = byId('CONSTANZA1SIC');
  assert.equal(constance.slug, 'constanza-i-de-sicilia');
  assert.deepEqual(constance.conyuges, ['ENRIQUE6HOH']);
  assert(byId('ENRIQUE6HOH').conyuges.includes('CONSTANZA1SIC'));
  assert.equal(byId('FED2HOH').madre, 'CONSTANZA1SIC');
  assert.equal(constance.documentacion.fechas.muer.valor, '1198-11-27');
  for (const claim of ['birth', 'death', 'spouse:ENRIQUE6HOH', 'government:Sicilia:1197:1198:Reina'])
    assert(CLAIM_REVIEWS[`person:CONSTANZA1SIC:${claim}`]?.sources.length, claim);
  assert(CLAIM_REVIEWS['person:FED2HOH:mother'].sources.some(s => s.url.includes('118565222')));
});
