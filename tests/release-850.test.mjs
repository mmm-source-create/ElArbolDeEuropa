import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ANIOS} from '../src/content/anios/anios850.js';
import {YEARS, yearPath, yearCatalogSlug, yearFromPath, yearPageNear, YEAR_INDEX, YEAR_INDEX_SLUG} from '../src/content/anios/rutas.js';
import {HOME_YEARS} from '../src/features/public/homeYears.js';
import {HISTORICAL_EVENTS} from '../src/data/historicalEvents.js';
import {EVENTOS} from '../src/content/eventos/index.js';
import {staticRoute, validatePage, STATIC_SCHEMA} from '../src/features/public/staticData.js';
import {translatedEquivalent} from '../src/features/english/routes.js';
import {catalogMeta, publicMeta} from '../src/features/public/publicMeta.js';
import {yearJsonLd} from '../src/features/public/structuredData.js';
import manifest from '../src/features/public/homeMapManifest.json' with {type: 'json'};

const read = slug => JSON.parse(fs.readFileSync(new URL(`../public/catalogos/${slug}.json`, import.meta.url), 'utf8'));
const DATED = new Set(HISTORICAL_EVENTS.map(item => item.id)), EVENTS = new Set(EVENTOS.map(item => item.id));

test('8.5.0: eight years, the home time line, each with its written context in both languages', () => {
  assert.deepEqual(YEARS, HOME_YEARS);
  assert.equal(YEARS.length, 8);
  assert.deepEqual(ANIOS.map(item => item.anio), YEARS);
  for (const item of ANIOS) for (const locale of ['es', 'en']) {
    const text = item[locale];
    assert(text.resumen.length > 60 && text.resumen.length <= 180, `${item.anio} ${locale}: resumen ${text.resumen.length}`);
    assert(text.secciones.length >= 2);
    for (const part of text.secciones) {
      assert(part.fechas?.length, `${item.anio} ${locale}: ${part.titulo} sin fechas`);
      for (const id of part.fechas) assert(DATED.has(id), id);
      for (const id of part.eventos || []) assert(EVENTS.has(id), id);
    }
    assert.deepEqual(text.secciones.map(part => [part.fechas, part.eventos]), item.es.secciones.map(part => [part.fechas, part.eventos]), `${item.anio}: same sources in both languages`);
  }
  for (const year of YEARS) for (const theme of ['claro', 'oscuro']) for (const small of ['', '-800']) assert(manifest.assets[`mapa-${year}-${theme}${small}.webp`], `${year} ${theme}${small}`);
});

test('8.5.0: routes, static pages, alternates and metadata of the year pages', () => {
  for (const year of YEARS) for (const locale of ['es', 'en']) {
    const path = yearPath(year, locale), slug = yearCatalogSlug(year, locale);
    assert.deepEqual(yearFromPath(`${path}/`), {year, locale});
    assert.deepEqual(staticRoute(path), {kind: 'catalogo', slug, chapter: null, path});
    assert.equal(translatedEquivalent(path, locale === 'es' ? 'en' : 'es'), yearPath(year, locale === 'es' ? 'en' : 'es'));
    const data = read(slug);
    assert(validatePage({schema: STATIC_SCHEMA, kind: 'catalogo', slug, chapter: null, path, data}), `${slug} invalid`);
    assert.equal(data.alterna, yearPath(year, locale === 'es' ? 'en' : 'es'));
    assert(data.secciones.every(part => part.fuentes.length && part.fuentes.every(n => data.fuentes[n]?.url)));
    assert.equal(new Set(data.fuentes.map(f => f.url)).size, data.fuentes.length, `${slug}: repeated source`);
    assert(data.gobernantes.length >= 20, `${slug}: ${data.gobernantes.length} rulers`);
    assert(data.gobernantes.every(p => p.path && p.reinos.length && p.reinos.every(r => r.desde <= year && r.hasta >= year && r.path)));
    assert(data.cifras.estados > 300 && data.cifras.soberanos > 20 && data.cifras.personas > 100);
    assert(data.mapa.alt.includes(String(year)) && data.mapa.alt.length > 60);
    assert(data.hitos.length > 0 && data.hitos.length <= 24);
    const meta = catalogMeta(slug, data), full = publicMeta(meta);
    assert(full.title.length <= 70, full.title);
    assert(meta.description.length >= 80 && meta.description.length <= 160, `${slug}: ${meta.description.length}`);
    assert.equal(meta.path, path);
  }
  for (const locale of ['es', 'en']) {
    assert.deepEqual(staticRoute(YEAR_INDEX[locale]), {kind: 'catalogo', slug: YEAR_INDEX_SLUG[locale], chapter: null, path: YEAR_INDEX[locale]});
    assert.equal(read(YEAR_INDEX_SLUG[locale]).items.length, 8);
    assert(publicMeta(catalogMeta(YEAR_INDEX_SLUG[locale], read(YEAR_INDEX_SLUG[locale]))).title.length <= 70);
  }
  assert.equal(yearPageNear(1453), 1453);
  assert.equal(yearPageNear(1492), 1500);
  assert.equal(yearPageNear(1620), null);
});

// The page itself is checked in the built HTML (audit-ssg); here, its structured data.
test('8.5.0: structured data of a year page', () => {
  const ld = yearJsonLd(read('year-1789'), {path: '/en/europe/1789', description: 'x', siteUrl: 'https://treeofeurope.eu'});
  const page = ld['@graph'][0];
  assert.equal(page.temporalCoverage, '1789');
  assert.equal(page.inLanguage, 'en');
  assert.match(page.primaryImageOfPage.url, /\/home\/mapa-1789-claro\.webp$/);
  assert(page.citation.length > 0 && page.mentions.length >= 20);
  assert.equal(ld['@graph'][1].itemListElement.length, 3);
});
