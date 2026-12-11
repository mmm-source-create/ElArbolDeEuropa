import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {civilDay} from '../src/domain/time/dayModel.js';
import {monthOnMap} from '../src/cartography/commonMapDays.js';
import {paintAt} from '../src/cartography/commonMapTimeline.js';
import {transferChangesInMonth} from '../src/cartography/atlasChanges.js';
import {REVOLUTIONARY_RULES, REVOLUTIONARY_EVENTS, REVOLUTIONARY_UNDATED_REASONS} from '../src/cartography/revolutionary/dates1800.js';
import {ruleWindow, revolutionarySourcedChanges} from '../src/cartography/revolutionary/revolutionaryMap.js';

const days = JSON.parse(fs.readFileSync(new URL('../src/generated/commonMapDays.json', import.meta.url)));
const annual = JSON.parse(fs.readFileSync(new URL('../src/generated/commonMapTimeline.json', import.meta.url)));
const label = (paint, id) => paint.get(id)?.label;

test('7.16.1: every rule of 1789–1800 has a source, a government bound of the tree or a reason', () => {
  for (const [year, from, to, date] of REVOLUTIONARY_RULES) {
    const id = `${year} ${from} → ${to}`;
    assert(year >= 1789 && year <= 1800, id);
    if (typeof date === 'string') { assert(REVOLUTIONARY_UNDATED_REASONS[date], id); continue; }
    const window = ruleWindow(date, PERSONAS);
    assert(window, id);
    assert(window.start <= civilDay(`${year}-12-31`), id);
    if (date.on) {
      assert(REVOLUTIONARY_EVENTS[date.event], id);
      assert(date.source.url && date.source.title && date.source.locator && date.source.locatorEn, id);
      assert(!/wikipedia/i.test(date.source.url), id);
    }
  }
});

test('7.16.1: Campo Formio, the Helvetic Republic and Avignon change the map in their month', () => {
  const sept = monthOnMap(days, '1797-09'), oct = monthOnMap(days, '1797-10');
  assert.equal(label(sept.paint, 'Cividale'), 'Venecia');
  assert.equal(label(oct.paint, 'Cividale'), 'Monarquía de los Habsburgo austríacos');
  assert.equal(label(monthOnMap(days, '1798-03').paint, 'Aarau'), 'Confederación Suiza');
  assert.equal(label(monthOnMap(days, '1798-04').paint, 'Aarau'), 'República Helvética');
  assert.equal(label(monthOnMap(days, '1791-08').paint, 'Avignon'), 'Estados Pontificios');
  assert.equal(label(monthOnMap(days, '1791-09').paint, 'Avignon'), 'Francia');
  // A change dated in an earlier year holds from January: France is a republic all through 1793.
  assert.equal(label(monthOnMap(days, '1793-01').paint, 'Orleans'), 'República francesa');
  // Known only to its year: drawn on 31 December and imprecise before.
  const june1793 = monthOnMap(days, '1793-06');
  assert.equal(label(june1793.paint, 'Babruysk'), 'Mancomunidad de Polonia-Lituania');
  assert(june1793.imprecise.has('Babruysk'));
});

test('7.16.1: each 31 December of 1789–1800 matches the annual map', () => {
  for (let year = 1789; year <= 1800; year++) {
    const month = monthOnMap(days, `${year}-12`).paint, year_ = paintAt(annual, year);
    for (const id of ['Cividale', 'Aarau', 'Avignon', 'Orleans', 'Babruysk', 'Milano', 'Amsterdam', 'Valletta', 'Malta'])
      assert.deepEqual(month.get(id), year_.get(id), `${year} ${id}`);
  }
});

test('7.16.1: «Cambios en este mes» lists the sourced changes of the map', () => {
  const october = transferChangesInMonth('1797-10');
  assert(october.some(group => group.on === '1797-10-18' && group.transfers.some(t => t.note.startsWith('Monarquía de los Habsburgo austríacos'))));
  // A change dated before its year is not listed in a month whose map does not show it.
  assert(!transferChangesInMonth('1792-09').some(group => group.transfers.some(t => t.id.startsWith('1793:'))));
  assert(revolutionarySourcedChanges().length > 40);
});
