import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ENGLISH_NAME_CORRECTIONS} from '../src/features/english/nameCorrections.js';
import {ENGLISH_TERRITORY_NOTES_622} from '../src/features/english/territoryNotes622.js';
import {ENGLISH_TERRITORY_EVOLUTION as EVOLUTION} from '../src/features/english/territoryEvolution617.js';

const batches = file => [1, 2, 3, 4, 5, 6].map(n => JSON.parse(fs.readFileSync(new URL(`../src/features/english/v6/batch-${n}/${file}.json`, import.meta.url), 'utf8')));

test('los nombres ingleses de territorios no son calcos del español', () => {
  for (const [wrong, right] of [['Kalmuco Kanato', 'Kalmyk Khanate'], ['Corsa Republic', 'Corsican Republic'], ['New Zembla', 'Novaya Zemlya'], ['Order of Livonia', 'Livonian Order'], ['Bavaria and lordships of the High Palatinate', 'Bavaria and lordships of the Upper Palatinate']]) assert.equal(ENGLISH_NAME_CORRECTIONS[wrong], right);
});

test('las notas y resúmenes de territorios no conservan errores de traducción automática', () => {
  const wrong = [/Lordes Pavlović/, /Retirement crisis/, /^King bagler/i, /were counties in northern Bosnia/, /documented personal (?:areas|fields)/, /name and his name/];
  const walk = value => {
    if (typeof value === 'string') for (const re of wrong) assert.doesNotMatch(value, re);
    else if (value && typeof value === 'object') Object.values(value).forEach(walk);
  };
  for (const file of ['territories', 'notes', 'people']) batches(file).forEach(walk);
});

test('los hitos revisados nombran bien Westfalia, Fulda y las guerras de sucesión', () => {
  const texts = [...Object.values(EVOLUTION), ...Object.values(ENGLISH_TERRITORY_NOTES_622)].join('\n');
  assert.doesNotMatch(texts, /War of inheritance|succession war|share of Westphalia|emancipation of Fulda/);
});

test('si el español usa un solo texto como resumen y nota, el inglés también', () => {
  const source = fs.readFileSync(new URL('../scripts/generate/english-entities.mjs', import.meta.url), 'utf8');
  assert.match(source, /source\.nota===source\.resumen/);
  assert.match(source, /nota:shared\?resumen:reviewedNote/);
});
