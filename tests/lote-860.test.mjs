import test from 'node:test';
import assert from 'node:assert/strict';
import {LOTES} from '../src/lotes/index.js';
import {V607_PROFILES} from '../src/content/v607People.js';
import {biografiaExtensaPersona} from '../src/content/biografias-extensas.js';
// Biographies of important people whose card only lacked one, in src/lotes/860-biografias-consortes-regentes/.
const FICHAS = LOTES.find(lote => lote.nombre === '860-biografias-consortes-regentes').fichas;
const SOURCES = /^https:\/\/(www\.treccani\.it\/enciclopedia\/|www\.deutsche-biographie\.de\/pnd\d|historia-hispanica\.rah\.es\/biografias\/\d)/;

test('thirty-six consorts, regents, governors and lords have a bilingual biography with its source', () => {
  assert.equal(Object.keys(FICHAS).length, 36);
  for (const [id, f] of Object.entries(FICHAS)) {
    assert(f.parts.length >= 2 && f.parts.every(p => p.length === 4 && p.every(Boolean)), id);
    assert(f.resumen.length >= 120 && f.summary.length >= 120, id);
    assert(f.refs.length && f.refs.every(r => SOURCES.test(r.url)), id);
    assert(biografiaExtensaPersona(id), id);
  }
});

test('Spanish royals cite the Real Academia de la Historia', () => {
  for (const id of ['CATARAG', 'MARIAAUSTESP', 'MARIATERESAESP', 'MARIANAAUSTESP', 'MARGPARMA', 'ISABELVALOISESP']) {
    assert(FICHAS[id].refs.some(r => r.url.includes('rah.es')), id);
  }
});

test('the English cards keep their nicknames', () => {
  assert.equal(V607_PROFILES.EDUNEGRO.nickname, 'the Black Prince');
  assert.equal(V607_PROFILES.ERNEST1.nickname, 'the Iron');
  assert.equal(V607_PROFILES.OTONAUST.nickname, 'the Merry');
  assert(V607_PROFILES.GIOVBANDENERE.aliases.includes('Giovanni dalle Bande Nere'));
});

test('the client bundle keeps only the Spanish chapters of the batches', async () => {
  const {stripEnglishChapters} = await import('../vite.config.js');
  const light = JSON.parse(stripEnglishChapters(JSON.stringify(FICHAS)));
  for (const [id, f] of Object.entries(FICHAS)) {
    assert.deepEqual(light[id].parts, f.parts.map(p => [p[0], '', p[2], '']), id);
    assert.equal(light[id].summary, f.summary, id);
  }
});
