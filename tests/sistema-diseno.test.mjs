import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {sheetHeights, sheetSnap} from '../src/features/atlas/sheetSnap.js';
import {anchoredScroll, clampZoom} from '../src/features/atlas/useTreeZoom.js';

// docs/sistema-diseno.md · The labs keep their own look.
const files = fs.readdirSync('src', {recursive: true}).map(file => path.join('src', file))
  .filter(file => file.endsWith('.css') && !file.includes(`${path.sep}labs${path.sep}`));
const read = file => fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

test('las esquinas salen de las cinco medidas del sistema', () => {
  for (const file of files) for (const [rule, value] of read(file).matchAll(/border-radius:\s*([^;{}!]+)/g)) {
    if (value.trim() === '3px 8px 8px 3px') continue; // The spine of a book in Stories.
    const stray = value.replace(/var\([^)]*\)/g, '').match(/[\d.]+(?:px|r?em)/g)?.filter(size => !(parseFloat(size) <= 3 && size.endsWith('px')));
    assert.deepEqual(stray || [], [], `${file}: ${rule}`);
  }
});

test('las sombras claras salen de las tres del sistema', () => {
  for (const file of files.filter(file => !file.endsWith('theme.css')))
    assert.doesNotMatch(read(file), /box-shadow:\s*0 \d+px \d+px (?:#[0-9a-f]{6}[0-4][0-9a-f]\b|rgba\([^)]*,\s*0?\.[0-2]\d*\s*\))\s*[;}]/i, file);
});

test('la ficha del móvil se queda en la altura que pide el gesto', () => {
  const heights = sheetHeights(664);
  assert.deepEqual(heights, {peek: 64, half: 345, full: 604});
  assert.equal(sheetSnap(330, 0, heights), 'half');
  assert.equal(sheetSnap(500, 0, heights), 'full');
  assert.equal(sheetSnap(120, 0, heights), 'peek');
  assert.equal(sheetSnap(100, 0.9, heights), 'half');
  assert.equal(sheetSnap(345, 0.9, heights), 'full');
  assert.equal(sheetSnap(560, -0.9, heights), 'half');
  assert.equal(sheetSnap(64, -0.9, heights), 'peek');
});

test('al cambiar el tamaño del árbol, el punto bajo los dedos no se mueve', () => {
  const point = {x: 200, y: 300}, before = {left: 1000, top: 800}, after = anchoredScroll(before, point, 1, 0.8);
  assert.equal((before.left + point.x) / 1, (after.left + point.x) / 0.8);
  assert.equal((before.top + point.y) / 1, (after.top + point.y) / 0.8);
  assert.equal(clampZoom(5), 1.4);
  assert.equal(clampZoom(0.1), 0.4);
});
