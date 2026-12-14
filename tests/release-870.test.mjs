import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {CLAIM_REVIEWS} from '../src/evidence/reviewRecords.js';
import {GOVERNMENTS_870, GOVERNMENT_DATES_870} from '../src/evidence/governments870.js';
import {datedGovernmentClaimId} from '../src/evidence/successionDates619.js';
import {habsburgEmbedUrl, LAB2_PATHS, LAB2_START_YEAR, MP_ORIGIN} from '../src/features/labs/charlesVMapLab.js';
import {resolverRuta} from '../src/app/routing.js';

const by = new Map(PERSONAS.map(p => [p.id, p]));
const gov = (id, terr, desde) => by.get(id).gobiernos.find(g => g.territorio === terr && (desde == null || g.desde === desde));

test('8.7.0: Habsburg governments of Milan, Mantua, Parma and Tyrol are in the tree with their sources', () => {
  assert.equal(GOVERNMENTS_870.length, 16);
  for (const r of GOVERNMENTS_870) {
    const g = gov(r.person, r.territorio, r.desde);
    assert(g && g.hasta === r.hasta && g.nota, `${r.person} ${r.territorio}`);
    const review = CLAIM_REVIEWS[datedGovernmentClaimId(r)];
    assert.equal(review?.certainty, 'documented', `${r.person} ${r.territorio}`);
    assert(r.sources.every(s => s.url.startsWith('https://') && s.locator && s.locatorEn), r.person);
  }
  assert.equal(gov('FRAN2HRE', 'Milán').hastaFecha, '1796-05-15');
  assert.equal(gov('FRAN2HRE', 'Mantua').hastaFecha, '1797-02-02');
  assert.equal(gov('MARIALUISAAUSTRIAPARMA', 'Parma').desdeFecha, '1814-04-11');
  assert.equal(gov('FRAN2HRE', 'Tirol', 1792).hastaFecha, '1805-12-26');
  assert.equal(gov('FRAN2HRE', 'Tirol', 1814).desdeFecha, '1814-06-03');
  assert.equal(gov('MAX4JOSEBAV', 'Tirol').hastaFecha, '1814-06-03');
  assert.equal(gov('FRAN2HRE', 'Austria Anterior').hasta, 1805);
  assert.equal(GOVERNMENT_DATES_870.length, 2);
});

test('8.7.0: lab 2 embeds the Habsburg map in Charles V’s profile, unlinked', () => {
  assert.equal(resolverRuta(LAB2_PATHS.es)?.view, 'lab-charles-v');
  assert.equal(resolverRuta(LAB2_PATHS.en)?.view, 'lab-charles-v');
  const url = new URL(habsburgEmbedUrl({lang: 'en', theme: 'dark', year: LAB2_START_YEAR}));
  assert.equal(url.origin, MP_ORIGIN);
  assert.deepEqual(['person', 'lang', 'skin', 'theme', 'year', 'autoload'].map(k => url.searchParams.get(k)), ['CARLOS5', 'en', 'treeofeurope', 'dark', '1519', 'true']);
});
