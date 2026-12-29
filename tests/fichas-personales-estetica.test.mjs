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
 const lists = fs.readFileSync('src/features/public/ProfileLists.jsx', 'utf8');
 assert.match(lists, /export const REIGNS_CAROUSEL_FROM=6;/);
 assert.match(lists, /className="public-reigns-window" tabIndex=\{0\}/);
 assert.match(page, /<ProfileSources fuentes=\{persona\.fuentes\}/);
 const css = fs.readFileSync('src/features/public/public.css', 'utf8');
 assert.match(css, /\.public-reigns-window \{[^}]*max-height: 264px[^}]*overflow-y: auto/);
 assert.match(css, /html\[data-eade-theme="dark"\] \.public-site \.public-reigns-window > div/);
 assert.match(css, /\.public-sources-list \{[^}]*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/);
 assert.match(css, /\.public-site a\.public-source-link \{[^}]*text-decoration: none/);
});

test('dinastías: gobiernos y bibliografía con el mismo aspecto que las fichas, en ES y EN', () => {
 for (const file of ['src/features/public/DynastyPage.jsx', 'src/features/english/EnglishDynasty.jsx']) {
  const page = fs.readFileSync(file, 'utf8');
  assert.match(page, /<HouseGovernments /, file);
  assert.match(page, /<SourcesCard fuentes=\{d\.fuentes\}/, file);
  assert.doesNotMatch(page, /<h2>(Gobiernos registrados de los miembros|Recorded governments of members)<\/h2>/, file);
 }
 const css = fs.readFileSync('src/features/public/dynasty.css', 'utf8');
 assert.match(css, /html\[data-eade-theme="dark"\] \.public-site \.dynasty-reigns \.dynasty-reign-row/);
});

test('dinastías: más de seis gobiernos se muestran en carrusel, con todas las filas en el HTML', async () => {
 const {HouseGovernments} = await import('../src/features/public/ProfileLists.jsx');
 const g = n => Array.from({length: n}, (_, i) => ({persona: {id: 'P' + i, nombre: 'Persona ' + i}, titulo: 'Duque', territorio: 'Mazovia', desde: 1200 + i, hasta: 1210 + i, condicion: 'efectivo', nota: i ? '' : 'Nota'}));
 const props = {personLink: x => x.persona.nombre, territoryLink: x => x.territorio, titleOf: x => x.titulo, conditionOf: () => 'Gobierno efectivo', noteOf: x => x.nota};
 const short = renderToStaticMarkup(createElement(HouseGovernments, {...props, gobiernos: g(4)}));
 assert.doesNotMatch(short, /public-reigns-window/);
 const long = renderToStaticMarkup(createElement(HouseGovernments, {...props, gobiernos: g(9), en: true}));
 assert.match(long, /public-reigns-window/);
 assert.equal((long.match(/dynasty-reign-row/g) || []).length, 9);
 assert.match(long, /Recorded governments of members/);
});
