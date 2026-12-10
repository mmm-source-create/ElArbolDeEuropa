import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {V7130_RECORDS} from '../src/content/v7130/index.js';
import {biografiaExtensaPersona} from '../src/content/biografias-extensas.js';
import {REFERENCIAS_BIOGRAFIAS} from '../src/content/referencias-biografias.js';
import {COMPLETE_ENGLISH_PROFILES} from '../src/features/english/fullProfiles.js';

const IDS = ['FELIPESUABIA', 'CONRADO4HOH', 'MANFSIC', 'PEDRO3AR', 'CASI3', 'LUIS1', 'MATIAS1HUN', 'JORGEPODE'];
const HOSTS = new Set(['www.deutsche-biographie.de', 'www.britannica.com', 'fmg.ac', 'www.treccani.it']);
const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('7.13.0: eight more reference biographies, bilingual and long', () => {
  assert.deepEqual(Object.keys(V7130_RECORDS), IDS);
  for (const id of IDS) {
    const r = V7130_RECORDS[id];
    assert(byId.has(id), id);
    assert(r.resumen && r.summary && r.parts.length >= 5, id);
    for (const part of r.parts) assert(part.length === 4 && part.every(t => t.trim().length), id);
    const words = r.parts.reduce((n, p) => n + p[2].split(/\s+/).length, 0);
    assert(words >= 600, `${id}: ${words} words`);
    assert.doesNotMatch(JSON.stringify(r), /[Ѐ-ӿ]/, `${id}: Cyrillic character`);
  }
});

test('7.13.0: the new texts are the ones served in Spanish and English', () => {
  for (const id of IDS) {
    const r = V7130_RECORDS[id];
    assert.deepEqual(biografiaExtensaPersona(id).map(a => a.titulo), r.parts.map(p => p[0]), id);
    const en = COMPLETE_ENGLISH_PROFILES[id];
    assert.equal(en.sections.length, r.parts.length, id);
    assert.equal(en.sections[0][0], r.parts[0][1], id);
  }
});

test('7.13.0: every reference comes from an allowed scholarly host', () => {
  for (const id of IDS) {
    for (const ref of V7130_RECORDS[id].refs) assert(HOSTS.has(new URL(ref.url).hostname), `${id}: ${ref.url}`);
    const served = REFERENCIAS_BIOGRAFIAS[id].map(r => r.url);
    for (const ref of V7130_RECORDS[id].refs) assert(served.includes(ref.url), `${id}: ${ref.url}`);
  }
});
