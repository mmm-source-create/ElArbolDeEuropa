import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildBiographyLinkIndex, biographyLinks, splitLinkedText, nameForms, biographyRelatives} from '../src/domain/people/biographyLinks.js';

const read = path => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const json = path => JSON.parse(read(path));

test('8.0.0: name forms — full names, the short regnal name and the weak form without the numeral', () => {
  assert.deepEqual(nameForms('Federico II Hohenstaufen'), {full: ['Federico II Hohenstaufen'], short: ['Federico II'], weak: []});
  assert.deepEqual(nameForms('Juana I de Castilla'), {full: ['Juana I de Castilla'], short: ['Juana I'], weak: ['Juana de Castilla']});
  assert.deepEqual(nameForms('Inocencio III'), {full: ['Inocencio III'], short: [], weak: []});
  assert.deepEqual(nameForms('Saladino'), {full: ['Saladino'], short: [], weak: []});
  assert.deepEqual(nameForms('Saladino', false), {full: [], short: [], weak: []}, 'a single-word alias is never a form');
  assert.deepEqual(nameForms('Carlos V (I de España)'), {full: [], short: [], weak: []});
});

const people = [
  {id: 'S', names: ['Federico II Hohenstaufen'], nac: 1194, muer: 1250, path: '/es/persona/federico'},
  {id: 'P1', names: ['Inocencio III'], nac: 1160, muer: 1216, path: '/es/persona/inocencio-iii'},
  {id: 'F', names: ['Enrique VI del Sacro Imperio'], nac: 1165, muer: 1197, path: '/es/persona/enrique-vi-hre'},
  {id: 'E', names: ['Enrique VI de Inglaterra'], nac: 1421, muer: 1471, path: '/es/persona/enrique-vi-ing'},
  {id: 'G1', names: ['Guillermo I de Hesse'], nac: 1466, muer: 1515, path: '/es/persona/g1'},
  {id: 'G2', names: ['Guillermo I de Nassau'], nac: 1487, muer: 1559, path: '/es/persona/g2'},
  {id: 'C1', names: ['Clemente VII'], nac: 1478, muer: 1534, path: '/es/persona/clemente-vii'},
  {id: 'C2', names: ['Roberto de Ginebra', 'Clemente VII antipapa'], nac: 1342, muer: 1394, path: '/es/persona/roberto'},
];
const index = buildBiographyLinkIndex(people);

test('8.0.0: only the first mention by name is linked, never «el papa» or the repetitions', () => {
  const texts = ['Su tutor fue el papa Inocencio III. El papa murió en 1216.', 'Inocencio III había apoyado a su padre, Enrique VI.'];
  const links = biographyLinks({id: 'S', nac: 1194, muer: 1250}, texts, index, ['F']);
  assert.deepEqual(links.map(l => [l.t, l.id]), [['Inocencio III', 'P1'], ['Enrique VI', 'F']]);
  const done = new Set();
  const first = splitLinkedText(texts[0], links, done), second = splitLinkedText(texts[1], links, done);
  assert.deepEqual(first, ['Su tutor fue el papa ', {t: 'Inocencio III', p: '/es/persona/inocencio-iii'}, '. El papa murió en 1216.']);
  assert.deepEqual(second, ['Inocencio III había apoyado a su padre, ', {t: 'Enrique VI', p: '/es/persona/enrique-vi-hre'}, '.']);
});

test('8.0.0: a shared name is linked only when the biography settles it', () => {
  const subject = {id: 'X', nac: 1468, muer: 1509};
  // Two contemporaries named «Guillermo I» and no relative among them: not linked.
  assert.deepEqual(biographyLinks(subject, ['Su hermano Guillermo I partió.'], index, []), []);
  // The same name, when one of them is a relative.
  assert.deepEqual(biographyLinks(subject, ['Su hermano Guillermo I partió.'], index, ['G1']).map(l => l.id), ['G1']);
  // «Guillermo I de Sajonia» is a more specific person than the short form says.
  assert.deepEqual(biographyLinks(subject, ['Su primo Guillermo I de Sajonia murió.'], index, ['G1']), []);
  // A full name borne by two people: the one alive in the subject's lifetime.
  assert.deepEqual(biographyLinks({id: 'Y', nac: 1500, muer: 1558}, ['Clemente VII lo coronó.'], index, []).map(l => l.id), ['C1']);
  // The subject's own name is never linked; a contemporary short form without kin is.
  assert.deepEqual(biographyLinks({id: 'E', nac: 1421, muer: 1471}, ['Enrique VI fue rey.'], index, []), []);
});

test('8.0.0: relatives that settle a name reach grandparents, siblings, in-laws and grandchildren', () => {
  const tree = {A: {p: ['P', 'M'], c: ['C'], s: ['W']}, P: {p: ['GP'], c: ['A', 'B']}, M: {p: [], c: ['A', 'B']}, C: {p: ['A', 'W'], c: ['N'], s: ['CW']}, W: {p: ['WP'], c: ['C']}};
  const relatives = biographyRelatives('A', {parents: id => tree[id]?.p || [], children: id => tree[id]?.c || [], partners: id => tree[id]?.s || []});
  for (const id of ['P', 'M', 'GP', 'B', 'W', 'WP', 'C', 'N', 'CW']) assert(relatives.includes(id), id);
  assert(!relatives.includes('A'));
});

test('8.0.0: Frederick II links the popes of his life in both languages, as the editorial pilot did', () => {
  const index = json('../public/personas-meta/index.json');
  const es = json(`../public/personas-meta/${index.FED2HOH}.json`);
  const linked = Object.fromEntries(es.enlacesBio.map(l => [l.t, l.p]));
  assert.equal(linked['Inocencio III'], '/es/persona/inocencio-iii');
  assert.equal(linked['Honorio III'], '/es/persona/honorio-iii');
  assert.equal(linked['Gregorio IX'], '/es/persona/gregorio-ix');
  assert.equal(linked['Inocencio IV'], '/es/persona/inocencio-iv');
  assert(!es.enlacesBio.some(l => /^el /i.test(l.t)));
  const en = json('../public/english-meta/person-frederick-ii-of-the-holy-roman-empire.json');
  const linkedEn = Object.fromEntries(en.enlacesBio.map(l => [l.t, l.p]));
  assert.equal(linkedEn['Innocent III'], '/en/person/innocent-iii');
  assert.equal(linkedEn['Honorius III'], '/en/person/honorius-iii');
  assert.equal(linkedEn['Gregory IX'], '/en/person/gregory-ix');
  assert.equal(linkedEn['Innocent IV'], '/en/person/innocent-iv');
  for (const link of en.enlacesBio) assert.match(link.p, /^\/en\/(person|event|territory|dynasty)\//); // 8.6.0: also houses and territories
  // Every linked form occurs in the biography it links from.
  const text = es.biografiaExtensa.map(p => p.texto).join(' ');
  for (const link of es.enlacesBio) assert(text.includes(link.t), link.t);
});

test('8.0.0: the page renders the links and the generators compute them', () => {
  assert.match(read('../src/features/public/PersonPage.jsx'), /linkedParts\(biography\.map\(part=>part\.texto\),persona\.enlacesBio\)/);
  assert.match(read('../scripts/generate/generate-tree-base.mjs'), /enlacesBio: enlacesBiografia\(/);
  assert.match(read('../scripts/generate/generate-english.mjs'), /out\.enlacesBio=englishBioLinks\(out\)/);
});
