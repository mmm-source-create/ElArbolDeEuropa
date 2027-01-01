import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {NAPOLEONIC_TRANSFERS} from '../src/cartography/napoleonic/transfers1815.js';
import {TRANSFER_DATES, undatedReason} from '../src/cartography/napoleonic/dates1815.js';
import {napoleonicBase} from '../src/cartography/napoleonic/napoleonicMap.js';
import {civilDay} from '../src/domain/time/dayModel.js';
import {PERSONAS} from '../src/data/personas.js';
import {HISTORICAL_EVENTS, KEY_EVENTS_707} from '../src/data/historicalEvents.js';
import {sucesosEnMes} from '../src/domain/time/monthChronology.js';

const read = name => JSON.parse(fs.readFileSync(new URL(`../data/cartography/${name}.json`, import.meta.url)));
const data = read('corridor-locations');
data.burgundy = read('burgundian-locations');
const base = napoleonicBase(data);
const owner = (id, date) => base.ownerOnDay(id, civilDay(date))?.polity || null;

test('7.0.7: four transfers known only to their year now carry the day of their event', () => {
  assert.deepEqual(['ulm-1810', 'vieja-finlandia-1811', 'danzig-1814', 'jonicas-1814'].map(id => [TRANSFER_DATES[id].on, TRANSFER_DATES[id].event]),
    [['1810-05-18', 'firma'], ['1811-12-23', 'manifiesto'], ['1814-02-19', 'posesion'], ['1814-06-26', 'ocupacion']]);
  for (const id of ['ulm-1810', 'vieja-finlandia-1811', 'danzig-1814', 'jonicas-1814']) {
    assert.equal(undatedReason(id), null);
    const {source} = TRANSFER_DATES[id];
    assert(source.url.startsWith('https://') && source.locator && source.locatorEn, id);
  }
  assert.equal(owner('Ulm', '1810-05-18'), 'reino-wurttemberg');
  assert.notEqual(owner('Ulm', '1810-05-17'), 'reino-wurttemberg');
  const undated = NAPOLEONIC_TRANSFERS.filter(t => !TRANSFER_DATES[t.id]);
  assert.equal(undated.length, 23); // V12: the Bukey Horde (1801), Wismar (1803), Imereti (1810), Abkhazia, Poti and Kokand are known to the year.
});

test('7.0.7: fourteen more battles of 1792–1813, each dated by its source', () => {
  assert.equal(KEY_EVENTS_707.length, 14);
  assert(KEY_EVENTS_707.every(e => e.tipo === 'batalla' && e.inicio.precision === 'dia' && e.fuentes[0].locator.includes(e.inicio.valor.slice(0, 4))));
  const month = value => sucesosEnMes({personas: PERSONAS, eventos: HISTORICAL_EVENTS, month: value}).flatMap(item => item.evento?.id ?? []);
  assert.deepEqual(month('1813-05'), ['key707-lutzen-1813', 'key707-bautzen-1813']);
  assert(month('1807-02').includes('key707-eylau-1807'));
});
