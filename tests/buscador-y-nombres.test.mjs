import test, {after, afterEach} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import React, {act} from 'react';
import {JSDOM} from 'jsdom';
import {rankedMatches} from '../src/features/search/rankedMatches.js';
import {groupedMatches, yearItems} from '../src/features/search/searchModel.js';
import {SEARCH_TOOLS} from '../src/features/search/tools.js';
import {kinLabel} from '../src/domain/genealogy/kinship.js';
import {splitLinkedText} from '../src/domain/people/biographyLinks.js';
import {PREVIEW_DIR, PREVIEW_FILES, previewFile} from '../src/features/previews/previewKey.js';

// Everything that waits goes before the first test: node:test starts as soon as one is declared.
const dom = new JSDOM('<div id="root"></div>', {url: 'https://treeofeurope.eu/es/persona/carlos-v', pretendToBeVisual: true});
for (const key of ['window', 'document', 'navigator', 'HTMLElement', 'Event', 'MouseEvent', 'KeyboardEvent', 'FocusEvent']) Object.defineProperty(globalThis, key, {value: key === 'window' ? dom.window : dom.window[key], configurable: true, writable: true});
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
dom.window.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
dom.window.HTMLDialogElement.prototype.close = function () { this.open = false; };
globalThis.fetch = async url => ({ok: true, text: async () => fs.readFileSync(`public${String(url).split('?')[0]}`, 'utf8')});
const {createRoot} = await import('react-dom/client');
const {default: SiteSearch} = await import('../src/features/search/SiteSearch.jsx');
const {default: NamePreviews} = await import('../src/features/previews/NamePreviews.jsx');

const read = file => JSON.parse(fs.readFileSync(`public/${file}.json`, 'utf8'));
const index = {es: read('catalogos/search-es').items, en: read('catalogos/search-en').items};
const first = (query, locale = 'es') => rankedMatches(index[locale], query)[0]?.item.path;

test('el buscador encuentra cada clase de página por su nombre', () => {
  assert.equal(first('carlos v'), '/es/persona/carlos-v');
  assert.equal(first('Carlos 5'), '/es/persona/carlos-v');
  assert.equal(first('trastamara'), '/es/dinastia/trastamara');
  assert.equal(first('castilla'), '/es/territorio/castilla');
  assert.equal(first('paz de westfalia'), '/es/evento/paz-de-westfalia');
  assert.equal(first('charles v', 'en'), '/en/person/charles-v');
  assert.equal(first('peace of westphalia', 'en'), '/en/event/peace-of-westphalia');
  for (const locale of ['es', 'en']) assert.deepEqual([...new Set(index[locale].map(item => item.type))].sort(), ['dynasty', 'event', 'person', 'question', 'story', 'territory', 'year']);
  assert.deepEqual(rankedMatches(index.es, 'c'), []);
});

test('un año abre su página, si la tiene, y Europa en el mapa', () => {
  assert.deepEqual(yearItems(index.es, '1500', 'es').map(item => item.path), ['/es/europa/1500', '/es?atlas=1&anio=1500&panel=europa']);
  assert.deepEqual(yearItems(index.en, ' 1503 ', 'en').map(item => item.path), ['/en?atlas=1&anio=1503&panel=europa']);
  for (const query of ['1900', '150', 'año 1500']) assert.deepEqual(yearItems(index.es, query, 'es'), []);
  assert.deepEqual(groupedMatches(index.es, '1525').slice(0, 2).map(group => group.type), ['year', 'event']);
});

test('los resultados van por clases y las herramientas responden a otras palabras', () => {
  const groups = groupedMatches(index.es, 'habsburgo', {tools: SEARCH_TOOLS.es});
  assert.equal(groups[0].type, 'dynasty');
  const people = groups.find(group => group.type === 'person');
  assert.equal(people.items.length, 6);
  assert.ok(people.total > 6);
  assert.equal(groupedMatches(index.es, 'parentesco', {tools: SEARCH_TOOLS.es}).find(group => group.type === 'tool').items[0].path, '/es?atlas=1&vista=arbol&conectar=');
});

test('el parentesco de un nombre se dice en pocas palabras y solo si consta', () => {
  const byId = {
    abuelo: {id: 'abuelo'}, padre: {id: 'padre', padre: 'abuelo', conyuges: ['madre']}, madre: {id: 'madre', conyuges: ['padre']}, tia: {id: 'tia', padre: 'abuelo', conyuges: ['tio']}, tio: {id: 'tio', conyuges: ['tia']},
    hijo: {id: 'hijo', padre: 'padre', madre: 'madre', conyuges: ['nuera']}, nuera: {id: 'nuera', conyuges: ['hijo']}, prima: {id: 'prima', madre: 'tia'}, otro: {id: 'otro'},
  };
  const women = ['madre', 'tia', 'nuera', 'prima'], sex = id => id === 'otro' ? null : women.includes(id) ? 'f' : 'm', say = (a, b, locale) => kinLabel(byId, a, b, {sex, name: id => id.toUpperCase(), locale});
  assert.equal(say('abuelo', 'hijo'), 'Abuelo de HIJO');
  assert.equal(say('hijo', 'abuelo'), 'Nieto de ABUELO');
  assert.equal(say('tia', 'hijo'), 'Tía de HIJO');
  assert.equal(say('hijo', 'tia', 'en'), 'Nephew of TIA');
  assert.equal(say('prima', 'hijo'), 'Prima hermana de HIJO');
  assert.equal(say('nuera', 'hijo'), 'Esposa de HIJO');
  assert.equal(say('nuera', 'padre'), 'Nuera de PADRE');
  assert.equal(say('padre', 'nuera', 'en'), 'Father-in-law of NUERA');
  assert.equal(say('tio', 'padre'), 'Cuñado de PADRE');
  assert.equal(say('otro', 'hijo'), null);
  assert.equal(say('nuera', 'tio'), null);
});

test('cada nombre enlazado tiene su ficha breve en el archivo que le toca', () => {
  const files = new Map();
  const preview = path => { const name = previewFile(path); if (!files.has(name)) files.set(name, read(`${PREVIEW_DIR.slice(1)}/${name}`)); return files.get(name)[path]; };
  assert.equal(fs.readdirSync(`public${PREVIEW_DIR}`).length, PREVIEW_FILES * 2);
  for (const file of ['personas-meta/carlos-v', 'english-meta/person-charles-v', 'personas-meta/isabel-i-de-castilla']) for (const link of read(file).enlacesBio) assert.ok(preview(link.p)?.n, link.p);
  const links = read('personas-meta/carlos-v').enlacesBio;
  assert.equal(links.find(link => link.t === 'Isabel de Portugal').k, 'Esposa de Carlos V');
  assert.equal(splitLinkedText('Con Isabel de Portugal.', links)[1].k, 'Esposa de Carlos V');
  assert.equal(preview('/es/persona/carlos-v').y, '1500–1558');
});

const pause = (time = 0) => act(async () => { await new Promise(done => setTimeout(done, time)); });
const until = async check => { for (let i = 0; i < 100; i++) { const value = check(); if (value) return value; await pause(20); } throw new Error('No ha llegado'); };
let root;
const mount = async element => { root = createRoot(document.getElementById('root')); await act(async () => root.render(element)); };
afterEach(async () => { if (root) await act(async () => root.unmount()); root = null; });
after(() => dom.window.close());

test('Ctrl K abre el buscador, las flechas recorren los resultados y Escape lo cierra', async () => {
  await mount(React.createElement(SiteSearch, {locale: 'es'}));
  assert.equal(document.querySelector('.site-search'), null);
  const shortcut = new KeyboardEvent('keydown', {key: 'k', ctrlKey: true, bubbles: true, cancelable: true});
  await act(async () => document.dispatchEvent(shortcut));
  assert.ok(shortcut.defaultPrevented);
  const input = await until(() => document.querySelector('.site-search input'));
  assert.equal(document.querySelectorAll('.site-search [role=option]').length, SEARCH_TOOLS.es.length);
  await act(async () => { Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(input, 'carlos v'); input.dispatchEvent(new Event('input', {bubbles: true})); });
  await until(() => document.querySelector('.site-search [role=option][href="/es/persona/carlos-v"]'));
  assert.equal(document.querySelector('[aria-selected=true]').getAttribute('href'), '/es/persona/carlos-v');
  await act(async () => input.dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowDown', bubbles: true, cancelable: true})));
  const chosen = document.querySelector('[aria-selected=true]');
  assert.notEqual(chosen.getAttribute('href'), '/es/persona/carlos-v');
  assert.equal(input.getAttribute('aria-activedescendant'), chosen.id);
  await act(async () => document.querySelector('.site-search').dispatchEvent(new Event('cancel', {cancelable: true})));
  assert.equal(document.querySelector('.site-search'), null);
});

const pointer = (type, target, pointerType, init = {}) => { const event = new MouseEvent(type, {bubbles: true, cancelable: true, ...init}); Object.defineProperty(event, 'pointerType', {value: pointerType}); target.dispatchEvent(event); return event; };
test('un nombre enseña su ficha al pasar por él y un panel al tocarlo', async () => {
  await mount(React.createElement(React.Fragment, null, React.createElement(NamePreviews, {locale: 'es'}), React.createElement('p', null, React.createElement('a', {className: 'public-bio-link', href: '/es/persona/isabel-de-portugal-isabportemp', 'data-kin': 'Esposa de Carlos V'}, 'Isabel de Portugal'))));
  const link = document.querySelector('p a');
  link.getClientRects = () => [{left: 10, top: 10, right: 90, bottom: 30, width: 80, height: 20}];
  await act(async () => pointer('pointerover', link, 'mouse'));
  assert.equal(document.querySelector('.name-preview'), null);
  const card = await until(() => document.querySelector('.name-preview'));
  assert.match(card.textContent, /Isabel de Portugal.*1503–1539.*Esposa de Carlos V/);
  assert.equal(link.getAttribute('aria-describedby'), card.id);
  await act(async () => document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true})));
  assert.equal(document.querySelector('.name-preview'), null);
  // With a mouse, a click still opens the page; with a finger, the panel.
  await act(async () => pointer('pointerdown', link, 'touch'));
  let click;
  await act(async () => { click = pointer('click', link, 'touch'); });
  assert.ok(click.defaultPrevented);
  const sheet = await until(() => document.querySelector('.name-sheet'));
  assert.equal(sheet.querySelector('.name-sheet-actions a').getAttribute('href'), link.getAttribute('href'));
  await act(async () => sheet.querySelector('.name-sheet-actions button').click());
  assert.equal(document.querySelector('.name-sheet'), null);
});
