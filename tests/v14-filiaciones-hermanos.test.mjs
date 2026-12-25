import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {personClaims} from '../src/evidence/claims.js';
import {EXPLAINED_GAPS, unevenSiblings} from '../scripts/audits/audit-siblings.mjs';
import {FILIACIONES, PEOPLE} from '../scripts/research/v14-02/spec.mjs';

const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('V14: every sibling without a parent that the others have is explained', () => {
  assert.deepEqual(unevenSiblings().filter(r => !EXPLAINED_GAPS[r.id]).map(r => `${r.id}:${r.missing}`), []);
});

test('V14: explained gaps are still gaps', () => {
  const open = new Set(unevenSiblings().map(r => r.id));
  assert.deepEqual(Object.keys(EXPLAINED_GAPS).filter(id => !open.has(id)), []);
});

test('V14: the completed parents are recorded and cite a passage', () => {
  for (const [id, [which, ids]] of Object.entries(FILIACIONES)) ids.split(' ').forEach((parent, i) => {
    const [field, claim] = which[i] === 'P' ? ['padre', 'father'] : ['madre', 'mother'];
    assert.equal(byId.get(id)[field], parent, id);
    const found = personClaims(byId.get(id)).find(c => c.id === `person:${id}:${claim}`);
    assert.equal(found.certainty, 'documented', id);
    assert.match(found.sources[0].locator, /«.+»/, id);
    assert.doesNotMatch(found.sources[0].url, /wikipedia/, id);
  });
});

test('V14: the new parents have a partner and a child in the tree', () => {
  for (const {id} of PEOPLE) {
    const partners = [...(byId.get(id).conyuges || []), ...(byId.get(id).amantes || [])];
    assert.ok(partners.length, id);
    for (const other of partners) assert.ok([...(byId.get(other).conyuges || []), ...(byId.get(other).amantes || [])].includes(id), `${id} · ${other}`);
    assert.ok(PERSONAS.some(p => p.padre === id || p.madre === id), id);
  }
});

test('V14: Nicole of Lorraine is the daughter of the younger Margherita Gonzaga, not of the duchess of Ferrara', () => {
  assert.equal(byId.get('NICOLALORENA').madre, 'MARGGONZAGALOR');
  assert.equal(byId.get('MARGGONZAGALOR').padre, 'VICENTE1GONZAGA');
  assert.deepEqual(byId.get('MARGANGONZAGA').conyuges, ['ALFONSO2ESTE']);
});
