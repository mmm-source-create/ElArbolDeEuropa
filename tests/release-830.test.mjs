import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {V830_RECORDS} from '../src/content/v830/index.js';
import MANIFEST from '../src/content/v830/manifest.json' with {type:'json'};
import {personClaims} from '../src/evidence/claims.js';
import {RELEASE_830_REVIEWS} from '../src/evidence/release830Reviews.js';
import {biografiaExtensaPersona} from '../src/content/biografias-extensas.js';
import {TRANSLATED_PEOPLE} from '../src/features/english/translatedRoutes.js';
import {HISTORICAL_EVENTS} from '../src/data/historicalEvents.js';
import {validHistoricalEvent} from '../src/domain/time/historicalDates.js';
import {onThisDayDays} from '../src/domain/time/onThisDay.js';
import {textoBusquedaPersona} from '../src/domain/people/personLabels.js';
import {canonicalDynasty,dynastyAliasesFor} from '../src/data/dynastyAliases.js';
import {HOUSES_830,HOUSES_830_EN,CONNECTIONS_830,CONNECTIONS_830_EN} from '../src/content/dinastias/houses830.js';
import {PORTRAITS_830} from '../src/data/imagenesPersonas830.js';
import {PORTRAITS_830_EN} from '../src/features/english/portraits830.js';
import {escudoDe} from '../src/content/dinastias/escudos.js';
import {homeSearchResults} from '../src/features/public/homeSearch.js';
const people=new Map(PERSONAS.map(p=>[p.id,p]));
function ancestors(id){const result=new Set(),queue=[id];while(queue.length){const p=people.get(queue.pop());for(const x of [p?.padre,p?.madre])if(x&&!result.has(x)){result.add(x);queue.push(x);}}return result;}
test('8.3.0: Wolfgang connects upwards to Rupert and downwards to Philip Louis through both parents',()=>{
 for(const id of ['RUPERTOHRE','ISABELNUR','STEFANPALZSIMM','ANNAVELDENZ','LUDWIG1ZWEIB','JEANNECROYZWEIB','ALEXANDERZWEIB','MARGHOHENZWEIB','LUDWIG2ZWEIB','ELISABHESSEZWEIB'])assert(ancestors('WOLFGANGZWEIBNEUB').has(id),id);
 assert.equal(people.get('PHILIPLOUISNEUBURG').madre,'ANNAHESSEZWEIB');
 assert(ancestors('PHILIPLOUISNEUBURG').has('FELIPEHESSE'));
 assert(people.get('WOLFGANGZWEIBNEUB').conyuges.includes('ANNAHESSEZWEIB'));
 assert(people.get('WOLFGANGZWEIBNEUB').gobiernos.some(g=>g.territorio==='Palatinado-Zweibrücken'&&g.desde===1532&&g.hasta===1569));
});
test('8.3.0: Armagnac connects Louis IX, Berry, Navarre and Aragon without conflating Catherine of Nemours',()=>{
 for(const id of ['JOHN2ARM','JEANNEARMAGNACBERRY','MATAARMAGNAC','BERNARD7ARM','JOHN4ARM','JOHN5ARM'])assert(ancestors(id).has('LUIS9'),id);
 assert.equal(people.get('BERNARD7ARM').madre,'JEANNEPERIGORDARM');
 assert.equal(people.get('BONABERRYSAB').madre,'JEANNEARMAGNACBERRY');
 assert.equal(people.get('JOHN5ARM').madre,'ISABNAVARM');
 assert.notEqual(people.get('CATARMAGNACBORB').padre,'JOHN4ARM');
});
test('8.3.0: the Bohun co-heiresses reconnect to Edward I and Lancaster',()=>{
 assert.equal(people.get('MARIABOHUN').padre,'HUMPH7BOHUN');
 assert.equal(people.get('ELEANORBOHUN').madre,'JOANFITZALANBOHUN');
 for(const id of ['MARIABOHUN','ELEANORBOHUN','ENRIQ5ING'])assert(ancestors(id).has('EDUARDO1ING'),id);
 assert.equal(people.get('THOMASWOODSTOCK').padre,'EDUARDO3ING');
 assert(people.get('ELIZRHUDDLAN').conyuges.includes('JOHN1HOL'));
});
test('8.3.0: Habsburg, Cilli and Riario links distinguish children, spouses and namesakes',()=>{
 assert.equal(people.get('ISABLUX').madre,'BARBCEL');
 assert(ancestors('ISABLUX').has('HERMANN2CILLI'));
 for(const territory of ['Hungría','Croacia','Eslavonia']){const reigns=people.get('SEGIS1').gobiernos.filter(g=>g.territorio===territory);assert(reigns.some(g=>g.hasta===1395&&g.condicion==='corregente'));assert(reigns.some(g=>g.desde===1395&&g.condicion==='efectivo'));assert(!reigns.some(g=>g.hasta===1437&&g.condicion==='corregente'));}
 for(const id of ['ANAAUSTRIAMADRIGAL','JUANAAUSTRIANAP'])assert.equal(people.get(id).padre,'DONJUANAUST');
 assert.equal(people.get('JUANAAUSTRIANAP').madre,'DIANAFALANGOLA');
 assert.equal(people.get('DIANAFALANGOLA').nac,1556);
 assert.equal(people.get('DIANAFALANGOLA').muer,undefined);
 assert(!people.get('DONJUANAUST').conyuges?.length);
 for(const id of ['OTTAVIANORIARIO','CESARERIARIO']){assert.equal(people.get(id).padre,'GIROLAMORIARIO');assert.equal(people.get(id).madre,'CATASFOR');}
});
test('8.3.0: every new and expanded profile has matching chapters and individually located evidence',()=>{
 assert.equal(MANIFEST.new.length,35);assert.equal(MANIFEST.expanded.length,13);
 for(const [id,p] of Object.entries(V830_RECORDS)){
  assert(TRANSLATED_PEOPLE.some(x=>x.id===id),id);assert(p.summary&&p.resumen&&p.parts.length>=3,id);
  assert.equal(biografiaExtensaPersona(id).length,p.parts.length,id);
  for(const [title,titleEn,body,bodyEn] of p.parts)assert(title&&titleEn&&body.length>100&&bodyEn.length>100,id);
  for(const c of personClaims(people.get(id)))assert(c.certainty!=='pending'&&c.sources.every(s=>s.url&&s.locator&&s.locatorEn)&&c.sources.length,c.id);
 }
 for(const [id,review] of Object.entries(RELEASE_830_REVIEWS))assert(personClaims(people.get(id.split(':')[1])).some(c=>c.id===id)&&review.sources.length,id);
});
test('8.3.0: uncertainty survives precise dates and there are no duplicate Sigismund anniversaries',()=>{
 const events=HISTORICAL_EVENTS.filter(e=>e.seleccion==='8.3.0');assert.equal(events.length,98);
 for(const e of events)assert(validHistoricalEvent(e),e.id);
 const birth=people.get('DONJUANAUST').documentacion.fechas.nac;assert.equal(birth.certeza,'discutida');assert(birth.alternativas.some(d=>d.valor==='1545-02-24'));
 const john=events.find(e=>e.id==='key830-muer-john4arm').inicio;assert.equal(john.intervaloIncertidumbre.hasta.valor,'1451-05-12');
 assert.equal(people.get('MARGHOHENZWEIB').muer,1522);
 assert.equal(people.get('OTTAVIANORIARIO').muer,1523);
 for(const tipo of ['nacimiento','fallecimiento'])assert.equal(HISTORICAL_EVENTS.filter(e=>e.tipo===tipo&&e.personas[0]==='SEGIS1').length,1);
});
test('8.3.0: Stewart and Stuart find the same house and people in both display languages',()=>{
 for(const term of ['Stewart','Stuart'])assert.equal(canonicalDynasty(term),'Estuardo');
 for(const label of ['Estuardo','Stuart']){
  assert(dynastyAliasesFor(label).includes('Stewart'));
  assert.match(textoBusquedaPersona({nombre:'James',dinastia:label}),/Stewart/);
 }
});
test('8.3.0: house histories and all new family connections have both languages',()=>{
 for(const [key,h] of Object.entries(HOUSES_830)){
  const en=HOUSES_830_EN.find(x=>x.key===key);assert(en,key);
  for(const field of ['resumen','origen','trayectoria','legado'])assert(h[field],key);
  for(const field of ['summary','origin','history','legacy'])assert(en[field],key);
 }
 for(const c of CONNECTIONS_830)assert(CONNECTIONS_830_EN[c.id]?.texto&&c.fuentes.length,c.id);
 for(const key of ['Armagnac','Bohun'])assert(escudoDe(key),key);
});
test('8.3.0: real portrait files keep bilingual credits and explicit attribution qualifications',()=>{
 assert.equal(Object.keys(PORTRAITS_830).length,10);
 for(const [id,p] of Object.entries(PORTRAITS_830)){assert(existsSync('public'+p.archivo));assert(p.fuenteUrl&&p.derechosUrl&&PORTRAITS_830_EN[id]?.obra,id);}
 assert.match(PORTRAITS_830.ALEXANDERZWEIB.tipo,/posterior/);
 assert.match(PORTRAITS_830.JUANAAUSTRIANAP.autor,/Atribuido/);
 assert.match(PORTRAITS_830_EN.ANNAHESSEZWEIB.nota,/qualification/);
});

test('8.3.0: Riario succession and papal confirmation each appear once on their own date',()=>{
 const person=id=>people.has(id)?{es:{nombre:people.get(id).nombre,path:`/es/persona/${id}`},en:{nombre:id,path:`/en/person/${id}`}}:null;
 const days=onThisDayDays({personas:PERSONAS,eventos:HISTORICAL_EVENTS,person});
 for(const date of ['04-30','07-30']){
  const entries=days[date].filter(e=>e.id==='OTTAVIANORIARIO'&&e.y===1488);
  assert.equal(entries.length,1,date);
  assert.equal(entries[0].k,'acontecimiento');
  assert(entries[0].es.t&&entries[0].en.t);
 }
 assert.match(days['04-30'].find(e=>e.id==='OTTAVIANORIARIO'&&e.y===1488).es.t,/sucesi[oó]n/i);
 assert.match(days['07-30'].find(e=>e.id==='OTTAVIANORIARIO'&&e.y===1488).en.t,/confirm/i);
});

test('8.3.0: generated English search includes all new profiles and the Stewart house alias',()=>{
 const index=JSON.parse(readFileSync('public/catalogos/search-en.json')).items;
 const catalogue=JSON.parse(readFileSync('public/catalogos/people-en.json')).items;
 assert.equal(index.filter(p=>p.type==='person').length,PERSONAS.length);
 for(const id of MANIFEST.new){const p=catalogue.find(p=>p.id===id);assert(p&&index.some(x=>x.path===p.path),id);}
 assert(index.find(p=>p.path==='/en/dynasty/stuart').aliases.includes('Stewart'));
 assert(index.find(p=>p.path==='/en/person/charles-i-of-england').aliases.includes('Stewart'));
 for(const locale of ['es','en']){
  const items=JSON.parse(readFileSync(`public/catalogos/search-${locale}.json`)).items;
  const results=homeSearchResults(items,'Stewart');
  assert.equal(results[0].type,'dynasty',locale);
  assert.equal(results[0].path,locale==='en'?'/en/dynasty/stuart':'/es/dinastia/estuardo');
  assert(results.some(p=>p.type==='person'),locale);
 }
 assert.equal(homeSearchResults(index,'Charles I of England')[0].path,'/en/person/charles-i-of-england');
});
