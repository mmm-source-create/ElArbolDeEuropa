import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {EVENTOS_HISTORICOS, HISTORIAS} from '../src/data/historias.js';
import {BY_ID} from '../src/domain/genealogy/relations.js';
import {viewsFromLocation} from '../src/features/atlas/atlasViews.js';
import {personRecordUrl} from '../src/features/atlas/usePersonRecord.js';
import {searchPeople} from '../src/features/atlas/peopleSearch.js';
import {englishStoryName, englishLabel, englishEventNote} from '../src/features/english/v6/atlasNames.js';
import * as complete from '../src/features/english/v6/atlasPresentation.js';
import {staticImports} from '../scripts/audits/peso-paginas.mjs';
import {TRANSLATED_STORIES} from '../src/features/english/translatedRoutes.js';

const views = (address, phone = false) => {
  const url = new URL(address, 'https://example.org');
  return viewsFromLocation(url, {byId: BY_ID, stories: HISTORIAS, phone});
};

test('un enlace abre desde el principio solo lo que pide', () => {
  assert.deepEqual(views('/es/persona/carlos-v?atlas=1&vista=arbol'), {arbol: true, mapa: false});
  assert.deepEqual(views('/es?atlas=1&vista=mapa', true), {arbol: false, mapa: true});
  assert.deepEqual(views('/es?atlas=1&vista=ambos', true), {arbol: true, mapa: true});
  assert.deepEqual(views('/es?atlas=1'), {arbol: true, mapa: true});
  assert.deepEqual(views('/es?atlas=1', true), {arbol: true, mapa: false});
  assert.deepEqual(views('/es?atlas=1&conectar='), {arbol: true, mapa: false});
  assert.deepEqual(views('/es?atlas=1&historia=borgona', true), {arbol: true, mapa: true});
});

test('la ficha pide solo el registro de su persona, en su idioma', () => {
  assert.equal(personRecordUrl(BY_ID.CARLOS5, 'es'), '/personas-meta/carlos-v.json');
  assert.match(personRecordUrl(BY_ID.CARLOS5, 'en'), /^\/english-meta\/person-[a-z0-9-]+\.json$/);
});

test('el buscador del Atlas encuentra por nombre sin importar los acentos', () => {
  assert.ok(searchPeople('felipe ii', 'es').some(item => (item.id || item) === 'FEL2ESP'));
});

test('al abrir el Atlas no llegan la bibliografía, las evidencias ni los textos ingleses', () => {
  const start = staticImports('src/features/atlas/Explorer.jsx');
  for (const file of ['src/content/sources.js', 'src/evidence/claims.js', 'src/evidence/atlasEvidence.js', 'src/generated/englishProfilesRuntime.json',
    'src/generated/englishStoryContentRuntime.json', 'src/features/english/v6/atlasNotes.js', 'src/features/english/v6/atlasNames.js', 'src/features/atlas/EuropeYearView.jsx', 'src/features/atlas/AtlasCrowns.jsx'])
    assert.ok(!start.has(file), file);
  const names = staticImports('src/features/english/v6/atlasNames.js');
  assert.deepEqual([...names.keys()].slice(1).toSorted(), ['src/generated/englishLabelsRuntime.json', 'src/generated/englishNamesRuntime.json']);
});

test('los nombres ingleses que abren el Atlas son los de la presentación completa', () => {
  const names = JSON.parse(readFileSync('src/generated/englishNamesRuntime.json', 'utf8'));
  assert.equal(Object.keys(names.people).length, PERSONAS.length);
  for (const {id} of PERSONAS) {
    const profile = complete.englishProfileFor(id);
    assert.equal(names.people[id][0], profile.name, id);
  }
  for (const {id} of TRANSLATED_STORIES) assert.ok(englishStoryName(id)?.title, id);
  assert.equal(englishLabel('Francia'), 'France');
  for (const event of EVENTOS_HISTORICOS) if (event.descripcion) assert.equal(englishEventNote(event), complete.englishNote(event.descripcion), event.id);
});

test('la lista corta de personas documentadas y de fuentes de coronas está completa', () => {
  const documented = JSON.parse(readFileSync('src/generated/documentedPeople.json', 'utf8'));
  assert.ok(documented.length > 3000 && documented.every(id => BY_ID[id]));
  assert.ok(JSON.parse(readFileSync('src/generated/crownSources.json', 'utf8')).every(source => source.url && source.titulo));
});
