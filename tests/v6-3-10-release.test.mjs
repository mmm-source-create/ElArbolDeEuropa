import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {europeMosaicAt} from '../src/cartography/europePanorama.js';
import {ENGLISH_CROWN_COLOR} from '../src/cartography/mapColors.js';
import {mapAuthoritiesForPerson} from '../src/cartography/mapAuthorities.js';
import {subjectRulers, TRIBUTARY_RELATIONS} from '../src/cartography/tributaryRelations.js';

const read = name => JSON.parse(fs.readFileSync(`data/cartography/${name}.json`, 'utf8'));
const data = read('corridor-locations');
data.burgundy = read('burgundian-locations');
const mosaics = new Map();
const layer = (year, id) => {
  if (!mosaics.has(year)) mosaics.set(year, europeMosaicAt(data, year, PERSONAS));
  return mosaics.get(year).byLocation.get(id)[0];
};
const person = id => PERSONAS.find(p => p.id === id);

test('Pedro Mauclerc tiene Bretaña de Enrique III entre 1229 y 1234', () => {
  for (const year of [1229, 1234]) {
    assert.equal(layer(year, 'Rennes').tributaryRelation?.id, 'brittany-mauclerc');
    assert.equal(layer(year, 'Rennes').mosaicColor, ENGLISH_CROWN_COLOR);
  }
  assert.equal(layer(1228, 'Rennes').tributaryRelation, null);
  assert.equal(layer(1235, 'Rennes').tributaryRelation, null);
  const henry = mapAuthoritiesForPerson(person('ENRIQ3ING'), 1230, data, {includeDependencies: true});
  assert.equal(henry.find(e => e.territory === 'Bretaña')?.kind, 'fief');
});

test('en la guerra de sucesión los dos bandos se distinguen: Montfort con Eduardo III, Blois con Francia', () => {
  for (const id of ['Vannes', 'Hennebont', 'St_Pol_de_Leon']) {
    assert.equal(layer(1350, id).tributaryRelation?.id, 'brittany-montfort', id);
    assert.equal(layer(1350, id).mosaicColor, ENGLISH_CROWN_COLOR, id);
  }
  for (const id of ['Rennes', 'Nantes', 'Quimper']) {
    assert.equal(layer(1350, id).tributaryRelation, null, id);
    assert.equal(layer(1350, id).crownRelation?.type, 'feudo', id);
    assert.notEqual(layer(1350, id).mosaicColor, ENGLISH_CROWN_COLOR, id);
  }
  assert.equal(layer(1341, 'Vannes').tributaryRelation, null);
  assert.equal(layer(1365, 'Vannes').tributaryRelation, null);
  // El vasallo del bando inglés es Montfort, no Carlos de Blois.
  const montfort = TRIBUTARY_RELATIONS.find(r => r.id === 'brittany-montfort');
  const rulers = subjectRulers({...montfort, from: 1342, through: 1364}, 1350, PERSONAS).map(p => p.id);
  assert.deepEqual(rulers, ['JOHN4BRET']);
});

test('Brest es plaza inglesa de 1342 a 1397', () => {
  for (const year of [1342, 1380, 1397]) {
    assert.ok(layer(year, 'Brest').englishCrown, `${year}`);
    assert.equal(layer(year, 'Brest').mosaicColor, ENGLISH_CROWN_COLOR);
  }
  assert.ok(!layer(1341, 'Brest').englishCrown);
  assert.ok(!layer(1398, 'Brest').englishCrown);
  assert.equal(layer(1398, 'Brest').crownRelation?.type, 'feudo');
});
