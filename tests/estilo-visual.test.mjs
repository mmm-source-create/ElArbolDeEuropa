import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// docs/estilo-visual.md · One set of letters and colours for the whole site.
const files = fs.readdirSync('src', {recursive: true}).map(file => path.join('src', file))
  .filter(file => file.endsWith('.css') && !file.includes(`${path.sep}fonts${path.sep}`)
    && !/theme\.css$|preferences\.css$/.test(file));
const read = file => fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

test('las hojas de estilo usan las tres letras de la web', () => {
  for (const file of files) {
    const stray = read(file).match(/font(?:-family)?\s*:[^;{}]*(?:Georgia|Iowan|Palatino|Segoe|apple-system|system-ui|Arial|Cormorant|DM Sans)[^;{}]*/i);
    assert.equal(stray?.[0], undefined, file);
  }
});

test('los colores de la paleta anterior no vuelven', () => {
  const old = /#(?:f7f1e3|f1ead9|fbf7ec|fffdf7|2c2620|6b6350|716650|d8ceb7)\b/i;
  for (const file of files) assert.equal(read(file).match(old)?.[0], undefined, file);
});

test('la letra de títulos no baja de 28 px', () => {
  for (const file of files) for (const [rule, size] of read(file).matchAll(/font:\s*(?:italic )?(?:\d+ )?([^\s/;]+)[^;{}]*--eade-display/g)) {
    assert.ok(!/--fs-(?:2xs|xs|sm|md|lg|xl|2xl|title)\b/.test(size) && !(parseFloat(size) < 28 && size.endsWith('px')), `${file}: ${rule}`);
  }
});

test('ningún rótulo grita: los estilos no ponen texto en mayúsculas', () => {
  // The Moving Polygons lab keeps its own labels.
  for (const file of files.filter(file => !file.includes(`${path.sep}labs${path.sep}`)))
    assert.doesNotMatch(read(file), /text-transform:\s*uppercase/, file);
});
