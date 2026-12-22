import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PORTRAITS_V13} from '../src/data/imagenesPersonasV13.js';
import {PORTRAITS_V13_EN} from '../src/features/english/portraitsV13.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {ENGLISH_PROFILE_PORTRAITS} from '../src/features/english/profilePortraits.js';
import {IMAGE_VARIANTS} from '../src/data/imageVariants.js';
import {PERSONAS} from '../src/data/personas.js';
import SOURCES from '../scripts/assets/sources/portraits-v13.json' with {type: 'json'};

test('V12, segunda tanda: 75 retratos con créditos en español e inglés, archivo y variantes', () => {
  const ids = Object.keys(PORTRAITS_V13);
  assert.equal(ids.length, 75);
  assert.deepEqual(Object.keys(PORTRAITS_V13_EN).sort(), [...ids].sort());
  assert.deepEqual(Object.keys(SOURCES).sort(), [...ids].sort());
  const people = new Set(PERSONAS.map(p => p.id));
  for (const id of ids) {
    const es = PORTRAITS_V13[id], en = PORTRAITS_V13_EN[id];
    assert(people.has(id), id);
    assert.equal(IMAGENES_PERSONAS[id], es, id);
    assert.equal(ENGLISH_PROFILE_PORTRAITS[id], en, id);
    assert.equal(es.archivo, `/personas-img/${id}_V13.webp`);
    assert(fs.existsSync(new URL(`../public${es.archivo}`, import.meta.url)), id);
    assert(IMAGE_VARIANTS[es.archivo]?.variants.length, id);
    assert(es.obra && es.autor && es.fecha && es.tipo && es.alt, id);
    assert(en.obra && en.autor && en.fecha && en.tipo && en.alt, id);
    assert.match(es.fuenteUrl, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    assert.equal(es.fuenteUrl, SOURCES[id].metadata);
    assert.match(es.derechosUrl, /^https:\/\/creativecommons\.org\/(publicdomain\/(mark|zero)\/1\.0|licenses\/by(-sa)?\/[234]\.[05])\/$/, id);
    if (/^CC BY/.test(es.derechos)) assert.match(es.derechos, / · \S/, id);
    assert.equal(Boolean(es.nota), Boolean(en.nota), id);
  }
});

test('V12, segunda tanda: identificaciones discutidas y sellos avisan de sus límites', () => {
  assert.match(PORTRAITS_V13.JUANAGREY.nota, /discutida/);
  assert.match(PORTRAITS_V13_EN.JUANAGREY.nota, /disputed/);
  assert.match(PORTRAITS_V13.INGEBORGNORUEGA.nota, /Jan Svanberg/);
  for (const [id, p] of Object.entries(PORTRAITS_V13)) if (p.tipo === 'Sello') assert.match(p.nota, /no reproduce sus rasgos/, id);
});
