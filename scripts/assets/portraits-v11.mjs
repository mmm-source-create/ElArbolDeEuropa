// V11.1: retratos de las personas importantes casi completas (Wikimedia Commons; créditos en
// src/data/imagenesPersonasV11.js y src/features/english/portraitsV11.js).
// Uso: descargar cada `download` en su `cache` (miniatura de 1280 px si el original es mayor) y ejecutar
// node scripts/assets/portraits-v11.mjs && node scripts/assets/portrait-variants.mjs .cache/portraits-v11/originals
import fs from 'node:fs/promises';
import sharp from 'sharp';
import SOURCES from './sources/portraits-v11.json' with {type: 'json'};
await fs.mkdir('.cache/portraits-v11/originals', {recursive: true});
for (const [id, p] of Object.entries(SOURCES)) {
  const file = `${id}_V11.webp`;
  await sharp(p.cache).rotate().flatten({background: '#ffffff'}).resize({width: 900, withoutEnlargement: true}).webp({quality: 85}).toFile(`public/personas-img/${file}`);
  await fs.copyFile(`public/personas-img/${file}`, `.cache/portraits-v11/originals/${file.replace('.webp', '')}.webp`);
}
