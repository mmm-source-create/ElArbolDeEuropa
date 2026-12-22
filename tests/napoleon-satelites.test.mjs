// Napoleon's personal map shows the states that depended on him, apart from the lands he ruled.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {mapAuthoritiesForPerson, mapAuthoritiesAcrossLife} from '../src/cartography/mapAuthorities.js';
import {NAPOLEONIC_SATELLITES, SATELLITE_CLASSES} from '../src/cartography/napoleonic/satellites1815.js';
import {NAPOLEONIC_POLITIES} from '../src/cartography/napoleonic/polities1815.js';
import {napoleonicBase} from '../src/cartography/napoleonic/napoleonicMap.js';
import {civilDay} from '../src/domain/time/dayModel.js';

const data = JSON.parse(fs.readFileSync('data/cartography/corridor-locations.json', 'utf8'));
const person = id => PERSONAS.find(p => p.id === id);
const satellites = (year, day = null) => mapAuthoritiesForPerson(person('NAPOLEON1'), year, data, {includeDependencies: true, day: day && civilDay(day)}).filter(e => e.satellite);
const classOf = (id, year, day) => satellites(year, day).find(e => e.ids.includes(id))?.satellite ?? null;

test('family kingdoms, protected states and administered lands in 1808 and 1812', () => {
  assert.deepEqual(['Amsterdam', 'Kassel', 'Naples', 'Lucca', 'Madrid'].map(id => classOf(id, 1808)), Array(5).fill('familia'));
  assert.deepEqual(['Bern', 'Warsaw', 'Munich', 'Dresden', 'Stuttgart', 'Schwerin'].map(id => classOf(id, 1812)), Array(6).fill('proteccion'));
  assert.equal(classOf('Barcelona', 1812), 'imperial');
  assert.equal(classOf('Berlin', 1812), null);
  assert.equal(classOf('Vienna', 1812), null);
});

test('each link lasts only between its days', () => {
  assert.equal(classOf('Amsterdam', 1810), null, 'annexed: Holland is French');
  assert.equal(classOf('Munich', 1813, '1813-10-07'), 'proteccion');
  assert.equal(classOf('Munich', 1813, '1813-10-08'), null);
  assert.equal(classOf('Bern', 1813, '1813-12-28'), 'proteccion');
  assert.equal(classOf('Bern', 1813), null);
  assert.equal(classOf('Naples', 1814, '1814-01-10'), 'familia');
  assert.equal(classOf('Naples', 1814, '1814-01-11'), null);
  assert.equal(classOf('Madrid', 1808, '1808-06-05'), null);
  assert.deepEqual([satellites(1800).length, satellites(1814).length, satellites(1815).length], [0, 0, 0]);
});

test('a dependent state never becomes a government of his, nor covers the lands he ruled', async () => {
  for (const year of [1802, 1806, 1808, 1812]) {
    const entries = mapAuthoritiesForPerson(person('NAPOLEON1'), year, data, {includeDependencies: true});
    const own = new Set(entries.filter(e => !e.satellite).flatMap(e => e.ids));
    const dependent = entries.filter(e => e.satellite);
    assert.ok(dependent.every(e => e.government === null && ['dependency', 'disputed'].includes(e.kind) && e.color === SATELLITE_CLASSES[e.satellite].color));
    assert.ok(dependent.flatMap(e => e.ids).every(id => !own.has(id)));
    assert.equal(mapAuthoritiesForPerson(person('NAPOLEON1'), year, data).some(e => e.satellite), false);
  }
  const life = await mapAuthoritiesAcrossLife(person('NAPOLEON1'), data, {includeDependencies: true});
  assert.ok(life.some(e => e.satellite && e.ids.includes('Naples')));
  assert.ok(!life.some(e => e.satellite && e.ids.includes('Amsterdam')));
  assert.ok(!mapAuthoritiesForPerson(person('JERONIMOBONAPARTE'), 1810, data, {includeDependencies: true}).some(e => e.satellite));
});

test('every state exists on the map, with sources and English text', () => {
  const labels = new Set([...napoleonicBase(data).cells.values()].map(cell => cell.label));
  for (const satellite of NAPOLEONIC_SATELLITES) {
    assert.ok(satellite.from < satellite.through && satellite.note && satellite.noteEn);
    for (const id of satellite.polities || []) assert.ok(NAPOLEONIC_POLITIES[id], id);
    for (const label of satellite.labels || []) assert.ok(labels.has(label), label);
    if (!satellite.disputed) assert.ok(satellite.sources.length, satellite.note);
  }
});
