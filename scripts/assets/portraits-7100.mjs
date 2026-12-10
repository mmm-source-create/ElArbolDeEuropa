// Build the reviewed Commons originals listed in sources/portraits-7100.json.
// Originals are cached at .cache/portraits-7100/<ID>.raw; never enlarge them.
import fs from 'node:fs/promises';
import sharp from 'sharp';
import SOURCES from './sources/portraits-7100.json' with {type:'json'};
const originals='.cache/portraits-7100/originals';
await fs.mkdir(originals,{recursive:true});
for(const id of Object.keys(SOURCES)){
 const file=`${id}_7100.webp`;
 await sharp(`.cache/portraits-7100/${id}.raw`).rotate().resize({width:900,withoutEnlargement:true}).webp({quality:84}).toFile(`public/personas-img/${file}`);
 await fs.copyFile(`public/personas-img/${file}`,`${originals}/${file}`);
}
