import test from 'node:test';
import assert from 'node:assert/strict';
import {LOTES} from '../src/lotes/index.js';
import {V607_PROFILES} from '../src/content/v607People.js';
import {biografiaExtensaPersona} from '../src/content/biografias-extensas.js';
// Full biographies of the capital figures who had none, in src/lotes/870-biografias-capitales/.
const FICHAS = LOTES.find(lote => lote.nombre === '870-biografias-capitales').fichas;

test('fourteen capital sovereigns have a full bilingual biography with its source', () => {
  assert.equal(Object.keys(FICHAS).length, 14);
  for (const [id, f] of Object.entries(FICHAS)) {
    assert(f.parts.length >= 3 && f.parts.every(p => p.length === 4 && p.every(Boolean)), id);
    assert(f.resumen.length >= 120 && f.summary.length >= 120, id);
    assert(f.refs.length && f.refs.every(r => r.url.startsWith('https://www.treccani.it/enciclopedia/')), id);
    assert(biografiaExtensaPersona(id), id);
  }
});

test('the English cards keep their nicknames and familiar names', () => {
  assert.equal(V607_PROFILES.JUANSINTIERRA.nickname, 'Lackland');
  assert.equal(V607_PROFILES.JUAN1BORG.nickname, 'the Fearless');
  assert(V607_PROFILES.ENRIQ2CAST.aliases.includes('Henry of Trastámara'));
});
