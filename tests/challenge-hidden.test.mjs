import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import React from 'react';
import {renderToString} from 'react-dom/server';
import SiteHeader from '../src/components/SiteHeader.jsx';
import SiteFooter from '../src/components/SiteFooter.jsx';
import {CHALLENGE_PUBLIC, isChallengePath} from '../src/features/desafio/visibility.js';

// 7.15.2: el Desafío se oculta del sitio público mientras se pule.
test('el Desafío oculto no aparece en la cabecera ni en el pie', {skip: CHALLENGE_PUBLIC}, () => {
 for (const locale of ['es', 'en']) {
  const html = renderToString(React.createElement(React.Fragment, null, React.createElement(SiteHeader, {locale, pathname: `/${locale}/`}), React.createElement(SiteFooter, {locale})));
  assert.doesNotMatch(html, /href="\/(?:es\/desafio|en\/challenge)"/, locale);
 }
});

test('el Desafío oculto queda fuera del sitemap', {skip: CHALLENGE_PUBLIC}, () => {
 const source = readFileSync(new URL('../scripts/generate/generate-sitemap.mjs', import.meta.url), 'utf8');
 assert.match(source, /CHALLENGE_PUBLIC \? \["\/es\/desafio"\] : \[\]/);
 assert.match(source, /!isChallengePath\(p\)/);
 assert.ok(isChallengePath('/es/desafio') && isChallengePath('/en/challenge/') && !isChallengePath('/es/desafio/x'));
});
