import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {IMAGE_VARIANTS} from '../src/data/imageVariants.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {PORTRAITS_WURTTEMBERG} from '../src/data/imagenesPersonasWurttemberg.js';
import {ENGLISH_PROFILE_PORTRAITS} from '../src/features/english/profilePortraits.js';
import {PORTRAITS_WURTTEMBERG_EN} from '../src/features/english/portraitsWurttemberg.js';
import SOURCES from '../scripts/assets/sources/portraits-wurttemberg.json' with {type: 'json'};
import {Q, PEOPLE, LINKS} from '../scripts/research/v14-07/spec.mjs';
import {missingPassages} from '../scripts/research/casas/lib.mjs';

// V14 · lote v14-07: the consorts of the house of Württemberg.
const LOTE = LOTES.find(lote => lote.nombre === 'v14-07-consortes-wurttemberg');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const HOUSE = PERSONAS.filter(p => p.dinastia === 'Württemberg');

test('lote v14-07: nobody of the house is left without a spouse, nor any child without a mother', () => {
  assert.deepEqual(HOUSE.filter(p => !p.conyuges?.length).map(p => p.id), []);
  assert.deepEqual(HOUSE.filter(p => p.padre && !p.madre).map(p => p.id), []);
});

test('lote v14-07: parents and spouses match in both directions', () => {
  assert.equal(PEOPLE.length, 27);
  for (const {id} of PEOPLE) for (const s of byId.get(id).conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  for (const l of LINKS) for (const k of ['padre', 'madre']) if (l.set?.[k]) assert.equal(byId.get(l.id)[k], l.set[k], `${l.id}.${k}`);
});

test('lote v14-07: every review cites a bilingual passage of the NDB, the ADB or MedLands', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 150, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/(fmg\.ac\/Projects\/MedLands|www\.deutsche-biographie\.de)\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote v14-07: the quoted passages appear in the cached pages', () => assert.deepEqual(missingPassages(Q), []));

test('lote v14-07: every portrait has bilingual credits, its file and its variants', () => {
  const ids = Object.keys(PORTRAITS_WURTTEMBERG);
  assert.deepEqual(Object.keys(PORTRAITS_WURTTEMBERG_EN), ids);
  assert.deepEqual(Object.keys(SOURCES), ids);
  for (const id of ids) {
    const es = PORTRAITS_WURTTEMBERG[id], en = PORTRAITS_WURTTEMBERG_EN[id];
    assert.ok(byId.has(id), id);
    assert.equal(IMAGENES_PERSONAS[id], es, id);
    assert.equal(ENGLISH_PROFILE_PORTRAITS[id], en, id);
    assert.ok(fs.existsSync(new URL(`../public${es.archivo}`, import.meta.url)), id);
    assert.ok(IMAGE_VARIANTS[es.archivo]?.variants.length, id);
    assert.equal(es.fuenteUrl, SOURCES[id].metadata);
    for (const field of ['obra', 'autor', 'fecha', 'tipo', 'alt']) assert.ok(es[field] && en[field], `${id}/${field}`);
    assert.equal(Boolean(es.nota), Boolean(en.nota), id);
  }
});
