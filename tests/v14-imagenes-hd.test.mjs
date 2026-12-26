import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import sharp from 'sharp';
import SOURCES from '../scripts/assets/sources/images-hd.json' with {type: 'json'};
import {EVENTOS} from '../src/content/eventos/index.js';
import {EVENTOS_V14} from '../src/content/eventos/eventosV14.js';
import {EVENT_ARTWORKS_831} from '../src/content/eventos/artworks831.js';
import {EVENT_ARTWORKS_841} from '../src/content/eventos/artworks841.js';
import {EVENT_ARTWORKS_V11} from '../src/content/eventos/artworksV11.js';
import {EVENT_ARTWORKS_V13} from '../src/content/eventos/artworksV13.js';
import {EVENT_ARTWORKS_V14} from '../src/content/eventos/artworksV14.js';
import {eventConnections} from '../src/content/eventos/conexiones.js';
import {IMAGE_VARIANTS} from '../src/data/imageVariants.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';

const ARTWORKS = {...EVENT_ARTWORKS_831, ...EVENT_ARTWORKS_841, ...EVENT_ARTWORKS_V11, ...EVENT_ARTWORKS_V13, ...EVENT_ARTWORKS_V14};

test('V14: every file named in an event srcSet exists and has the width it announces', async () => {
  for (const [id, art] of Object.entries(ARTWORKS)) for (const entry of art.srcSet.split(', ')) {
    const [src, width] = entry.split(' ');
    assert.equal((await sharp(`public${src}`).metadata()).width, Number.parseInt(width, 10), `${id}: ${src}`);
  }
});

test('V14: the events with a large original offer a wider file, and it stays light', () => {
  // The original of the Pragmatic Sanction is under 1500 px wide, so it only has a better 1280 px file.
  for (const id of [...Object.keys(SOURCES.events).filter(id => id !== 'pragmatica-1713'), ...EVENTOS_V14.map(event => event.id)]) {
    const wide = ARTWORKS[id].srcSet.split(', ').at(-1);
    assert.match(wide, /-2560\.webp \d+w$/, id);
    assert.ok(fs.statSync(`public${wide.split(' ')[0]}`).size < 2.5e6, id);
  }
});

test('V14: the portraits downloaded again are published with all their files', () => {
  for (const name of Object.keys(SOURCES.portraits)) {
    const entry = IMAGE_VARIANTS[`/personas-img/${name}.webp`];
    assert.ok(entry, name);
    for (const {src} of entry.variants) assert.ok(fs.existsSync(`public${src}`), src);
  }
  assert.ok(IMAGE_VARIANTS['/personas-img/MAXIM1.webp'].width >= 1000);
  assert.equal(IMAGENES_PERSONAS.GUILLERMO4BAV.archivo, '/personas-img/GUILLERMO4BAV_V14.webp');
});

test('V14: the union of Aragon and Barcelona is a full event, and the Bell of Huesca is told as a legend', () => {
  const event = EVENTOS.find(({id}) => id === 'union-aragon-barcelona-1137');
  for (const locale of ['es', 'en']) {
    assert.ok(event[locale].secciones.length >= 3);
    assert.deepEqual(Object.keys(eventConnections(event, locale).roles).sort(), [...event.personas].sort());
  }
  assert.match(JSON.stringify(event.es), /leyenda/);
  assert.match(JSON.stringify(event.en), /legend/i);
});
