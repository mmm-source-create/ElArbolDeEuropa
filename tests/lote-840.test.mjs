import test from 'node:test';
import assert from 'node:assert/strict';
import {LOTES} from '../src/lotes/index.js';
import {V607_PROFILES} from '../src/content/v607People.js';
import {biografiaExtensaPersona} from '../src/content/biografias-extensas.js';
// Biographies of consorts, heirs and sovereigns, in src/lotes/840-biografias-consortes-habsburgo/.
const FICHAS = LOTES.find(lote => lote.nombre === '840-biografias-consortes-habsburgo').fichas;

test('thirty-one people have a bilingual biography with its source, never Wikipedia', () => {
  assert.equal(Object.keys(FICHAS).length, 31);
  for (const [id, f] of Object.entries(FICHAS)) {
    assert(f.parts.length >= 2 && f.parts.every(p => p.length === 4 && p.every(Boolean)), id);
    assert(f.resumen.length >= 120 && f.summary.length >= 120, id);
    assert(f.refs.length && f.refs.every(r => /^https:\/\//.test(r.url) && !/wikipedia/i.test(r.url)), id);
    assert(biografiaExtensaPersona(id), id);
  }
});

test('the English cards keep their nicknames and familiar names', () => {
  assert.equal(V607_PROFILES.PEDRO4ARAG.nickname, 'the Ceremonious');
  assert.equal(V607_PROFILES.FEL2BORG.nickname, 'the Bold');
  assert(V607_PROFILES.CARLOS3NAP.aliases.includes('Charles the Short'));
  assert(V607_PROFILES.ISABELBORBON.aliases.includes('Elisabeth of France, Queen of Spain'));
});
