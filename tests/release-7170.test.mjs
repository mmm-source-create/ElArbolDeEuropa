import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {V7170_RECORDS} from '../src/content/v7170/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {RELEASE_7170_REVIEWS} from '../src/evidence/release7170Reviews.js';
import {RULER_GAP_REASONS} from '../src/cartography/rulerGapReasons.js';
import {NAPOLEONIC_POLITIES} from '../src/cartography/napoleonic/polities1815.js';

const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('7.17.0: Dalberg, Berthier and Talleyrand rule their Napoleonic states', () => {
  const ruler = (id, territory, from, desdeFecha) => assert.ok(byId.get(id)?.gobiernos?.some(g =>
    g.territorio === territory && g.desde === from && g.desdeFecha === desdeFecha), `${id} ${territory}`);
  ruler('DALBERGKT', 'Estados del príncipe primado', 1803, '1803-02-25');
  ruler('DALBERGKT', 'Gran Ducado de Fráncfort', 1810, '1810-03-01');
  ruler('BERTHIERLA', 'Neuchâtel', 1806, '1806-03-30');
  ruler('TALLEYRAND', 'Principado de Benevento', 1806, '1806-06-05');
  assert.deepEqual(NAPOLEONIC_POLITIES.benevento.territories, ['Principado de Benevento']);
  assert.deepEqual(NAPOLEONIC_POLITIES['principado-neuchatel'].territories, ['Neuchâtel']);
  for (const label of ['Estados del príncipe primado Dalberg', 'Gran Ducado de Fráncfort', 'Principado de Benevento', 'Principado de Neuchâtel'])
    assert.equal(RULER_GAP_REASONS.some(r => r.label === label), false, label);
});

test('7.17.0: new people have bilingual biographies and every reviewed claim is documented without Wikipedia', () => {
  for (const [id, r] of Object.entries(V7170_RECORDS)) {
    assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts.length, id);
    for (const ref of r.refs) assert.doesNotMatch(ref.url, /wikipedia/i);
  }
  for (const [key, review] of Object.entries(RELEASE_7170_REVIEWS)) {
    const claim = personClaims(byId.get(key.split(':')[1])).find(c => c.id === key);
    assert(claim, key);
    assert.equal(claim.certainty, 'documented', key);
    for (const s of review.sources) assert.doesNotMatch(s.url, /wikipedia/i);
  }
});
