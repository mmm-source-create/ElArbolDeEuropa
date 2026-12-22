import {IMAGENES_PERSONAS} from '../../src/data/imagenesPersonas.js';
import {IMAGE_VARIANTS} from '../../src/data/imageVariants.js';

// People of a story who have a portrait: first those in most of its chapters
// (ties: the first to appear).
export function storyFaces(story, limit = 1) {
  const counts = new Map();
  for (const step of story?.pasos || []) for (const id of new Set([step.persona, ...(step.personas || [])].filter(Boolean))) counts.set(id, (counts.get(id) || 0) + 1);
  return [...counts].filter(([id]) => IMAGENES_PERSONAS[id]).sort((a, b) => b[1] - a[1]).slice(0, limit).map(([id]) => id);
}

// What the card of the story index adds to the catalogue: years and portraits.
export function storyCardExtras(story) {
  const years = (story.pasos || []).map(step => step.anio).filter(Number.isFinite);
  return {
    ...(years.length ? {desde: Math.min(...years), hasta: Math.max(...years)} : {}),
    retratos: storyFaces(story, 4).map(id => {
      const image = IMAGENES_PERSONAS[id];
      return {id, src: IMAGE_VARIANTS[image.archivo]?.variants[0]?.src || image.archivo, posicion: image.encuadre || image.posicion || '50% 20%'};
    }),
  };
}
