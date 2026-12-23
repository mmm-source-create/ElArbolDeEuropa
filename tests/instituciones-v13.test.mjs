// V13 · Who governed the territories without personal rulers, and the ones that were part of another.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ETAPAS, MODELOS, PARTE_DE, SERIES_COMPLETAS, gobiernoSinPersona, incluye, parteDe, quienGobernaba} from '../src/content/territorios/instituciones/index.js';
import {TIPOS_GOBIERNO} from '../src/content/territorios/instituciones/tipos.js';
import {TERRITORIOS} from '../src/data/territorios.js';
import {territoryChecks} from '../src/domain/coverage/completeness.js';
import {slugPublico} from '../src/domain/people/personLabels.js';

const readJson = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const meta = name => readJson(`public/territorios-meta/${slugPublico(name)}.json`);

test('every stage has a type, both languages and a source that is not Wikipedia', () => {
  for (const [name, stages] of [...Object.entries(ETAPAS), ...MODELOS.map(model => [model.id, [model]])]) {
    let previous = -Infinity;
    for (const stage of stages) {
      assert.ok(TIPOS_GOBIERNO[stage.tipo], `${name}: ${stage.tipo}`);
      for (const text of [stage.quien, stage.who]) assert.ok(text?.length > 3 && !text.endsWith('.'), `${name}: ${text}`);
      for (const text of [stage.texto, stage.text]) assert.ok(text?.length >= 30 && text.endsWith('.'), `${name}: ${text}`);
      assert.match(stage.fuente.url, /^https:\/\//);
      assert.doesNotMatch(stage.fuente.url, /wikipedia/i);
      assert.ok(stage.fuente.titulo.length > 5 && !/[?&]#?x?\w*;/.test(stage.fuente.titulo), name);
      if (stage.desde === undefined) continue;
      assert.ok(stage.hasta >= stage.desde && stage.desde >= previous, `${name}: ${stage.desde}`);
      previous = stage.hasta;
    }
  }
  for (const name of [...Object.keys(ETAPAS), ...Object.keys(SERIES_COMPLETAS)]) assert.ok(TERRITORIOS[name], name);
});

test('the links to a larger state exist on both sides and never form a loop', () => {
  for (const [name, spans] of Object.entries(PARTE_DE)) {
    assert.ok(TERRITORIOS[name], name);
    for (const {territorio, desde, hasta, nota, note} of spans) {
      assert.ok(TERRITORIOS[territorio] && territorio !== name, `${name}: ${territorio}`);
      assert.ok(desde <= hasta && nota.endsWith('.') && note.endsWith('.'), name);
      assert.ok(incluye(territorio).some(part => part.territorio === name));
      assert.ok(!parteDe(territorio).some(parent => parent.territorio === name), `${name}: loop`);
    }
  }
});

test('the seven models of the plan have the right kind of government', () => {
  const kinds = name => new Set(quienGobernaba(name).map(stage => stage.tipo));
  for (const name of ['Venecia', 'Provincias Unidas', 'Florencia']) assert.deepEqual([...kinds(name)], ['organo'], name);
  assert.deepEqual([...kinds('Confederación Suiza')], ['colectiva']);
  for (const name of ['Estados Pontificios', 'Electorado de Maguncia', 'Principado episcopal de Würzburg', 'Prusia de la Orden', 'Orden de San Juan']) assert.deepEqual([...kinds(name)], ['persona'], name);
  assert.match(quienGobernaba('Abadía imperial de Quedlinburg')[0].quien, /abadesa/);
  assert.deepEqual(quienGobernaba('Castilla'), []);
});

test('collective governments, parts of a state and finished series are not gaps', () => {
  assert.equal(gobiernoSinPersona('República de Nóvgorod', 1200, 1477), 'gobierno colectivo');
  assert.equal(gobiernoSinPersona('Ciudad imperial de Ulm', 1255, 1802), 'gobierno colectivo');
  assert.equal(gobiernoSinPersona('Dalmacia veneciana', 1618, 1656), 'parte de otro');
  assert.equal(gobiernoSinPersona('Reino de Westfalia', 1807, 1812), 'serie completa');
  // A prince-bishop is one person: his territory still needs its rulers. So does a commune ruled by lords for half its time.
  assert.equal(gobiernoSinPersona('Electorado de Maguncia', 1200, 1802), null);
  assert.equal(gobiernoSinPersona('Comuna de Parma', 1200, 1334), null);
  assert.equal(territoryChecks({sinPersona: 'gobierno colectivo'}).gobernantes, true);
  assert.equal(territoryChecks({}).gobernantes, false);
});

test('both editions carry the stages, the links and the corrected maps', () => {
  const venice = meta('Venecia'), english = readJson('public/english-meta/territory-venice.json');
  assert.equal(venice.instituciones.length, english.instituciones.length);
  assert.equal(english.instituciones[0].quien, ETAPAS.Venecia[0].who);
  assert.ok(venice.incluye.some(part => part.nombre === 'Dalmacia veneciana'));
  assert.equal(meta('Dalmacia veneciana').parteDe[0].slug, 'venecia');
  const austria = meta('Austria').situacion;
  assert.equal(austria.anio, 1680);
  assert.match(austria.nota, /Austria Interior/);
  assert.ok(austria.note);
});

test('Pfirt leads to Ferrette, the same county', () => {
  assert.ok(!TERRITORIOS.Pfirt && TERRITORIOS.Ferrette);
  const {redirects} = readJson('routes.json');
  for (const [from, to] of [['/es/territorio/pfirt', '/es/territorio/ferrette'], ['/en/territory/pfirt', '/en/territory/ferrette']]) assert.ok(redirects.some(r => r.source === from && r.destination === to));
});
