import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {Q, PEOPLE, LINKS} from '../scripts/research/lote978/spec.mjs';
import {missingPassages} from '../scripts/research/casas/lib.mjs';

// Lote 978: the house of Barcelona from Wilfred the Hairy to Ramon Berenguer IV, with Petronilla and the counts of Provence.
const LOTE = LOTES.find(lote => lote.nombre === '978-casa-barcelona');
const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('lote 978: the counts of Barcelona run without a gap from 878 to Alfonso II', () => {
  const reigns = PERSONAS.flatMap(p => (p.gobiernos || []).filter(g => g.territorio === 'Condado de Barcelona' && g.clase === 'condado' && g.desde < 1196).map(g => ({id: p.id, ...g}))).sort((a, b) => a.desde - b.desde || a.hasta - b.hasta);
  assert.equal(reigns[0].id, 'WIFREDO1BAR');
  let end = reigns[0].hasta;
  for (const g of reigns.slice(1)) { assert.ok(g.desde <= end, `${g.id} starts in ${g.desde}, after ${end}`); end = Math.max(end, g.hasta); }
  assert.equal(end, 1196);
});

test('lote 978: the male line and the reciprocal links are complete', () => {
  const line = [];
  for (let id = 'ALF2AR'; id; id = byId.get(id).padre) line.push(id);
  assert.deepEqual(line, ['ALF2AR', 'RAMONBERENGUER4BAR', 'RAMONBERENGUER3BAR', 'RAMONBERENGUER2BAR', 'RAMONBERENGUER1BAR', 'BERENGUERRAMON1BAR', 'RAMONBORRELLBAR', 'BORRELL2BAR', 'SUNERBAR', 'WIFREDO1BAR']);
  for (const {id} of PEOPLE) for (const s of byId.get(id).conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  for (const l of LINKS) for (const k of ['padre', 'madre']) if (l.set?.[k]) assert.equal(byId.get(l.id)[k], l.set[k], `${l.id}.${k}`);
});

test('lote 978: every review cites a bilingual passage of the academy or MedLands', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 130, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/(fmg\.ac\/Projects\/MedLands|historia-hispanica\.rah\.es\/biografias)\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote 978: the quoted passages appear in the cached pages', () => assert.deepEqual(missingPassages(Q), []));
