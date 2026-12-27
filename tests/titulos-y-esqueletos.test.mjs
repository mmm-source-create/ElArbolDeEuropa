import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {JSDOM} from 'jsdom';
import {EVENTOS} from '../src/content/eventos/index.js';
import {readOpeningPage} from '../src/app/openingPage.js';
import ReadingSkeleton from '../src/features/stories/ReadingSkeleton.jsx';

test('no event repeats its year in brackets in the title: the date has its own place', () => {
  for (const event of EVENTOS) for (const locale of ['es', 'en']) assert.doesNotMatch(event[locale].nombre, /\(\d{3,4}/, event.id);
});

test('the placeholder keeps the title the reader already had in front', () => {
  const {document} = new JSDOM('<div id="root"><main><div class="public-person-hero"><h1>Carlos V</h1><div class="public-person-nickname">el César</div><div class="person-house">Habsburgo</div></div></main></div>').window;
  const page = readOpeningPage(document);
  assert.deepEqual([page.title, page.person.nickname, page.person.house], ['Carlos V', 'el César', 'Habsburgo']);
  assert.deepEqual(readOpeningPage(new JSDOM('<div id="root"></div>').window.document), {});
  for (const kind of ['story', 'person', 'entity-body', 'catalog', 'methodology']) {
    assert.match(renderToStaticMarkup(React.createElement(ReadingSkeleton, {kind, title: 'Carlos V'})), /<h1 class="known-title">Carlos V<\/h1>/, kind);
    assert.doesNotMatch(renderToStaticMarkup(React.createElement(ReadingSkeleton, {kind})), /<h1/, kind);
  }
});
