import test from 'node:test';
import assert from 'node:assert/strict';
import {groupByRegion, territoryRegion, territoryOrder, atlasFilterOptions} from '../src/domain/filters/atlasFilters.js';
import {TERRITORIOS_SUB} from '../src/domain/filters/territoryFilters.js';
import {PERSONAS} from '../src/data/personas.js';

test('7.5.3: former loose territories hang from their state', () => {
  assert.ok(TERRITORIOS_SUB['Estados Italianos'].includes('Lucca'));
  assert.ok(TERRITORIOS_SUB.Bohemia.includes('Alta Lusacia'));
  assert.ok(TERRITORIOS_SUB['Polonia-Lituania'].includes('Prusia Real'));
  const roots = atlasFilterOptions(PERSONAS).territorios;
  for (const name of ['Lucca', 'Alta Lusacia', 'Prusia Real', 'Charolais', 'República Cisalpina']) assert.ok(!roots.includes(name), name);
});

test('7.5.3: highlighted states lead their region', () => {
  const groups = groupByRegion(atlasFilterOptions(PERSONAS).territorios, territoryRegion, territoryOrder);
  const central = groups.find(g => g.region === 'Sacro Imperio y Europa central').items;
  assert.ok(central.indexOf('Prusia') < central.indexOf('Confederación Suiza'));
});
