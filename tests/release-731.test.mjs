import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {V731_RECORDS} from '../src/content/v731/index.js';
import {PROFILE_LABELS, PROFILE_NOTES} from '../src/features/english/profileVocabulary.js';
import {auditHistoricalDates} from '../scripts/audits/audit-historical-dates.mjs';

const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('7.3.1: Montesquieu, Vives and Grotius join the tree with Spanish and English profiles', () => {
  for (const id of ['MONTESQUIEU', 'JUANLUISVIVES', 'HUGOGROCIO']) {
    const p = byId.get(id), r = V731_RECORDS[id];
    assert(p && r, id);
    assert(r.resumen && r.summary && r.parts.length === 3 && r.refs.length >= 2, id);
    for (const [es, en, bodyEs, bodyEn] of r.parts) assert(es && en && bodyEs.length > 200 && bodyEn.length > 200, id);
    assert(PROFILE_LABELS[p.titulo], `${id}: English title`);
    for (const field of ['nac', 'muer']) {
      const d = p.documentacion.fechas[field];
      assert.equal(+d.valor.slice(0, 4), p[field], id);
      assert(PROFILE_NOTES[d.nota] && d.fuentes[0].locatorEn, `${id}.${field}`);
    }
  }
  assert.equal(byId.get('JUANLUISVIVES').documentacion.fechas.nac.calendario, 'juliano');
  assert.deepEqual(auditHistoricalDates(), []);
});
