import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {EVENTOS} from '../src/content/eventos/index.js';
import {HISTORIAS} from '../src/data/historias.js';
import {eventMentions} from '../src/domain/events/eventMentions.js';
import {EVENTOS_841} from '../src/content/eventos/eventos841.js';
import {EVENT_ARTWORKS_841} from '../src/content/eventos/artworks841.js';
import {EVENT_ROUTES, eventRouteById, eventCatalogSlug} from '../src/content/eventos/rutas.js';
import SOURCES from '../scripts/assets/sources/events-841.json' with {type:'json'};
const read = p => fs.readFileSync(new URL(p, import.meta.url), 'utf8');
const json = p => JSON.parse(read(p));
const page = (id, locale) => json(`../public/catalogos/${eventCatalogSlug(eventRouteById(id),locale)}.json`);

test('8.4.1: sixteen additions make 50 bilingual, illustrated events with sources by section', () => {
  assert.equal(EVENTOS_841.length,16);
  assert.ok(EVENTOS.length >= 50);
  assert.equal(EVENT_ROUTES.length,EVENTOS.length);
  assert.equal(new Set(EVENTOS.map(e=>e.id)).size,EVENTOS.length);
  assert.equal(Object.keys(EVENT_ARTWORKS_841).length,16);
  for (const event of EVENTOS_841) for (const locale of ['es','en']) {
    const data = page(event.id,locale);
    assert.equal(data.secciones.length,3);
    assert(data.secciones.every(section => section.texto.length > 80 && section.fuentes.length && section.fuentes.every(n => data.fuentes[n]?.localizador)),`${event.id}/${locale}: sources`);
    const art = data.imagen;
    assert(art.title && art.alt && art.caption && art.artist && art.date && art.collection,`${event.id}/${locale}: credits`);
    assert(fs.existsSync(new URL(`../public${art.src}`,import.meta.url)));
    assert(/^https:\/\/commons.wikimedia.org\/wiki\//.test(art.source));
    assert.equal(SOURCES[event.id].license,'Public domain');
    assert.match(SOURCES[event.id].sourceSha256,/^[a-f0-9]{64}$/);
    assert.notEqual(page(event.id,'es').imagen.caption,page(event.id,'en').imagen.caption);
  }
});

test('8.4.1: Hispanic events cite the Royal Academy of History or PARES first', () => {
  for (const id of ['granada-1492','cerinola-1503','gravelinas-1588','almansa-1707']) {
    const event = EVENTOS_841.find(e=>e.id===id);
    assert.match(new URL(event.fuentes[0].url).hostname,/^(dbe\.rah\.es|pares\.cultura\.gob\.es)$/,id);
  }
});

test('8.4.1: a page about a battle says which one it is, and Napoleon’s Lützen does not link to the one of 1632', () => {
  const lutzen = EVENTOS_841.find(e=>e.id==='lutzen-1632');
  assert.equal(lutzen.es.nombre,'Batalla de Lützen');
  assert.equal(lutzen.en.nombre,'Battle of Lützen');
  const napoleon = HISTORIAS.find(story=>story.id==='bastilla-waterloo').pasos.map(step=>step.texto);
  assert.ok(napoleon.some(text=>text.includes('Lützen')));
  assert.deepEqual(eventMentions(napoleon,[{id:lutzen.id,path:'/es/evento/batalla-de-lutzen-1632',names:[lutzen.es.nombre]}]),[]);
  const cerinola = page('cerinola-1503','es');
  assert.match(cerinola.secciones[1].texto,/28 de abril.*26/);
  assert.equal(page('granada-1492','es').atlas !== undefined || eventRouteById('granada-1492').atlas === 'GRANADA_1492',true);
});
