import test from 'node:test';
import assert from 'node:assert/strict';
import {HISTORIAS} from '../src/data/historias.js';
import {PERSONAS} from '../src/data/personas.js';
import {STORIES_V17_EN} from '../src/data/historiasV17.js';
import {V607_PROFILES} from '../src/content/v607People.js';
import {storyEditorialIssues} from '../src/content/storyEditorialPolicy.js';

const ID = 'atleta-de-cristo', people = new Map(PERSONAS.map(p => [p.id, p]));
const story = HISTORIAS.find(h => h.id === ID), en = STORIES_V17_EN[ID].content;

test('«El atleta de Cristo»: twelve chapters in both languages, in order and with a living cast', () => {
  assert.equal(story.pasos.length, 12);
  assert.equal(en.pasos.length, 12);
  for (const [i, step] of story.pasos.entries()) {
    const other = en.pasos[i];
    assert.deepEqual([other.anio, other.personas], [step.anio, step.personas]);
    assert.ok(step.anio >= (story.pasos[i - 1]?.anio || 0), step.titulo);
    for (const id of step.personas) {
      const p = people.get(id);
      assert.ok(p && p.nac <= step.anio && p.muer >= step.anio, `${step.titulo}: ${id}`);
    }
    for (const copy of [step, other]) {
      assert.ok(copy.texto.split(/\s+/).length >= 60, copy.titulo);
      assert.ok(copy.fuentes.length && copy.fuentes.every(f => f.localizador && f.url.startsWith('https://') && !/wikipedia/.test(f.url)), copy.titulo);
    }
  }
  for (const id of ['STEPHEN3MOLD', 'PAPA_PIO2', 'PAPA_SIXTO4', 'VLAD3DRACULA', 'MATIAS1HUN', 'MEHMED2OSM']) assert.ok(story.pasos.some(p => p.personas.includes(id)), id);
  assert.ok(story.recomendadas.every(id => HISTORIAS.some(h => h.id === id)));
});

test('«El atleta de Cristo» meets the editorial policy', () => {
  assert.deepEqual(storyEditorialIssues([story], {[ID]: {title: en.titulo, subtitle: en.subtitulo, description: en.descripcion, chapters: en.pasos.map(p => [p.titulo, p.texto])}}), []);
});

test('Stephen III can be found as the athlete or champion of Christ and keeps «the Great»', () => {
  const p = people.get('STEPHEN3MOLD');
  assert.equal(p.sobrenombre, 'el Grande');
  for (const alias of ['Atleta de Cristo', 'Campeón de Cristo']) assert.ok(p.aliases.includes(alias), alias);
  assert.equal(V607_PROFILES.STEPHEN3MOLD.nickname, 'the Great');
  for (const alias of ['Athlete of Christ', 'Champion of Christ']) assert.ok(V607_PROFILES.STEPHEN3MOLD.aliases.includes(alias), alias);
  assert.equal(p.gobiernos[0].desdeFecha, '1457-04-14');
});
