import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {Q, PEOPLE, LINKS} from '../scripts/research/lote976/spec.mjs';
import {missingPassages} from '../scripts/research/casas/lib.mjs';

// Lote 976: the house of Oldenburg from Egilmar I to the grand dukes, the Beck line and Frederick VII.
const LOTE = LOTES.find(lote => lote.nombre === '976-casa-oldemburgo');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const line = id => { const out = []; for (let p = byId.get(id); p; p = byId.get(p.padre)) out.push(p.id); return out; };

test('lote 976: Oldenburg has a ruler from 1091 to 1900, except in the two documented gaps', () => {
  const reigns = PERSONAS.flatMap(p => (p.gobiernos || []).filter(g => g.territorio === 'Oldemburgo' && g.condicion === 'efectivo').map(g => ({id: p.id, ...g}))).sort((a, b) => a.desde - b.desde || a.hasta - b.hasta);
  assert.equal(reigns[0].id, 'EGILMAR1OLD');
  const gaps = [];
  let end = reigns[0].hasta;
  for (const g of reigns.slice(1)) { if (g.desde > end) gaps.push([end, g.desde]); end = Math.max(end, g.hasta); }
  // 1315–1331 and 1420–1423 lack a sourced head; in 1811–1813 the duchy was annexed by France.
  assert.deepEqual(gaps, [[1315, 1331], [1420, 1423], [1811, 1813]]);
  assert.equal(end, 1900);
});

test('lote 976: Danish kings, grand dukes and the Beck line go back to Egilmar I', () => {
  for (const id of ['FRED7DEN', 'PEDRO2OLD', 'GUILLERMOOLD', 'ANTONGUNTHEROLD', 'FEDGUILLERMOBECK']) assert.equal(line(id).at(-1), 'EGILMAR1OLD', id);
  for (const {id} of PEOPLE) for (const s of byId.get(id).conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  for (const l of LINKS) for (const k of ['padre', 'madre']) if (l.set?.[k]) assert.equal(byId.get(l.id)[k], l.set[k], `${l.id}.${k}`);
});

test('lote 976: every review cites a bilingual passage of the NDB or MedLands', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 220, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/(fmg\.ac\/Projects\/MedLands|www\.deutsche-biographie\.de)\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote 976: the quoted passages appear in the cached pages', () => assert.deepEqual(missingPassages(Q), []));
