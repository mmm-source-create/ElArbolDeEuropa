import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {TERRITORIOS} from '../src/data/territorios.js';
import {CLAIM_REVIEWS} from '../src/evidence/reviewRecords.js';
import {SOURCES} from '../src/content/sources.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {PORTRAITS_690} from '../src/data/imagenesPersonas690.js';
import {PORTRAITS_690_EN} from '../src/features/english/portraits690.js';
import {V690_RECORDS} from '../src/content/v690/index.js';
import {GOVERNMENTS_690, GOVERNMENT_DATES_690, TERRITORIES_690, NOTES_690} from '../src/evidence/governments690.js';
import {datedGovernmentClaimId} from '../src/evidence/successionDates619.js';
import {PROFILE_LABELS, PROFILE_NOTES} from '../src/features/english/profileVocabulary.js';
import {ENGLISH_TERRITORIES} from '../src/features/english/entityTranslations.js';
import {civilDay, mandatoEnDia} from '../src/domain/time/dayModel.js';
import {napoleonicPrecision} from '../scripts/audits/audit-napoleonic-precision.mjs';

const byId = id => PERSONAS.find(p => p.id === id);
const gov = (id, territory, desde, title) => byId(id).gobiernos.find(g => g.territorio === territory && g.desde === desde && (!title || g.titulo === title));

test('6.9.0: eight rulers of 1801–1815, each complete in both languages with cited dates', () => {
  const ids = Object.keys(V690_RECORDS);
  assert.equal(ids.length, 8);
  for (const id of ids) {
    const p = byId(id), r = V690_RECORDS[id];
    assert(p?.gobiernos?.length, id);
    assert(r.name && r.role && r.resumen && r.summary && r.parts.length >= 2 && r.parts.every(part => part.length === 4 && part.every(Boolean)), id);
    assert(r.refs.every(ref => SOURCES.some(s => s.url === ref.url)), id);
    assert(!r.refs.some(ref => ref.url.includes('wikipedia')), id);
    for (const field of ['birth', 'death']) assert(CLAIM_REVIEWS[`person:${id}:${field}`]?.sources.length, `${id} ${field}`);
    for (const [field, d] of Object.entries(p.documentacion.fechas)) {
      assert.equal(d.calendario, 'gregoriano');
      assert.equal(Number(d.valor.slice(0, 4)), p[field], `${id} ${field}`);
      assert(PROFILE_NOTES[d.nota], d.nota);
    }
    if (p.padre) assert(byId(p.padre), `${id} father`);
    if (p.madre) assert(byId(p.madre), `${id} mother`);
  }
  assert.equal(byId('CARLOLUDOVICOETR').madre, 'MARIALUISAETR');
  assert.deepEqual(byId('LUDOVICO1ETR').conyuges, ['MARIALUISAETR']);
});

test('6.9.0: every new government is in the tree, dated, cited and bilingual', () => {
  assert.equal(GOVERNMENTS_690.length, 40);
  for (const r of GOVERNMENTS_690) {
    const g = byId(r.person).gobiernos.find(g => g.territorio === r.territorio && g.desde === r.desde && g.hasta === r.hasta && g.titulo === r.titulo);
    assert(g, `${r.person} ${r.territorio}`);
    assert(TERRITORIOS[r.territorio], r.territorio);
    for (const [field, value] of Object.entries(r.dates)) {
      assert.equal(g[field], value);
      assert.equal(Number(value.slice(0, 4)), field === 'desdeFecha' ? g.desde : g.hasta, `${r.person} ${r.territorio}`);
    }
    assert.equal(g.calendarioFechas, 'gregoriano');
    assert.equal(NOTES_690[g.nota], r.noteEn);
    assert.equal(CLAIM_REVIEWS[datedGovernmentClaimId(r)]?.certainty, 'documented', `${r.person} ${r.territorio}`);
    assert(r.sources.every(s => s.locator && s.locatorEn && SOURCES.some(entry => entry.url === s.url)), r.person);
  }
  assert.equal(byId('FRED6DEN').gobiernos.find(g => g.territorio === 'Dinamarca').hastaFecha, '1839-12-03');
  assert.equal(GOVERNMENT_DATES_690.length, 1);
});

test('6.9.0: the new territories have English pages and a region', () => {
  for (const [key, t] of Object.entries(TERRITORIES_690)) {
    assert.equal(PROFILE_LABELS[key], t.en);
    assert(ENGLISH_TERRITORIES.some(e => e.key === key && e.en === t.slug && e.summary), key);
  }
  const regions = JSON.parse(fs.readFileSync(new URL('../src/content/territoryRegions.json', import.meta.url))).regions;
  for (const key of Object.keys(TERRITORIES_690)) assert(Object.values(regions).some(list => list.includes(key)), key);
  assert.deepEqual(TERRITORIOS.Lucca.etapas.at(-1), {desde: 1815, hasta: 1847, clase: 'ducado'});
});

test('6.9.0: successions meet on the same day', () => {
  // Spain: Charles IV, Ferdinand VII, Joseph and the restoration.
  assert.equal(byId('CARLOS4ESP').gobiernos.find(g => g.territorio === 'Castilla').hastaFecha, gov('FERN7ESP', 'Castilla', 1808).desdeFecha);
  assert.equal(gov('FERN7ESP', 'Castilla', 1808).hasta, 1808);
  assert.equal(byId('FERN7ESP').gobiernos.find(g => g.territorio === 'Castilla' && g.condicion === 'titular').hastaFecha, gov('FERN7ESP', 'Castilla', 1814).desdeFecha);
  // The Ottoman succession of 1807–1808.
  assert.equal(byId('SELIM3OSM').gobiernos[0].hastaFecha, gov('MUSTAFA4OSM', 'Imperio otomano', 1807).desdeFecha);
  assert.equal(gov('MUSTAFA4OSM', 'Imperio otomano', 1807).hastaFecha, gov('MAHMUD2OSM', 'Imperio otomano', 1808).desdeFecha);
  // Etruria, Lucca and Würzburg.
  assert.equal(gov('LUDOVICO1ETR', 'Reino de Etruria', 1801).hastaFecha, gov('CARLOLUDOVICOETR', 'Reino de Etruria', 1803).desdeFecha);
  assert.equal(gov('MARIALUISAETR', 'Lucca', 1817).hastaFecha, gov('CARLOLUDOVICOETR', 'Lucca', 1824).desdeFecha);
  assert.equal(gov('FERN3TOSC', 'Electorado de Salzburgo', 1803).hastaFecha, gov('FERN3TOSC', 'Gran Ducado de Würzburg', 1805).desdeFecha);
  assert.equal(gov('FERN3TOSC', 'Gran Ducado de Würzburg', 1805).hastaFecha, gov('FERN3TOSC', 'Gran Ducado de Würzburg', 1806).desdeFecha);
  // Norway in 1814: regency, then kingship; France: the Hundred Days interrupt Louis XVIII.
  assert.equal(gov('CHRISTIAN8DEN', 'Noruega', 1814, 'Regente').hastaFecha, gov('CHRISTIAN8DEN', 'Noruega', 1814, 'Rey').desdeFecha);
  const first = gov('LUIS18FRA', 'Francia', 1814);
  assert.equal(mandatoEnDia(first, civilDay('1815-03-20')), 'si');
  assert.equal(mandatoEnDia(first, civilDay('1815-03-21')), 'no');
});

test('6.9.0: seven new portraits with artwork credits in both languages', () => {
  assert.equal(Object.keys(PORTRAITS_690).length, 7);
  for (const [id, p] of Object.entries(PORTRAITS_690)) {
    assert.equal(IMAGENES_PERSONAS[id], p);
    assert(fs.existsSync(new URL(`../public${p.archivo}`, import.meta.url)), id);
    assert(p.derechos && p.derechosUrl && p.fuenteUrl && p.autor && p.fecha, id);
    assert(PORTRAITS_690_EN[id]?.obra && PORTRAITS_690_EN[id]?.fecha, id);
  }
  assert.equal(PORTRAITS_690.MUSTAFA4OSM, undefined);
});

test('6.9.0: the 1789–1815 audit stays strict with the new rulers', () => {
  const report = napoleonicPrecision();
  assert.equal(report.total, 414); // 8.7.0: Milan, Mantua, Parma (Marie Louise) and Tyrol (Bavaria, Francis I) from the Moving Polygons review; 7.18.0: four rulers of Lippe and Schaumburg-Lippe join the tree; 7.17.0: Dalberg, Berthier and Talleyrand join the tree; 7.9.1: nine rulers of 1789–1815 (Strelitz, Hildburghausen, Meiningen, Zweibrücken, Ansbach-Bayreuth, Parma, Modena, Massa); 7.9.0: eleven German rulers (Anhalt, Saxe-Weimar, Gotha, Coburg, Strelitz, Oldenburg); 7.0.4: Victor Amadeus III's titular Savoy. 7.0.3: Charles William Ferdinand, Karađorđe and Miloš. 7.0.2: Berg, Baden, Brunswick and Murat's end in Berg.
  assert.equal(report.dia, 373); // 8.7.0: sixteen new bounds by day. 7.18.0: three new bounds by day. 7.9.1: eight new bounds by day. 7.9.0: seven new German bounds by day. 7.0.4
  assert.equal(report.mes, 25);
  assert.equal(report.ano, 16); // 7.9.1: Massa 1790, 1796 and 1815 (the Enciclopedia Italiana gives only the years). 7.9.0: Coburg 1800 (conflicting ADB dates) and Oldenburg 1811.
  assert.deepEqual(report.unexplained, []);
  assert.deepEqual(report.stale, []);
});
