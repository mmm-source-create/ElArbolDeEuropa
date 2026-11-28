import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {europeMosaicAt, OWNED_TERRITORIES} from '../src/cartography/europePanorama.js';
import {REINO_COLOR} from '../src/cartography/kingdomMaps.js';
import {governmentGroupsAt} from '../src/domain/government/governmentPresentation.js';

const read = name => JSON.parse(fs.readFileSync(`data/cartography/${name}.json`, 'utf8'));
const data = read('corridor-locations');
data.burgundy = read('burgundian-locations');
const mosaics = new Map();
const colorsAt = (year, id) => {
  if (!mosaics.has(year)) mosaics.set(year, europeMosaicAt(data, year, PERSONAS));
  return [...new Set((mosaics.get(year).byLocation.get(id) || []).map(layer => layer.mosaicColor))];
};

test('un territorio que lleva en el nombre a su dueño se pinta con el color del dueño', () => {
  for (const [year, cell, owner] of [
    [1258, 'Slano_Korcula', 'Venice'],   // Dalmacia veneciana sin dogo registrado
    [1700, 'Slano_Korcula', 'Venice'],
    [1253, 'Bautzen', 'Berlin'],         // Alta Lusacia bajo Brandeburgo (ascanios)
    [1303, 'Guben', 'Berlin'],           // Baja Lusacia bajo Brandeburgo
    [1797, 'Pag', 'Vienna'],             // Dalmacia austríaca
    [1795, 'Jever', 'Moscow'],           // Señorío de Jever bajo Rusia
    [1799, 'Alexandria', 'Paris'],       // Ocupación francesa de Egipto
    [1334, 'Narva', 'Kobenhavn'],        // Estonia danesa en el interregno danés
    [1720, 'Southern_Carpathians1', 'Vienna'], // Transilvania habsbúrgica
  ]) {
    const own = colorsAt(year, owner);
    assert.ok(colorsAt(year, cell).some(color => own.includes(color)), `${cell} ${year}: ${colorsAt(year, cell)} ≠ ${owner} ${own}`);
  }
  // Antes de Karlowitz el principado conserva su color propio.
  assert.ok(!colorsAt(1695, 'Southern_Carpathians1').some(color => colorsAt(1695, 'Vienna').includes(color)));
  for (const entry of Object.values(OWNED_TERRITORIES)) assert.ok(REINO_COLOR[typeof entry === 'string' ? entry : entry.owner]);
});

test('la República francesa es Francia con otro gobierno: mismo azul', () => {
  const napoleon = PERSONAS.find(person => person.id === 'NAPOLEON1');
  const [group] = governmentGroupsAt(napoleon, 1799, {view: 'panorama'});
  assert.equal(group.color, REINO_COLOR.Francia);
});
