// 7.9.2 · Portraits of John of Berry and of the Bourbons from Louis II to the constable, from Wikimedia Commons.
// The originals (Wikidata P18, 960 px thumbnails) were downloaded on a machine that reaches Wikimedia and
// left in .cache/portraits-792/<ID>.raw; credits are in scripts/assets/sources/portraits-792.json.
// Usage: node scripts/assets/portraits-792.mjs   (then: portrait-variants.mjs .cache/portraits-792/originals)
import fs from 'node:fs';
import sharp from 'sharp';
const cache='.cache/portraits-792',originals=cache+'/originals';fs.mkdirSync(originals,{recursive:true});
const credits=JSON.parse(fs.readFileSync('scripts/assets/sources/portraits-792.json','utf8'));
for(const id of Object.keys(credits)){
 const file=id+'_792.webp';
 await sharp(`${cache}/${id}.raw`).rotate().resize({width:900,withoutEnlargement:true}).webp({quality:84}).toFile('public/personas-img/'+file);
 fs.copyFileSync('public/personas-img/'+file,`${originals}/${id}_792.webp`);
 console.log(file);
}
