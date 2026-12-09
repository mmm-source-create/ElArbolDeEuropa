import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pilotImperialFrameFor} from '../src/cartography/locationMapPilot.js';
import {atlasPoliticalMosaicAt} from '../src/cartography/atlasMosaic.js';
import {TERRITORIOS} from '../src/data/territorios.js';

const data = JSON.parse(fs.readFileSync(new URL('../data/cartography/corridor-locations.json', import.meta.url)));
const frame = year => new Set(pilotImperialFrameFor(data, year));

test('7.6.1: Farther Pomerania lies inside the Empire; Lauenburg and Bütow do not', () => {
  for (const year of [1250, 1400, 1600, 1750]) {
    const f = frame(year);
    for (const id of ['Kolobrzeg', 'Koszalin', 'Bialogard', 'Pyrzyce']) assert(f.has(id), `${id} ${year}`);
    for (const id of ['Lebork', 'Bytow', 'Gdansk']) assert(!f.has(id), `${id} ${year}`);
  }
  assert(!frame(1316).has('Slupsk'));
  assert(frame(1317).has('Slupsk'));
  assert(!frame(1220).has('Kolobrzeg'));
});

test('7.6.1: Westphalia and Frisia follow the dated acquisitions', () => {
  const owners = year => {
    const m = atlasPoliticalMosaicAt(data, year), own = {};
    for (const l of m.layers) for (const id of l.ids || []) (own[id] ??= []).push((l.displayName || l.name).replace(/ · .*/, ''));
    return own;
  };
  const o1250 = owners(1250), o1300 = owners(1300), o1450 = owners(1450);
  assert.deepEqual(o1250.Meppen, ['Ravensberg']);
  assert.deepEqual(o1300.Meppen, ['Principado episcopal de Münster']);
  assert.deepEqual(o1250.Horstmar, ['Señorío de Horstmar']);
  assert.deepEqual(o1300.Horstmar, ['Principado episcopal de Münster']);
  assert.deepEqual(o1300.Ahaus, ['Señorío de Ahaus']);
  assert.deepEqual(o1450.Ahaus, ['Principado episcopal de Münster']);
  for (const id of ['Emden', 'Leer', 'Appingedam', 'Leeuwarden']) assert.deepEqual(o1250[id], ['Libertad frisona'], id);
  assert(TERRITORIOS['Señorío de Horstmar'] && TERRITORIOS['Señorío de Ahaus']);
});
