// V12 · Territory pages: reviewed bilingual cards, ranks without gaps, location maps and their data.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {FICHAS_TERRITORIOS} from '../src/content/territorios/fichas.js';
import {FUENTES_FICHAS_TERRITORIOS} from '../src/content/territorios/fichasFuentes.js';
import {FUENTES_TERRITORIOS} from '../src/content/territorios/index.js';
import {TERRITORIOS} from '../src/data/territorios.js';
import {rankStages} from '../src/domain/government/territoryRank.js';
import {maskPath} from '../scripts/lib/contours.mjs';
import {slugPublico} from '../src/domain/people/personLabels.js';

const PARTS = ['origen', 'gobierno', 'desenlace'];
const meta = name => JSON.parse(fs.readFileSync(`public/territorios-meta/${slugPublico(name)}.json`, 'utf8'));

test('each reviewed card is complete in both languages, with a sorted timeline', () => {
  assert.ok(Object.keys(FICHAS_TERRITORIOS).length >= 22);
  for (const [name, card] of Object.entries(FICHAS_TERRITORIOS)) {
    assert.ok(TERRITORIOS[name], `${name} is not a territory`);
    for (const text of [card.resumen, card.summary]) assert.ok(text.length >= 200, `${name}: short summary`);
    for (const history of [card.historia, card.history]) for (const part of PARTS) assert.ok(history[part]?.length >= 100, `${name}: ${part}`);
    const years = card.evolucion.map(item => item.anio);
    assert.ok(years.length >= 4, `${name}: few milestones`);
    assert.deepEqual(years, [...new Set(years)].sort((a, b) => a - b), `${name}: years out of order or repeated`);
    for (const item of card.evolucion) for (const text of [item.texto, item.text]) assert.ok(text.length >= 30 && text.endsWith('.'), `${name} ${item.anio}: ${text}`);
  }
});

test('each reviewed card has its own reliable sources', () => {
  for (const {titulo, url, territorios} of FUENTES_FICHAS_TERRITORIOS) {
    assert.match(url, /^https:\/\//);
    assert.doesNotMatch(url, /wikipedia|wikimedia/i, titulo);
    for (const name of territorios) assert.ok(FICHAS_TERRITORIOS[name], `${titulo}: ${name}`);
  }
  for (const name of Object.keys(FICHAS_TERRITORIOS)) {
    assert.ok(FUENTES_FICHAS_TERRITORIOS.some(source => source.territorios.includes(name)), `${name}: no source`);
    const urls = FUENTES_TERRITORIOS[name].map(source => source.url);
    assert.equal(new Set(urls).size, urls.length, `${name}: repeated source`);
  }
});

test('the page data carry the history, its links and the map', () => {
  const poland = meta('Polonia');
  assert.deepEqual(poland.historia, FICHAS_TERRITORIOS.Polonia.historia);
  assert.ok(poland.enlaces.some(link => link.p.startsWith('/es/persona/')));
  assert.equal(poland.situacion.caja.length, 4);
  // A count of Barcelona does not borrow the link of his namesake in Provence (lote 978 added both).
  const counts = meta('Condado de Barcelona').enlaces.filter(link => link.t.startsWith('Ramón Berenguer'));
  assert.ok(counts.length >= 3);
  for (const link of counts) assert.match(link.p, /-de-barcelona$/, link.t);
  const english = JSON.parse(fs.readFileSync('public/english-meta/territory-poland.json', 'utf8'));
  assert.deepEqual(english.historia, FICHAS_TERRITORIOS.Polonia.history);
  assert.equal(english.evolucion.length, poland.evolucion.length);
});

test('every reviewed card reaches its English page', () => {
  const pages = new Map(fs.readdirSync('public/english-meta').filter(file => file.startsWith('territory-'))
    .map(file => JSON.parse(fs.readFileSync(`public/english-meta/${file}`, 'utf8'))).map(page => [page.key, page]));
  for (const name of Object.keys(FICHAS_TERRITORIOS)) assert.ok(pages.get(name)?.historia?.origen, name);
});

test('events of a territory fall in the years its people ruled there', () => {
  assert.ok(!meta('Polonia').eventos.some(event => event.titulo.startsWith('Jarnac')));
});

test('ranks return to the usual one after an exceptional phase', () => {
  const stages = meta('Polonia').etapas;
  assert.equal(stages.at(-1).clase, 'reino');
  assert.ok(stages.some(stage => stage.clase === 'principado' && stage.hasta === 1138));
  assert.deepEqual(rankStages({clase: 'reino'}, []), []);
  assert.deepEqual(rankStages({clase: 'reino', etapas: [{desde: 900, hasta: 949, clase: 'ducado'}]}, [{desde: 940, hasta: 960}, {desde: 961, hasta: 990}]),
    [{desde: 900, hasta: 949, clase: 'ducado'}, {desde: 950, hasta: 990, clase: 'reino'}]);
});

test('contours close and the silhouette of Europe exists', () => {
  const mask = new Uint8Array(100);
  for (let y = 3; y < 7; y++) for (let x = 3; x < 7; x++) mask[y * 10 + x] = 1;
  assert.match(maskPath(mask, 10, 10, {tolerance: 0, minArea: 1, x: 0, y: 0}), /^M.*[zZ]$/);
  assert.match(fs.readFileSync('public/mapas/europa-silueta.svg', 'utf8'), /id="tierra"/);
});
