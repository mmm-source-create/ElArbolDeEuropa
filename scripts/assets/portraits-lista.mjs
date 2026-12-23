// Retratos de la lista de Wikidata pendiente de la V13 (Wikimedia
// Commons; créditos en src/data/imagenesPersonasLista.js y src/features/english/portraitsLista.js).
// Uso: descargar cada `download` en su `cache` y ejecutar
// node scripts/assets/portraits-lista.mjs && node scripts/assets/portrait-variants.mjs .cache/portraits-lista/originals
// `crop` son las fracciones [izquierda, derecha, arriba, abajo] que dejan solo al personaje o quitan el marco.
import fs from 'node:fs/promises';
import sharp from 'sharp';
import SOURCES from './sources/portraits-lista.json' with {type: 'json'};
await fs.mkdir('.cache/portraits-lista/originals', {recursive: true});
const queue = Object.entries(SOURCES);
async function worker() {
  for (let next; (next = queue.shift());) {
    const [id, p] = next, file = `${id}_LISTA.webp`, {width, height} = await sharp(p.cache).metadata();
    const [l, r, t, b] = p.crop || [0, 1, 0, 1], left = Math.round(l * width), top = Math.round(t * height);
    await sharp(p.cache).extract({left, top, width: Math.round(r * width) - left, height: Math.round(b * height) - top})
      .flatten({background: '#ffffff'}).resize({width: 900, withoutEnlargement: true}).webp({quality: 85}).toFile(`public/personas-img/${file}`);
    await fs.copyFile(`public/personas-img/${file}`, `.cache/portraits-lista/originals/${file}`);
  }
}
await Promise.all(Array.from({length: 4}, worker));
