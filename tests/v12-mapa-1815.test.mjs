// V12: one ruler, one colour on the common map; the borders of 1815; the Kazakh khanate.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {europeMosaicAt} from '../src/cartography/europePanorama.js';
import {napoleonicMosaicOnDay, napoleonicCellAt, napoleonicCellsForTerritory} from '../src/cartography/napoleonic/napoleonicMap.js';
import {mapLocationsForGovernment} from '../src/cartography/locationMapPilot.js';
import {idsDeGobiernoEnAño} from '../src/cartography/kingdomMaps.js';
import {civilDay} from '../src/domain/time/dayModel.js';
import {SWISS_CONFEDERATION_COLOR} from '../src/cartography/swissConfederation622.js';

const data = JSON.parse(fs.readFileSync('data/cartography/corridor-locations.json', 'utf8'));
const colors = (year, id) => [...new Set(europeMosaicAt(data, year, PERSONAS).byLocation.get(id).map(layer => layer.mosaicColor))];
const onDay = (day, id) => napoleonicMosaicOnDay(data, civilDay(day)).byLocation.get(id)[0];
const polityAt = (id, day) => napoleonicCellAt(data, id, Number(day.slice(0, 4)), civilDay(day)).polityId;
const cellsOf = (personId, territory, year) => {
  const government = PERSONAS.find(p => p.id === personId).gobiernos.find(g => g.territorio === territory && g.desde <= year && year <= g.hasta);
  return mapLocationsForGovernment(data, government, year, personId, idsDeGobiernoEnAño(government, year, personId));
};

test('Saxony takes the colour of the Commonwealth under Augustus II and III', () => {
  for (const year of [1720, 1750]) assert.deepEqual(colors(year, 'Dresden'), colors(year, 'Warsaw'));
  assert.notDeepEqual(colors(1780, 'Dresden'), colors(1780, 'Warsaw'));
});

test('the lands Napoleon ruled himself are French blue', () => {
  for (const id of ['Milano', 'Venice', 'Ljubljana', 'Barcelona']) assert.deepEqual(colors(1812, id), colors(1812, 'Paris'), id);
  assert.equal(onDay('1808-12-31', 'Dusseldorf').mosaicColor, onDay('1808-12-31', 'Paris').mosaicColor);
  assert.equal(onDay('1808-12-31', 'Munster').mosaicColor, onDay('1808-12-31', 'Paris').mosaicColor);
  assert.notEqual(onDay('1809-12-31', 'Dusseldorf').mosaicColor, onDay('1809-12-31', 'Paris').mosaicColor);
});

test('Finland and Poland take the colour of Russia, Warsaw that of Saxony', () => {
  for (const id of ['Abo', 'Warsaw']) assert.deepEqual(colors(1815, id), colors(1815, 'Moscow'), id);
  assert.deepEqual(colors(1810, 'Warsaw'), colors(1810, 'Dresden'));
  assert.ok(cellsOf('ALEXANDER1RUS', 'Polonia', 1815).includes('Warsaw'));
});

test('the Swiss Confederation loses the French pattern on 29 December 1813', () => {
  assert.ok(onDay('1813-12-28', 'Zurich').markColor);
  assert.equal(onDay('1813-12-29', 'Zurich').markColor, null);
  for (const year of [1805, 1815]) assert.deepEqual(colors(year, 'Zurich'), [SWISS_CONFEDERATION_COLOR]);
});

test('the borders of 1815', () => {
  const expected = {Rietberg: 'prusia', Wernigerode: 'prusia', Langensalza: 'prusia', Bentheim: 'reino-hannover', Budingen: 'austria',
    Offenbach: 'austria', Wismar: 'mecklenburgo-schwerin', Malta: 'reino-unido', Corfu: 'estados-jonicos', Alytus: 'reino-polonia',
    Kaunas: 'rusia', Kutaisi: 'rusia', Geneve: 'suiza-restaurada'};
  for (const [id, polity] of Object.entries(expected)) assert.equal(polityAt(id, '1815-12-31'), polity, id);
  assert.equal(polityAt('Kutaisi', '1810-12-31'), 'rusia');
  assert.match(europeMosaicAt(data, 1700, PERSONAS).byLocation.get('Batumi')[0].name, /Imperio otomano/);
});

test('Bavarian Tyrol follows Maximilian Joseph', () => {
  assert.ok(napoleonicCellsForTerritory(data, 'Tirol', 1807, null, 'MAX4JOSEBAV').includes('Innsbruck'));
  assert.ok(!napoleonicCellsForTerritory(data, 'Tirol', 1807, null, 'MAX4JOSEBAV').includes('Salzburg'));
  assert.ok(napoleonicCellsForTerritory(data, 'Tirol', 1815, null, 'FRAN2HRE').includes('Innsbruck'));
});

test('the Kazakh khans have territories, each zhuz its own', () => {
  assert.ok(cellsOf('KZKASYM', 'Kanato kazajo', 1515).includes('Turkestan'));
  const junior = cellsOf('KZABULKHAIR', 'Kanato kazajo', 1730), middle = cellsOf('KZSAMEKE', 'Kanato kazajo', 1730), senior = cellsOf('KZZHOLBARYS', 'Kanato kazajo', 1730);
  assert.ok(junior.includes('Irgiz') && middle.includes('Turkestan') && senior.includes('Chach'));
  assert.equal(new Set([...junior, ...middle, ...senior]).size, junior.length + middle.length + senior.length);
  assert.deepEqual(cellsOf('KZBOKEI', 'Kanato kazajo', 1813).sort(), ['Bokey', 'Botkul', 'Ryn', 'Saryadyn', 'Zhanybek']);
  assert.match(europeMosaicAt(data, 1700, PERSONAS).byLocation.get('Hissar')[0].name, /Bujará/);
});
