import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {SOURCE_GROUPS, SOURCE_PUBLICATIONS} from '../src/content/sources.js';
import {ESCUDOS} from '../src/content/dinastias/escudos.js';
// Joanna II's family, the Garter founders and the Godfreys of Louvain, in src/lotes/992-napoles-jarretera-lovaina/.
const LOTE = LOTES.find(lote => lote.nombre === '992-napoles-jarretera-lovaina');
const byId = new Map(PERSONAS.map(p => [p.id, p]));

test('Joanna II of Naples is a queen linked to her parents, brother and both husbands', () => {
  const juana = byId.get('JUANA2NAP'), ladislao = byId.get('LADISLAONAP');
  assert.deepEqual([juana.titulo, juana.padre, juana.madre], ['Reina', 'CARLOS3NAP', 'MARGDUR']);
  assert.deepEqual([juana.padre, juana.madre], [ladislao.padre, ladislao.madre]);
  assert.deepEqual(juana.conyuges, ['GUILLERMOAUST', 'JAIME2MARCHE']);
  for (const id of juana.conyuges) assert(byId.get(id).conyuges.includes('JUANA2NAP'), id);
  assert.equal(juana.gobiernos[0].titulo, 'Reina');
  assert.equal(ladislao.conyuges.length, 3);
});

test('the line of Brabant starts with the three Godfreys and leaves no gap before Henry I', () => {
  assert.equal(byId.get('ENRIQ1BR').padre, 'GODOFREDO3LOV');
  const govs = ['GODOFREDO1LOV', 'GODOFREDO2LOV', 'GODOFREDO3LOV', 'ENRIQ1BR'].map(id => byId.get(id).gobiernos.find(g => g.territorio === 'Brabante'));
  for (let i = 1; i < govs.length; i++) assert.equal(govs[i].desde, govs[i - 1].hasta);
});

test('every card is bilingual and every new claim keeps its source', () => {
  assert.equal(LOTE.personas.length, 17);
  for (const [id, r] of Object.entries(LOTE.fichas)) assert(byId.has(id) && r.resumen && r.summary && r.refs.length && r.parts.every(p => p.length === 4), id);
  for (const key of Object.keys(LOTE.revisiones)) {
    const claim = personClaims(byId.get(key.split(':')[1])).find(c => c.id === key);
    assert(claim, key);
    assert(['documented', 'approximate', 'disputed'].includes(claim.certainty) && claim.sources.length, key);
  }
});

test('the bibliography is alphabetical and never cites Wikipedia', () => {
  const collator = new Intl.Collator('es', {sensitivity: 'base', numeric: true, ignorePunctuation: true});
  for (const list of [SOURCE_PUBLICATIONS, ...SOURCE_GROUPS.map(g => g.publications || g.fuentes || g.sources)]) {
    assert(list.length);
    for (let i = 1; i < list.length; i++) assert(collator.compare(list[i - 1].titulo, list[i].titulo) <= 0, list[i].titulo);
    assert(!list.some(s => /wikipedia\.org/.test(s.url)));
  }
});

test('Gerulfinga, Auvergne and Beauchamp have arms', () => {
  for (const casa of ['Gerulfinga', 'Auvernia', 'Beauchamp']) assert(ESCUDOS[casa], casa);
});
