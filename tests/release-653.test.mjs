import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {PORTRAITS_653} from '../src/data/imagenesPersonas653.js';
import {PORTRAITS_653_EN} from '../src/features/english/portraits653.js';
import {HISTORIA_DINASTIAS} from '../src/content/dinastias/index.js';
import {escudoDe} from '../src/content/dinastias/escudos.js';
import {CLAIM_REVIEWS} from '../src/evidence/reviewRecords.js';
import {SOURCES} from '../src/content/sources.js';
import {ESCUDOS} from '../src/content/dinastias/escudos.js';

const byId = id => PERSONAS.find(p => p.id === id);

test('6.5.3: the saved-items menu has a single outside-click handler, so its own buttons work', () => {
  const explorer = fs.readFileSync('src/features/atlas/Explorer.jsx', 'utf8');
  // The old favourites handler checked a ref no element carried and closed the menu on every press.
  assert.doesNotMatch(explorer, /favoritosMenuRef/);
  const menu = fs.readFileSync('src/features/atlas/view/SavedViewsMenu.jsx', 'utf8');
  assert.match(menu, /rootRef\.current\?\.contains\(event\.target\)/);
});

test('6.5.3: the home page shows fifteen houses', () => {
  const home = JSON.parse(fs.readFileSync('public/catalogos/home.json', 'utf8'));
  assert.equal(home.dinastiasCarrusel.length, 15);
});

test('6.5.3: twenty-two portraits for relevant people without one, credited in both languages', () => {
  const ids = Object.keys(PORTRAITS_653);
  assert.equal(ids.length, 22);
  for (const id of ids) {
    const p = PORTRAITS_653[id], en = PORTRAITS_653_EN[id];
    assert(byId(id), id);
    assert.equal(IMAGENES_PERSONAS[id].archivo, p.archivo, id);
    assert(fs.existsSync(`public${p.archivo}`), id);
    assert.match(p.fuenteUrl, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/, id);
    assert(p.derechos && p.derechosUrl && p.fecha && p.autor && p.obra, id);
    assert(en && en.obra && en.fecha && en.autor && en.tipo, id);
  }
  // A misidentified painting and a seal of another king were rejected.
  assert(!ids.includes('MARGMARIAFARNESIO') && !ids.includes('LUIS8FRA'));
});

test('6.5.3: the MacCarthy house has its history, arms and four sourced members', () => {
  const house = HISTORIA_DINASTIAS.MacCarthy;
  assert(house.resumen && house.origen && house.trayectoria && house.legado);
  assert(!house.fuentes.some(url => url.includes('wikipedia')));
  assert.equal(escudoDe('MacCarthy').imagen.archivo, '/escudos/maccarthy.svg');
  assert(fs.existsSync('public/escudos/maccarthy.svg'));
  for (const id of ['CORMACOGMUSKERRY', 'DONOUGH1CLANCARTY', 'JUSTINMOUNTCASHEL', 'DONOUGH4CLANCARTY']) {
    assert.equal(byId(id).dinastia, 'MacCarthy', id);
    assert(CLAIM_REVIEWS[`person:${id}:death`]?.sources.length, id);
    assert(house.protagonistas.includes(id), id);
  }
  assert.equal(byId('JUSTINMOUNTCASHEL').padre, 'DONOUGH1CLANCARTY');
  assert.equal(byId('DONOUGH1CLANCARTY').documentacion.fechas.muer.calendario, 'juliano');
});

test('6.5.3: Domnall Mór cites the annal of his death, not the entry of a later Domhnall', () => {
  const death = byId('DOMNALLMORMAC').documentacion.fechas.muer;
  assert.equal(death.valor, '1206-12-01');
  assert.equal(death.calendario, 'juliano');
  const sources = SOURCES.filter(s => s.personas?.includes('DOMNALLMORMAC')).map(s => s.url);
  assert(sources.some(url => url.includes('celt.ucc.ie')));
  assert(!sources.some(url => url.includes('a5007')));
});

test('6.5.3: the drawn MacCarthy shield carries the stag of its blazon', () => {
  assert.deepEqual(ESCUDOS.MacCarthy.capas, [['campo', 'plata'], ['figura', 'ciervo', 'gules']]);
  const arms = fs.readFileSync('src/components/DynastyArms.jsx', 'utf8');
  assert.match(arms, /\n  ciervo: \{box: \[100, 100\], d: 'M/);
});
