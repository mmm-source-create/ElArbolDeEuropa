// V13 · Full house profiles: bilingual texts, branches worked out from the family tree and lands by year.
import {BREVES, CASAS_BREVES} from '../src/content/dinastias/casasBreves.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {FICHAS_DINASTIAS} from '../src/content/dinastias/fichas.js';
import {FUENTES_FICHAS_DINASTIAS} from '../src/content/dinastias/fichasFuentes.js';
import {auditDynastyProfile, branchByPerson, branchSummaries, buildDynastyProfile, landsIn, mapYears} from '../src/domain/genealogy/dynastyBranches.js';
import {dynastyTexts, splitProfileParts} from '../src/domain/genealogy/dynastyTexts.js';
import DynastyArms from '../src/components/DynastyArms.jsx';
import {CHARGES} from '../src/components/armsCharges.js';
import {escudoDe} from '../src/content/dinastias/escudos.js';
import {ARMS_V13} from '../src/content/dinastias/escudosV13.js';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {PERSONAS} from '../src/data/personas.js';
import {slugPublico} from '../src/domain/people/personLabels.js';

const profiles = Object.values(FICHAS_DINASTIAS);
// The others have only branches and lands, and keep the short texts of the house.
const full = profiles.filter(profile => profile.capitulos);

test('each profile is complete in both languages', () => {
  assert.ok(full.length >= 3 && profiles.length >= 8);
  for (const profile of profiles) {
    assert.ok(!profile.capitulos || profile.capitulos.length >= 5, profile.casa);
    const {fundador, capitulos = [], matrimonios = [], cronologia = []} = profile;
    const items = [...(fundador ? [fundador] : []), ...capitulos, ...profile.ramas, ...matrimonios, ...cronologia];
    for (const item of items) for (const text of [item.texto, item.text]) assert.ok(text?.length >= 20 && text.endsWith('.'), `${profile.casa}: ${text}`);
    for (const chapter of capitulos) assert.ok(chapter.titulo && chapter.title && chapter.periodo && chapter.texto.length >= 250, `${profile.casa} ${chapter.id}`);
    for (const branch of profile.ramas) assert.ok(branch.nombre && branch.name, `${profile.casa} ${branch.id}`);
    for (const list of [cronologia.map(i => i.anio), matrimonios.map(i => i.anio), profile.cortes]) assert.deepEqual(list, [...new Set(list)].sort((a, b) => a - b), profile.casa);
  }
});

test('each profile has its own reliable sources', () => {
  for (const {casa} of profiles) assert.ok(FUENTES_FICHAS_DINASTIAS.filter(f => f.casas.includes(casa)).length >= 2, casa);
  for (const {url, casas} of FUENTES_FICHAS_DINASTIAS) {
    assert.match(url, /^https:\/\//);
    assert.doesNotMatch(url, /wikipedia|wikimedia/i);
    for (const casa of casas) assert.ok(FICHAS_DINASTIAS[casa] || CASAS_BREVES[casa] || escudoDe(casa), casa);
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
    assert.equal(parts.fundador, profile.capitulos ? ficha.fundador.texto : null);
    for (const part of ['capitulos', 'ramas', 'matrimonios', 'cronologia']) assert.deepEqual(parts[part], (ficha[part] || []).map(item => item.texto));
  }
  assert.equal(dynastyTexts({resumen: 'a', origen: 'b', trayectoria: 'c', legado: 'd'}).join(''), 'abcd');
});

test('branches of houses with several names and people without a recorded father', () => {
  const branch = (house, id) => branchByPerson(FICHAS_DINASTIAS[house], PERSONAS).get(id);
  assert.equal(branch('Oldemburgo', 'NICHOLAS1RUS'), 'rusia');
  assert.equal(branch('Oldemburgo', 'GUSTAV3SUE'), 'suecia');
  assert.equal(branch('Anjou', 'LADISLAONAP'), 'durazzo');
  assert.equal(branch('Wittelsbach', 'CARLOS12SUE'), 'zweibrucken');
  assert.equal(branch('Wittelsbach', 'CARLOS7HRE'), 'munich');
  assert.equal(branch('Borbón', 'CARLOS3ESP'), 'espana');
  assert.equal(branch('Jagellón', 'ANABOHUN'), 'bohemia');
});

test('each house has a map of its branches over the shared silhouette', () => {
  for (const profile of profiles) {
    const map = JSON.parse(fs.readFileSync(`public/dinastias-mapa/${slugPublico(profile.casa)}.json`, 'utf8'));
    const years = mapYears(profile), ids = new Set(profile.ramas.map(r => r.id));
    assert.deepEqual(Object.keys(map.cortes).map(Number), years);
    assert.ok(years.length >= 8 && years.includes(profile.maximo), profile.casa);
    assert.deepEqual(Object.keys(map.otras).map(Number), years);
    for (const [year, shapes] of Object.entries(map.cortes)) {
      assert.ok(Object.keys(shapes).length, `${profile.casa} ${year}`);
      assert.equal(map.cajas[year].length, 4);
      for (const [branch, d] of Object.entries(shapes)) { assert.ok(ids.has(branch)); assert.match(d, /^M/i); }
    }
  }
  const habsburg = JSON.parse(fs.readFileSync('public/dinastias-mapa/habsburgo.json', 'utf8')).cortes;
  assert.deepEqual(Object.keys(habsburg[1600]).filter(id => ['espanola', 'austriaca', 'austria-interior'].includes(id)).sort(), ['austria-interior', 'austriaca', 'espanola']);
  assert.ok(habsburg[1785].lorena);
});

test('the short texts of the houses are complete in both languages and have a source', () => {
  assert.ok(BREVES.length >= 106);
  const houses = new Set(Object.values(PERSONAS).map(person => person.dinastia));
  for (const {casa, es, en} of BREVES) {
    assert.ok(houses.has(casa), casa);
    for (const texts of [es, en]) {
      assert.equal(texts.length, 4, casa);
      for (const text of texts) assert.ok(text.length >= 40 && /[.»”"]$/.test(text), `${casa}: ${text}`);
    }
    assert.ok(FUENTES_FICHAS_DINASTIAS.some(f => f.casas.includes(casa)), casa);
  }
});

test('ten houses show how their arms changed, with date, blazon, source and credit', () => {
  const galleries = profiles.filter(profile => profile.armas);
  assert.deepEqual(galleries.map(profile => profile.casa).sort((a, b) => a.localeCompare(b, 'es')),
    ['Anjou', 'Borbón', 'Estuardo', 'Habsburgo', 'Jagellón', 'Luxemburgo', 'Piast', 'Plantagenet', 'Valois', 'Wittelsbach']);
  for (const {casa, armas} of galleries) {
    assert.ok(armas.length >= 4, casa);
    const years = armas.map(item => item.periodo);
    assert.equal(armas.filter(item => /\d{4}|siglo/i.test(item.periodo)).length, years.length, casa);
    for (const item of armas) {
      for (const key of ['titulo', 'title', 'period', 'blason', 'blazon', 'texto', 'text']) assert.ok(item[key]?.length > 3, `${casa} ${item.periodo} ${key}`);
      assert.match(item.fuente.url, /^https:/);
      assert.ok(item.fuente.titulo && item.fuente.localizador, casa);
      // A reviewed image with its author and licence, or a drawing of the Atlas from the blazon.
      const image = item.escudo && escudoDe(item.escudo).imagen;
      assert.ok(item.dibujo ? !item.escudo : image?.autor && image.licencia && image.fuente, `${casa} ${item.periodo}`);
    }
  }
});

// Every layer must draw something: an unknown figure or field would leave a silent gap in the shield.
const layersOf = capas => capas.flatMap(capa => [capa, ...(Array.isArray(capa[1]) ? (Array.isArray(capa[1][0]?.[0]) ? capa[1].flatMap(layersOf) : layersOf(capa[1])) : [])]);
test('the shields drawn by the Atlas use only known figures and cite their blazon', () => {
  const drawn = [...Object.entries(ARMS_V13), ...profiles.flatMap(profile => (profile.armas || []).filter(item => item.dibujo).map(item => [`${profile.casa} ${item.periodo}`, {blason: item.blason, capas: item.dibujo}]))];
  for (const [name, arms] of drawn) {
    for (const capa of layersOf(arms.capas)) {
      if (['figura', 'pieza', 'sembrado', 'trocado', 'figura-jaquelada'].includes(capa[0])) assert.ok(CHARGES[capa[1]], `${name}: ${capa[1]}`);
      assert.notEqual(renderToStaticMarkup(createElement(DynastyArms, {arms: {blason: 'x', capas: [capa]}})), renderToStaticMarkup(createElement(DynastyArms, {arms: {blason: 'x', capas: []}})), `${name}: ${capa[0]}`);
    }
  }
  for (const [house, arms] of Object.entries(ARMS_V13)) assert.ok(arms.en.blazon && arms.en.note && arms.fuentes.every(source => source.voz && source.url), house);
});
