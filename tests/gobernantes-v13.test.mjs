import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {personClaims} from '../src/evidence/claims.js';

const lotes = LOTES.filter(l => /^v13-\d\d-/.test(l.nombre));
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const rulers = territorio => new Set(PERSONAS.filter(p => (p.gobiernos || []).some(g => g.territorio === territorio)).map(p => p.id));

test('V13: the first ruler batches fill the painted territories they were made for', () => {
  for (const t of ['Principado de Vladímir-Súzdal', 'Galicia-Volinia', 'Principado de Smolensk', 'Principado de Riazán', 'Principado de Tver', 'Principado de Chernígov', 'Beloózero', 'Principado de Yaroslavl', 'Principado de Nizhni Nóvgorod-Súzdal', 'Principado de Rostov',
    'Arzobispado de Salzburgo', 'Electorado de Tréveris', 'Electorado de Maguncia', 'Principado episcopal de Würzburg',
    'Horda de Oro', 'Gales', 'Vizcondado de Limoges', 'Vizcondado de Turena', 'Blois', 'Coucy', 'Delfinado', 'Forez', 'Perche', 'Ducado del Archipiélago', 'Señorío de Lesbos', 'Señorío de Quíos', 'Señorío de Tinos y Mykonos', 'Marquesado de Bodonitsa', 'Rímini', 'Cesena', 'Pesaro', 'Looz', 'Sarrebruck', 'Condado de Sponheim', 'Veldenz', 'Kyburg', 'Habsburgo', 'Condado de Toggenburgo', 'Condado de Schwerin', 'Señorío de Werle', 'Mecklemburgo-Stargard', 'Condado de Katzenelnbogen', 'Principado de Rügen'])
    assert.ok(rulers(t).size >= 3, `${t}: ${rulers(t).size}`);
});

test('V13: every birth, death and government of the new rulers has a review with its literal passage', () => {
  assert.ok(lotes.length >= 4);
  for (const lote of lotes) for (const p of lote.personas) {
    const reviews = lote.revisiones;
    for (const claim of personClaims(byId.get(p.id))) {
      if (!/^person:[^:]+:(birth|death|government|father|mother)/.test(claim.id)) continue;
      const review = reviews[claim.id] || (claim.certainty === 'documented' && claim); // a later batch may complete a parent
      assert.ok(review?.sources?.length, `${lote.nombre}: ${claim.id}`);
      for (const s of review.sources) { assert.match(s.locator, /«.{4,}»/, claim.id); assert.ok(!/wikipedia/i.test(s.url)); }
    }
  }
});

test('V13: the bishops who belong to a house of the tree hang from their parents', () => {
  assert.equal(byId.get('BALDUINOLUX').padre, 'ENRIQ6LUX');
  assert.equal(byId.get('JUAN2TREVERIS').padre, 'JAKOB1BADEN');
  assert.equal(byId.get('GERLACONASSAUMAG').padre, 'GERLACH1NASSAU');
  assert.equal(byId.get('ALBERTOMAGUNCIA').madre, 'MARGTHURBRAND');
  assert.equal(byId.get('CLEMENTEWENCESLAO').padre, 'AUGUST3SAXPOL');
});

test('V13: people who were already in the tree hang from the new rulers', () => {
  const fathers = {ALB4HAB: 'RODOLFO2HAB', FRANCESCO2CARRARA: 'FRANCESCO1CARRARA', PAND3MAL: 'GALEOTTO1MALATESTA', ANNAVELDENZ: 'FEDERICO3VELDENZ', LOUISEMECKDEN: 'GUSTAVOADOLFOGUSTROW', EUFEMIARUGENNOR: 'WIZLAW2RUGEN'};
  for (const [id, father] of Object.entries(fathers)) assert.equal(byId.get(id).padre, father, id);
});
