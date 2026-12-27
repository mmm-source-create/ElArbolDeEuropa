import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {Q, PAGE, PEOPLE, LINKS} from '../scripts/research/v14-05/spec.mjs';

// V14 · lote v14-05: mothers missing from important Nassau profiles (Weilburg, Saarbrücken, Usingen), from MedLands.
const LOTE = LOTES.find(lote => lote.nombre === 'v14-05-padres-fichas-importantes');
const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('lote v14-05: eight new mothers, linked both ways to spouses and children', () => {
  assert.equal(PEOPLE.length, 8);
  for (const {id, persona} of PEOPLE) {
    assert.ok(byId.get(id), id);
    for (const s of persona.conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  }
  for (const l of LINKS) for (const [k, v] of Object.entries(l.set || {})) assert.equal(byId.get(l.id)[k], v, `${l.id}.${k}`);
  assert.equal(byId.get('WALRADUSINGEN').madre, 'ANNAAMALIEBADEN');
  assert.equal(byId.get('ANNAAMALIEBADEN').padre, 'GEORGEFREDBADEN');
  assert.equal(byId.get('FRIEDRICHAUGUSTUSINGEN').madre, 'CHRISTIANEWILHEIS');
  assert.equal(byId.get('KARLCHRISTIANWEILBURG').madre, 'AUGUSTEFRIEDERIKENASSAU');
});

test('lote v14-05: every review cites a bilingual MedLands passage', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 40, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/fmg\.ac\/Projects\/MedLands\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote v14-05: the quoted passages appear in the cached MedLands pages', {skip: !fs.existsSync('.cache/v11-gob/fmg/BRANDENBURG_PRUSSIA.txt')}, () => {
  const norm = t => t.normalize('NFC').replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim();
  for (const [key, [page, ...quotes]] of Object.entries(Q)) {
    const text = norm(fs.readFileSync(`.cache/v11-gob/fmg/${PAGE[page][0]}.txt`, 'utf8'));
    for (const q of quotes) assert.ok(text.includes(norm(q)), `${key}: ${q.slice(0, 60)}`);
  }
});
