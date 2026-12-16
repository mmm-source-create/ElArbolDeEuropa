import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {createElement} from 'react';
import {resolverRuta} from '../src/app/routing.js';
import {CONTENT_SECURITY_POLICY} from '../scripts/lib/security-policy.mjs';
import {MP_CHAPTERS, MP_PEOPLE, MP_ERAS, MP_MAP, embedUrl, fullMapUrl} from '../src/features/labs/movingPolygonsLab.js';
import MovingPolygonsLabBody, {formatChapterDate, ChapterSelector, ChapterDetail} from '../src/features/labs/MovingPolygonsLabBody.jsx';

import {chapterWindow, chapterIndexForKey, chapterEventPage} from '../src/features/labs/movingPolygonsNavigation.js';

const catalogue = name => { const j = JSON.parse(fs.readFileSync(`public/catalogos/${name}.json`, 'utf8')); return j.items || j; };

test('las rutas del laboratorio resuelven en ambos idiomas', () => {
 assert.deepEqual(resolverRuta('/es/laboratorio/mapas-animados', ''), {locale: 'es', view: 'lab-moving-polygons'});
 assert.deepEqual(resolverRuta('/en/lab/animated-maps/', ''), {locale: 'en', view: 'lab-moving-polygons'});
});

test('la CSP solo admite marcos de Moving Polygons', () => {
 assert.match(CONTENT_SECURITY_POLICY, /frame-src https:\/\/www\.movingpolygons\.com(;|$)/);
 assert.equal(embedUrl(MP_MAP), 'https://www.movingpolygons.com/embed/chrisjager/burgundian-state-revolt-republic?autoload=true');
 assert.match(embedUrl(MP_MAP, {autoplay: false}), /\?autoload=true&autoplay=0$/);
 assert.match(fullMapUrl(MP_MAP), /\/map\/chrisjager\//);
});

test('capítulos ordenados, traducidos y dentro de una época', () => {
 assert.equal(MP_CHAPTERS.length, 49);
 let last = '';
 for (const c of MP_CHAPTERS) {
  assert.match(c.date, /^\d{4}(-\d\d-\d\d)?$/);
  assert.ok(c.date > last, c.date); last = c.date;
  assert.ok(c.es && c.en && c.es !== c.en || /Rocroi|Venlo|Hulst/.test(c.en), c.en);
  const y = Number(c.date.slice(0, 4));
  assert.equal(MP_ERAS.filter(e => y >= e.from && y <= e.to).length, 1, c.date);
 }
 assert.equal(formatChapterDate('1524', 'es'), '1524');
 assert.match(formatChapterDate('1648-01-30', 'en'), /30 Jan 1648/);
});

test('las personas enlazadas existen y conservan nombre y slug en ES y EN', () => {
 const es = new Map(catalogue('personas').map(p => [p.id, p]));
 const en = new Map(catalogue('people-en').map(p => [p.id, p]));
 for (const c of MP_CHAPTERS) for (const id of c.people) assert.ok(MP_PEOPLE[id], id);
 for (const [id, p] of Object.entries(MP_PEOPLE)) {
  assert.ok(es.has(id) && en.has(id), id);
  assert.equal(p.es.slug, es.get(id).slug, id);
  assert.equal(`/en/person/${p.en.slug}`, decodeURIComponent(en.get(id).path), id);
  assert.equal(p.en.name, en.get(id).nombre, id);
 }
});

test('la página no carga el iframe hasta el clic y muestra el crédito', () => {
 for (const locale of ['es', 'en']) {
  const html = renderToStaticMarkup(createElement(MovingPolygonsLabBody, {locale}));
  assert.doesNotMatch(html, /<iframe/);
  assert.match(html, locale === 'es' ? /Mapa de <a[^>]*>Moving Polygons/ : /Map by <a[^>]*>Moving Polygons/);
  assert.match(html, locale === 'es' ? /href="\/es\/persona\/felipe-ii-de-borgona"/ : /href="\/en\/person\/philip-ii-of-burgundy"/);
 }
});

test('el puente solo acepta mensajes de Moving Polygons y construye órdenes válidas', async () => {
 const {parseEmbedMessage, embedCommand, chapterIndexForDate} = await import('../src/features/labs/movingPolygonsBridge.js');
 const ok = {origin: 'https://www.movingpolygons.com', data: {source: 'moving-polygons', type: 'mp:state', playing: true, date: '1477-02-01'}};
 assert.deepEqual(parseEmbedMessage(ok), {type: 'state', playing: true, date: '1477-02-01'});
 assert.equal(parseEmbedMessage({...ok, origin: 'https://evil.example'}), null);
 assert.equal(parseEmbedMessage({...ok, data: {...ok.data, source: 'otro'}}), null);
 assert.equal(parseEmbedMessage({...ok, data: {...ok.data, date: '<x>'}}).date, null);
 assert.deepEqual(parseEmbedMessage({...ok, data: {source: 'moving-polygons', type: 'mp:ready'}}), {type: 'ready'});
 assert.equal(parseEmbedMessage({origin: 'https://movingpolygons.com', data: {source: 'moving-polygons', type: 'mp:ready'}}), null);
 assert.equal(parseEmbedMessage({...ok, data: {...ok.data, date: '-0480-09-20'}}).date, '-0480-09-20');
 assert.equal(chapterIndexForDate(MP_CHAPTERS, '-0480-09-20'), -1);
 assert.equal(chapterIndexForDate([{date: '-0490-09-12'}, {date: '-0480-09-20'}, {date: '0012'}], '-0480-12-01'), 1);
 assert.deepEqual(embedCommand('seek', '-0480-09-20'), {source: 'tree-of-europe', type: 'mp:seek', date: '-0480-09-20'});
 assert.deepEqual(embedCommand('seek', '1585-08-17'), {source: 'tree-of-europe', type: 'mp:seek', date: '1585-08-17'});
 assert.deepEqual(embedCommand('pause'), {source: 'tree-of-europe', type: 'mp:pause'});
 assert.throws(() => embedCommand('seek', 'ayer'));
 assert.throws(() => embedCommand('stop'));
 const i1477 = MP_CHAPTERS.findIndex(c => c.date === '1477-01-05');
 assert.equal(chapterIndexForDate(MP_CHAPTERS, '1477-02-01'), i1477);
 assert.equal(chapterIndexForDate(MP_CHAPTERS, '1524-06-01'), MP_CHAPTERS.findIndex(c => c.date === '1524'));
 assert.equal(chapterIndexForDate(MP_CHAPTERS, '1300-01-01'), -1);
 assert.equal(embedUrl(MP_MAP, {autoplay: false, date: '1585-08-17'}), 'https://www.movingpolygons.com/embed/chrisjager/burgundian-state-revolt-republic?autoload=true&autoplay=0&date=1585-08-17');
});


test('el selector mantiene cinco vecinos y centra el capítulo salvo en los extremos', () => {
 for (const selected of [0, 1, 2]) assert.deepEqual(chapterWindow(MP_CHAPTERS, selected).map(c => c.i), [0, 1, 2, 3, 4]);
 assert.deepEqual(chapterWindow(MP_CHAPTERS, 19).map(c => c.i + 1), [18, 19, 20, 21, 22]);
 assert.deepEqual(chapterWindow(MP_CHAPTERS, 48).map(c => c.i), [44, 45, 46, 47, 48]);
 for (let selected = 0; selected < MP_CHAPTERS.length; selected++) {
  const visible = chapterWindow(MP_CHAPTERS, selected);
  assert.equal(visible.length, 5);
  assert(visible.some(c => c.i === selected));
 }
 assert.deepEqual(chapterWindow([], 0), []);
 for (const lang of ['es', 'en']) {
  const html = renderToStaticMarkup(createElement(ChapterSelector, {selected: 19, choose: () => {}, lang}));
  assert.equal((html.match(/role="option"/g) || []).length, 5);
  for (const position of [18, 19, 20, 21, 22]) assert(html.includes(`aria-posinset="${position}"`));
  assert.match(html, /aria-activedescendant="mp-chapter-19"/);
  assert.match(html, /id="mp-chapter-19" role="option" aria-selected="true"/);
 }
});

test('el selector admite flechas y principio/final sin salir de la cronología', () => {
 assert.equal(chapterIndexForKey('ArrowUp', 0, 49), 0);
 assert.equal(chapterIndexForKey('ArrowDown', 48, 49), 48);
 assert.equal(chapterIndexForKey('ArrowDown', 19, 49), 20);
 assert.equal(chapterIndexForKey('ArrowUp', 19, 49), 18);
 assert.equal(chapterIndexForKey('Home', 19, 49), 0);
 assert.equal(chapterIndexForKey('End', 19, 49), 48);
 assert.equal(chapterIndexForKey('Tab', 19, 49), null);
 assert.equal(chapterIndexForKey('ArrowDown', 0, 0), null);
});

test('el título enlaza solo una ficha publicada del acontecimiento nombrado, en su idioma y año', () => {
 const chapter = {date: '1525-02-24', es: 'Batalla de Pavía', en: 'Battle of Pavia', people: []};
 for (const lang of ['es', 'en']) {
  const events = catalogue(lang === 'en' ? 'events-en' : 'eventos');
  const event = chapterEventPage(chapter, lang, events);
  assert.equal(event.id, 'pavia-1525');
  const html = renderToStaticMarkup(createElement(ChapterDetail, {chapter, lang, eventPage: event}));
  assert(html.includes(`<h3><a href="${event.path}">${chapter[lang]}</a></h3>`));
  const plain = renderToStaticMarkup(createElement(ChapterDetail, {chapter, lang}));
  assert(plain.includes(`<h3>${chapter[lang]}</h3>`));
  assert.equal(chapterEventPage({...chapter, date: '1524-02-24'}, lang, events), null);
  assert.equal(chapterEventPage({...chapter, [lang]: 'Pavianova'}, lang, events), null);
  assert.equal(chapterEventPage(chapter, lang, [{...event, path: '/wrong-page'}]), null);
  assert.equal(chapterEventPage(chapter, lang, [event, {...event, id: 'ambiguous'}]), null);
  for (const item of MP_CHAPTERS) {
   const linked = chapterEventPage(item, lang, events);
   if (linked) assert(events.some(e => e.id === linked.id && e.path === linked.path));
  }
 }
});

test('8.7.1: el capítulo, el play y el carrusel van en una columna junto al mapa y su línea temporal', () => {
 for (const locale of ['es', 'en']) {
  const html = renderToStaticMarkup(createElement(MovingPolygonsLabBody, {locale}));
  const side = html.indexOf('class="mp-side"'), detail = html.indexOf('class="mp-detail"'), play = html.indexOf('class="mp-remote"'), carousel = html.indexOf('class="mp-chapter-selector"');
  const map = html.indexOf('class="mp-map-card"'), frame = html.indexOf('class="mp-frame"'), axis = html.indexOf('class="mp-axis"');
  assert.ok(side >= 0 && side < detail && detail < play && play < carousel && carousel < map, locale);
  assert.ok(map < frame && frame < axis, locale);
 }
 assert.match(embedUrl(MP_MAP, {controls: false}), /[?&]controls=0$/);
});

test('8.8.1: Cloudflare sirve la página de ambos laboratorios', () => {
 const source = fs.readFileSync('scripts/prepare-cloudflare.mjs', 'utf8');
 for (const route of ['/es/laboratorio/mapas-animados', '/en/lab/animated-maps', '/es/laboratorio/ficha-carlos-v', '/en/lab/charles-v-profile']) assert.ok(source.includes(`'${route}'`), route);
});

test('lab v2: la ficha del capítulo y el carrusel tienen alto fijo, sin depender del título ni de las personas', () => {
 const css = fs.readFileSync('src/features/labs/moving-polygons-lab.css', 'utf8');
 assert.match(css, /\.mp-detail h3 \{[^}]*-webkit-line-clamp: 2[^}]*height: calc\(2 \* 1\.15em\)/);
 assert.match(css, /\.mp-people \{ height: calc\(4 \* var\(--mp-chip\)/);
 assert.match(css, /\.mp-chapter-window \{[^}]*height: calc\(5 \* var\(--mp-row\)/);
 assert.match(css, /\.mp-chapter \{[^}]*height: var\(--mp-row\)/);
 assert(Math.max(...MP_CHAPTERS.map(c => c.people.length)) <= 4, 'la lista reserva sitio para cuatro personas');
 for (const lang of ['es', 'en']) {
  const empty = renderToStaticMarkup(createElement(ChapterDetail, {chapter: {...MP_CHAPTERS[0], people: []}, lang}));
  assert.match(empty, /<div class="mp-people"><p>/, 'sin personas, el aviso ocupa el mismo hueco');
 }
});
