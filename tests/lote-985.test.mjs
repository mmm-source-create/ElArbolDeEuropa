import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {Q, PAGE, PEOPLE, LINKS} from '../scripts/research/lote985/spec.mjs';

// V12 · lote 985: parents missing from important profiles (Barbarossa, Valdemar I, Bolko I, the Brunswick dukes), from MedLands.
const LOTE = LOTES.find(lote => lote.nombre === '985-padres-fichas-importantes');
const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('lote 985: eleven new parents, linked both ways to spouses and children', () => {
  assert.equal(PEOPLE.length, 11);
  for (const {id, persona} of PEOPLE) {
    assert.ok(byId.get(id), id);
    for (const s of persona.conyuges) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  }
  for (const l of LINKS) for (const [k, v] of Object.entries(l.set || {})) assert.equal(byId.get(l.id)[k], v, `${l.id}.${k}`);
  assert.equal(byId.get('FED1BARBARROJA').padre, 'FEDERICO2SUABIA');
  assert.equal(byId.get('VALDEMAR1DEN').madre, 'INGEBORGKIEV');
  assert.equal(byId.get('GUILL1BRUN').madre, 'SOFIAPOMBRUN');
  assert.equal(byId.get('SOFIABRANDBRUN').padre, 'ENRIQUE1BRAND');
});

test('lote 985: every review cites a bilingual MedLands passage', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 40, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/fmg\.ac\/Projects\/MedLands\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote 985: the quoted passages appear in the cached MedLands pages', {skip: !fs.existsSync('.cache/v11-gob/fmg/SWABIA.txt')}, () => {
  const norm = t => t.replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim();
  for (const [key, [page, ...quotes]] of Object.entries(Q)) {
    const text = norm(fs.readFileSync(`.cache/v11-gob/fmg/${PAGE[page][0]}.txt`, 'utf8'));
    for (const q of quotes) assert.ok(text.includes(norm(q)), `${key}: ${q.slice(0, 60)}`);
  }
});
