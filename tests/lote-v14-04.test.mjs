import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {Q, PAGE, PEOPLE, LINKS} from '../scripts/research/v14-04/spec.mjs';

// V12 · lote v14-04: parents missing from important profiles (Charles I of Baden, Charles Theodore, Ezzelino III da Romano), from MedLands.
const LOTE = LOTES.find(lote => lote.nombre === 'v14-04-padres-fichas-importantes');
const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('lote v14-04: five new mothers, linked both ways to spouses and children', () => {
  assert.equal(PEOPLE.length, 5);
  for (const {id, persona} of PEOPLE) {
    assert.ok(byId.get(id), id);
    for (const s of persona.conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  }
  for (const l of LINKS) for (const [k, v] of Object.entries(l.set || {})) assert.equal(byId.get(l.id)[k], v, `${l.id}.${k}`);
  assert.equal(byId.get('YURI2VLAD').madre, 'MARIAOSETIA');
  assert.equal(byId.get('ALEKSANDRTVER').madre, 'ANNAKASHIN');
  assert.equal(byId.get('ANNAKASHIN').padre, 'DMITRIROSTOV');
  assert.equal(byId.get('GLEBBELOOZERO').madre, 'MARIACHERNIGOV');
});

test('lote v14-04: every review cites a bilingual MedLands passage', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 15, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/fmg\.ac\/Projects\/MedLands\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote v14-04: the quoted passages appear in the cached MedLands pages', {skip: !fs.existsSync('.cache/v11-gob/fmg/BRANDENBURG_PRUSSIA.txt')}, () => {
  const norm = t => t.normalize('NFC').replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim();
  for (const [key, [page, ...quotes]] of Object.entries(Q)) {
    const text = norm(fs.readFileSync(`.cache/v11-gob/fmg/${PAGE[page][0]}.txt`, 'utf8'));
    for (const q of quotes) assert.ok(text.includes(norm(q)), `${key}: ${q.slice(0, 60)}`);
  }
});
