import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {LOTES} from '../src/lotes/index.js';
import {personClaims} from '../src/evidence/claims.js';
import {institutions} from '../src/content/institutions.js';
const people=new Map(PERSONAS.map(p=>[p.id,p]));
test('Document both parents and both directions of the three marriages',()=>{
 const batch=LOTES.find(b=>b.nombre==='999-familias-v10');
 assert.equal(Object.keys(batch.revisiones).length,14);
 for(const [key,r] of Object.entries(batch.revisiones)){
   const p=people.get(key.split(':')[1]);
   assert.equal(personClaims(p).find(c=>c.id===key)?.certainty,'documented',key);
   assert.ok(r.sources.every(s=>s.url&&s.locator&&s.locatorEn));
 }
 for(const [id,item] of Object.entries(batch.cambios)){
   const p=people.get(id);
   if(item.madre){
     assert.equal(p.madre,item.madre);
     assert.ok(people.get(p.padre).conyuges.includes(p.madre));
     assert.ok(people.get(p.madre).conyuges.includes(p.padre));
   }
 }
});
test('Distinguish royal authority, election, regency and claims',()=>{
 for(const r of institutions){
  assert.ok(r.text[0]&&r.text[1]&&r.source[2]&&r.source[3]);
  for(const id of [r.holder,r.governor,r.claimant].filter(Boolean)) assert.ok(people.has(id),id);
 }
 const get=k=>institutions.find(i=>i.kind===k);
 assert.equal(get('union').holder,'WEN2');
 assert.equal(get('succession').holder,'WEN3');
 assert.equal(get('election').holder,'ENRIQ3FRA');
 assert.ok(get('election').electors);
 assert.equal(get('claim').claimant,'ENRIQ3FRA');
 assert.ok(!get('claim').governor&&!get('claim').holder);
 assert.deepEqual(institutions.filter(i=>i.kind==='regency').map(i=>[i.holder,i.governor]),[['LUIS13FRA','MARIADEMEDICI'],['LUIS14FRA','ANAAUSTRIAFRA']]);
});
