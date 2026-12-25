// V14 · Larger originals for the pictures that looked soft on the site. The manifest gives, for each file, its
// Commons address, its checksum and, when the published picture was a detail, the same detail in the new file.
//   node scripts/assets/images-hd.mjs <folder of originals> [events|portraits]
// Events: the 600 and 1280 px files are made again and a 2560 px one is added for wide screens.
// Portraits: writes the full files to .cache/portraits-hd; then run portrait-variants.mjs on that folder.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';
import SOURCES from './sources/images-hd.json' with {type: 'json'};

const [folder, only] = process.argv.slice(2);
if (!folder) { console.error('Indica la carpeta de originales.'); process.exit(1); }
const BATCHES = {
  831: ['artworks831.js', 'EVENT_ARTWORKS_831'], 841: ['artworks841.js', 'EVENT_ARTWORKS_841'],
  v11: ['artworksV11.js', 'EVENT_ARTWORKS_V11'], v13: ['artworksV13.js', 'EVENT_ARTWORKS_V13'],
};
async function original({file, sha256, crop}) {
  const buffer = await fs.readFile(path.join(folder, file));
  if (crypto.createHash('sha256').update(buffer).digest('hex') !== sha256) throw new Error(`${file}: source changed`);
  const upright = await sharp(buffer, {limitInputPixels: false}).rotate().toColourspace('srgb').toBuffer({resolveWithObject: true});
  const image = () => {
    const base = sharp(upright.data, {limitInputPixels: false});
    return crop ? base.extract({left: crop[0], top: crop[1], width: crop[2], height: crop[3]}) : base;
  };
  return {image, width: crop ? crop[2] : upright.info.width};
}
sharp.concurrency(2);

if (only !== 'portraits') for (const [batch, [module, name]] of Object.entries(BATCHES)) {
  const file = `src/content/eventos/${module}`, text = await fs.readFile(file, 'utf8');
  const artworks = structuredClone((await import(path.resolve(file)))[name]);
  for (const [id, source] of Object.entries(SOURCES.events)) {
    if (!artworks[id]) continue;
    const {image, width} = await original(source), base = `/eventos-img/${id}-${batch}`, variants = [];
    const make = async (suffix, box, quality) => {
      const info = await image().resize({...box, fit: 'inside', withoutEnlargement: true}).webp({quality}).toFile(`public${base}${suffix}.webp`);
      variants.push(`${base}${suffix}.webp ${info.width}w`);
      return info;
    };
    if (width > 600) await make('-600', {width: 600}, 82);
    // Tall pictures of the first two batches are limited by width alone, as they were.
    const main = await make('', batch.startsWith('v') ? {width: 1280, height: 1400} : {width: 1280}, 84);
    if (width >= 1500) await make('-2560', {width: 2560, height: 3200}, 80);
    Object.assign(artworks[id], {src: `${base}.webp`, width: main.width, height: main.height, srcSet: variants.join(', ')});
  }
  await fs.writeFile(file, `${text.slice(0, text.indexOf('\n'))}\nexport const ${name} = ${JSON.stringify(artworks, null, 2)};\n`);
  console.log(`${batch}: ${Object.keys(artworks).filter(id => SOURCES.events[id]).length}`);
}
if (only !== 'events') {
  await fs.mkdir('.cache/portraits-hd', {recursive: true});
  for (const [name, source] of Object.entries(SOURCES.portraits)) {
    const {image} = await original(source);
    await image().resize({width: 1200, height: 1600, fit: 'inside', withoutEnlargement: true}).webp({quality: 90}).toFile(`.cache/portraits-hd/${name}.webp`);
  }
  console.log(`portraits: ${Object.keys(SOURCES.portraits).length}`);
}
