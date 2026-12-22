import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {CLAIM_REVIEWS} from '../src/evidence/reviewRecords.js';
import {personClaims} from '../src/evidence/claims.js';

// V11.3: parents and life dates with a cited passage, in src/lotes/996-filiacion-y-fechas/.
const LOTE = LOTES.find(lote => lote.nombre === '996-filiacion-y-fechas');
const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('V11.3: every review names an existing claim, is reviewed and cites a bilingual passage', () => {
  const entries = Object.entries(LOTE.revisiones);
  assert.ok(entries.length >= 34, `${entries.length} reviews`);
  for (const [key, review] of entries) {
    const [, id] = key.split(':');
    const claim = personClaims(byId.get(id)).find(c => c.id === key);
    assert.ok(claim, key);
    assert.ok(['documented', 'approximate', 'disputed'].includes(review.certainty), key);
    assert.equal(claim.certainty, review.certainty, key);
    assert.equal(CLAIM_REVIEWS[key]?.certainty, review.certainty, key);
    const [source] = review.sources;
    assert.match(source.locator, /«.+»/, key);
    assert.match(source.locatorEn, /“.+”/, key);
  }
});

test('V11.3: bracketed MedLands years stay approximate', () => {
  for (const id of ['KONRAD1MAZ', 'MIESZKO3POL', 'LESZEKNEGRO', 'CASIM1KUY']) {
    assert.equal(LOTE.revisiones[`person:${id}:birth`].certainty, 'approximate', id);
  }
});

// V11, second round: src/lotes/993-filiacion-y-fechas-2/ (MedLands, every passage checked against the source).
const LOTE2 = LOTES.find(lote => lote.nombre === '993-filiacion-y-fechas-2');

test('V11 second round: 46 parent and date reviews with a MedLands passage', () => {
  const entries = Object.entries(LOTE2.revisiones);
  assert.equal(entries.length, 46);
  for (const [key, review] of entries) {
    const [, id] = key.split(':');
    const claim = personClaims(byId.get(id)).find(c => c.id === key);
    assert.ok(claim, key);
    assert.equal(claim.certainty, review.certainty, key);
    assert.equal(CLAIM_REVIEWS[key]?.certainty, review.certainty, key);
    for (const source of review.sources) {
      assert.match(source.url, /^https:\/\/fmg\.ac\/Projects\/MedLands\//, key);
      assert.match(source.locator, /«.+»/, key);
      assert.match(source.locatorEn, /“.+”/, key);
    }
  }
  for (const id of ['ODONIC', 'SALOMEACRAC', 'ENRIQUE2SIL', 'JUANAFRABORBON', 'LUIS7FRA', 'MILUTINSER']) {
    assert.equal(LOTE2.revisiones[`person:${id}:birth`].certainty, 'approximate', id);
  }
});
