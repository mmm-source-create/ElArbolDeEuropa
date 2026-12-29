// 16.8.0 · Small copies of the coats of arms that weigh much for the size at which a page shows them. The original drawing
// stays in its folder, unchanged.
//   node scripts/assets/arms-small.mjs          → draws the missing copies and writes src/data/armsSizes.js
//   node scripts/assets/arms-small.mjs --all    → draws them all again
import fs from 'node:fs';
import path from 'node:path';
import {gzipSync} from 'node:zlib';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '../..'), all = process.argv.includes('--all');
const FOLDERS = ['escudos', 'armas-historicas'];
// Width of the copy → what the drawing must weigh on the way to the browser for a copy to be worth it.
const COPIES = {288: 12_000, 640: 90_000};
const sizes = {}, copies = path.join(root, 'public/escudos-mini');
fs.mkdirSync(copies, {recursive: true});
for (const folder of FOLDERS) {
  const directory = path.join(root, 'public', folder);
  for (const name of fs.readdirSync(directory).sort()) {
    const file = path.join(directory, name), vector = name.endsWith('.svg');
    if (!/\.(svg|png|webp)$/.test(name)) continue;
    const drawing = fs.readFileSync(file), weight = vector ? gzipSync(drawing).length : drawing.length;
    const widths = [];
    for (const [width, least] of Object.entries(COPIES)) {
      if (weight < least) continue;
      const copy = path.join(copies, `${name.replace(/\.[^.]+$/, '')}-${width}.webp`);
      if (all || !fs.existsSync(copy)) {
        const {width: natural} = await sharp(drawing, {unlimited: true}).metadata();
        const density = vector ? Math.min(2400, Math.max(72, 108 * width / natural)) : undefined;
        await sharp(drawing, {unlimited: true, density}).resize({width: Number(width), withoutEnlargement: !vector})
          .webp({quality: 86, alphaQuality: 90}).toFile(copy);
      }
      if (fs.statSync(copy).size < weight * .7) widths.push(Number(width)); else fs.rmSync(copy);
    }
    if (widths.length) sizes[`/${folder}/${name}`] = widths;
  }
}
fs.writeFileSync(path.join(root, 'src/data/armsSizes.js'), `// Written by scripts/assets/arms-small.mjs: the coats of arms with small copies, and their widths.
export const ARMS_SIZES = ${JSON.stringify(sizes, null, 1)};
`);
console.log(`${Object.keys(sizes).length} escudos con copia pequeña`);
