// Iconos de la pestaña: el cuadrado con la corona del logotipo (brand_lockup.py), en cada tamaño.
// Volver a ejecutar solo si cambia el dibujo, y subir entonces la «v» de sus enlaces en index.html:
//   node scripts/assets/favicons.mjs
import fs from 'node:fs';
import sharp from 'sharp';

const mark = fs.readFileSync('public/brand/lockup-es-claro.svg', 'utf8').match(/<g id="mark">.*?<\/g>/s)[0];
const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1536" height="1536" viewBox="0 0 100 100">${mark}</svg>`);
const icon = size => sharp(svg).resize(size, size).png({compressionLevel: 9}).toBuffer();

const images = {};
for (const [size, name] of [[32, 'favicon'], [48, 'favicon-48'], [96, 'favicon-96'], [192, 'favicon-192']]) {
  images[size] = await icon(size);
  fs.writeFileSync(`public/brand/${name}.png`, images[size]);
}

// favicon.ico: cabecera, una entrada de 16 bytes por imagen y los PNG. Primero la de 48 px, que es la que lee Google.
const sizes = [48, 32];
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((size, index) => {
  const entry = 6 + 16 * index;
  header.writeUInt8(size, entry);
  header.writeUInt8(size, entry + 1);
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(images[size].length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += images[size].length;
});
fs.writeFileSync('public/favicon.ico', Buffer.concat([header, ...sizes.map(size => images[size])]));
