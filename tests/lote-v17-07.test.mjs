import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {Q, PEOPLE, LINKS} from '../scripts/research/v17-07/spec.mjs';
import {missingPassages} from '../scripts/research/casas/lib.mjs';

// V17 · lote v17-07: infantes, consorts and legitimated children of the royal house of Portugal.
const LOTE = LOTES.find(lote => lote.nombre === 'v17-07-capetos-portugal');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const fathers = id => { const line = []; for (let p = byId.get(id); p; p = byId.get(p.padre)) line.push(p.id); return line; };
const children = id => PERSONAS.filter(p => p.padre === id || p.madre === id).map(p => p.id).sort();

test('lote v17-07: Burgundy, Aviz and Braganza go back to Hugh Capet', () => {
  for (const id of ['URRACAENRIQUEZPORT', 'FERNANDOFLANDES', 'MARTINGILALB', 'PEDROBARCELOS', 'ENRIQUENAVEGANTE', 'FERNANDOINFSANTO', 'JAIMECARDPORT', 'ANTONIOCRATO', 'MAURICIALEONORPORT', 'DIONISLEMOS', 'CATALINABRAGING', 'MARIAISABELBRAG', 'GABRIELBORBON', 'PEDROCARLOSBORBON']) assert.ok(fathers(id).includes('HUGOCAPETO'), id);
});

test('lote v17-07: people already in the tree gain the parents they were missing', () => {
  for (const id of ['SANCHO2PORT', 'ALF3POR']) assert.equal(byId.get(id).madre, 'URRACACASTPORT', id);
  assert.equal(byId.get('ISABELDELENCASTREBRAG').padre, 'DIONISLEMOS');
  assert.equal(byId.get('ISABELDELENCASTREBRAG').madre, 'BEATRIZLEMOS');
  assert.deepEqual(byId.get('CARLOS2ING').conyuges, ['CATALINABRAGING']);
});

test('lote v17-07: Flanders, Hainaut, Urgell and the rival reign of 1580', () => {
  const at = (territorio, year) => PERSONAS.filter(p => (p.gobiernos || []).some(g => g.territorio === territorio && g.desde <= year && g.hasta > year)).map(p => p.id).sort();
  for (const t of ['Flandes', 'Henao']) assert.deepEqual(at(t, 1220), ['FERNANDOFLANDES', 'JUANAFLANDESCOND'], t);
  assert.deepEqual(at('Urgel', 1230), ['AUREMBIAIXURGEL', 'PEDROURGELMALLORCA']);
  assert.equal(byId.get('ANTONIOCRATO').gobiernos[0].condicion, 'rival');
});

test('lote v17-07: parents and spouses match in both directions', () => {
  assert.equal(PEOPLE.length, 140);
  for (const {id} of PEOPLE) for (const s of byId.get(id).conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  for (const l of LINKS) for (const k of ['padre', 'madre']) if (l.set?.[k]) assert.equal(byId.get(l.id)[k], l.set[k], `${l.id}.${k}`);
});

test('lote v17-07: Catholic dates after October 1582 are Gregorian', () => {
  for (const {id} of PEOPLE) for (const [f, c] of [['nacFecha', 'calendarioNac'], ['muerFecha', 'calendarioMuer']]) {
    const p = byId.get(id);
    if (p[f] >= '1582-10-15') assert.equal(p[c], 'gregoriano', `${id}.${f}`);
  }
});

test('lote v17-07: every review cites a bilingual passage of MedLands or the Real Academia de la Historia', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 500, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/(fmg\.ac\/Projects\/MedLands|historia-hispanica\.rah\.es\/biografias)\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote v17-07: the quoted passages appear in the cached pages', () => assert.deepEqual(missingPassages(Q), []));
