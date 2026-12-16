import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {conyugesDe} from '../src/domain/genealogy/personAccessors.js';
// 9.6: the Přemyslid, Nemanjić and Kotromanić batches (src/lotes/920-, 930-, 940-).
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const lote = nombre => LOTES.find(l => l.nombre === nombre);

test('9.6: the houses gain the missing parents', () => {
  const expect = {OTAK1: ['VLAD2BOH', 'JUTTATURBOH'], VLADHENMOR: ['VLAD2BOH', 'JUTTATURBOH'], DAGMARBOH: [undefined, 'ADELAMEISSEN'], LUDMILABOHBAV: ['FEDERICOBOH', undefined],
    DIETRICHMEISSEN: ['OTTORICOMEISSEN', undefined], MARGOPAVA: ['NICOLAS2OPAVA', undefined], NICOLAS1OPAVA: ['OTAK2', undefined],
    JELISAVANEMBOS: ['DRAGUTINSER', 'CATARPHUNSER'], STEFANRADOSLAVSER: ['STEFANFIRSTSER', 'EUDOKIAANGSER'], STEFANUROS1SER: ['STEFANFIRSTSER', 'ANNADANDOLOSER'],
    SIMEONUROSSER: ['STEFANDECANSKI', 'MARIAPALSER'], ISABBOS: ['STEPHEN2BOS', 'ELZBIETAKUYBOS'], ELZBIETAKUYBOS: ['CASIMGNIEWKOWO', undefined],
    ZIEMOMYSLKUY: ['CASIM1KUY', undefined], STEPHENTOMASEVICBOS: ['STEPHENTHOMASBOS', 'VOJACABOS']};
  for (const [id, [padre, madre]] of Object.entries(expect)) {
    if (padre) assert.equal(byId.get(id).padre, padre, id);
    if (madre) assert.equal(byId.get(id).madre, madre, id);
  }
});

test('9.6: new marriages are recorded on both sides', () => {
  for (const [a, b] of [['OTAK1', 'ADELAMEISSEN'], ['VLAD2BOH', 'JUTTATURBOH'], ['STEFANFIRSTSER', 'EUDOKIAANGSER'], ['MILUTINSER', 'SIMONIDASER'],
    ['STEFANDECANSKI', 'MARIAPALSER'], ['STEPHEN2BOS', 'ELZBIETAKUYBOS'], ['STEPHENTHOMASBOS', 'VOJACABOS']]) {
    assert(conyugesDe(byId.get(a)).includes(b), `${a} → ${b}`);
    assert(conyugesDe(byId.get(b)).includes(a), `${b} → ${a}`);
  }
});

test('9.6: new people have bilingual biographies and every new claim is documented', () => {
  const counts = {'920-casa-premysl': 8, '930-casa-nemanjic': 5, '940-casa-kotromanic': 6};
  for (const [nombre, n] of Object.entries(counts)) {
    const L = lote(nombre);
    assert.equal(Object.keys(L.fichas).length, n, nombre);
    for (const [id, r] of Object.entries(L.fichas)) assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts[0].length === 4, id);
    for (const key of Object.keys(L.revisiones)) {
      const claim = personClaims(byId.get(key.split(':')[1])).find(c => c.id === key);
      assert(claim, key);
      assert.equal(claim.certainty, 'documented', key);
    }
  }
});

test("9.7: the Nemanjić branches of Zeta and Syrmia and Milutin's wives", () => {
  assert.equal(byId.get('DJORDJEZETA').padre, 'VUKANSER');
  assert.equal(byId.get('STEFANVLAD2SIR').padre, 'DRAGUTINSER');
  assert.equal(byId.get('STEFANKONSTSER').madre, 'ANATERTERSER');
  assert.equal(byId.get('ANANEDASERBUL').madre, 'JELISAVETAHUNSER');
  for (const id of ['ANATERTERSER', 'JELISAVETAHUNSER', 'SIMONIDASER']) assert(conyugesDe(byId.get('MILUTINSER')).includes(id), id);
  assert(byId.get('VUKANSER').gobiernos.some(g => g.territorio === 'Zeta' && g.desde === 1190));
  const L = lote('950-nemanjic-ramas');
  assert.equal(Object.keys(L.fichas).length, 6);
  for (const key of Object.keys(L.revisiones)) assert.equal(personClaims(byId.get(key.split(':')[1])).find(c => c.id === key)?.certainty, 'documented', key);
});
