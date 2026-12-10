import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {napoleonicCellsForTerritory} from '../src/cartography/napoleonic/napoleonicMap.js';

const data = JSON.parse(fs.readFileSync(new URL('../data/cartography/corridor-locations.json', import.meta.url)));

test('7.14.0: in 1801–1815 each ruler of Silesia governs only his own part of it', () => {
  for (const year of [1806, 1815]) {
    const austrian = napoleonicCellsForTerritory(data, 'Silesia', year, null, 'FRAN2HRE');
    const prussian = napoleonicCellsForTerritory(data, 'Silesia', year, null, 'FREDWIL3PRU');
    assert.deepEqual([...austrian].sort(), ['Bielsko', 'Fryvaldov', 'Krnov', 'Opava', 'Tesin'], String(year));
    assert(prussian.includes('Glogow') && prussian.includes('Brzeg'), String(year));
    assert(!prussian.some(id => austrian.includes(id)), String(year));
    // Prussian acquisitions elsewhere (Essen, Quedlinburg) are not Silesia.
    for (const id of ['Essen', 'Quedlinburg']) assert(!prussian.includes(id) && !austrian.includes(id), `${year} ${id}`);
  }
});
