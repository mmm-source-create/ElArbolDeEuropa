// Lote 994: retratos de Francisco II Gonzaga, Isabella d'Este y el Gran Capitán (scripts/assets/sources/portraits-994.json).
// Uso: descargar el original de `download` en `cache` y ejecutar
// node scripts/assets/portraits-994.mjs && node scripts/assets/portrait-variants.mjs .cache/portraits-994/originals
import fs from 'node:fs/promises';
import sharp from 'sharp';
import SOURCES from './sources/portraits-994.json' with {type:'json'};
// The Uffizi photograph includes the frame: trim it.
const CROP = {GRANCAPITAN: {left: 0.035, top: 0.03, right: 0.035, bottom: 0.03}};
await fs.mkdir('.cache/portraits-994/originals',{recursive:true});
for(const [id,p] of Object.entries(SOURCES)){
 const file=`${id}_994.webp`;
 let img=sharp(p.cache).rotate();
 const c=CROP[id];
 if(c){const {width,height}=await img.metadata();img=img.extract({left:Math.round(width*c.left),top:Math.round(height*c.top),
   width:Math.round(width*(1-c.left-c.right)),height:Math.round(height*(1-c.top-c.bottom))});}
 await img.resize({width:900,withoutEnlargement:true}).webp({quality:85}).toFile(`public/personas-img/${file}`);
 await fs.copyFile(`public/personas-img/${file}`,`.cache/portraits-994/originals/${file}`);
}
