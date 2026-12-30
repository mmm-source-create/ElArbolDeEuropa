import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';

const meta = new URL('../public/english-meta/', import.meta.url);
const houses = fs.readdirSync(meta).filter(name => name.startsWith('dynasty-')).map(name => JSON.parse(fs.readFileSync(new URL(name, meta), 'utf8')));
const CARDS = ['casasOrigen', 'casasDerivadas', 'casasConectadas'];

// Spanish forms that never belong in English prose, not even in the name of a Spanish, Portuguese or Italian person.
const SPANISH = /(?<![\p{L}-])(?:Alejo|Balduino|Casimiro|Conrado|Cristián|Eduviges|Estanislao|Francia|Gerardo de|Guillermo|Gustavo|Guisa|Habsburgo|Hungría|Inglaterra|Lorena|Manfredo|Miecislao|Polonia|Premislao|Sajonia|Segismundo|Segismund|Teodoro|Valaquia|Wenceslao|Rama cadet|Valac|Estuardo)(?!\p{L})| (?:Alberto|Carlos|Esteban|Federico|Felipe|Francisco|Isabel|Juan|Luis|Margarita) (?:el|de) (?:Oso|Alsace|Este|Lorraine|Burgundy|France|Denmark|Poland)/u;
const prose = house => [house.resumen, house.origen, house.trayectoria, house.legado, ...house.ramas.flatMap(r => [r.etiqueta, r.periodo, r.texto]), ...CARDS.flatMap(field => house[field].map(h => h.resumen))].filter(Boolean);

test('the English histories of the houses hold no half-translated names', () => {
  assert.ok(houses.length > 500);
  for (const house of houses) for (const text of prose(house)) assert.doesNotMatch(text, SPANISH, `${house.path}: ${text}`);
});

test('a connection between two houses reads the same on both pages', () => {
  const seen = new Map();
  for (const house of houses) for (const {id, etiqueta, periodo, texto} of house.ramas) {
    const value = [etiqueta, periodo, texto].join(' | ');
    assert.equal(value, seen.get(id) ?? value, `${house.path}: ${id}`);
    seen.set(id, value);
  }
});

test('the card of a related house carries the summary of its own page', () => {
  const own = new Map(houses.map(house => [house.key, house.resumen]));
  for (const house of houses) for (const field of CARDS) for (const card of house[field]) if (own.get(card.key)) assert.equal(card.resumen, own.get(card.key), `${house.path}: ${card.key}`);
});

test('Maria of Castile has a biography and her lieutenancies, always on behalf of the king', () => {
  const maria = PERSONAS.find(person => person.id === 'MARIACAST');
  assert.equal(maria.gobiernos.length, 6);
  assert.ok(maria.gobiernos.every(g => g.condicion === 'gobierno delegado' && g.soberano === 'ALF5ARAG'));
  const es = JSON.parse(fs.readFileSync(new URL('../public/personas-meta/maria-de-castilla.json', import.meta.url), 'utf8'));
  const en = JSON.parse(fs.readFileSync(new URL('person-maria-of-castile.json', meta), 'utf8'));
  for (const page of [es, en]) { assert.equal(page.biografiaExtensa.length, 3); assert.ok(page.enlacesBio.length >= 4); }
});
