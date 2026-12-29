import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {STATIC_SCHEMA, validatePage} from '../src/features/public/staticData.js';
import {STATISTICS_PATH, STATISTICS_SLUG} from '../src/features/public/statisticsRoutes.js';
import {CLAIM_FIELD_EN} from '../src/evidence/claimFormat.js';
import {VIEW_PARAM} from '../src/features/public/catalog/useCatalogList.js';
import {statisticsPageData} from '../scripts/lib/statistics.mjs';
import HouseLinks from '../src/features/public/HouseLinks.jsx';

const catalogue = slug => JSON.parse(fs.readFileSync(`public/catalogos/${slug}.json`, 'utf8')).items;

test('the statistics page has the same figures in both languages', () => {
  const es = statisticsPageData('es', {people: catalogue('personas'), dynasties: catalogue('dinastias'), territories: catalogue('territorios')});
  const en = statisticsPageData('en', {people: catalogue('people-en'), dynasties: catalogue('dynasties-en'), territories: catalogue('territories-en')});
  for (const [locale, data] of [['es', es], ['en', en]]) assert.ok(validatePage({schema: STATIC_SCHEMA, kind: 'catalogo', slug: STATISTICS_SLUG[locale], path: STATISTICS_PATH[locale], data}), locale);
  for (const key of ['people', 'dynasties', 'territories', 'rulers', 'marriages', 'lovers', 'centuries']) assert.deepEqual(en[key], es[key], key);
  assert.equal(es.people, catalogue('personas').length);
  assert.deepEqual(en.coverage.fields.map(field => field.name), es.coverage.fields.map(field => CLAIM_FIELD_EN[field.name]));
  for (const key of ['houses', 'lands', 'longest', 'children']) {
    assert.equal(en[key].length, es[key].length, key);
    assert.ok(es[key].every(item => item.path.startsWith('/es/')), key);
  }
});

// What preferences-bootstrap.js leaves on the page before it is painted.
function boot(href, stored, progress = null) {
  const url = new URL(href, 'https://www.treeofeurope.eu'), root = {dataset: {}}, replaced = [];
  const location = {pathname: url.pathname, search: url.search, replace: path => replaced.push(path)};
  const document = {documentElement: root, createElement: () => ({}), head: {appendChild() {}}};
  vm.runInNewContext(fs.readFileSync('public/preferences-bootstrap.js', 'utf8'), {
    document, location, URLSearchParams, setTimeout() {}, window: {}, localStorage: {getItem: key => key === 'eade.catalog.view' ? stored : key === 'eade.storyProgress.v1' ? progress : null},
  });
  return {catalog: root.dataset.eadeCatalog, stories: root.dataset.eadeStories, replaced};
}

test('the indexes know the stored view before the first paint; the address wins', () => {
  assert.equal(boot('/es/dinastias', 'list').catalog, 'list');
  assert.equal(boot('/es/dinastias', null).catalog, undefined);
  assert.equal(boot('/es/dinastias?vista=list', null).catalog, 'list');
  assert.equal(boot('/es/dinastias?vista=gallery', 'list').catalog, undefined);
  globalThis.window = {localStorage: {getItem: key => key === 'eade.catalog.view' ? 'list' : null}};
  try { assert.equal(VIEW_PARAM.stored(), 'list'); } finally { delete globalThis.window; }
});

test('the stories page does not show other stories before the one being read', () => {
  const reading = JSON.stringify({gioconda: {last: 3, read: [1, 2]}});
  assert.equal(boot('/es/historias', null, reading).stories, 'reading');
  assert.equal(boot('/en/stories/', null, reading).stories, 'reading');
  assert.equal(boot('/es/historias?coleccion=cruzadas', null).stories, 'filtered');
  assert.equal(boot('/es/historias', null).stories, undefined);
  assert.equal(boot('/es/historias', null, 'null').stories, undefined);
  assert.equal(boot('/es/historias', null, '{').stories, undefined);
  assert.equal(boot('/es/historia/gioconda', null, reading).stories, undefined);
});

test('old links to the statistics panel lead to the page', () => {
  assert.deepEqual(boot('/es?atlas=1&panel=estadisticas', null).replaced, ['/es/estadisticas']);
  assert.deepEqual(boot('/en/?atlas=1&panel=cobertura', null).replaced, ['/en/statistics']);
  assert.deepEqual(boot('/es?atlas=1&panel=biografia', null).replaced, []);
});

test('houses with a documented tie come first within their group', () => {
  const house = slug => ({slug, nombre: slug, total: 1, resumen: `Resumen de ${slug}`});
  const tie = {id: 'lazo', origen: 'Capeto', destino: 'Dreux', etiqueta: 'Rama cadete', periodo: '1137', texto: 'Texto', personas: [], fundador: {slug: 'roberto'}};
  const html = renderToStaticMarkup(React.createElement(HouseLinks, {data: {casasOrigen: [house('Robertinos')], casasDerivadas: [house('Courtenay'), house('Dreux')], casasConectadas: [house('Champaña')], ramas: [tie]}}));
  assert.deepEqual([...html.matchAll(/<h3><a[^>]*>([^<]+)/g)].map(match => match[1]), ['Robertinos', 'Dreux', 'Courtenay', 'Champaña']);
});
