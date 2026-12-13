import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {V852_RECORDS} from '../src/content/v852/index.js';
import {biografiaExtensaPersona} from '../src/content/biografias-extensas.js';
import {REFERENCIAS_BIOGRAFIAS} from '../src/content/referencias-biografias.js';
import {COMPLETE_ENGLISH_PROFILES} from '../src/features/english/fullProfiles.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';

const byId = new Map(PERSONAS.map(p => [p.id, p]));
const IDS = ['CERVANTES', 'ENRIQUE1PORT'];
const HOSTS = new Set(['www.britannica.com', 'dbe.rah.es', 'fmg.ac']);

test('8.5.2: reference biographies of Cervantes and Henry I, bilingual and long', () => {
  assert.deepEqual(Object.keys(V852_RECORDS), IDS);
  for (const id of IDS) {
    const r = V852_RECORDS[id];
    assert(r.resumen && r.summary && r.parts.length >= 5, id);
    for (const part of r.parts) assert(part.length === 4 && part.every(t => t.trim().length), id);
    assert(r.parts.reduce((n, p) => n + p[2].split(/\s+/).length, 0) >= 600, id);
    assert.deepEqual(biografiaExtensaPersona(id).map(a => a.titulo), r.parts.map(p => p[0]), id);
    assert.equal(COMPLETE_ENGLISH_PROFILES[id].sections[0][0], r.parts[0][1], id);
    for (const ref of r.refs) {
      assert(HOSTS.has(new URL(ref.url).hostname), ref.url);
      assert(REFERENCIAS_BIOGRAFIAS[id].some(s => s.url === ref.url), ref.url);
    }
  }
});

test('8.5.2: Cervantes has his portrait and nickname; Henry I has his parents', () => {
  const cervantes = byId.get('CERVANTES');
  assert.equal(cervantes.sobrenombre, 'el Manco de Lepanto');
  assert.equal(COMPLETE_ENGLISH_PROFILES.CERVANTES.nickname, 'the One-Handed of Lepanto');
  assert.equal(IMAGENES_PERSONAS.CERVANTES.archivo, '/personas-img/CERVANTES_852.webp');
  assert.match(IMAGENES_PERSONAS.CERVANTES.autor, /Jáuregui/);
  const henry = byId.get('ENRIQUE1PORT');
  assert.equal(henry.padre, 'MAN1PORT');
  assert.equal(henry.madre, 'MARIAARAGINF');
});

test('8.5.2: names without titles and John of Austria’s lovers', () => {
  const joanna = byId.get('JUANAAUSTRIANAP');
  assert.equal(joanna.nombre, 'Juana de Austria');
  assert.equal(joanna.slug, 'juana-de-austria-princesa-de-pietraperzia');
  assert.equal(byId.get('ANAMENDOZAJUAN').nombre, 'María de Mendoza');
  assert.deepEqual(byId.get('DONJUANAUST').amantes, ['ANAMENDOZAJUAN', 'DIANAFALANGOLA']);
  for (const id of ['ANAMENDOZAJUAN', 'DIANAFALANGOLA']) assert.deepEqual(byId.get(id).amantes, ['DONJUANAUST']);
  assert.equal(COMPLETE_ENGLISH_PROFILES.JUANAAUSTRIANAP.name, 'Joanna of Austria');
});
