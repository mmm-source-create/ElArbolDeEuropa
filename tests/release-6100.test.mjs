import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {NAPOLEONIC_POLITIES} from '../src/cartography/napoleonic/polities1815.js';
import {NAPOLEONIC_TRANSFERS} from '../src/cartography/napoleonic/transfers1815.js';
import {napoleonicBase, napoleonicCellAt, napoleonicImperialFrame, CONTINUITY_NOTE} from '../src/cartography/napoleonic/napoleonicMap.js';
import {europeMosaicAt} from '../src/cartography/europePanorama.js';
import {buildPoliticalMapIndex} from '../src/cartography/politicalMapIndex.js';
import {pilotImperialFrameFor, pilotLocationContext} from '../src/cartography/locationMapPilot.js';
import {MAP_THROUGH} from '../src/cartography/mapCoverage.js';
import {COMMON_MAP_RANGE} from '../scripts/lib/common-map.mjs';
import {PROFILE_LABELS, PROFILE_NOTES} from '../src/features/english/profileVocabulary.js';

const read = name => JSON.parse(fs.readFileSync(new URL(`../data/cartography/${name}.json`, import.meta.url)));
const data = read('corridor-locations');
data.burgundy = read('burgundian-locations');
const base = napoleonicBase(data);
const owner = (id, year) => napoleonicCellAt(data, id, year);
const polityAt = (id, year) => owner(id, year)?.polityId || null;
const timeline = JSON.parse(fs.readFileSync(new URL('../src/generated/commonMapTimeline.json', import.meta.url)));

test('6.10.0: the Atlas and the common map reach 31 December 1815', () => {
  assert.equal(MAP_THROUGH, 1815);
  assert.equal(COMMON_MAP_RANGE.through, 1815);
  assert.equal(timeline.through, 1815);
  for (const year of [1801, 1806, 1810, 1815]) {
    const mosaic = europeMosaicAt(data, year, PERSONAS);
    assert.equal([...mosaic.byLocation.values()].filter(layers => layers.length).length, base.cells.size, String(year));
  }
});

test('6.10.0: every transfer is dated, sourced in both languages and names cells of the 1800 map', () => {
  const ids = new Set();
  for (const transfer of NAPOLEONIC_TRANSFERS) {
    assert(!ids.has(transfer.id), transfer.id); ids.add(transfer.id);
    assert(transfer.id.endsWith(String(transfer.from)), transfer.id);
    assert(transfer.from >= 1801 && transfer.from <= 1815 && (!transfer.through || transfer.through >= transfer.from), transfer.id);
    assert(NAPOLEONIC_POLITIES[transfer.polity], transfer.id);
    assert(transfer.note && transfer.noteEn && transfer.note !== transfer.noteEn, transfer.id);
    assert(transfer.sources.length && transfer.sources.every(s => s.url && s.title && s.locator && s.locatorEn), transfer.id);
    assert(!transfer.sources.some(s => /wikipedia/i.test(s.url)), transfer.id);
    for (const id of [...(transfer.select.ids || []), ...(transfer.except || [])]) assert(base.cells.has(id), `${transfer.id}: ${id}`);
    assert.equal(PROFILE_NOTES[transfer.note], transfer.noteEn, transfer.id);
  }
  const used = new Set(NAPOLEONIC_TRANSFERS.flatMap(t => [t.polity, ...(t.select.polities || [])]));
  for (const [id, entry] of Object.entries(NAPOLEONIC_POLITIES)) {
    assert(used.has(id), `${id} is never used`);
    assert(entry.labelEn && entry.color, id);
    if (entry.base) assert(base.cells.has(entry.base), id);
    else assert.equal(PROFILE_LABELS[entry.label], entry.labelEn, id);
    if (entry.overlord) assert(NAPOLEONIC_POLITIES[entry.overlord], id);
  }
  assert.equal(PROFILE_NOTES[CONTINUITY_NOTE], 'No change of sovereignty recorded since the reviewed map of 1800.');
});

test('6.10.0: treaties move the cells they name, in the year they took effect', () => {
  assert.equal(polityAt('Tbilisi', 1801), 'rusia');
  assert.equal(polityAt('Piombino', 1801), 'republica-francesa');
  assert.equal(polityAt('Piombino', 1805), 'lucca-piombino');
  assert.equal(polityAt('Piombino', 1814), 'principado-elba');
  assert.equal(polityAt('Piombino', 1815), 'toscana');
  assert.equal(polityAt('Turin', 1802), 'republica-francesa');
  assert.equal(polityAt('Turin', 1804), 'imperio-frances');
  assert.equal(polityAt('Turin', 1814), 'cerdena');
  assert.equal(polityAt('Venice', 1805), null);
  assert.equal(polityAt('Venice', 1806), 'reino-italia');
  assert.equal(polityAt('Venice', 1814), 'austria');
  assert.equal(polityAt('Innsbruck', 1806), 'reino-baviera');
  assert.equal(polityAt('Innsbruck', 1814), 'austria');
  assert.equal(polityAt('Salzburg', 1806), 'austria');
  assert.equal(polityAt('Salzburg', 1810), 'reino-baviera');
  assert.equal(polityAt('Magdeburg', 1807), 'reino-westfalia');
  assert.equal(polityAt('Magdeburg', 1813), 'prusia');
  assert.equal(polityAt('Hamburg', 1810), 'imperio-frances');
  assert.equal(polityAt('Hamburg', 1814), 'hamburgo');
  assert.equal(polityAt('Amsterdam', 1806), 'reino-holanda');
  assert.equal(polityAt('Amsterdam', 1810), 'imperio-frances');
  assert.equal(polityAt('Amsterdam', 1815), 'reino-paises-bajos');
  assert.equal(polityAt('Brussels', 1814), 'gobierno-belgica');
  assert.equal(polityAt('Brussels', 1815), 'reino-paises-bajos');
  assert.equal(polityAt('Abo', 1808), 'ocupacion-rusa-finlandia');
  assert.equal(polityAt('Abo', 1809), 'gran-ducado-finlandia');
  assert.equal(polityAt('Chisinau', 1811), 'ocupacion-rusa-principados');
  assert.equal(polityAt('Chisinau', 1812), 'rusia');
  assert.equal(polityAt('Iasi', 1812), null, 'western Moldavia returns to its 1800 state');
  assert.equal(polityAt('Gdansk', 1807), 'danzig');
  assert.equal(polityAt('Gdansk', 1814), 'prusia');
  assert.equal(polityAt('Poznan', 1807), 'ducado-varsovia');
  assert.equal(polityAt('Poznan', 1815), 'prusia');
  assert.equal(polityAt('Krakow', 1809), 'ducado-varsovia');
  assert.equal(polityAt('Krakow', 1815), 'ciudad-libre-cracovia');
  assert.equal(polityAt('Barcelona', 1812), 'cataluna-francesa');
  assert.equal(polityAt('Barcelona', 1814), 'monarquia-hispanica');
  assert.equal(polityAt('Corfu', 1807), 'imperio-frances');
  assert.equal(polityAt('Corfu', 1814), 'ocupacion-britanica-jonicas');
  assert.equal(polityAt('Shusha', 1813), 'rusia');
  assert.equal(polityAt('Nakhchivan', 1815), null, 'Nakhchivan stays Persian');
});

test('6.10.0: occupations are drawn as disputed and the empire frame ends in 1805', () => {
  assert.equal(NAPOLEONIC_POLITIES['ocupacion-espana'].kind, 'disputed');
  const index = buildPoliticalMapIndex(PERSONAS, 1810, data, {includeClaims: true, includeDependencies: true});
  assert((index.get('Madrid') || []).some(entry => entry.kind === 'disputed'));
  const frame1800 = pilotImperialFrameFor(data, 1800);
  assert(frame1800.length > 0);
  const frame1805 = pilotImperialFrameFor(data, 1805);
  assert(frame1805.length > 0 && frame1805.length < frame1800.length);
  assert(!frame1805.includes('Turin'));
  assert.deepEqual(pilotImperialFrameFor(data, 1806), []);
  assert.deepEqual(napoleonicImperialFrame(data, frame1800, 1806), []);
});

test('6.10.0: the inspector explains every cell with its transfer or the continuity of 1800', () => {
  for (const year of [1803, 1810, 1815]) {
    const index = buildPoliticalMapIndex(PERSONAS, year, data, {includeClaims: true, includeDependencies: true});
    for (const id of base.cells.keys()) assert((index.get(id) || []).length, `${year} ${id}`);
  }
  const [context] = pilotLocationContext(data, 'Magdeburg', 1808);
  assert.match(context.note, /Tilsit/);
  assert(context.sources.some(source => source.url.includes('tilsit')));
  const [continuity] = pilotLocationContext(data, 'Lisbon', 1806); // 7.0.2: occupied by Junot from November 1807.
  assert.equal(continuity.note, CONTINUITY_NOTE);
});
