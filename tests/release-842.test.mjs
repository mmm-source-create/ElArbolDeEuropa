import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {SEO_OVERRIDES} from '../src/features/public/seoOverrides.js';
import {entityMeta} from '../src/features/public/publicMeta.js';
import {fitSentences} from '../src/features/public/seoText.js';

// The page data that pretest generates (the sitemap is built later, in generate).
const DIRS = {'/en/person/': 'english-meta/person-', '/en/dynasty/': 'english-meta/dynasty-', '/en/territory/': 'english-meta/territory-', '/en/story/': 'english-meta/story-',
  '/es/persona/': 'personas-meta/', '/es/dinastia/': 'dinastias-meta/', '/es/territorio/': 'territorios-meta/', '/es/historia/': 'historias-meta/'};
const published = path => Object.entries(DIRS).some(([prefix, dir]) => path.startsWith(prefix) && fs.existsSync(new URL(`../public/${dir}${path.slice(prefix.length)}.json`, import.meta.url)));

test('8.4.2: the hand-written titles fit, point to published pages and win over the generated ones', () => {
  const paths = Object.keys(SEO_OVERRIDES);
  assert(paths.length >= 30);
  for (const [path, {title, description}] of Object.entries(SEO_OVERRIDES)) {
    assert(title.length <= 70, `${path}: ${title.length}`);
    if (description) assert(description.length <= 160, `${path}: description ${description.length}`);
    assert(published(path), `${path} has no published page`);
  }
  const data = JSON.parse(fs.readFileSync(new URL('../public/dinastias-meta/nazari.json', import.meta.url), 'utf8'));
  assert.equal(entityMeta('dinastia', data, 'nazari').title, SEO_OVERRIDES['/es/dinastia/nazari'].title);
});

test('8.4.2: territory descriptions end on a whole sentence and keep the ruler count', () => {
  assert.equal(fitSentences(['Una frase corta. Otra frase que ya no cabe en el límite de prueba.'], 30), 'Una frase corta.');
  const bosnia = JSON.parse(fs.readFileSync(new URL('../public/english-meta/territory-bosnia.json', import.meta.url), 'utf8'));
  const description = entityMeta('english', bosnia).description;
  assert.match(description, /\.\s\d+ recorded rulers \(\d{4}–\d{4}\)\.$/);
});
