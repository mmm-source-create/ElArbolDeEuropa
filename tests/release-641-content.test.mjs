import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import PEOPLE from '../src/content/v641/people.json' with {type:'json'};
import HOUSES from '../src/content/v641/houses.json' with {type:'json'};
import PENDING from '../scripts/research/release641/portraits-pending.json' with {type:'json'};
import {PERSONAS} from '../src/data/personas.js';
import {V607_BIOGRAPHIES,V607_PERSON_CONTENT} from '../src/content/v607People.js';
import {COMPLETE_ENGLISH_PROFILES} from '../src/features/english/fullProfiles.js';
import {HISTORIA_DINASTIAS} from '../src/content/dinastias/index.js';
import {ENGLISH_DYNASTIES} from '../src/features/english/entityTranslations.js';
import {englishPaths,TRANSLATED_PEOPLE} from '../src/features/english/translatedRoutes.js';
import {canonicalDynasty,canonicalDynastySlug} from '../src/data/dynastyAliases.js';
import {PORTRAITS_641} from '../src/data/imagenesPersonas641.js';
import {PORTRAITS_641_EN} from '../src/features/english/portraits641.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {IMAGE_VARIANTS} from '../src/data/imageVariants.js';
import {RELEASE_641_REVIEWS} from '../src/evidence/release641Reviews.js';
import {personClaims} from '../src/evidence/claims.js';
import {sourcesForPerson} from '../src/content/sources.js';
import {applyEnglishPersonPresentation,englishNote} from '../src/features/english/v6/atlasPresentation.js';
const by=new Map(PERSONAS.map(p=>[p.id,p]));

test('6.4.1 publishes 51 doges and 16 margraves with bilingual summaries, chapters and routes',()=>{
 assert.equal(Object.keys(PEOPLE).length,67);
 assert.equal(Object.values(PEOPLE).filter(p=>p.role==='Doge of Venice').length,51);
 for(const [id,r] of Object.entries(PEOPLE)){
  assert(by.has(id),id);assert.equal(V607_PERSON_CONTENT[id].resumen,r.resumen,id);
  assert.equal(V607_BIOGRAPHIES[id].length,3,id);
  assert.equal(COMPLETE_ENGLISH_PROFILES[id].summary,r.summary,id);
  assert.equal(COMPLETE_ENGLISH_PROFILES[id].sections.length,3,id);
  for(const ref of r.refs)assert(sourcesForPerson(id).some(s=>s.url===ref.url),id+' bibliography');
  assert(TRANSLATED_PEOPLE.some(p=>p.id===id),id+' route');
 }
});

test('the Venetian family histories have bilingual text and a single canonical Cornaro family',()=>{
 assert.equal(Object.keys(HOUSES).length,23);
 for(const [key,r]of Object.entries(HOUSES)){
  const es=HISTORIA_DINASTIAS[key],en=ENGLISH_DYNASTIES.find(h=>h.key===key);assert(es&&en,key);
  assert.equal(es.resumen,r.es[0],key);assert.equal(en.summary,r.en[0],key);
  for(const text of [es.origen,es.trayectoria,es.legado,en.origin,en.history,en.legacy])assert(text.length>60,key);
  assert.equal(englishPaths().filter(path=>path===`/en/dynasty/${en.en}`).length,1,key);
 }
 for(const id of ['MARCO_CORNER_DOGE','GIOVANNI_CORNER_I_DOGE','FRANCESCO_CORNER_DOGE','GIOVANNI_CORNER_II_DOGE','CATERINACORNARO'])assert.equal(by.get(id).dinastia,'Cornaro',id);
 assert.equal(canonicalDynasty('Corner'),'Cornaro');assert.equal(canonicalDynastySlug('corner'),'cornaro');
});

test('every new reviewed claim exists and has a specific bilingual source locator',()=>{
 const claims=new Set(PERSONAS.flatMap(p=>personClaims(p).map(c=>c.id)));
 assert.equal(Object.keys(RELEASE_641_REVIEWS).length,214);
 for(const [id,r] of Object.entries(RELEASE_641_REVIEWS)){
  assert(claims.has(id),id);
  assert(r.sources.length&&r.sources.every(s=>s.locator&&s.locatorEn&&s.url.startsWith('https://')),id);
 }
 for(const id of ['LUIS5BAV','LUIS6BAV','OTTO7BAV','CARLOS4','WEN4LUX','SEGIS1','JOBSTMOR'])assert(sourcesForPerson(id).some(s=>/Biographie|Medieval Genealogy/.test(s.titulo)),id+' mandate bibliography');
});

test('uncertain dates and non-effective authority retain their qualifications',()=>{
 assert(by.get('OTTO6BRAND').nacAprox);
 assert.equal(RELEASE_641_REVIEWS['person:OTTO6BRAND:birth'].certainty,'approximate');
 assert.equal(RELEASE_641_REVIEWS['person:OTTO6BRAND:birth'].sources.length,2);
 for(const id of ['ALB2BRAND','OTTO3BRAND','ENRIQUE1BRAND','ENRIQUE2BRAND'])assert(by.get(id).documentacion.notas.length,id);
 assert.equal(by.get('ENRIQUE2BRAND').gobiernos[0].condicion,'pretensión');
 assert.equal(by.get('CARLOS4').gobiernos.find(g=>g.territorio==='Brandeburgo').condicion,'regencia');
 assert.equal(by.get('WALDEMARBRAND').gobiernos[0].condicion,'corregente');
});

test('identified images have local variants and translated artwork credits; missing likenesses stay explicit',()=>{
 assert.equal(Object.keys(PORTRAITS_641).length,60);assert.equal(Object.keys(PENDING).length,7);
 for(const [id,p] of Object.entries(PORTRAITS_641)){
  assert.equal(IMAGENES_PERSONAS[id].archivo,p.archivo,id);
  assert(fs.existsSync(new URL('../public'+p.archivo,import.meta.url)),id);
  assert(IMAGE_VARIANTS[p.archivo]?.variants.length,id+' responsive image');
  assert(p.fuenteUrl.startsWith('https://commons.wikimedia.org/wiki/File:')&&p.derechosUrl&&p.autor&&p.fecha,id);
  assert(PORTRAITS_641_EN[id]?.obra&&PORTRAITS_641_EN[id]?.tipo,id);
 }
 for(const id of Object.keys(PENDING))assert(!PORTRAITS_641[id]&&by.has(id),id);
 assert.equal(PORTRAITS_641.MARINO_FALIER_DOGE.fecha,'1883');
 assert.match(PORTRAITS_641_EN.NICOLO_DONA_DOGE.autor,/attributed to Odoardo Fialetti/);
 assert.match(PORTRAITS_641_EN.JUAN1BRAND.obra,/John I and Otto III/);
});

test('all new documentary and government notes are available in English',()=>{
 for(const p of applyEnglishPersonPresentation(structuredClone(PERSONAS.filter(p=>PEOPLE[p.id])))){
  assert.equal(p.role,PEOPLE[p.id].role,p.id);
  for(const note of [...(p.documentacion?.notas||[]).map(n=>n.texto),...(p.gobiernos||[]).map(g=>g.nota).filter(Boolean)])assert.notEqual(englishNote(note),note,p.id+' '+note);
 }
});
