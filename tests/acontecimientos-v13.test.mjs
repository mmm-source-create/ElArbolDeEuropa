import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {EVENTOS} from '../src/content/eventos/index.js';
import {EVENTOS_V13} from '../src/content/eventos/eventosV13.js';
import {EVENT_ROUTES_V13} from '../src/content/eventos/rutasV13.js';
import {EVENT_ARTWORKS_V13} from '../src/content/eventos/artworksV13.js';
import {eventConnections} from '../src/content/eventos/conexiones.js';

// V13, phase 13.7: thirty new events; the catalogue closes at ninety.
test('V13: thirty new events bring the catalogue to ninety', () => {
  assert.equal(EVENTOS_V13.length, 30);
  assert.equal(EVENT_ROUTES_V13.length, 30);
  assert.ok(EVENTOS.length >= 90);
});

test('V13: each new event has three sections, roles for its people and a consequence', () => {
  for (const event of EVENTOS_V13) for (const locale of ['es', 'en']) {
    assert.ok(event[locale].secciones.length >= 3, `${event.id}/${locale}`);
    const {roles} = eventConnections(event, locale);
    assert.deepEqual(Object.keys(roles).sort(), [...event.personas].sort(), event.id);
  }
});

test('V13: each new event has a credited image with a full file and texts in both languages', () => {
  for (const {id} of EVENTOS_V13) {
    const art = EVENT_ARTWORKS_V13[id];
    assert.ok(art, id);
    assert.ok(fs.existsSync(`public${art.src}`), art.src);
    assert.ok(art.width <= 1280 && art.height <= 1400, art.src);
    assert.match(art.licenseUrl, /^https:\/\/creativecommons\.org\//, id);
    for (const locale of ['es', 'en']) assert.ok(art[locale].title && art[locale].caption && art[locale].alt && art[locale].date, `${id}/${locale}`);
  }
});
