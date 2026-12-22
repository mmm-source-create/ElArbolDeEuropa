import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PORTRAITS_V12} from '../src/data/imagenesPersonasV12.js';
import {PORTRAITS_V12_EN} from '../src/features/english/portraitsV12.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {ENGLISH_PROFILE_PORTRAITS} from '../src/features/english/profilePortraits.js';
import {IMAGE_VARIANTS} from '../src/data/imageVariants.js';
import {PERSONAS} from '../src/data/personas.js';
import SOURCES from '../scripts/assets/sources/portraits-v12.json' with {type: 'json'};

test('V12: 21 retratos con créditos en español e inglés, archivo y variantes', () => {
  const ids = Object.keys(PORTRAITS_V12);
  assert.equal(ids.length, 21);
  assert.deepEqual(Object.keys(PORTRAITS_V12_EN).sort(), [...ids].sort());
  assert.deepEqual(Object.keys(SOURCES).sort(), [...ids].sort());
  const people = new Set(PERSONAS.map(p => p.id));
  for (const id of ids) {
    const es = PORTRAITS_V12[id], en = PORTRAITS_V12_EN[id];
    assert(people.has(id), id);
    assert.equal(IMAGENES_PERSONAS[id], es, id);
    assert.equal(ENGLISH_PROFILE_PORTRAITS[id], en, id);
    assert.equal(es.archivo, `/personas-img/${id}_V12.webp`);
    assert(fs.existsSync(new URL(`../public${es.archivo}`, import.meta.url)), id);
    assert(IMAGE_VARIANTS[es.archivo]?.variants.length, id);
    assert(es.obra && es.autor && es.fecha && es.tipo && es.alt, id);
    assert(en.obra && en.autor && en.fecha && en.tipo && en.alt, id);
    assert.match(es.fuenteUrl, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    assert.equal(es.fuenteUrl, SOURCES[id].metadata);
    assert.equal(es.derechos, 'Dominio público');
    assert.equal(Boolean(es.nota), Boolean(en.nota), id);
  }
});

test('V12: las láminas dicen que no son retratos del natural', () => {
  for (const id of Object.keys(PORTRAITS_V12)) {
    assert.match(PORTRAITS_V12[id].nota, /no es un retrato del natural|imagen idealizada/, id);
    assert.match(PORTRAITS_V12_EN[id].nota, /not a portrait from life|idealised image/, id);
  }
});
