import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {V7100_RECORDS} from '../src/content/v7100/index.js';
import {RELEASE_7100_REVIEWS} from '../src/evidence/release7100Reviews.js';
import {personClaims} from '../src/evidence/claims.js';
import {HISTORICAL_EVENTS} from '../src/data/historicalEvents.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {PORTRAITS_7100} from '../src/data/imagenesPersonas7100.js';
import {PORTRAITS_7100_EN} from '../src/features/english/portraits7100.js';
import {TRANSLATED_PEOPLE} from '../src/features/english/translatedRoutes.js';
const byId=new Map(PERSONAS.map(p=>[p.id,p]));
function ancestors(id){const seen=new Set(),queue=[id];while(queue.length){const p=byId.get(queue.pop());for(const parent of [p?.padre,p?.madre])if(parent&&!seen.has(parent)){seen.add(parent);queue.push(parent);}}return seen;}
test('7.10.0: existing Luxembourg branches reach Ermesinde and Charles IV',()=>{
 for(const id of ['ENRIQ7','CARLOS4','SEGIS1','PHILIPPALUXAVES'])assert(ancestors(id).has('ERMESINDALUX'),id);
 assert(ancestors('ISABELGORLITZ').has('CARLOS4'));
 assert(ancestors('ISABELGORLITZ').has('ALBERTOSUE'));
 assert(byId.get('ISABELGORLITZ').conyuges.includes('ANTONBRAB'));
 assert(byId.get('ANTONBRAB').conyuges.includes('ISABELGORLITZ'));
});
test('7.10.0: Danish and Gottorp rulers reconnect with their documented families',()=>{
 assert(ancestors('CHRISTIAN8DEN').has('FRED5DEN'));
 assert(ancestors('CHRISTIAN8DEN').has('JULIANAMARIABRUN'));
 assert(ancestors('PETERFRLOLD').has('CHRISTIANAUGUSTEUTIN'));
 assert(ancestors('PETERFRLOLD').has('ALBERTINABADEN'));
 assert(byId.get('PETERFRLOLD').conyuges.includes('FRIEDERIKEWURTTOLD'));
 assert.equal(byId.get('FRIEDERIKEWURTTOLD').padre,byId.get('SOPHIADOROTHEAWURTT').padre);
 const claim=personClaims(byId.get('CHRISTIAN8DEN')).find(c=>c.id==='person:CHRISTIAN8DEN:father');
 assert.equal(claim.certainty,'disputed');assert.match(claim.note,/dinástico/);assert.match(claim.noteEn,/dynastic/);
});
test('7.10.0: every added claim is located, and every full profile has both language routes',()=>{
 for(const [id,p] of Object.entries(V7100_RECORDS)){
  assert(byId.has(id)&&p.parts.length>=3&&p.summary&&p.resumen,id);
  for(const [es,en,body,bodyEn] of p.parts)assert(es&&en&&body.length>100&&bodyEn.length>100,id);
  assert(TRANSLATED_PEOPLE.some(route=>route.id===id),id);
  if(!['PETERFRLOLD','CHRISTIAN8DEN'].includes(id))for(const claim of personClaims(byId.get(id)))assert(claim.sources.length&&claim.certainty!=='pending',claim.id);
 }
 for(const [key,review] of Object.entries(RELEASE_7100_REVIEWS)){
  assert(personClaims(byId.get(key.split(':')[1])).some(c=>c.id===key),key);
  assert(review.sources.every(s=>s.url&&s.locator&&s.locatorEn),key);
 }
});
test('7.10.0: uncertain medieval dates and marriage variants stay out of false precision',()=>{
 const events=HISTORICAL_EVENTS.filter(e=>e.seleccion==='7.10.0');assert.equal(events.length,29);
 const wal=events.find(e=>e.id==='key7100-death-waleran3limb');
 assert.equal(wal.inicio.precision,'ano');assert.equal(wal.inicio.intervaloIncertidumbre.desde.valor,'1226-06-10');
 assert.equal(wal.inicio.intervaloIncertidumbre.hasta.valor,'1226-07-02');
 assert.equal(byId.get('RICARDISMECKGORL').muer,undefined);
 assert.match(byId.get('RICARDISMECKGORL').documentacion.notas[0].texto,/15 de marzo de 1400/);
 assert(events.find(e=>e.id==='key7100-marriage-peterfrlold').inicio.alternativas.length);
 assert.equal(events.find(e=>e.id==='key7100-marriage-isabelgorlitz').inicio.alternativas[0].valor,'1409-07-16');
 for(const e of events)assert(e.fuentes.every(s=>s.locator&&s.locatorEn));
});
test('7.10.0: identified images keep bilingual credits and real files',()=>{
 assert.equal(Object.keys(PORTRAITS_7100).length,10);
 for(const [id,p] of Object.entries(PORTRAITS_7100)){
  assert.equal(IMAGENES_PERSONAS[id].archivo,p.archivo);assert(existsSync('public'+p.archivo));
  assert(p.fuenteUrl&&p.derechosUrl&&PORTRAITS_7100_EN[id]?.obra,id);
 }
 assert.match(PORTRAITS_7100.JULIANAMARIABRUN.autor,/Círculo/);
 assert.match(PORTRAITS_7100_EN.JULIANAMARIABRUN.autor,/Circle/);
});
