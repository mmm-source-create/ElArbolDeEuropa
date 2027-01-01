import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {day, Q, PEOPLE, LINKS} from '../scripts/research/v17-08/spec.mjs';
import {missingPassages} from '../scripts/research/casas/lib.mjs';

// V17 · lote v17-08: daughters, younger sons and bastards of the two ducal houses of Burgundy.
const LOTE = LOTES.find(lote => lote.nombre === 'v17-08-capetos-borgona');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const fathers = id => { const line = []; for (let p = byId.get(id); p; p = byId.get(p.padre)) line.push(p.id); return line; };

test('lote v17-08: both ducal houses go back to Hugh Capet', () => {
  for (const id of ['CONSTANZABORG', 'ROBERTOBORGSICILIA', 'HELIABORGTRIPOLI', 'GUILLERMOCHALON', 'MATILDEBORGNEVERS', 'JUANTRISTAN', 'BEATRIZMONTREAL', 'LUISBORGTESALONICA', 'JUANHERLAER', 'MARIAELVERDINGE', 'MAXIMILIANOVEERE', 'HERMANFALLAIS']) assert.ok(fathers(id).includes('HUGOCAPETO'), id);
});

test('lote v17-08: people already in the tree gain the mother they were missing', () => {
  for (const [id, mother] of [['INESNEVERS', 'MATILDEBORGNEVERS'], ['GUILLERMO8MONTP', 'MATILDEBORGMONTPELLIER'], ['GUY2AUVERNIA', 'MATILDEBORGAUVERNIA'], ['LOUISNEVERS', 'YOLANDABORGNEVERS'], ['MARIELIMOGES', 'MARGARITABORGLIMOGES']]) assert.equal(byId.get(id).madre, mother, id);
});

test('lote v17-08: doubtful filiations are not recorded as facts', () => {
  assert.equal(byId.get('FLORINABORG').padre, undefined);
  for (const id of ['ROBERTOBORGSICILIA', 'SIMONBORG']) assert.equal(byId.get(id).madre, undefined, id);
});

test('lote v17-08: parents and spouses match in both directions', () => {
  assert.equal(PEOPLE.length, 102);
  for (const {id} of PEOPLE) for (const s of byId.get(id).conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  for (const l of LINKS) for (const k of ['padre', 'madre']) if (l.set?.[k]) assert.equal(byId.get(l.id)[k], l.set[k], `${l.id}.${k}`);
});

test('lote v17-08: every review cites a bilingual passage', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 300, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/(fmg\.ac\/Projects\/MedLands|www\.dbnl\.org\/tekst)\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote v17-08: the quoted passages appear in the cached pages', () => assert.deepEqual(missingPassages(Q), []));

test('lote v17-08: a date kept as a year reads as a year inside a biography', () => {
  assert.equal(day([1034], 0), '1034');
  assert.equal(day('1432', 1), '1432');
  assert.equal(day('1432-02-05', 0), '5 de febrero de 1432');
});
