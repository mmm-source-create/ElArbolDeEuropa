import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {V791_RECORDS} from '../src/content/v791/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {RELEASE_791_REVIEWS} from '../src/evidence/release791Reviews.js';
import {RULER_GAP_REASONS} from '../src/cartography/rulerGapReasons.js';

const byId = new Map(PERSONAS.map(p => [p.id, p]));
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');

test('7.9.1: both home pages and both story catalogues show the same things in the same order', () => {
  const home = read('../src/features/public/HomeContent.jsx');
  assert.doesNotMatch(home, /searched|masBuscados|mostSearched/);
  assert.doesNotMatch(read('../scripts/generate/generate-home.mjs'), /SEARCHED_PEOPLE/);
  // The English stories follow the Spanish order (HISTORIAS) in generate-english.
  assert.match(read('../scripts/generate/generate-english.mjs'), /spanishOrder\.get\(a\.id\)/);
});

test('7.9.1: rulers of Strelitz, Hildburghausen, Meiningen, Zweibrücken, Ansbach-Bayreuth, Parma, Modena and Massa', () => {
  const ruler = (id, territory, from) => assert.ok(byId.get(id)?.gobiernos?.some(g => g.territorio === territory && g.desde === from), id);
  ruler('ADOLFFR4MECKSTR', 'Mecklemburgo-Strelitz', 1752);
  ruler('FRIED1SHB', 'Sajonia-Hildburghausen', 1780);
  ruler('GEORG1SM', 'Sajonia-Meiningen', 1782);
  ruler('LUISELEONSM', 'Sajonia-Meiningen', 1803);
  ruler('KARL2AUGZW', 'Palatinado-Zweibrücken', 1775);
  ruler('KARLALEXANSB', 'Ansbach', 1757);
  ruler('KARLALEXANSB', 'Bayreuth-Kulmbach', 1769);
  ruler('FERNPARMA', 'Parma', 1765);
  ruler('MARIABEATRIZESTE', 'Massa y Carrara', 1790);
  ruler('MARIABEATRIZESTE', 'Massa y Carrara', 1815);
  ruler('FRANC4MOD', 'Módena', 1814);
  assert.equal(byId.get('LUDOVICO1ETR').padre, 'FERNPARMA');
  assert.equal(byId.get('MARIABEATRIZESTE').padre, 'HERCULES3ESTE');
  assert.equal(byId.get('FRANC4MOD').madre, 'MARIABEATRIZESTE');
  for (const label of ['Sajonia-Hildburghausen', 'Sajonia-Meiningen', 'Ansbach', 'Bayreuth-Kulmbach', 'Palatinado-Zweibrücken', 'Veldenz', 'Mecklemburgo-Strelitz', 'Ducado de Módena'])
    assert.equal(RULER_GAP_REASONS.some(r => r.label === label), false, label);
});

test('7.9.1: new people have bilingual biographies and every reviewed claim is documented', () => {
  for (const [id, r] of Object.entries(V791_RECORDS)) assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts.length, id);
  for (const key of Object.keys(RELEASE_791_REVIEWS)) {
    const claim = personClaims(byId.get(key.split(':')[1])).find(c => c.id === key);
    assert(claim, key);
    assert.equal(claim.certainty, 'documented', key);
  }
});
