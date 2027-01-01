// Retratos de los Ypsilantis y los príncipes fanariotas (Wikimedia
// Commons; créditos en src/data/imagenesPersonasYpsilantis.js y src/features/english/portraitsYpsilantis.js).
// Uso: descargar cada `download` en su `cache` y ejecutar
// node scripts/assets/portraits-ypsilantis.mjs && node scripts/assets/portrait-variants.mjs .cache/portraits-ypsilantis/originals
// `crop` son las fracciones [izquierda, derecha, arriba, abajo] que dejan solo al personaje o quitan el marco.
import fs from 'node:fs/promises';
import sharp from 'sharp';
import SOURCES from './sources/portraits-ypsilantis.json' with {type: 'json'};
await fs.mkdir('.cache/portraits-ypsilantis/originals', {recursive: true});
for (const [id, p] of Object.entries(SOURCES)) {
  const file = `${id}_YPSI.webp`, {width, height} = await sharp(p.cache).metadata();
  const [l, r, t, b] = p.crop || [0, 1, 0, 1];
  await sharp(p.cache).extract({left: Math.round(l * width), top: Math.round(t * height), width: Math.round((r - l) * width), height: Math.round((b - t) * height)})
    .flatten({background: '#ffffff'}).resize({width: 900, withoutEnlargement: true}).webp({quality: 85}).toFile(`public/personas-img/${file}`);
  await fs.copyFile(`public/personas-img/${file}`, `.cache/portraits-ypsilantis/originals/${file}`);
}
