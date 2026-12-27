import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {JSDOM} from 'jsdom';
import {PERSONAS} from '../src/data/personas.js';
import {governmentTableAt} from '../src/cartography/europePanorama.js';
import {COLLECTIVE_AUTHORITIES} from '../src/cartography/politicalMapIndex.js';
import GovernmentsTable, {governmentRegion, governmentTier, presentGovernments} from '../src/features/atlas/EuropeGovernments.jsx';

const rowsAt = year => governmentTableAt(PERSONAS, year, COLLECTIVE_AUTHORITIES).map(row => ({...row, tier: governmentTier(row), region: governmentRegion(row)}));
const render = filters => new JSDOM(renderToStaticMarkup(React.createElement(GovernmentsTable, {people: PERSONAS, year: 1500, filters}))).window.document;

test('«Quién gobernaba»: agrupar por soberano no pierde ni repite ningún territorio', () => {
  for (const year of [1200, 1500, 1714, 1810]) {
    const rows = rowsAt(year), {majors, minors} = presentGovernments(rows);
    const shown = [...majors, ...minors].flatMap(row => [...row.parts, ...(row.also || [])]).map(row => row.id);
    assert.deepEqual(shown.toSorted(), rows.map(row => row.id).toSorted(), String(year));
  }
  const {majors} = presentGovernments(rowsAt(1500));
  assert.deepEqual(majors.find(row => row.id === 'Francia').also.map(row => row.label), ['Milán']);
});

test('«Quién gobernaba»: ocho coronas y las regiones cerradas; la búsqueda abre lo que encuentra', () => {
  const doc = render({governmentQuery: '', governmentRegion: 'all'});
  assert.equal(doc.querySelectorAll('.europe-entity').length, 8);
  assert.equal(doc.querySelectorAll('.europe-region>ul:not([hidden])').length, 0);
  assert.equal(render({governmentQuery: '', governmentRegion: 'Italia y Mediterráneo'}).querySelectorAll('.europe-region>ul:not([hidden])').length, 1);
  const found = render({governmentQuery: 'Milán', governmentRegion: 'all'});
  assert.match(found.querySelector('.europe-entity').textContent, /Luis XII/);
  assert.match(render({governmentQuery: 'Ragusa', governmentRegion: 'all'}).querySelector('.europe-region>ul:not([hidden])').textContent, /Ragusa/);
});
