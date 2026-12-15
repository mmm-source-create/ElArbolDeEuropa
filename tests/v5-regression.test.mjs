import test from 'node:test';
import assert from 'node:assert/strict';
import {personSnapshot, mosaicSnapshot, personalSnapshot, snapshotDifferences, semanticValue} from '../scripts/schema/regression-snapshot.mjs';
import {canonicalJson, digest} from '../scripts/schema/canonical.mjs';

// 9.0.0: no stored baseline; main is the reference. The comparison is tested
// with two small snapshots.
const tinySnapshot = () => ({schema: 2, commit: null,
  data: {counts: {}, people: {A: 'a', B: 'b'}, territories: {Reino: 'r'}, geometry: {svg: 's'},
    years: Object.fromEntries(Array.from({length: 601}, (_, i) => [1200 + i, {mosaic: 'm', personal: 'p'}]))},
  public: {paths: [], counts: {persona: 2}, pages: {'/es/persona/ana': 'x'}, tree: 't'},
  commonMap: {from: 1200, through: 1201, signatures: [], cells: {}},
  live: ['/es/persona/ana', '/es/persona/beatriz'], redirects: [], names: {A: 'Ana', B: 'Beatriz'}});

test('la comparación con main nombra personas, años y direcciones perdidas', async () => {
  const {compareSnapshots} = await import('../scripts/audits/regresion.mjs');
  const base = tinySnapshot(), actual = tinySnapshot();
  assert.equal((await compareSnapshots(base, actual)).changes, 0);
  actual.data.people.A = 'otra';
  actual.data.years[1300].mosaic = 'n'; actual.data.years[1301].mosaic = 'n';
  actual.live = ['/es/persona/ana'];
  const result = await compareSnapshots(base, actual);
  assert.equal(result.changes, 3);
  assert.match(result.lines.join('\n'), /Ana \(A\)/);
  assert.match(result.lines.join('\n'), /1300–1301/);
  assert.deepEqual(result.addresses, ['/es/persona/beatriz: sin página ni redirección']);
});

test('ordenar propiedades y migrar disputas no provoca un cambio histórico', () => {
  assert.equal(digest({a: 1, b: 2}), digest({b: 2, a: 1}));
  const person = {id: 'A', nombre: 'Ana', conyuges: ['B'], reinos: ['Reino'], gobiernos: [
    {territorio: 'Reino', desde: 1300, hasta: 1320, titulo: 'Reina', controlDisputado: {desde: 1305, hasta: 1306}},
  ]};
  const migrated = structuredClone(person);
  migrated.gobiernos[0].controlDisputado = [migrated.gobiernos[0].controlDisputado];
  assert.equal(personSnapshot(person), personSnapshot(migrated));
  migrated.gobiernos[0].controlDisputado[0].hasta++;
  assert.notEqual(personSnapshot(person), personSnapshot(migrated));
});

const mosaic = () => {
  const layer = {entityId: 'Reino', key: 'Reino', displayName: 'Reino', mosaicColor: '#123456', ids: ['Celda'],
    sources: [{url: 'https://example.org/original', title: 'Archivo', locator: 'p. 3'}]};
  return {layers: [layer], byLocation: new Map([['Celda', [layer]]])};
};
test('cambiar dueño, fuente o naturaleza se detecta aunque no cambie el número de celdas', () => {
  const original = mosaicSnapshot(mosaic());
  for (const mutate of [
    value => {value.layers[0].entityId = 'Otro reino';},
    value => {value.layers[0].sources[0].url = 'https://example.org/otra';},
    value => {value.layers[0].approximate = true;},
    value => {value.layers[0].authorityCondition = 'ocupación';},
    value => {value.layers[0].ids = ['OtraCelda'];},
  ]) {const value = mosaic(); mutate(value); assert.notEqual(mosaicSnapshot(value), original);}
});

test('la prioridad de dos atribuciones solapadas queda protegida', () => {
  const value = mosaic(), first = value.layers[0], second = {...first, key: 'Rival', entityId: 'Rival'};
  value.layers.push(second); value.byLocation.set('Celda', [first, second]);
  const before = mosaicSnapshot(value); value.byLocation.set('Celda', [second, first]);
  assert.notEqual(mosaicSnapshot(value), before);
});

test('el mapa personal protege gobernador, soberano, título y control', () => {
  const entry = {person: {id: 'A'}, territory: 'Reino', kind: 'delegated', paint: true, ids: ['Celda'],
    government: {territorio: 'Reino', soberano: 'B', titulo: 'Gobernadora'},
    mapSources: [{url: 'https://example.org', locator: 'Mandato'}]};
  const before = personalSnapshot([entry]);
  for (const mutate of [
    value => {value.kind = 'sovereign';}, value => {value.government.soberano = 'C';},
    value => {value.paint = false;}, value => {value.person.id = 'D';},
  ]) {const value = structuredClone(entry); mutate(value); assert.notEqual(personalSnapshot([value]), before);}
});

test('el comparador identifica cambios concretos, incluidas altas y bajas', () => {
  assert.deepEqual(snapshotDifferences({people: {A: 'hash'}, years: {1400: {personal: 'a'}}},
    {people: {B: 'hash'}, years: {1400: {personal: 'b'}}}), ['people.A', 'people.B', 'years.1400.personal']);
  assert.equal(canonicalJson(semanticValue({controlDisputado: {desde: 1, hasta: 2}})),
    canonicalJson(semanticValue({controlDisputado: [{desde: 1, hasta: 2}]})));
});
