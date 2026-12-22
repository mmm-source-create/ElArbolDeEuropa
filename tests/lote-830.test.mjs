import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {PORTRAITS_V14} from '../src/data/imagenesPersonasV14.js';
import {PORTRAITS_V14_EN} from '../src/features/english/portraitsV14.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {ENGLISH_PROFILE_PORTRAITS} from '../src/features/english/profilePortraits.js';
import {IMAGE_VARIANTS} from '../src/data/imageVariants.js';
import SOURCES from '../scripts/assets/sources/portraits-v14.json' with {type: 'json'};
// The Garter founders of William Bruges's book who had no card, in src/lotes/830-caballeros-jarretera/.
const LOTE = LOTES.find(lote => lote.nombre === '830-caballeros-jarretera');
const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('twelve founder knights have a bilingual card and a credited portrait', () => {
  const ids = Object.keys(PORTRAITS_V14);
  assert.equal(ids.length, 12);
  assert.deepEqual(Object.keys(SOURCES), ids);
  for (const id of ids) {
    const es = PORTRAITS_V14[id], en = PORTRAITS_V14_EN[id];
    assert(LOTE.fichas[id], id);
    assert.equal(IMAGENES_PERSONAS[id], es, id);
    assert.equal(ENGLISH_PROFILE_PORTRAITS[id], en, id);
    assert(fs.existsSync(new URL(`../public${es.archivo}`, import.meta.url)), id);
    assert(IMAGE_VARIANTS[es.archivo]?.variants.length, id);
    assert.equal(es.fuenteUrl, SOURCES[id].metadata);
    assert(es.nota && en.nota && es.alt && en.alt, id);
  }
});

test('Courtenay and Mohun are tied to the Bohun and Montagu families', () => {
  const hugh = byId.get('HUGOCOURTENAYKG'), margaret = byId.get(hugh.madre), elizabeth = byId.get('ISABELMOHUN');
  assert.deepEqual([margaret.padre, margaret.madre], ['HUMPH4BOHUN', 'ELIZRHUDDLAN']);
  assert.deepEqual(byId.get(hugh.padre).conyuges, [margaret.id]);
  assert.equal(elizabeth.padre, 'JUANMOHUN');
  assert.deepEqual(byId.get('GUILLERMOMONTAGU2').conyuges, ['JUANAKENT', 'ISABELMOHUN']);
});

test('every card cites reliable sources and every new claim keeps its own', () => {
  assert.equal(LOTE.personas.length, 15);
  for (const [id, r] of Object.entries(LOTE.fichas)) {
    assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts.every(p => p.length === 4), id);
    assert(!r.refs.some(x => /wikipedia/.test(x.url)), id);
  }
  for (const key of Object.keys(LOTE.revisiones)) {
    const claim = personClaims(byId.get(key.split(':')[1])).find(c => c.id === key);
    assert(claim?.sources.length, key);
  }
});
