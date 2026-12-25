// V13 · The cells of the common map as pixels, shared by the generators that trace light maps over the
// silhouette of Europe (public/mapas/europa-silueta.svg, same width and height).
import fs from 'node:fs/promises';
import sharp from 'sharp';

export const WIDTH = 1260, HEIGHT = 960;
const svg = await fs.readFile('data/cartography/euv-locations-crop.svg', 'utf8');

// Cell number of every pixel: each cell is painted with its own flat colour.
const cellNumber = new Map();
const painted = svg.replace(/<text[\s\S]*?<\/text>/g, '')
  .replace(/<rect id="svg-background"([^>]*?)fill="[^"]*"/, '<rect id="svg-background"$1fill="#000000"')
  .replace(/style="background-color:#faf7ef"/, '')
  .replace(/ style="fill:#d8d6ce;stroke:#d8d6ce;stroke-width:0\.08"/g, '')
  .replace(/<path id="([^"]+)" fill="#d8d6ce" stroke="#d8d6ce"/g, (_, id) => {
    cellNumber.set(id, cellNumber.size + 1);
    const color = `#${cellNumber.size.toString(16).padStart(6, '0')}`;
    return `<path id="${id}" shape-rendering="crispEdges" fill="${color}" stroke="${color}"`;
  });
const {data: pixels, info} = await sharp(Buffer.from(painted)).resize({width: WIDTH, height: HEIGHT, kernel: 'nearest', fit: 'fill'}).removeAlpha().raw().toBuffer({resolveWithObject: true});
export const cells = new Int32Array(WIDTH * HEIGHT);
for (let i = 0; i < cells.length; i++) {
  const at = i * info.channels, n = (pixels[at] << 16) | (pixels[at + 1] << 8) | pixels[at + 2];
  cells[i] = n <= cellNumber.size ? n : 0;
}
// Pixels of each cell, so that a territory only visits its own.
const pixelsOf = Array.from({length: cellNumber.size + 1}, () => []);
for (let i = 0; i < cells.length; i++) if (cells[i]) pixelsOf[cells[i]].push(i);
// Area of a set of cells on the map, in pixels.
export const areaOf = ids => [...ids].reduce((sum, id) => sum + (pixelsOf[cellNumber.get(id)]?.length || 0), 0);
// Mask of a set of cells, cut to its bounding box.
export function cutOut(ids) {
  let x0 = WIDTH, y0 = HEIGHT, x1 = -1, y1 = -1;
  const lists = [...ids].map(id => pixelsOf[cellNumber.get(id)]).filter(list => list?.length);
  for (const list of lists) for (const i of list) {
    const x = i % WIDTH, y = (i - x) / WIDTH;
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  if (x1 < 0) return null;
  const width = x1 - x0 + 1, height = y1 - y0 + 1, mask = new Uint8Array(width * height);
  for (const list of lists) for (const i of list) { const x = i % WIDTH; mask[((i - x) / WIDTH - y0) * width + x - x0] = 1; }
  return {mask, width, height, x0, y0, x1, y1};
}

// A frame of at least a quarter of the map, so that a small county still shows
// a coast or a familiar outline around it.
export function frame({x0, y0, x1, y1}) {
  const w = Math.min(WIDTH, Math.max(400, (x1 - x0) * 1.5, (y1 - y0) * 1.5 * 4 / 3)), h = w * 3 / 4;
  const clamp = (value, max) => Math.round(Math.max(0, Math.min(max, value)));
  return [clamp((x0 + x1) / 2 - w / 2, WIDTH - w), clamp((y0 + y1) / 2 - h / 2, HEIGHT - h), Math.round(w), Math.round(h)];
}
