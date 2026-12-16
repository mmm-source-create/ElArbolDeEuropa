import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {personClaims} from '../src/evidence/claims.js';
// 9.4: the counts of Guelders before Reinald II, in src/lotes/900-condes-gueldres/.
const LOTE = LOTES.find(lote => lote.nombre === '900-condes-gueldres');
const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('9.4: the counts of Guelders rule without gaps from 1182 to 1343', () => {
  const reigns = PERSONAS.flatMap(p => (p.gobiernos || []).filter(g => g.territorio === 'Güeldres' && g.condicion === 'efectivo' && g.desde < 1343).map(g => ({id: p.id, ...g})))
    .sort((a, b) => a.desde - b.desde);
  assert.deepEqual(reigns.map(r => r.id), ['OTTO1GUELD', 'GERARDO3GUELD', 'OTTO2GUELD', 'REIN1GUELD', 'REIN2GUELD', 'REIN2GUELD']);
  assert.equal(reigns[0].desde, 1182);
  for (let i = 1; i < reigns.length; i++) assert.equal(reigns[i].desde, reigns[i - 1].hasta, `${reigns[i - 1].id} → ${reigns[i].id}`);
});

test('9.4: the counts are tied to the tree', () => {
  assert.equal(byId.get('REIN2GUELD').padre, 'REIN1GUELD');
  assert.equal(byId.get('REIN2GUELD').madre, 'MARGFLANGUELD');
  assert.equal(byId.get('ADELHEIDGELRE').padre, 'OTTO1GUELD');
  assert.equal(byId.get('OTTO1GELREUTR').madre, 'RICHARDISGUELD');
  assert.equal(byId.get('RICHARDISGUELD').padre, 'OTTO1BAV');
  assert.equal(byId.get('MARGBRABGUELD').padre, 'ENRIQ1BR');
  assert.equal(byId.get('MARGFLANGUELD').padre, 'GUIDOFLA');
  assert.deepEqual(byId.get('GUIDOFLA').conyuges, ['MATIBETH', 'ISABELLUXFLA']);
});

test('9.4: new people have bilingual biographies and every new claim is documented', () => {
  assert.equal(Object.keys(LOTE.fichas).length, 9);
  for (const [id, r] of Object.entries(LOTE.fichas)) assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts[0].length === 4, id);
  for (const key of Object.keys(LOTE.revisiones)) {
    const claim = personClaims(byId.get(key.split(':')[1])).find(c => c.id === key);
    assert(claim, key);
    assert.equal(claim.certainty, 'documented', key);
  }
});
