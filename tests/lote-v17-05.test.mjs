import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {Q, PEOPLE, LINKS} from '../scripts/research/v17-05/spec.mjs';
import {missingPassages} from '../scripts/research/casas/lib.mjs';

// V17 · lote v17-05: Longueville, Bourbon-Vendôme, Condé, Conti, Orléans, Penthièvre and the last Bourbons.
const LOTE = LOTES.find(lote => lote.nombre === 'v17-05-capetos-borbones');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const fathers = id => { const line = []; for (let p = byId.get(id); p; p = byId.get(p.padre)) line.push(p.id); return line; };
const rulers = territorio => PERSONAS.flatMap(p => (p.gobiernos || []).filter(g => g.territorio === territorio).map(g => ({id: p.id, ...g}))).sort((a, b) => a.desde - b.desde || a.hasta - b.hasta);

test('lote v17-05: every branch goes back to Hugh Capet', () => {
  for (const id of ['CARLOSPARISLONG', 'MARIANEMOURS1625', 'GRANCONDE', 'ENGHIEN1804', 'ULTIMOCONTI', 'LUISJOSEVENDOME', 'GRANMADEMOISELLE', 'LUISFELIPE1FRA', 'PRINCIPELAMBALLE', 'CONDEEU1701', 'CARLOS10FRA', 'LUIS17FRA']) assert.ok(fathers(id).includes('HUGOCAPETO'), id);
});

test('lote v17-05: France has a king until 1848 and Louis XVII never reigns', () => {
  assert.deepEqual(rulers('Francia').slice(-3).map(g => [g.id, g.desde, g.hasta]).filter(([id]) => id !== 'LUIS18FRA'), [['CARLOS10FRA', 1824, 1830], ['LUISFELIPE1FRA', 1830, 1848]]);
  assert.deepEqual(byId.get('LUIS17FRA').gobiernos, []);
});

test('lote v17-05: Orléans and Vendôme pass from father to son without a gap', () => {
  const line = (territorio, from) => rulers(territorio).filter(g => g.desde >= from).map(g => [g.id, g.desde, g.hasta]);
  assert.deepEqual(line('Orleans', 1701), [['FELIPE2ORLEANS', 1701, 1723], ['LUISORLEANS1703', 1723, 1752], ['LUISFELIPEORL', 1752, 1785], ['FELIPEIGUALDAD', 1785, 1792]]);
  assert.deepEqual(line('Vendôme', 1598), [['CESARVENDOME', 1598, 1665], ['LUISVENDOME1612', 1665, 1669], ['LUISJOSEVENDOME', 1669, 1712]]);
});

test('lote v17-05: parents and spouses match in both directions', () => {
  assert.equal(PEOPLE.length, 121);
  for (const {id} of PEOPLE) for (const s of byId.get(id).conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  for (const l of LINKS) for (const k of ['padre', 'madre']) if (l.set?.[k]) assert.equal(byId.get(l.id)[k], l.set[k], `${l.id}.${k}`);
});

test('lote v17-05: French dates after 1582 are Gregorian', () => {
  for (const {id} of PEOPLE) for (const [f, c] of [['nacFecha', 'calendarioNac'], ['muerFecha', 'calendarioMuer']]) {
    const p = byId.get(id);
    if (p[f] >= '1582-12-20') assert.equal(p[c], 'gregoriano', `${id}.${f}`);
  }
});

test('lote v17-05: every review cites a bilingual passage of MedLands', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 500, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/fmg\.ac\/Projects\/MedLands\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote v17-05: the quoted passages appear in the cached pages', () => assert.deepEqual(missingPassages(Q), []));
