import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {civilDay, civilRange} from '../src/domain/time/dayModel.js';
import {napoleonicCellAt, napoleonicCellsForTerritory, napoleonicCellHistory} from '../src/cartography/napoleonic/napoleonicMap.js';
import {mapLocationsForGovernment} from '../src/cartography/locationMapPilot.js';
import {buildPoliticalMapIndex} from '../src/cartography/politicalMapIndex.js';
import {atlasChangeIndex, monthsWithChanges, playerStep} from '../src/cartography/atlasChanges.js';
import {monthOnMap} from '../src/cartography/commonMapDays.js';

const read = name => JSON.parse(fs.readFileSync(new URL(`../data/cartography/${name}.json`, import.meta.url)));
const data = read('corridor-locations');
data.burgundy = read('burgundian-locations');
const days = JSON.parse(fs.readFileSync(new URL('../src/generated/commonMapDays.json', import.meta.url)));
const person = id => PERSONAS.find(p => p.id === id);
const rulersOf = (index, id) => (index.get(id) || []).filter(e => e.person && e.paint !== false).map(e => e.person.id);

test('7.0.1: Frederick VI rules Schleswig and Holstein; Iceland and the Faroes stay Danish after Kiel', () => {
  const frederick = person('FRED6DEN');
  for (const territorio of ['Schleswig', 'Holstein']) {
    const government = frederick.gobiernos.find(g => g.territorio === territorio);
    assert.deepEqual([government.desdeFecha, government.hastaFecha], ['1808-03-13', '1839-12-03']);
  }
  const index1810 = buildPoliticalMapIndex(PERSONAS, 1810, data);
  for (const id of ['Kiel', 'Flensburg', 'Aalborg']) assert(rulersOf(index1810, id).includes('FRED6DEN'), id);
  // Before Kiel Iceland is governed as Norway; after it, as Denmark, never by the King of Norway.
  assert(mapLocationsForGovernment(data, {territorio: 'Noruega'}, 1810).includes('Akureyri'));
  const norway1815 = mapLocationsForGovernment(data, {territorio: 'Noruega'}, 1815);
  assert(!norway1815.includes('Akureyri') && !norway1815.includes('Torshavn') && norway1815.includes('Bergen'));
  assert(mapLocationsForGovernment(data, {territorio: 'Dinamarca'}, 1815).includes('Akureyri'));
  const index1815 = buildPoliticalMapIndex(PERSONAS, 1815, data);
  assert(rulersOf(index1815, 'Akureyri').includes('FRED6DEN'));
  assert(!rulersOf(index1815, 'Akureyri').includes('CARLOS13SUE'));
});

test('7.0.1: Sweden and Norway share one colour and name from 4 November 1814', () => {
  const at = (id, month) => monthOnMap(days, month).paint.get(id);
  assert.notEqual(at('Bergen', '1814-10').colors, at('Stockholm', '1814-10').colors);
  const bergen = at('Bergen', '1814-11'), stockholm = at('Stockholm', '1814-11');
  assert.equal(bergen.colors, stockholm.colors);
  assert.equal(bergen.label, 'Reinos unidos de Suecia y Noruega');
  assert.equal(stockholm.label, bergen.label);
  // Each kingdom keeps its own territory for its king.
  const day = civilDay('1814-11-30');
  assert(napoleonicCellsForTerritory(data, 'Noruega', 1814, day).includes('Bergen'));
  assert(!napoleonicCellsForTerritory(data, 'Noruega', 1814, day).includes('Stockholm'));
  assert.equal(napoleonicCellAt(data, 'Bergen', 1814, day).transfer.id, 'union-noruega-1814');
});

test('7.0.1: the United Kingdom from 1801, the French Republic and Finland have their rulers on the map', () => {
  const index1805 = buildPoliticalMapIndex(PERSONAS, 1805, data);
  for (const id of ['Aberdeen', 'Gibraltar']) assert(rulersOf(index1805, id).includes('GEORGE3GB'), id);
  assert.equal(napoleonicCellAt(data, 'Aberdeen', 1801).polityId, 'reino-unido');
  // Hanover is not part of the union.
  assert.notEqual(napoleonicCellAt(data, 'Hanover', 1801)?.polityId, 'reino-unido');
  const index1803 = buildPoliticalMapIndex(PERSONAS, 1803, data);
  for (const id of ['Paris', 'Langres']) assert(rulersOf(index1803, id).includes('NAPOLEON1'), id);
  const index1812 = buildPoliticalMapIndex(PERSONAS, 1812, data);
  assert(rulersOf(index1812, 'Abo').includes('ALEXANDER1RUS'));
});

test('7.0.1: the player moves month by month or from change to change and stops after December 1815', () => {
  const index = atlasChangeIndex(PERSONAS);
  assert.deepEqual(playerStep({year: 1808, month: '1808-03'}, 'meses', index), {year: 1808, month: '1808-04'});
  assert.deepEqual(playerStep({year: 1788, month: null}, 'meses', index, {min: 1100}), {year: 1789, month: '1789-01'});
  assert.equal(playerStep({year: 1815, month: '1815-12'}, 'meses', index), null);
  const jump = playerStep({year: 1810, month: '1810-06'}, 'cambios', index);
  assert.deepEqual(jump, {year: 1810, month: '1810-07'});
  assert.equal(playerStep({year: 1815, month: '1815-12'}, 'cambios', index), null);
  const months = monthsWithChanges(index);
  assert(months.has('1810-07') && months.has('1814-11'));
  assert(![...months].some(month => month < '1789-01' || month > '1815-12'));
});

test('7.0.1: the inspector lists every change of a region with its day, event and source', () => {
  const history = napoleonicCellHistory(data, 'Amsterdam');
  assert(history.length >= 2);
  const annexation = history.find(item => item.transferId === 'holanda-1810');
  assert.equal(annexation.on, '1810-07-09');
  assert.equal(annexation.precision, 'dia');
  assert.equal(annexation.event, 'anexion');
  assert(annexation.sources[0].url && annexation.note && annexation.noteEn && annexation.labelEn);
  // 7.0.2: Venice has its day; 7.0.3: so has Benevento; 7.0.4: so has Piombino, and (7.0.7) Bavaria's handover of Regensburg is known only to its year.
  const venice = napoleonicCellHistory(data, 'Venice').find(item => item.transferId === 'venecia-1806');
  assert.equal(venice.precision, 'dia');
  const regensburg = napoleonicCellHistory(data, 'Regensburg').find(item => item.transferId === 'baviera-1810');
  assert.equal(regensburg.precision, 'ano');
  assert(regensburg.reason);
  assert(history.every((item, i) => i === 0 || civilDay(item.start) >= civilDay(history[i - 1].start)));
  assert.equal(civilRange('1810-07').first <= civilDay(annexation.start), true);
});

test('7.0.1: docs/v7/mapas-1801-1815.md is generated from the current data', async () => {
  const {napoleonicDocument} = await import('../src/cartography/napoleonic/napoleonicDocument.js');
  const file = fs.readFileSync(new URL('../docs/v7/mapas-1801-1815.md', import.meta.url), 'utf8');
  assert.equal(file, napoleonicDocument(data), 'run npm run docs:napoleonic');
  assert.match(file, /union-noruega-1814/);
});
