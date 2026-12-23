// V13 · Full house profiles: bilingual texts, branches worked out from the family tree and lands by year.
import test from 'node:test';
import assert from 'node:assert/strict';
import {FICHAS_DINASTIAS} from '../src/content/dinastias/fichas.js';
import {FUENTES_FICHAS_DINASTIAS} from '../src/content/dinastias/fichasFuentes.js';
import {auditDynastyProfile, branchByPerson, branchSummaries, buildDynastyProfile, landsIn} from '../src/domain/genealogy/dynastyBranches.js';
import {dynastyTexts, splitProfileParts} from '../src/domain/genealogy/dynastyTexts.js';
import {PERSONAS} from '../src/data/personas.js';

const profiles = Object.values(FICHAS_DINASTIAS);

test('each profile is complete in both languages', () => {
  assert.ok(profiles.length >= 3);
  for (const profile of profiles) {
    assert.ok(profile.capitulos.length >= 5, profile.casa);
    const items = [profile.fundador, ...profile.capitulos, ...profile.ramas, ...profile.matrimonios, ...profile.cronologia];
    for (const item of items) for (const text of [item.texto, item.text]) assert.ok(text?.length >= 20 && text.endsWith('.'), `${profile.casa}: ${text}`);
    for (const chapter of profile.capitulos) assert.ok(chapter.titulo && chapter.title && chapter.periodo && chapter.texto.length >= 250, `${profile.casa} ${chapter.id}`);
    for (const branch of profile.ramas) assert.ok(branch.nombre && branch.name, `${profile.casa} ${branch.id}`);
    for (const list of [profile.cronologia.map(i => i.anio), profile.matrimonios.map(i => i.anio), profile.cortes]) assert.deepEqual(list, [...new Set(list)].sort((a, b) => a - b), profile.casa);
  }
});

test('each profile has its own reliable sources', () => {
  for (const {casa} of profiles) assert.ok(FUENTES_FICHAS_DINASTIAS.filter(f => f.casas.includes(casa)).length >= 2, casa);
  for (const {url, casas} of FUENTES_FICHAS_DINASTIAS) {
    assert.match(url, /^https:\/\//);
    assert.doesNotMatch(url, /wikipedia|wikimedia/i);
    for (const casa of casas) assert.ok(FICHAS_DINASTIAS[casa], casa);
  }
});

test('every person of the lineage falls in one branch', () => {
  for (const profile of profiles) assert.deepEqual(auditDynastyProfile(profile, PERSONAS), []);
});

test('the nearest root in the male line decides the branch', () => {
  const habsburg = branchByPerson(FICHAS_DINASTIAS.Habsburgo, PERSONAS);
  assert.equal(habsburg.get('LADISLAOPOST'), 'albertina');
  assert.equal(habsburg.get('FED3HAB'), 'leopoldina');
  assert.equal(habsburg.get('FEL4ESP'), 'espanola');
  assert.equal(habsburg.get('LEOP1HRE'), 'austria-interior');
  assert.equal(habsburg.get('SIGFRANZTIROL'), 'tirol');
  assert.equal(habsburg.get('FRANC4MOD'), 'este');
  const piast = branchByPerson(FICHAS_DINASTIAS.Piast, PERSONAS);
  assert.equal(piast.get('CASI3'), 'cuyavia');
  assert.equal(piast.get('ANASWI'), 'swidnica');
  assert.equal(branchByPerson(FICHAS_DINASTIAS.Luxemburgo, PERSONAS).get('ISABELGORLITZ'), 'gorlitz');
});

test('lands leave out claims, rivals, regents and delegates', () => {
  const lands = (house, year) => landsIn(FICHAS_DINASTIAS[house], PERSONAS, year).flatMap(b => b.gobernantes);
  assert.ok(!lands('Luxemburgo', 1320).find(r => r.id === 'JUAN1B').territorios.includes('Polonia'));
  assert.deepEqual(lands('Habsburgo', 1385).map(r => r.id), ['ALB3AUST', 'LEOP3AUS']);
  for (const {inicio, fin} of branchSummaries(FICHAS_DINASTIAS.Habsburgo, PERSONAS)) assert.ok(inicio < fin);
});

test('the page places its texts in the order the links were computed', () => {
  for (const profile of profiles) {
    const ficha = buildDynastyProfile(profile, PERSONAS, id => ({id}));
    const parts = splitProfileParts(dynastyTexts({resumen: 'r', ficha}), ficha);
    assert.equal(parts.fundador, ficha.fundador.texto);
    for (const part of ['capitulos', 'ramas', 'matrimonios', 'cronologia']) assert.deepEqual(parts[part], ficha[part].map(item => item.texto));
  }
  assert.equal(dynastyTexts({resumen: 'a', origen: 'b', trayectoria: 'c', legado: 'd'}).join(''), 'abcd');
});
