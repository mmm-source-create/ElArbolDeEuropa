// V12: the borders of 1814–1815 against the treaties, the Caucasus and Kokand, Langensalza, and Nicholas I in Poland.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {europeMosaicAt} from '../src/cartography/europePanorama.js';
import {napoleonicCellAt} from '../src/cartography/napoleonic/napoleonicMap.js';
import {mapLocationsForGovernment} from '../src/cartography/locationMapPilot.js';
import {idsDeGobiernoEnAño} from '../src/cartography/kingdomMaps.js';
import {civilDay} from '../src/domain/time/dayModel.js';

const data = JSON.parse(fs.readFileSync('data/cartography/corridor-locations.json', 'utf8'));
const polityAt = (id, day) => napoleonicCellAt(data, id, Number(day.slice(0, 4)), civilDay(day)).polityId;
const label = (id, year) => europeMosaicAt(data, year, PERSONAS).byLocation.get(id)[0].politicalLabel;
const check = (day, expected) => { for (const [id, polity] of Object.entries(expected)) assert.equal(polityAt(id, day), polity, `${id} · ${day}`); };

test('the second Treaty of Paris moves the border of France on 20 November 1815', () => {
  check('1814-12-31', {Landau_Rhineland: 'reino-francia', Chimay: 'reino-francia', Walcourt: 'reino-francia', Orchimont: 'reino-francia',
    Saarbrucken: 'reino-francia', Bouillon: 'gobierno-belgica', Dinant: 'gobierno-belgica'});
  check('1815-11-19', {Landau_Rhineland: 'reino-francia', Wallerfangen: 'reino-francia', Chimay: 'reino-francia'});
  check('1815-11-20', {Landau_Rhineland: 'administracion-austrobavara', Wallerfangen: 'prusia', Saarbrucken: 'prusia',
    Chimay: 'reino-paises-bajos', Walcourt: 'reino-paises-bajos', Orchimont: 'reino-paises-bajos'});
});

test('the left bank of the Rhine follows the Final Act of Vienna', () => {
  check('1814-12-31', {Coblenz: 'administracion-aliada', Trier: 'administracion-austrobavara', Kreuznach: 'administracion-austrobavara'});
  check('1815-12-31', {Trier: 'prusia', Kreuznach: 'prusia', Meisenheim: 'prusia', Merzig: 'administracion-austrobavara',
    Saarburg: 'administracion-austrobavara', Birkenfeld: 'administracion-austrobavara'});
});

test('Hanover, Fulda and Lauenburg at the end of 1815', () => {
  check('1815-09-22', {Duderstadt: 'prusia'});
  check('1815-12-31', {Duderstadt: 'reino-hannover', Lauenburg: 'reino-hannover', Bruckenau: 'austria', Fulda: 'prusia'});
});

test('Poti and Akhalkalaki are Ottoman except during the war of 1806–1812', () => {
  assert.equal(label('Poti_Caucasus', 1577), 'Reino de Imericia');
  assert.equal(label('Poti_Caucasus', 1700), 'Imperio otomano');
  check('1811-12-31', {Poti_Caucasus: 'rusia', Akhalkalaki: 'rusia', Sukhumi: 'abjasia-rusa'});
  check('1812-05-28', {Poti_Caucasus: 'otomano', Akhalkalaki: 'otomano', Kutaisi: 'rusia', Sukhumi: 'abjasia-rusa'});
});

test('Kokand holds Tashkent from 1809 and Turkestan from 1815', () => {
  assert.equal(label('Chach', 1808), 'Kanato kazajo');
  assert.equal(label('Chach', 1809), 'Kanato de Kokand');
  assert.equal(label('Turkestan', 1814), 'Kanato kazajo');
  assert.equal(label('Turkestan', 1815), 'Kanato de Kokand');
});

test('states take their name of the time', () => {
  assert.deepEqual(['Mann', 'Frankfurt', 'Lubeck', 'Wiesbaden'].map(id => label(id, 1815)),
    ['Reino Unido de Gran Bretaña e Irlanda', 'Ciudad libre de Fráncfort', 'Ciudad libre de Lübeck', 'Ducado de Nassau']);
});

test('Langensalza follows the Albertine Wettins from 1485', () => {
  assert.deepEqual([1484, 1485, 1600, 1700, 1780].map(year => label('Langensalza', year)),
    ['Turingia', 'Sajonia', 'Sajonia', 'Sajonia-Weissenfels', 'Sajonia']);
  const cells = (id, territory, year) => {
    const government = PERSONAS.find(p => p.id === id).gobiernos.find(g => g.territorio === territory && g.desde <= year && year <= g.hasta);
    return mapLocationsForGovernment(data, government, year, id, idsDeGobiernoEnAño(government, year, id));
  };
  assert.ok(cells('GEORGESAX', 'Sajonia', 1510).includes('Langensalza'));
  assert.ok(cells('FREDAUGUST3SAX', 'Sajonia', 1780).includes('Langensalza'));
  assert.ok(!cells('FRED3SAX', 'Sajonia', 1510).includes('Langensalza'));
  assert.ok(!cells('KARLAUGUSTSW', 'Sajonia-Weimar', 1780).includes('Langensalza'));
});

test('Nicholas I is King of Poland until the Sejm deposed him', () => {
  const {gobiernos, reinos} = PERSONAS.find(p => p.id === 'NICHOLAS1RUS');
  const poland = gobiernos.find(g => g.territorio === 'Polonia');
  assert.deepEqual([poland.titulo, poland.desdeFecha, poland.hastaFecha], ['Rey', '1825-12-26', '1831-01-25']);
  assert.ok(reinos.includes('Polonia') && reinos.includes('Gran Ducado de Finlandia'));
});
