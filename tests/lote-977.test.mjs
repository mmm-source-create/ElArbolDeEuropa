import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {Q, PEOPLE, LINKS} from '../scripts/research/lote977/spec.mjs';
import {missingPassages} from '../scripts/research/casas/lib.mjs';

// Lote 977: the house of Savoy from Humbert Whitehand, the Achaea branch in Piedmont and Victor Emmanuel II.
const LOTE = LOTES.find(lote => lote.nombre === '977-casa-saboya');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const reigns = (territorio, desde, hasta) => PERSONAS.flatMap(p => (p.gobiernos || []).filter(g => g.territorio === territorio && g.clase !== 'regencia' && g.desde >= desde && g.desde < hasta).map(g => ({id: p.id, ...g}))).sort((a, b) => a.desde - b.desde || a.hasta - b.hasta);

test('lote 977: Savoy has a ruler from 1032 to 1675 and Piedmont from 1259 to 1418', () => {
  for (const [territorio, desde, hasta, first] of [['Saboya', 1032, 1675, 'HUMBERTO1SAB'], ['Piamonte', 1259, 1418, 'TOMAS3SAB']]) {
    const list = reigns(territorio, desde, hasta);
    assert.equal(list[0].id, first);
    let end = list[0].hasta;
    for (const g of list.slice(1)) { assert.ok(g.desde <= end + (g.id === 'FELIPEACAYA' ? 12 : 1), `${g.id} starts in ${g.desde}, after ${end}`); end = Math.max(end, g.hasta); }
    assert.ok(end >= hasta, `${territorio}: ${end}`);
  }
});

test('lote 977: the male line goes back from the kings of Italy to Humbert Whitehand', () => {
  const line = [];
  for (let id = 'VICTOREMANUEL2SAB'; id; id = byId.get(id).padre) line.push(id);
  assert.equal(line.at(-1), 'HUMBERTO1SAB');
  assert.deepEqual(line.slice(-7), ['TOMAS1SAB', 'HUMBERTO3SAB', 'AMEDEO3SAB', 'HUMBERTO2SAB', 'AMEDEO2SAB', 'ODDONESAB', 'HUMBERTO1SAB']);
  for (const {id} of PEOPLE) for (const s of byId.get(id).conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  for (const l of LINKS) for (const k of ['padre', 'madre']) if (l.set?.[k]) assert.equal(byId.get(l.id)[k], l.set[k], `${l.id}.${k}`);
});

test('lote 977: every review cites a bilingual passage of the DBI or MedLands', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 140, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/(fmg\.ac\/Projects\/MedLands|www\.treccani\.it\/enciclopedia)\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote 977: the quoted passages appear in the cached pages', () => assert.deepEqual(missingPassages(Q), []));
