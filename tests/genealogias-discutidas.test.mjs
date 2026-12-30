import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {DISPUTAS} from '../src/content/disputas/disputas.js';
import {DISPUTES_PATH, DISPUTES_SLUG} from '../src/content/disputas/rutas.js';
import {METHOD_SECTIONS} from '../src/content/metodologia.js';
import {SOURCE_SECTIONS} from '../src/content/sources.js';
import {CLAIM_REVIEWS} from '../src/evidence/claims.js';
import {staticRoute, validatePage, STATIC_SCHEMA} from '../src/features/public/staticData.js';
import {catalogMeta, publicMeta} from '../src/features/public/publicMeta.js';
import {translatedEquivalent} from '../src/features/english/routes.js';

const read = file => JSON.parse(fs.readFileSync(new URL(`../public/${file}`, import.meta.url), 'utf8'));
const other = locale => locale === 'es' ? 'en' : 'es';

test('each disputed parentage has its hypotheses and sources in both languages', () => {
  assert.equal(new Set(DISPUTAS.map(item => item.ancla)).size, DISPUTAS.length);
  for (const item of DISPUTAS) {
    assert(item.fuentes.length && item.fuentes.every(source => /^https:/.test(source.url) && !/wikipedia|wikidata/i.test(source.url) && source.es && source.en), item.id);
    assert(item.es.hipotesis.length >= 2);
    assert.deepEqual(item.es.hipotesis.map(option => [option.id, option.atlas]), item.en.hipotesis.map(option => [option.id, option.atlas]), `${item.id}: same hypotheses in both languages`);
    assert.equal(item.es.hipotesis.filter(option => option.atlas).length, item.campo ? 1 : 0, item.id);
    // What the page calls disputed is disputed on the profile too.
    if (item.campo) assert.equal(CLAIM_REVIEWS[`person:${item.id}:father`]?.certainty, 'disputed', item.id);
  }
});

test('page, routes, metadata and links from the profiles', () => {
  const slugs = read('personas-meta/index.json');
  for (const locale of ['es', 'en']) {
    const path = DISPUTES_PATH[locale], slug = DISPUTES_SLUG[locale], data = read(`catalogos/${slug}.json`);
    assert.deepEqual(staticRoute(`${path}/`), {kind: 'catalogo', slug, chapter: null, path});
    assert.equal(translatedEquivalent(path, other(locale)), DISPUTES_PATH[other(locale)]);
    assert(validatePage({schema: STATIC_SCHEMA, kind: 'catalogo', slug, chapter: null, path, data}));
    const meta = catalogMeta(slug, data);
    assert(publicMeta(meta).title.length <= 70);
    assert(meta.description.length >= 80 && meta.description.length <= 160, String(meta.description.length));
    assert.equal(data.casos.length, DISPUTAS.length);
    for (const link of data.casos.flatMap(item => item.enlaces)) assert(link.p.startsWith(`/${locale}/`), link.p);
  }
  for (const item of DISPUTAS) assert.equal(read(`personas-meta/${slugs[item.id]}.json`).disputa.p, `${DISPUTES_PATH.es}#${item.ancla}`);
});

test('the method comes before the bibliography and is the same in both languages', () => {
  const {es, en} = METHOD_SECTIONS;
  assert.deepEqual(es.map(part => [part.paragraphs.length, part.links?.length || 0]), en.map(part => [part.paragraphs.length, part.links?.length || 0]));
  assert.equal(SOURCE_SECTIONS[0].title, es[0].title);
  assert.equal(read('english-meta/methodology.json').sections[0].title, en[0].title);
});
