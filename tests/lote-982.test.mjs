import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {Q, ART, PEOPLE, LINKS} from '../scripts/research/lote982/spec.mjs';

// V12 · lote 982: 18th-century parents missing from important profiles (Brunswick, Saxe-Gotha, Saxe-Coburg), from the NDB and ADB.
const LOTE = LOTES.find(lote => lote.nombre === '982-padres-siglo-xviii');
const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('lote 982: eight new parents, linked both ways to spouses and children', () => {
  assert.equal(PEOPLE.length, 8);
  for (const {id, persona} of PEOPLE) {
    assert.ok(byId.get(id), id);
    for (const s of persona.conyuges) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  }
  for (const l of LINKS) for (const [k, v] of Object.entries(l.set || {})) assert.equal(byId.get(l.id)[k], v, `${l.id}.${k}`);
  assert.equal(byId.get('KARLWILHFERDBRUNSWICK').padre, 'KARL1BRUN');
  assert.equal(byId.get('ERNST2SGA').madre, 'LUISEDOROTHEASM');
  assert.equal(byId.get('FRANZSCS').madre, 'SOPHANTSCS');
  assert.equal(byId.get('PHILCHARLPRU').padre, 'FREDWIL1PRU');
});

test('lote 982: every review cites a bilingual passage of the Deutsche Biographie', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 30, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/www\.deutsche-biographie\.de\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote 982: the quoted passages appear in the cached Deutsche Biographie pages', {skip: !fs.existsSync('.cache/v12-mod/KARL1BRUN.txt')}, () => {
  const norm = t => t.normalize('NFC').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
  for (const [key, [art, ...quotes]] of Object.entries(Q)) {
    const text = norm(fs.readFileSync(`.cache/v12-mod/${ART[art][0]}.txt`, 'utf8'));
    for (const q of quotes) assert.ok(text.includes(norm(q)), `${key}: ${q.slice(0, 60)}`);
  }
});
