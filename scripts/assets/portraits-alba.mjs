// Retratos de los duques de Alba y sus familias (Wikimedia
// Commons; créditos en src/data/imagenesPersonasAlba.js y src/features/english/portraitsAlba.js).
// Uso: descargar cada `download` en su `cache` y ejecutar
// node scripts/assets/portraits-alba.mjs && node scripts/assets/portrait-variants.mjs .cache/portraits-alba/originals
// `crop` son las fracciones [izquierda, derecha, arriba, abajo] que dejan solo al personaje o quitan el marco.
import fs from 'node:fs/promises';
import sharp from 'sharp';
import SOURCES from './sources/portraits-alba.json' with {type: 'json'};
await fs.mkdir('.cache/portraits-alba/originals', {recursive: true});
for (const [id, p] of Object.entries(SOURCES)) {
  const file = `${id}_ALBA.webp`, {width, height} = await sharp(p.cache).metadata();
  const [l, r, t, b] = p.crop || [0, 1, 0, 1];
  await sharp(p.cache).extract({left: Math.round(l * width), top: Math.round(t * height), width: Math.round((r - l) * width), height: Math.round((b - t) * height)})
    .flatten({background: '#ffffff'}).resize({width: 900, withoutEnlargement: true}).webp({quality: 85}).toFile(`public/personas-img/${file}`);
  await fs.copyFile(`public/personas-img/${file}`, `.cache/portraits-alba/originals/${file}`);
}
