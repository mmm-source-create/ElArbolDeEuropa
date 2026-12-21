import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
// Cards from Manuel's list (21 Dec 2026), in src/lotes/994-fichas-lista-manuel/.
const LOTE = LOTES.find(lote => lote.nombre === '994-fichas-lista-manuel');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const children = id => PERSONAS.filter(p => p.padre === id || p.madre === id).map(p => p.id).sort();
const govs = (id, territorio) => (byId.get(id).gobiernos || []).filter(g => g.territorio === territorio).map(g => [g.desde, g.hasta, g.condicion]);

test('John Henry of Moravia has his Tyrolean years and Tyrol has no gap from 1335 to 1363', () => {
  assert.deepEqual(byId.get('JUANENRIQUEMOR').conyuges, ['MARGTYROL', 'MARGOPAVA']);
  assert.deepEqual(govs('JUANENRIQUEMOR', 'Tirol'), [[1335, 1341, 'jure uxoris']]);
  assert.deepEqual(govs('MARGTYROL', 'Tirol'), [[1335, 1363, 'efectivo']]);
  assert.deepEqual(govs('LUIS5BAV', 'Tirol'), [[1342, 1361, 'jure uxoris']]);
  assert.deepEqual(byId.get('MARGTYROL').conyuges, ['JUANENRIQUEMOR', 'LUIS5BAV']);
});

test('Henry III of Głogów has his wife as mother of his children', () => {
  assert.deepEqual(byId.get('ENRIQUE3GLOGOW').conyuges, ['MATILDEBRUNGLOGOW']);
  assert.equal(byId.get('MATILDEBRUNGLOGOW').padre, 'ALB1BRUN');
  assert.deepEqual(children('MATILDEBRUNGLOGOW'), children('ENRIQUE3GLOGOW'));
  assert.deepEqual(children('ENRIQUE3GLOGOW'), ['AGNESGLO', 'BOLKOOLESNICA', 'CATALINAGLOGOW', 'CONRADO1OLESNICA', 'ENRIQUE4ZAGAN', 'JUANSCINAWA', 'PREMISLAOGLOGOW']);
});

test('Francisco Arias de Bobadilla exists and the Mantua and Gran Capitán cards have portraits', () => {
  assert.equal(byId.get('ARIASBOBADILLA').nombre, 'Francisco Arias de Bobadilla');
  for (const id of ['FRAN2GONZAGA', 'ISABELLAESTE', 'GRANCAPITAN']) assert.equal(IMAGENES_PERSONAS[id].archivo, `/personas-img/${id}_994.webp`, id);
});

test('every card is bilingual and every new claim is documented', () => {
  assert.equal(LOTE.personas.length, 5);
  for (const [id, r] of Object.entries(LOTE.fichas)) assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts.every(p => p.length === 4), id);
  for (const key of Object.keys(LOTE.revisiones)) {
    const claim = personClaims(byId.get(key.split(':')[1])).find(c => c.id === key);
    assert(claim, key);
    assert.equal(claim.certainty, 'documented', key);
  }
});
