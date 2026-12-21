import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {IMAGE_VARIANTS} from '../src/data/imageVariants.js';
import {CASAS_V523 as DINASTIAS_EDITORIAL} from '../src/content/dinastias/casas-v523.js';
// The first Piasts, from Mieszko I to Bolesław III, in src/lotes/991-piastas-fundadores/, and the Matejko portraits.
const LOTE = LOTES.find(lote => lote.nombre === '991-piastas-fundadores');
const byId = new Map(PERSONAS.map(p => [p.id, p]));
const up = id => { const chain = []; for (let p = byId.get(id); p; p = byId.get(p.padre)) chain.push(p.id); return chain; };

test('the Piast line runs unbroken from Mieszko I to Casimir III', () => {
  assert.deepEqual(up('BOLESLAO3POL'), ['BOLESLAO3POL', 'WLADYSLAW1POL', 'CASIMIRO1POL', 'MIESZKO2POL', 'BOLESLAO1POL', 'MIESZKO1POL']);
  assert.equal(up('CASI3').at(-1), 'MIESZKO1POL');
  assert.equal(up('ENRIQ2SWI').at(-1), 'MIESZKO1POL');
  for (const [id, m] of [['BOLESLAO1POL', 'DOBRAVAPOL'], ['MIESZKO2POL', 'EMNILDAPOL'], ['CASIMIRO1POL', 'RICHEZAPOL'], ['WLADYSLAW1POL', 'DOBRONIEGAPOL'], ['BOLESLAO3POL', 'JUDITBOHPOL'], ['BOLESLAO4POL', 'SALOMEABERG']]) assert.equal(byId.get(id).madre, m, id);
});

test('every card is bilingual and every new claim is documented', () => {
  assert.equal(LOTE.personas.length, 12);
  for (const [id, r] of Object.entries(LOTE.fichas)) assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts.every(p => p.length === 4), id);
  for (const key of Object.keys(LOTE.revisiones)) assert(personClaims(byId.get(key.split(':')[1])).find(c => c.id === key), key);
});

test('the Piast page names Mieszko I of Poland and leads with the founders', () => {
  assert.match(DINASTIAS_EDITORIAL.Piast.resumen, /Miecislao I de Polonia/);
  assert.deepEqual(DINASTIAS_EDITORIAL.Piast.protagonistas.slice(0, 2), ['MIESZKO1POL', 'BOLESLAO1POL']);
});

test('the Matejko portraits are registered with variants', () => {
  const matejko = Object.entries(IMAGENES_PERSONAS).filter(([, img]) => img.archivo?.endsWith('_matejko.webp'));
  assert.equal(matejko.length, 22);
  for (const [id, img] of matejko) { assert.equal(img.autor, 'Jan Matejko', id); assert(IMAGE_VARIANTS[img.archivo], id); assert.match(img.fuenteUrl, /commons\.wikimedia\.org/); }
  for (const id of ['MIESZKO1POL', 'CASI3', 'LADI1']) assert.equal(IMAGENES_PERSONAS[id].autor, 'Jan Matejko', id);
});
