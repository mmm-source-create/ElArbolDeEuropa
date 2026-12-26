// 14.9.0 · Visited and finished chapters, related stories, one work per cover, credit beside the portrait and the small titles.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {CatalogHeader} from '../src/features/public/catalog/CatalogTools.jsx';
import EmptyCatalog from '../src/features/public/catalog/EmptyCatalog.jsx';
import {startedStories} from '../src/features/stories/storyCatalogModel.js';
import {chapterSeconds, normalizeStoryProgress, readStoryProgress, resumeChapter, saveStoryProgress} from '../src/features/stories/storyModel.js';
import {relatedStories} from '../src/features/stories/storyRecommendations.js';

const json = path => JSON.parse(fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
const memory = () => {const kept = new Map(); return {getItem: key => kept.get(key) ?? null, setItem: (key, value) => kept.set(key, value)};};

test('opening a chapter visits it; only reading it to the end, or the mark, finishes it', () => {
  const storage = memory();
  saveStoryProgress(storage, 'gioconda', 11, 2);
  assert.deepEqual(readStoryProgress(storage, 'gioconda', 11), {last: 2, read: [2], done: []});
  saveStoryProgress(storage, 'gioconda', 11, 2, true);
  saveStoryProgress(storage, 'gioconda', 11, 5);
  assert.deepEqual(readStoryProgress(storage, 'gioconda', 11), {last: 5, read: [2, 5], done: [2]});
  saveStoryProgress(storage, 'gioconda', 11, 2, false);
  assert.deepEqual(readStoryProgress(storage, 'gioconda', 11).done, []);
});

test('the reader goes on at the last chapter opened or, once finished, at the next one pending', () => {
  assert.equal(resumeChapter({last: 3, done: [1, 2]}, 5), 3);
  assert.equal(resumeChapter({last: 3, done: [1, 2, 3]}, 5), 4);
  assert.equal(resumeChapter({last: 5, done: [3, 4, 5]}, 5), 1);
  assert.ok(chapterSeconds('uno dos') >= 4);
});

test('a story opened whole before 14.9.0 stays finished; a visited one does not', () => {
  assert.deepEqual(normalizeStoryProgress({last: 2, read: [1, 2]}, 'x', 2).done, [1, 2]);
  assert.deepEqual(normalizeStoryProgress({last: 2, read: [1, 2], done: []}, 'x', 2).done, []);
  assert.equal(startedStories([{id: 'x', pasos: 2}], {x: {last: 2, read: [1, 2], done: [1], at: 1}}).length, 1);
});

test('the closest story shares people, and an unrelated one is never recommended', () => {
  const story = (id, people, places, from, to) => ({id, people: new Map(people.map(key => [key, 1])), places: new Map(places.map(key => [key, 3])), from, to, collections: [], chosen: []});
  const all = [story('a', ['p1', 'p2'], ['castilla'], 1450, 1500), story('b', ['p1', 'p2'], [], 1450, 1500), story('c', [], ['castilla'], 1300, 1340), story('d', [], [], 1700, 1750)];
  assert.deepEqual(relatedStories(all[0], all).map(item => item.id), ['b', 'c']);
});

test('every story page says what each recommended story has in common, in both languages', () => {
  const [es, en] = [json('public/catalogos/historias.json').items, json('public/english-meta/stories.json').stories];
  assert.ok(es.length >= 69 && en.length >= 69);
  for (const {slug} of es.filter(item => item.disponible)) {
    const {recommendations} = json(`public/historias-meta/${slug}.json`);
    assert.ok(recommendations.length, slug);
    for (const {path, comparte} of recommendations) {
      assert.match(path, /^\/es\/historia\//);
      assert.ok(comparte.personas.length || comparte.territorios.length || comparte.anios, `${slug}: ${path}`);
    }
  }
});

test('the stories index links from its title to the search box', () => {
  const html = renderToStaticMarkup(createElement(CatalogHeader, {title: 'Historias', search: 'Ir al buscador'}));
  assert.match(html, /class="catalog-to-search"[^>]*href="#buscar"|href="#buscar"[^>]*class="catalog-to-search"/);
});

test('the empty search offers a way out and the lost page opens the Atlas in its language', () => {
  assert.match(renderToStaticMarkup(createElement(EmptyCatalog, {onClear() {}}, 'Nada')), /<button[^>]*class="public-secondary"/);
  const lost = fs.readFileSync(new URL('../src/features/public/NotFoundPage.jsx', import.meta.url), 'utf8');
  assert.match(lost, /href=\{`\$\{home\}\?atlas=1&continuar=1`\}/);
});

test('the paintings of the covers are published in two sizes, with their page on Commons', async () => {
  const {CUADROS} = await import('../src/content/historias/cuadros.js');
  for (const [id, {src, srcSet, source, es, en}] of Object.entries(CUADROS)) {
    for (const file of srcSet.split(', ').map(entry => entry.split(' ')[0])) assert.ok(fs.existsSync(new URL('../public' + file, import.meta.url)), file);
    assert.ok(srcSet.includes(src), id);
    assert.match(source, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/, id);
    assert.notEqual(es.title, en.title, id);
  }
});
