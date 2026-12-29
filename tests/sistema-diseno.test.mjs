import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {sheetHeights, sheetSnap} from '../src/features/atlas/sheetSnap.js';
import {anchoredScroll, clampZoom} from '../src/features/atlas/useTreeZoom.js';
import {zoomMapViewBox} from '../src/features/atlas/mapViewport.js';
import {EVENT_GAP_TOUCH, layoutTimelineEvents} from '../src/features/atlas/timelineLayout.js';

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

test('el mapa se acerca al punto que señala el lector', () => {
  const original = {x: 0, y: 0, width: 400, height: 300}, stage = {width: 800, height: 600}, box = {x: 100, y: 75, width: 200, height: 150};
  const point = {x: 0.25, y: 0.8}, next = zoomMapViewBox(box, 0.5, original, stage, 0.015, point);
  assert.equal(next.width, 100);
  assert.equal(next.x + point.x * next.width, box.x + point.x * box.width);
  assert.equal(next.y + point.y * next.height, box.y + point.y * box.height);
});

test('en una pantalla táctil los puntos de la cronología dejan sitio para el dedo', () => {
  const events = [1500, 1501, 1502, 1503, 1504].map(anio => ({id: `e${anio}`, titulo: 'Paz', anio, desde: anio}));
  const {dots} = layoutTimelineEvents(events, 21, {gap: EVENT_GAP_TOUCH});
  dots.slice(1).forEach((dot, i) => assert.ok(dot.x - dots[i].x >= EVENT_GAP_TOUCH));
  assert.equal(dots.reduce((sum, dot) => sum + dot.events.length, 0), 5);
});

// Every size of type is one of the scale. The labels inside the tree and the timeline, which have
// a fixed room, and the big display titles keep their own.
test('los tamaños de letra pequeños y medianos salen de la escala', () => {
  const own = /theme\.css|desafio|crowny|atlas-controls\.css|atlas-timeline\.css|atlas[\\/]view[\\/]/;
  for (const file of files.filter(file => !own.test(file)))
    for (const [rule, name, value] of read(file).matchAll(/(?<![\w-])(font(?:-size)?)\s*:\s*([^;{}]+)/g)) {
      if (/clamp|max\(/.test(value)) continue;
      const size = (name === 'font' ? value.split('/')[0] : value).replace(/var\([^)]*\)/g, '').match(/([\d.]+)(px|rem)/);
      if (size) assert.ok(size[1] * (size[2] === 'rem' ? 16 : 1) > 30, `${file}: ${rule}`);
    }
});

test('personas, dinastías y territorios comparten el índice de secciones', () => {
  for (const file of ['PersonPage.jsx', 'DynastyParts.jsx', 'TerritoryProfile.jsx'])
    assert.match(fs.readFileSync(`src/features/public/${file}`, 'utf8'), /<SectionNav /, file);
});

test('las barras de desplazamiento siguen el tema de la página', () => {
  for (const file of files.filter(file => /styles[\\/]app\.css$|index\.css$/.test(file)))
    for (const [, selector] of read(file).matchAll(/([^{}]*)\{[^{}]*color-scheme:\s*light/g))
      assert.doesNotMatch(selector, /\bbody\b/, file);
});

test('la línea del año global no cambia de largo con el texto', () => {
  const css = read('src/features/atlas/view/atlas-workspace.css');
  assert.match(css, /\.atlas-year-dock \.workspace-toolbar-year\s*\{[^}]*grid-template-columns:\s*var\(--year-heading,\s*\d+px\) minmax\(0,\s*1fr\)/);
});
