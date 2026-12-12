import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {EVENTOS} from '../src/content/eventos/index.js';
import {EVENT_ROUTES, eventPath, eventRouteByDate} from '../src/content/eventos/rutas.js';
import {eventPagesByDate, eventPagesByAtlasId} from '../src/content/eventos/eventLinks.js';
import {eventNameForms, eventMentions} from '../src/domain/events/eventMentions.js';
import {onThisDayDays} from '../src/domain/time/onThisDay.js';
import {HISTORICAL_EVENTS} from '../src/data/historicalEvents.js';
import {EVENTOS_HISTORICOS} from '../src/data/historias.js';

const read = path => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const json = path => JSON.parse(read(path));
const dated = new Map(HISTORICAL_EVENTS.map(item => [item.id, item]));

test('8.2.0: each route names its date and, where the Atlas chronology has the event, its id there', () => {
  const atlasIds = new Set(EVENTOS_HISTORICOS.map(item => item.id));
  for (const event of EVENTOS) {
    const route = eventRouteByDate(event.fecha);
    assert.equal(route?.id, event.id, `${event.id}: rutas.js carries its date`);
    const base = dated.get(event.fecha).eventoBaseId;
    assert.equal(route.atlas, atlasIds.has(base) ? base : undefined, `${event.id}: Atlas id`);
  }
  assert.equal(eventPagesByDate().get('key643-pavia-1525').es, '/es/evento/batalla-de-pavia');
  assert.equal(eventPagesByAtlasId().get('PAVIA_1525').en, '/en/event/battle-of-pavia');
  assert(eventPagesByAtlasId().size >= 7);
});

test('8.2.0: mentions link the full name, with either first letter, once per event; a bare place does not', () => {
  assert.deepEqual(eventNameForms(['Batalla de Pavía', 'Pavía']), ['Batalla de Pavía', 'batalla de Pavía']);
  const events = [{id: 'pavia', path: '/es/evento/batalla-de-pavia', names: ['Batalla de Pavía']}, {id: 'lepanto', path: '/es/evento/batalla-de-lepanto', names: ['Batalla de Lepanto']}];
  const links = eventMentions(['Nació en Pavía. Tras la batalla de Pavía quedó preso.', 'Otra vez la batalla de Pavía; luego la Batalla de Lepanto.'], events);
  assert.deepEqual(links, [{t: 'batalla de Pavía', p: '/es/evento/batalla-de-pavia', id: 'pavia'}, {t: 'Batalla de Lepanto', p: '/es/evento/batalla-de-lepanto', id: 'lepanto'}]);
  assert.deepEqual(eventMentions(['La batalla de Pavíanova'], events), []);
});

test('8.2.0: «Hoy en la Historia» opens the event page from the title and keeps the person on the portrait', () => {
  const record = dated.get('key643-pavia-1525');
  const person = id => ({es: {nombre: id, path: `/es/persona/${id}`}, en: {nombre: id, path: `/en/person/${id}`}});
  const days = onThisDayDays({eventos: [record], person, eventPage: id => eventPagesByDate().get(id) || null});
  const entry = Object.values(days).flat().find(item => item.k === 'acontecimiento');
  assert.equal(entry.es.e, '/es/evento/batalla-de-pavia');
  assert.equal(entry.en.e, '/en/event/battle-of-pavia');
  assert(entry.es.p.startsWith('/es/persona/'));
  for (const file of ['../src/features/public/OnThisDay.jsx', '../src/features/public/DayPage.jsx']) assert.match(read(file), /href=\{text\.e \|\| text\.p\}/);
});

test('8.2.0: generated person pages and story chapters carry the event links', () => {
  const pavia = eventPath(EVENT_ROUTES.find(r => r.id === 'pavia-1525'), 'es');
  const slugs = json('../public/personas-meta/index.json');
  const francis = json(`../public/personas-meta/${slugs.FRAN1FRA}.json`);
  assert(francis.eventos?.some(item => item.p === pavia && item.anio === 1525), 'Francis I has the Pavia card');
  let cards = 0, inBio = 0;
  for (const slug of Object.values(slugs)) {
    const person = json(`../public/personas-meta/${slug}.json`);
    if (person.eventos?.length) cards++;
    if (person.enlacesBio?.some(link => link.p.startsWith('/es/evento/'))) inBio++;
  }
  assert(cards >= 40, `${cards} cards`);
  assert(inBio >= 8, `${inBio} biographies link an event`);
  const chapters = fs.readdirSync(new URL('../public/historias-meta/', import.meta.url)).filter(f => f.endsWith('.json'))
    .flatMap(f => json(`../public/historias-meta/${f}`).pasos || []).filter(step => step.enlaces?.length);
  assert(chapters.length >= 2, 'some story chapters link an event');
});

test('8.2.0: wiring of the Atlas chronology, the person card and the story text', () => {
  assert.match(read('../src/features/atlas/AtlasTimeline.jsx'), /eventPagesByAtlasId\(\)/);
  assert.match(read('../src/features/public/PersonPage.jsx'), /persona\.eventos\?\.length/);
  assert.match(read('../src/features/stories/StoryPage.jsx'), /<LinkedText text=\{step\.texto\} links=\{step\.enlaces\}\/>/);
  assert.match(read('../scripts/generate/generate-home.mjs'), /eventPage: id => EVENT_PAGES\.get\(id\)/);
});
