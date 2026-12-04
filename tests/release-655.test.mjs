import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {CLAIM_REVIEWS} from '../src/evidence/reviewRecords.js';
import {SOURCES} from '../src/content/sources.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {PORTRAITS_655} from '../src/data/imagenesPersonas655.js';
import {PORTRAITS_655_EN} from '../src/features/english/portraits655.js';
import {V655_RECORDS} from '../src/content/v655/index.js';

const byId = id => PERSONAS.find(p => p.id === id);
const rulers = territory => new Set(PERSONAS.filter(p => (p.gobiernos || []).some(g => g.territorio === territory)).map(p => p.id));

test('6.5.5: sixteen new rulers, each complete in both languages with cited dates and reigns', () => {
  const ids = Object.keys(V655_RECORDS);
  assert.equal(ids.length, 16);
  for (const id of ids) {
    const p = byId(id), r = V655_RECORDS[id];
    assert(p?.gobiernos?.length, id);
    assert(r.resumen && r.summary && r.parts.length === 3 && r.parts.every(part => part.every(Boolean)), id);
    assert(r.refs.every(ref => SOURCES.some(s => s.url === ref.url)), id);
    assert(!r.refs.some(ref => ref.url.includes('wikipedia')), id);
    assert(CLAIM_REVIEWS[`person:${id}:death`]?.sources.length, id);
    for (const g of p.gobiernos) assert(CLAIM_REVIEWS[`person:${id}:government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`], `${id} ${g.territorio} ${g.desde}`);
  }
});

test('6.5.5: territories that had almost no rulers now have several', () => {
  assert(rulers('Desmond').size >= 7);
  assert(rulers('Hesse').size >= 4);
  assert(rulers('Curlandia').size >= 5);
  assert(rulers('Toulouse').size >= 5);
  assert(rulers('Egipto').size >= 4);
});

test('6.5.5: the new rulers join existing lines', () => {
  assert.equal(byId('DOMNALLMORMAC').padre, 'DIARMAITMACCARTHAIG');
  assert.equal(byId('DIARMAITMACCARTHAIG').padre, 'CORMACMACCARTHAIG');
  assert.equal(byId('FELIPEHESSE').padre, 'WILHELM2HESSE');
  assert.equal(byId('HEINRICH1HESSE').padre, 'ENRIQ2BR');
  assert.equal(byId('RAMON6TOLOSA').padre, 'RAMON5TOLOSA');
  assert.equal(byId('RAMON5TOLOSA').padre, 'ALFONSOJORDAN');
  assert.equal(byId('PETERBIRON').padre, 'ERNSTJOHANNBIRON');
  // Probable reigns stay probable.
  assert.equal(CLAIM_REVIEWS['person:DOMNALLRUADMAC:government:Desmond:1262:1302:Rey'].certainty, 'inferred');
  // Days given without a calendar are kept at year precision.
  assert.equal(byId('ERNSTJOHANNBIRON').documentacion.fechas.muer.precision, 'ano');
  assert.equal(byId('JAKOBKETTLER').documentacion.fechas.muer.valor, '1681-12-31');
});

test('6.5.5: seven identified likenesses, credited in both languages', () => {
  const ids = Object.keys(PORTRAITS_655);
  assert.equal(ids.length, 7);
  for (const id of ids) {
    assert.equal(IMAGENES_PERSONAS[id].archivo, PORTRAITS_655[id].archivo, id);
    assert(fs.existsSync(`public${PORTRAITS_655[id].archivo}`), id);
    assert(PORTRAITS_655[id].derechos && PORTRAITS_655[id].derechosUrl && PORTRAITS_655_EN[id].obra, id);
  }
  // A modern monument, a coin and a disputed medallion were rejected.
  for (const id of ['HEINRICH1HESSE', 'RAMON5TOLOSA', 'BAYBARS']) assert(!ids.includes(id), id);
});
