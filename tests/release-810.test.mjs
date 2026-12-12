import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {EVENTOS} from '../src/content/eventos/index.js';
import {EVENT_ROUTES, eventPath, eventCatalogSlug, EVENT_INDEX, EVENT_INDEX_SLUG} from '../src/content/eventos/rutas.js';
import {HISTORICAL_EVENTS} from '../src/data/historicalEvents.js';
import {TERRITORIOS} from '../src/data/territorios.js';
import {staticRoute, validatePage, STATIC_SCHEMA} from '../src/features/public/staticData.js';
import {translatedEquivalent} from '../src/features/english/routes.js';
import {entityMeta, publicMeta} from '../src/features/public/publicMeta.js';
import {formatEventDate} from '../src/features/public/eventDates.js';

const read = path => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const json = path => JSON.parse(read(path));
const dated = new Map(HISTORICAL_EVENTS.map(item => [item.id, item]));

test('8.1.0: every event is complete in both languages, dated by the model and with sources for each section', () => {
  assert(EVENTOS.length >= 14);
  assert.deepEqual(EVENT_ROUTES.map(r => r.id), EVENTOS.map(e => e.id), 'rutas.js lists the same events, in the same order');
  for (const event of EVENTOS) {
    assert(dated.has(event.fecha), `${event.id}: ${event.fecha} is in the dates model`);
    assert(dated.get(event.fecha).fuentes?.length, `${event.id}: the date has a source`);
    assert(event.fuentes.length && event.fuentes.every(f => /^https:\/\//.test(f.url) && f.titulo && f.localizador && f.localizadorEn), event.id);
    for (const name of event.territorios) assert(TERRITORIOS[name], `${event.id}: ${name}`);
    const route = EVENT_ROUTES.find(r => r.id === event.id);
    for (const locale of ['es', 'en']) {
      const text = event[locale];
      assert.equal(route[locale], text.slug);
      assert(text.nombre && text.resumen && text.lugar, `${event.id}/${locale}`);
      assert(text.secciones.length >= 2, `${event.id}/${locale}: sections`);
      for (const part of text.secciones) {
        assert(part.titulo && part.texto.length > 80, `${event.id}/${locale}: ${part.titulo}`);
        assert(part.fuentes.length && part.fuentes.every(n => event.fuentes[n]), `${event.id}/${locale}: sources of ${part.titulo}`);
      }
      assert(!/\b1[0-9]{3}-\d\d-\d\d\b/.test(JSON.stringify(text)), 'dates come from the model, not from the text file');
    }
    assert.equal(event.es.secciones.length, event.en.secciones.length, `${event.id}: same sections in both languages`);
  }
});

test('8.1.0: event routes, their indexes and the language alternates', () => {
  for (const route of EVENT_ROUTES) for (const locale of ['es', 'en']) {
    const path = eventPath(route, locale);
    assert.deepEqual(staticRoute(path), {kind: 'catalogo', slug: eventCatalogSlug(route, locale), chapter: null, path});
    assert.equal(translatedEquivalent(path, locale === 'es' ? 'en' : 'es'), eventPath(route, locale === 'es' ? 'en' : 'es'));
  }
  assert.equal(eventPath(EVENT_ROUTES.find(r => r.id === 'pavia-1525'), 'es'), '/es/evento/batalla-de-pavia');
  assert.equal(eventPath(EVENT_ROUTES.find(r => r.id === 'pavia-1525'), 'en'), '/en/event/battle-of-pavia');
  assert.deepEqual(staticRoute('/es/eventos'), {kind: 'catalogo', slug: EVENT_INDEX_SLUG.es, chapter: null, path: EVENT_INDEX.es});
  assert.deepEqual(staticRoute('/en/events'), {kind: 'catalogo', slug: EVENT_INDEX_SLUG.en, chapter: null, path: EVENT_INDEX.en});
  assert.equal(translatedEquivalent('/es/eventos', 'en'), '/en/events');
  for (const bad of ['/es/evento/batalla-inexistente', '/en/event/batalla-de-pavia', '/es/evento/Batalla-de-Pavia']) assert.equal(staticRoute(bad), null, bad);
});

test('8.1.0: the generated pages validate, link the people they name and carry title, description and alternates', () => {
  const data = json('../public/catalogos/evento-batalla-de-pavia.json');
  const page = {schema: STATIC_SCHEMA, ...staticRoute('/es/evento/batalla-de-pavia'), data};
  assert(validatePage(page));
  assert(!validatePage({...page, data: {...data, secciones: []}}));
  assert.equal(data.fecha.valor, '1525-02-24');
  assert(data.personas.some(p => p.id === 'CARLOS5'));
  assert(data.historias.some(h => h.path.startsWith('/es/historia/el-tablero-de-italia/capitulo/')));
  const meta = publicMeta(entityMeta('catalogo', data, page.slug));
  assert.equal(meta.title, 'Batalla de Pavía (1525) — El Árbol de Europa');
  assert(meta.alternates.some(a => a.hreflang === 'en' && a.href.endsWith('/en/event/battle-of-pavia')));
  assert(data.enlaces.some(l => l.t === 'Carlos V' && l.p === '/es/persona/carlos-v'));
  assert.equal(data.mapa, '/es?atlas=1&escena=europa&anio=1525');
  const en = json('../public/catalogos/event-battle-of-pavia.json');
  assert.equal(publicMeta(entityMeta('catalogo', en, en.slug)).lang, 'en');
  for (const route of EVENT_ROUTES) for (const locale of ['es', 'en']) assert(validatePage({schema: STATIC_SCHEMA, ...staticRoute(eventPath(route, locale)), data: json(`../public/catalogos/${eventCatalogSlug(route, locale)}.json`)}), route.id);
});

test('8.1.0: the indexes list every event in date order', () => {
  for (const locale of ['es', 'en']) {
    const data = json(`../public/catalogos/${EVENT_INDEX_SLUG[locale]}.json`);
    assert.equal(data.items.length, EVENTOS.length);
    const values = data.items.map(item => item.fecha.valor);
    assert.deepEqual(values, [...values].sort());
    assert(validatePage({schema: STATIC_SCHEMA, ...staticRoute(EVENT_INDEX[locale]), data}));
  }
  assert.equal(formatEventDate({valor: '1212-07-16', precision: 'dia'}, 'es'), '16 de julio de 1212');
  assert.equal(formatEventDate({valor: '1212-07-16', precision: 'dia'}, 'en'), '16 July 1212');
});

test('8.1.0: generated, listed in the sitemap and not uploaded twice', () => {
  assert.match(read('../package.json'), /generate-home\.mjs && node scripts\/generate\/generate-eventos\.mjs/);
  assert.match(read('../scripts/generate/generate-sitemap.mjs'), /\.\.\.eventoUrls/);
  assert.match(read('../scripts/generate/generate-seo.mjs'), /'eventos'/);
  assert.match(read('../scripts/prepare-cloudflare.mjs'), /\(evento\|event\)-\[a-z0-9-\]\+\\\.json/);
});
