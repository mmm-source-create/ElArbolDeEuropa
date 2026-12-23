// V12 · Location map of every territory page.
// For each territory it looks for the year of its largest documented extent in
// the common map and traces those cells as one light path over the shared
// silhouette of Europe (public/mapas/europa-silueta.svg, committed). Written to
// src/generated/territorySituation.json, which generate-territorios.mjs reads.
import fs from 'node:fs/promises';
import sharp from 'sharp';
import {PERSONAS} from '../../src/data/personas.js';
import {TERRITORIOS, componentesDe} from '../../src/data/territorios.js';
import {gobiernosDe} from '../../src/domain/genealogy/personAccessors.js';
import {europeMosaicAt} from '../../src/cartography/europePanorama.js';
import {pilotLocationsFor, pilotImperialFrameFor} from '../../src/cartography/locationMapPilot.js';
import {CASOS_SITUACION} from './situacion-casos.mjs';
import {maskPath} from '../lib/contours.mjs';

const YEARS = [1205, 1230, 1260, 1290, 1320, 1350, 1380, 1410, 1440, 1470, 1500, 1530, 1560, 1590, 1620, 1650, 1680, 1710, 1740, 1770, 1788, 1800];
// Years that only the special cases need (situacion-casos.mjs).
const EXTRA_YEARS = [...new Set(Object.values(CASOS_SITUACION).map(caso => caso.anio))].filter(year => !YEARS.includes(year));
const WIDTH = 1260, HEIGHT = 960;
const read = async file => JSON.parse(await fs.readFile(`data/cartography/${file}`, 'utf8'));
const data = {...await read('corridor-locations.json'), burgundy: await read('burgundian-locations.json')};
const svg = await fs.readFile('data/cartography/euv-locations-crop.svg', 'utf8');

// Cell number of every pixel: each cell is painted with its own flat colour.
const cellNumber = new Map();
const painted = svg.replace(/<text[\s\S]*?<\/text>/g, '')
  .replace(/<rect id="svg-background"([^>]*?)fill="[^"]*"/, '<rect id="svg-background"$1fill="#000000"')
  .replace(/style="background-color:#faf7ef"/, '')
  .replace(/ style="fill:#d8d6ce;stroke:#d8d6ce;stroke-width:0\.08"/g, '')
  .replace(/<path id="([^"]+)" fill="#d8d6ce" stroke="#d8d6ce"/g, (_, id) => {
    cellNumber.set(id, cellNumber.size + 1);
    const color = `#${cellNumber.size.toString(16).padStart(6, '0')}`;
    return `<path id="${id}" shape-rendering="crispEdges" fill="${color}" stroke="${color}"`;
  });
const {data: pixels, info} = await sharp(Buffer.from(painted)).resize({width: WIDTH, height: HEIGHT, kernel: 'nearest', fit: 'fill'}).removeAlpha().raw().toBuffer({resolveWithObject: true});
const cells = new Int32Array(WIDTH * HEIGHT);
for (let i = 0; i < cells.length; i++) {
  const at = i * info.channels, n = (pixels[at] << 16) | (pixels[at + 1] << 8) | pixels[at + 2];
  cells[i] = n <= cellNumber.size ? n : 0;
}
// Pixels of each cell, so that a territory only visits its own.
const pixelsOf = Array.from({length: cellNumber.size + 1}, () => []);
for (let i = 0; i < cells.length; i++) if (cells[i]) pixelsOf[cells[i]].push(i);
// Mask of a set of cells, cut to its bounding box.
function cutOut(ids) {
  let x0 = WIDTH, y0 = HEIGHT, x1 = -1, y1 = -1;
  const lists = [...ids].map(id => pixelsOf[cellNumber.get(id)]).filter(list => list?.length);
  for (const list of lists) for (const i of list) {
    const x = i % WIDTH, y = (i - x) / WIDTH;
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  if (x1 < 0) return null;
  const width = x1 - x0 + 1, height = y1 - y0 + 1, mask = new Uint8Array(width * height);
  for (const list of lists) for (const i of list) { const x = i % WIDTH; mask[((i - x) / WIDTH - y0) * width + x - x0] = 1; }
  return {mask, width, height, x0, y0, x1, y1};
}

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
for (const year of [...YEARS, ...EXTRA_YEARS]) {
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

// A frame of at least a quarter of the map, so that a small county still shows
// a coast or a familiar outline around it.
function frame({x0, y0, x1, y1}) {
  const w = Math.min(WIDTH, Math.max(400, (x1 - x0) * 1.5, (y1 - y0) * 1.5 * 4 / 3)), h = w * 3 / 4;
  const clamp = (value, max) => Math.round(Math.max(0, Math.min(max, value)));
  return [clamp((x0 + x1) / 2 - w / 2, WIDTH - w), clamp((y0 + y1) / 2 - h / 2, HEIGHT - h), Math.round(w), Math.round(h)];
}

// The cells of a special case: its own, plus those of the territories it governed.
function special(name, {anio, con = [], sin = []}) {
  const missing = con.filter(part => !TERRITORIOS[part]);
  if (missing.length) throw Error(`Territorios inexistentes en situacion-casos.mjs: ${missing.join(', ')}`);
  const ids = new Set([name, ...con].flatMap(part => [...(own(part, anio) || [])]));
  for (const id of sin) ids.delete(id);
  return ids;
}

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
  out[name] = {anio: year, ...(caso?.nota ? {nota: caso.nota[0], note: caso.nota[1]} : {}), caja: frame(cut), d: maskPath(cut.mask, cut.width, cut.height, {tolerance: 1, minArea: 12, x: cut.x0, y: cut.y0})};
}
await fs.mkdir('src/generated', {recursive: true});
await fs.writeFile('src/generated/territorySituation.json', JSON.stringify(out));
const sizes = Object.values(out).map(item => item.d.length).sort((a, b) => a - b);
console.log(`Mapas de situación: ${sizes.length} de ${Object.keys(TERRITORIOS).length} territorios; trazo mediano ${sizes[sizes.length >> 1]} B, mayor ${sizes.at(-1)} B.`);
