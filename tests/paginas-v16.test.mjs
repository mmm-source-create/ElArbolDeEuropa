import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PAGES, pageKey} from '../src/app/pages.js';
import {BUDGETS_KB, forbiddenImports} from '../scripts/audits/peso-paginas.mjs';
import {readTable, recordTables} from '../src/utils/pageTables.js';
import {pickOfTheDay, dailyIndex} from '../src/features/public/dailyPick.js';

test('cada página tiene su módulo, el mismo que se mide, y su presupuesto', () => {
  const source = fs.readFileSync('src/app/pages.js', 'utf8');
  for (const [key, page] of Object.entries(PAGES)) {
    assert.ok(fs.existsSync(page.source), page.source);
    const line = source.split('\n').find(text => text.startsWith(`  ${key}: `));
    assert.ok(line.includes(`import('${page.source.replace(/^src\//, '../')}')`), key);
    assert.ok(BUDGETS_KB[key] <= 500, key);
  }
  assert.deepEqual(Object.keys(BUDGETS_KB).sort(), Object.keys(PAGES).sort());
});

test('ninguna página importa las bases completas, las listas de retratos ni las evidencias', () => {
  for (const [key, {source}] of Object.entries(PAGES)) assert.deepEqual(forbiddenImports(source), [], key);
});

test('cada ruta encuentra su página en los dos idiomas', () => {
  const keys = {'catalogo:inicio': 'home', 'catalogo:fuentes': 'info', 'catalogo:dia-07-14': 'day', 'catalogo:eventos': 'events', 'catalogo:events-en': 'events',
    'english:home': 'englishHome', 'english:people': 'people', 'english:person-charles-v': 'englishPerson', 'english:territory-castile': 'englishTerritory', 'persona:carlos-v': 'person'};
  for (const [route, key] of Object.entries(keys)) { const [kind, slug] = route.split(':'); assert.equal(pageKey({kind, slug}), key, route); }
  assert.throws(() => pageKey({kind: 'catalogo', slug: 'no-existe'}));
});

test('una página lleva solo las entradas de las tablas que ha leído', () => {
  const {tables} = recordTables(() => [readTable('portraits', 'CARLOS5'), readTable('equivalents', '/es/persona/carlos-v'), readTable('portraits', 'NO-EXISTE')]);
  assert.deepEqual(Object.keys(tables.portraits), ['CARLOS5', 'NO-EXISTE']);
  assert.equal(tables.portraits['NO-EXISTE'], null, 'lo que falta también se anota, para no pedir la tabla');
  assert.equal(tables.equivalents['/es/persona/carlos-v'], '/en/person/charles-v');
});

test('la persona del día está en un solo bloque', () => {
  const total = 675, size = 25, pick = pickOfTheDay({total, size}, '2027-01-05');
  assert.equal(pick.block * size + pick.index, dailyIndex('2027-01-05', total));
  assert.equal(pickOfTheDay(undefined, '2027-01-05'), null);
});
