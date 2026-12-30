import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {PREGUNTAS} from '../src/content/preguntas/preguntas.js';
import {QUESTION_THEMES} from '../src/content/preguntas/temas.js';
import {QUESTION_ROUTES, QUESTION_INDEX, QUESTION_INDEX_SLUG, questionPath, questionCatalogSlug, questionCard, questionFromPath} from '../src/content/preguntas/rutas.js';
import {staticRoute, validatePage, STATIC_SCHEMA} from '../src/features/public/staticData.js';
import {catalogMeta, publicMeta} from '../src/features/public/publicMeta.js';
import {translatedEquivalent} from '../src/features/english/routes.js';
import {kinshipBetween, kinshipWords, sexIndex} from '../src/domain/genealogy/kinship.js';
import {atlasCard} from '../src/features/kinship/atlasCard.js';

const root = new URL('../', import.meta.url), read = file => JSON.parse(fs.readFileSync(new URL(file, root), 'utf8'));
const byId = Object.fromEntries(PERSONAS.map(person => [person.id, person]));
const other = locale => locale === 'es' ? 'en' : 'es';

test('ten questions, each one complete in both languages and with its sources', () => {
  assert.equal(PREGUNTAS.length, 10);
  assert.deepEqual(PREGUNTAS.map(item => item.id).sort(), QUESTION_ROUTES.map(item => item.id).sort());
  const themes = new Set(QUESTION_THEMES.map(item => item.id));
  for (const item of PREGUNTAS) {
    assert(themes.has(item.tema), item.id);
    assert.equal(item.cartel.length, 2);
    assert(item.fuentes.length >= 2, `${item.id}: ${item.fuentes.length} sources`);
    for (const source of item.fuentes) {
      assert.match(source.url, /^https:\/\//);
      assert.doesNotMatch(source.url, /wikipedia|wikidata/i);
    }
    assert.equal(item.es.secciones.length, item.en.secciones.length);
    assert.deepEqual(item.es.secciones.map(part => part.fuentes), item.en.secciones.map(part => part.fuentes), `${item.id}: same sources in both languages`);
    const cited = new Set(item.es.secciones.flatMap(part => part.fuentes));
    item.fuentes.forEach((_, n) => assert(cited.has(n), `${item.id}: source ${n} is not cited`));
  }
});

test('pages, routes, metadata and pictures of the questions', () => {
  const titles = new Set();
  for (const route of QUESTION_ROUTES) for (const locale of ['es', 'en']) {
    const path = questionPath(route, locale), slug = questionCatalogSlug(route, locale), data = read(`public/catalogos/${slug}.json`);
    assert.equal(questionFromPath(`${path}/`).route.id, route.id);
    assert.deepEqual(staticRoute(path), {kind: 'catalogo', slug, chapter: null, path});
    assert.equal(translatedEquivalent(path, other(locale)), questionPath(route, other(locale)));
    assert(validatePage({schema: STATIC_SCHEMA, kind: 'catalogo', slug, chapter: null, path, data}), slug);
    const meta = catalogMeta(slug, data), {title} = publicMeta(meta);
    assert.equal(meta.path, path);
    assert(title.length <= 70, title);
    assert(meta.description.length >= 80 && meta.description.length <= 160, `${slug}: ${meta.description.length}`);
    titles.add(title);
    assert(fs.existsSync(new URL(`public${questionCard(route, locale)}`, root)), questionCard(route, locale));
    assert(data.enlaces.length >= 3, `${slug}: ${data.enlaces.length} links`);
    for (const link of data.enlaces) assert(link.p.startsWith(`/${locale}/`), link.p);
  }
  assert.equal(titles.size, 20);
  for (const locale of ['es', 'en']) {
    assert.equal(staticRoute(QUESTION_INDEX[locale]).slug, QUESTION_INDEX_SLUG[locale]);
    assert.equal(translatedEquivalent(QUESTION_INDEX[locale], other(locale)), QUESTION_INDEX[other(locale)]);
    assert.equal(read(`public/catalogos/${QUESTION_INDEX_SLUG[locale]}.json`).items.length, 10);
  }
});

test('the profiles of the people lead to their questions', () => {
  const slugs = read('public/personas-meta/index.json');
  for (const item of PREGUNTAS) for (const id of item.personas) {
    const person = read(`public/personas-meta/${slugs[id]}.json`);
    assert(person.preguntas?.some(link => link.t === item.es.pregunta), `${id}: ${item.id}`);
  }
});

test('ties between two people are told from the recorded parents and marriages', () => {
  const sex = sexIndex(PERSONAS), name = id => byId[id].nombre;
  const short = (a, b, locale) => kinshipWords(kinshipBetween(byId, a, b), {name, sex, locale}).short;
  assert.equal(short('CARLOS5', 'MARIA1ING', 'es'), 'Eran primos hermanos');
  assert.equal(short('CARLOS5', 'MARIA1ING', 'en'), 'They were first cousins');
  assert.equal(short('FEL2ESP', 'MARIA1ING', 'es'), 'Estuvieron casados');
  assert.match(short('CARLOS5', 'FEL2ESP', 'es'), /padre/);
});

test('the card of the Atlas has the data of everyone in its tree', () => {
  for (const locale of ['es', 'en']) for (const pair of [['CARLOS5', 'MARIA1ING'], ['FEL2ESP', 'MARIA1ING'], ['CARLOS5', 'FEL2ESP']]) {
    const card = atlasCard(...pair, {locale}), people = new Set(card.people.map(person => person.id));
    for (const node of card.scene.nodes) assert(people.has(node.id), `${pair}: ${node.id}`);
    assert.deepEqual(card.ends.map(person => person.id), pair);
  }
});
