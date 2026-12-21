import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {createElement} from 'react';
import {resolverRuta} from '../src/app/routing.js';
import {LABS, LAB_INDEX_PATHS, nearYearPage} from '../src/features/labs/labCatalog.js';
import {LAB_PATHS} from '../src/features/labs/MovingPolygonsLabBody.jsx';
import MovingPolygonsLabBody from '../src/features/labs/MovingPolygonsLabBody.jsx';
import {LAB2_PATHS} from '../src/features/labs/charlesVMapLab.js';
import {LabCard, LabStrip, YearPageLink} from '../src/features/labs/labShared.jsx';

test('el índice de laboratorios resuelve en ambos idiomas y Cloudflare lo sirve', () => {
  assert.deepEqual(resolverRuta('/es/laboratorio', ''), {locale: 'es', view: 'lab-index'});
  assert.deepEqual(resolverRuta('/en/lab/', ''), {locale: 'en', view: 'lab-index'});
  const source = fs.readFileSync('scripts/prepare-cloudflare.mjs', 'utf8');
  for (const route of Object.values(LAB_INDEX_PATHS)) assert.ok(source.includes(`'${route}'`), route);
});

test('el catálogo apunta a las rutas reales de cada laboratorio', () => {
  assert.deepEqual(LABS.find(l => l.key === 'mapas-animados').paths, LAB_PATHS);
  assert.deepEqual(LABS.find(l => l.key === 'ficha-carlos-v').paths, LAB2_PATHS);
  for (const lab of LABS) {
    assert.ok(lab.title.es && lab.title.en && lab.summary.es && lab.summary.en, lab.key);
    for (const t of lab.tests) assert.ok(['ok', 'pending'].includes(t.status) && t.es && t.en, t.es);
    for (const lang of ['es', 'en']) {
      const html = renderToStaticMarkup(createElement(LabCard, {lab, lang}));
      assert.match(html, new RegExp(`href="${lab.paths[lang]}"`));
    }
  }
});

test('los labs enlazan al índice, al otro idioma y a «Europa en <año>»', () => {
  for (const lang of ['es', 'en']) {
    const html = renderToStaticMarkup(createElement(MovingPolygonsLabBody, {locale: lang}));
    assert.match(html, new RegExp(`href="${LAB_INDEX_PATHS[lang]}"`));
    assert.match(html, lang === 'es' ? /href="\/es\/europa\/\d{4}"/ : /href="\/en\/europe\/\d{4}"/);
    assert.match(html, /class="lab-tests"/);
    const strip = renderToStaticMarkup(createElement(LabStrip, {lang, lab: LABS[1], note: 'x'}));
    assert.match(strip, new RegExp(`href="${LAB_INDEX_PATHS[lang]}"`));
    assert.match(strip, new RegExp(`href="${LAB2_PATHS[lang === 'en' ? 'es' : 'en']}"`));
    const year = renderToStaticMarkup(createElement(YearPageLink, {lang, year: 1519}));
    assert.match(year, lang === 'es' ? /href="\/es\/europa\/1500"[^>]*>.*Ver Europa en 1500/ : /href="\/en\/europe\/1500"[^>]*>.*See Europe in 1500/);
  }
  assert.equal(nearYearPage(5, 'es'), null);
  assert.equal(nearYearPage(1541, 'es').year, 1556);
  assert.equal(nearYearPage(1363, 'en').path, '/en/europe/1350');
});
