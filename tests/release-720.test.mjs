import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {validHistoricalDate} from '../src/domain/time/historicalDates.js';
import {SOURCES} from '../src/content/sources.js';
import {V607_BIOGRAPHIES} from '../src/content/v607People.js';
import PEOPLE from '../src/content/v720/people.json' with {type:'json'};
import DATE_NOTES from '../src/content/v720/dateNotes.json' with {type:'json'};
import {GNONAI_PROFILES, gnonaiProfileUrl} from '../src/content/gnonaiProfiles.js';

const NEW = ['THOMASHOBBES','JOHNLOCKE','DAVIDHUME','ADAMSMITH','EDMUNDBURKE','IMMANUELKANT'];
const byId = id => PERSONAS.find(p => p.id === id);

test('7.2.0: the six Gnonai thinkers have complete bilingual profiles', () => {
  for (const id of NEW) {
    const person = byId(id), record = PEOPLE[id];
    assert(person && record, id);
    assert(person.nac < person.muer && person.nac >= 1500 && person.muer <= 1815, id);
    assert(record.name && record.role && record.resumen && record.summary, id);
    assert.equal(record.parts.length, 3, id);
    for (const part of record.parts) assert(part.length === 4 && part.every(text => text.length > 8), id);
    assert(V607_BIOGRAPHIES[id]?.length === 3, id);
    for (const ref of record.refs) {
      assert(!ref.url.includes('wikipedia'), ref.url);
      assert(SOURCES.some(s => s.url === ref.url && s.personas.includes(id)), ref.url);
    }
    for (const key of ['nac', 'muer']) {
      const date = person.documentacion.fechas[key];
      assert(validHistoricalDate(date), `${id} ${key}`);
      assert.equal(Number(date.valor.slice(0, 4)), person[key], `${id} ${key}`);
      assert(DATE_NOTES[date.nota], `${id} ${key} has no English note`);
      for (const source of date.fuentes) assert(source.locator && source.locatorEn, id);
    }
  }
});

test('7.2.0: old-style dates keep their calendar and Gregorian equivalent', () => {
  const nac = id => byId(id).documentacion.fechas.nac;
  assert.equal(nac('DAVIDHUME').valor, '1711-04-26');
  assert.equal(nac('DAVIDHUME').calendario, 'juliano');
  assert.equal(nac('DAVIDHUME').equivalencias[0].valor, '1711-05-07');
  assert.equal(nac('EDMUNDBURKE').certeza, 'discutida');
  assert.equal(nac('ADAMSMITH').precision, 'ano');
  assert.match(nac('ADAMSMITH').nota, /Bautizado/);
  assert.equal(nac('IMMANUELKANT').calendario, 'gregoriano');
});

test('7.2.0: thinkers present in Gnonai link to their thought profile', () => {
  assert.equal(Object.keys(GNONAI_PROFILES).length, 10);
  for (const id of Object.keys(GNONAI_PROFILES)) assert(byId(id), id);
  assert.equal(gnonaiProfileUrl('IMMANUELKANT'), 'https://gnonai.mmurielcagigal.workers.dev/#figura=kant');
  assert.equal(gnonaiProfileUrl('DESCARTES'), 'https://gnonai.mmurielcagigal.workers.dev/#figura=descartes');
  assert.equal(gnonaiProfileUrl('FED1BARBARROJA'), null);
  const page = fs.readFileSync(new URL('../src/features/public/PersonPage.jsx', import.meta.url), 'utf8');
  assert.match(page, /gnonaiProfileUrl\(persona\.id\)/);
  assert.match(page, /Perfil de pensamiento/);
});
