import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {IMAGE_VARIANTS} from '../src/data/imageVariants.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {PORTRAITS_CAPETIANS} from '../src/data/imagenesPersonasCapetos.js';
import {ENGLISH_PROFILE_PORTRAITS} from '../src/features/english/profilePortraits.js';
import {PORTRAITS_CAPETIANS_EN} from '../src/features/english/portraitsCapetians.js';
import SOURCES from '../scripts/assets/sources/portraits-capetians.json' with {type: 'json'};
import {Q, PEOPLE, LINKS} from '../scripts/research/v17-03/spec.mjs';
import {missingPassages} from '../scripts/research/casas/lib.mjs';

// V17 · lote v17-03: the Capetians from Hugh Capet and their first branches.
const LOTE = LOTES.find(lote => lote.nombre === 'v17-03-capetos-origen');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const fathers = id => { const line = []; for (let p = byId.get(id); p; p = byId.get(p.padre)) line.push(p.id); return line; };

test('lote v17-03: France, Burgundy, Portugal, Vermandois and Courtenay all go back to Hugh Capet', () => {
  assert.deepEqual(fathers('LUIS6FRA').slice(0, 5), ['LUIS6FRA', 'FELIPE1FRA', 'ENRIQUE1FRA', 'ROBERTO2FRA', 'HUGOCAPETO']);
  for (const id of ['FELIPEROUVRES', 'SANCHO1PORT', 'RAUL2VERM', 'BALD2COUR']) assert.ok(fathers(id).includes('HUGOCAPETO'), id);
});

test('lote v17-03: Henry VIII has his six wives', () => {
  assert.equal(new Set(byId.get('ENRIQ8ING').conyuges).size, 6);
  for (const id of ['CATALINAHOWARD', 'CATALINAPARR']) assert.ok(byId.get('ENRIQ8ING').conyuges.includes(id), id);
});

test('lote v17-03: parents and spouses match in both directions', () => {
  assert.equal(PEOPLE.length, 55);
  for (const {id} of PEOPLE) for (const s of byId.get(id).conyuges || []) assert.ok(byId.get(s).conyuges.includes(id), `${s} ↔ ${id}`);
  for (const l of LINKS) for (const k of ['padre', 'madre']) if (l.set?.[k]) assert.equal(byId.get(l.id)[k], l.set[k], `${l.id}.${k}`);
});

test('lote v17-03: every review cites a bilingual passage of MedLands or the Real Academia de la Historia', () => {
  const reviews = Object.entries(LOTE.revisiones);
  assert.ok(reviews.length >= 300, String(reviews.length));
  for (const [key, review] of reviews) for (const s of review.sources) {
    assert.match(s.url, /^https:\/\/(fmg\.ac\/Projects\/MedLands|historia-hispanica\.rah\.es)\//, key);
    assert.match(s.locator, /«.+»/, key);
    assert.match(s.locatorEn, /“.+”/, key);
  }
});

test('lote v17-03: the quoted passages appear in the cached pages', () => assert.deepEqual(missingPassages(Q), []));

test('lote v17-03: every portrait has bilingual credits, its file and its variants', () => {
  const ids = Object.keys(PORTRAITS_CAPETIANS);
  assert.deepEqual(Object.keys(PORTRAITS_CAPETIANS_EN), ids);
  assert.deepEqual(Object.keys(SOURCES), ids);
  for (const id of ids) {
    const es = PORTRAITS_CAPETIANS[id], en = PORTRAITS_CAPETIANS_EN[id];
    assert.ok(byId.has(id), id);
    assert.equal(IMAGENES_PERSONAS[id], es, id);
    assert.equal(ENGLISH_PROFILE_PORTRAITS[id], en, id);
    assert.ok(fs.existsSync(new URL(`../public${es.archivo}`, import.meta.url)), id);
    assert.ok(IMAGE_VARIANTS[es.archivo]?.variants.length, id);
    assert.equal(es.fuenteUrl, SOURCES[id].metadata);
    for (const field of ['obra', 'autor', 'fecha', 'tipo', 'alt']) assert.ok(es[field] && en[field], `${id}/${field}`);
    assert.equal(Boolean(es.nota), Boolean(en.nota), id);
  }
});
