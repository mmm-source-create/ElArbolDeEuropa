import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {V790_RECORDS} from '../src/content/v790/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {RELEASE_790_REVIEWS} from '../src/evidence/release790Reviews.js';
import {isFreeImperialCity, freeImperialCityColor, isCityPinkBand, awayFromCityPink, FREE_CITY_SHADES} from '../src/cartography/freeImperialCities.js';
import {authorityMapScope} from '../src/cartography/authorityMapScopes.js';

const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('7.9.0: free and imperial cities share one intense pink, in slightly different shades', () => {
  for (const name of ['Ciudad imperial de Ulm', 'Ciudad libre de Colonia', 'Ciudades imperiales de Suabia', 'Fráncfort · ciudad imperial y derechos regios'])
    assert.ok(isFreeImperialCity(name, 1600), name);
  assert.equal(isFreeImperialCity('Ciudad de Hamburgo', 1600), false);
  assert.equal(isFreeImperialCity('Ciudad de Hamburgo', 1618), true);
  assert.equal(isFreeImperialCity('Ciudad de Bremen', 1645), false);
  assert.equal(isFreeImperialCity('Ciudad libre de Riga', 1575), false);
  assert.equal(isFreeImperialCity('Ducado de Baviera', 1600), false);
  assert.ok(FREE_CITY_SHADES.includes(freeImperialCityColor('Ciudad imperial de Ulm', 1600)));
  assert.ok(new Set(FREE_CITY_SHADES).size >= 6);
  for (const shade of FREE_CITY_SHADES) assert.ok(isCityPinkBand(shade), shade);
  // Other territories of the Empire leave the band; dark wines and dusty tones stay.
  assert.equal(isCityPinkBand(awayFromCityPink('#b34db3')), false);
  assert.equal(awayFromCityPink('#8E293C'), '#8E293C');
  assert.equal(awayFromCityPink('#4db34d'), '#4db34d');
});

test('7.9.0: rulers of Anhalt, the Ernestine duchies, Mecklenburg-Strelitz and Oldenburg', () => {
  const ruler = (id, territory, from) => assert.ok(byId.get(id)?.gobiernos?.some(g => g.territorio === territory && g.desde === from), id);
  ruler('KARLAUGUSTSW', 'Sajonia-Weimar', 1775);
  ruler('ERNST2SGA', 'Sajonia-Gotha', 1772);
  ruler('AUGUSTSGA', 'Sajonia-Gotha', 1804);
  ruler('ERNSTFRIEDSCS', 'Sajonia-Coburgo', 1764);
  ruler('FRANZSCS', 'Sajonia-Coburgo', 1800);
  ruler('ERNST1SCG', 'Sajonia-Coburgo', 1806);
  ruler('KARL2MECKSTR', 'Mecklemburgo-Strelitz', 1794);
  ruler('PETERFRLOLD', 'Oldemburgo', 1785);
  ruler('FRIEDALBANHB', 'Anhalt', 1765);
  ruler('ALEXIUSANHB', 'Anhalt', 1796);
  ruler('LEOPOLD3ANHD', 'Anhalt-Dessau', 1758);
  assert.equal(byId.get('LOUISEMECKSTRELITZ').padre, 'KARL2MECKSTR');
  assert.deepEqual(authorityMapScope('ALEXIUSANHB', 'Anhalt', 1800).ids, ['Bernburg', 'Ballenstedt']);
  assert.deepEqual(authorityMapScope('LEOPOLD3ANHD', 'Anhalt-Dessau', 1798).ids, ['Zerbst']);
  assert.deepEqual(authorityMapScope('LEOPOLD3ANHD', 'Anhalt-Dessau', 1796).ids, []);
});

test('7.9.0: new people have bilingual biographies and every new family link is documented', () => {
  for (const [id, r] of Object.entries(V790_RECORDS)) assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts.length, id);
  for (const key of Object.keys(RELEASE_790_REVIEWS)) {
    const claim = personClaims(byId.get(key.split(':')[1])).find(c => c.id === key);
    assert(claim, key);
    assert.equal(claim.certainty, 'documented', key);
  }
});

test('7.9.0: an Atlas link hides the static page until the application replaces it', () => {
  const bootstrap = readFileSync(new URL('../public/preferences-bootstrap.js', import.meta.url), 'utf8');
  assert.match(bootstrap, /eadeBoot = 'atlas'/);
  assert.match(bootstrap, /setTimeout/);
  const app = readFileSync(new URL('../src/app/App.jsx', import.meta.url), 'utf8');
  assert.match(app, /delete document\.documentElement\.dataset\.eadeBoot/);
});
