import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {Q, PEOPLE, LINKS} from '../scripts/research/lote984/spec.mjs';

// V12 · lote 984: mothers missing from important profiles (dukes of Lorraine, Louis VII, Jogaila), from MedLands.
const LOTE = LOTES.find(lote => lote.nombre === '984-madres-fichas-importantes');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const PAGES = {LOR: 'LORRAINE', CAP: 'CAPET', LIT: 'LITHUANIA'};

test('lote 984: eleven new mothers, linked both ways to husbands and children', () => {
  assert.equal(PEOPLE.length, 11);
  for (const {id, persona} of PEOPLE) {
    const p = byId.get(id);
    assert.ok(p, id);
    for (const s of persona.conyuges) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  }
  for (const l of LINKS.filter(l => l.set?.madre)) assert.equal(byId.get(l.id).madre, l.set.madre, l.id);
  assert.equal(byId.get('LADI2').madre, 'ULIANATVER');
  assert.equal(byId.get('LUIS7FRA').madre, 'ADELAIDAMAURIENNE');
  assert.equal(byId.get('FRANCISCO1LORENA').madre, 'RENATABORBON');
});

test('lote 984: every review cites a bilingual MedLands passage', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 50, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/fmg\.ac\/Projects\/MedLands\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote 984: the quoted passages appear in the cached MedLands pages', {skip: !fs.existsSync('.cache/v11-gob/fmg/LORRAINE.txt')}, () => {
  const norm = t => t.replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim();
  for (const [key, [page, ...quotes]] of Object.entries(Q)) {
    const text = norm(fs.readFileSync(`.cache/v11-gob/fmg/${PAGES[page]}.txt`, 'utf8'));
    for (const q of quotes) assert.ok(text.includes(norm(q)), `${key}: ${q.slice(0, 60)}`);
  }
});
