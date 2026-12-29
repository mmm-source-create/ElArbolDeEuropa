import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {applyEnglishPersonPresentation,englishNote} from '../src/features/english/v6/atlasPresentation.js';
import {PERSONAS} from '../src/data/personas.js';
import PEOPLE from '../src/content/v6311/people.json' with {type:'json'};
import HOUSES from '../src/content/v6311/houses.json' with {type:'json'};
import {V607_BIOGRAPHIES,V607_PERSON_CONTENT} from '../src/content/v607People.js';
import {COMPLETE_ENGLISH_PROFILES} from '../src/features/english/fullProfiles.js';
import {HISTORIA_DINASTIAS} from '../src/content/dinastias/index.js';
import {ENGLISH_DYNASTIES} from '../src/features/english/entityTranslations.js';
import {englishPaths,TRANSLATED_PEOPLE} from '../src/features/english/translatedRoutes.js';
import {translatedEquivalent} from '../src/features/english/routes.js';
import {PORTRAITS_6311} from '../src/data/imagenesPersonas6311.js';
import {PORTRAITS_6311_EN} from '../src/features/english/portraits6311.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {RELEASE_6311_REVIEWS} from '../src/evidence/release6311Reviews.js';
import {sourcesForPerson} from '../src/content/sources.js';
import {resolveHostingRoute} from '../cloudflare/routing.js';
const by=new Map(PERSONAS.map(p=>[p.id,p]));
test('new rulers publish complete bilingual profiles with chapters, specific bibliography and reachable routes',()=>{
 assert.equal(Object.keys(PEOPLE).length,69);
 for(const [id,r]of Object.entries(PEOPLE)){
  assert(by.has(id),id);assert.equal(V607_PERSON_CONTENT[id].resumen,r.resumen,id);
  assert.equal(V607_BIOGRAPHIES[id].length,3,id);assert.equal(COMPLETE_ENGLISH_PROFILES[id].summary,r.summary,id);
  assert.equal(COMPLETE_ENGLISH_PROFILES[id].sections.length,3,id);
  assert(r.refs.every(ref=>sourcesForPerson(id).some(s=>s.url===ref.url)),id+' registered bibliography');
  assert(TRANSLATED_PEOPLE.some(p=>p.id===id),id+' English route');
 }
});
test('the selected house histories are complete in both languages and have one public route each',()=>{
 assert.equal(Object.keys(HOUSES).length,19);
 for(const [key,r]of Object.entries(HOUSES)){
  const es=HISTORIA_DINASTIAS[key],en=ENGLISH_DYNASTIES.find(h=>h.key===key);assert(es&&en,key);
  assert.equal(es.resumen,r.es[0],key);assert.equal(en.summary,r.en[0],key);
  for(const p of ['origen','trayectoria','legado'])assert(es[p]?.length>60,key+' '+p);
  for(const p of ['origin','history','legacy'])assert(en[p]?.length>60,key+' '+p);
  assert.equal(englishPaths().filter(path=>path===`/en/dynasty/${en.en}`).length,1,key);
 }
});
test('portrait files and bilingual credits accompany the selected works',()=>{
 assert(Object.keys(PORTRAITS_6311).length>=50);
 for(const [id,p]of Object.entries(PORTRAITS_6311)){
  assert.equal(IMAGENES_PERSONAS[id].archivo,p.archivo,id);
  assert(fs.existsSync(new URL('../public'+p.archivo,import.meta.url)),id);
  assert(p.fuenteUrl?.startsWith('https://')&&p.derechosUrl&&p.autor&&p.fecha,id);
  assert(PORTRAITS_6311_EN[id]?.obra&&PORTRAITS_6311_EN[id]?.tipo,id);
 }
});
test('individual evidence keeps approximate dates and inferred government windows explicit',()=>{
 for(const [key,r]of Object.entries(RELEASE_6311_REVIEWS)){
  assert(r.sources.length&&r.sources.every(s=>s.locator&&s.locatorEn&&s.url.startsWith('https://')),key);
 }
 for(const id of ['MATEO1LORENA','MATEO2LORENA','ALBERICO1CYBO','BERTRANDAQUILEIA','OSTASIO3POLENTA'])assert.equal(RELEASE_6311_REVIEWS[`person:${id}:birth`].certainty,'approximate',id);
 assert.equal(RELEASE_6311_REVIEWS['person:RENATO2LORENA:government:Bar:1480:1508:Duque'].certainty,'inferred');
 assert.equal(by.get('CLAUDIOLANDI').gobiernos[0].desde,1563);
 assert.equal(by.get('FERRY1LORENA').gobiernos[0].condicion,'rival');
});
test('the corrected Galicia-Volhynia URL redirects once with 301 and switches language to the existing Spanish page',()=>{
 const old=resolveHostingRoute(new URL('https://www.treeofeurope.eu/en/territory/galicia-volinia'));
 assert.deepEqual(old,{redirect:'/en/territory/galicia-volhynia',status:301});
 assert(!resolveHostingRoute(new URL('https://www.treeofeurope.eu'+old.redirect)).redirect);
 assert.equal(translatedEquivalent(old.redirect,'es'),'/es/territorio/galicia-volinia');
 assert.equal(translatedEquivalent('/es/territorio/galicia-volinia','en'),old.redirect);
 assert.equal(englishPaths().filter(p=>p===old.redirect).length,1);
});

test('new documentary and government notes have English presentation text',()=>{
 const people=applyEnglishPersonPresentation(structuredClone(PERSONAS.filter(p=>PEOPLE[p.id])));
 for(const p of people){
  assert.equal(p.role,PEOPLE[p.id].role,p.id);
  for(const n of [...(p.documentacion?.notas||[]).map(n=>n.texto),...(p.gobiernos||[]).map(g=>g.nota).filter(Boolean)])assert.notEqual(englishNote(n),n,p.id+' '+n);
 }
});
