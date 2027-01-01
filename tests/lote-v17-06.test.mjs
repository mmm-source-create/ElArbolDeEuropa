import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {Q, PEOPLE, LINKS} from '../scripts/research/v17-06/spec.mjs';
import {missingPassages} from '../scripts/research/casas/lib.mjs';

// V17 · lote v17-06: the younger Bourbons (La Marche, Carency, Montpensier, La Roche-sur-Yon) and the Cleves dukes of Nevers.
const LOTE = LOTES.find(lote => lote.nombre === 'v17-06-capetos-borbones-menores');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const fathers = id => { const line = []; for (let p = byId.get(id); p; p = byId.get(p.padre)) line.push(p.id); return line; };
const children = id => PERSONAS.filter(p => p.padre === id || p.madre === id).map(p => p.id).sort();

test('lote v17-06: every Bourbon branch goes back to Hugh Capet', () => {
  for (const id of ['BLANCABORBCAST', 'JAIMEPREAUX2', 'PEDROCARENCY', 'PEDROBUSSET', 'ENRMONTPENSIER', 'MARIAMONTPENSIER', 'ENRBEAUPREAU', 'CHARLOTTEBOURBONORANGE', 'MARIABORBONSOISSONS', 'ABATEBORBON', 'ABADESACHELLES', 'MADEMOISELLESENS']) assert.ok(fathers(id).includes('HUGOCAPETO'), id);
});

test('lote v17-06: the Nevers inheritance joins Cleves, Gonzaga, Guise and Condé', () => {
  assert.deepEqual(fathers('ENRIQUETACLEVES').slice(0, 5), ['ENRIQUETACLEVES', 'FRAN1NEVERS', 'CARLOSNEVERS1521', 'ENGELBERTOCLEVES', 'JOHN1CLEVES']);
  assert.deepEqual(children('FRAN1NEVERS'), ['CATALINACLEVESGUISA', 'ENRIQUETACLEVES', 'FRAN2NEVERS', 'JACOBONEVERS', 'MARIACLEVESCONDE']);
  assert.equal(byId.get('CARLOS1GONZAGANEVERS').madre, 'ENRIQUETACLEVES');
  assert.equal(byId.get('LUISAMARGGUISA').madre, 'CATALINACLEVESGUISA');
});

test('lote v17-06: parents and spouses match in both directions', () => {
  assert.equal(PEOPLE.length, 94);
  for (const {id} of PEOPLE) for (const s of byId.get(id).conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  for (const l of LINKS) for (const k of ['padre', 'madre']) if (l.set?.[k]) assert.equal(byId.get(l.id)[k], l.set[k], `${l.id}.${k}`);
});

test('lote v17-06: «Blanca de Borbón» names only the queen of Castile', () => {
  assert.deepEqual(PERSONAS.filter(p => [p.nombre, ...(p.aliases || [])].includes('Blanca de Borbón')).map(p => p.id), ['BLANCABORBCAST']);
});

test('lote v17-06: French dates after 1582 are Gregorian', () => {
  for (const {id} of PEOPLE) for (const [f, c] of [['nacFecha', 'calendarioNac'], ['muerFecha', 'calendarioMuer']]) {
    const p = byId.get(id);
    if (p[f] >= '1582-12-20') assert.equal(p[c], 'gregoriano', `${id}.${f}`);
  }
});

test('lote v17-06: every review cites a bilingual passage of MedLands', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 370, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/fmg\.ac\/Projects\/MedLands\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote v17-06: the quoted passages appear in the cached pages', () => assert.deepEqual(missingPassages(Q), []));
