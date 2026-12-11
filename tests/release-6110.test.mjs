import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {NAPOLEONIC_TRANSFERS} from '../src/cartography/napoleonic/transfers1815.js';
import {TRANSFER_DATES, DATE_EVENTS, UNDATED_REASONS, undatedReason} from '../src/cartography/napoleonic/dates1815.js';
import {napoleonicBase, transferWindow, napoleonicMosaicOnDay} from '../src/cartography/napoleonic/napoleonicMap.js';
import {civilDay, civilDate, civilRange} from '../src/domain/time/dayModel.js';
import {commonMapChangeDays, pointIndexOn, paintOnDay, monthOnMap} from '../src/cartography/commonMapDays.js';
import {paintAt} from '../src/cartography/commonMapTimeline.js';
import {PERSONAS} from '../src/data/personas.js';

const read = name => JSON.parse(fs.readFileSync(new URL(`../data/cartography/${name}.json`, import.meta.url)));
const data = read('corridor-locations');
data.burgundy = read('burgundian-locations');
const base = napoleonicBase(data);
const days = JSON.parse(fs.readFileSync(new URL('../src/generated/commonMapDays.json', import.meta.url)));
const annual = JSON.parse(fs.readFileSync(new URL('../src/generated/commonMapTimeline.json', import.meta.url)));
const owner = (id, date) => base.ownerOnDay(id, civilDay(date))?.polity || null;

test('6.11.0: every transfer has a dated event with its source passage, or a stated reason', () => {
  const ids = new Set(NAPOLEONIC_TRANSFERS.map(t => t.id));
  for (const [id, date] of Object.entries(TRANSFER_DATES)) {
    assert(ids.has(id), `${id} is not a transfer`);
    const transfer = NAPOLEONIC_TRANSFERS.find(t => t.id === id);
    assert.match(date.on, /^\d{4}-\d{2}(-\d{2})?$/, id);
    assert.equal(Number(date.on.slice(0, 4)), transfer.from, `${id}: the date falls in the year the map draws`);
    assert(DATE_EVENTS[date.event], id);
    assert(date.source.url && date.source.title && date.source.locator && date.source.locatorEn, id);
    assert(!/wikipedia/i.test(date.source.url), id);
  }
  for (const transfer of NAPOLEONIC_TRANSFERS) if (!TRANSFER_DATES[transfer.id]) assert(UNDATED_REASONS[undatedReason(transfer.id)], transfer.id);
  const dated = NAPOLEONIC_TRANSFERS.filter(t => TRANSFER_DATES[t.id]?.on.length === 10).length;
  assert(dated >= 70, `${dated} transfers dated to the day`);
});

test('6.11.0: the annual map is the day model on 31 December', () => {
  for (const id of ['Amsterdam', 'Venice', 'Turin', 'Magdeburg', 'Abo', 'Barcelona', 'Krakow', 'Chambery'])
    for (let year = 1801; year <= 1815; year++)
      assert.equal(base.ownerAt(id, year)?.polity || null, owner(id, `${year}-12-31`), `${id} ${year}`);
  // The change-point map and the annual timeline paint the same on every 31 December.
  for (let year = 1789; year <= 1815; year++) {
    const daily = paintOnDay(days, `${year}-12-31`).paint, yearly = paintAt(annual, year);
    for (const [id, paint] of yearly) assert.deepEqual(daily.get(id), paint, `${id} ${year}`);
  }
});

test('6.11.0: dated transfers change the map on their day', () => {
  assert.equal(owner('Amsterdam', '1810-07-08'), 'reino-holanda');
  assert.equal(owner('Amsterdam', '1810-07-09'), 'imperio-frances');
  assert.equal(owner('Turin', '1802-09-10'), null);
  assert.equal(owner('Turin', '1802-09-11'), 'republica-francesa');
  assert.equal(owner('Magdeburg', '1807-07-08'), null, 'Prussian since before 1800');
  assert.equal(owner('Magdeburg', '1807-07-09'), 'reino-westfalia');
  assert.equal(owner('Barcelona', '1812-01-26'), 'cataluna-francesa');
  assert.equal(owner('Chambery', '1815-11-19'), 'reino-francia');
  assert.equal(owner('Chambery', '1815-11-20'), 'cerdena');
  assert.equal(owner('Genoa', '1815-06-09'), 'cerdena');
  // Known to the month: drawn from its last day.
  assert.equal(owner('Abo', '1808-02-28'), null);
  assert.equal(owner('Abo', '1808-02-29'), 'ocupacion-rusa-finlandia');
  // Known to the year: drawn on 31 December, imprecise before.
  // 7.0.7: Ulm has its day (18 May 1810); Bavaria's handover of Regensburg (1810) is known only to its year.
  assert.notEqual(owner('Ulm', '1810-05-17'), 'reino-wurttemberg');
  assert.equal(owner('Ulm', '1810-05-18'), 'reino-wurttemberg');
  assert.notEqual(owner('Regensburg', '1810-06-30'), 'reino-baviera');
  assert.equal(owner('Regensburg', '1810-12-31'), 'reino-baviera');
  assert(base.impreciseOnDay('Regensburg', civilDay('1810-06-30')));
  // 7.0.2: Venice joins the Kingdom of Italy on 1 May 1806.
  assert.equal(owner('Venice', '1806-04-30'), null);
  assert.equal(owner('Venice', '1806-05-01'), 'reino-italia');
  assert(!base.impreciseOnDay('Amsterdam', civilDay('1810-06-30')));
  const window = transferWindow(NAPOLEONIC_TRANSFERS.find(t => t.id === 'principados-1806'));
  assert.equal(window.end, civilRange('1811').last);
  assert.equal(napoleonicMosaicOnDay(data, civilDay('1810-07-09')).byLocation.get('Amsterdam')[0].polityId, 'imperio-frances');
});

test('6.11.0: the change-point map covers 1789–1815 and a month shows its last day', () => {
  assert.deepEqual(days.points, commonMapChangeDays(PERSONAS).map(civilDate));
  assert.equal(days.points[0], '1789-01-01');
  assert(days.points.includes('1810-07-09') && days.points.includes('1815-06-09') && days.points.includes('1815-11-20'));
  assert(days.points.every((point, i) => i === 0 || point > days.points[i - 1]));
  assert.equal(pointIndexOn(days, '1788-12-31'), -1);
  const july = monthOnMap(days, '1810-07');
  assert.deepEqual(july.changes, ['1810-07-09']);
  assert.equal(july.point, '1810-07-09');
  const june = monthOnMap(days, '1810-06');
  assert.notDeepEqual(june.paint.get('Amsterdam'), july.paint.get('Amsterdam'));
  assert(monthOnMap(days, '1810-06').imprecise.has('Regensburg')); // 7.0.7: Ulm has its day
  assert.equal(days.imprecise.every(([first, start]) => first < start), true);
});
