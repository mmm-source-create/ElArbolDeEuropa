import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {JSDOM} from 'jsdom';
import {STATIC_SCHEMA,staticRoute,validatePage,initialPageForLocation,readInitialPage,serializePage,parsePage} from '../src/features/public/staticData.js';
import {entityMeta,publicMeta} from '../src/features/public/publicMeta.js';
import {routesFromSitemap,assetGraph,assetsForStaticPage,makeStaticDocument} from '../scripts/lib/ssg-utils.mjs';
import {resolveHostingRoute} from '../cloudflare/routing.js';
import {auditDocument} from '../scripts/audits/audit-ssg.mjs';
import {person,dynasty,territory} from './fixtures/static-pages.mjs';
const shell='<!doctype html><html lang="es"><head><title>Portada</title><meta name="description" content="Inicio"><meta property="og:title" content="Portada"><link rel="canonical" href="https://example.org"><link rel="alternate" href="https://example.org"></head><body><div id="root"></div></body></html>';
const assets={css:['assets/ficha.css'],js:['assets/ficha.js']};
const sitemap=urls=>`<urlset>${urls.map(url=>`<url><loc>https://www.treeofeurope.eu${url}</loc></url>`).join('')}</urlset>`;
const htmlFor=page=>makeStaticDocument(shell,{html:`<h1>${page.data.nombre}</h1><a href="${page.path}?atlas=1">Atlas</a>`,meta:publicMeta(entityMeta(page.kind,page.data,page.slug))},page,assets);

test('6.3.0: las páginas estáticas no precargan sus módulos; la auditoría lo detecta',()=>{
 const html=htmlFor(person);
 assert.doesNotMatch(html,/rel="modulepreload"/);
 assert.deepEqual(auditDocument(html,person,assets),[]);
 const preloaded=html.replace('</head>','<link rel="modulepreload" href="/assets/ficha.js"></head>');
 assert(auditDocument(preloaded,person,assets).some(error=>error.includes('Precarga de módulos')));
});

test('SSG admite solo fichas públicas y conserva el escape hacia el Atlas',()=>{
 for(const page of [person,dynasty,territory]) {
  assert.equal(validatePage(page),true);
  assert.equal(initialPageForLocation(page,page.path+'/', '?ref=prueba'),page);
  assert.equal(initialPageForLocation(page,page.path,'?atlas=1&anio=1230'),null);
  assert.equal(initialPageForLocation(page,'/es/persona/otra'),null);
 }
 for(const url of ['/es/desafio','/en/persona/a','/es/persona/../../a','/es/personas/otra'])assert.equal(staticRoute(url),null);
 // 6.0.10: the Spanish home, its catalogues and the A–Z indexes are static too.
 for(const [url,slug] of [['/es/','inicio'],['/es','inicio'],['/es/personas','personas'],['/es/personas/indice','indice'],['/en/people/a-z','index-en']])assert.equal(staticRoute(url)?.slug,slug);
 for(const broken of [null,{}, {...person,schema:1},{...person,data:{...person.data,gobiernos:null}},{...person,slug:'otra'}])assert.equal(validatePage(broken),false);
});
test('el sitemap determina el alcance y rechaza duplicados y URLs ajenas',()=>{
 assert.equal(routesFromSitemap(sitemap([person.path,'/es/historia/a','/es/desafio',dynasty.path]),'https://www.treeofeurope.eu').length,3);
 for(const xml of [sitemap([person.path,person.path+'/']),sitemap([person.path+'?atlas=1']),sitemap([person.path]).replace('www.treeofeurope.eu','example.org'),'<urlset>',sitemap(['/es/desafio'])])assert.throws(()=>routesFromSitemap(xml,'https://www.treeofeurope.eu'));
});
test('los estilos y preloads recorren imports comunes, sin cargar el motor dinámico del Atlas',()=>{
 const manifest={ficha:{file:'ficha.js',css:['ficha.css'],imports:['shared'],dynamicImports:['atlas']},shared:{file:'shared.js',css:['shared.css'],imports:['ficha']},atlas:{file:'atlas.js'}};
 assert.deepEqual(assetGraph(manifest,'ficha'),{css:['ficha.css','shared.css'],js:['ficha.js','shared.js']});
 delete manifest.shared;assert.throws(()=>assetGraph(manifest,'ficha'),/manifest/);
});
test('cada tipo de ficha pública carga solo su módulo y las dependencias estáticas compartidas',()=>{
 const manifest={
  'src/features/public/PersonPage.jsx':{file:'persona.js',name:'PersonPage',src:'src/features/public/PersonPage.jsx',isDynamicEntry:true,css:['persona.css'],imports:['shared']},
  'src/features/public/DynastyPage.jsx':{file:'dynasty.js',name:'DynastyPage',src:'src/features/public/DynastyPage.jsx',isDynamicEntry:true,imports:['shared']},
  '_StoryPage-test.js':{file:'story.js',name:'StoryPage',imports:['shared']},
  shared:{file:'shared.js',css:['shared.css']},
  'src/features/public/StaticPublicPage.jsx':{file:'all-pages.js'},
 };
 assert.deepEqual(assetsForStaticPage(manifest,{kind:'persona'}),{css:['persona.css','shared.css'],js:['persona.js','shared.js']});
 assert.deepEqual(assetsForStaticPage(manifest,{kind:'dinastia'}),{css:['shared.css'],js:['dynasty.js','shared.js']});
 assert.deepEqual(assetsForStaticPage(manifest,{kind:'historia'}),{css:['shared.css'],js:['story.js','shared.js']});
 assert.throws(()=>assetsForStaticPage(manifest,{kind:'unknown'}),/Página sin módulo/);
});
test('el HTML contiene metadatos únicos, contenido y JSON seguro incluso con texto hostil',()=>{
 const page=structuredClone(person);page.data.biografia='</script><img src=x onerror=alert(1)> & $& \u2028 \u2029';
 const dom=new JSDOM(htmlFor(page),{url:'https://www.treeofeurope.eu'+page.path});
 const doc=dom.window.document;
 assert.equal(doc.querySelectorAll('title').length,1);
 assert.equal(doc.querySelectorAll('link[rel="canonical"]').length,1);
 assert.equal(doc.querySelectorAll('meta[name="description"]').length,1);
 assert.equal(doc.querySelector('meta[name="description"]').content,entityMeta('persona',page.data,page.slug).description);
 assert.equal(doc.querySelector('img'),null);
 assert.deepEqual(readInitialPage(doc,dom.window.location),page);
 assert.deepEqual(parsePage(serializePage(page)),page);
 assert.equal(doc.querySelector('link[rel="stylesheet"]').getAttribute('href'),'/assets/ficha.css');
 doc.getElementById('eade-initial-page').textContent='{';assert.equal(readInitialPage(doc,dom.window.location),null);
 dom.window.close();
 assert.throws(()=>makeStaticDocument('<head></head><div></div>',{},page,assets));
});
test('la página 404 estática conserva su contenido, idioma y no incluye datos de una ficha',()=>{
 const meta=publicMeta({title:'Error 404 — Esta rama no existe',description:'Página no encontrada.',path:'/es/404'});
 meta.meta.push(['name','robots','noindex,follow']);
 const html=makeStaticDocument(shell,{html:'<main><h1>Esta rama no existe</h1></main>',meta},null,assets);
 const dom=new JSDOM(html);
 assert.equal(dom.window.document.documentElement.lang,'es');
 assert.equal(dom.window.document.querySelector('meta[name="robots"]').content,'noindex,follow');
 assert.equal(dom.window.document.querySelector('#eade-initial-page'),null);
 assert.match(dom.window.document.querySelector('h1').textContent,/rama no existe/);
 dom.window.close();
});
test('el auditor detecta contenido de carga, CSS ausente, canonical falso y divergencia del JSON',()=>{
 const html=htmlFor(person);assert.deepEqual(auditDocument(html,person,assets),[]);
 for(const bad of [html.replace('<h1>Persona 1</h1>','Preparando ficha histórica…'),html.replace('/assets/ficha.css','/otro.css'),html.replace('rel="canonical"','rel="otro"'),html.replace(`"schema":${STATIC_SCHEMA}`,`"schema":${STATIC_SCHEMA+1}`)])assert.ok(auditDocument(bad,person,assets).length>0);
});
test('las reglas de alojamiento priorizan atlas=1 y preservan las rutas de historias y catálogos',async()=>{
 const {rewrites}=JSON.parse(await fs.readFile(new URL('../routes.json',import.meta.url)));
 const page=rewrites.findIndex(r=>r.destination==='/es/:kind/:slug/index.html');
 const atlas=rewrites.findIndex(r=>r.has?.some(x=>x.key==='atlas'&&x.value==='1'));
 assert.ok(atlas>=0&&atlas<page);
 assert.ok(rewrites.some(r=>r.source==='/es/historia/:slug'&&r.destination==='/index.html'));
 assert.ok(rewrites.some(r=>r.source.includes('desafio')&&r.destination==='/index.html'));
 assert.ok(!rewrites.some(r=>r.source==='/(.*)'));
});


test('Challenge server HTML includes lazy challenge styles without eagerly loading its code',()=>{
 const manifest={
  'src/features/english/EnglishChallengePage.jsx':{file:'english.js',css:['public.css']},
  'src/features/public/catalog/PeoplePage.jsx':{file:'people.js',css:['public.css']},
  'src/features/english/EnglishChallenge.jsx':{file:'challenge.js',css:['challenge.css'],imports:['base']},
  base:{file:'base.js',css:['app.css']},
 };
 assert.deepEqual(assetsForStaticPage(manifest,{kind:'english',slug:'challenge'}),{css:['public.css','challenge.css','app.css'],js:['english.js']});
 assert.deepEqual(assetsForStaticPage(manifest,{kind:'english',slug:'people'}),{css:['public.css'],js:['people.js']});
});

test('la variante española de Caterina Sforza redirige a la ficha de Catalina',()=>{
 const url=new URL('https://www.treeofeurope.eu/es/persona/caterina-sforza');
 assert.deepEqual(resolveHostingRoute(url),{redirect:'/es/persona/catalina-sforza',status:301});
});

test('la ficha territorial o dinástica inglesa solo toma los recursos de su entrada',()=>{
 const manifest={
  'src/features/public/catalog/PeoplePage.jsx':{file:'people.js',css:['all.css']},
  'src/features/english/EnglishTerritoryPage.jsx':{file:'territory.js',css:['territory.css']},
  'src/features/english/EnglishDynastyPage.jsx':{file:'dynasty.js',css:['dynasty.css']},
 };
 for(const [slug,name] of [['territory-bohemia','territory'],['dynasty-aldobrandini','dynasty']]){
  assert.deepEqual(assetsForStaticPage(manifest,{kind:'english',slug}),{css:[`${name}.css`],js:[`${name}.js`]});
 }
 assert.deepEqual(assetsForStaticPage(manifest,{kind:'english',slug:'people'}),{css:['all.css'],js:['people.js']});
});
