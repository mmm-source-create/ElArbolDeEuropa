import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {IMPERIAL_FRAME_BLOCKS, IMPERIAL_FRAME_RANGE, imperialFrameCellChanges, imperialFrameIds,
  imperialFrameReference} from '../src/cartography/imperialFrame.js';
import {pilotImperialFrameFor, pilotLocationContext, reviewedLayerLocations} from '../src/cartography/locationMapPilot.js';

const read = name => fs.readFileSync(new URL(`../data/cartography/${name}`, import.meta.url), 'utf8');
const data = JSON.parse(read('corridor-locations.json'));
const oldSvgIds = new Set([...read('MapChart_Map.svg').matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
const cellIds = new Set([...read('euv-locations-crop.svg').matchAll(/<path\b[^>]*\bid="([^"]+)"/g)].map(match => match[1]));
const frame = year => new Set(pilotImperialFrameFor(data, year));
const has = (year, ...ids) => ids.forEach(id => assert(frame(year).has(id), `${id} debe figurar en ${year}`));
const lacks = (year, ...ids) => ids.forEach(id => assert(!frame(year).has(id), `${id} no debe figurar en ${year}`));

test('el marco cubre todos los años del mapa con regiones y celdas existentes', () => {
  assert.deepEqual(IMPERIAL_FRAME_RANGE, {from: data.from, through: data.through});
  for (let year = IMPERIAL_FRAME_RANGE.from; year <= IMPERIAL_FRAME_RANGE.through; year++) {
    assert(pilotImperialFrameFor(data, year).length > 600, `marco vacío o mínimo en ${year}`);
    assert.deepEqual(imperialFrameIds(year).filter(id => !oldSvgIds.has(id)), [], `${year}`);
    const {add, remove} = imperialFrameCellChanges(year);
    assert.deepEqual([...add, ...remove].filter(id => !cellIds.has(id)), [], `${year}`);
    assert(imperialFrameReference(year)?.url.startsWith('https://'), `${year}`);
  }
  for (const year of [IMPERIAL_FRAME_RANGE.from - 1, IMPERIAL_FRAME_RANGE.through + 1]) {
    assert.deepEqual(imperialFrameIds(year), []);
    assert.equal(imperialFrameReference(year), null);
  }
  // 6.10.0: 1801–1805 derive from the frame of 1800 (cartography/napoleonic); it ends in 1805.
  assert.deepEqual(pilotImperialFrameFor(data, IMPERIAL_FRAME_RANGE.from - 1), []);
  assert(pilotImperialFrameFor(data, 1805).length > 600);
  assert.deepEqual(pilotImperialFrameFor(data, 1806), []);
});

test('el siglo XII incorpora las tierras al este del Elba con la investidura de Pomerania', () => {
  has(1150, 'Prague', 'Vienna', 'Aachen', 'Milano', 'Stendal', 'Kiel', 'Grenoble', 'Aix_En_Provence');
  lacks(1150, 'Berlin', 'Stettin', 'Lubeck', 'Schwerin', 'Plon', 'Wroclaw', 'Buda', 'Venice', 'Rome');
  has(1150, 'Florence', 'Genoa', 'Lucca', 'Trento', 'Treviso', 'Bologna');
  has(1181, 'Berlin', 'Stettin', 'Lubeck', 'Schwerin', 'Plon');
  lacks(1181, 'Rugen', 'Gorzow', 'Lebus');
});

test('la cesión danesa de 1214 se deshace con Lübeck en 1226 y Bornhöved en 1227', () => {
  has(1213, 'Kiel', 'Hamburg', 'Lubeck', 'Schwerin');
  lacks(1220, 'Kiel', 'Hamburg', 'Lubeck', 'Schwerin', 'Stettin', 'Ratzeburg');
  has(1220, 'Bremen', 'Stade', 'Luneburg');
  has(1226, 'Lubeck');
  lacks(1226, 'Kiel');
  has(1227, 'Kiel', 'Hamburg', 'Schwerin', 'Stettin');
});

test('Silesia entra en 1335 y Świdnica-Jawor en 1392; la Nueva Marca hacia 1250', () => {
  lacks(1334, 'Wroclaw', 'Opole');
  has(1335, 'Wroclaw', 'Opole', 'Legnica');
  lacks(1391, 'Swidnica', 'Jawor');
  has(1392, 'Swidnica', 'Jawor');
  lacks(1249, 'Gorzow', 'Lebus');
  has(1250, 'Gorzow', 'Lebus');
  lacks(1259, 'Santok');
  has(1260, 'Santok');
  lacks(1324, 'Rugen', 'Stralsund');
  has(1325, 'Rugen', 'Stralsund');
});

test('el reino de Arlés y la Italia imperial medieval salen en sus fechas propias', () => {
  has(1311, 'Lyon');
  lacks(1312, 'Lyon');
  has(1347, 'Avignon');
  lacks(1348, 'Avignon');
  has(1348, 'Grenoble', 'Vienne', 'Valence', 'Faucigny');
  lacks(1349, 'Grenoble', 'Vienne', 'Valence', 'Faucigny');
  has(1355, 'Faucigny');
  has(1404, 'Verona', 'Padova');
  lacks(1404, 'Vicenza');
  lacks(1405, 'Verona', 'Padova');
  has(1419, 'Udine');
  lacks(1420, 'Udine', 'Tolmin');
  has(1420, 'Pordenone');
  has(1427, 'Brescia');
  lacks(1428, 'Brescia', 'Bergamo');
  has(1447, 'Vienna', 'Aix_En_Provence', 'Milano');
  lacks(1447, 'Verona', 'Buda');
  lacks(1481, 'Aix_En_Provence', 'Marseille', 'Orange');
  has(1500, 'Parma', 'Piacenza');
  lacks(1500, 'Cremona', 'Lodi');
  lacks(1512, 'Parma', 'Piacenza');
  has(1512, 'Cremona', 'Milano');
});

// 7.6.1: Pomerania Ulterior (Kolberg, Köslin, Schlawe, Stolp) and the Pomeranian and Neumark cells
// without an old region enter the frame; the accepted corridor snapshot had left them out.
const POMERANIA_761 = ['Bialogard','Bobolice','Choszczno','Drawsko','Gryfia_Gora','Gryfow','Kolobrzeg','Koszalin','Miastko','Nowoszczecin','Pyrzyce','Resko','Slawno','Slupsk','Swidwin','Szadzko'];
// 8.3.3: Italia imperial y Estados completos (Pomerania, Lorena, Saboya, Tirol, Trento…).
const STATES_840 = new Set(['Albenga','Aquileia','Arezzo','Bage','Barcelonnette','Belley','Bobbio','Bormio',
  'Bourg_En_Bresse','Carmagnola','Chiavenna','Chieri','Chiusi','Cles','Cortona','Cottian_Alps2','Cottian_Alps3',
  'Cuneo','Finalborgo','Florence','Genoa','Gex','Grosseto','La_Mothe_En_Bassigny','Lavagna','Livorno','Lucca',
  'Luneville','Mangona','Maritime_Alps1','Massa','Massamar','Miastko','Modigliana','Montalcino','Nancy','Nice',
  'North_Apennines','Pescia','Piacenza','Piombino','Pisa','Pistoia','Pitigliano','Poggibonsi','Pontedera','Prato',
  'Puget_Theniers','Rhaetian_Alps2','Rhaetian_Alps3','Rhaetian_Alps8','Riva','Rovereto','Saluzzo','Sanlorenzo',
  'Sansepolcro','Sarzana','Savona','Siena','Slawno','Slupsk','Thoire','Trento','Tresivio','Ventimiglia','Volterra']);

test('1512–1647 reproduce la capa aceptada del corredor salvo el ducado de Siewierz y Pomerania Ulterior', () => {
  const layer = data.territories.find(item => item.name === 'Marco jurídico del Sacro Imperio');
  for (const year of [1512, 1550, 1600, 1647]) {
    const accepted = new Set(reviewedLayerLocations(data, layer, year));
    const current = frame(year);
    const extra = [...current].filter(id => !accepted.has(id));
    POMERANIA_761.forEach(id => assert(current.has(id), `${id} · ${year}`));
    assert.deepEqual(extra.filter(id => !POMERANIA_761.includes(id) && !STATES_840.has(id)), [], `${year}`);
    assert.deepEqual([...accepted].filter(id => !current.has(id)), ['Siewierz'], `${year}`);
  }
});

test('después de 1650 el marco no pierde las celdas que tienen una revisión política regional', () => {
  for (const year of [1651, 1700, 1750, 1792]) {
    has(year, 'Vienna', 'Prague', 'Cologne', 'Frankfurt', 'Hamburg', 'Munich', 'Brussels', 'Milano', 'Turin', 'Wroclaw', 'Innsbruck');
    lacks(year, 'Amsterdam', 'Arnhem', 'Hertogenbosch', 'Bern', 'Schaffhausen', 'Strasbourg', 'Venice', 'Konigsberg');
  }
  has(1658, 'Thionville');
  lacks(1659, 'Thionville', 'Montmedy');
  lacks(1678, 'Valenciennes', 'Maubeuge', 'Besancon');
  has(1678, 'Mons', 'Luxembourg');
  has(1679, 'Landau_Rhineland');
  lacks(1680, 'Landau_Rhineland');
  has(1765, 'Bitche');
  lacks(1766, 'Bitche', 'Sarreguemines');
  has(1792, 'Saarwerden');
  lacks(1793, 'Saarwerden');
  lacks(1648, 'Breda', 'Bergen_Zoom');
  has(1648, 'Antwerp', 'Maastricht', 'Venlo');
  lacks(1713, 'Venlo');
  has(1713, 'Roermond', 'Geldern');
  has(1678, 'Freiburg');
  lacks(1679, 'Freiburg');
  has(1697, 'Freiburg');
});

test('las anexiones revolucionarias salen del marco; la margen izquierda del Rin espera a Lunéville', () => {
  has(1792, 'Chambery', 'Brussels');
  lacks(1793, 'Chambery', 'Annecy');
  has(1793, 'Turin', 'Aosta', 'Brussels');
  lacks(1795, 'Brussels', 'Liege', 'Luxembourg', 'Namur');
  has(1795, 'Cologne', 'Aachen', 'Trier', 'Mainz', 'Milano');
  lacks(1797, 'Milano', 'Mantova', 'Modena', 'Pavia');
  has(1797, 'Turin', 'Novara', 'Alessandria');
  has(1800, 'Vienna', 'Prague', 'Cologne', 'Trier', 'Wroclaw', 'Hamburg');
  lacks(1800, 'Brussels', 'Milano', 'Chambery', 'Amsterdam', 'Bern', 'Venice');
});

test('el inspector describe el marco con la fuente del periodo, sin convertirlo en un gobierno', () => {
  const [cologne1250] = pilotLocationContext(data, 'Cologne', 1250).filter(item => item.layerName === 'Marco jurídico del Sacro Imperio');
  assert.equal(cologne1250.source, imperialFrameReference(1250).url);
  assert(cologne1250.note.includes('no un Estado unificado'));
  assert(pilotLocationContext(data, 'Cologne', 1700).some(item => item.layerName === 'Marco jurídico del Sacro Imperio'));
  assert(!pilotLocationContext(data, 'Arnhem', 1649).some(item => item.layerName === 'Marco jurídico del Sacro Imperio'));
  assert(!pilotLocationContext(data, 'Paris', 1700).some(item => item.layerName === 'Marco jurídico del Sacro Imperio'));
  assert.equal(imperialFrameReference(1512).url, 'https://germanhistorydocs.org/en/from-the-reformations-to-the-thirty-years-war-1500-1648/ghdi:map-2809');
});

test('los bloques exportados conservan el orden con que se generó la capa del corredor', () => {
  const layer = data.territories.find(item => item.name === 'Marco jurídico del Sacro Imperio');
  const b = IMPERIAL_FRAME_BLOCKS;
  const v1512 = [...b.germanCore, ...b.bohemianCrown, ...b.burgundianCircle, ...b.imperialItaly, ...b.silesia,
    ...b.northernNetherlands, ...b.swissConfederation, ...b.alsaceAndMetz, ...b.countyOfBurgundy];
  assert.deepEqual(layer.versions.find(version => version.from === 1512).oldIds, v1512);
});

test('8.3.3: la Italia imperial entra completa; Venecia y los Estados Pontificios, nunca', () => {
  for (const year of [1150, 1450, 1650, 1790]) {
    has(year, 'Florence', 'Siena', 'Pisa', 'Lucca', 'Trento', 'Cles', 'Milano', 'Modena', 'Mantova');
    lacks(year, 'Venice', 'Rome', 'Perugia', 'Spoleto');
  }
  has(1790, 'Genoa', 'Savona', 'Parma', 'Piacenza', 'Nice', 'Turin');
  lacks(1650, 'Parma', 'Piacenza');
  has(1277, 'Bologna', 'Ravenna'); lacks(1278, 'Bologna', 'Ravenna');
  has(1338, 'Treviso'); lacks(1339, 'Treviso');
  lacks(1450, 'Rovereto', 'Riva'); has(1509, 'Rovereto', 'Riva');
  lacks(1512, 'Brescia', 'Verona', 'Udine', 'Belluno', 'Pordenone');
  lacks(1797, 'Genoa', 'Massa', 'Milano'); has(1797, 'Florence', 'Lucca', 'Parma', 'Turin');
});

test('8.3.3: los Estados del Imperio entran enteros, salvo enclaves fechados', () => {
  has(1500, 'Slupsk', 'Slawno', 'Koszalin', 'Stettin'); lacks(1500, 'Lebork', 'Bytow');
  has(1700, 'Nancy', 'Luneville', 'Epinal'); lacks(1766, 'Nancy', 'Luneville');
  has(1550, 'Bourg_En_Bresse', 'Gex', 'Nice'); lacks(1793, 'Nice', 'Chambery');
  has(1600, 'Bormio', 'Chiavenna'); lacks(1648, 'Bormio', 'Chiavenna');
  lacks(1700, 'Ensisheim'); has(1792, 'Montbeliard'); lacks(1793, 'Montbeliard');
});
