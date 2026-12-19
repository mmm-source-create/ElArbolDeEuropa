import fs from 'node:fs/promises';import sharp from 'sharp';
import SOURCES from './sources/portraits-pre-v10.json' with {type:'json'};
await fs.mkdir('.cache/portraits-pre-v10/originals',{recursive:true});
for(const [id,p] of Object.entries(SOURCES)){
 const file=`${id}_pre_v10.webp`;
 await sharp(p.cache).rotate().resize({width:900,withoutEnlargement:true}).webp({quality:85}).toFile(`public/personas-img/${file}`);
 await fs.copyFile(`public/personas-img/${file}`,`.cache/portraits-pre-v10/originals/${file}`);
}
