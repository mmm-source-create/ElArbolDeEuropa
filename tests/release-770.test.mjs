import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {V770_RECORDS} from '../src/content/v770/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {RELEASE_770_REVIEWS} from '../src/evidence/release770Reviews.js';

const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('7.7.0: the Danish kings reach Valdemar I and their queens from Bohemia, Portugal, Pomerania and Brandenburg', () => {
  assert.equal(byId.get('VALDEMAR2DEN').padre, 'VALDEMAR1DEN');
  assert.equal(byId.get('KNUD6DEN').madre, 'SOFIAMINSK');
  assert.deepEqual(byId.get('VALDEMAR2DEN').conyuges, ['DAGMARBOH', 'BERENGPORTDEN']);
  assert.equal(byId.get('DAGMARBOH').padre, 'OTAK1');
  assert.equal(byId.get('BERENGPORTDEN').padre, 'SANCHO1PORT');
  for (const id of ['ERIK4DEN', 'ABELDEN', 'CHRIST1DEN']) assert.equal(byId.get(id).madre, 'BERENGPORTDEN');
  assert.equal(byId.get('ERIK5DEN').madre, 'MARGSAMBIRIA');
  assert.equal(byId.get('CHRIST2DEN').madre, 'AGNESBRANDDEN');
  assert.equal(byId.get('VALDEMAR4DIN').madre, 'EUFEMIAPOM');
});

test('7.7.0: new people have bilingual biographies and every new family link is documented', () => {
  for (const [id, r] of Object.entries(V770_RECORDS)) {
    assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts.length, id);
  }
  for (const key of Object.keys(RELEASE_770_REVIEWS)) {
    const id = key.split(':')[1];
    const claim = personClaims(byId.get(id)).find(c => c.id === key);
    assert(claim, key);
    assert.equal(claim.certainty, 'documented', key);
  }
});
