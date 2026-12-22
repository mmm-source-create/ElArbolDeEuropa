import fs from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {europeMosaicAt} from '../src/cartography/europePanorama.js';
// 11.x: the last gaps of Bohemia and Poland on the common map (src/lotes/998-, Silesian layers in germanyCompletionRoutes).
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const data = JSON.parse(fs.readFileSync(new URL('../data/cartography/corridor-locations.json', import.meta.url)));
data.burgundy = JSON.parse(fs.readFileSync(new URL('../data/cartography/burgundian-locations.json', import.meta.url)));
const rulers = (year, cell) => {
  const m = europeMosaicAt(data, year, PERSONAS), row = (m.byLocation.get(cell) || [])[0];
  return new Set((row?.candidates || []).filter(c => c.ids.has(cell)).map(c => c.personId));
};

test('998: Greater Poland, Pomerelia and Moravia have a ruler in every year', () => {
  assert(rulers(1311, 'Poznan').has('ENRIQUE4ZAGAN'));
  assert(rulers(1268, 'Swiecie').has('MESTWIN2POM'));
  assert(rulers(1309, 'Brno').has('ENRIQCAR'));
  assert(rulers(1303, 'Czestochowa').has('WEN2'));
});

test('998: the Silesian Piast layers show their duke while one duke holds them', () => {
  const breslau = 'Trzebnica';
  assert(rulers(1220, breslau).has('ENRIQUE1BARBUDO'));
  assert(rulers(1270, breslau).has('ENRIQUE4PROBUS'));
  assert.equal(rulers(1320, breslau).size, 0, 'partitions after 1296 stay unassigned');
});

test('998: every new government claim is documented', () => {
  const L = LOTES.find(l => l.nombre === '998-bohemia-polonia-huecos');
  assert.equal(Object.keys(L.revisiones).length, 7);
  for (const key of Object.keys(L.revisiones)) assert.equal(personClaims(byId.get(key.split(':')[1])).find(c => c.id === key)?.certainty, 'documented', key);
});
