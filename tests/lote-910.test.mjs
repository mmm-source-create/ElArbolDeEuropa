import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {TERRITORY_REGION} from '../src/domain/filters/filterRegions.js';
// 9.4: the archbishop-electors of Cologne, in src/lotes/910-electores-colonia/.
const LOTE = LOTES.find(lote => lote.nombre === '910-electores-colonia');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const reigns = territory => PERSONAS.flatMap(p => (p.gobiernos || []).filter(g => g.territorio === territory && g.condicion === 'efectivo').map(g => ({id: p.id, ...g})))
  .sort((a, b) => a.desde - b.desde);

test('9.4: the electors of Cologne follow one another from 1577 to 1801', () => {
  const list = reigns('Electorado de Colonia');
  assert.deepEqual(list.map(r => r.id), ['GEBHARDCOLONIA', 'ERNESTCOLONIA', 'FERDCOLONIA', 'MAXENRCOLONIA', 'JOSECLEMCOLONIA', 'CLEMAUGCOLONIA', 'MAXFEDCOLONIA', 'MAXFRANCOLONIA']);
  for (let i = 1; i < list.length; i++) assert.equal(list[i].desde, list[i - 1].hasta, `${list[i - 1].id} → ${list[i].id}`);
  assert.equal(list.at(-1).hasta, 1801);
  assert.equal(TERRITORY_REGION['Electorado de Colonia'], 3);
});

test('9.4: the other sees of the Cologne electors do not overlap', () => {
  for (const t of ['Principado de Lieja', 'Principado episcopal de Münster', 'Principado episcopal de Hildesheim', 'Principado episcopal de Paderborn', 'Principado episcopal de Osnabrück']) {
    const list = reigns(t);
    assert.ok(list.length, t);
    for (let i = 1; i < list.length; i++) assert.ok(list[i].desde >= list[i - 1].hasta, `${t}: ${list[i - 1].id} → ${list[i].id}`);
  }
});

test('9.4: the Wittelsbach electors are tied to the tree', () => {
  assert.equal(byId.get('ERNESTCOLONIA').padre, 'ALB5BAV');
  assert.equal(byId.get('FERDCOLONIA').padre, 'GUILLERMO5BAV');
  assert.equal(byId.get('MAXENRCOLONIA').padre, 'ALB6BAV');
  assert.equal(byId.get('JOSECLEMCOLONIA').padre, 'FERDMARIABAV');
  assert.equal(byId.get('CLEMAUGCOLONIA').padre, 'MAX2EMANBAV');
});

test('9.4: new electors have bilingual biographies and every new claim is documented', () => {
  assert.equal(Object.keys(LOTE.fichas).length, 7);
  for (const [id, r] of Object.entries(LOTE.fichas)) assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts[0].length === 4, id);
  for (const key of Object.keys(LOTE.revisiones)) {
    const claim = personClaims(byId.get(key.split(':')[1])).find(c => c.id === key);
    assert(claim, key);
    assert.equal(claim.certainty, 'documented', key);
  }
});
