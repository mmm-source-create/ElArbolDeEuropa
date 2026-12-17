import fs from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {TERRITORIOS} from '../src/data/territorios.js';
import {europeMosaicAt} from '../src/cartography/europePanorama.js';
// 9.x: Bohemian kings and Polish dukes placed in their territories (src/lotes/986-).
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const holds = (id, terr, year) => byId.get(id).gobiernos.some(g => g.territorio === terr && g.desde <= year && (g.hasta ?? 9999) >= year);

test('986: the Polish duchies exist as territories with a region', () => {
  const names = new Set(Object.keys(TERRITORIOS));
  for (const t of ['Ducado de Cracovia', 'Ducado de Sandomierz', 'Ducado de Gran Polonia', 'Ducados de Sieradz y Łęczyca', 'Ducado de Cuyavia']) assert(names.has(t), t);
  assert(!names.has('Ducado de Pomerelia'), 'Pomerelia keeps its single entity');
});

test('986: Wenceslaus I, II and John of Bohemia gain their lands and titles', () => {
  assert(holds('WEN1', 'Alta Lusacia', 1240));
  for (const t of ['Ducado de Cracovia', 'Ducado de Sandomierz']) assert(holds('WEN2', t, 1295), t);
  for (const t of ['Ducado de Gran Polonia', 'Pomerelia', 'Ducado de Cuyavia', 'Ducados de Sieradz y Łęczyca']) assert(holds('WEN2', t, 1302), t);
  assert(holds('JUAN1B', 'Polonia', 1320));
  assert(byId.get('JUAN1B').reinos.includes('Polonia'));
});

test('986: the Piast dukes rule their duchies', () => {
  for (const [id, t, y] of [['LADI1', 'Ducado de Cracovia', 1310], ['PREM2', 'Ducado de Gran Polonia', 1285], ['BOLESLAO5CRAC', 'Ducado de Cracovia', 1260],
    ['ODONIC', 'Ducado de Gran Polonia', 1235], ['CASIM1KUY', 'Ducado de Cuyavia', 1250], ['KONRAD1MAZ', 'Ducados de Sieradz y Łęczyca', 1230]]) assert(holds(id, t, y), `${id} ${t}`);
});

test('986: Bohemia and Poland share a colour under Wenceslaus II, Lithuania does not', () => {
  const data = JSON.parse(fs.readFileSync(new URL('../data/cartography/corridor-locations.json', import.meta.url)));
  data.burgundy = JSON.parse(fs.readFileSync(new URL('../data/cartography/burgundian-locations.json', import.meta.url)));
  const m = europeMosaicAt(data, 1302, PERSONAS);
  const colour = id => (m.byLocation.get(id) || [])[0]?.mosaicColor;
  assert.ok(colour('Krakow') && colour('Prague'));
  assert.equal(colour('Krakow'), colour('Prague'));
  assert.equal(colour('Brno'), colour('Prague'));
  assert.notEqual(colour('Vilnius'), colour('Prague'));
});

test('986: every new government claim is documented', () => {
  const L = LOTES.find(l => l.nombre === '986-coronas-bohemia-polonia');
  assert(Object.keys(L.revisiones).length >= 39);
  for (const key of Object.keys(L.revisiones)) {
    const claim = personClaims(byId.get(key.split(':')[1])).find(c => c.id === key);
    assert(claim, key);
    assert.equal(claim.certainty, 'documented', key);
  }
});
