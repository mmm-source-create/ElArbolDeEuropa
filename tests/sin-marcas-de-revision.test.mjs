import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import EvidencePanel from '../src/components/EvidencePanel.jsx';
import EntityEvidence from '../src/components/ClaimLink.jsx';
import Institutions from '../src/components/Institutions.jsx';
import {citationText} from '../src/evidence/claimFormat.js';
import {reviewMarks} from '../scripts/lib/review-marks.mjs';

const claim = {id: 'c1', subject: {id: 'X'}, field: 'Nacimiento', value: '1500', interval: {from: 1500, to: 1500}, certainty: 'documented', reviewedAt: '2026-12-20', editor: 'Codex', sources: [{title: 'Archivo', url: 'https://example.org', locator: 'p. 7'}], alternatives: []};
const pending = {...claim, id: 'c2', certainty: 'pending', reviewedAt: null, editor: null, sources: []};

test('el lector no ve quién revisó un dato, cuándo ni en qué estado está la revisión', () => {
  for (const locale of ['es', 'en']) {
    const en = locale === 'en';
    for (const claims of [[claim], [claim, pending], [pending]]) {
      const html = renderToStaticMarkup(createElement(EvidencePanel, {person: {id: 'X', nombre: 'X'}, claims, locale}));
      assert.deepEqual(reviewMarks(html), []);
      assert.doesNotMatch(html, /Codex|2026-12-20/);
    }
    assert.deepEqual(reviewMarks(citationText(pending, 'X', locale)), []);
    for (const key of ['Habsburgo', 'Piast', 'Valois']) {
      const html = renderToStaticMarkup(createElement(EntityEvidence, {data: {key, eventEvidence: [{id: 'e', path: '/', name: 'E', year: 1500, text: 'T', source: {url: 'https://example.org', titulo: 'S', localizador: 'p. 1'}}]}, house: true, en}));
      assert.match(html, /evidence-arms-/);
      assert.deepEqual(reviewMarks(html), []);
      assert.doesNotMatch(html, /Codex|<time/);
    }
    const crown = renderToStaticMarkup(createElement(Institutions, {place: 'Bohemia', en}));
    assert.match(crown, /corona-gobierno/);
    assert.deepEqual(reviewMarks(crown), []);
  }
});

test('ningún componente pinta marcas de revisión y ningún dato lleva a una IA como editora', () => {
  const walk = dir => fs.readdirSync(dir, {withFileTypes: true}).flatMap(entry => entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]);
  for (const file of walk('src')) {
    if (!/\.(jsx?|json)$/.test(file)) continue;
    const text = fs.readFileSync(file, 'utf8');
    assert.doesNotMatch(text, /["']?editor["']?\s*:\s*["'](?:Codex|Claude|ChatGPT|OpenAI|Anthropic)/i, file);
    if (file.endsWith('.jsx')) {
      assert.doesNotMatch(text, /revisionPendiente|\.reviewedAt|(?:claim|revision)\.editor/, file);
      assert.deepEqual(reviewMarks(text.replace(/<|>/g, ' ')), [], file);
    }
  }
});

test('el detector reconoce las marcas y no confunde códices ni personas', () => {
  assert.equal(reviewMarks('<span>Documented · Partial review<!-- --> · Codex · <time>2026-12-20</time></span>').length, 2);
  assert.equal(reviewMarks('<p>Revisado el 2026-09-30 por El Árbol de Europa</p>').length, 1);
  assert.deepEqual(reviewMarks('<p>Codex Manesse · Claude of France · Codex Vallardi, 2484</p>'), []);
});
