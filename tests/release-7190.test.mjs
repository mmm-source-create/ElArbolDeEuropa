// 7.19.0: visibility for search and answer engines (GEO).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pageJsonLd} from '../src/features/public/structuredData.js';
import {entityMeta, publicMeta, HOME_META} from '../src/features/public/publicMeta.js';
import {staticRoute, validatePage, STATIC_SCHEMA} from '../src/features/public/staticData.js';
import {INFO_SLUGS, INFO_META} from '../src/features/public/infoPages.js';

const site = 'https://www.treeofeurope.eu';
const read = path => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const json = path => JSON.parse(read(path));
const graph = (kind, slug, data) => {
  const meta = publicMeta(entityMeta(kind, data, slug), site);
  return {meta, nodes: pageJsonLd({kind, slug, data}, meta, site)['@graph']};
};
const byType = (nodes, type) => nodes.find(n => n['@type'] === type);

// npm test runs before npm run generate in CI, so the pages are built here from
// small records instead of the generated catalogues.
const stats = {personas: 3226, dinastias: 571, territorios: 1049, historias: 61};

test('both homes describe the database as a Dataset with its current size', () => {
  const english = {path: '/en/', nombre: 'The history of Europe, seen as a network', type: 'home', description: 'A free interactive family tree of European royalty and nobility.', counts: {people: 3226, dynasties: 571, territories: 1049, stories: 61}};
  for (const [kind, slug, data] of [['catalogo', 'inicio', {nombre: 'Inicio', slug: 'inicio', stats}], ['english', 'home', english]]) {
    const {nodes} = graph(kind, slug, data);
    const dataset = byType(nodes, 'Dataset');
    assert.ok(dataset, `${kind}: falta el Dataset`);
    assert.equal(dataset.temporalCoverage, '1200/1800');
    assert.equal(dataset.isAccessibleForFree, true);
    assert.match(dataset.description, /3[.,]?226/);
    assert.equal(byType(nodes, 'WebSite').potentialAction['@type'], 'SearchAction');
  }
  assert.match(HOME_META.description, /árbol genealógico/i);
  assert.ok(HOME_META.description.length <= 160, String(HOME_META.description.length));
});

test('the Spanish information pages are static pages, and the About pages are AboutPages', () => {
  for (const slug of INFO_SLUGS) {
    const route = staticRoute(`/es/${slug}`);
    assert.deepEqual([route?.kind, route?.slug], ['catalogo', slug]);
    const data = {nombre: INFO_META[slug].title, slug};
    assert.ok(validatePage({schema: STATIC_SCHEMA, ...route, data}), slug);
    const {meta, nodes} = graph('catalogo', slug, data);
    assert.equal(meta.canonical, `${site}/es/${slug}`);
    assert.equal(nodes[0]['@type'], slug === 'proyecto' ? 'AboutPage' : 'WebPage');
  }
  assert.match(read('scripts/generate/generate-seo.mjs'), /INFO_META/);
  assert.match(read('scripts/generate/generate-english.mjs'), /\[aboutSummary,ENGLISH_ABOUT_USES,\.\.\.ENGLISH_ABOUT\]/);
  const about = {path: '/en/about', nombre: 'About The Tree of Europe', type: 'about', description: 'What the Atlas is.', sections: []};
  assert.equal(graph('english', 'about', about).nodes[0]['@type'], 'AboutPage');
});

test('llms.txt is generated on every build, not kept in the repository', () => {
  assert.match(JSON.parse(read('package.json')).scripts.generate, /generate-seo\.mjs && node scripts\/generate\/generate-llms\.mjs/);
  assert.match(read('.gitignore'), /^public\/llms\.txt$/m);
  const source = read('scripts/generate/generate-llms.mjs');
  for (const key of ['stats.personas', 'stats.dinastias', 'stats.territorios', "url('/es/proyecto')", "url('/en/about')"]) assert.ok(source.includes(key), key);
});
