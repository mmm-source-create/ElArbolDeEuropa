import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {addSavedView, readSavedViews, writeSavedViews} from '../src/features/atlas/savedViews.js';
import {atlasIdsFromLocation, familyIndex, writeAtlasIds} from '../src/features/atlas/progressiveAtlas.js';
import {sanitizeSession} from '../src/features/atlas/atlasSession.js';
import {openAtlasAddress, rememberAtlasEntry} from '../src/features/atlas/atlasNavigation.js';

const index = familyIndex(PERSONAS), all = PERSONAS.map(person => person.id);
const idsOf = url => atlasIdsFromLocation(url.pathname, url.search, index, null, url.hash);
const memory = () => { const map = new Map(); return {getItem: key => map.get(key) ?? null, setItem: (key, value) => map.set(key, value)}; };

test('a saved view keeps its people, from one person to the whole Atlas', () => {
  for (const count of [1, 100, 300, 1000, all.length]) {
    const ids = all.slice(-count), url = writeAtlasIds(new URL('https://www.treeofeurope.eu/es/?vista=arbol&anio=1530'), ids), storage = memory();
    assert(url.pathname.length + url.search.length < 8000, `${count}: the server accepts the address`);
    assert.equal(writeSavedViews(storage, addSavedView([], {name: 'Grande', href: url.href})), true);
    const [view] = readSavedViews(storage);
    assert(view, `${count}: the view is in the list`);
    assert.deepEqual(idsOf(new URL(view.href, url)), ids);
    assert.deepEqual(sanitizeSession({version: 1, atlasIds: ids}).atlasIds, ids);
  }
});

test('a tree that becomes small again returns to the short address', () => {
  const url = writeAtlasIds(new URL('https://www.treeofeurope.eu/es/'), all);
  assert.match(url.hash, /^#seleccion=/);
  for (const ids of [all.slice(0, 2), [], null]) {
    const next = writeAtlasIds(new URL(url), ids);
    assert.equal(next.hash, '');
    assert.deepEqual(idsOf(next), ids);
  }
});

test('a browser that refuses the view is reported', () => {
  assert.equal(writeSavedViews({setItem() { throw new Error('QuotaExceededError'); }}, []), false);
});

test('a view that differs only after the «#» is loaded again, without the tree on screen', () => {
  const calls = [];
  const browser = {location: {origin: 'https://x.test', href: 'https://x.test/es/?atlas=1', pathname: '/es/', search: '?atlas=1', assign: href => calls.push(['assign', href]), reload: () => calls.push(['reload'])},
    history: {state: null, pushState: (state, _, href) => calls.push(['push', state, href]), replaceState: () => calls.push(['replace'])}};
  openAtlasAddress(browser, '/es/?atlas=1&anio=1500#seleccion=A');
  openAtlasAddress(browser, '/es/?atlas=1#seleccion=A');
  rememberAtlasEntry(browser, {});
  assert.deepEqual(calls, [['assign', 'https://x.test/es/?atlas=1&anio=1500#seleccion=A'], ['push', null, 'https://x.test/es/?atlas=1#seleccion=A'], ['reload']]);
});
