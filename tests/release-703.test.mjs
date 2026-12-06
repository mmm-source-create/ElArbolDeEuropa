import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {civilRange} from '../src/domain/time/dayModel.js';
import {napoleonicCellAt} from '../src/cartography/napoleonic/napoleonicMap.js';
import {NAPOLEONIC_POLITIES} from '../src/cartography/napoleonic/polities1815.js';
import {TRANSFER_DATES} from '../src/cartography/napoleonic/dates1815.js';
import {RULER_GAP_REASONS} from '../src/cartography/rulerGapReasons.js';
import {buildPoliticalMapIndex} from '../src/cartography/politicalMapIndex.js';
import {GOVERNMENTS_703} from '../src/evidence/governments703.js';
import {SOURCES} from '../src/content/sources.js';

const read = name => JSON.parse(fs.readFileSync(new URL(`../data/cartography/${name}.json`, import.meta.url)));
const data = read('corridor-locations');
data.burgundy = read('burgundian-locations');
const lastDay = month => civilRange(month).last;
const byId = id => PERSONAS.find(p => p.id === id);
const rulersOf = (index, id) => (index.get(id) || []).filter(e => e.person && e.paint !== false).map(e => e.person.id);

test('7.0.3: the player has no mode or speed selector', () => {
  const source = fs.readFileSync(new URL('../src/features/atlas/EuropeDateBar.jsx', import.meta.url), 'utf8');
  assert(!source.includes('<select'));
  assert(!/Solo meses con cambios|Velocidad del reproductor/.test(source));
});

test('7.0.3: the Kingdom of Hanover is painted in the colour of the British unit', () => {
  const colour = id => NAPOLEONIC_POLITIES[napoleonicCellAt(data, id, 1815, lastDay('1815-12')).polityId].color;
  assert.equal(napoleonicCellAt(data, 'Hanover', 1815, lastDay('1815-12')).polityId, 'reino-hannover');
  assert.equal(colour('Hanover'), colour('London'));
  assert.equal(NAPOLEONIC_POLITIES['reino-hannover'].color, NAPOLEONIC_POLITIES['reino-unido'].color);
});

test('7.0.3: Charles William Ferdinand, Karađorđe and Miloš rule their cells', () => {
  assert.equal(byId('FEDGUILLBRUNSWICK').padre, 'KARLWILHFERDBRUNSWICK');
  assert.deepEqual(rulersOf(buildPoliticalMapIndex(PERSONAS, 1795, data), 'Wolfenbuttel'), ['KARLWILHFERDBRUNSWICK']);
  assert(rulersOf(buildPoliticalMapIndex(PERSONAS, 1805, data), 'Wolfenbuttel').includes('KARLWILHFERDBRUNSWICK'));
  assert(rulersOf(buildPoliticalMapIndex(PERSONAS, 1810, data), 'Belgrad').includes('KARADJORDJE'));
  assert(rulersOf(buildPoliticalMapIndex(PERSONAS, 1815, data), 'Belgrad').includes('MILOSOBRENOVIC'));
  assert(!RULER_GAP_REASONS.some(r => r.label === 'Serbia insurgente'));
  for (const g of GOVERNMENTS_703) {
    assert(g.note && g.noteEn, g.person);
    for (const s of g.sources) {
      assert(s.locator && s.locatorEn && !s.url.includes('wikipedia'), s.url);
      assert(SOURCES.some(x => x.url === s.url && x.personas.includes(g.person)), s.url);
    }
  }
  const nac = byId('KARADJORDJE').documentacion.fechas.nac;
  assert.equal(nac.calendario, 'juliano');
  assert.match(nac.nota, /14 gregoriano/);
});

test('7.0.3: Benevento, Neuchâtel and Modena are dated to the day', () => {
  assert.equal(TRANSFER_DATES['benevento-1806'].on, '1806-06-05');
  assert.equal(TRANSFER_DATES['neuchatel-1806'].on, '1806-03-30');
  assert.equal(TRANSFER_DATES['modena-1814'].on, '1814-07-15');
  assert.notEqual(napoleonicCellAt(data, 'Neuchatel', 1806, lastDay('1806-04')).polityId, 'prusia');
});
