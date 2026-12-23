// V13: what Louis XIV, Peter I and Catherine II occupied, protected or counted as allies, apart from what they ruled.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {mapAuthoritiesForPerson, mapAuthoritiesAcrossLife} from '../src/cartography/mapAuthorities.js';
import {SPHERES, SPHERE_CLASSES} from '../src/cartography/sphereRelations.js';
import {reviewedMapLayers} from '../src/cartography/locationMapPilot.js';
import {territorialIdentity} from '../src/cartography/territorialIdentity.js';
import {NOTES_6100} from '../src/features/english/vocabulary6100.js';
import {civilDay} from '../src/domain/time/dayModel.js';

const data = JSON.parse(fs.readFileSync('data/cartography/corridor-locations.json', 'utf8'));
const person = id => PERSONAS.find(p => p.id === id);
const at = (id, year, day = null, includeDependencies = true) => mapAuthoritiesForPerson(person(id), year, data, {includeDependencies, day: day && civilDay(day)});
const classOf = (id, cell, year, day) => at(id, year, day).find(e => e.satellite && e.ids.includes(cell))?.satellite ?? null;

test('every relation has a class, dates, both languages and sources, and exists on the map', () => {
  const labels = new Set(reviewedMapLayers(data).map(layer => territorialIdentity(layer.name)));
  for (const [id, sphere] of Object.entries(SPHERES)) {
    assert.ok(person(id), id);
    for (const relation of sphere.relations) {
      assert.ok(SPHERE_CLASSES[relation.cls] && sphere[relation.cls], relation.label);
      assert.match(relation.from, /^\d{4}(-\d\d-\d\d)?$/);
      assert.ok(relation.from <= relation.through && relation.labelEn && relation.note && relation.noteEn, relation.label);
      assert.ok(relation.sources.length && relation.sources.every(s => /^https:\/\/www\.(treccani\.it|deutsche-biographie\.de)\//.test(s.url)), relation.label);
      assert.equal(NOTES_6100[relation.note], relation.noteEn);
      for (const label of relation.labels || []) assert.ok(labels.has(label), label);
      const year = Number(relation.from.slice(0, 4)) + (relation.from.slice(0, 4) === relation.through.slice(0, 4) ? 0 : 1);
      assert.ok(at(id, year).some(e => e.relationship?.note === relation.note && e.ids.length), `${relation.label} ${year}`);
    }
  }
});

test('Louis XIV: occupied lands and allies are told apart', () => {
  assert.equal(classOf('LUIS14FRA', 'Nancy', 1690), 'ocupacion');
  assert.equal(classOf('LUIS14FRA', 'Utrecht', 1672), 'ocupacion');
  assert.equal(classOf('LUIS14FRA', 'Nancy', 1700), null);
  assert.equal(classOf('LUIS14FRA', 'Chambery', 1692), 'ocupacion');
  assert.equal(classOf('LUIS14FRA', 'Chambery', 1700), 'aliado');
  assert.equal(classOf('LUIS14FRA', 'Madrid', 1705), 'aliado');
  assert.equal(classOf('LUIS14FRA', 'Munich', 1703), 'aliado');
  assert.equal(classOf('LUIS14FRA', 'Munich', 1705), null);
  // An occupation is not sovereignty, with or without the dependencies.
  for (const dependencies of [true, false]) assert.ok(!at('LUIS14FRA', 1690, null, dependencies).some(e => e.kind === 'sovereign' && e.ids.includes('Nancy')));
});

test('Peter I and Catherine II: tutelage, occupation and alliance', () => {
  assert.equal(classOf('PETER1RUS', 'Warsaw', 1710), 'aliado');
  assert.equal(classOf('PETER1RUS', 'Warsaw', 1718), 'tutela');
  assert.equal(classOf('PETER1RUS', 'Kuopio', 1716), 'ocupacion');
  assert.equal(classOf('PETER1RUS', 'Stockholm', 1716), null);
  assert.equal(classOf('CATHERINE2RUS', 'Warsaw', 1770), 'tutela');
  assert.equal(classOf('CATHERINE2RUS', 'Warsaw', 1790), null);
  assert.equal(classOf('CATHERINE2RUS', 'Warsaw', 1793), 'tutela');
});

test('a chosen day only shows the links that certainly held that day', () => {
  assert.equal(classOf('CATHERINE2RUS', 'Jelgava', 1763, '1763-01-23'), null);
  assert.equal(classOf('CATHERINE2RUS', 'Jelgava', 1763, '1763-01-24'), 'tutela');
});

test('they never cover the lands the ruler governed nor become governments', async () => {
  for (const [id, years] of Object.entries({LUIS14FRA: [1672, 1691, 1702], PETER1RUS: [1700, 1716], CATHERINE2RUS: [1770, 1782, 1794]})) for (const year of years) {
    const entries = at(id, year), own = new Set(entries.filter(e => !e.satellite && e.paint).flatMap(e => e.ids));
    const sphere = entries.filter(e => e.satellite);
    assert.ok(sphere.every(e => e.government === null && e.kind === SPHERE_CLASSES[e.satellite].kind && e.color === SPHERES[id][e.satellite]));
    assert.ok(sphere.flatMap(e => e.ids).every(cell => !own.has(cell)));
    assert.ok(at(id, year, null, false).every(e => !e.satellite || e.kind === 'disputed'));
  }
  const life = await mapAuthoritiesAcrossLife(person('CATHERINE2RUS'), data, {includeDependencies: true});
  assert.ok(life.some(e => e.satellite && e.ids.includes('Warsaw')));
  assert.ok(!life.some(e => e.satellite && e.ids.includes('Jelgava')));
});
