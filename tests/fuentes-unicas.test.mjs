import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {sourceKey, uniqueSources, canonicalSourceIndex, uniqueIndexes} from '../src/content/uniqueSources.js';

test('fuentes: una dirección aparece una sola vez y conserva todos sus pasajes', () => {
 assert.equal(sourceKey('https://www.Example.org/a/#x'), sourceKey('http://example.org/a'));
 assert.notEqual(sourceKey('https://pares.mcu.es/x?id=1'), sourceKey('https://pares.mcu.es/x?id=2'));
 const list = uniqueSources([
  {titulo: 'A', url: 'https://a.org/p', localizador: 'p. 1'},
  {titulo: 'B', url: 'https://b.org'},
  {titulo: 'A (otra)', url: 'https://www.a.org/p/', localizador: 'p. 2'},
  {titulo: 'A', url: 'https://a.org/p', localizador: 'p. 1'},
 ]);
 assert.deepEqual(list.map(s => s.titulo), ['A', 'B']);
 assert.equal(list[0].localizador, 'p. 1 · p. 2');
 const canonical = canonicalSourceIndex([{url: 'https://a.org'}, {url: 'https://b.org'}, {url: 'https://a.org/'}]);
 assert.deepEqual(canonical, [0, 1, 0]);
 assert.deepEqual(uniqueIndexes([2, 1, 0], canonical), [0, 1]);
});

test('fuentes: todas las listas públicas pasan por uniqueSources', () => {
 const files = {
  'src/features/public/ProfileLists.jsx': /uniqueSources\(given\)/,
  'src/features/public/EventPage.jsx': /uniqueSources\(\[data\.fechaFuente/,
  'src/features/public/YearPage.jsx': /uniqueSources\(data\.fuentes\)/,
  'src/features/public/TerritoryPage.jsx': /<SourcesCard fuentes=\{t\.fuentes\}/,
  'src/features/stories/StoryPage.jsx': /uniqueSources\(data\.fuentes/,
  'src/features/public/PersonPage.jsx': /uniqueSources\(part\.fuentes\)/,
 };
 for (const [file, pattern] of Object.entries(files)) assert.match(fs.readFileSync(file, 'utf8'), pattern, file);
 const page = fs.readFileSync('src/features/public/PersonPage.jsx', 'utf8');
 assert.match(page, /<EvidencePanel person=\{persona\} locale=\{locale\} embedded\/>/);
});
