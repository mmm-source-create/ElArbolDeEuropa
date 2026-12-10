import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {V7110_RECORDS} from '../src/content/v7110/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {RELEASE_7110_REVIEWS} from '../src/evidence/release7110Reviews.js';

const byId = new Map(PERSONAS.map(p => [p.id, p]));
const married = (a, b) => byId.get(a)?.conyuges?.includes(b) && byId.get(b)?.conyuges?.includes(a);

test('7.11.0: the Habsburg marriages of “Tu felix Austria, nube” are linked both ways', () => {
  for (const [a, b] of [['MAXIM1', 'MARIABORG'], ['FEL1CAST', 'JUANA1CAST'], ['MARGAUST', 'JUANASTURIAS'], ['FERN1EMP', 'ANABOHUN'], ['MARIAAUST', 'LUIS2HUN'],
    ['ALB2HABS', 'ISABLUX'], ['RUD4AUS', 'CATBOHOTTO'], ['LEOP4AUS', 'CATBORGAUST'], ['SEGISTIROL', 'LEONORESCOCIA'], ['WILHELM3THUR', 'ANAAUSTSAX'],
    ['FERN3HRE', 'LEONORGONZAGANEV'], ['JOSE2HRE', 'MARIAJOSEFABAVAUST'], ['FRAN2HRE', 'MARIATERESANAPAUST'], ['FERN4NAP', 'MARIACAROLINAAUST'], ['FERNCARLOSESTE', 'MARIABEATRIZESTE']])
    assert.ok(married(a, b), `${a} ⚭ ${b}`);
  assert.equal(byId.get('JUANASTURIAS').padre, 'FERN2ARAG');
  assert.equal(byId.get('ISABELHAB').padre, 'ALB2HABS');
  assert.equal(byId.get('FRANC4MOD').padre, 'FERNCARLOSESTE');
  assert.equal(byId.get('MARIALEOPOLDINA').madre, 'MARIATERESANAPAUST');
});

test('7.11.0: Tyrol has a count from 1406 to 1490, when Sigismund hands it to Maximilian', () => {
  const tyrol = id => byId.get(id).gobiernos.find(g => g.territorio === 'Tirol');
  assert.deepEqual([tyrol('FED4TIROL').desde, tyrol('FED4TIROL').hasta], [1406, 1439]);
  assert.deepEqual([tyrol('SEGISTIROL').desde, tyrol('SEGISTIROL').hasta], [1446, 1490]);
  assert.equal(tyrol('MAXIM1').desde, 1490);
});

test('7.11.0: new people have bilingual biographies and every reviewed claim is documented', () => {
  assert.equal(Object.keys(V7110_RECORDS).length, 26);
  for (const [id, r] of Object.entries(V7110_RECORDS)) assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts.length, id);
  for (const [key, review] of Object.entries(RELEASE_7110_REVIEWS)) {
    const claim = personClaims(byId.get(key.split(':')[1])).find(c => c.id === key);
    assert(claim, key);
    assert.equal(claim.certainty, 'documented', key);
    for (const source of review.sources) assert.match(source.url, /^https:\/\/www\.deutsche-biographie\.de\/sfz\d+\.html$/, key);
  }
});
