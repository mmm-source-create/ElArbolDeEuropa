import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {Q, PEOPLE, LINKS} from '../scripts/research/lote973/spec.mjs';
import {missingPassages} from '../scripts/research/casas/lib.mjs';

// Lote 973: the house of Hohenzollern, from the burgraves of Nuremberg to Frederick III.
const LOTE = LOTES.find(lote => lote.nombre === '973-casa-hohenzollern');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const line = id => { const out = []; for (let p = byId.get(id); p; p = byId.get(p.padre)) out.push(p.id); return out; };
const reigns = territorio => PERSONAS.flatMap(p => (p.gobiernos || []).filter(g => g.territorio === territorio && ['efectivo', 'regencia'].includes(g.condicion)).map(g => ({id: p.id, ...g}))).sort((a, b) => a.desde - b.desde || a.hasta - b.hasta);

test('lote 973: emperors and Franconian margraves go back to the first burgrave of Nuremberg', () => {
  for (const id of ['FEDERICO3PRU', 'FREDWIL1PRU', 'KARLALEXANSB', 'FEDCRISBAY', 'CAROLINEANSB', 'ALBERTOALCIB']) assert.equal(line(id).at(-1), 'FEDERICO1NUR', id);
});

test('lote 973: Ansbach and Bayreuth have a margrave without gaps until 1791', () => {
  for (const [first, ...rest] of [reigns('Ansbach'), reigns('Bayreuth-Kulmbach')]) {
    let end = first.hasta;
    for (const g of rest) { assert.ok(g.desde <= end, `${g.id} ${g.desde} > ${end}`); end = Math.max(end, g.hasta); }
    assert.ok(end >= 1791);
  }
});

test('lote 973: the German Empire of 1871 has emperors, not kings of the Romans', () => {
  for (const id of ['WILHELM1PRU', 'FEDERICO3PRU']) { const g = byId.get(id).gobiernos.find(g => g.territorio === 'Alemania'); assert.equal(g.titulo, 'Emperador'); assert.equal(g.clase, 'imperio'); }
});

test('lote 973: parents and spouses match in both directions', () => {
  for (const {id} of PEOPLE) for (const s of byId.get(id).conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  for (const l of LINKS) for (const k of ['padre', 'madre']) if (l.set?.[k]) assert.equal(byId.get(l.id)[k], l.set[k], `${l.id}.${k}`);
});

test('lote 973: every review cites a bilingual passage of the NDB or MedLands', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 250, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/(fmg\.ac\/Projects\/MedLands|www\.deutsche-biographie\.de)\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote 973: the quoted passages appear in the cached pages', () => assert.deepEqual(missingPassages(Q), []));
