// 8.3.4: Bing site scan fixes (titles over 70 characters, images without alt
// text, pages without <h1>).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {fitTitle, limitTitle, personTitle, dynastyTitle, territoryTitle, TITLE_LIMIT} from '../src/features/public/seoText.js';
import {publicMeta, HOME_META, ENGLISH_HOME_TITLE} from '../src/features/public/publicMeta.js';

const len = text => [...text].length;
const read = path => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('8.3.4: los títulos largos pierden primero el nombre del sitio y después el descriptor', () => {
  const long = {nombre: 'Juan Manuel de Villena y Borgoña-Borbón', nac: 1282, muer: 1348};
  const es = personTitle(long);
  assert.ok(len(es) <= TITLE_LIMIT, es);
  assert.equal(es, 'Juan Manuel de Villena y Borgoña-Borbón (1282–1348): familia y linaje');
  const longer = {nombre: 'María Ana Josefa Antonia de Austria y Neoburgo, archiduquesa de Austria', nac: 1683, muer: 1754};
  assert.ok(len(personTitle(longer)) <= TITLE_LIMIT);
  assert.ok(personTitle(longer).startsWith('María Ana Josefa'));
  // The short titles do not change.
  assert.equal(personTitle({nombre: 'Matilde de Lancaster'}), 'Matilde de Lancaster: familia y linaje | El Árbol de Europa');
  assert.equal(dynastyTitle({nombre: 'Castiglione', gobiernos: []}), 'Casa de Castiglione: historia y árbol genealógico | El Árbol de Europa');
  const territory = territoryTitle({nombre: 'Principado episcopal de Hildesheim'});
  assert.equal(territory, 'Principado episcopal de Hildesheim: gobernantes y sucesión');
  assert.ok(len(territoryTitle({nombre: 'Principado episcopal de Minden'}, 'en')) <= TITLE_LIMIT);
});

test('8.3.4: ningún título de página supera los 70 caracteres', () => {
  assert.ok(len(HOME_META.title) <= TITLE_LIMIT && HOME_META.title.startsWith('El Árbol de Europa'));
  assert.ok(len(ENGLISH_HOME_TITLE) <= TITLE_LIMIT && ENGLISH_HOME_TITLE.startsWith('The Tree of Europe'));
  assert.equal(limitTitle('Personas e instituciones que ayudan a mejorar el proyecto — El Árbol de Europa'), 'Personas e instituciones que ayudan a mejorar el proyecto');
  const story = publicMeta({title: 'La guerra de los Cien Años: de Crécy a Castillon, capítulo a capítulo — El Árbol de Europa', description: '', path: '/es/historia/x'});
  assert.ok(len(story.title) <= TITLE_LIMIT, story.title);
  assert.ok(story.meta.some(([, key, value]) => key === 'og:title' && value === story.title));
  assert.equal(fitTitle({core: 'A', descriptor: 'b', brand: 'C'}), 'A: b | C');
});

test('8.3.4: los retratos y el logotipo llevan texto alternativo', () => {
  // The pages import Vite-only JSON, so the components are checked in their source.
  assert.match(read('src/features/public/publicShared.jsx'), /alt=\{`\$\{locale === 'en' \? 'Portrait of' : 'Retrato de'\} \$\{persona\.nombre\}`\} aria-hidden="true"/);
  assert.match(read('src/features/public/HomeDiscovery.jsx'), /alt=\{portraitAlt\(image, name, locale\)\}/);
  assert.doesNotMatch(read('src/components/SiteHeader.jsx'), /alt=""/);
  assert.doesNotMatch(read('src/features/public/publicShared.jsx'), /alt=""/);
  assert.doesNotMatch(read('src/features/public/HomeDiscovery.jsx'), /alt=""/);
});

test('8.3.4: la privacidad es HTML estático y el Desafío oculto no se indexa', () => {
  assert.match(read('src/features/public/PrivacyPage.jsx'), /export function privacyMeta/);
  assert.match(read('src/features/public/ssg-entry.jsx'), /export function renderPrivacy/);
  assert.match(read('scripts/generate/prerender-ssg.mjs'), /renderPrivacy\(locale,siteUrl\)/);
  assert.match(read('cloudflare/worker.js'), /isChallengePath\(new URL\(request\.url\)\.pathname\)\) headers\.set\('X-Robots-Tag', 'noindex, follow'\)/);
});
