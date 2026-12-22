import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {Q, QT, PAGE, DBI, PEOPLE, LINKS} from '../scripts/research/lote981/spec.mjs';

// V12 · lote 981: parents missing from important profiles (Ascanian margraves of Brandenburg, the Gonzaga, Bolesław IV, René II), from MedLands.
const LOTE = LOTES.find(lote => lote.nombre === '981-padres-fichas-importantes-3');
const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('lote 981: twenty-six new parents, linked both ways to spouses and children', () => {
  assert.equal(PEOPLE.length, 26);
  for (const {id, persona} of PEOPLE) {
    assert.ok(byId.get(id), id);
    for (const s of persona.conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  }
  for (const l of LINKS) for (const [k, v] of Object.entries(l.set || {})) assert.equal(byId.get(l.id)[k], v, `${l.id}.${k}`);
  assert.equal(byId.get('ALB2BRAND').padre, 'OTTO1BRAND');
  assert.equal(byId.get('OTTO5BRAND').madre, 'BEATRIZBOHBRAND');
  assert.equal(byId.get('FRAN2GONZAGA').madre, 'MARGARITABAVMANT');
  assert.equal(byId.get('RENATO2LORENA').padre, 'FERRYVAUDEMONT');
  assert.equal(byId.get('BORSOESTE').madre, 'STELLATOLOMEI');
  assert.equal(byId.get('SWIETOPELK2POM').madre, 'SWINISLAWAPOM');
  assert.equal(byId.get('CARLOS8SUE').padre, 'KNUTTORDSSONBONDE');
  assert.equal(byId.get('MURAD1OSM').padre, 'ORHANOSM');
  assert.equal(byId.get('MEHMED2OSM').madre, 'HUMAHATUNOSM');
  assert.equal(byId.get('MATIAS1HUN').padre, 'JUANHUNYADI');
  assert.equal(byId.get('JORGEPODE').madre, 'ANNAWARTENBERG');
  assert.equal(byId.get('HAAKON4NOR').madre, 'INGAVARTEIG');
  assert.ok(byId.get('HAAKON3NOR').amantes.includes('INGAVARTEIG'));
  assert.ok(byId.get('STELLATOLOMEI').amantes.includes('NICCOLO3ESTE') && byId.get('NICCOLO3ESTE').amantes.includes('STELLATOLOMEI'));
});

test('lote 981: every review cites a bilingual MedLands or DBI passage', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 40, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/(fmg\.ac\/Projects\/MedLands|www\.treccani\.it\/enciclopedia)\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote 981: the quoted passages appear in the cached MedLands pages', {skip: !fs.existsSync('.cache/v11-gob/fmg/BRANDENBURG_PRUSSIA.txt')}, () => {
  const norm = t => t.normalize('NFC').replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim();
  for (const [key, [page, ...quotes]] of Object.entries(Q)) {
    const text = norm(fs.readFileSync(`.cache/v11-gob/fmg/${PAGE[page][0]}.txt`, 'utf8'));
    for (const q of quotes) assert.ok(text.includes(norm(q)), `${key}: ${q.slice(0, 60)}`);
  }
  for (const [key, [art, ...quotes]] of Object.entries(QT)) {
    if (!fs.existsSync(`.cache/v12-trec/${art}.txt`)) continue;
    const text = norm(fs.readFileSync(`.cache/v12-trec/${art}.txt`, 'utf8'));
    for (const q of quotes) assert.ok(text.includes(norm(q)), `${key}: ${q.slice(0, 60)}`);
  }
});
