import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {staticRoute, validatePage, STATIC_SCHEMA} from '../src/features/public/staticData.js';
import {translatedEquivalent} from '../src/features/english/routes.js';
import {pageJsonLd} from '../src/features/public/structuredData.js';
import {entityMeta, publicMeta} from '../src/features/public/publicMeta.js';
import {ALL_DAYS, dayPath, dayFromPath, daySlug} from '../src/features/public/onThisDayDates.js';

const read = path => fs.readFileSync(new URL(path, import.meta.url), 'utf8');

test('7.5.0: every day of the year has a page in each language, and the two point to each other', () => {
  assert.equal(ALL_DAYS.length, 366);
  const paths = new Set();
  for (const date of ALL_DAYS) for (const locale of ['es', 'en']) {
    const path = dayPath(date, locale), route = staticRoute(path);
    assert.deepEqual(route, {kind: 'catalogo', slug: daySlug(date, locale), chapter: null, path}, path);
    assert.deepEqual(dayFromPath(path), {...date, locale});
    assert.equal(translatedEquivalent(path, locale === 'es' ? 'en' : 'es'), dayPath(date, locale === 'es' ? 'en' : 'es'));
    paths.add(path);
  }
  assert.equal(paths.size, 732);
  assert.equal(dayPath({month: 2, day: 29}, 'es'), '/es/hoy-en-la-historia/29-de-febrero');
  assert.equal(dayPath({month: 7, day: 14}, 'en'), '/en/today-in-history/14-july');
  for (const bad of ['/es/hoy-en-la-historia/30-de-febrero', '/es/hoy-en-la-historia/01-de-enero', '/en/today-in-history/1-de-enero', '/es/hoy-en-la-historia/32-de-julio'])
    assert.equal(staticRoute(bad), null, bad);
});

test('7.5.0: a day page validates, with its title, description and language alternates', () => {
  const data = {nombre: '14 de julio en la Historia', slug: 'dia-07-14', month: 7, day: 14, items: [{y: 1789, v: '1789-07-14', c: 'gregoriano', k: 'acontecimiento', id: 'LUIS16', es: {t: 'Toma de la Bastilla', p: '/es/persona/luis-xvi'}, en: {t: 'Storming of the Bastille', p: '/en/person/louis-xvi'}}]};
  const page = {schema: STATIC_SCHEMA, ...staticRoute('/es/hoy-en-la-historia/14-de-julio'), data};
  assert(validatePage(page));
  assert(!validatePage({...page, data: {...data, items: []}}));
  const meta = publicMeta(entityMeta(page.kind, data, page.slug));
  assert.equal(meta.title, '14 de julio en la Historia — El Árbol de Europa');
  assert.match(meta.description, /^Lo que ocurrió un 14 de julio .*1 fecha /);
  assert.equal(meta.lang, 'es');
  assert(meta.alternates.some(a => a.hreflang === 'en' && a.href.endsWith('/en/today-in-history/14-july')));
  const en = publicMeta(entityMeta('catalogo', {...data, nombre: '14 July in History', slug: 'day-07-14'}, 'day-07-14'));
  assert.equal(en.lang, 'en');
  assert.equal(en.title, '14 July in History — The Tree of Europe');
});

test('7.5.0: the pages are generated, listed in the sitemap, linked from the home and not uploaded twice', () => {
  assert.match(read('../scripts/generate/generate-home.mjs'), /catalogos\/\$\{daySlug\(date, locale\)\}\.json/);
  assert.match(read('../scripts/generate/generate-sitemap.mjs'), /\.\.\.diaUrls/);
  assert.match(read('../scripts/generate/generate-seo.mjs'), /'efemerides'/);
  assert.match(read('../src/features/public/OnThisDay.jsx'), /href=\{dayPath\(date, locale\)\}/);
  assert.match(read('../src/features/public/CatalogStaticPage.jsx'), /<DayPage /);
  assert.match(read('../scripts/prepare-cloudflare.mjs'), /\(dia\|day\)-\\d\\d-\\d\\d\\\.json/);
});

test('day page JSON-LD lists the entries in visible order and uses the selected language', () => {
  const date = {month: 7, day: 14};
  const items = [
    {k: 'nacimiento', es: {t: 'Nacimiento', p: '/es/persona/p'}, en: {t: 'Birth', p: '/en/person/p'}},
    {k: 'acontecimiento', es: {t: 'Bastilla', p: '/es/historia/bastilla'}, en: {t: 'Bastille', p: '/en/story/bastille'}},
  ];
  for (const locale of ['es', 'en']) {
    const route = staticRoute(dayPath(date, locale));
    const data = {nombre: locale === 'en' ? '14 July in History' : '14 de julio en la Historia', ...date, items};
    const page = {...route, data};
    const meta = publicMeta(entityMeta(page.kind, data, page.slug));
    const [collection, trail] = pageJsonLd(page, meta)['@graph'];
    assert.equal(collection['@type'], 'CollectionPage');
    assert.equal(collection.inLanguage, locale);
    assert.equal(collection.url, meta.canonical);
    assert.equal(collection.mainEntity.numberOfItems, 2);
    assert.deepEqual(collection.mainEntity.itemListElement.map(item => [item.position, item.name, new URL(item.url).pathname]), [
      [1, items[1][locale].t, items[1][locale].p], [2, items[0][locale].t, items[0][locale].p],
    ]);
    assert.equal(trail.itemListElement.at(-1).item, meta.canonical);
    assert.equal(JSON.stringify(collection).includes('startDate'), false);
  }
});
