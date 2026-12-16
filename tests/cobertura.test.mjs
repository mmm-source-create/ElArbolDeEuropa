import test from 'node:test';
import assert from 'node:assert/strict';
import {territoriosPocoPoblados, paginaCobertura} from '../scripts/generate/generate-cobertura.mjs';

test('9.4: el panel ordena por años·celda los territorios simples con 0–2 gobernantes', () => {
  const timeline = {signatures: ['sovereign\t#111\tA', 'sovereign\t#222\tB', 'sovereign\t#333\tUnión'],
    cells: {x: [[1200, 1299, 0], [1300, 1309, 2]], y: [[1200, 1249, 1]], z: [[1200, 1209, 0]]}};
  const people = [{id: 'P1', gobiernos: [{territorio: 'B', desde: 1200, hasta: 1249}]},
    {id: 'P2', gobiernos: [{territorio: 'B', desde: 1210, hasta: 1220}]},
    {id: 'P3', gobiernos: [{territorio: 'B', desde: 1221, hasta: 1249}]}];
  const territories = {A: {naturaleza: 'entidad'}, B: {naturaleza: 'entidad'}, Unión: {naturaleza: 'agrupacion'}};
  const result = territoriosPocoPoblados(timeline, people, territories);
  assert.deepEqual(result.map(t => [t.nombre, t.anosCelda, t.desde, t.hasta, t.gobernantes]), [['A', 110, 1200, 1299, 0]]);
});

test('9.4: la página del panel es interna y no se indexa', () => {
  const html = paginaCobertura({generado: '2026-12-16', global: {personas: 1, pctPadres: 0, pctRetrato: 0, pctFecha: 0, pctPrecisa: 0},
    territorios: {total: 1, vacios: 0}, territoriosPocoPoblados: [{nombre: '<A>', region: 'Otros', anosCelda: 1, desde: 1200, hasta: 1200, gobernantes: 0}],
    porSiglo: [], porCasa: []});
  assert.match(html, /<meta name="robots" content="noindex,nofollow">/);
  assert.match(html, /&lt;A&gt;/);
});
