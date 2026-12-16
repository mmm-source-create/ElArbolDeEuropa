import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {personClaims} from '../src/evidence/claims.js';
// 9.4: the dukes of Brunswick-Lüneburg in Lüneburg (Celle), in src/lotes/920-duques-luneburgo/.
const LOTE = LOTES.find(lote => lote.nombre === '920-duques-luneburgo');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const reigns = territory => PERSONAS.flatMap(p => (p.gobiernos || []).filter(g => g.territorio === territory && g.condicion === 'efectivo').map(g => ({id: p.id, ...g})))
  .sort((a, b) => a.desde - b.desde);

test('9.4: the dukes of Lüneburg follow one another from 1269 to 1705, with the war of succession as the only gap', () => {
  const list = reigns('Principado de Luneburgo');
  assert.deepEqual(list.map(r => r.id), ['JUANLUNEBURGO', 'OTTO2LUN', 'OTTO3LUN', 'GUILL2LUN', 'MAGNUS2BRUN', 'BERN1BRUN', 'ENRIQCLEMBRUN', 'GUILL1BRUN',
    'BERN1BRUN', 'OTTOCOJOLUN', 'FED2BRUNLUN', 'BERN2BRUN', 'OTTO5LUN', 'FED2BRUNLUN', 'ENRIQMEDIOLUN', 'ERNESTOCONF', 'FRANZOTTOLUN', 'WILLIAMYOUNGERBRUN',
    'ERNESTO2LUN', 'CRISTIANLUN', 'AUGUSTOVIEJOLUN', 'FED4LUN', 'CRISTLUISLUN', 'GEORGEWILLIAMCELLE']);
  for (let i = 1; i < list.length; i++) {
    if (list[i].id === 'BERN1BRUN' && list[i].desde === 1388) { assert.equal(list[i - 1].hasta, 1373); continue; }
    assert.equal(list[i].desde, list[i - 1].hasta, `${list[i - 1].id} → ${list[i].id}`);
  }
  assert.equal(list.at(-1).hasta, 1705);
});

test('9.4: the Lüneburg line is tied to Henry the Lion and to the neighbouring houses', () => {
  const up = id => { const chain = []; for (let p = byId.get(id); p; p = byId.get(p.padre)) chain.push(p.id); return chain; };
  assert.deepEqual(up('OTTO2LUN'), ['OTTO2LUN', 'JUANLUNEBURGO', 'OTTO1BRUNLUN', 'GUILLWINCHESTER', 'ENRIQLEON']);
  assert.equal(byId.get('WILLIAMYOUNGERBRUN').padre, 'ERNESTOCONF');
  assert.equal(byId.get('MARGSAJLUN').padre, 'ERNSTSAX');
  assert.equal(byId.get('MAGDBRANDLUN').padre, 'FRED1BRAND');
  assert.equal(byId.get('ANANASSAULUN').padre, 'JOHN4NASSAU');
  assert.equal(byId.get('CATHBRUNSAX').padre, 'ENRIQCLEMBRUN');
  assert.ok(byId.get('GUILLERMOHOLANDA').conyuges.includes('ISABELBRUNHOL'));
});

test('9.4: new people have bilingual biographies and every new claim is documented', () => {
  assert.equal(Object.keys(LOTE.fichas).length, 31);
  for (const [id, r] of Object.entries(LOTE.fichas)) assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts[0].length === 4, id);
  for (const key of Object.keys(LOTE.revisiones)) {
    const claim = personClaims(byId.get(key.split(':')[1])).find(c => c.id === key);
    assert(claim, key);
    assert.equal(claim.certainty, 'documented', key);
  }
});
