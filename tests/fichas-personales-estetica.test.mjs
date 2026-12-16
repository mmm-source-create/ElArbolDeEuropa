import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {createElement} from 'react';
import EvidencePanel from '../src/components/EvidencePanel.jsx';
import {PILOT_PERSON_IDS} from '../src/evidence/editorialHistory.js';

test('Evidencia de esta ficha: todos los desplegables empiezan cerrados, también en las fichas piloto', () => {
 for (const id of PILOT_PERSON_IDS.slice(0, 3)) {
  const claims = [{id: 'c1', field: 'Nacimiento', value: '1500', interval: {from: 1500, to: 1500}, certainty: 'documented', sources: [], alternatives: []}];
  for (const locale of ['es', 'en']) {
   const html = renderToStaticMarkup(createElement(EvidencePanel, {person: {id, nombre: 'X'}, claims, contextual: [{url: 'https://example.org', titulo: 'A · B'}], locale}));
   assert.match(html, /<details>/);
   assert.doesNotMatch(html, /<details[^>]*open/);
  }
 }
});

test('fichas: carrusel de gobiernos y fuentes en dos columnas, con estilos para claro y oscuro', () => {
 const page = fs.readFileSync('src/features/public/PersonPage.jsx', 'utf8');
 assert.match(page, /const REIGNS_CAROUSEL_FROM=6;/);
 assert.match(page, /className="public-reigns-window" tabIndex=\{0\}/);
 assert.match(page, /<ProfileSources fuentes=\{persona\.fuentes\}/);
 const css = fs.readFileSync('src/features/public/public.css', 'utf8');
 assert.match(css, /\.public-reigns-window \{[^}]*max-height: 264px[^}]*overflow-y: auto/);
 assert.match(css, /html\[data-eade-theme="dark"\] \.public-site \.public-reigns-window > div/);
 assert.match(css, /\.public-sources-list \{[^}]*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/);
 assert.match(css, /\.public-site a\.public-source-link \{[^}]*text-decoration: none/);
});
