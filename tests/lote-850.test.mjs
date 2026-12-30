import test from 'node:test';
import assert from 'node:assert/strict';
import {LOTES} from '../src/lotes/index.js';
import {V607_PROFILES} from '../src/content/v607People.js';
import {biografiaExtensaPersona} from '../src/content/biografias-extensas.js';
// Biographies of sovereigns whose card had two sentences and named nobody, in src/lotes/850-biografias-soberanos/.
const FICHAS = LOTES.find(lote => lote.nombre === '850-biografias-soberanos').fichas;
const SOURCES = /^https:\/\/(fmg\.ac\/|www\.treccani\.it\/enciclopedia\/|www\.deutsche-biographie\.de\/pnd\d|historia-hispanica\.rah\.es\/biografias\/\d)/;

test('twenty-two sovereigns have a bilingual biography with its source', () => {
  assert.equal(Object.keys(FICHAS).length, 22);
  for (const [id, f] of Object.entries(FICHAS)) {
    assert(f.parts.length === 3 && f.parts.every(p => p.length === 4 && p.every(Boolean)), id);
    assert(f.resumen.length >= 120 && f.summary.length >= 120, id);
    assert(f.refs.length && f.refs.every(r => SOURCES.test(r.url)), id);
    assert(biografiaExtensaPersona(id), id);
  }
});

test('the English cards keep their nicknames and familiar names', () => {
  assert.equal(V607_PROFILES.JUAN1ARAG.nickname, 'the Hunter');
  assert.equal(V607_PROFILES.WILHELM5CLEVES.nickname, 'the Rich');
  assert(V607_PROFILES.EDU1PORT.aliases.includes('Duarte of Portugal'));
});
