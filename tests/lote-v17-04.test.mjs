import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {TERRITORIOS} from '../src/data/territorios.js';
import {Q, PEOPLE, LINKS} from '../scripts/research/v17-04/spec.mjs';
import {missingPassages} from '../scripts/research/casas/lib.mjs';

// V17 · lote v17-04: Dreux, Brittany, Artois, Évreux, Alençon, Valois, Anjou and Nevers.
const LOTE = LOTES.find(lote => lote.nombre === 'v17-04-capetos-ramas');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const fathers = id => { const line = []; for (let p = byId.get(id); p; p = byId.get(p.padre)) line.push(p.id); return line; };

test('lote v17-04: every branch goes back to Hugh Capet', () => {
  for (const id of ['JUANA1DREUX', 'CARLOSARTOISEU', 'LUISETAMPES', 'PEDRONAVMORTAIN', 'CHARLES4ALENCON', 'ANNAALENCONMON', 'CARLOSORLANDO', 'CARLOS5ANJOU', 'ISABELNEVERSCLEV', 'MARGARITABRET']) assert.ok(fathers(id).includes('HUGOCAPETO'), id);
});

test('lote v17-04: Dreux and Alençon have no gap between their counts', () => {
  for (const [territorio, desde, hasta] of [['Dreux', 1137, 1354], ['Alençon', 1326, 1474]]) {
    const terms = PERSONAS.flatMap(p => (p.gobiernos || []).filter(g => g.territorio === territorio)).sort((a, b) => a.desde - b.desde).filter(g => g.desde < hasta);
    assert.equal(terms[0].desde, desde);
    for (let i = 1; i < terms.length; i++) assert.ok(terms[i].desde - terms[i - 1].hasta <= 1, `${territorio} ${terms[i].desde}`);
    assert.ok(terms.at(-1).hasta >= hasta);
  }
});

test('lote v17-04: Alençon is a county until 1414 and a duchy from 1415', () => {
  assert.equal(TERRITORIOS['Alençon'].clase, 'ducado');
  assert.deepEqual(TERRITORIOS['Alençon'].etapas, [{desde: 1326, hasta: 1414, clase: 'condado'}]);
  assert.deepEqual(byId.get('JOHN1ALENCON').gobiernos.map(g => g.titulo), ['Conde', 'Duque']);
});

test('lote v17-04: parents and spouses match in both directions', () => {
  assert.equal(PEOPLE.length, 68);
  for (const {id} of PEOPLE) for (const s of byId.get(id).conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  for (const l of LINKS) for (const k of ['padre', 'madre']) if (l.set?.[k]) assert.equal(byId.get(l.id)[k], l.set[k], `${l.id}.${k}`);
});

test('lote v17-04: every review cites a bilingual passage of MedLands', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 300, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/fmg\.ac\/Projects\/MedLands\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote v17-04: the quoted passages appear in the cached pages', () => assert.deepEqual(missingPassages(Q), []));
