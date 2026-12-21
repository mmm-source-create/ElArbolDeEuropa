import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PORTRAITS_V11B} from '../src/data/imagenesPersonasV11b.js';
import {PORTRAITS_V11B_EN} from '../src/features/english/portraitsV11b.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {ENGLISH_PROFILE_PORTRAITS} from '../src/features/english/profilePortraits.js';
import {IMAGE_VARIANTS} from '../src/data/imageVariants.js';
import {PERSONAS} from '../src/data/personas.js';
import SOURCES from '../scripts/assets/sources/portraits-v11b.json' with {type: 'json'};

test('V11 (segunda ronda): 62 retratos con créditos en español e inglés, archivo y variantes', () => {
  const ids = Object.keys(PORTRAITS_V11B);
  assert.equal(ids.length, 62);
  assert.deepEqual(Object.keys(PORTRAITS_V11B_EN).sort(), [...ids].sort());
  assert.deepEqual(Object.keys(SOURCES).sort(), [...ids].sort());
  const people = new Set(PERSONAS.map(p => p.id));
  for (const id of ids) {
    const es = PORTRAITS_V11B[id], en = PORTRAITS_V11B_EN[id];
    assert(people.has(id), id);
    assert.equal(IMAGENES_PERSONAS[id], es, id);
    assert.equal(ENGLISH_PROFILE_PORTRAITS[id], en, id);
    assert.equal(es.archivo, `/personas-img/${id}_V11B.webp`);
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

test('V11 (segunda ronda): las atribuciones discutidas lo dicen', () => {
  assert.match(PORTRAITS_V11B.CARLOS3SAB.nota, /discutida/);
  assert.match(PORTRAITS_V11B_EN.MARIAAMALIAPARMA.nota, /disputed/);
  assert.match(PORTRAITS_V11B.INESPRAGA.nota, /tradicional/);
});
