import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {Q, PEOPLE, LINKS} from '../scripts/research/v17-09/spec.mjs';
import {missingPassages} from '../scripts/research/casas/lib.mjs';

// V17 · lote v17-09: the missing children of the kings of France, from Hugh Capet to Charles IX.
const LOTE = LOTES.find(lote => lote.nombre === 'v17-09-capetos-hijos-de-reyes');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const fathers = id => { const line = []; for (let p = byId.get(id); p; p = byId.get(p.padre)) line.push(p.id); return line; };

test('lote v17-09: the children of every king go back to Hugh Capet', () => {
  for (const id of ['AVOIENEVERS', 'CECILIATRIPOLI', 'MARIACHAMPANA', 'ANAFRABIZANCIO', 'ISABELLONGCHAMP', 'BLANCALACERDA', 'EUDELINA', 'JUANMONTPENSIER', 'MARGARITABELLEVILLE', 'CARLOTABREZE', 'ANAFONTEVRAUD', 'SOUVERAINEANGULEMA', 'DIANAFRANCIA', 'CARLOSANGULEMA1573']) assert.ok(fathers(id).includes('HUGOCAPETO'), id);
});

test('lote v17-09: people already in the tree gain the parents they were missing', () => {
  for (const [id, father, mother] of [['HENRY2CHAMPJER', 'ENRIQUE1CHAMP', 'MARIACHAMPANA'], ['TEOB3CHAMP', 'ENRIQUE1CHAMP', 'MARIACHAMPANA'], ['LUIS1BLOIS', 'TEOBALDO5BLOIS', 'ALIXBLOIS'], ['CHARLESBLOIS', 'GUYBLOIS', 'MARGARITAVALBLOIS'], ['RAMON6TOLOSA', 'RAMON5TOLOSA', 'CONSTANZATOLOSA']]) assert.deepEqual([byId.get(id).padre, byId.get(id).madre], [father, mother], id);
  assert.equal(byId.get('CONSTANCEANT').padre, 'BOHEMUNDO2ANT');
  assert.equal(byId.get('ENRIQUETAENTRAGUES').madre, 'MARIETOUCHET');
});

test('lote v17-09: the mother of an illegitimate child is recorded only when she is known', () => {
  for (const id of ['PEDROCHARLOT', 'EUDELINA', 'MARIASAINTVALLIER', 'EUDESFRA1096']) assert.equal(byId.get(id).madre, undefined, id);
  for (const [id, mother] of [['CARLOTABREZE', 'AGNESSOREL'], ['ENRIQUEANGULEMA', 'JANETFLEMING'], ['CARLOSANGULEMA1573', 'MARIETOUCHET']]) assert.equal(byId.get(id).madre, mother, id);
});

test('lote v17-09: parents and spouses match in both directions', () => {
  assert.equal(PEOPLE.length, 125);
  for (const {id} of PEOPLE) for (const s of byId.get(id).conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  for (const l of LINKS) for (const k of ['padre', 'madre']) if (l.set?.[k]) assert.equal(byId.get(l.id)[k], l.set[k], `${l.id}.${k}`);
});

test('lote v17-09: every review cites a bilingual passage', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 450, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/fmg\.ac\/Projects\/MedLands\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote v17-09: the quoted passages appear in the cached pages', () => assert.deepEqual(missingPassages(Q), []));
