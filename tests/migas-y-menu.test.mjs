import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import SiteHeader from '../src/components/SiteHeader.jsx';
import Breadcrumbs from '../src/components/Breadcrumbs.jsx';

const nav = (locale, pathname) => renderToStaticMarkup(React.createElement(SiteHeader, {locale, pathname, prerendered: true})).match(/<nav class="site-nav".*?<\/nav>/s)[0];

test('el menú superior enlaza los acontecimientos y los marca en el índice y en las fichas', () => {
  for (const [locale, label, index, page] of [['es', 'Acontecimientos', '/es/eventos', '/es/evento/paz-de-westfalia'], ['en', 'Events', '/en/events', '/en/event/peace-of-westphalia']]) {
    for (const path of [index, `${index}/`, page]) assert.match(nav(locale, path), new RegExp(`href="${index}" aria-current="page">${label}<`), path);
    assert.doesNotMatch(nav(locale, `/${locale}`), /aria-current/);
  }
});

test('todas las páginas usan el mismo componente de migas de pan', () => {
  const html = renderToStaticMarkup(React.createElement(Breadcrumbs, {items: [{label: 'Inicio', href: '/es'}, {label: 'Personas'}]}));
  assert.match(html, /aria-label="Migas de pan".*href="\/es".*aria-current="page">Personas</);
  const files = fs.readdirSync(new URL('../src/', import.meta.url), {recursive: true}).filter(file => /\.jsx$/.test(file) && !file.endsWith('Breadcrumbs.jsx'));
  for (const file of files) assert.doesNotMatch(fs.readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8'), /<nav className="[a-z-]*breadcrumbs"/, file);
});
