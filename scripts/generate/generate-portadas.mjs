// 14.7.0 · Resolves the cover of every story (src/content/historias/portadas.js): one image with its credit in both
// languages. Writes src/generated/storyCovers.json, which the story pages of both languages read when they are
// generated, and adds each cover to the Spanish catalogue.
import fs from 'node:fs/promises';
import {PORTADAS} from '../../src/content/historias/portadas.js';
import {CUADROS} from '../../src/content/historias/cuadros.js';
import {storyTone} from '../../src/features/stories/storyThemes.js';
import {HISTORIAS} from '../../src/data/historias.js';
import {EVENT_ARTWORKS_831} from '../../src/content/eventos/artworks831.js';
import {EVENT_ARTWORKS_841} from '../../src/content/eventos/artworks841.js';
import {EVENT_ARTWORKS_V11} from '../../src/content/eventos/artworksV11.js';
import {EVENT_ARTWORKS_V13} from '../../src/content/eventos/artworksV13.js';
import {EVENT_ARTWORKS_V14} from '../../src/content/eventos/artworksV14.js';
import {IMAGENES_PERSONAS} from '../../src/data/imagenesPersonas.js';
import {responsiveImage} from '../../src/utils/responsiveImage.js';
import {localizedPortrait} from '../../src/features/english/imageCredits.js';
import {ENGLISH_PROFILE_PORTRAITS} from '../../src/features/english/profilePortraits.js';

const WORKS = {...EVENT_ARTWORKS_831, ...EVENT_ARTWORKS_841, ...EVENT_ARTWORKS_V11, ...EVENT_ARTWORKS_V13, ...EVENT_ARTWORKS_V14};

function work({obra: id, foco}) {
  const found = WORKS[id];
  if (!found) throw Error(`Portada: no existe la obra ${id}`);
  const {src, srcSet, width, height, source, date, licenseUrl} = found;
  const copy = locale => ({title: found[locale].title, artist: found[locale].artist || found.artist, date, license: found[locale].license || found.license});
  return {src, srcSet, width, height, foco, source, licenseUrl, es: copy('es'), en: copy('en')};
}

function portrait({persona: id, foco}) {
  const image = IMAGENES_PERSONAS[id];
  if (!image?.archivo) throw Error(`Portada: ${id} no tiene retrato`);
  const {src, srcSet, width, height} = responsiveImage(image.archivo), english = localizedPortrait(id, image, ENGLISH_PROFILE_PORTRAITS);
  const copy = credit => ({title: credit.obra, artist: credit.autor, date: credit.fecha, license: credit.derechos});
  return {src, srcSet, width, height, foco: foco || image.encuadre || image.posicion || '50% 20%', source: image.fuenteUrl, licenseUrl: image.derechosUrl, es: copy(image), en: copy(english)};
}

// A painting taller than wide is laid out like a portrait.
const painting = (id, {foco}) => {
  const found = CUADROS[id];
  if (!found) throw Error(`Portada: no existe el cuadro ${id}`);
  return {tipo: found.height > found.width ? 'retrato' : 'obra', obra: {...found, foco}};
};
const RESOLVE = {
  obra: (id, cover) => ({tipo: 'obra', obra: work(cover)}),
  retrato: (id, cover) => ({tipo: 'retrato', obra: portrait(cover)}),
  cuadro: painting,
};

const covers = {};
for (const story of HISTORIAS.filter(h => h.disponible && h.pasos?.length)) {
  const cover = PORTADAS[story.id];
  if (!cover) throw Error(`La historia ${story.id} no tiene portada (src/content/historias/portadas.js)`);
  covers[story.id] = {tono: storyTone(story.id), ...RESOLVE[cover.tipo](story.id, cover)};
}
await fs.writeFile('src/generated/storyCovers.json', JSON.stringify(covers));
const file = 'public/catalogos/historias.json', catalogue = JSON.parse(await fs.readFile(file, 'utf8'));
await fs.writeFile(file, JSON.stringify({...catalogue, items: catalogue.items.map(item => covers[item.id] ? {...item, portada: covers[item.id]} : item)}));
const works = Object.values(covers).filter(cover => cover.tipo === 'obra').length;
console.log(`Portadas de historias: ${Object.keys(covers).length} (${works} obras y ${Object.keys(covers).length - works} retratos).`);
