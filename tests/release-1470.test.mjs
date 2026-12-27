import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {HISTORIAS} from '../src/data/historias.js';
import {STORY_COLLECTIONS, mainCollection, storyCollections} from '../src/features/stories/storyThemes.js';
import {startedStories} from '../src/features/stories/storyCatalogModel.js';
import {STORY_PROGRESS_KEY, readStoryProgress, saveStoryProgress} from '../src/features/stories/storyModel.js';

const json = path => JSON.parse(fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
const css = fs.readFileSync(new URL('../src/features/stories/storyCover.css', import.meta.url), 'utf8');
const covers = json('src/generated/storyCovers.json'), items = json('public/catalogos/historias.json').items;
const available = HISTORIAS.filter(story => story.disponible && story.pasos?.length);

test('every story has its own cover, and the English library shows the same one', () => {
  const english = new Map(json('public/english-meta/stories.json').stories.map(item => [item.id, item]));
  const seen = new Set();
  for (const {id} of available) {
    const cover = covers[id];
    assert.ok(cover, id);
    assert.ok(cover.obra?.src, id);
    const image = cover.obra.src;
    assert.ok(!seen.has(image), `repeated cover: ${id}`);
    seen.add(image);
    assert.deepEqual(items.find(item => item.id === id).portada, cover);
    const {tono, obra} = english.get(id).portada;
    assert.deepEqual([tono, obra.src], [cover.tono, image]);
  }
});

test('the works on the covers carry their author, source and licence', () => {
  for (const [id, {obra}] of Object.entries(covers)) if (obra) {
    assert.match(obra.source, /^https:\/\//, id);
    assert.match(obra.licenseUrl, /^https:\/\//, id);
    for (const copy of [obra.es, obra.en]) assert.ok(copy.title && copy.artist && copy.license, id);
  }
});

test('the colour of a story is the one of its collection, and no two collections share a colour', () => {
  assert.equal(new Set(STORY_COLLECTIONS.map(c => c.tono)).size, STORY_COLLECTIONS.length);
  for (const [id, {tono}] of Object.entries(covers)) {
    const main = mainCollection({id});
    assert.ok(storyCollections(id).includes(main.id), id);
    assert.equal(tono, main.tono, id);
  }
});

test('the light text keeps its contrast on every tone', () => {
  const colours = Object.fromEntries([...css.matchAll(/--story-(\w+): (#[0-9a-f]{6})/g)].map(m => [m[1], m[2]]));
  const luminance = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0);
  for (const {tono} of Object.values(covers)) assert.ok((luminance(colours.light) + .05) / (luminance(colours[tono]) + .05) > 6, tono);
});

test('every story is in a collection, and each collection is illustrated with its own stories', () => {
  for (const {id} of available) assert.ok(storyCollections(id).length, id);
  for (const {id, portada} of STORY_COLLECTIONS) assert.ok(storyCollections(portada).includes(id), `${id}: ${portada}`);
});

test('«Continue reading» starts with the story opened last', () => {
  const kept = new Map(), storage = {getItem: key => kept.get(key) ?? null, setItem: (key, value) => kept.set(key, value)};
  saveStoryProgress(storage, 'gioconda', 11, 2);
  assert.deepEqual(readStoryProgress(storage, 'gioconda', 11), {last: 2, read: [2], done: []});
  assert.ok(JSON.parse(kept.get(STORY_PROGRESS_KEY)).gioconda.at > 0);
  const stories = [{id: 'a', pasos: 3}, {id: 'b', pasos: 3}, {id: 'c', pasos: 2}];
  assert.deepEqual(startedStories(stories, {a: {last: 1, read: [1], at: 1}, b: {last: 2, read: [1, 2], at: 2}, c: {last: 2, read: [1, 2], done: [1, 2], at: 3}}).map(s => s.id), ['b', 'a']);
});
