import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {personClaims} from '../src/evidence/claims.js';
// 9.1.0: the batch lives in src/lotes/880-obispos-utrecht/.
const LOTE = LOTES.find(lote => lote.nombre === '880-obispos-utrecht');
const V880_RECORDS = LOTE.fichas, RELEASE_880_REVIEWS = LOTE.revisiones;

const byId = new Map(PERSONAS.map(p => [p.id, p]));
const U = 'Principado episcopal de Utrecht';

test('8.8.0: the prince-bishops of Utrecht cover 1198–1528 without effective overlaps', () => {
  const reigns = PERSONAS.flatMap(p => (p.gobiernos || []).filter(g => g.territorio === U && g.condicion === 'efectivo').map(g => ({id: p.id, ...g})))
    .sort((a, b) => a.desde - b.desde);
  assert.equal(reigns.length, 24);
  assert.equal(reigns[0].desde, 1198);
  assert.equal(reigns.at(-1).id, 'HEINRICHPFALZUTR');
  assert.equal(reigns.at(-1).hasta, 1528);
  for (let i = 1; i < reigns.length; i++) {
    assert.ok(reigns[i].desde >= reigns[i - 1].hasta, `${reigns[i - 1].id} → ${reigns[i].id}`);
    // Only the vacancies of 1322 (Jacob van Oudshoorn) and 1340–1342 (Nicola Capocci) stay open.
    assert.ok(reigns[i].desde - reigns[i - 1].hasta <= 2, `${reigns[i - 1].id} → ${reigns[i].id}`);
  }
  assert.equal(byId.get('SWEDERCULEMUTR').gobiernos[0].condicion, 'rival');
  // Charles V takes the temporal rule in 1528.
  assert.ok(byId.get('CARLOS5').gobiernos.some(g => g.territorio === 'Utrecht' && g.desde === 1528));
});

test('8.8.0: the bishops are tied to the tree', () => {
  assert.equal(byId.get('GUYAVESNESUTR').padre, 'JOHN1AVES');
  assert.equal(byId.get('GUYAVESNESUTR').madre, 'ADELAHOLAVES');
  assert.equal(byId.get('DAVIDBORGUTR').padre, 'FEL3BORG');
  assert.equal(byId.get('PHILIPPBORGUTR').padre, 'FEL3BORG');
  assert.equal(byId.get('HEINRICHPFALZUTR').padre, 'PHILIPPAL');
  assert.equal(byId.get('OTTO3HOLUTR').padre, 'WILLEM1HOL');
  assert.equal(byId.get('FLORIS4HOL').padre, 'WILLEM1HOL');
  assert.equal(byId.get('FLORIS4HOL').madre, 'ADELHEIDGELRE');
  assert.equal(byId.get('FRIEDRICHBADENUTR').padre, 'KARL1BADEN');
  assert.equal(byId.get('CHRISTOPH1BADEN').padre, 'KARL1BADEN');
  assert.equal(byId.get('CATHAUSTBADEN').padre, 'ERNEST1');
  assert.ok(byId.get('WILLEM1HOL').gobiernos.some(g => g.territorio === 'Holanda' && g.desde === 1203 && g.hasta === 1222));
  assert.ok(byId.get('KARL1BADEN').gobiernos.some(g => g.territorio === 'Baden' && g.desde === 1453 && g.hasta === 1475));
});

test('8.8.0: new people have bilingual biographies and every new claim is documented', () => {
  assert.equal(Object.keys(V880_RECORDS).length, 29);
  for (const [id, r] of Object.entries(V880_RECORDS)) assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts[0].length === 4, id);
  for (const key of Object.keys(RELEASE_880_REVIEWS)) {
    const claim = personClaims(byId.get(key.split(':')[1])).find(c => c.id === key);
    assert(claim, key);
    assert.equal(claim.certainty, 'documented', key);
  }
});
