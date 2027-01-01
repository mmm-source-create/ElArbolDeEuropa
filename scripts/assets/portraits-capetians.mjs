// Retratos de los primeros Capetos y sus ramas (Wikimedia
// Commons; créditos en src/data/imagenesPersonasCapetos.js y src/features/english/portraitsCapetians.js).
// Uso: descargar cada `download` en su `cache` y ejecutar
// node scripts/assets/portraits-capetians.mjs && node scripts/assets/portrait-variants.mjs .cache/portraits-capetians/originals
// Con identificadores detrás, hace solo esos. `file` cambia el nombre cuando se sustituye un retrato ya publicado.
// `crop` son las fracciones [izquierda, derecha, arriba, abajo] que dejan solo al personaje o quitan el marco.
import fs from 'node:fs/promises';
import sharp from 'sharp';
import SOURCES from './sources/portraits-capetians.json' with {type: 'json'};
await fs.mkdir('.cache/portraits-capetians/originals', {recursive: true});
const only = process.argv.slice(2);
for (const [id, p] of Object.entries(SOURCES)) {
  if (only.length && !only.includes(id)) continue;
  const file = p.file || `${id}_CAPET.webp`, {width, height} = await sharp(p.cache).metadata();
  const [l, r, t, b] = p.crop || [0, 1, 0, 1];
  await sharp(p.cache).extract({left: Math.round(l * width), top: Math.round(t * height), width: Math.round((r - l) * width), height: Math.round((b - t) * height)})
    .flatten({background: '#ffffff'}).resize({width: 900, withoutEnlargement: true}).webp({quality: 85}).toFile(`public/personas-img/${file}`);
  await fs.copyFile(`public/personas-img/${file}`, `.cache/portraits-capetians/originals/${file}`);
}
