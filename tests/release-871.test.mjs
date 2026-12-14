import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {CLAIM_REVIEWS} from '../src/evidence/reviewRecords.js';
import {GOVERNMENTS_871} from '../src/evidence/governments871.js';
import {datedGovernmentClaimId} from '../src/evidence/successionDates619.js';
import {mapAuthoritiesForPerson} from '../src/cartography/mapAuthorities.js';
import {escudoDe} from '../src/content/dinastias/escudos.js';

const philip = PERSONAS.find(p => p.id === 'FEL5ESP');

test('8.7.1: Philip V bears the title of Duke of Anjou from 1683 to 1700, documented and without painting Anjou', () => {
  const anjou = philip.gobiernos.find(g => g.territorio === 'Anjou');
  assert.deepEqual([anjou.desde, anjou.hasta, anjou.titulo, anjou.condicion, anjou.desdeFecha], [1683, 1700, 'Duque', 'titular', '1683-12-19']);
  assert.ok(philip.reinos.includes('Anjou'));
  const review = CLAIM_REVIEWS[datedGovernmentClaimId(GOVERNMENTS_871[0])];
  assert.equal(review?.certainty, 'documented');
  assert.ok(review.sources.every(s => s.url.startsWith('https://www.treccani.it/') && s.locator && s.locatorEn));
  const entries = mapAuthoritiesForPerson(philip, 1690, null, {includeClaims: true}).filter(e => e.territory === 'Anjou');
  assert.equal(entries.length, 1);
  assert.equal(entries[0].paint, false);
});

test('8.7.1: the house of Cilli has its arms, drawn with the three stars', () => {
  const arms = escudoDe('Celje');
  assert.ok(arms?.blason.includes('tres estrellas') && arms.en?.blazon.includes('three mullets'));
  assert.deepEqual(arms.capas.at(-1), ['figura', 'estrella', 'oro', 'tres']);
});
