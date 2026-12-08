import test from 'node:test';
import assert from 'node:assert/strict';
import {HISTORIAS} from '../src/data/historias.js';
import {PERSONAS} from '../src/data/personas.js';
import {STORIES_751_EN} from '../src/data/historias751.js';
import {storyAtlasUrl, stepDateLabel, stepMonth} from '../src/features/stories/storyModel.js';
import {storyEditorialIssues} from '../src/content/storyEditorialPolicy.js';

const story = HISTORIAS.find(h => h.id === 'bastilla-waterloo');
const ids = new Set(PERSONAS.map(p => p.id));

test('7.5.1: «De la Bastilla a Waterloo» has thirteen chapters from July 1789 to June 1815, each with its month', () => {
  assert(story?.disponible);
  assert.equal(story.pasos.length, 13);
  assert.equal(story.pasos[0].fecha, '1789-07');
  assert.equal(story.pasos.at(-1).fecha, '1815-06');
  const months = story.pasos.map(stepMonth);
  assert(months.every(Boolean));
  assert.deepEqual(months, [...months].sort());
  for (const step of story.pasos) {
    assert(step.personas.every(id => ids.has(id)), step.titulo);
    assert(step.fuentes.length && step.fuentes.every(f => f.url.startsWith('https://')), step.titulo);
    assert(step.texto.length > 300, step.titulo);
  }
  const en = STORIES_751_EN['bastilla-waterloo'];
  assert.equal(en.enSlug, 'from-the-bastille-to-waterloo');
  assert.equal(en.content.pasos.length, 13);
  assert.deepEqual(en.content.pasos.map(p => p.fecha), story.pasos.map(p => p.fecha));
});

test('7.5.1: a chapter with a month opens the Atlas on that month and names it', () => {
  const url = new URL(storyAtlasUrl({...story, slug: 'de-la-bastilla-a-waterloo'}, 6, 'es'), 'https://example.org');
  assert.equal(url.searchParams.get('anio'), '1805');
  assert.equal(url.searchParams.get('fecha'), '1805-12');
  assert.equal(stepDateLabel(story.pasos[5], 'es'), 'diciembre de 1805');
  assert.equal(stepDateLabel(story.pasos[5], 'en'), 'December 1805');
  assert.equal(stepDateLabel({anio: 1500}, 'es'), '1500');
  assert.equal(stepMonth({anio: 1500, fecha: '1500-03'}), null);
  const other = HISTORIAS.find(h => h.id === 'kosciuszko-polonia-ocupada');
  assert.equal(new URL(storyAtlasUrl(other, 1, 'es'), 'https://example.org').searchParams.get('fecha'), null);
});

test('7.5.1: the new story meets the editorial policy', () => {
  const en = STORIES_751_EN['bastilla-waterloo'].content;
  const issues = storyEditorialIssues([story], {'bastilla-waterloo': {title: en.titulo, subtitle: en.subtitulo, description: en.descripcion, chapters: en.pasos.map(p => [p.titulo, p.texto])}});
  assert.deepEqual(issues, []);
});
