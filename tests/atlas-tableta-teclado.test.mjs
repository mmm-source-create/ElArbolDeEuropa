import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {PersonBox} from '../src/features/atlas/ExplorerPrimitives.jsx';
import DynastyArms from '../src/components/DynastyArms.jsx';
import {MOBILE_ATLAS_QUERY, SHEET_ATLAS_QUERY} from '../src/features/atlas/panelLayout.js';
import {BY_ID} from '../src/domain/genealogy/relations.js';

test('una sola tarjeta del árbol entra en el recorrido del tabulador', () => {
  const card = tabStop => renderToStaticMarkup(React.createElement(PersonBox, {p: BY_ID.CARLOS5, cls: 'box', hasDescendants: true, tabStop}));
  assert.equal(card(true).match(/tabindex="0"/g).length, 2);
  assert.equal(card(false).match(/tabindex="-1"/g).length, 2);
  assert.match(fs.readFileSync('src/features/atlas/state/usePersonCards.jsx', 'utf8'), /tabStop=\{id === tabStopId\}/);
});

test('la hoja de la ficha usa el mismo ancho en el estilo y en el código', () => {
  const css = fs.readFileSync('src/features/atlas/view/atlas-phone.css', 'utf8');
  const width = query => Number(query.match(/(\d+)px/)[1]);
  assert.ok(width(SHEET_ATLAS_QUERY) > width(MOBILE_ATLAS_QUERY));
  assert.ok(css.includes(`@media${SHEET_ATLAS_QUERY.replace(': ', ':')}{`));
});

test('en inglés un escudo sin blasón traducido no se lee en español', () => {
  const alt = locale => renderToStaticMarkup(React.createElement(DynastyArms, {dinastia: 'Habsburgo', locale})).match(/alt="([^"]*)"/)[1];
  assert.match(alt('es'), /^Armas: /);
  assert.doesNotMatch(alt('en'), /\b(?:gules coronado|plata|oro)\b/);
});
