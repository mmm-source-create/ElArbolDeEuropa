import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {LOTES} from '../src/lotes/index.js';
import {sucesosEnMes} from '../src/domain/time/monthChronology.js';
import {stripDatePassages, stripLongTexts} from '../vite.config.js';

// The client bundle leaves out the long texts that only the generators read, and nothing else.
test('cards travel to the browser without chapters or English summary', () => {
  const files = LOTES.map(lote => lote.fichas).filter(fichas => Object.keys(fichas).length);
  files.push(JSON.parse(fs.readFileSync(new URL('../src/content/v641/people.json', import.meta.url), 'utf8')));
  for (const cards of files) {
    const light = JSON.parse(stripLongTexts(JSON.stringify(cards)));
    assert.deepEqual(Object.keys(light), Object.keys(cards));
    for (const [id, {summary, parts, ...rest}] of Object.entries(cards)) assert.deepEqual(light[id], {...rest, parts: []}, id);
  }
});

test('files that are not cards are left alone', () => {
  assert.equal(stripLongTexts('{"Nota":"Note"}'), null);
  assert.equal(stripLongTexts('[{"parts":[]}]'), null);
  assert.equal(stripLongTexts('{}'), null);
});

// Source passages of dates: the browser keeps those of the months it can show, and every other field of the person.
test('people travel without the passages of dates outside the monthly chronology, and nothing else is lost', () => {
  const light = LOTES.map(lote => ({...lote, personas: JSON.parse(stripDatePassages(JSON.stringify(lote.personas))), cambios: JSON.parse(stripDatePassages(JSON.stringify(lote.cambios)))}));
  const withoutPassages = value => JSON.stringify(value, (key, date) => date && typeof date === 'object' && date.tipo && date.calendario ? {...date, fuentes: undefined} : date);
  light.forEach((lote, index) => {
    assert.equal(withoutPassages(lote.personas), withoutPassages(LOTES[index].personas), lote.nombre);
    assert.equal(withoutPassages(lote.cambios), withoutPassages(LOTES[index].cambios), lote.nombre);
  });
  const people = lotes => lotes.flatMap(lote => lote.personas);
  let shown = 0;
  for (let year = 1789; year <= 1815; year += 1) for (let month = 1; month <= 12; month += 1) {
    const key = `${year}-${String(month).padStart(2, '0')}`;
    const items = lotes => sucesosEnMes({personas: people(lotes), month: key}).map(({kind, persona, valor, fuentes}) => ({kind, id: persona.id, valor, fuentes}));
    assert.deepEqual(items(light), items(LOTES), key);
    shown += items(LOTES).length;
  }
  assert(shown > 0);
});
