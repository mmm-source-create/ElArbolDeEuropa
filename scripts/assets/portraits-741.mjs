// 7.4.1 · Portraits of Montesquieu, Vives and Grotius (new in 7.3.1), from Wikimedia Commons.
// The originals (Wikidata P18, 960 px thumbnails) are downloaded on a machine that reaches Wikimedia and
// left in .cache/portraits-741/<ID>.raw; credits are in scripts/assets/sources/portraits-741.json.
// Usage: node scripts/assets/portraits-741.mjs   (then: portrait-variants.mjs .cache/portraits-741/originals)
import fs from 'node:fs';
import sharp from 'sharp';
const cache='.cache/portraits-741',originals=cache+'/originals';fs.mkdirSync(originals,{recursive:true});
for(const id of ['MONTESQUIEU','JUANLUISVIVES','HUGOGROCIO']){
 const file=id+'_741.webp';
 await sharp(`${cache}/${id}.raw`).rotate().resize({width:900,withoutEnlargement:true}).webp({quality:84}).toFile('public/personas-img/'+file);
 fs.copyFileSync('public/personas-img/'+file,`${originals}/${id}_741.webp`);
 console.log(file);
}
