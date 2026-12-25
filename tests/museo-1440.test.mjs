import {test, before, after} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {build} from 'vite';
import {JSDOM} from 'jsdom';
import {EXHIBITED} from '../src/content/eventos/exhibit.js';
import {eventCatalogSlug, eventRouteById} from '../src/content/eventos/rutas.js';

const read = slug => JSON.parse(fs.readFileSync(`public/catalogos/${slug}.json`, 'utf8'));
let renderEvent, renderEventsIndex, temp;
const env = process.env.NODE_ENV;
before(async () => {
  // Build through the SSG pipeline so generated JSON and JSX use the site's loaders.
  const root = fileURLToPath(new URL('../', import.meta.url));
  temp = fs.mkdtempSync(path.join(root, '.ssg-build-test-'));
  await build({root, configFile:false, publicDir:false, logLevel:'error', build:{
    ssr:'tests/fixtures/event-page-entry.jsx', outDir:temp, emptyOutDir:false,
    minify:false, rolldownOptions:{output:{entryFileNames:'entry.mjs'}}
  }});
  ({renderEvent, renderEventsIndex} = await import(pathToFileURL(path.join(temp, 'entry.mjs')).href));
});
after(() => {
  if (env === undefined) delete process.env.NODE_ENV;
  else process.env.NODE_ENV = env;
  if (temp) fs.rmSync(temp, {recursive:true, force:true});
});

for (const locale of ['es', 'en']) {
  test(`museum index (${locale}) preserves every event link and the featured artwork credits`, () => {
    const data = read(locale === 'es' ? 'eventos' : 'events-en');
    const page = JSDOM.fragment(renderEventsIndex(data, locale));
    const links = Array.from(page.querySelectorAll('.event-gallery a'), a => a.getAttribute('href'));
    assert.equal(links.length, data.items.length);
    assert.equal(page.querySelectorAll('.event-reel-work').length, EXHIBITED.length);
    for (const item of data.items) {
      assert.ok(links.includes(item.path));
      if (!EXHIBITED.includes(item.id)) continue;
      const {imagen} = read(eventCatalogSlug(eventRouteById(item.id), locale));
      assert.equal(item.imagen.full, imagen.src);
      for (const key of ['title','artist','source','collection','licenseUrl','caption','alt']) {
        assert.ok(item.imagen[key], item.id + ' ' + key);
        assert.equal(item.imagen[key], imagen[key]);
      }
    }
  });

  test(`museum pages (${locale}) retain dates, actions, full reproductions and citations`, () => {
    for (const id of ['pavia-1525','eleccion-carlos-1519','tirol-1274','kalmar-1397','muret-1213']) {
      const data = read(eventCatalogSlug(eventRouteById(id), locale));
      const page = JSDOM.fragment(renderEvent(data, locale));
      assert.equal(page.querySelectorAll('h1').length, 1);
      assert.equal(page.querySelector('h1').textContent, data.nombre);
      assert.equal(page.querySelector('.museum-primary').getAttribute('href'), data.mapa);
      assert.equal(!!page.querySelector('.is-framed'), ['tirol-1274','kalmar-1397'].includes(id));
      assert.equal(page.querySelector('.museum-info').textContent, locale === 'es' ? 'Sobre la obra' : 'About the artwork');
      assert.equal(page.querySelector('dialog img').getAttribute('alt'), data.imagen.alt);
      assert.equal(page.querySelector('dialog img').getAttribute('src'), data.imagen.src);
      assert.ok(page.querySelector('figcaption').textContent.includes(data.imagen.artist));
      assert.ok(page.querySelector('.event-page-facts a[href="' + data.fechaFuente.url + '"]'));
      for (const a of page.querySelectorAll('a[href^="#"]')) assert.ok(page.getElementById(a.hash.slice(1)), id + a.hash);
    }
  });
}
