import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {Q, PEOPLE} from '../scripts/research/v17-20/spec.mjs';
import {missingPassages} from '../scripts/research/casas/lib.mjs';

// V17 · lote v17-20: the dukes of Alba, from the first count to the nineteenth duke.
const LOTE = LOTES.find(lote => lote.nombre === 'v17-20-duques-de-alba');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const DUKES = ['GARCIAALVAREZ', 'FADRIQUEALVAREZ', 'FERN2ALBA', 'FADRIQUE4ALBA', 'ANTONIO5ALBA', 'FERNANDO6ALBA', 'ANTONIO7ALBA', 'ANTONIO8ALBA', 'ANTONIO9ALBA', 'FRANCISCO10ALBA',
  'MTERESA11ALBA', 'FERNANDO12ALBA', 'CAYETANA13ALBA', 'CARLOS14ALBA', 'JACOBO15ALBA', 'CARLOS16ALBA', 'JACOBO17ALBA', 'CAYETANA18ALBA'];
const title = id => byId.get(id).gobiernos.find(g => g.territorio === 'Alba de Tormes' && g.clase === 'ducado');

test('lote v17-20: eighteen dukes follow one another without a gap from 1472 to 2014', () => {
  assert.equal(title(DUKES[0]).desde, 1472);
  for (let i = 1; i < DUKES.length; i++) assert.equal(title(DUKES[i]).desde, title(DUKES[i - 1]).hasta, DUKES[i]);
  assert.equal(title('CAYETANA18ALBA').hasta, 2014);
  for (const id of DUKES) assert.match(title(id).titulo, /^Duques?a?$/, id);
  assert.match(byId.get('CARLOS19ALBA').aliases.join(), /XIX duque de Alba/);
});

test('lote v17-20: every duke descends from the first count', () => {
  const ancestors = (id, seen = new Set()) => { for (const k of ['padre', 'madre']) { const a = byId.get(id)?.[k]; if (a && !seen.has(a)) { seen.add(a); ancestors(a, seen); } } return seen; };
  for (const id of [...DUKES, 'CARLOS19ALBA']) assert.ok(ancestors(id).has('FERNANDO1CALBA'), id);
  assert.ok(ancestors('CARLOS14ALBA').has('JACOBO2ING'));
  assert.deepEqual([byId.get('LEONORTOLEDO').padre, byId.get('LEONORTOLEDO').madre], ['PEDROVILLAFRANCA', 'MARIAOSORIO']);
});

test('lote v17-20: spouses match in both directions', () => {
  assert.equal(PEOPLE.length, 50);
  for (const {id} of PEOPLE) for (const s of byId.get(id).conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
});

test('lote v17-20: every review cites a bilingual passage', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 200, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/(historia-hispanica\.rah\.es|www\.treccani\.it|www\.dib\.ie|www\.boe\.es)\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote v17-20: the quoted passages appear in the cached pages', () => assert.deepEqual(missingPassages(Q), []));
