import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {Q, PEOPLE, LINKS} from '../scripts/research/lote972/spec.mjs';
import {missingPassages} from '../scripts/research/casas/lib.mjs';

// Lote 972: the house of Wettin, from Timo to the kings of Saxony and the Ernestine dukes.
const LOTE = LOTES.find(lote => lote.nombre === '972-casa-wettin');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const line = id => { const out = []; for (let p = byId.get(id); p; p = byId.get(p.padre)) out.push(p.id); return out; };

test('lote 972: the kings of Saxony, the grand dukes and Prince Albert go back to Thimo of Wettin', () => {
  for (const id of ['ALBERTO1SAJ', 'CARALEXWEIM', 'ALBERTOCONSORTE', 'JORGE2MEI', 'ERNFED3HBH', 'FRANZJOSIASSCS']) assert.equal(line(id).at(-1), 'TIMOWETTIN', id);
});

test('lote 972: Weimar is ruled by grand dukes from 1828 and Saxony has kings up to 1902', () => {
  const last = id => byId.get(id).gobiernos.at(-1);
  assert.equal(last('CARFEDWEIM').titulo, 'Gran duque');
  assert.equal(last('CARFEDWEIM').hasta, last('CARALEXWEIM').desde);
  const kings = ['ANTONIO1SAJ', 'FEDAUG2SAJ', 'JUAN1SAJ', 'ALBERTO1SAJ'].map(last);
  for (let i = 1; i < kings.length; i++) assert.equal(kings[i].desde, kings[i - 1].hasta);
  assert.equal(kings.at(-1).hasta, 1902);
});

test('lote 972: parents and spouses match in both directions', () => {
  for (const {id} of PEOPLE) for (const s of byId.get(id).conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  for (const l of LINKS) for (const k of ['padre', 'madre']) if (l.set?.[k]) assert.equal(byId.get(l.id)[k], l.set[k], `${l.id}.${k}`);
});

test('lote 972: every review cites a bilingual passage of the NDB or MedLands', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 350, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/(fmg\.ac\/Projects\/MedLands|www\.deutsche-biographie\.de)\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote 972: the quoted passages appear in the cached pages', () => assert.deepEqual(missingPassages(Q), []));
