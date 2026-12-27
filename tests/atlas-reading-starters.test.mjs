import {treeSvg} from '../src/features/connections/treeExport.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import fs from 'node:fs';
import {KNOWN_IDS,KNOWN_PEOPLE} from '../src/content/knownPeople.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {catalogStoryAtlasUrl} from '../src/features/stories/storyModel.js';
import {resolveStoryNavigation} from '../src/features/atlas/storyNavigation.js';
import {HISTORIAS} from '../src/data/historias.js';
import {TREE_BOX_W,TREE_BOX_H} from '../src/domain/genealogy/treeMetrics.js';
import {selectionLayout} from '../src/features/connections/selectionLayout.js';

test('las personas más conocidas existen, tienen retrato y frase ES/EN y salen en las dos portadas',()=>{
 const byId=new Map(PERSONAS.map(p=>[p.id,p]));
 const home=JSON.parse(fs.readFileSync('src/generated/home.json','utf8')),english=JSON.parse(fs.readFileSync('public/english-meta/home.json','utf8'));
 assert.equal(KNOWN_IDS.length,6);assert.equal(new Set(KNOWN_PEOPLE.map(p=>p.id)).size,15);
 for(const {id,es,en} of KNOWN_PEOPLE){
  assert.ok(byId.has(id)&&IMAGENES_PERSONAS[id]&&es&&en,id);
  for(const list of [home.personasDestacadas,english.people])assert.ok(list.some(p=>p.id===id),id);
 }
});
test('las frases de esas personas coinciden con el árbol',()=>{
 const p=Object.fromEntries(PERSONAS.map(person=>[person.id,person]));
 assert.equal(p[p.CARLOS5.madre].madre,'ISAB1CAST');
 assert.ok(p.ENRIQ8ING.conyuges.some(id=>p[id]?.madre==='ISAB1CAST'));
 assert.equal(p.ISABEL1ING.padre,'ENRIQ8ING');assert.equal(p.ISABEL1ING.madre,'ANABOLENA');
 assert.equal(p[p[p[p.LUIS14FRA.madre].padre].padre].padre,'CARLOS5');
 assert.equal(p.FEL2ESP.padre,'CARLOS5');assert.equal(p.FEL2ESP.conyuges.length,4);assert.equal(p.LORENZOMEDICI.id,p[PERSONAS.find(x=>x.nombre==='León X').id].padre);
 assert.equal(p[p.FED2HOH.padre].padre,PERSONAS.find(x=>x.nombre==='Federico I del Sacro Imperio').id);assert.equal(PERSONAS.find(x=>x.nombre==='Jacobo I de Inglaterra').madre,'MARIAESTUARDO');
 assert.equal(p.MARIAANTONIETA.madre,'MARIATERESAHAB');assert.ok(p.MARIAANTONIETA.conyuges.includes('LUIS16FRA'));
});
test('quien ya reinaba con su predecesor empieza a gobernar solo el año en que este muere',()=>{
 const start=(id,territory)=>PERSONAS.find(p=>p.id===id).gobiernos.find(g=>g.territorio===territory&&g.condicion==='efectivo').desde;
 for(const [id,territory,year] of [['MAXIM1','Alemania',1493],['WEN4LUX','Alemania',1378],['MAXIM2','Hungría',1564],['RODOLFO2HRE','Bohemia',1576],['FERN3HRE','Alemania',1637],['LEOP1HRE','Hungría',1657],['JOSE1HRE','Alemania',1705],['SEGIS2JAG','Lituania',1548]])
  assert.equal(start(id,territory),year,id);
});
test('el catálogo entra en árbol y mapa con el capítulo guardado y su regreso ES/EN',()=>{
 for(const [locale,path] of [['es','/es/historia/borgona-el-reino-que-no-fue'],['en','/en/story/burgundy-the-kingdom-that-never-was']]){
  const story=HISTORIAS.find(s=>s.id==='borgona');
  const url=new URL(catalogStoryAtlasUrl({...story,path},2,locale),'https://example.test');
  const nav=resolveStoryNavigation(url.pathname,url.search,HISTORIAS);
  assert.equal(nav.story.id,story.id);assert.equal(nav.index,1);assert.equal(nav.returnPath,`${path}/${locale==='en'?'chapter':'capitulo'}/2`);assert.equal(url.searchParams.get('vista'),'ambos');
  assert.ok(nav.ids.length); // Full story content is resolved in the Atlas.
 }
});
test('Conectar comparte las dimensiones de las tarjetas del árbol',()=>{
 const p=selectionLayout(['A','B'],{},{A:{nac:1200},B:{nac:1230}},[{from:'A',to:'B',type:'sangre'}]).positions;
 assert.equal(p.A.w,TREE_BOX_W);assert.equal(p.A.h,TREE_BOX_H);assert.equal(p.B.row,p.A.row+1);
});

test('las familias irlandesas también exportan su banda de color con un trazo SVG válido',()=>{
 const scene=treeSvg({people:[{id:'IRISH',nombre:'Hugh O’Neill',dinastia:'O’Neill',titulo:'Conde',nac:1550,muer:1616,reinos:['Tír Eoghain']}],edges:[]});
 for(const [,stroke] of scene.svg.matchAll(/\bstroke="([^"]*)"/g))assert.match(stroke,/^#[0-9a-f]{6}$/i);
});
