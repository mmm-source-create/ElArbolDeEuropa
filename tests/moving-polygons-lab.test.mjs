import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {createElement} from 'react';
import {resolverRuta} from '../src/app/routing.js';
import {CONTENT_SECURITY_POLICY} from '../scripts/lib/security-policy.mjs';
import {MP_CHAPTERS, MP_PEOPLE, MP_ERAS, MP_MAP, embedUrl, fullMapUrl} from '../src/features/labs/movingPolygonsLab.js';
import MovingPolygonsLabBody, {formatChapterDate} from '../src/features/labs/MovingPolygonsLabBody.jsx';

const catalogue = name => { const j = JSON.parse(fs.readFileSync(`public/catalogos/${name}.json`, 'utf8')); return j.items || j; };

test('las rutas del laboratorio resuelven en ambos idiomas', () => {
 assert.deepEqual(resolverRuta('/es/laboratorio/mapas-animados', ''), {locale: 'es', view: 'lab-moving-polygons'});
 assert.deepEqual(resolverRuta('/en/lab/animated-maps/', ''), {locale: 'en', view: 'lab-moving-polygons'});
});

test('la CSP solo admite marcos de Moving Polygons', () => {
 assert.match(CONTENT_SECURITY_POLICY, /frame-src https:\/\/www\.movingpolygons\.com(;|$)/);
 assert.equal(embedUrl(MP_MAP), 'https://www.movingpolygons.com/embed/chrisjager/burgundian-state-revolt-republic');
 assert.match(embedUrl(MP_MAP, {autoplay: false}), /\?autoplay=0$/);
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
