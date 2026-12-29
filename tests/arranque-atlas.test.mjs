import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {BY_ID, HIJOS_POR_ID} from '../src/domain/genealogy/relations.js';
import {layoutSelection} from '../src/domain/genealogy/selectionTree.js';
import {packTreeBase, unpackTreeBase} from '../src/domain/genealogy/treeBasePack.js';
import {intersectsViewport, pathBounds} from '../src/features/atlas/treeViewport.js';
import {englishPersonSlugs} from '../src/features/english/personSlugs.source.js';

test('el árbol que descarga el navegador se abre idéntico y pesa menos de la mitad', () => {
  const {gen, rows, columns, layout} = layoutSelection(PERSONAS.slice(0, 600), BY_ID, HIJOS_POR_ID, {});
  const whole = JSON.parse(JSON.stringify({gen, rows, columns, layout})), packed = JSON.stringify(packTreeBase({gen, rows, columns, layout}));
  assert.deepEqual(unpackTreeBase(JSON.parse(packed)), whole);
  assert.ok(packed.length * 2 < JSON.stringify(whole).length);
});

test('se sabe qué líneas del árbol cruzan la vista', () => {
  const box = pathBounds('M 10 20 L 300.5 20 Q 310 20 310 30 L 310 -40');
  assert.deepEqual(box, {x: 10, y: -40, width: 300, height: 70});
  assert.deepEqual(pathBounds('M 5 5 H 50 V 90'), {x: 5, y: 5, width: 45, height: 85});
  assert.ok(intersectsViewport(box, {x: 200, y: 0, width: 50, height: 50}));
  assert.ok(!intersectsViewport(box, {x: 400, y: 0, width: 50, height: 50}));
});

test('las direcciones en inglés: solo viajan las excepciones y las antiguas siguen valiendo', () => {
  const people = [{id: 'AA'}, {id: 'BB'}, {id: 'CC'}, {id: 'DD'}];
  assert.deepEqual(englishPersonSlugs(people, {AA: 'John', BB: 'John', CC: 'Mary'}, [{id: 'AA', en: 'john-aa'}, {id: 'CC', en: 'mary-of-kent'}, {id: 'DD', en: 'dd'}]),
    {extra: {BB: 'john-bb'}, earlier: {mary: 'CC'}, without: ['DD']});
});

test('el Atlas no pide las fuentes ni dibuja el árbol entero al abrirse', () => {
  const source = name => readFileSync(`src/features/atlas/${name}`, 'utf8');
  assert.match(source('state/useAtlasFilters.js'), /useDocumentedPeople\(soloDocumentados\)/);
  assert.match(source('AtlasLoader.jsx'), /treeBasePacked\.json\?url/);
  assert.doesNotMatch(source('useTreeViewport.js'), /return viewport;/);
});

test('la lista corta de territorios alemanes coincide con sus revisiones cartográficas', () => {
  const json = path => JSON.parse(readFileSync(path, 'utf8'));
  const names = json('src/domain/filters/germanTerritories.json');
  const swiss = Object.keys(json('data/cartography/german-swiss-expansion-review.json').entities);
  const completion = Object.entries(json('data/cartography/germany-completion-review.json').entities);
  const baltic = completion.filter(([, entity]) => entity.sourceKeys.includes('eastPrussia')).map(([name]) => name);
  assert.deepEqual(names.baltic.toSorted(), baltic.toSorted());
  assert.deepEqual(names.center.toSorted(), [...new Set([...swiss, ...completion.map(([name]) => name)])].filter(name => !baltic.includes(name)).toSorted());
});
