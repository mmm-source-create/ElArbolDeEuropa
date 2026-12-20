import test from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import fs from 'node:fs';
import EntityEvidence,{reviewScope} from '../src/components/ClaimLink.jsx';
import {escudoDe} from '../src/content/dinastias/escudos.js';
const read=p=>JSON.parse(fs.readFileSync('public/'+p+'.json'));
test('Bilingual heraldry and territory claim fragments',()=>{
 for(const [key,es,en] of [['Habsburgo','habsburgo','habsburg'],['Piast','piast','piast'],['Valois','valois','valois'],[null,'polonia','poland']]){
   const pair=[read((key?'dinastias':'territorios')+'-meta/'+es),read('english-meta/'+(key?'dynasty':'territory')+'-'+en)];
   const ids=pair.map((data,i)=>[...renderToStaticMarkup(createElement(EntityEvidence,{data,house:!!key,en:!!i})).matchAll(/id="(evidence-[^"]+)"/g)].map(m=>m[1]));
   assert.deepEqual(ids[0],ids[1]);assert.ok(ids[0].length>=2);
   if(key){const img=escudoDe(key).imagen;assert.ok(img.autor && img.licencia && img.fuente)}
 }
});
test('A source alone is not a review',()=>{
 const done={sources:[{locator:'p. 7'}],editor:'test',reviewedAt:'2026-01-01'};
 assert.equal(reviewScope([done]),'complete');
 assert.equal(reviewScope([done,{}]),'partial');
 assert.equal(reviewScope([{sources:done.sources}]),'pending');
});
