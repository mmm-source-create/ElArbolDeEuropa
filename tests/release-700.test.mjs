import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {parseMonth, effectiveMonth, stepAtlasDate, formatMonth, formatAtlasDate, isMonthlyYear} from '../src/domain/time/atlasDate.js';
import {civilDay, civilRange} from '../src/domain/time/dayModel.js';
import {transferChangesInMonth, changesInMonth, atlasChangeIndex, nextAtlasChange} from '../src/cartography/atlasChanges.js';
import {createEuropeYearUrlSync} from '../src/features/atlas/europeYearUrl.js';
import {sanitizeSession} from '../src/features/atlas/atlasSession.js';
import {napoleonicCellAt, napoleonicRegionalEntries} from '../src/cartography/napoleonic/napoleonicMap.js';
import {mapLocationsForGovernment} from '../src/cartography/locationMapPilot.js';
import {authorityPatternSpec} from '../src/features/atlas/authorityPatterns.js';
import {monthOnMap} from '../src/cartography/commonMapDays.js';

const read = name => JSON.parse(fs.readFileSync(new URL(`../data/cartography/${name}.json`, import.meta.url)));
const data = read('corridor-locations');
data.burgundy = read('burgundian-locations');
const days = JSON.parse(fs.readFileSync(new URL('../src/generated/commonMapDays.json', import.meta.url)));

test('7.0.0: the date bar moves by years until 1788 and by months from 1789 to 1815', () => {
  assert.equal(parseMonth('1808-03'), '1808-03');
  for (const bad of ['1788-12', '1816-01', '1808-13', '1808-3', 1808, null]) assert.equal(parseMonth(bad), null, String(bad));
  assert(!isMonthlyYear(1788) && isMonthlyYear(1789) && isMonthlyYear(1815) && !isMonthlyYear(1816));
  // Without a month, a year of the range shows December: the annual map.
  assert.equal(effectiveMonth(1808, null), '1808-12');
  assert.equal(effectiveMonth(1808, '1809-03'), '1808-12');
  assert.equal(effectiveMonth(1500, '1808-03'), null);
  const step = (year, month, delta, unit) => stepAtlasDate({year, month}, delta, {unit, min: 1100, max: 1850});
  assert.deepEqual(step(1808, '1808-03', 1), {year: 1808, month: '1808-04'});
  assert.deepEqual(step(1808, '1808-12', 1), {year: 1809, month: '1809-01'});
  assert.deepEqual(step(1808, '1808-03', 1, 'year'), {year: 1809, month: '1809-03'});
  assert.deepEqual(step(1789, '1789-01', -1), {year: 1788, month: null});
  assert.deepEqual(step(1788, null, 1), {year: 1789, month: '1789-01'});
  assert.deepEqual(step(1788, null, -1), {year: 1787, month: null});
  assert.deepEqual(step(1815, '1815-12', 1), {year: 1816, month: null});
  assert.deepEqual(stepAtlasDate({year: 1815, month: '1815-12'}, 1), {year: 1815, month: '1815-12'});
  assert.equal(formatMonth('1808-03'), 'marzo de 1808');
  assert.equal(formatMonth('1808-03', 'en'), 'March 1808');
  assert.equal(formatAtlasDate('1808-03-19'), '19 de marzo de 1808');
  assert.equal(formatAtlasDate('1808-03-19', 'en'), '19 March 1808');
});

test('7.0.0: «Cambios en este mes» lists the dated relays and transfers inside the month', () => {
  const july = transferChangesInMonth('1810-07');
  assert.deepEqual(july.map(group => group.on), ['1810-07-09']);
  assert.deepEqual(july[0].transfers.map(t => t.id), ['holanda-1810']);
  assert(july[0].source.url && july[0].event[0] && july[0].event[1]);
  // A treaty that moved many cells is one change.
  const vienna = transferChangesInMonth('1815-06');
  assert.equal(vienna.length, 1);
  assert(vienna[0].transfers.length > 10);
  // Known to the month: listed in its month, after the days.
  assert.deepEqual(transferChangesInMonth('1808-02').map(group => [group.on, group.precision]), [['1808-02', 'mes']]);
  // Known only to the year: never a change of a month.
  assert(!Array.from({length: 12}, (_, i) => transferChangesInMonth(`1801-${String(i + 1).padStart(2, '0')}`)).flat()
    .some(group => group.transfers.some(t => t.id === 'piombino-1801'))); // 7.0.3: Benevento is dated
  const march = changesInMonth(PERSONAS, '1808-03');
  assert(march.governments.some(c => c.persona.id === 'CARLOS4ESP' && c.tipo === 'fin' && c.valor === '1808-03-19'));
});

test('7.0.0: «Siguiente cambio» jumps to the next recorded day, never to an invented one', () => {
  const index = atlasChangeIndex(PERSONAS);
  assert(index.every((entry, i) => i === 0 || entry.day >= index[i - 1].day));
  assert(index.every(entry => entry.precision !== 'ano'));
  const afterJune = nextAtlasChange(index, civilRange('1810-06').last);
  assert.equal(afterJune.date, '1810-07-01');
  assert(afterJune.changes.some(c => c.persona?.id && c.tipo === 'fin'));
  const holland = nextAtlasChange(index, civilDay('1810-07-08'));
  assert.equal(holland.date, '1810-07-09');
  assert.equal(holland.changes[0].kind, 'traspaso', 'the transfer that changes the map comes first');
  // A change known to the month is named by its month.
  const finland = index.find(entry => entry.kind === 'traspaso' && entry.transfer.id === 'finlandia-1808');
  assert.equal(finland.precision, 'mes');
  const at = nextAtlasChange(index, finland.day - 1);
  assert(at.changes.includes(finland));
  assert.equal(at.date, at.changes[0].precision === 'mes' ? '1808-02' : '1808-02-29');
  assert.equal(nextAtlasChange(index, Number.MAX_SAFE_INTEGER), null);
});

test('7.0.0: the URL keeps `anio` and adds `fecha`; sessions keep the month only with its year', () => {
  let url = new URL('https://www.treeofeurope.eu/es/?atlas=1&escena=europa&anio=1810&fecha=1810-07');
  const browser = {location: {}, history: {state: {}, replaceState(state, unused, path) { url = new URL(path, url); this.state = state; }},
    setTimeout: fn => { fn(); return 1; }, clearTimeout() {}};
  for (const key of ['href', 'pathname', 'search', 'hash']) Object.defineProperty(browser.location, key, {get: () => url[key]});
  const sync = createEuropeYearUrlSync(browser, {delayMs: 0});
  sync.update({ready: true, scene: 'europa', year: 1808, month: '1808-03', playing: false});
  assert.equal(url.searchParams.get('anio'), '1808');
  assert.equal(url.searchParams.get('fecha'), '1808-03');
  sync.update({ready: true, scene: 'europa', year: 1500, month: '1808-03', playing: false});
  assert.equal(url.searchParams.get('anio'), '1500');
  assert(!url.searchParams.has('fecha'), 'a month of another year is not written');
  const session = value => sanitizeSession({version: 1, ...value});
  assert.equal(session({anioGlobal: 1808, fechaMes: '1808-03'}).fechaMes, '1808-03');
  assert.equal(session({anioGlobal: 1809, fechaMes: '1808-03'}).fechaMes, null);
  assert.equal(session({anioGlobal: 1808, fechaMes: '1808-3'}).fechaMes, null);
  assert.equal(session({anioGlobal: 1808}).fechaMes, null);
});

test('7.0.0: a month paints, inspects and hatches the map as on its last day', () => {
  const june = civilRange('1801-06').last;
  // Piombino: French from 1801, a transfer known only to its year (7.0.3: Benevento now has its day).
  assert.equal(napoleonicCellAt(data, 'Piombino', 1801).polityId, 'republica-francesa');
  assert.equal(napoleonicCellAt(data, 'Piombino', 1801, june).kind, 'continuity');
  const entry = napoleonicRegionalEntries(data, 1801, june).find(e => e.id === 'Piombino');
  assert.equal(entry.imprecise, true);
  assert.equal(napoleonicRegionalEntries(data, 1801).find(e => e.id === 'Piombino').imprecise, false);
  assert(monthOnMap(days, '1801-06').imprecise.has('Piombino'));
  // A ruler's cells follow the day: Louis Bonaparte's Holland until 9 July 1810, Venice for Italy only from 31 December 1806.
  const holland = {territorio: 'Reino de Holanda'}, italy = {territorio: 'Reino de Italia'};
  assert(mapLocationsForGovernment(data, holland, 1810, null, [], civilRange('1810-06').last).includes('Amsterdam'));
  assert(!mapLocationsForGovernment(data, holland, 1810, null, [], civilRange('1810-07').last).includes('Amsterdam'));
  // 7.0.2: Venice joins the Kingdom of Italy on 1 May 1806.
  assert(!mapLocationsForGovernment(data, italy, 1806, null, [], civilRange('1806-04').last).includes('Venice'));
  assert(mapLocationsForGovernment(data, italy, 1806, null, [], june).includes('Venice'));
  assert(mapLocationsForGovernment(data, italy, 1806).includes('Venice'));
  // The hatching is light and on the other diagonal, unlike a dispute.
  const hatched = authorityPatternSpec(['#8E293C'], null, null, true).shapes.filter(s => s.name === 'path');
  assert.deepEqual(hatched.map(s => [s.d, s.stroke]), [['M0 .9 L.9 0', '#fff']]);
  assert(!authorityPatternSpec(['#8E293C'], null).shapes.some(s => s.name === 'path'));
});
