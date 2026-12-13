import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {splitLinkedText, linkTextMatches} from '../src/domain/people/biographyLinks.js';
import {buildEntityLinkIndex, entityMentions} from '../src/domain/links/entityLinks.js';

const read = path => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const json = path => JSON.parse(read(path));

const targets = [
  {kind: 'territorio', path: '/es/territorio/austria', names: ['Austria'], span: [1156, 1806]},
  {kind: 'territorio', path: '/es/territorio/castilla', names: ['Castilla'], span: [1065, 1715]},
  {kind: 'territorio', path: '/es/territorio/aragon', names: ['Aragón'], span: [1035, 1715]},
  {kind: 'territorio', path: '/es/territorio/saboya', names: ['Saboya'], span: [1003, 1860]},
  {kind: 'dinastia', path: '/es/dinastia/saboya', names: ['Saboya'], span: [1003, 1860]},
  {kind: 'dinastia', path: '/es/dinastia/habsburgo', names: ['Habsburgo'], span: [1000, 1780]},
  {kind: 'dinastia', path: '/es/dinastia/aquino', names: ['Aquino'], span: [1100, 1400]},
  {kind: 'territorio', path: '/es/territorio/como', names: ['Como'], span: [1100, 1500]},
  {kind: 'territorio', path: '/es/territorio/borgona-a', names: ['Borgoña'], span: [900, 1500]},
  {kind: 'territorio', path: '/es/territorio/borgona-b', names: ['Borgoña'], span: [900, 1500]},
];
const index = buildEntityLinkIndex(targets, 'es', ['Saladino'], ['Como']);
const found = (text, life = [1500, 1560]) => entityMentions([text], index, {life}).map(link => [link.t, link.p]);

test('8.6.0: a territory by its own name, never as part of another name', () => {
  assert.deepEqual(found('Fue rey de Castilla desde 1516.'), [['Castilla', '/es/territorio/castilla']]);
  assert.deepEqual(found('Casó con Margarita de Austria en 1497.'), [], 'part of a person’s name');
  assert.deepEqual(found('Gobernó Austria Interior.'), [], 'a longer name');
  assert.deepEqual(found('La corona de Aragón se unió.'), [], 'the crown is another entity');
  assert.deepEqual(found('En Castilla reinó su madre.'), [['Castilla', '/es/territorio/castilla']], 'a sentence that opens with a preposition');
  assert.deepEqual(found('Volvió a Castilla.', [1850, 1900]), [], 'out of the territory’s years');
  assert.deepEqual(found('Pasó por Borgoña.'), [], 'two territories share the name');
});

test('8.6.0: a house only in a dynastic phrase; a shared name by its context', () => {
  assert.deepEqual(found('Se casó con un príncipe de la casa de Habsburgo.'), [['Habsburgo', '/es/dinastia/habsburgo']]);
  assert.deepEqual(found('La alianza con los Habsburgo duró.'), [['Habsburgo', '/es/dinastia/habsburgo']]);
  assert.deepEqual(found('Nació en Aquino.', [1200, 1270]), [], 'never a bare house name');
  assert.deepEqual(found('Era duque de Saboya.'), [['Saboya', '/es/territorio/saboya']]);
  assert.deepEqual(found('Los Saboya ganaron Sicilia.'), [['Saboya', '/es/dinastia/saboya']]);
  assert.deepEqual(found('Viajó a Saboya.'), [], 'a house and a territory, without context');
  assert.deepEqual(found('Como duque, gobernó.'), [], 'a common word');
  assert.deepEqual(found('Fue señor de Como.', [1300, 1350]), [['Como', '/es/territorio/como']]);
});

test('8.6.0: a link falls on match number n, so an unfit first mention does not take it', () => {
  const texts = ['Su madre, Margarita de Austria, murió.', 'Después volvió a Austria y a Austria.'];
  const links = [{t: 'Austria', p: '/es/territorio/austria', n: 1}];
  const done = new Set();
  assert.deepEqual(splitLinkedText(texts[0], links, done), [texts[0]]);
  assert.deepEqual(splitLinkedText(texts[1], links, done), ['Después volvió a ', {t: 'Austria', p: '/es/territorio/austria'}, ' y a Austria.']);
  // A longer link keeps its words after it is placed: «Austria» inside it is never counted again.
  const both = [{t: 'Juan de Austria', p: '/es/persona/juan'}, {t: 'Austria', p: '/es/territorio/austria'}];
  const m = linkTextMatches(['Juan de Austria fue a Austria. Juan de Austria volvió.'], both);
  assert.equal(m.get('Austria').length, 1);
  assert.equal(m.get('Juan de Austria').length, 2);
});

test('8.6.0: the generated pages carry the new links, and every link falls on its text', () => {
  const slugs = json('../public/personas-meta/index.json');
  const fed = json(`../public/personas-meta/${slugs.FED2HOH}.json`);
  const paths = new Set(fed.enlacesBio.map(link => link.p));
  for (const p of ['/es/territorio/sicilia', '/es/territorio/jerusalen', '/es/territorio/napoles']) assert(paths.has(p), p);
  let linked = 0, territories = 0, houses = 0;
  for (const slug of Object.values(slugs)) {
    const person = json(`../public/personas-meta/${slug}.json`);
    const texts = person.biografiaExtensa?.length ? person.biografiaExtensa.map(part => part.texto) : [person.biografia || person.resumen];
    const links = person.enlacesBio || [];
    if (links.length) linked++;
    const matches = linkTextMatches(texts, links);
    for (const link of links) {
      assert(matches.get(link.t)?.[link.n || 0], `${person.nombre}: ${link.t}`);
      if (link.p.startsWith('/es/territorio/')) { territories++; assert.notEqual(link.t, 'Como'); }
      if (link.p.startsWith('/es/dinastia/')) houses++;
    }
    assert.equal(new Set(links.map(link => link.t)).size, links.length, `${person.nombre}: one link per text`);
  }
  assert(linked > 2600, `biografías con enlaces: ${linked}`);
  assert(territories > 3000 && houses > 1000, `${territories} territorios, ${houses} casas`);
});

test('8.6.0: story chapters link people, houses and territories, in the story file and in each chapter file', () => {
  const story = json('../public/historias-meta/borgona-el-reino-que-no-fue.json');
  const all = story.pasos.flatMap(step => step.enlaces || []);
  for (const p of ['/es/persona/luis-xi-de-francia', '/es/territorio/flandes', '/es/dinastia/habsburgo']) assert(all.some(link => link.p === p), p);
  const chapter = json('../public/historias-meta/borgona-el-reino-que-no-fue/capitulo/2.json');
  assert.deepEqual(chapter.pasos.map(step => step.enlaces || []), story.pasos.map(step => step.enlaces || []));
  assert.match(read('../package.json'), /generate-anios\.mjs && node scripts\/generate\/generate-enlaces\.mjs/);
});
