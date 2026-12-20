import test from 'node:test';
import assert from 'node:assert/strict';
import {EVENTOS} from '../src/content/eventos/index.js';
import {eventConnections} from '../src/content/eventos/conexiones.js';
import {coverage} from '../scripts/research/v10/coverage.mjs';
import {catalogueRoles} from '../src/content/eventos/catalogueRoles.js';
import {conexiones} from '../src/content/eventos/conexiones.js';
import {STORIES_V10_ES} from '../src/data/historiasV10.js';

test('Migrated catalogue retains the initial fifty IDs and both editions of eight stories',()=>{
 const ids=EVENTOS.map(e=>e.id);
 assert.deepEqual(new Set([...Object.keys(catalogueRoles),...Object.keys(conexiones)]),new Set(ids.slice(0,50)));
 assert.equal(STORIES_V10_ES.length,8);
});
for(const lang of ['es','en'])test('Generated V10 references and destinations · '+lang,()=>{
 const s=coverage(lang);
 assert.equal(s.events,EVENTOS.length);
 assert.equal(s.stories,8);
 assert.equal(s.chapters,STORIES_V10_ES.reduce((n,h)=>n+h.pasos.length,0));
 assert.equal(s.roles,EVENTOS.reduce((n,e)=>n+e.personas.length,0));
 assert.equal(s.effects,s.events);
 assert.deepEqual([...s.missing],[]);
 assert.deepEqual([...s.pending],[]);
 for(const e of EVENTOS){
   const data=eventConnections(e,lang);
   assert.deepEqual(Object.keys(data.roles),e.personas);
   for(const c of data.consecuencias){
     assert.ok(c.texto&&c.localizador&&c.url.startsWith('https://'),e.id);
     if(c.section!=null)assert.equal(c.texto,e[lang].secciones[c.section].texto);
   }
 }
});
