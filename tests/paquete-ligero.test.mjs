import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {LOTES} from '../src/lotes/index.js';
import {stripLongTexts} from '../vite.config.js';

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
