import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {EVENTOS} from '../src/content/eventos/index.js';
import {EVENT_ARTWORKS_V11} from '../src/content/eventos/artworksV11.js';
import {EVENT_ARTWORKS_V13} from '../src/content/eventos/artworksV13.js';
import {EVENT_ARTWORKS_V14} from '../src/content/eventos/artworksV14.js';
import {EVENT_ARTWORKS_831} from '../src/content/eventos/artworks831.js';
import {EVENT_ARTWORKS_841} from '../src/content/eventos/artworks841.js';
import {STORIES_V10_ES, STORIES_V10_EN} from '../src/data/historiasV10.js';

// V11.4: every event page has three sourced sections and a credited image; three stories reach five chapters.
const ARTWORKS = {...EVENT_ARTWORKS_831, ...EVENT_ARTWORKS_841, ...EVENT_ARTWORKS_V11, ...EVENT_ARTWORKS_V13, ...EVENT_ARTWORKS_V14};

test('V11.4: every event has three or more sections in both languages, each citing an event source', () => {
  for (const event of EVENTOS) {
    for (const locale of ['es', 'en']) {
      const sections = event[locale].secciones;
      assert.ok(sections.length >= 3, `${event.id} ${locale}: ${sections.length}`);
      assert.equal(sections.length, event.es.secciones.length, `${event.id}: es/en`);
      for (const section of sections) {
        assert.ok(section.texto?.length > 80, `${event.id}: ${section.titulo}`);
        assert.ok(section.fuentes.length && section.fuentes.every(i => event.fuentes[i]?.url), `${event.id}: ${section.titulo}`);
      }
    }
  }
});

test('V11.4: every event has an image with source, licence, artist and bilingual caption', () => {
  for (const event of EVENTOS) {
    const art = ARTWORKS[event.id];
    assert.ok(art, event.id);
    assert.match(art.source, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/, event.id);
    assert.ok(art.license && art.artist && art.es.caption && art.en.caption, event.id);
  }
  assert.equal(Object.keys(EVENT_ARTWORKS_V11).length, 10);
  for (const art of Object.values(EVENT_ARTWORKS_V11)) {
    assert.equal(art.license, 'Public domain');
    assert.ok(fs.existsSync(`public${art.src}`), art.src);
    assert.ok(art.width <= 1280 && art.height <= 1400, art.src);
  }
});

test('V11.4: the Baltic, Fugger and Hanover stories have five chapters with sources', () => {
  for (const id of ['baltico-disputa', 'poder-fugger', 'coronas-hannover']) {
    const story = STORIES_V10_ES.find(s => s.id === id);
    assert.equal(story.pasos.length, 5, id);
    assert.equal(STORIES_V10_EN[id].content.pasos.length, 5, id);
    for (const step of story.pasos) assert.ok(step.fuentes.length && step.fuentes.every(Boolean), `${id} ${step.anio}`);
    const years = story.pasos.map(step => step.anio);
    assert.deepEqual(years, [...years].sort((a, b) => a - b), id);
  }
});
