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
  assert.ok(entries.length >= 25, `${entries.length} reviews`);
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
