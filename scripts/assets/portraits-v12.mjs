// V12: retratos del Libro de la Jarretera de William Bruges y de la crónica de los duques de Brabante (Wikimedia
// Commons; créditos en src/data/imagenesPersonasV12.js y src/features/english/portraitsV12.js).
// Uso: descargar cada `download` en su `cache` y ejecutar
// node scripts/assets/portraits-v12.mjs && node scripts/assets/portrait-variants.mjs .cache/portraits-v12/originals
// `crop` son las fracciones [izquierda, derecha, arriba, abajo] que quitan el cartón negro y el margen de la lámina.
import fs from 'node:fs/promises';
import sharp from 'sharp';
import SOURCES from './sources/portraits-v12.json' with {type: 'json'};
await fs.mkdir('.cache/portraits-v12/originals', {recursive: true});
for (const [id, p] of Object.entries(SOURCES)) {
  const file = `${id}_V12.webp`, {width, height} = await sharp(p.cache).metadata();
  const [l, r, t, b] = p.crop || [0, 1, 0, 1];
  await sharp(p.cache).extract({left: Math.round(l * width), top: Math.round(t * height), width: Math.round((r - l) * width), height: Math.round((b - t) * height)})
    .flatten({background: '#ffffff'}).resize({width: 900, withoutEnlargement: true}).webp({quality: 85}).toFile(`public/personas-img/${file}`);
  await fs.copyFile(`public/personas-img/${file}`, `.cache/portraits-v12/originals/${file}`);
}
