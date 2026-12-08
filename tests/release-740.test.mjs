import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {RELEASE_740_REVIEWS} from '../src/evidence/release740Reviews.js';

const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('7.4.0: seven people gain their second parent, each with its source', () => {
  const expected = {FED3HAB: ['madre', 'CIMBURGISMAZ'], MATIAS1EMP: ['madre', 'MARIAAUSTESP'], ANATIROL: ['madre', 'ANACATGONZAGA'],
    ISABNAP: ['padre', 'ALFONSO2NAP'], WILHELM1MEISSEN: ['madre', 'MATILDEBAVMEISSEN'], BALTHASARTHUR: ['madre', 'MATILDEBAVMEISSEN'],
    WILHELM2MEISSEN: ['madre', 'CATHHENNEBERG']};
  for (const [id, [field, parent]] of Object.entries(expected)) {
    const p = byId.get(id);
    assert.equal(p[field], parent, id);
    assert(p.padre && p.madre, `${id} has both parents`);
    // The new parent is married to the other one in the tree.
    const other = byId.get(field === 'madre' ? p.padre : p.madre);
    assert((other.conyuges || []).includes(parent) || (byId.get(parent).conyuges || []).includes(other.id), id);
    const review = RELEASE_740_REVIEWS[`person:${id}:${field === 'madre' ? 'mother' : 'father'}`];
    assert(review.sources[0].url.startsWith('https://') && review.sources[0].locatorEn, id);
  }
  assert.equal(Object.keys(RELEASE_740_REVIEWS).length, 7);
});
