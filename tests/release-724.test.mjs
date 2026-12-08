import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {NAPOLEONIC_TRANSFERS} from '../src/cartography/napoleonic/transfers1815.js';
import {TRANSFER_DATES, undatedReason} from '../src/cartography/napoleonic/dates1815.js';
import {napoleonicBase} from '../src/cartography/napoleonic/napoleonicMap.js';
import {civilDay} from '../src/domain/time/dayModel.js';

const read = name => JSON.parse(fs.readFileSync(new URL(`../data/cartography/${name}.json`, import.meta.url)));
const data = read('corridor-locations');
data.burgundy = read('burgundian-locations');
const base = napoleonicBase(data);
const owner = (id, date) => base.ownerOnDay(id, civilDay(date))?.polity || null;

test('7.2.4: Augsburg and the Ionian Islands carry the day of their own event', () => {
  const dated = {'augsburgo-1806': '1806-03-04', 'jonicas-1809': '1809-10-02', 'cefalonia-1809': '1809-10-05',
    'citera-1809': '1809-10-12', 'leucade-1810': '1810-04-16'};
  for (const [id, on] of Object.entries(dated)) {
    assert.equal(TRANSFER_DATES[id].on, on, id);
    assert.equal(undatedReason(id), null);
    assert(TRANSFER_DATES[id].source.url.startsWith('https://') && TRANSFER_DATES[id].source.locatorEn, id);
  }
  assert.equal(owner('Augsburg', '1806-03-04'), 'reino-baviera');
  assert.notEqual(owner('Augsburg', '1806-03-03'), 'reino-baviera');
  assert.equal(owner('Leukas', '1810-04-16'), 'ocupacion-britanica-jonicas');
  assert.notEqual(owner('Leukas', '1809-12-31'), 'ocupacion-britanica-jonicas');
  assert.equal(owner('Cephalonia', '1809-10-05'), 'ocupacion-britanica-jonicas');
  assert.equal(NAPOLEONIC_TRANSFERS.length, 180);
  assert.equal(NAPOLEONIC_TRANSFERS.filter(t => !TRANSFER_DATES[t.id]).length, 16);
});
