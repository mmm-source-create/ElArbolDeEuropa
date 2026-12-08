import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {PORTRAITS_741} from '../src/data/imagenesPersonas741.js';
import {PORTRAITS_741_EN} from '../src/features/english/portraits741.js';
import {IMAGE_VARIANTS} from '../src/data/imageVariants.js';

const ids = ['MONTESQUIEU', 'JUANLUISVIVES', 'HUGOGROCIO'];
const credits = JSON.parse(fs.readFileSync(new URL('../scripts/assets/sources/portraits-741.json', import.meta.url), 'utf8'));

test('7.4.1: Montesquieu, Vives and Grotius have a public-domain portrait with Spanish and English credits', () => {
  assert.deepEqual(Object.keys(PORTRAITS_741).sort(), [...ids].sort());
  for (const id of ids) {
    const p = IMAGENES_PERSONAS[id];
    assert.equal(p, PORTRAITS_741[id], id);
    assert(fs.existsSync(new URL(`../public${p.archivo}`, import.meta.url)), id);
    assert.equal(p.derechos, 'Dominio público', id);
    assert.equal(credits[id].licence, 'Public domain', id);
    assert.equal(p.fuenteUrl, credits[id].descriptionUrl, id);
    assert(p.autor && p.fecha && p.alt && p.encuadre, id);
    const en = PORTRAITS_741_EN[id];
    assert(en.tipo && en.obra && en.autor && en.fecha && en.alt, id);
    assert(IMAGE_VARIANTS[p.archivo.replace('/personas-img/', '').replace('.webp', '')]?.variants?.length >= 3 || Object.values(IMAGE_VARIANTS).some(v => v.variants?.some(x => x.src.includes(`${id}_741-`))), id);
  }
});
