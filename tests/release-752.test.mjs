import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {V752_RECORDS} from '../src/content/v752/index.js';
import {HISTORIA_DINASTIAS} from '../src/content/dinastias/index.js';
import {CONEXIONES_CASAS} from '../src/content/dinastias/conexiones-casas.js';
import {CLAIM_REVIEWS, personClaims} from '../src/evidence/claims.js';
import {ESCUDOS} from '../src/content/dinastias/escudos.js';

const byId = new Map(PERSONAS.map(p => [p.id, p]));
const FAMILY = ['BARTCOLLEONI', 'TISBEMARTINENGO', 'ISOTTACOLLEONI', 'CATERINACOLLEONI', 'ORSINACOLLEONI', 'MEDEACOLLEONI', 'GIACOMOMARTINENGO', 'GASPAREMARTINENGO', 'GHERARDOMARTINENGO'];

test('7.5.2: the Colleoni family has its people, biographies, house history and sourced links', () => {
  for (const id of FAMILY) {
    const p = byId.get(id), r = V752_RECORDS[id];
    assert(p && r && r.resumen && r.summary && r.refs.length && r.parts.length, id);
    for (const [es, en, bodyEs, bodyEn] of r.parts) assert(es && en && bodyEs && bodyEn, id);
  }
  assert.equal(V752_RECORDS.BARTCOLLEONI.parts.length, 4);
  assert.deepEqual(byId.get('BARTCOLLEONI').conyuges, ['TISBEMARTINENGO']);
  for (const id of ['ISOTTACOLLEONI', 'CATERINACOLLEONI', 'ORSINACOLLEONI']) assert.equal(byId.get(id).madre, 'TISBEMARTINENGO');
  // Every marriage and parent of the new people is documented by a cited passage.
  for (const id of FAMILY.slice(1)) for (const claim of personClaims(byId.get(id)).filter(c => /:(father|mother|spouse)/.test(c.id))) assert.equal(claim.certainty, 'documented', claim.id);
  assert(HISTORIA_DINASTIAS.Colleoni.protagonistas.length >= 5 && HISTORIA_DINASTIAS.Martinengo);
  assert(CONEXIONES_CASAS.some(c => c.id === 'colleoni-martinengo'));
  assert.match(ESCUDOS.Colleoni.blason, /tres pares de testículos/);
  assert(Object.keys(CLAIM_REVIEWS).filter(id => id.includes('COLLEONI') || id.includes('MARTINENGO')).length >= 15);
});

test('7.5.2: «Back to today» sits before the date picker, so the picker keeps its place', () => {
  const source = fs.readFileSync(new URL('../src/features/public/OnThisDay.jsx', import.meta.url), 'utf8');
  assert(source.indexOf('home-onthisday-today') < source.indexOf('home-onthisday-picker" role'));
});
