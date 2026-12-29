import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';
import {treeArrival} from '../src/features/atlas/useTreeArrival.js';
import {EASE, motionReduced, scrollBehavior} from '../src/ui/motion.js';

const files = extension => readdirSync('src', {recursive: true}).filter(name => extension.test(name)).map(name => [name, readFileSync(`src/${name}`, 'utf8')]);

test('quien llega al árbol entra desde su pariente y quien ya estaba se desliza', () => {
  const people = [{id: 'PADRE'}, {id: 'HIJO', padre: 'PADRE'}, {id: 'NIETO', madre: 'HIJO'}, {id: 'SUELTO'}];
  const moves = treeArrival({HIJO: {x: 100, y: 100}}, {PADRE: {x: 100, y: 0}, HIJO: {x: 200, y: 100}, NIETO: {x: 200, y: 200}, SUELTO: {x: 900, y: 0}}, people);
  assert.deepEqual(moves.get('HIJO'), {x: -100, y: 0, arrives: false});
  assert.ok(moves.get('PADRE').arrives && moves.get('PADRE').y > 0, 'el padre baja del lado de su hijo');
  assert.ok(moves.get('NIETO').y < 0, 'el nieto llega desde arriba');
  assert.deepEqual([Math.abs(moves.get('SUELTO').x), Math.abs(moves.get('SUELTO').y)], [0, 0]);
});

test('un árbol distinto, muy grande o sin cambios no se anima', () => {
  const at = {A: {x: 0, y: 0}};
  assert.equal(treeArrival({B: {x: 0, y: 0}}, at, []), null);
  assert.equal(treeArrival(at, {A: {x: 0, y: 0}}, []), null);
  assert.equal(treeArrival(at, Object.fromEntries(['A', ...Array(500).keys()].map(id => [id, {x: 1, y: 1}])), []), null);
});

test('sin navegador, o si se pide menos movimiento, no se mueve nada', () => {
  assert.equal(motionReduced(), true);
  assert.equal(scrollBehavior(), 'instant');
});

test('una sola curva de movimiento y desplazamientos que respetan la preferencia', () => {
  assert.ok(readFileSync('src/styles/theme.css', 'utf8').includes(`--ease: ${EASE};`));
  for (const [name, css] of files(/\.css$/)) if (!name.endsWith('theme.css')) assert.doesNotMatch(css, /cubic-bezier\(\s*0?\.(22|16),\s*1,\s*0?\.3/, name);
  for (const [name, code] of files(/\.jsx?$/)) assert.doesNotMatch(code, /behavior:\s*['"]smooth['"]/, name);
});
