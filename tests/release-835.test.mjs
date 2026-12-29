// 8.3.5: indexing consistency. Empty territory pages are noindex and out of
// the sitemaps; Atlas links open on the entity's own address.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {isThinTerritory} from '../src/features/public/thinPages.js';

const read = path => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const empty = {nombre: 'Electorado de Colonia', gobiernos: [], personas: [], dinastias: [], eventos: [], historias: [], relacionados: [], componentes: [], uniones: [], sucesiones: {relevos: [], crisis: []}, nota: 'Jurisdicción territorial…', editorial: false, fuentes: [], resumen: ''};

test('8.3.5: una ficha territorial sin nada propio es «delgada»', () => {
  assert.equal(isThinTerritory(empty), true);
  assert.equal(isThinTerritory({...empty, type: 'territory', description: '', evolucion: [], pertenencias: [], etapas: []}), true);
  // Any content of its own keeps it indexed.
  assert.equal(isThinTerritory({...empty, resumen: 'Autonomía efectiva tras Worringen.'}), false);
  assert.equal(isThinTerritory({...empty, personas: [{id: 'BEETHOVEN'}]}), false);
  assert.equal(isThinTerritory({...empty, gobiernos: [{}]}), false);
  assert.equal(isThinTerritory({...empty, evolucion: [{}]}), false);
  assert.equal(isThinTerritory({...empty, sucesiones: {relevos: [{}], crisis: []}}), false);
  assert.equal(isThinTerritory(null), false);
});

test('8.3.5: noindex en la página y fuera de los sitemaps, pero se sigue generando', () => {
  assert.match(read('src/features/public/ssg-entry.jsx'), /isThinTerritory\(page\.data\)\)meta\.meta\.push\(\['name','robots','noindex,follow'\]\)/);
  const seo = read('scripts/generate/generate-seo.mjs');
  assert.match(seo, /const indexable = urls\.filter\(url => !thin\.has\(url\)\)/);
  assert.match(seo, /const remaining = new Set\(indexable\)/);
  assert.match(seo, /fs\.writeFile\(path\.join\(PUBLIC, 'sitemap-full\.xml'\), urlset\(urls\)\)/);
});

test('8.3.5: los enlaces al Atlas usan la dirección de la ficha, no la portada con parámetros', () => {
  assert.match(read('src/features/public/PersonPage.jsx'), /const atlasPath = en \? `\$\{profilePath\}\?atlas=1&familia=/);
  const entity = read('src/features/english/EnglishDynasty.jsx');
  assert.match(entity, /href=\{d\.path\?`\$\{d\.path\}\?atlas=1`/);
  assert.match(read('src/features/atlas/SuccessionContext.jsx'), /`\/es\/persona\/\$\{encodeURIComponent\(c\.persona\.slug\)\}\?atlas=1`/);
  assert.match(read('src/features/english/EnglishSuccession.jsx'), /`\$\{c\.persona\.path\}\?atlas=1`/);
});
