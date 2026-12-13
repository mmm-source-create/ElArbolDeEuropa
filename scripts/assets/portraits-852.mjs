// 8.5.2: retrato tradicional de Cervantes atribuido a Juan de Jáuregui (Real Academia de la Historia).
// Uso: descargar el original de `download` en `cache` y ejecutar
// node scripts/assets/portraits-852.mjs && node scripts/assets/portrait-variants.mjs .cache/portraits-852/originals
import fs from 'node:fs/promises';
import sharp from 'sharp';
import SOURCES from './sources/portraits-852.json' with {type:'json'};
await fs.mkdir('.cache/portraits-852/originals',{recursive:true});
for(const [id,p] of Object.entries(SOURCES)){
 const file=`${id}_852.webp`;
 await sharp(p.cache).rotate().resize({width:900,withoutEnlargement:true}).webp({quality:85}).toFile(`public/personas-img/${file}`);
 await fs.copyFile(`public/personas-img/${file}`,`.cache/portraits-852/originals/${file}`);
}
