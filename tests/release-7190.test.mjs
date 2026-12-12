// 7.19.0: visibility for search and answer engines (GEO).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pageJsonLd} from '../src/features/public/structuredData.js';
import {entityMeta, publicMeta, HOME_META} from '../src/features/public/publicMeta.js';
import {staticRoute, validatePage, STATIC_SCHEMA} from '../src/features/public/staticData.js';
import {INFO_SLUGS} from '../src/features/public/infoPages.js';

const site = 'https://www.treeofeurope.eu';
const read = path => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const json = path => JSON.parse(read(path));
const graph = (kind, slug, data) => {
  const meta = publicMeta(entityMeta(kind, data, slug), site);
  return {meta, nodes: pageJsonLd({kind, slug, data}, meta, site)['@graph']};
};
const byType = (nodes, type) => nodes.find(n => n['@type'] === type);

test('both homes describe the database as a Dataset with its current size', () => {
  const stats = json('public/catalogos/inicio.json').stats;
  for (const [kind, slug, data] of [['catalogo', 'inicio', json('public/catalogos/inicio.json')], ['english', 'home', json('public/english-meta/home.json')]]) {
    const {nodes} = graph(kind, slug, data);
    const dataset = byType(nodes, 'Dataset');
    assert.ok(dataset, `${kind}: falta el Dataset`);
    assert.equal(dataset.temporalCoverage, '1200/1800');
    assert.equal(dataset.isAccessibleForFree, true);
    assert.match(dataset.description, new RegExp(String(stats.personas).replace(/\B(?=(\d{3})+$)/g, '[.,]?')));
    assert.equal(byType(nodes, 'WebSite').potentialAction['@type'], 'SearchAction');
  }
  assert.match(HOME_META.description, /árbol genealógico/i);
  assert.ok(HOME_META.description.length <= 160, String(HOME_META.description.length));
});

test('the Spanish information pages are static pages, and the About pages are AboutPages', () => {
  for (const slug of INFO_SLUGS) {
    const route = staticRoute(`/es/${slug}`);
    assert.deepEqual([route?.kind, route?.slug], ['catalogo', slug]);
    const data = json(`public/catalogos/${slug}.json`);
    assert.ok(validatePage({schema: STATIC_SCHEMA, ...route, data}), slug);
    const {meta, nodes} = graph('catalogo', slug, data);
    assert.equal(meta.canonical, `${site}/es/${slug}`);
    assert.equal(nodes[0]['@type'], slug === 'proyecto' ? 'AboutPage' : 'WebPage');
  }
  const about = json('public/english-meta/about.json');
  assert.equal(about.sections[0].title, 'In brief');
  assert.equal(graph('english', 'about', about).nodes[0]['@type'], 'AboutPage');
});

test('llms.txt is generated with the counts of this build', () => {
  const text = read('public/llms.txt'), stats = json('public/catalogos/inicio.json').stats;
  assert.match(text, /^# The Tree of Europe/);
  assert.match(text, /^> /m);
  for (const value of [stats.personas, stats.dinastias, stats.territorios]) assert.ok(text.includes(value.toLocaleString('en-GB')), String(value));
  assert.ok(text.includes('https://www.treeofeurope.eu/es/proyecto'));
});
