import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {personClaims} from '../src/evidence/claims.js';
// Juan I de Castilla and the families of Bolesław the Pious and Yolanda of Hungary, in src/lotes/975-entorno-juan1-gran-polonia/.
const LOTE = LOTES.find(lote => lote.nombre === '975-entorno-juan1-gran-polonia');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const children = id => PERSONAS.filter(p => p.padre === id || p.madre === id).map(p => p.id).sort();

test('Juan I de Castilla has his second wife, all his children and both sisters', () => {
  assert.deepEqual(byId.get('JUAN1CAST').conyuges, ['LEONORARAGCAST', 'BEATRIZPORTCAST']);
  assert.deepEqual(children('JUAN1CAST'), ['ENRIQ3CAST', 'FERN1ARAG', 'LEONORCASTINF']);
  assert.equal(byId.get('BEATRIZPORTCAST').padre, 'FERN1PORT');
  assert.equal(byId.get('BEATRIZPORTCAST').madre, 'LEONTELMEN');
  assert.deepEqual(children('JUANAMAN'), ['JUAN1CAST', 'JUANACASTINF', 'LEONORTRAST']);
});

test('Bolesław the Pious and Yolanda have parents, siblings with spouses, uncles and children', () => {
  const up = id => { const chain = []; for (let p = byId.get(id); p; p = byId.get(p.padre)) chain.push(p.id); return chain; };
  assert.deepEqual(up('BOLESL'), ['BOLESL', 'ODONIC', 'ODONPOZ', 'MIESZKO3POL', 'BOLESLAO3POL', 'WLADYSLAW1POL', 'CASIMIRO1POL', 'MIESZKO2POL', 'BOLESLAO1POL', 'MIESZKO1POL']);
  assert.equal(byId.get('BOLESL').madre, 'EDUVIGESODONIC');
  assert.deepEqual(children('ODONIC'), ['BOLESL', 'EUFEMIAGNIEZNO', 'PREM1', 'SALOMEAGNIEZNO']);
  assert.deepEqual(children('BOLESL'), ['ANNAKALISZ', 'EDUVK', 'ELZBIETAKALISZ']);
  assert.deepEqual(byId.get('PREM2').conyuges, ['LUTGARDAMECK', 'RIQS', 'MARGBRANDPREM']);
  assert.equal(byId.get('ISABSILPREM').padre, 'ENRIQUE2SIL');
  assert.equal(byId.get('ANABOHSIL').padre, 'OTAK1');
  for (const id of ['KINGAHUN', 'CONSTANZAHUNGAL', 'MARGHUNISLA', 'BELASLAV']) assert.equal(byId.get(id).padre, 'BELA4', id);
  for (const id of ['COLOMANHAL', 'ANDRESHAL']) assert.equal(byId.get(id).padre, 'ANDRES2HUN', id);
  assert.equal(byId.get('MARIAL').padre, 'THEODORE1LASKARIS');
  assert.deepEqual(up('MARIAGALMAZ'), ['MARIAGALMAZ', 'YURI1GAL', 'LEV1GAL', 'DANIELGALITZIA', 'ROMANELGRANDE']);
});

test('every card is bilingual and every new claim is documented', () => {
  // V12: Conrado de Brandeburgo (KONRADBRAND) merged into the older CONRADO1BRAND; his joint government,
  // inferred there before, is now cited and stays approximate.
  assert.equal(LOTE.personas.length, 30);
  assert.equal(Object.keys(LOTE.fichas).length, 33);
  for (const [id, r] of Object.entries(LOTE.fichas)) assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts.every(p => p.length === 4), id);
  for (const key of Object.keys(LOTE.revisiones)) {
    const claim = personClaims(byId.get(key.split(':')[1])).find(c => c.id === key);
    assert(claim, key);
    assert.equal(claim.certainty, key === 'person:CONRADO1BRAND:government:Brandeburgo:1266:1304:Margrave' ? 'approximate' : 'documented', key);
  }
});
