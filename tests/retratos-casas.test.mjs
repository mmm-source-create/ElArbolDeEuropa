import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PORTRAITS_CASAS} from '../src/data/imagenesPersonasCasas.js';
import {PORTRAITS_CASAS_EN} from '../src/features/english/portraitsCasas.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {ENGLISH_PROFILE_PORTRAITS} from '../src/features/english/profilePortraits.js';
import {IMAGE_VARIANTS} from '../src/data/imageVariants.js';
import {PERSONAS} from '../src/data/personas.js';
import SOURCES from '../scripts/assets/sources/portraits-casas.json' with {type: 'json'};

test('five houses: every portrait has bilingual credits, its file and its variants', () => {
  const ids = Object.keys(PORTRAITS_CASAS), people = new Set(PERSONAS.map(p => p.id));
  assert.deepEqual(Object.keys(PORTRAITS_CASAS_EN), ids);
  assert.deepEqual(Object.keys(SOURCES), ids);
  for (const id of ids) {
    const es = PORTRAITS_CASAS[id], en = PORTRAITS_CASAS_EN[id];
    assert(people.has(id), id);
    assert.equal(IMAGENES_PERSONAS[id], es, id);
    assert.equal(ENGLISH_PROFILE_PORTRAITS[id], en, id);
    assert(fs.existsSync(new URL(`../public${es.archivo}`, import.meta.url)), id);
    assert(IMAGE_VARIANTS[es.archivo]?.variants.length, id);
    assert.equal(es.fuenteUrl, SOURCES[id].metadata);
    for (const field of ['obra', 'autor', 'fecha', 'tipo', 'alt']) assert(es[field] && en[field], `${id}/${field}`);
    assert.equal(Boolean(es.nota), Boolean(en.nota), id);
  }
});
