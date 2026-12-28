import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {crearPreguntaRacha} from '../src/features/desafio/desafioEngine.js';

test('Racha no enfrenta dos veces seguidas a las mismas dos personas', () => {
  const pair = question => question.opciones.map(o => o.id).sort().join('|');
  // Two people of the same period leave few rivals, so a repeated duel would show soon.
  const few = PERSONAS.filter(p => p.gobiernos?.length && p.nac >= 1600 && p.nac <= 1625).slice(0, 12);
  for (let i = 0; i < 200; i += 1) {
    const first = crearPreguntaRacha(few);
    const next = crearPreguntaRacha(few, first.siguienteCampeonId, {evitarFirmas: [first.firma]});
    assert.notEqual(pair(next), pair(first));
  }
});
