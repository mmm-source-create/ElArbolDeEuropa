// 14.7.0 · Resolves the cover of every story (src/content/historias/portadas.js): the work with its credit, the
// territory in its year and the portraits. Writes src/generated/storyCovers.json, which the story pages of both
// languages read when they are generated, and adds each cover to the Spanish catalogue.
import fs from 'node:fs/promises';
import {PORTADAS} from '../../src/content/historias/portadas.js';
import {HISTORIAS} from '../../src/data/historias.js';
import {EVENT_ARTWORKS_831} from '../../src/content/eventos/artworks831.js';
import {EVENT_ARTWORKS_841} from '../../src/content/eventos/artworks841.js';
import {EVENT_ARTWORKS_V11} from '../../src/content/eventos/artworksV11.js';
import {EVENT_ARTWORKS_V13} from '../../src/content/eventos/artworksV13.js';
import {EVENT_ARTWORKS_V14} from '../../src/content/eventos/artworksV14.js';
import {personThumbnail} from '../../src/features/public/personThumbnail.js';
import {pathRings, territoryThumb} from '../lib/territory-thumb.mjs';
import {ringArea} from '../lib/contours.mjs';

const WORKS = {...EVENT_ARTWORKS_831, ...EVENT_ARTWORKS_841, ...EVENT_ARTWORKS_V11, ...EVENT_ARTWORKS_V13, ...EVENT_ARTWORKS_V14};
const evolution = JSON.parse(await fs.readFile('src/generated/territoryEvolution.json', 'utf8'));

const portrait = id => {
  const image = personThumbnail(id);
  if (!image) throw Error(`Portada: ${id} no tiene retrato`);
  return {id, src: image.src, srcSet: image.srcSet, posicion: image.position};
};

// The frame closes on the main lands of the territory; its small distant possessions may stay outside.
async function map(name, year) {
  const entry = evolution[name];
  if (!entry) throw Error(`Portada: ${name} no tiene mapas de evolución`);
  const {mapas} = JSON.parse(await fs.readFile(`public${entry.archivo}`, 'utf8'));
  const {d} = mapas.findLast(m => m.anio <= year) || {};
  if (!d) throw Error(`Portada: ${name} no tiene extensión en ${year}`);
  const rings = pathRings(d).map(ring => [ring, ringArea(ring)]), largest = Math.max(...rings.map(([, area]) => area));
  const points = rings.filter(([, area]) => area > largest * .06).flatMap(([ring]) => ring);
  const [xs, ys] = [0, 1].map(axis => points.map(point => point[axis]));
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const size = Math.max(right - left, bottom - top) * 1.36;
  const caja = [(left + right - size) / 2, (top + bottom - size) / 2, size, size].map(Math.round);
  return territoryThumb({caja, d});
}

const covers = {};
for (const story of HISTORIAS.filter(h => h.disponible && h.pasos?.length)) {
  const cover = PORTADAS[story.id];
  if (!cover) throw Error(`La historia ${story.id} no tiene portada (src/content/historias/portadas.js)`);
  const {tipo, tono} = cover;
  if (tipo === 'obra') {
    const work = WORKS[cover.obra];
    if (!work) throw Error(`Portada: no existe la obra ${cover.obra}`);
    const {src, srcSet, width, height, source, date, licenseUrl} = work;
    covers[story.id] = {tipo, tono, obra: {src, srcSet, width, height, foco: cover.foco, source, date, licenseUrl, es: {title: work.es.title, artist: work.es.artist || work.artist, license: work.es.license || work.license}, en: {title: work.en.title, artist: work.en.artist || work.artist, license: work.en.license || work.license}}};
  } else covers[story.id] = {tipo, tono, ...(tipo === 'mapa' ? {mapa: await map(cover.territorio, cover.anio), anio: cover.anio} : {}), retratos: cover.personas.map(portrait)};
}
await fs.writeFile('src/generated/storyCovers.json', JSON.stringify(covers));
const file = 'public/catalogos/historias.json', catalogue = JSON.parse(await fs.readFile(file, 'utf8'));
await fs.writeFile(file, JSON.stringify({...catalogue, items: catalogue.items.map(item => covers[item.id] ? {...item, portada: covers[item.id]} : item)}));
console.log(`Portadas de historias: ${Object.keys(covers).length} (${Object.values(covers).filter(c => c.tipo === 'obra').length} obras, ${Object.values(covers).filter(c => c.tipo === 'mapa').length} mapas).`);
