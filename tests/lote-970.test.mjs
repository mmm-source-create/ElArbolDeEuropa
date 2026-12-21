import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {personClaims} from '../src/evidence/claims.js';
// 9.4: the Piast dukes of Masovia, in src/lotes/970-duques-mazovia/.
const LOTE = LOTES.find(lote => lote.nombre === '970-duques-mazovia');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const reigns = territory => PERSONAS.flatMap(p => (p.gobiernos || []).filter(g => g.territorio === territory && g.condicion === 'efectivo').map(g => ({id: p.id, ...g})))
  .sort((a, b) => a.desde - b.desde);

test('9.4: the dukes of Masovia follow one another without gaps from 1202 to 1526', () => {
  const list = reigns('Mazovia').filter(r => r.desde >= 1202); // lote 991: Bolesław IV’s Masovia (1138–1173) comes before.
  assert.deepEqual(list.map(r => r.id), ['KONRAD1MAZ', 'BOLESLAO1MAZ', 'ZIEMOWIT1MAZ', 'KONRAD2MAZ', 'BOLESLAO2MAZ', 'TROJDEN1MAZ', 'ZIEMOWIT3MAZ',
    'JANUSZ1MAZ', 'BOLESLAO4MAZ', 'KONRAD3MAZ', 'STANISLAOMAZ', 'JANUSZ3MAZ']);
  for (let i = 1; i < list.length; i++) assert.equal(list[i].desde, list[i - 1].hasta, `${list[i - 1].id} → ${list[i].id}`);
  assert.equal(list[0].desde, 1202);
  assert.equal(list.at(-1).hasta, 1526);
});

test('9.4: the Masovian Piasts are tied to Lithuania, Bohemia, Opava, the Habsburgs and the Wettins', () => {
  const up = id => { const chain = []; for (let p = byId.get(id); p; p = byId.get(p.padre)) chain.push(p.id); return chain; };
  assert.deepEqual(up('JANUSZ3MAZ'), ['JANUSZ3MAZ', 'KONRAD3MAZ', 'BOLESLAO4MAZ', 'BOLESLAOJANUSZ', 'JANUSZ1MAZ', 'ZIEMOWIT3MAZ', 'TROJDEN1MAZ',
    'BOLESLAO2MAZ', 'ZIEMOWIT1MAZ', 'KONRAD1MAZ', 'CASIMIRO2POL', 'BOLESLAO3POL',
    'WLADYSLAW1POL', 'CASIMIRO1POL', 'MIESZKO2POL', 'BOLESLAO1POL', 'MIESZKO1POL']);
  assert.equal(byId.get('CIMBURGISMAZ').padre, 'ZIEMOWIT4MAZ');
  assert.equal(byId.get('CIMBURGISMAZ').madre, 'ALEKSANDRAMAZ');
  assert.equal(byId.get('CASIM1KUY').madre, 'AGAFIAMAZ');
  for (const [id, father] of [['GAUDEMUNDAMAZ', 'TRAIDENISLIT'], ['KUNIGUNDAMAZ', 'OTAK2'], ['ELZBIETAGEDMAZ', 'GEDIMINASLIT'], ['DANUTEMAZ', 'KESTUTISLIT'],
    ['ALEKSANDRAMAZ', 'ALGIRDASLIT'], ['EUFEMIAOPAVAMAZ', 'NICOLAS2OPAVA']]) assert.equal(byId.get(id).padre, father, id);
  assert.ok(byId.get('WILHELM2MEISSEN').conyuges.includes('AMELIAMAZ'));
  assert.ok(byId.get('KONRAD1MAZ').conyuges.includes('AGAFIAMAZ'));
});

test('9.4: new Masovian people have bilingual biographies and every new claim is documented', () => {
  assert.equal(Object.keys(LOTE.fichas).length, 29);
  for (const [id, r] of Object.entries(LOTE.fichas)) assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts[0].length === 4, id);
  for (const key of Object.keys(LOTE.revisiones)) {
    const claim = personClaims(byId.get(key.split(':')[1])).find(c => c.id === key);
    assert(claim, key);
    assert.equal(claim.certainty, 'documented', key);
  }
});
