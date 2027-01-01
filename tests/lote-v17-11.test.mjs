import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {HISTORIA_DINASTIAS} from '../src/content/dinastias/index.js';
import {PHANARIOT_HOUSES} from '../src/content/dinastias/housesPhanariot.js';
import {Q, PEOPLE} from '../scripts/research/v17-11/spec.mjs';
import {missingPassages} from '../scripts/research/casas/lib.mjs';

// V17 · lote v17-11: the Ypsilantis and the Phanariot families that link them to the rest of the tree.
const LOTE = LOTES.find(lote => lote.nombre === 'v17-11-ypsilantis');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const ancestors = id => { const all = new Set(), queue = [id]; while (queue.length) { const p = byId.get(queue.pop()); for (const a of [p?.padre, p?.madre]) if (a && !all.has(a)) { all.add(a); queue.push(a); } } return all; };

test('lote v17-11: the leaders of 1821 go back to the princes of Wallachia and to a prince already in the tree', () => {
  for (const id of ['ALEJYPSI', 'DEMYPSI', 'GREGYPSIHIJO', 'SOFIAYPSI']) for (const a of ['ALEJYPSIVAL', 'CONSTYPSI', 'NICMAVRO', 'ALEJMAVRO', 'ALEXANDRUILIAS']) assert.ok(ancestors(id).has(a), `${id} → ${a}`);
});

test('lote v17-11: parents and spouses match in both directions', () => {
  assert.equal(PEOPLE.length, 45);
  for (const {id} of PEOPLE) for (const s of byId.get(id).conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  assert.ok(byId.get('ALEXANDRUCOCONUL').conyuges.includes('RUXBEGLITZI'));
});

test('lote v17-11: the reigns of each principality do not overlap', () => {
  for (const t of ['Moldavia', 'Valaquia']) {
    const reigns = PEOPLE.flatMap(({id}) => byId.get(id).gobiernos.filter(g => g.territorio === t)).sort((a, b) => a.desde - b.desde || a.hasta - b.hasta);
    for (let i = 1; i < reigns.length; i++) assert.ok(reigns[i].desde >= reigns[i - 1].hasta, `${t} ${reigns[i].desde}`);
  }
});

test('lote v17-11: the five houses have a page with members of the tree', () => {
  for (const [key, house] of Object.entries(PHANARIOT_HOUSES)) {
    assert.ok(HISTORIA_DINASTIAS[key], key);
    for (const id of house.people) assert.equal(byId.get(id)?.dinastia, key, id);
  }
});

test('lote v17-11: every review cites a bilingual passage and never Wikipedia', () => {
  for (const [key, review] of Object.entries(LOTE.revisiones)) for (const s of review.sources) {
    assert.doesNotMatch(s.url, /wikipedia/, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote v17-11: the quoted passages appear in the cached pages', () => assert.deepEqual(missingPassages(Q), []));
