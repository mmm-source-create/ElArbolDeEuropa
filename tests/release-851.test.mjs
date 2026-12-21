import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import IDS from '../src/data/authorityIds851.json' with {type: 'json'};
import IDS_V11 from '../src/data/authorityIdsV11.json' with {type: 'json'};
import {authorityLinks, reviewDate} from '../src/features/public/authorityLinks.js';
import {personJsonLd} from '../src/features/public/structuredData.js';

const readPerson = file => JSON.parse(fs.readFileSync(new URL(`../public/${file}`, import.meta.url), 'utf8'));
const slugs = JSON.parse(fs.readFileSync(new URL('../public/personas-meta/index.json', import.meta.url), 'utf8'));

test('8.5.1: verified identifiers are well formed and unique', () => {
  const entries = Object.entries(IDS);
  assert(entries.length >= 1400, `${entries.length}`);
  const qids = new Set();
  for (const [id, ids] of entries) {
    assert(slugs[id], `${id} is not a person of the tree`);
    assert.match(ids.wikidata, /^Q\d+$/);
    assert(!qids.has(ids.wikidata), `${ids.wikidata} repeated`);
    qids.add(ids.wikidata);
    if (ids.gnd) assert.match(ids.gnd, /^(\d{7,10}[\dX]|\d{1,8}-[\dX])$/);
    if (ids.viaf) assert.match(ids.viaf, /^\d+$/);
    if (ids.bnf) assert.match(ids.bnf, /^\d{8}[\dbcdfghjkmnpqrstvwxz]$/);
  }
  assert.equal(IDS.CARLOS5.wikidata, 'Q32500');
  assert.equal(IDS.CARLOS5.gnd, '118560093');
});

test('8.5.1: person pages carry their identifiers and review, and the markup matches them', () => {
  const es = readPerson(`personas-meta/${slugs.CARLOS5}.json`), en = readPerson('english-meta/person-charles-v.json');
  for (const [person, locale, path] of [[es, 'es', `/es/persona/${es.slug}`], [en, 'en', en.path]]) {
    assert.deepEqual(person.identificadores, IDS.CARLOS5);
    assert.match(person.revision.fecha, /^\d{4}-\d{2}-\d{2}$/);
    assert(person.revision.afirmaciones > 10);
    const ld = personJsonLd(person, {locale, path, description: 'x', siteUrl: 'https://treeofeurope.eu'});
    const [node, page] = ld['@graph'];
    assert.deepEqual(node.sameAs, authorityLinks(person.identificadores).map(link => link.url));
    assert(node.sameAs.includes('https://www.wikidata.org/wiki/Q32500'));
    assert.equal(page.dateModified, person.revision.fecha);
    assert.equal(page.publisher['@type'], 'Organization');
  }
  const without = Object.keys(slugs).find(id => !IDS[id] && !IDS_V11[id]);
  const plain = readPerson(`personas-meta/${slugs[without]}.json`);
  assert.equal(plain.identificadores, undefined);
  assert.equal(personJsonLd(plain, {locale: 'es', path: `/es/persona/${plain.slug}`, siteUrl: 'https://treeofeurope.eu'})['@graph'][0].sameAs, undefined);
});

test('8.5.1: identifier links and review dates', () => {
  assert.deepEqual(authorityLinks({wikidata: 'Q1', gnd: '118560093', dbe: '10728/carlos-i'}).map(link => [link.label, link.id, link.url]), [
    ['Wikidata', 'Q1', 'https://www.wikidata.org/wiki/Q1'],
    ['GND', '118560093', 'https://d-nb.info/gnd/118560093'],
    ['DB~e (RAH)', '10728', 'https://dbe.rah.es/biografias/10728/carlos-i'],
  ]);
  assert.equal(reviewDate('2026-12-12', 'es'), '12 de diciembre de 2026');
  assert.equal(reviewDate('2026-09-30', 'en'), '30 September 2026');
  assert.equal(reviewDate(null), '');
});
