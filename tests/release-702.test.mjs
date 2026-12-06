import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {civilRange, civilDay} from '../src/domain/time/dayModel.js';
import {pilotImperialFrameFor} from '../src/cartography/locationMapPilot.js';
import {napoleonicCellAt, napoleonicCellHistory} from '../src/cartography/napoleonic/napoleonicMap.js';
import {TRANSFER_DATES, DATE_EVENTS} from '../src/cartography/napoleonic/dates1815.js';
import {rulerGapAudit} from '../src/cartography/rulerGaps.js';
import {RULER_GAP_REASONS, RULER_GAP_KINDS} from '../src/cartography/rulerGapReasons.js';
import {buildPoliticalMapIndex} from '../src/cartography/politicalMapIndex.js';
import {SOURCES} from '../src/content/sources.js';

const read = name => JSON.parse(fs.readFileSync(new URL(`../data/cartography/${name}.json`, import.meta.url)));
const data = read('corridor-locations');
data.burgundy = read('burgundian-locations');
const lastDay = month => civilRange(month).last;
const rulersOf = (index, id) => (index.get(id) || []).filter(e => e.person && e.paint !== false).map(e => e.person.id);

test('7.0.2: the frame of the Holy Roman Empire follows the month until its dissolution on 6 August 1806', () => {
  const frame = month => pilotImperialFrameFor(data, Number(month.slice(0, 4)), lastDay(month));
  assert(frame('1806-01').includes('Vienna'));
  assert(frame('1806-07').includes('Vienna'));
  assert.deepEqual(frame('1806-08'), []);
  // The annual map keeps drawing each year on its 31 December.
  assert(pilotImperialFrameFor(data, 1805).includes('Vienna'));
  assert.deepEqual(pilotImperialFrameFor(data, 1806), []);
});

test('7.0.2: transfers known to the day are no longer drawn on 31 December', () => {
  const expected = {
    'reinos-1806': '1806-01-01', 'wurttemberg-reino-1806': '1806-01-01', 'napoles-1806': '1806-02-15',
    'presburgo-wurzburg-1806': '1806-05-01', 'holanda-1806': '1806-06-09', 'baden-gd-1806': '1806-07-12',
    'sajonia-reino-1806': '1806-12-11', 'varsovia-1813': '1813-03-31', 'hesse-kassel-1813': '1813-11-21',
    'paises-bajos-1813': '1813-12-02', 'espana-1814': '1814-03-24', 'toscana-1814': '1814-04-27',
    'elba-1814': '1814-05-03', 'wurzburg-1814': '1814-06-03', 'hannover-reino-1814': '1814-10-12',
    'etruria-1801': '1801-08-02', 'reino-italia-1805': '1805-03-17', 'lucca-1805': '1805-06',
  };
  for (const [id, on] of Object.entries(expected)) {
    const date = TRANSFER_DATES[id];
    assert.equal(date?.on, on, id);
    assert(DATE_EVENTS[date.event], id);
    assert(date.source.url && date.source.locator && date.source.locatorEn, id);
    assert(!date.source.url.includes('wikipedia'), id);
  }
  // Naples is Joseph's from February 1806, not from the end of the year.
  assert.equal(napoleonicCellAt(data, 'Naples', 1806, lastDay('1806-03')).polityId, 'napoles-bonaparte');
  const amsterdam = napoleonicCellHistory(data, 'Amsterdam').find(item => item.transferId === 'holanda-1806');
  assert.equal(amsterdam.precision, 'dia');
});

test('7.0.2: every cell of 1789–1815 with an authority has a ruler or a documented reason', () => {
  const report = rulerGapAudit(data, PERSONAS);
  assert.deepEqual(report.unexplained, []);
  assert.deepEqual(report.stale, []);
  for (const reason of RULER_GAP_REASONS) {
    assert(RULER_GAP_KINDS[reason.kind], reason.label);
    assert(reason.from <= reason.through, reason.label);
    assert.equal(Boolean(reason.note), Boolean(reason.noteEn), reason.label);
  }
  // Tuscany in 1814 and the Illyrian Provinces have their rulers.
  const index1814 = buildPoliticalMapIndex(PERSONAS, 1814, data);
  assert(rulersOf(index1814, 'Florence').includes('FERN3TOSC'));
  const index1811 = buildPoliticalMapIndex(PERSONAS, 1811, data);
  assert(rulersOf(index1811, 'Ljubljana').includes('NAPOLEON1'));
});

test('7.0.2: the English layer no longer reads Spanish possessives as “its” or “I”', () => {
  const files = ['batch-1', 'batch-2', 'batch-3', 'batch-4', 'batch-5', 'batch-6']
    .flatMap(batch => fs.readdirSync(new URL(`../src/features/english/v6/${batch}/`, import.meta.url))
      .map(file => fs.readFileSync(new URL(`../src/features/english/v6/${batch}/${file}`, import.meta.url), 'utf8')));
  const text = files.join('\n');
  for (const leak of ['I reduce the military', 'its grandson Andronikos', 'I went away.', 'Their mental illness',
    'its cousin Tvrtko', 'its brother Vlad III', 'we have been to share']) assert(!text.includes(leak), leak);
  const profile = JSON.parse(fs.readFileSync(new URL('../src/generated/englishProfilesRuntime.json', import.meta.url))).profiles.ANDRO2;
  assert.match(profile.summary, /^He reduced the military resources/);
  assert.match(profile.summary, /his grandson Andronikos III/);
  assert(SOURCES.length > 0);
});

test('7.0.2: Berg, Baden and Brunswick have their rulers on the map', () => {
  const at = (year, id) => rulersOf(buildPoliticalMapIndex(PERSONAS, year, data), id);
  assert(at(1810, 'Dusseldorf').includes('NAPOLEONLUIS'));
  assert(at(1812, 'Karlsruhe').includes('KARLBADEN') || at(1812, 'Durlach').includes('KARLBADEN'));
  assert(at(1814, 'Brunswick').includes('FEDGUILLBRUNSWICK'));
  const byId = Object.fromEntries(PERSONAS.map(p => [p.id, p]));
  assert.equal(byId.NAPOLEONLUIS.padre, 'LUISBONAPARTE');
  const berg = byId.NAPOLEON1.gobiernos.find(g => g.territorio === 'Berg');
  assert.equal(berg.desdeFecha, '1808-08-01');
  assert.equal(berg.hastaFecha, '1809-03-03');
  assert.equal(byId.JOAQUINMURAT.gobiernos.find(g => g.territorio === 'Berg').hastaFecha, '1808-08-01');
});

test('7.0.2: Napoleonic nicknames are documented in both languages', async () => {
  const {NICKNAMES_702} = await import('../src/evidence/governments702.js');
  const {COMPLETE_ENGLISH_PROFILES} = await import('../src/features/english/fullProfiles.js');
  const byId = Object.fromEntries(PERSONAS.map(p => [p.id, p]));
  assert.equal(byId.JOSEBONAPARTE.sobrenombre, 'Pepe Botella');
  for (const [id, entry] of Object.entries(NICKNAMES_702)) {
    assert.equal(byId[id].sobrenombre, entry.es, id);
    assert.equal(COMPLETE_ENGLISH_PROFILES[id].nickname, entry.en, id);
    assert(entry.sources.every(s => s.url && s.locator && s.locatorEn && !/wikipedia/i.test(s.url)), id);
  }
});

test('7.0.2: the seven Coalition Wars are events in both languages', async () => {
  const {EVENTOS_HISTORICOS} = await import('../src/data/historias.js');
  const {TIMELINE_TITLES, TIMELINE_DESCRIPTIONS} = await import('../src/features/english/timelineTranslations.js');
  const wars = EVENTOS_HISTORICOS.filter(e => e.id.startsWith('COALICION_'));
  assert.equal(wars.length, 7);
  for (const war of wars) {
    assert.equal(war.categoria, 'guerra');
    assert(TIMELINE_TITLES[war.id] && TIMELINE_DESCRIPTIONS[war.id], war.id);
    assert(war.fuentes.length && war.fuentes.every(f => !/wikipedia/i.test(f.url)), war.id);
  }
  assert.match(wars.find(w => w.id === 'COALICION_6_1813').descripcion, /6 de abril de 1814/);
});

test('7.0.2: Venice, Tyrol, Pomerania, Portugal and Serbia change on their day', () => {
  const owner = (id, day) => napoleonicCellAt(data, id, Number(day.slice(0, 4)), civilDay(day)).polityId;
  assert.equal(owner('Venice', '1806-05-01'), 'reino-italia');
  assert.equal(owner('Innsbruck', '1806-02-11'), 'reino-baviera');
  assert.notEqual(owner('Bregenz', '1806-03-12'), 'reino-baviera');
  assert.equal(owner('Bregenz', '1806-03-13'), 'reino-baviera');
  assert.notEqual(owner('Stralsund', '1815-10-22'), 'prusia');
  assert.equal(owner('Stralsund', '1815-10-23'), 'prusia');
  assert.equal(owner('Lisbon', '1807-11-30'), 'ocupacion-portugal');
  assert.equal(owner('Lisbon', '1808-09-30'), 'portugal');
  assert.notEqual(owner('Funchal', '1807-12-31'), 'ocupacion-portugal');
  assert.equal(owner('Belgrad', '1804-02-29'), 'serbia-insurgente');
  assert.equal(owner('Belgrad', '1813-10-31'), 'otomano');
  assert.equal(owner('Belgrad', '1815-04-30'), 'serbia-insurgente');
  assert.equal(owner('Dusseldorf', '1813-11-15'), 'administracion-aliada');
});

test('7.0.2: in a month, the protagonists show only the governments in force at its end', async () => {
  const {personaEnDia} = await import('../src/domain/time/dayModel.js');
  const {governmentSummary} = await import('../src/domain/government/governmentPresentation.js');
  const francis = PERSONAS.find(p => p.id === 'FRAN2HRE');
  assert(governmentSummary(francis, 1806).some(label => /Sacro Imperio/.test(label)));
  assert(governmentSummary(personaEnDia(francis, lastDay('1806-07')), 1806).some(label => /Sacro Imperio/.test(label)));
  assert(!governmentSummary(personaEnDia(francis, lastDay('1806-08')), 1806).some(label => /Sacro Imperio/.test(label)));
  assert.equal(personaEnDia(francis, null), francis);
});

test('7.0.2: grouped governments of the protagonists are read in English', async () => {
  const {englishLabel} = await import('../src/features/english/v6/atlasPresentation.js');
  assert.equal(englishLabel('Gobierno registrado: Imperio austríaco y Monarquía de los Habsburgo austríacos'),
    'Recorded government: Austrian Empire and Austrian Habsburg Monarchy');
  assert.equal(englishLabel('Gobierno registrado: Prusia y Brandeburgo · Silesia'), 'Recorded government: Prussia and Brandenburg · Silesia');
});
