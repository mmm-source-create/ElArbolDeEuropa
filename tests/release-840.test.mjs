// 8.4.0: links inside house and territory texts, and Event markup on event pages.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {eventDate, eventJsonLd} from '../src/features/public/structuredData.js';

const read = path => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const site = 'https://www.treeofeurope.eu';

test('8.4.0: las fechas ISO del marcado solo dan el día si la fuente es gregoriana', () => {
  assert.equal(eventDate({valor: '1525-02-24', calendario: 'juliano', precision: 'dia'}), '1525');
  assert.equal(eventDate({valor: '1805-12-02', calendario: 'gregoriano', precision: 'dia'}), '1805-12-02');
  assert.equal(eventDate({valor: '1453', calendario: 'juliano', precision: 'anio'}), '1453');
  assert.equal(eventDate(null, 1212), '1212');
});

test('8.4.0: la página de un acontecimiento lleva un nodo Event con lugar, imagen y fuentes', () => {
  const data = {nombre: 'Batalla de Austerlitz', path: '/es/evento/batalla-de-austerlitz', anio: 1805, lugar: 'Austerlitz, Moravia',
    fecha: {valor: '1805-12-02', calendario: 'gregoriano', precision: 'dia'}, imagen: {src: '/eventos-img/a.webp'},
    personas: [{nombre: 'Napoleón I', slug: 'napoleon-i', path: '/es/persona/napoleon-i'}], fuentes: [{titulo: 'Britannica', url: 'https://www.britannica.com/event/Battle-of-Austerlitz'}]};
  const graph = eventJsonLd(data, {path: data.path, description: 'x', siteUrl: site})['@graph'];
  const event = graph.find(node => node['@type'] === 'Event'), page = graph.find(node => node['@type'] === 'WebPage');
  assert.equal(event.startDate, '1805-12-02');
  assert.equal(event.location.name, 'Austerlitz, Moravia');
  assert.equal(event.image, `${site}/eventos-img/a.webp`);
  assert.equal(page.about['@id'], `${site}/es/evento/batalla-de-austerlitz#event`);
  assert.equal(page.mentions[0].url, `${site}/es/persona/napoleon-i`);
  assert.equal(page.citation[0].url, 'https://www.britannica.com/event/Battle-of-Austerlitz');
  assert.ok(graph.some(node => node['@type'] === 'BreadcrumbList'));
});

test('8.4.0: los textos de casas y territorios enlazan la primera mención', () => {
  const generator = read('scripts/generate/generate-eventos.mjs');
  assert.match(generator, /data\.enlaces = found/);
  // V13: the generator and both pages take the texts of a house from dynastyTexts.
  assert.match(generator, /\? dynastyTexts\(data\)/);
  assert.match(read('src/domain/genealogy/dynastyTexts.js'), /\[data\?\.resumen \|\| '', data\?\.origen, data\?\.trayectoria, data\?\.legado\]/);
  assert.match(read('src/features/public/DynastyPage.jsx'), /linkedParts\(dynastyTexts\(d\),d\?\.enlaces\)/);
  assert.match(read('src/features/public/TerritoryPage.jsx'), /linkedParts\(territoryTexts\(t\),t\?\.enlaces\)/);
  assert.match(read('src/features/english/EnglishDynasty.jsx'), /<LinkedText parts=\{historyParts\[title\]\}\/>/);
});
