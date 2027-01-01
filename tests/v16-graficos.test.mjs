// 16.8.0: what the browser downloads of the pictures is what it shows.
import './jsx-loader.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const {ARMS_SIZES} = await import('../src/data/armsSizes.js');
const {armsImage} = await import('../src/components/armsImage.js');
const {IMAGENES_PERSONAS} = await import('../src/data/imagenesPersonas.js');
const {IMAGE_VARIANTS} = await import('../src/data/imageVariants.js');
const {slimPortraits, shortVariants, fullVariants} = await import('../vite.config.js');
const published = file => new URL(`../public${file}`, import.meta.url);

test('each small copy of a coat of arms exists, and belongs to a published drawing', () => {
  const copies = new Set();
  for (const [file, widths] of Object.entries(ARMS_SIZES)) {
    assert.ok(fs.existsSync(published(file)), file);
    for (const width of widths) {
      const copy = armsImage(file, width / 2);
      assert.ok(copy.endsWith(`-${width}.webp`) && fs.existsSync(published(copy)), copy);
      copies.add(copy);
    }
  }
  assert.equal(copies.size, Object.values(ARMS_SIZES).flat().length, 'two drawings share a name');
  for (const name of fs.readdirSync(published('/escudos-mini')))
    assert.ok(copies.has(`/escudos-mini/${name}`), `${name}: volver a lanzar scripts/assets/arms-small.mjs`);
});

test('a small shield uses its copy, and a light one its drawing', () => {
  assert.equal(armsImage('/escudos/savoy-carignano.png', 40), '/escudos-mini/savoy-carignano-288.webp');
  assert.equal(armsImage('/escudos/savoy-carignano.png', 270), '/escudos-mini/savoy-carignano-640.webp');
  assert.equal(armsImage('/escudos/savoy-carignano.png', 700), '/escudos/savoy-carignano.png');
  assert.equal(armsImage('/escudos/adorno.svg', 40), '/escudos/adorno.svg');
});

test('no coat of arms shown small weighs more than 120 kB', async () => {
  const {gzipSync} = await import('node:zlib');
  for (const folder of ['escudos', 'armas-historicas']) for (const name of fs.readdirSync(published(`/${folder}`))) {
    if (!/\.(svg|png|webp)$/.test(name)) continue;
    const file = armsImage(`/${folder}/${name}`, 132), drawing = fs.readFileSync(published(file));
    const weight = file.endsWith('.svg') ? gzipSync(drawing).length : drawing.length;
    assert.ok(weight < 120_000, `${file}: ${weight >> 10} kB. Lanzar scripts/assets/arms-small.mjs`);
  }
});

test('the Atlas starts with the pictures and leaves their credits to the record of each person', () => {
  const slim = slimPortraits(IMAGENES_PERSONAS);
  assert.equal(Object.keys(slim).length, Object.keys(IMAGENES_PERSONAS).length);
  const {archivo, encuadre, alt} = IMAGENES_PERSONAS.CARLOS5;
  assert.deepEqual(JSON.parse(JSON.stringify(slim.CARLOS5)), {archivo, encuadre, alt});
  const panel = fs.readFileSync(new URL('../src/features/atlas/view/AtlasBiographyPanel.jsx', import.meta.url), 'utf8');
  assert.match(panel, /record\?\.retrato/);
  assert.match(panel, /setCreditOpen/);
});

test('the browser rebuilds every portrait size from the short list, without writing the addresses again', () => {
  const short = shortVariants(IMAGE_VARIANTS, IMAGENES_PERSONAS);
  assert.deepEqual(fullVariants(short, IMAGENES_PERSONAS), IMAGE_VARIANTS);
  assert(!JSON.stringify(short[0]).includes("personas-img"));
});
