import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {V7180_RECORDS} from '../src/content/v7180/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {RELEASE_7180_REVIEWS} from '../src/evidence/release7180Reviews.js';
import {RULER_GAP_REASONS} from '../src/cartography/rulerGapReasons.js';

const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('7.18.0: Lippe and Schaumburg-Lippe have their rulers for the whole of 1789–1815', () => {
  const lippe = PERSONAS.flatMap(p => (p.gobiernos || []).filter(g => g.territorio === 'Lippe').map(g => ({...g, id: p.id})));
  assert.ok(lippe.some(g => g.id === 'LEOP1LIPPE' && g.hastaFecha === '1802-02-04'));
  assert.ok(lippe.some(g => g.id === 'PAULINELIPPE' && g.desdeFecha === '1802-02-04'));
  assert.ok(byId.get('GEORGWILSL').gobiernos.some(g => g.territorio === 'Schaumburg-Lippe' && g.desde === 1787 && g.hasta === 1860));
  assert.equal(byId.get('GEORGWILSL').madre, 'JULIANESL');
  assert.equal(byId.get('PAULINELIPPE').padre, 'FRIEDALBANHB');
  for (const label of ['Lippe', 'Schaumburg-Lippe']) assert.equal(RULER_GAP_REASONS.some(r => r.label === label), false, label);
});

test('7.18.0: new people have bilingual biographies and every reviewed claim is documented without Wikipedia', () => {
  for (const [id, r] of Object.entries(V7180_RECORDS)) {
    assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts.length, id);
    for (const ref of r.refs) assert.doesNotMatch(ref.url, /wikipedia/i);
  }
  for (const key of Object.keys(RELEASE_7180_REVIEWS)) {
    const claim = personClaims(byId.get(key.split(':')[1])).find(c => c.id === key);
    assert(claim, key);
    assert.equal(claim.certainty, 'documented', key);
  }
});
