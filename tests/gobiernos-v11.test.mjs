import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {CLAIM_REVIEWS} from '../src/evidence/reviewRecords.js';

// V11.2: government reviews with a cited passage, in src/lotes/995-gobiernos-con-fuente/.
const LOTE = LOTES.find(lote => lote.nombre === '995-gobiernos-con-fuente');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const REVIEWED = new Set(['documented', 'approximate', 'disputed']);

test('V11.2: every review names an existing government of the card', () => {
  const keys = Object.keys(LOTE.revisiones);
  assert.ok(keys.length >= 390, `${keys.length} reviews`);
  for (const key of keys) {
    const [, id, kind, territorio, desde, hasta, titulo] = key.split(':');
    assert.equal(kind, 'government', key);
    const gobiernos = byId.get(id)?.gobiernos || [];
    assert.ok(gobiernos.some(g => g.territorio === territorio && String(g.desde) === desde && String(g.hasta) === hasta && (g.titulo || '') === titulo), key);
  }
});

test('V11.2: every review is reviewed, cites a passage in both languages and reaches the claims', () => {
  for (const [key, review] of Object.entries(LOTE.revisiones)) {
    assert.ok(REVIEWED.has(review.certainty), key);
    assert.ok(review.sources.length > 0, key);
    // The new passage comes first; any earlier inferred review keeps its sources after it.
    const [source] = review.sources;
    assert.match(source.url, /^https:\/\//, key);
    assert.match(source.locator, /«.+»/, key);
    assert.match(source.locatorEn, /“.+”/, key);
    assert.equal(CLAIM_REVIEWS[key]?.certainty, review.certainty, key);
  }
});
