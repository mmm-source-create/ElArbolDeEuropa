// V12 · Location map of every territory page.
// For each territory it looks for the year of its largest documented extent in
// the common map and traces those cells as one light path over the shared
// silhouette of Europe (public/mapas/europa-silueta.svg, committed). Written to
// src/generated/territorySituation.json, which generate-territorios.mjs reads.
// 14.6.0 · And, for the territories whose extent changes, its outline every ten years:
// public/mapas/evolucion/<slug>.json, one file per territory that its page loads after opening.
import fs from 'node:fs/promises';
import {PERSONAS} from '../../src/data/personas.js';
import {TERRITORIOS, componentesDe} from '../../src/data/territorios.js';
import {gobiernosDe} from '../../src/domain/genealogy/personAccessors.js';
import {europeMosaicAt} from '../../src/cartography/europePanorama.js';
import {pilotLocationsFor, pilotImperialFrameFor} from '../../src/cartography/locationMapPilot.js';
import {CASOS_SITUACION} from './situacion-casos.mjs';
import {maskPath} from '../lib/contours.mjs';
import {slugPublico} from '../../src/domain/people/personLabels.js';
import {gobiernoEfectivo} from '../../src/data/territorios.js';
import {WIDTH, HEIGHT, areaOf, cells, cutOut, frame} from '../lib/cell-raster.mjs';

const YEARS = [1205, 1230, 1260, 1290, 1320, 1350, 1380, 1410, 1440, 1470, 1500, 1530, 1560, 1590, 1620, 1650, 1680, 1710, 1740, 1770, 1788, 1800];
// Years that only the special cases need (situacion-casos.mjs).
const EXTRA_YEARS = [...new Set(Object.values(CASOS_SITUACION).map(caso => caso.anio))].filter(year => !YEARS.includes(year));
const EVOLUTION_YEARS = [1205, ...Array.from({length: 60}, (_, i) => 1210 + i * 10)];
const read = async file => JSON.parse(await fs.readFile(`data/cartography/${file}`, 'utf8'));
const data = {...await read('corridor-locations.json'), burgundy: await read('burgundian-locations.json')};

if (process.argv.includes('--silueta')) {
  const land = Uint8Array.from(cells, n => n > 0 ? 1 : 0);
  const d = maskPath(land, WIDTH, HEIGHT, {tolerance: .8, minArea: 10});
  await fs.mkdir('public/mapas', {recursive: true});
  await fs.writeFile('public/mapas/europa-silueta.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}"><path id="tierra" fill-rule="evenodd" d="${d}"/></svg>\n`);
  console.log(`Silueta de Europa: ${(d.length / 1024).toFixed(0)} KB`);
}

const governed = new Map();
for (const person of PERSONAS) for (const g of gobiernosDe(person)) {
  const [from, to] = governed.get(g.territorio) || [Infinity, -Infinity];
  governed.set(g.territorio, [Math.min(from, g.desde), Math.max(to, g.hasta)]);
}

// Two readings of the map: the identity of each cell and the jurisdictions that
// the Atlas assigns to the territory. The wider one describes it better.
const identity = new Map(), jurisdiction = new Map();
const put = (index, name, year, ids) => {
  if (!index.has(name)) index.set(name, new Map());
  index.get(name).set(year, new Set([...(index.get(name).get(year) || []), ...ids]));
};
for (const year of new Set([...YEARS, ...EXTRA_YEARS, ...EVOLUTION_YEARS])) {
  const byName = new Map();
  for (const [id, layers] of europeMosaicAt(data, year, PERSONAS).byLocation) for (const layer of layers) if (TERRITORIOS[layer.entityId]) {
    if (!byName.has(layer.entityId)) byName.set(layer.entityId, []);
    byName.get(layer.entityId).push(id);
  }
  for (const [name, ids] of byName) put(identity, name, year, ids);
  for (const name of Object.keys(TERRITORIOS)) {
    const ids = name === 'Sacro Imperio' ? pilotImperialFrameFor(data, year) : pilotLocationsFor(data, name, year);
    if (ids.length) put(jurisdiction, name, year, ids);
  }
}
const own = (name, year) => {
  const a = identity.get(name)?.get(year), b = jurisdiction.get(name)?.get(year);
  return (b?.size || 0) > (a?.size || 0) ? b : a;
};

// The cells of a special case: its own, plus those of the territories it governed.
function special(name, {anio, con = [], sin = []}) {
  const missing = con.filter(part => !TERRITORIOS[part]);
  if (missing.length) throw Error(`Territorios inexistentes en situacion-casos.mjs: ${missing.join(', ')}`);
  const ids = new Set([name, ...con].flatMap(part => [...(own(part, anio) || [])]));
  for (const id of sin) ids.delete(id);
  return ids;
}

// Who ruled each territory in a year, to follow a State through its dominions.
const rulersAt = (() => {
  const terms = new Map();
  for (const person of PERSONAS) for (const g of gobiernosDe(person)) if (gobiernoEfectivo(g)) {
    if (!terms.has(g.territorio)) terms.set(g.territorio, []);
    terms.get(g.territorio).push([person.id, g.desde, g.hasta]);
  }
  return (name, year) => new Set((terms.get(name) || []).filter(([, from, to]) => year >= from && year <= to).map(([id]) => id));
})();
// The extent of a territory in one year. The special cases add the lands of the same ruler:
// Austria without Tyrol or Prussia without Brandenburg would show less than the State held.
function extentAt(name, parts, year) {
  const ids = new Set(parts.flatMap(part => [...(own(part, year) || [])])), caso = CASOS_SITUACION[name];
  if (!caso || !ids.size) return ids;
  const rulers = rulersAt(name, year);
  for (const part of caso.con || []) {
    const others = rulersAt(part, year);
    if (caso.siempre || [...others].some(id => rulers.has(id))) for (const id of own(part, year) || []) ids.add(id);
  }
  for (const id of caso.sin || []) ids.delete(id);
  return ids;
}
// Outlines that differ in more than a couple of cells; a year without cells closes the previous one.
function extents(name, parts, from, to) {
  const list = [];
  for (const year of EVOLUTION_YEARS.filter(year => year >= from && year <= to)) {
    const ids = extentAt(name, parts, year), last = list.at(-1)?.ids || new Set();
    const changed = areaOf([...ids].filter(id => !last.has(id))) + areaOf([...last].filter(id => !ids.has(id)));
    if (!list.length ? ids.size : !ids.size !== !last.size || changed > Math.max(12, .015 * areaOf(new Set([...ids, ...last])))) list.push({anio: year, ids});
  }
  return list.filter(item => item.ids.size).length > 1 ? list : [];
}
const trace = cut => maskPath(cut.mask, cut.width, cut.height, {tolerance: 1, minArea: 12, x: cut.x0, y: cut.y0});

const evolucion = {}, carpeta = 'public/mapas/evolucion';
await fs.rm(carpeta, {recursive: true, force: true});
await fs.mkdir(carpeta, {recursive: true});
const out = {};
for (const [name, entity] of Object.entries(TERRITORIOS)) {
  const parts = entity.naturaleza === 'entidad' || name === 'Sacro Imperio' ? [name] : [name, ...componentesDe(name)];
  const years = YEARS.map(year => [year, new Set(parts.flatMap(part => [...(own(part, year) || [])]))]).filter(([, ids]) => ids.size);
  if (!years.length) continue;
  const spans = parts.map(part => governed.get(part)).filter(Boolean);
  const from = Math.max(entity.desde ?? -Infinity, Math.min(...spans.map(s => s[0]))), to = Math.min(entity.hasta ?? Infinity, Math.max(...spans.map(s => s[1])));
  const dated = years.filter(([year]) => year >= from && year <= to);
  const caso = CASOS_SITUACION[name];
  const [year, ids] = caso ? [caso.anio, special(name, caso)] : (dated.length ? dated : years).reduce((best, next) => next[1].size > best[1].size ? next : best);
  const cut = cutOut(ids);
  if (!cut) continue;
  out[name] = {anio: year, ...(caso?.nota ? {nota: caso.nota[0], note: caso.nota[1]} : {}), caja: frame(cut), d: trace(cut)};

  const steps = extents(name, parts, from, to);
  if (!steps.length) continue;
  const mapas = steps.map(step => { const area = step.ids.size && cutOut(step.ids); return {anio: step.anio, d: area ? trace(area) : ''}; });
  evolucion[name] = {archivo: `/mapas/evolucion/${slugPublico(name)}.json`, caja: frame(cutOut(new Set([...ids, ...steps.flatMap(step => [...step.ids])]))), cortes: mapas.map(item => item.anio)};
  await fs.writeFile(`public${evolucion[name].archivo}`, JSON.stringify({mapas}));
}
await fs.mkdir('src/generated', {recursive: true});
await fs.writeFile('src/generated/territorySituation.json', JSON.stringify(out));
await fs.writeFile('src/generated/territoryEvolution.json', JSON.stringify(evolucion));
const sizes = Object.values(out).map(item => item.d.length).sort((a, b) => a - b);
console.log(`Mapas de situación: ${sizes.length} de ${Object.keys(TERRITORIOS).length} territorios; trazo mediano ${sizes[sizes.length >> 1]} B, mayor ${sizes.at(-1)} B.`);
console.log(`Evolución en el mapa: ${Object.keys(evolucion).length} territorios, ${Object.values(evolucion).reduce((n, item) => n + item.cortes.length, 0)} trazados.`);
