import test from 'node:test';
import assert from 'node:assert/strict';
import {personChecks, personImportance, dynastyChecks, grade, workQueue, summarize, PERSON_CRITERIA, CAPITAL_IMPORTANCE}
  from '../src/domain/coverage/completeness.js';
import {seccionCompletitud} from '../scripts/generate/generate-cobertura.mjs';

const src = [{titulo: 'Fuente', url: 'https://example.org'}];
const claim = (field, certainty = 'documented', extra = {}) => ({field, certainty, sources: certainty === 'pending' ? [] : src, subject: {id: 'P'}, ...extra});

test('V11: los criterios que no corresponden no cuentan', () => {
  const p = {id: 'P', nombre: 'P', resumen: 'x'.repeat(130), nac: 1400, muer: 1450, padre: 'A', madre: 'B',
    claims: [claim('Nacimiento'), claim('Fallecimiento'), claim('Padre'), claim('Madre')],
    retrato: {archivo: 'a.jpg'}, identificadores: {wikidata: 'Q1'}, enlacesBio: [{t: 'A', p: '/es/persona/a'}]};
  const checks = personChecks(p, {english: {translationComplete: true}});
  assert.equal(checks.conyuge, undefined, 'sin hijos no se le pide cónyuge');
  assert.equal(checks.gobiernosFuente, undefined, 'sin gobiernos no se le pide fuente de gobierno');
  assert.equal(checks.bioLarga, undefined, 'una figura secundaria no necesita biografía extensa');
  assert.equal(grade(checks).nivel, 'completa');
});

test('V11: un gobierno inferido o pendiente deja la ficha incompleta; uno discutido con fuente, no', () => {
  const base = {id: 'P', gobiernos: [{territorio: 'X'}], claims: [claim('Gobierno', 'disputed')]};
  assert.equal(personChecks(base).gobiernosFuente, true);
  assert.equal(personChecks({...base, claims: [claim('Gobierno', 'inferred')]}).gobiernosFuente, false);
  assert.equal(personChecks({...base, claims: [claim('Gobierno', 'pending')]}).gobiernosFuente, false);
});

test('V11: las figuras capitales necesitan biografía extensa', () => {
  const p = {id: 'P', titulo: 'Emperador', gobiernos: [1, 2, 3, 4, 5, 6].map(i => ({territorio: `T${i}`})), historias: [{}]};
  const importance = personImportance(p, {children: 8});
  assert.ok(importance >= CAPITAL_IMPORTANCE);
  assert.equal(personChecks(p, {importance}).bioLarga, false);
  assert.equal(personChecks(p, {importance, longBio: true}).bioLarga, true);
});

test('V11: niveles y cola de trabajo', () => {
  assert.equal(grade({a: true, b: false}).nivel, 'casi');
  assert.equal(grade({a: true, b: false, c: false, d: false, e: true, f: true}).nivel, 'media');
  assert.equal(grade({a: false, b: false, c: false, d: true}).nivel, 'esbozo');
  const rows = [
    {nombre: 'Esbozo', nivel: 'esbozo', faltan: ['a', 'b', 'c'], importancia: 99},
    {nombre: 'Casi menor', nivel: 'casi', faltan: ['a'], importancia: 5},
    {nombre: 'Casi mayor', nivel: 'casi', faltan: ['a'], importancia: 30},
    {nombre: 'Casi dos', nivel: 'casi', faltan: ['a', 'b'], importancia: 40},
    {nombre: 'Hecha', nivel: 'completa', faltan: [], importancia: 50},
  ];
  assert.deepEqual(workQueue(rows).map(r => r.nombre), ['Casi mayor', 'Casi menor', 'Casi dos', 'Esbozo']);
  const s = summarize(rows, {a: '', b: '', c: ''});
  assert.equal(s.niveles.completa, 1);
  assert.equal(s.faltas.a, 4);
});

test('V11: casas sin gobernantes no piden retratos; la traducción tiene que ser distinta del original', () => {
  const d = {editorial: true, resumen: 'Casa', origen: 'o', trayectoria: 't', legado: 'l', fuentes: src, enlaces: [{}]};
  assert.equal(dynastyChecks(d, {english: {resumen: 'Casa'}, arms: true}).ingles, false);
  const checks = dynastyChecks(d, {english: {resumen: 'House'}, arms: true});
  assert.equal(checks.retratos, undefined);
  assert.equal(grade(checks).nivel, 'completa');
});

test('V11: la sección del panel escapa los nombres', () => {
  const resumen = {total: 1, niveles: {completa: 0, casi: 1, media: 0, esbozo: 0}, faltas: {retrato: 1}};
  const html = seccionCompletitud({criterios: {persona: PERSON_CRITERIA, dinastia: {}, territorio: {}, evento: {}, historia: {}},
    resumen: {persona: resumen, dinastia: resumen, territorio: resumen, evento: resumen, historia: resumen},
    cola: {persona: [{nombre: '<b>', importancia: 1, nivel: 'casi', pct: 90, faltan: ['retrato']}], dinastia: [], territorio: [], evento: [], historia: []}});
  assert.match(html, /&lt;b&gt;/);
  assert.match(html, /Retrato/);
});
