import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {V760_RECORDS} from '../src/content/v760/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {RELEASE_760_REVIEWS} from '../src/evidence/release760Reviews.js';

const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('7.6.0: Charles V reaches his Bourbon and Portuguese great-grandparents', () => {
  const ancestors = new Set();
  const climb = (id, depth) => { const p = byId.get(id); if (!p || depth > 5) return; ancestors.add(id); climb(p.padre, depth + 1); climb(p.madre, depth + 1); };
  climb('CARLOS5', 0);
  for (const id of ['CARLOS1BORBON', 'INESBORGBORBON', 'JUAN1BORG', 'MARGBAV']) assert(ancestors.has(id), id);
  assert.equal(byId.get('JUANPORT2').padre, 'JUAN1PORT');
  assert.equal(byId.get('JUAN1PORT').madre, 'TERGILVAL');
  assert.equal(byId.get('CARLOSASTURIAS').padre, 'FEL2ESP');
  assert.equal(byId.get('ISABELAUSTFRA').madre, 'MARIAAUSTESP');
});

test('7.6.0: new people have bilingual biographies and every new family link is documented', () => {
  for (const [id, r] of Object.entries(V760_RECORDS)) {
    assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts.length, id);
  }
  for (const key of Object.keys(RELEASE_760_REVIEWS)) {
    const id = key.split(':')[1];
    const claim = personClaims(byId.get(id)).find(c => c.id === key);
    assert(claim, key);
    assert.equal(claim.certainty, 'documented', key);
  }
});
