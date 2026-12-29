// 16.6.0 and 16.7.0: the Atlas is put together from small parts and no module of src imports itself through others.
import './jsx-loader.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const {personPassesFilters} = await import('../src/features/atlas/state/personFilters.js');
const {clampYear, nextPlayedDate} = await import('../src/features/atlas/state/useAtlasDate.js');
const {hiddenUnder} = await import('../src/features/atlas/state/useAtlasScope.js');
const {tabStopIn} = await import('../src/features/atlas/state/useAtlasTree.js');
const {filtersFromParams} = await import('../src/features/atlas/state/useAtlasUrl.js');
const {withVisited} = await import('../src/features/atlas/state/usePersonSelection.js');
const {beforeStory} = await import('../src/features/atlas/state/useAtlasStory.js');
const {restoreWith} = await import('../src/features/atlas/state/restoreState.js');
const {cardClass} = await import('../src/features/atlas/state/usePersonCards.jsx');
const {familyLineStyle} = await import('../src/features/atlas/state/useTreeLines.jsx');
const {BY_ID} = await import('../src/domain/genealogy/relations.js');

const modules = directory => fs.readdirSync(directory, {withFileTypes: true}).flatMap(entry => entry.isDirectory()
  ? modules(path.join(directory, entry.name)) : /\.m?jsx?$/.test(entry.name) ? [path.join(directory, entry.name)] : []);

test('no module of src depends on itself through its imports', () => {
  const files = modules(path.join(root, 'src')), known = new Set(files);
  const imported = /(?:^|[\n;])\s*(?:import|export)\s*(?:[^'"`;()]*?\bfrom\s*)?['"](\.{1,2}\/[^'"?]+)/g;
  const graph = new Map(files.map(file => [file, [...fs.readFileSync(file, 'utf8').matchAll(imported)]
    .map(match => path.join(path.dirname(file), match[1])).filter(target => known.has(target))]));
  assert.ok([...graph.values()].flat().length > 1000, 'the imports are being read');
  const done = new Set(), open = [];
  const visit = file => {
    if (done.has(file)) return;
    const start = open.indexOf(file);
    assert.equal(start, -1, `circular: ${[...open.slice(start), file].map(item => path.relative(root, item)).join(' → ')}`);
    open.push(file);
    graph.get(file).forEach(visit);
    open.pop();
    done.add(file);
  };
  files.forEach(visit);
});

test('the Atlas component only puts its parts together', () => {
  const lines = file => fs.readFileSync(path.join(root, 'src/features/atlas', file), 'utf8').split('\n').length;
  assert.ok(lines('Explorer.jsx') < 250, `Explorer.jsx has ${lines('Explorer.jsx')} lines`);
  for (const file of fs.readdirSync(path.join(root, 'src/features/atlas/state')))
    assert.ok(lines(`state/${file}`) < 250, `state/${file} has ${lines(`state/${file}`)} lines`);
});

const NO_FILTERS = {territorios: [], territorialFilterMode: 'associated', dinastias: [], titulos: [], siglos: [], relaciones: [],
  favourites: null, documented: null, otherHouses: new Set(), year: null};

test('filters of different kinds add up and those of one kind are alternatives', () => {
  const charles = BY_ID.CARLOS5;
  const passes = filters => personPassesFilters(charles, {...NO_FILTERS, ...filters});
  assert.equal(passes({}), true);
  assert.equal(passes({siglos: [12, 16]}), true);
  assert.equal(passes({siglos: [12]}), false);
  assert.equal(passes({siglos: [16], dinastias: [charles.dinastia]}), true);
  assert.equal(passes({siglos: [16], dinastias: ['Tudor']}), false);
  assert.equal(passes({favourites: new Set(['FEL2ESP'])}), false);
  assert.equal(passes({documented: new Set(['CARLOS5'])}), true);
});

test('the filters of an address are read and unknown values are left out', () => {
  const options = {territorios: ['Castilla'], subsPorTerritorio: {}, dinastias: ['Tudor'], ramasPorPrincipal: {}, titulos: [{id: 'monarcas'}], siglos: [15, 16]};
  const filters = filtersFromParams(new URLSearchParams('q=ana&dinastia=Tudor&dinastia=Nadie&siglo=16&siglo=99&criterio=gobierno&evidencia=1'), options);
  assert.equal(filters.query, 'ana');
  assert.deepEqual(filters.dinastias, ['Tudor']);
  assert.deepEqual(filters.siglos, [16]);
  assert.equal(filters.territorialFilterMode, 'government');
  assert.equal(filters.soloDocumentados, true);
});

test('the player goes by years, and by months between 1789 and 1815', () => {
  assert.equal(clampYear('1500.4'), 1500);
  assert.equal(clampYear('mil'), null);
  assert.deepEqual(nextPlayedDate({year: 1500, month: null}), {year: 1501, month: null, done: false});
  assert.equal(nextPlayedDate({year: 1788, month: null}).month, '1789-01');
  assert.equal(nextPlayedDate({year: 1789, month: '1789-12'}).month, '1790-01');
});

test('the people read before form a history that a new choice cuts', () => {
  const history = ['A', 'B', 'C'].reduce(withVisited, {ids: [], index: -1});
  assert.deepEqual(history, {ids: ['A', 'B', 'C'], index: 2});
  assert.equal(withVisited(history, 'C'), history);
  assert.deepEqual(withVisited({...history, index: 0}, 'D'), {ids: ['A', 'D'], index: 1});
});

test('closing a branch hides its descendants and not the person', () => {
  const hidden = hiddenUnder(['CARLOS5']);
  assert.equal(hidden.has('FEL2ESP'), true);
  assert.equal(hidden.has('CARLOS5'), false);
  assert.equal(hiddenUnder([]).size, 0);
});

test('one card of the tree takes the tab key: the chosen one or the nearest to the centre', () => {
  const units = [{x: 0, y: 0, width: 10, height: 10, boxes: [{id: 'A'}]}, {x: 500, y: 0, width: 10, height: 10, boxes: [{id: 'B'}]}];
  const view = {x: 450, y: 0, width: 100, height: 100};
  assert.equal(tabStopIn(units, view, 'A'), 'A');
  assert.equal(tabStopIn(units, view, null), 'B');
  assert.equal(tabStopIn([], view, null), undefined);
});

test('a card and a line show what they are to the chosen person', () => {
  const none = new Set(), marks = {selectedId: 'A', hovered: null, lineage: new Set(['A', 'B']), lovers: none, mode: 'arbol', connectionIds: [],
    connectionSet: null, found: none, foundId: null, storyPeople: none, year: 1500, alive: new Set(['A']), ruling: none};
  assert.equal(cardClass('A', null, marks), 'box selected lineage');
  assert.equal(cardClass('B', null, marks), 'box lineage year-inactive');
  const line = {parentIds: ['A'], childIds: ['B']}, rest = familyLineStyle(line, {focusId: null, lineage: none});
  assert.notDeepEqual(familyLineStyle(line, {focusId: 'A', lineage: none}), rest);
  assert.notDeepEqual(familyLineStyle(line, {focusId: 'Z', lineage: new Set(['A', 'B'])}), rest);
});

test('a session gives back only the fields that it has', () => {
  assert.deepEqual(beforeStory({query: 'ana', zoom: 2}), {query: 'ana'});
  const seen = [];
  restoreWith({query: value => seen.push(value), mode: value => seen.push(value)})({query: ''});
  assert.deepEqual(seen, ['']);
});
