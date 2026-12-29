import {storiesOfTheDay} from '../src/features/public/dailyPick.js';
import {storyFaces} from '../scripts/lib/story-card.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {HOME_YEARS} from '../src/features/public/homeYears.js';

const read = path => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('every year of the home time line has a map in both themes', () => {
  for (const year of HOME_YEARS) for (const theme of ['claro', 'oscuro']) {
    const file = new URL(`../public/home/mapa-${year}-${theme}.webp`, import.meta.url);
    assert.ok(fs.existsSync(file), `${year} ${theme}`);
    assert.ok(fs.statSync(file).size > 50_000, `${year} ${theme} is too small to be the rendered map`);
  }
});

test('the time line previews a year on the page; only the button opens the Atlas', () => {
  const home = read('src/features/public/HomeContent.jsx');
  assert.match(home, /<button key=\{y\} type="button" aria-pressed=\{y === year\}[^>]*onClick=\{\(\) => onYear\(y\)\}/);
  assert.match(home, /<a className="home-atlas-open" href=\{`\/\$\{locale\}\?atlas=1&anio=\$\{year\}&panel=europa`\}>/);
  assert.match(home, /--home-map-light': `url\(\$\{mapImage\(year, false\)\}\)`/);
  assert.doesNotMatch(home, /Una vida lleva a otra|One life leads to another/);
});

test('the faces of a story go to the person who appears in most chapters, ties going to the first', async () => {
  const pass = (persona, ...personas) => ({persona, personas});
  // Charles V and Philip II appear in two chapters each; Charles V appears first. People without a portrait do not count.
  const story = {pasos: [pass('CARLOS5', 'CARLOS5', 'FEL2ESP'), pass('FEL2ESP', 'FEL2ESP', 'SIN-RETRATO'), pass('ISAB1CAST', 'CARLOS5', 'ISAB1CAST', 'SIN-RETRATO')]};
  assert.deepEqual(storyFaces(story, 4), ['CARLOS5', 'FEL2ESP', 'ISAB1CAST']);
  const home = JSON.parse(read('src/generated/home.json'));
  assert.equal(Object.keys(home.history.sovereigns).length, HOME_YEARS.length);
});

test('the home page shows each story with the cover of the stories index, in both languages', () => {
  const same = (cards, index) => {
    const byId = new Map(index.map(story => [story.id, story.portada]));
    assert.ok(cards.length >= 6);
    for (const card of cards) {
      assert.ok(card.portada?.obra?.src, card.id);
      assert.deepEqual(card.portada, byId.get(card.id), card.id);
    }
  };
  same(JSON.parse(read('src/generated/home.json')).historiasCarrusel, JSON.parse(read('public/catalogos/historias.json')).items);
  same(JSON.parse(read('public/english-meta/home.json')).stories, JSON.parse(read('public/english-meta/stories.json')).stories);
  assert.match(read('src/features/public/HomeContent.jsx'), /<StoryCover cover=\{story\.portada\}/);
});

test('the home page shows twelve other stories each day and every story comes round', () => {
  const cards = JSON.parse(read('public/catalogos/historias-del-dia.json'));
  assert.deepEqual(cards.es.map(story => story.id).sort(), cards.en.map(story => story.id).sort());
  for (const card of [...cards.es, ...cards.en]) assert.ok(card.portada?.obra?.src && card.desde && card.subtitulo && (card.path || card.slug), card.id);
  const ids = (key, items = cards.es) => storiesOfTheDay(items, key).map(story => story.id);
  assert.equal(new Set(ids('2026-12-26')).size, 12);
  assert.deepEqual(ids('2026-12-26'), ids('2026-12-26', cards.en));
  assert.ok(!ids('2026-12-27').some(id => ids('2026-12-26').includes(id)));
  const days = Array.from({length: Math.ceil(cards.es.length / 12)}, (_, i) => `2026-12-${20 + i}`);
  assert.equal(new Set(days.flatMap(day => ids(day))).size, cards.es.length);
  assert.deepEqual(storiesOfTheDay([], '2026-12-26'), []);
});

test('the current tab keeps a single underline on hover', () => {
  assert.match(read('src/ui/motion.css'), /:is\(header \.site-nav,\.site-nav\)>a\[aria-current="page"\]:is\(:hover,:focus-visible\)\{background-size:0 1px\}/);
});

test('generic English summaries are neutral and use English names', () => {
  const root = new URL('../src/features/english/v6/', import.meta.url);
  for (const batch of fs.readdirSync(root).filter(name => name.startsWith('batch-'))) {
    for (const file of fs.readdirSync(new URL(`${batch}/`, root))) {
      const text = fs.readFileSync(new URL(`${batch}/${file}`, root), 'utf8');
      assert.doesNotMatch(text, /(?:[Hh]is|[Hh]er|[Tt]heir|[Yy]our|[Ii]ts) (?:trajectory|career|path|track record) is linked to/, `${batch}/${file}`);
      for (const bad of ['They\'ll know', 'Cléneris', 'Holy Empire', 'Bisseglie', 'Sandeverino', 'Statamara', 'Great Chism', 'Thirty-Year War']) assert.equal(text.includes(bad), false, `${batch}/${file}: ${bad}`);
    }
  }
});

test('coin images show only the face with the king', () => {
  const sources = JSON.parse(read('scripts/assets/sources/portraits-609.json'));
  for (const id of ['HENRY2CYPRUS', 'JAMES2CYPRUS']) assert.equal(sources[id].encuadre, '50% 50%', id);
});
