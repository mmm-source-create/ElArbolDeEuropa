// Reviewed originals and crops; no generated or reconstructed likenesses.
import fs from 'node:fs/promises';
import sharp from 'sharp';
import SOURCES from './sources/portraits-830.json' with {type:'json'};
await fs.mkdir('.cache/portraits-830/originals',{recursive:true});
for(const [id,p] of Object.entries(SOURCES)){
 let image=sharp(p.cache).rotate();
 if(p.crop)image=image.extract(p.crop);
 const file=`${id}_830.webp`;
 await image.resize({width:900,withoutEnlargement:true}).webp({quality:85}).toFile(`public/personas-img/${file}`);
 await fs.copyFile(`public/personas-img/${file}`,`.cache/portraits-830/originals/${file}`);
}
