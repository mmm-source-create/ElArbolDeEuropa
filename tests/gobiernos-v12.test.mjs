import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {CLAIM_REVIEWS} from '../src/evidence/reviewRecords.js';
import {personClaims} from '../src/evidence/claims.js';

// V12: governments of important profiles with a cited MedLands passage, in src/lotes/983-gobiernos-con-fuente-2/.
const LOTE = LOTES.find(lote => lote.nombre === '983-gobiernos-con-fuente-2');
const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('V12: 24 government reviews of important profiles cite a MedLands passage', () => {
  const entries = Object.entries(LOTE.revisiones);
  assert.equal(entries.length, 24);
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
});

test('V12: lands that followed another crown stay approximate and say why', () => {
  for (const key of [
    'person:CARLOSEMANUEL1SAB:government:Piamonte:1580:1630:Príncipe',
    'person:CARLOSEMANUEL3SAB:government:Piamonte:1730:1773:Príncipe',
    'person:FREDWIL1PRU:government:Brandeburgo:1713:1740:Elector',
    'person:EDUARDO6ING:government:Irlanda:1547:1553:Rey',
    'person:IVAN4RUS:government:Rusia:1533:1546:Gran príncipe',
  ]) {
    const review = LOTE.revisiones[key];
    assert.equal(review.certainty, 'approximate', key);
    assert.match(review.sources[0].locator, /\(.+\)$/, key);
    assert.match(review.sources[0].locatorEn, /\(.+\)$/, key);
  }
});
