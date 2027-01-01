import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const read = file => fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

// Las notas explican las armas al lector; de dónde salió el archivo o qué se hizo con él va en los créditos de la imagen.
test('las notas de los escudos no hablan de archivos propuestos ni aportados', () => {
  const es = read('src/content/dinastias/escudos.js') + read('src/content/dinastias/escudos602.js');
  const notes = [...es.matchAll(/["']?nota["']?:\s*(['"])(.*?)\1\s*[,}]/g)].map(match => match[2]);
  assert.ok(notes.length > 100);
  assert.deepEqual(notes.filter(note => /propuest[oa]|(archivo|dibujo|estandarte|WappenWiki) aportado(?! por Manuel)|se retira|reutiliza el mismo dibujo/i.test(note)), []);
  const en = read('src/features/english/armsTranslations612.js');
  assert.deepEqual(en.split('\n').filter(line => /\b(drawing|file|banner) (provided|proposed)|proposed image|is reused/i.test(line)), []);
});

test('los escudos en imagen están centrados en su archivo', async () => {
  const folder = new URL('../public/escudos/', import.meta.url), off = [];
  for (const name of fs.readdirSync(folder).filter(file => /\.(png|webp)$/.test(file))) {
    const {data, info: {width, height}} = await sharp(path.join(folder.pathname, name)).ensureAlpha().resize({width: 200}).raw().toBuffer({resolveWithObject: true});
    let left = width, right = -1;
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) if (data[(y * width + x) * 4 + 3] > 20) { left = Math.min(left, x); right = Math.max(right, x); }
    if (Math.abs(left - (width - 1 - right)) > width * .03) off.push(name);
  }
  assert.deepEqual(off, []);
});
