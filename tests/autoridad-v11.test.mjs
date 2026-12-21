import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import V11 from '../src/data/authorityIdsV11.json' with {type: 'json'};
import V851 from '../src/data/authorityIds851.json' with {type: 'json'};

const slugs = JSON.parse(fs.readFileSync(new URL('../public/personas-meta/index.json', import.meta.url), 'utf8'));

test('V11.1: las fichas de autoridad nuevas son únicas, no repiten la 8.5.1 y tienen buen formato', () => {
  const entries = Object.entries(V11);
  assert(entries.length >= 1000, `${entries.length}`);
  const used = new Set(Object.values(V851).map(ids => ids.wikidata));
  const qids = new Set();
  for (const [id, ids] of entries) {
    assert(slugs[id], `${id} no es una persona del árbol`);
    assert(!V851[id], `${id} ya estaba identificado en la 8.5.1`);
    assert.match(ids.wikidata, /^Q\d+$/);
    assert(!used.has(ids.wikidata) && !qids.has(ids.wikidata), `${ids.wikidata} repetido`);
    qids.add(ids.wikidata);
    if (ids.gnd) assert.match(ids.gnd, /^(\d{7,10}[\dX]|\d{1,8}-[\dX])$/);
    if (ids.viaf) assert.match(ids.viaf, /^\d+$/);
  }
  // Comprobados a mano contra Wikidata.
  assert.equal(V11.FERN7ESP.wikidata, 'Q186256');
  assert.equal(V11.MAXFRANCOLONIA.wikidata, 'Q93362');
});

test('V11.1: las fichas públicas llevan los identificadores nuevos', () => {
  const person = JSON.parse(fs.readFileSync(new URL(`../public/personas-meta/${slugs.FERN7ESP}.json`, import.meta.url), 'utf8'));
  assert.deepEqual(person.identificadores, V11.FERN7ESP);
});
