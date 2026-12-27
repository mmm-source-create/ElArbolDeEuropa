import {STATIC_SCHEMA,parsePage,staticRoute} from '../src/features/public/staticData.js';
import test,{before,after} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {JSDOM} from 'jsdom';
import {act} from 'react';
import {build} from 'vite';
import {person,dynasty,territory,portraitFor} from './fixtures/static-pages.mjs';
import {makeStaticDocument} from '../scripts/lib/ssg-utils.mjs';
import {STORY_PROGRESS_KEY} from '../src/features/stories/storyModel.js';
const root=fileURLToPath(new URL('../',import.meta.url));
// Load the optional list before registering tests, so hooks cannot finish while it is still loading.
const realSample=process.env.EADE_SSG_SAMPLE?path.resolve(process.env.EADE_SSG_SAMPLE):null;
const realSamplePages=realSample?JSON.parse(await fs.readFile(path.join(realSample,'report.json'),'utf8')).pages:[];
const dom=new JSDOM('<!doctype html><html><head></head><body></body></html>',{url:'https://www.treeofeurope.eu/es/'});
for(const name of ['window','document','navigator','HTMLElement','HTMLInputElement','Event','MouseEvent','CustomEvent','MutationObserver'])Object.defineProperty(globalThis,name,{value:name==='window'?dom.window:dom.window[name],configurable:true,writable:true});
globalThis.IS_REACT_ACT_ENVIRONMENT=true;
dom.window.HTMLElement.prototype.scrollIntoView=function(){this.dataset.scrolled='true';};
let runtime,temp,publicCss,requests=[];
const originalFetch=globalThis.fetch;
before(async()=>{
 publicCss=await fs.readFile(path.join(root,'src/features/public/public.css'),'utf8');
 const nodeEnv=process.env.NODE_ENV;
 temp=await fs.mkdtemp(path.join(root,'.ssg-build-test-'));
 await build({root,configFile:false,publicDir:false,logLevel:'error',plugins:[{
  name:'fixture-generated-home',enforce:'pre',
  // Real HTML must hydrate against the same generated home statistics as the build.
  resolveId(id){if(!process.env.EADE_SSG_SAMPLE&&/generated\/(home|siteMeta)\.json$/.test(id))return '\0ssg-fixture:'+id+'.js';},
  load(id){if(id.startsWith('\0ssg-fixture:'))return 'export default {buildVersion:"test"};';},
 }],build:{ssr:'tests/fixtures/hydration-entry.jsx',outDir:temp,emptyOutDir:false,minify:false,rolldownOptions:{output:{entryFileNames:'entry.mjs'}}}});
 if(nodeEnv===undefined)delete process.env.NODE_ENV;else process.env.NODE_ENV=nodeEnv;
 runtime=await import(pathToFileURL(path.join(temp,'entry.mjs')).href);
});
after(async()=>{dom.window.close();globalThis.fetch=originalFetch;if(temp)await fs.rm(temp,{recursive:true,force:true});});

async function hydrated(page,check,{dismissed=false,hash='',html}={}) {
 const errors=[];requests=[];
 globalThis.fetch=async url=>{requests.push(url);throw new Error('La ficha SSG no debe descargar su JSON');};
 dom.reconfigure({url:'https://www.treeofeurope.eu'+page.path+hash});
 window.sessionStorage.clear();if(dismissed)window.sessionStorage.setItem('eade:screen-notice-dismissed','1');
 const rendered=runtime.renderPage(page);
 if(!html)html=makeStaticDocument('<!doctype html><html lang="es"><head><title>Inicio</title></head><body><div id="root"></div></body></html>',rendered,page,{css:[],js:[]});
 const parsed=new JSDOM(html);
 document.head.innerHTML=parsed.window.document.head.innerHTML;
 document.body.innerHTML=parsed.window.document.body.innerHTML;parsed.window.close();
 const style=document.createElement('style');style.textContent=publicCss;document.head.appendChild(style);
 // jsdom no ejecuta scripts de módulos. La preferencia se evalúa como en el head del documento.
 document.documentElement.removeAttribute('data-eade-screen-notice');
 if(dismissed)document.documentElement.dataset.eadeScreenNotice='dismissed';
 const container=document.getElementById('root'),heading=container.querySelector('h1'),first=container.firstElementChild;
 assert.equal(heading.textContent,page.data.nombre);
 const originalError=console.error;console.error=(...args)=>errors.push(args.map(String).join(' '));
 let app;
 try {
  await act(async()=>{app=runtime.hydratePage(container,page,{onRecoverableError:error=>errors.push(error.message)});});
  assert.equal(container.firstElementChild,first,'React no debe sustituir la ficha');
  assert.equal(container.querySelector('h1'),heading,'Debe conservarse el H1 del servidor');
  assert.equal(container.querySelector('.public-loading,.reading-skeleton,[role="alert"]'),null);
  assert.equal(document.querySelectorAll('link[rel="canonical"]').length,1);
  assert.equal(document.title,rendered.meta.title);
  assert.ok(container.querySelector('a[href*="?atlas=1"]'));
  await check?.(container);
  assert.deepEqual(requests,[],'Los datos iniciales evitan repetir fetch');
  assert.deepEqual(errors,[],'Sin avisos ni errores de hidratación');
 } finally {if(app)await act(async()=>app.unmount());console.error=originalError;}
}

test('la ficha personal conserva su HTML y permite cambiar de etapa de coronas',async()=>{
 await hydrated(person,async node=>{
  const atlas=node.querySelector('.public-person-actions .public-primary');
  assert.equal(window.getComputedStyle(atlas).color,'rgb(255, 248, 232)');
  const select=node.querySelector('.crown-year select'),before=node.querySelector('.crown-timeline h3').textContent;
  assert.ok(select.options.length>1);
  await act(async()=>{select.value=select.value==='0'?'1':'0';select.dispatchEvent(new window.Event('change',{bubbles:true}));});
  assert.notEqual(node.querySelector('.crown-timeline h3').textContent,before);
  assert.equal(node.querySelector('.site-nav [aria-current="page"]').textContent,'Personas');
 });
});
test('en el árbol de la ficha, tocar a una persona abre su tarjeta sin salir de la página y Escape la cierra',async()=>{
 const child={id:'H1',nombre:'Hija de prueba',slug:'hija-de-prueba',nac:1230,muer:1280,con:null,resumen:'Resumen de la hija.'};
 const data={...structuredClone(person.data),hijos:[child]};
 await hydrated({...person,data},async node=>{
  const link=node.querySelector('#familia a[href="/es/persona/hija-de-prueba"]');
  await act(async()=>link.click());
  const card=node.querySelector('.kin-card');
  assert.match(card.textContent,/Hija de prueba.*Resumen de la hija\..*Abrir su ficha.*Ver su familia/);
  assert.equal(card.querySelector('.public-primary').getAttribute('href'),'/es/persona/hija-de-prueba');
  await act(async()=>document.dispatchEvent(new window.KeyboardEvent('keydown',{key:'Escape'})));
  assert.equal(node.querySelector('.kin-card'),null);
  assert.equal(document.activeElement,link);
 });
});
test('la dinastía conserva el primer render y activa paginación, búsqueda y nombres alternativos',async()=>{
 const page=structuredClone(dynasty);page.data.miembros[39].aliases=['Nombre alternativo único'];
 await hydrated(page,async node=>{
  assert.equal(node.querySelectorAll('#miembros .hr-members a').length,12);
  await act(async()=>node.querySelector('#miembros .hr-more').click());
  assert.equal(node.querySelectorAll('#miembros .hr-members a').length,30);
  await act(async()=>node.querySelector('#miembros .hr-more').click());
  assert.equal(node.querySelector('#miembros .hr-more'),null);
  assert.equal(node.querySelectorAll('#miembros .hr-members a').length,40);
  const input=node.querySelector('input[aria-label="Buscar personas de esta casa"]');
  await act(async()=>{Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(input,'Nombre alternativo único');input.dispatchEvent(new window.Event('input',{bubbles:true}));});
  assert.equal(node.querySelectorAll('#miembros .hr-members a').length,1);
  assert.match(node.querySelector('#miembros .hr-members a').textContent,/Persona 40/);
  assert.equal(node.querySelector('.site-nav [aria-current="page"]').textContent,'Dinastías');
 });
});
test('Sucesión activa el filtro de pretensiones después de hidratar',async()=>{
 await hydrated(territory,async node=>{
  const count=()=>node.querySelector('.territory-succession-count').textContent;
  assert.match(count(),/1 mandatos/);
  await act(async()=>node.querySelector('.territory-succession-filter input').click());
  assert.match(count(),/2 mandatos/);
  assert.equal(node.querySelector('.site-nav [aria-current="page"]').textContent,'Territorios');
 });
});
test('las páginas de lectura no muestran el aviso del Atlas, con o sin preferencia de sesión',async()=>{
 await hydrated(person,node=>assert.equal(node.querySelector('.site-screen-notice'),null),{dismissed:true});
 await hydrated(person,node=>assert.equal(node.querySelector('.site-screen-notice'),null));
});
test('el enlace a una unión abre el desplegable tras la hidratación',async()=>{
 const page=structuredClone(territory);
 page.data.uniones=[{id:'prueba',titulo:'Unión de prueba',resumen:'Contexto',instituciones:'Instituciones propias',territorios:['Castilla','León'],etapas:[],fuentes:[]}];
 await hydrated(page,node=>{
  assert.equal(node.querySelector('#union-prueba').open,true);
  assert.equal(node.querySelector('#union-prueba').dataset.scrolled,'true');
 },{hash:'#union-prueba'});
});
test('sin datos iniciales la ficha dinámica sigue descargando y mostrando el JSON',async()=>{
 dom.reconfigure({url:'https://www.treeofeurope.eu'+dynasty.path});
 document.body.innerHTML='<div id="root"></div>';requests=[];
 globalThis.fetch=async url=>{requests.push(url);return {ok:true,text:async()=>JSON.stringify(dynasty.data)};};
 let app;
 try {
  await act(async()=>{app=runtime.mountDynamicDynasty(document.getElementById('root'),dynasty.slug);});
  assert.equal(document.querySelector('h1').textContent,dynasty.data.nombre);
  assert.ok(requests.some(url=>url.includes(`/dinastias-meta/${dynasty.slug}.json`)));
 } finally {if(app)await act(async()=>app.unmount());}
});
test('el catálogo inglés recupera el capítulo guardado sin sustituir el HTML inicial',async()=>{
 const page={schema:STATIC_SCHEMA,kind:'english',slug:'stories',chapter:null,path:'/en/stories',data:{type:'stories',slug:'stories',chapter:null,nombre:'Stories in English',path:'/en/stories',esPath:'/es/historias',description:'Guided reading',stories:[{id:'reading-test',nombre:'A story',path:'/en/story/a-story',pasos:6,disponible:true,subtitulo:'A guided story'}]}};
 window.localStorage.setItem(STORY_PROGRESS_KEY,JSON.stringify({'reading-test':{last:4,read:[1,4]}}));
 try {await hydrated(page,node=>{
  const actions=node.querySelectorAll('.story-entry-actions a');
  assert.equal(actions[0].textContent.trim(),'Go to chapter 4');
  assert.equal(actions[0].getAttribute('href'),'/en/story/a-story/chapter/4');
  assert.equal(new URL(actions[1].href).searchParams.get('paso'),'4');
  assert.equal(node.querySelector('.story-card-progress').getAttribute('aria-label'),'0 of 6 chapters finished, 2 opened');
 });} finally {window.localStorage.removeItem(STORY_PROGRESS_KEY);}
});
// Opcional: mismo contrato sobre la muestra real, generada después de Vite.
if(realSample) {
 for(const item of realSamplePages)test(`HTML real e hidratación: ${item.path}`,async()=>{
  const html=await fs.readFile(path.join(realSample,item.path.slice(1),'index.html'),'utf8');
  const document=new JSDOM(html);const page=parsePage(document.window.document.getElementById('eade-initial-page').textContent);document.window.close();
  await hydrated(page,undefined,{html});
 });
}


test('el capítulo conserva el HTML inicial y permite consultar una persona sin abandonar la lectura',async()=>{
 const page={schema:STATIC_SCHEMA,kind:'historia',slug:'historia-prueba',chapter:1,path:'/es/historia/historia-prueba/capitulo/1',data:{id:'story-test',slug:'historia-prueba',chapter:1,nombre:'Un primer capítulo',storyTitle:'Historia de prueba',descripcion:'Premisa',pasos:[{anio:1500,titulo:'Un primer capítulo',texto:'Texto del capítulo',personas:['A']}],protagonists:[{id:'A',nombre:'Persona A',slug:'persona-a',resumen:'Una ficha breve'}],fuentes:[]}};
 await hydrated(page,async node=>{
  assert.match(node.textContent,/Texto del capítulo/);
  const summary=node.querySelector('.story-people summary');
  await act(async()=>summary.click());
  assert.equal(summary.parentElement.open,true);
  assert.equal(window.location.pathname,page.path);
  assert.match(node.querySelector('.story-progress').textContent,/0 de 1 capítulos terminados/);
  const atlas=new URL(node.querySelector('article .public-primary').href);
  assert.equal(atlas.searchParams.get('regreso'),page.path);
  assert.equal(atlas.searchParams.get('seleccion'),'A');
 });
});

test('el capítulo inglés se hidrata y conserva idioma, progreso y regreso equivalente',async()=>{
 const path='/en/story/burgundy-the-kingdom-that-never-was/chapter/1',esPath='/es/historia/borgona-el-reino-que-no-fue/capitulo/1';
 const page={schema:STATIC_SCHEMA,kind:'english',slug:'story-burgundy-the-kingdom-that-never-was',chapter:1,path,data:{id:'english-test',slug:'story-burgundy-the-kingdom-that-never-was',chapter:1,path,esPath,type:'story',storyPath:'/en/story/burgundy-the-kingdom-that-never-was',nombre:'First chapter',title:'Burgundy',description:'A story',period:'1363–1506',pasos:[{anio:1363,titulo:'First chapter',texto:'Chapter text',personas:['A']}],protagonists:[{id:'A',nombre:'Person A',slug:'person-a',summary:null}],fuentes:[]}};
 await hydrated(page,node=>{
  assert.equal(document.documentElement.lang,'en');
  assert.equal(node.querySelector('.site-language a').getAttribute('href'),esPath);
  assert.match(node.querySelector('.story-progress').textContent,/0 of 1 chapters finished/);
  assert.equal(new URL(node.querySelector('article .public-primary').href).searchParams.get('regreso'),path);
  assert.match(node.querySelector('.story-people').textContent,/translation of this profile is not yet available/);
 });
});

test('la ficha inglesa comparte el retrato, cabecera y relaciones de la española sin presentar notas originales como traducciones',async()=>{
 const path='/en/person/isabella-i-of-castile';
 const page={schema:STATIC_SCHEMA,kind:'english',slug:'person-isabella-i-of-castile',chapter:null,path,data:{...structuredClone(person.data),retrato:portraitFor('ISAB1CAST'),chapter:null,id:'ISAB1CAST',slug:'person-isabella-i-of-castile',path,esPath:'/es/persona/isabel-i-de-castilla',type:'person',nombre:'Isabella I of Castile',role:'Queen of Castile',summary:'A translated short profile.',description:'A translated short profile.',padres:[{id:'P2',nombre:'A documented parent',slug:'persona-2'}]}};
 await hydrated(page,node=>{
  assert.equal(document.documentElement.lang,'en');
  assert.ok(node.querySelector('.public-person-hero .public-portrait img'));
  assert.match(node.querySelector('.public-person-hero-copy').textContent,/A translated short profile/);
  assert.ok(node.querySelector('#datos dl'));
  assert.match(node.querySelector('#familia .kin-parents').textContent,/A documented parent · ES/);
  assert.equal(node.querySelector('#familia .kin-parents a').getAttribute('href'),'/es/persona/persona-2');
  const original=node.querySelector('.public-original-content');assert.ok(original);assert.equal(original.open,false);assert.ok(original.querySelector('[lang="es"]'));
  assert.equal(new URL(node.querySelector('.public-person-actions .public-primary').href).searchParams.get('familia'),'ISAB1CAST');
 });
});

test('una ficha inglesa de territorio o dinastía conserva el HTML e hidrata sus controles',async()=>{
 for(const [path,control] of [
  ['/en/territory/bohemia','#succession input[type="checkbox"]'],
  ['/en/dynasty/aldobrandini','#members input[type="search"]'],
 ]){
  const route=staticRoute(path);
  const data=JSON.parse(await fs.readFile(new URL('../public/english-meta/'+route.slug+'.json',import.meta.url),'utf8'));
  await hydrated({schema:STATIC_SCHEMA,...route,data},node=>{
   assert.ok(node.querySelector(control),path);
  });
 }
});

test('el acceso al tema y Configuración comparten la preferencia y respetan los demás ajustes', async () => {
  const key = 'eade.preferences.v1';
  const original = {theme: 'light', textSize: 'large', motion: 'reduce', treeView: 'list'};
  window.localStorage.setItem(key, JSON.stringify(original));
  document.documentElement.dataset.eadeTheme = 'light';
  try {
    await hydrated(person, async node => {
      const shortcut = node.querySelector('.site-theme-toggle');
      assert.equal(shortcut.getAttribute('aria-label'), 'Cambiar al modo oscuro');
      await act(async () => shortcut.click());
      assert.equal(document.documentElement.dataset.eadeTheme, 'dark');
      assert.equal(shortcut.getAttribute('aria-label'), 'Cambiar al modo claro');
      assert.deepEqual(JSON.parse(window.localStorage.getItem(key)), {...original, theme: 'dark'});
      await act(async () => node.querySelector('.settings-trigger').click());
      // The theme only has the button in the header; the panel starts with the size of the text.
      const text = node.querySelector('.settings-field select');
      assert.equal(text.value, 'large');
      await act(async () => {
        text.value = 'normal';
        text.dispatchEvent(new window.Event('change', {bubbles: true}));
      });
      assert.deepEqual(JSON.parse(window.localStorage.getItem(key)), {...original, theme: 'dark', textSize: 'normal'});
      await act(async () => {
        text.value = 'large';
        text.dispatchEvent(new window.Event('change', {bubbles: true}));
      });
      await act(async () => shortcut.click());
      assert.equal(shortcut.getAttribute('aria-label'), 'Cambiar al modo oscuro');
      assert.deepEqual(JSON.parse(window.localStorage.getItem(key)), original);
    });
  } finally {
    window.localStorage.removeItem(key);
    for (const name of ['eadeTheme','eadeTextSize','eadeMotion','eadeTreeView']) delete document.documentElement.dataset[name];
  }
});
