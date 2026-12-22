// Lecce, Gallipoli and Carrickbeg follow their surroundings instead of a distant review.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {europeMosaicAt, europeMosaicOnDay} from '../src/cartography/europePanorama.js';
import {mapAuthoritiesForPerson} from '../src/cartography/mapAuthorities.js';
import {civilDay} from '../src/domain/time/dayModel.js';

const read = name => JSON.parse(fs.readFileSync(`data/cartography/${name}`, 'utf8'));
const data = read('corridor-locations.json');
const labels = (mosaic, id) => mosaic.byLocation.get(id).map(layer => layer.politicalLabel);

test('Salento shares the history of Naples in 1799, by year and by day', () => {
  for (const year of [1798, 1799, 1800]) {
    const mosaic = europeMosaicAt(data, year, PERSONAS);
    for (const id of ['Lecce', 'Gallipoliita']) assert.deepEqual(labels(mosaic, id), labels(mosaic, 'Taranto'), `${id} ${year}`);
  }
  for (const day of ['1799-01-01', '1799-03-01', '1799-08-01']) {
    const mosaic = europeMosaicOnDay(data, civilDay(day), PERSONAS);
    for (const id of ['Lecce', 'Gallipoliita']) assert.deepEqual(labels(mosaic, id), labels(mosaic, 'Taranto'), `${id} ${day}`);
  }
});

test('Ferdinand IV keeps Salento in his own map of 1799', () => {
  const king = PERSONAS.find(person => person.id === 'FERN4NAP');
  for (const year of [1798, 1799, 1800]) {
    const cells = new Set(mapAuthoritiesForPerson(king, year, data, {includeDependencies: false}).filter(entry => entry.paint).flatMap(entry => entry.ids));
    for (const id of ['Lecce', 'Gallipoliita', 'Taranto']) assert.ok(cells.has(id), `${id} ${year}`);
  }
});

test('Carrickbeg stays in the lordship of Ireland in 1539–1540', () => {
  for (const year of [1538, 1539, 1540, 1541]) assert.deepEqual(labels(europeMosaicAt(data, year, PERSONAS), 'Carrickbeg'), ['Señorío de Irlanda']);
});

test('the Middle East review holds no cell of Italy or Ireland', () => {
  const x = new Map(read('location-inventory.json').cells.filter(cell => cell.centroid).map(cell => [cell.id, cell.centroid[0]]));
  const neighbours = new Set(['Bizerte', 'Sejnane', 'Bergheim', 'Kattegatt']);
  const west = read('middle-east-review.json').scope.ids.filter(id => x.get(id) < 655 && !neighbours.has(id));
  assert.deepEqual(west, []);
});
