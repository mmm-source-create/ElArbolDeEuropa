import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {ANIO_GLOBAL_MAX} from '../src/features/atlas/timelineUtils.js';
import {TRANSFER_DATES, undatedReason} from '../src/cartography/napoleonic/dates1815.js';
import {GOVERNMENT_DATES_704} from '../src/evidence/governmentDates704.js';
import {CLAIM_REVIEWS} from '../src/evidence/reviewRecords.js';
import {napoleonicPrecision} from '../scripts/audits/audit-napoleonic-precision.mjs';

const read = path => fs.readFileSync(new URL(`../src/features/atlas/${path}`, import.meta.url), 'utf8');
const government = (id, territorio, desde) => PERSONAS.find(p => p.id === id).gobiernos.find(g => g.territorio === territorio && g.desde === desde);

test('7.0.4: the global year ends in 1815', () => {
  assert.equal(ANIO_GLOBAL_MAX, 1815);
  assert(read('view/AtlasTopbar.jsx').includes('ANIO_GLOBAL_MAX as TL_MAX'));
});

test('7.0.4: «Siguiente cambio» is one button next to the player; the date bar keeps only the months', () => {
  const topbar = read('view/AtlasTopbar.jsx'), bar = read('EuropeDateBar.jsx');
  assert(topbar.includes('<SkipForward') && topbar.includes('nextAtlasChange'));
  assert(!/Play|Pause|SkipForward|ChevronLeft|ChevronRight/.test(bar));
  assert(!bar.includes('nextAtlasChange('));
});

test('7.0.4: the government bounds carry their day or month and their source', () => {
  assert.equal(government('LEOP2HRE', 'Sacro Imperio', 1790).desdeFecha, '1790-10-09');
  assert.equal(government('FRAN2HRE', 'Sacro Imperio', 1792).desdeFecha, '1792-07-14');
  assert.equal(government('FRAN2HRE', 'Brabante', 1792).hastaFecha, '1794-06');
  const venice = government('FRAN2HRE', 'Venecia', 1798);
  assert.deepEqual([venice.hasta, venice.desdeFecha, venice.hastaFecha], [1806, '1798-01', '1806-01']);
  assert.equal(government('ALBERTTESCHEN', 'Países Bajos', 1791).desdeFecha, '1791-06-15');
  assert.equal(government('VICTORAMADEO3SAB', 'Saboya', 1773).hastaFecha, '1792-09-21');
  assert.equal(government('VICTORAMADEO3SAB', 'Saboya', 1792).condicion, 'titular');
  assert.equal(government('CARLOSEMANUEL4SAB', 'Saboya', 1796).condicion, 'titular');
  assert.equal(government('STAN2PONIAT', 'Polonia', 1764).hastaFecha, '1795-11-25');
  assert.equal(government('KARLFRIEDRICHBADEN', 'Baden', 1806).desdeFecha, '1806-08-13');
  for (const item of GOVERNMENT_DATES_704) {
    const review = CLAIM_REVIEWS[`person:${item.person}:government:${item.territorio}:${item.desde}:${item.hasta}:${item.titulo}`];
    assert(review?.sources?.length, `${item.person} ${item.territorio}`);
    for (const field of Object.keys(item.dates)) assert(review.dateSources[field]?.length);
  }
  const report = napoleonicPrecision();
  assert.deepEqual([report.total, report.dia, report.mes, report.ano], [451, 386, 38, 27]); // V17.11: the Phanariot princes of Moldavia and Wallachia, known to the month or the year. V17.5: the end of Philippe Égalité in Orléans (1792). V14: the duchy of Nassau (1806) and Luxembourg (1815). V13: the last prince-bishops of Salzburg, Mainz, Würzburg and Trier. V11.5: Bokei Khan's two year-only bounds (1812–1815). V12: Alexander I in Poland (1815).
  assert.equal(report.unexplained.length, 0);
});

test('7.0.4: sixteen more transfers are dated, each by the event its source records', () => {
  assert.equal(TRANSFER_DATES['piombino-1801'].on, '1801-03-28');
  assert.equal(TRANSFER_DATES['valais-1802'].on, '1802-08');
  assert.deepEqual(['kotor-1806', 'kotor-1807'].map(id => TRANSFER_DATES[id].on), ['1806-03-04', '1807-08-12']);
  assert.equal(TRANSFER_DATES['tirol-sur-1810'].on, '1810-02-28');
  assert.equal(TRANSFER_DATES['genova-1814'].on, '1814-04-26');
  for (const name of ['arenberg', 'salm', 'croy', 'looz', 'orange']) assert.equal(TRANSFER_DATES[`rdh-${name}-1803`].on, '1803-02-25');
  assert.equal(undatedReason('rdh-arenberg-1803'), null);
  assert.equal(undatedReason('ulm-1810'), null); // 7.0.7
});
