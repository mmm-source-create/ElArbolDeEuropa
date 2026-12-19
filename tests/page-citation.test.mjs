import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {pageReference,formatReference} from '../src/components/pageCitation.js';

for(const lang of ['es','en'])test('Canonical citation and reference exports '+lang,()=>{
 const path=lang==='en'?'/en/events/sample':'/es/eventos/ejemplo';
 const {window}=new JSDOM(`<link rel="canonical" href="${path}"><main><h1>Juana &amp; Felipe
 (1496)</h1></main>`,{url:'https://preview.example/alias?source=x#view'});
 const page=pageReference(window.document,lang,new Date(2026,0,2,23,59));
 assert.equal(page.url,'https://www.treeofeurope.eu'+path);
 assert.equal(page.accessed,'2026-01-02');
 assert.equal(page.title,'Juana & Felipe (1496)');
 assert.match(formatReference(page,'text'),lang==='en'?/Accessed 2 January 2026/:/Consultado el 2 de enero de 2026/);
 assert.ok(formatReference(page,'bib').includes('Juana \\& Felipe'));
 const ris=formatReference(page,'ris').split('\r\n');
 assert.ok(ris.includes('UR  - '+page.url));
 assert.ok(ris.includes('Y2  - 2026/01/02'));
 assert.ok(ris.includes('LA  - '+lang));
 window.close();
});
