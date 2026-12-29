import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {DH_GENERATIONS, DH_LINE, DH_TREE, dhTreeUrl} from '../src/features/public/dhAwards.js';
import {ancestorPlaces} from '../scripts/lib/dhAwards.mjs';
import {atlasIdsFromLocation, familyIndex} from '../src/features/atlas/progressiveAtlas.js';
import {TREE_ZOOM, zoomFromSearch} from '../src/features/atlas/useTreeZoom.js';

const byId = Object.fromEntries(PERSONAS.map(person => [person.id, person]));
const parents = id => [byId[id].padre, byId[id].madre].filter(Boolean);
const siblings = (a, b) => a !== b && parents(a).some(id => parents(b).includes(id));
const TIES = {
  cousin: (king, wife) => parents(king).some(a => parents(wife).some(b => siblings(a, b))),
  niece: (king, wife) => parents(wife).some(id => siblings(id, king)),
  removed: (king, wife) => parents(byId[king].madre).some(a => parents(wife).some(b => siblings(a, b))),
};

test('the line of kings and their marriages match the parents recorded in the Atlas', () => {
  DH_LINE.forEach(({id, wife, tie}, i) => {
    const son = DH_LINE[i + 1];
    if (!son) return assert.ok(!wife && !PERSONAS.some(person => person.padre === id), id);
    assert.deepEqual([byId[son.id].padre, byId[son.id].madre], [id, wife]);
    assert.ok(TIES[tie](id, wife), `${id} · ${tie}`);
  });
});

test('every place of the pedigree of Charles II is known, and some people fill several', () => {
  const places = ancestorPlaces('CARLOS2ESP', DH_GENERATIONS);
  assert.equal(places.length, 2 ** DH_GENERATIONS);
  assert.ok(new Set(places).size < places.length);
});

test('the button opens the Atlas with the whole tree, at a size that shows several generations', () => {
  for (const locale of ['es', 'en']) {
    const url = new URL(dhTreeUrl(locale), 'https://www.treeofeurope.eu');
    assert.deepEqual(atlasIdsFromLocation(url.pathname, url.search, familyIndex(PERSONAS)), [...DH_TREE]);
    assert.ok(DH_TREE.includes(url.searchParams.get('persona')));
    assert.equal(zoomFromSearch(url.search), .55);
  }
  assert.equal(zoomFromSearch('?zoom=5000'), null);
  assert.equal(zoomFromSearch('?zoom=20'), TREE_ZOOM.min);
  assert.equal(zoomFromSearch(''), null);
});
