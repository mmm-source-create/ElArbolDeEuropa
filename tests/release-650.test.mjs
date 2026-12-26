import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {addSavedView,cleanSavedViewHref,describeView,readSavedViews,removeSavedView,renameSavedView,sanitizeSavedViews,writeSavedViews,SAVED_VIEWS_KEY,SAVED_VIEWS_LIMIT} from '../src/features/atlas/savedViews.js';
import {clearLocalData} from '../src/features/settings/preferences.js';

const memory=()=>{const map=new Map();return {getItem:k=>map.has(k)?map.get(k):null,setItem:(k,v)=>map.set(k,String(v)),removeItem:k=>map.delete(k),map};};
const now=new Date('2026-12-02T12:00:00Z');

test('650: a saved view keeps only a same-site Atlas path and query',()=>{
 assert.equal(cleanSavedViewHref('http://localhost:5188/es/persona/carlos-v?atlas=1&anio=1530&dinastia=Habsburgo#x'),'/es/persona/carlos-v?atlas=1&anio=1530&dinastia=Habsburgo');
 assert.equal(cleanSavedViewHref('https://evil.example/en/?atlas=1'),'/en/?atlas=1');
 for(const bad of ['javascript:alert(1)','/fr/?atlas=1','//evil.example/x',42,null])assert.equal(cleanSavedViewHref(bad),null,String(bad));
});
test('650: views are named, newest first, and a repeated name replaces the old one',()=>{
 let views=addSavedView([],{name:'  Habsburgo   1530 ',href:'/es/?atlas=1&anio=1530',now,id:'a'});
 views=addSavedView(views,{name:'Tudor',href:'/es/?atlas=1&dinastia=Tudor',now,id:'b'});
 assert.deepEqual(views.map(v=>v.name),['Tudor','Habsburgo 1530']);
 views=addSavedView(views,{name:'habsburgo 1530',href:'/es/?atlas=1&anio=1540',now,id:'c'});
 assert.deepEqual(views.map(v=>[v.id,v.href]),[['c','/es/?atlas=1&anio=1540'],['b','/es/?atlas=1&dinastia=Tudor']]);
 assert.equal(renameSavedView(views,'b','Casa Tudor')[1].name,'Casa Tudor');
 assert.equal(renameSavedView(views,'b','   ')[1].name,'Tudor');
 assert.deepEqual(removeSavedView(views,'c').map(v=>v.id),['b']);
 assert.deepEqual(addSavedView(views,{name:'',href:'/es/?atlas=1',now}),views);
});
test('650: stored views survive a reload and bad entries are dropped',()=>{
 const storage=memory();
 writeSavedViews(storage,[{id:'a',name:'Uno',href:'/es/?atlas=1',savedAt:now.toISOString()},{id:'a',name:'Duplicado',href:'/es/?atlas=1'},{id:'b',name:'Fuera',href:'javascript:x'}]);
 assert.deepEqual(readSavedViews(storage).map(v=>v.name),['Uno']);
 storage.setItem(SAVED_VIEWS_KEY,'{roto');assert.deepEqual(readSavedViews(storage),[]);
 const many=Array.from({length:60},(_,i)=>({id:`v${i}`,name:`V${i}`,href:'/es/?atlas=1'}));
 assert.equal(sanitizeSavedViews(many).length,SAVED_VIEWS_LIMIT);
});
test('650: the summary under each view names year, people and filters',()=>{
 assert.equal(describeView({locale:'es',year:1530,people:109,filters:1,person:'Carlos V'}),'Año 1530 · Carlos V · 109 personas · 1 filtro');
 assert.equal(describeView({locale:'en',people:1}),'All years · 1 person');
});
test('650: clearing favourites in Settings also clears saved views',()=>{
 const storage=memory();storage.setItem(SAVED_VIEWS_KEY,'[]');storage.setItem('arbol-europa-favoritos-v1','[]');
 clearLocalData(storage,'favorites');assert.equal(storage.map.size,0);
});
test('650: the Atlas toolbar offers saved views and the year bar stays in view',()=>{
 assert.match(fs.readFileSync('src/features/atlas/view/AtlasToolbar.jsx','utf8'),/<SavedViewsMenu vm=\{vm\}/);
 const css=fs.readFileSync('src/features/atlas/view/atlas-workspace.css','utf8');
 assert.match(css,/\.atlas-toolbar\{position:sticky;top:var\(--atlas-header-offset,0px\)/);
 assert.match(css,/\.atlas-year-dock\{position:sticky;bottom:0/);
 assert.match(css,/\.workspace-grid>\.workspace-sidebar\{grid-area:auto;position:absolute/,'los filtros se abren sobre el árbol, no en una fila oculta');
 const view=fs.readFileSync('src/features/atlas/ExplorerView.jsx','utf8');
 for(const name of ['--atlas-toolbar-height','--atlas-dock-height'])assert(view.includes(`'${name}'`),name);
 assert(fs.existsSync('docs/reviews/6.5.0-atlas-discoverability.md'));
});
test('650: saved views never read window.localStorage outside a guard',()=>{
 const hook=fs.readFileSync('src/features/atlas/useSavedViews.js','utf8');
 assert.equal((hook.match(/window\.localStorage/g)||[]).length,1);
 assert.match(hook,/try \{ return typeof window === 'undefined' \? null : window\.localStorage; \}\s*catch \{ return null; \}/);
});
