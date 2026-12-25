import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PEOPLE_ORDERS, orderPeople, peopleTests} from '../src/features/public/catalog/peopleCatalog.js';
import {dynastyFacets, dynastyTests, orderDynasties} from '../src/features/public/catalog/dynastyCatalog.js';
import {TERRITORY_ORDERS, orderTerritories} from '../src/features/public/territoryCatalog.js';
import {axisYears, houseStrip, mapYear, ownRulers, rulersIn, timelineOf} from '../src/features/public/territory/territoryTimeline.js';
import {byHouse} from '../src/features/atlas/SuccessionHouses.jsx';

const json = path => JSON.parse(fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
const people = json('public/catalogos/personas.json').items, houses = json('public/catalogos/dinastias.json').items;
const meta = slug => json(`public/territorios-meta/${slug}.json`);
const matching = (items, tests) => items.filter(item => Object.values(tests).every(test => test(item)));

test('people: filters combine, and a search puts the names that begin with it first', () => {
  const found = matching(people, peopleTests({century: '16', region: 'Península ibérica'}));
  assert.ok(found.length > 20 && found.every(p => p.siglo === 16));
  assert.match(orderPeople(matching(people, peopleTests({query: 'carlos v'})), 'destacadas', 'carlos v')[0].nombre, /^Carlos V$/);
  const born = orderPeople(people, 'nacimiento').filter(p => Number.isFinite(p.nac)).map(p => p.nac);
  assert.deepEqual(born, born.slice().sort((a, b) => a - b));
  for (const order of PEOPLE_ORDERS) assert.equal(orderPeople(people, order).length, people.length, order);
});

test('dynasties: every house carries its centuries and years, and the house comes before those that share a person', () => {
  const dated = houses.filter(h => h.desde != null);
  assert.ok(dated.length > houses.length * .9);
  assert.ok(dated.every(h => h.desde <= h.hasta && h.siglos.length));
  assert.equal(orderDynasties(matching(houses, dynastyTests({query: 'borbón'})), 'destacadas', 'borbón')[0].nombre, 'Borbón');
  const facets = dynastyFacets(houses), [century, count] = facets.siglos[0];
  assert.equal(matching(houses, dynastyTests({century: String(century)})).length, count);
  const english = json('public/catalogos/dynasties-en.json').items;
  assert.equal(english.filter(h => h.desde != null).length, dated.length);
});

test('territories: every order keeps the whole list', () => {
  const items = json('public/catalogos/territorios.json').items;
  for (const order of TERRITORY_ORDERS) assert.equal(orderTerritories(items, order).length, items.length, order);
  const oldest = orderTerritories(items, 'oldest');
  assert.equal(oldest.at(-1).intervalos.length, 0);
});

test('the evolution maps exist for every territory that announces them, with the years it announces', () => {
  const evolution = json('src/generated/territoryEvolution.json');
  assert.ok(Object.keys(evolution).length > 150);
  for (const [name, {archivo, caja, cortes}] of Object.entries(evolution)) {
    const {mapas} = json(`public${archivo}`);
    assert.deepEqual(mapas.map(m => m.anio), cortes, name);
    assert.equal(caja.length, 4);
    assert.ok(mapas.some(m => m.d), name);
  }
});

test('the maps are taken every ten years: a year shows the last one taken, never a later one', () => {
  assert.equal(mapYear(1100), null);
  assert.equal(mapYear(1207), 1205);
  assert.equal(mapYear(1259), 1250);
  assert.equal(mapYear(1850), 1800);
});

test('the houses of a territory follow each other without covering one another', () => {
  for (const slug of ['castilla', 'polonia', 'prusia', 'austria']) {
    const t = meta(slug), strip = houseStrip(ownRulers(t.gobiernos, t.nombre)), line = timelineOf(t, t.nombre);
    strip.forEach((house, i) => assert.ok(house.desde <= house.hasta && (!i || house.desde >= strip[i - 1].hasta), slug));
    assert.ok(line.start >= line.from && line.start <= line.to, slug);
    assert.ok(axisYears(line.from, line.to).length <= 12, slug);
  }
});

test('who ruled in a year: the one who arrives, one entry per person and nobody when nothing is recorded', () => {
  const castile = meta('castilla'), poland = meta('polonia'), spain = meta('espana');
  assert.match(rulersIn(castile.gobiernos, 1650, 'Castilla').shown[0].persona.nombre, /^Felipe IV/);
  assert.match(rulersIn(castile.gobiernos, 1217, 'Castilla').shown[0].persona.nombre, /Berenguela|Fernando III/);
  assert.equal(rulersIn(poland.gobiernos, 1250, 'Polonia').shown.length, 0);
  const grouped = rulersIn(spain.gobiernos, 1550, 'España');
  assert.equal(new Set(grouped.shown.map(g => g.persona.id)).size, grouped.shown.length);
  assert.ok(grouped.shown[0].territorios.length > 3);
});

test('territories without a map or without rulers have no timeline to move', () => {
  assert.equal(timelineOf(meta('anagni'), 'Anagni'), null);
  assert.ok(timelineOf(meta('alemania'), 'Alemania'), 'rulers alone are enough');
});

test('the succession groups consecutive terms by house and loses none', () => {
  const rows = meta('castilla').gobiernos.map((gobierno, i) => ({key: i, gobierno, persona: gobierno.persona}));
  const groups = byHouse(rows);
  assert.equal(groups.flatMap(g => g.filas).length, rows.length);
  groups.forEach((g, i) => assert.ok(!i || g.casa !== groups[i - 1].casa));
});
