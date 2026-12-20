import test from 'node:test';
import assert from 'node:assert/strict';
import {HISTORIAS} from '../src/data/historias.js';
import {PERSONAS} from '../src/data/personas.js';
import {STORIES_V10_ES,STORIES_V10_EN} from '../src/data/historiasV10.js';
import {storyAtlasUrl,stepMonth} from '../src/features/stories/storyModel.js';
import {eventRouteById} from '../src/content/eventos/rutas.js';
const people=new Map(PERSONAS.map(p=>[p.id,p]));
for(const story of STORIES_V10_ES)test('V10 chapters, cast and references · '+story.id,()=>{
 const translation=STORIES_V10_EN[story.id];
 assert.ok(HISTORIAS.find(h=>h.id===story.id)?.disponible);
 for(const id of story.recomendadas) assert.ok(HISTORIAS.some(h=>h.id===id),id);
 assert.ok(story.pasos.length>=4);
 assert.equal(translation.content.pasos.length,story.pasos.length);
 for(const [i,p] of story.pasos.entries()){
   const en=translation.content.pasos[i];
   assert.deepEqual(p.personas,en.personas);
   assert.equal(p.anio,en.anio);
   assert.ok(p.anio>=(story.pasos[i-1]?.anio||0));
   assert.notEqual(p.texto,en.texto);
   if(p.evento)assert.ok(eventRouteById(p.evento),p.evento);
   if(p.fecha)assert.equal(stepMonth(p),p.fecha);
   for(const c of [p,en]){
     assert.ok(c.texto.length>210&&c.fuentes.length,c.titulo);
     for(const f of c.fuentes)assert.ok(f.localizador&&new URL(f.url).protocol==='https:');
   }
   for(const lang of ['es','en']){
     const url=new URL(storyAtlasUrl({...story,slug:story.id},i+1,lang),'https://www.treeofeurope.eu');
     assert.equal(url.searchParams.get('anio'),String(p.anio));
     for(const id of p.personas){
       const person=people.get(id);
       assert.ok(person&&(!person.nac||person.nac<=p.anio)&&(!person.muer||person.muer>=p.anio),id);
       assert.ok(url.searchParams.getAll('seleccion').includes(id));
     }
   }
 }
});
