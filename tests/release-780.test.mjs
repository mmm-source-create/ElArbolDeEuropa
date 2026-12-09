import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {V780_RECORDS} from '../src/content/v780/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {RELEASE_780_REVIEWS} from '../src/evidence/release780Reviews.js';

const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('7.8.0: Przemysł II and Łokietek reach Władysław Odonic and Konrad I of Masovia', () => {
  assert.equal(byId.get('PREM2').padre, 'PREM1');
  assert.equal(byId.get('PREM2').madre, 'ISABSILPREM');
  assert.equal(byId.get('PREM1').padre, 'ODONIC');
  assert.equal(byId.get('BOLESL').padre, 'ODONIC');
  assert.equal(byId.get('LADI1').padre, 'CASIM1KUY');
  assert.equal(byId.get('CASIM1KUY').padre, 'KONRAD1MAZ');
  assert.deepEqual(byId.get('ISABSILPREM').conyuges, ['PREM1']);
});

test('7.8.0: new people have bilingual biographies and every new family link is documented', () => {
  for (const [id, r] of Object.entries(V780_RECORDS)) {
    assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts.length, id);
  }
  for (const key of Object.keys(RELEASE_780_REVIEWS)) {
    const id = key.split(':')[1];
    const claim = personClaims(byId.get(id)).find(c => c.id === key);
    assert(claim, key);
    assert.equal(claim.certainty, 'documented', key);
  }
});
