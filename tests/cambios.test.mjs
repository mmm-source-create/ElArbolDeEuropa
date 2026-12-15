// 9.0.0 · Notas de cambios: cada una se puede publicar como versión.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parseNote, latestVersion, bump, NOTES_DIR} from '../scripts/release/notas.mjs';

test('las notas de docs/cambios tienen tipo, título y texto', () => {
  for (const file of fs.readdirSync(NOTES_DIR).filter(name => name.endsWith('.md') && name !== 'README.md'))
    assert.doesNotThrow(() => parseNote(fs.readFileSync(`${NOTES_DIR}/${file}`, 'utf8'), file), file);
});

test('la versión siguiente sale de la última etiqueta y del tipo de la nota', () => {
  assert.deepEqual(latestVersion(['v5.26.0', 'v8.10.1', 'v8.8.0', 'otra']), [8, 10, 1]);
  assert.deepEqual(bump([8, 8, 0], 'mayor'), [9, 0, 0]);
  assert.deepEqual(bump([9, 0, 0], 'menor'), [9, 1, 0]);
  assert.deepEqual(bump([9, 1, 0], 'parche'), [9, 1, 1]);
  assert.throws(() => parseNote('---\ntipo: grande\ntitulo: X\n---\nTexto'), /tipo/);
  assert.throws(() => parseNote('---\ntipo: menor\ntitulo: 9.1.0 Algo\n---\nTexto'), /número/);
});
