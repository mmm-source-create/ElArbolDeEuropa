import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {NAPOLEONIC_TRANSFERS} from '../src/cartography/napoleonic/transfers1815.js';
import {TRANSFER_DATES, UNDATED_REASONS, undatedReason} from '../src/cartography/napoleonic/dates1815.js';
import {napoleonicBase} from '../src/cartography/napoleonic/napoleonicMap.js';
import {civilDay} from '../src/domain/time/dayModel.js';

const read = name => JSON.parse(fs.readFileSync(new URL(`../data/cartography/${name}.json`, import.meta.url)));
const data = read('corridor-locations');
data.burgundy = read('burgundian-locations');
const base = napoleonicBase(data);
const owner = (id, date) => base.ownerOnDay(id, civilDay(date))?.polity || null;
const bar = fs.readFileSync(new URL('../src/features/atlas/EuropeDateBar.jsx', import.meta.url), 'utf8');

test('7.0.5: in a month the grey card holds only the months, not a second «mes de año»', () => {
  const monthly = bar.slice(bar.indexOf('if (current) return'), bar.indexOf('const label = String(year)'));
  assert(monthly.includes('europe-datebar-months'));
  assert(!monthly.includes('<strong>') && !monthly.includes('Situación al final del mes'));
  assert(monthly.includes('onKeyDown={onKeyDown}'), 'the months answer the keyboard');
});

test('7.0.5: no transfer groups cells that changed on different days', () => {
  assert.equal(UNDATED_REASONS['varias-fechas'], undefined);
  for (const transfer of NAPOLEONIC_TRANSFERS) assert.notEqual(undatedReason(transfer.id), 'varias-fechas', transfer.id);
});

test('7.0.5: the Allied administration of 1813 is drawn territory by territory, each from its day', () => {
  assert.deepEqual(['sajonia-1813', 'westfalia-resto-1813', 'frisia-oriental-1813', 'weser-rin-1813', 'aliados-1813', 'francfort-1813']
    .map(id => TRANSFER_DATES[id].on), ['1813-10-22', '1813-10-26', '1813-11-08', '1813-11-21', '1813-12-14', '1813-12-14']);
  assert.equal(owner('Dresden', '1813-10-21'), 'reino-sajonia');
  assert.equal(owner('Dresden', '1813-10-22'), 'administracion-aliada');
  assert.equal(owner('Emden', '1813-11-08'), 'administracion-aliada');
  assert.equal(owner('Munster', '1813-11-20'), 'imperio-frances');
  assert.equal(owner('Munster', '1813-11-21'), 'administracion-aliada');
  assert.equal(owner('Fulda', '1813-12-14'), 'administracion-aliada');
  assert.equal(owner('Frankfurt', '1813-12-31'), 'francfort');
  // Erfurt's French garrison held out into 1814.
  assert.equal(owner('Erfurt', '1813-12-31'), 'dominios-imperiales');
  assert.equal(owner('Erfurt', '1814-12-31'), 'prusia');
});

test('7.0.5: Berg, Rome and Frankfurt 1810 carry the day of their own event', () => {
  assert.equal(TRANSFER_DATES['berg-1806'].on, '1806-03-15');
  assert.equal(TRANSFER_DATES['berg-rheinbund-1806'].on, '1806-07-12');
  assert.equal(undatedReason('berg-orange-1806'), 'solo-ano');
  assert.equal(TRANSFER_DATES['roma-1814'].on, '1814-05-24');
  assert.equal(owner('Rome', '1814-05-24'), 'estados-pontificios');
  assert.equal(undatedReason('legaciones-1814'), 'solo-ano');
  assert.equal(TRANSFER_DATES['francfort-1810'].on, '1810-03-01');
});
