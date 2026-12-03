import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {HISTORIA_DINASTIAS} from '../src/content/dinastias/index.js';
import {CONEXIONES_CASAS} from '../src/content/dinastias/conexiones-casas.js';
import {CLAIM_REVIEWS} from '../src/evidence/reviewRecords.js';
import {SOURCES} from '../src/content/sources.js';
import {V654_RECORDS} from '../src/content/v654/index.js';

const byId = id => PERSONAS.find(p => p.id === id);
const NEW = ['DOMNALLGOTMAC', 'FINGENMAC1261', 'CALLAGHAN3CLANCARTY', 'CRISTOFOROCASTIGLIONI', 'BALDASSARRECASTIGLIONECONDOT'];

test('6.5.4: five new people with bilingual biographies and cited claims', () => {
  for (const id of NEW) {
    const r = V654_RECORDS[id];
    assert(byId(id), id);
    assert(r.resumen && r.summary && r.parts.length >= 2, id);
    for (const part of r.parts) assert(part.every(Boolean), id);
    assert(r.refs.every(ref => SOURCES.some(s => s.url === ref.url)), id);
    // The jurist's father, Francesco, is not in the tree.
    if (id !== 'CRISTOFOROCASTIGLIONI') assert(CLAIM_REVIEWS[`person:${id}:father`]?.sources.length, id);
    else assert(CLAIM_REVIEWS[`person:${id}:death`]?.sources.length, id);
  }
});

test('6.5.4: MacCarthy line from Domnall Mór to Fíngen and the Clancarty earls, dated from the DIB', () => {
  assert.equal(byId('DOMNALLGOTMAC').padre, 'DOMNALLMORMAC');
  assert.equal(byId('FINGENMAC1261').padre, 'DOMNALLGOTMAC');
  assert.equal(byId('DOMNALLGOTMAC').documentacion.fechas.muer.valor, '1252-08-29');
  assert.equal(byId('FINGENMAC1261').documentacion.fechas.muer.valor, '1261-09-29');
  // Domnall Got's kingship is only probable in the DIB, so no dated reign is recorded.
  assert(!byId('DOMNALLGOTMAC').gobiernos?.length);
  assert.equal(CLAIM_REVIEWS['person:FINGENMAC1261:government:Desmond:1252:1261:Rey'].certainty, 'inferred');
  assert.equal(byId('CALLAGHAN3CLANCARTY').padre, 'DONOUGH1CLANCARTY');
  assert.equal(byId('DONOUGH4CLANCARTY').padre, 'CALLAGHAN3CLANCARTY');
  assert(CLAIM_REVIEWS['person:DOMNALLMORMAC:government:Desmond:1185:1206:Rey'].sources[0].url.includes('dib.ie'));
  const house = HISTORIA_DINASTIAS.MacCarthy;
  assert.match(house.trayectoria, /Callann/);
  for (const id of ['DOMNALLGOTMAC', 'FINGENMAC1261', 'CALLAGHAN3CLANCARTY']) assert(house.protagonistas.includes(id), id);
});

test('6.5.4: the Castiglione of Mantua go back only as far as the sources document', () => {
  assert.equal(byId('BALDASSARECASTIGLIONE').padre, 'CRISTOFOROCASTIGLIONE');
  assert.equal(byId('CRISTOFOROCASTIGLIONE').padre, 'BALDASSARRECASTIGLIONECONDOT');
  assert.equal(byId('BALDASSARRECASTIGLIONECONDOT').padre, 'CRISTOFOROCASTIGLIONI');
  assert.equal(byId('CRISTOFOROCASTIGLIONI').documentacion.fechas.muer.valor, '1425-05-16');
  // No undocumented link to Celestine IV: no parent for the jurist, no house connection.
  assert.equal(byId('CRISTOFOROCASTIGLIONI').padre, undefined);
  assert(!CONEXIONES_CASAS.some(c => c.origen === 'Castiglione' || c.destino === 'Castiglione'));
  assert.equal(byId('PAPA_CELESTINO4').padre, undefined);
});
