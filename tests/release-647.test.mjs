import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {dynastyTitle,entityDescription,DESCRIPTION_LIMIT} from '../src/features/public/seoText.js';
const es=slug=>JSON.parse(fs.readFileSync(`public/dinastias-meta/${slug}.json`,'utf8'));
const en=slug=>JSON.parse(fs.readFileSync(`public/english-meta/dynasty-${slug}.json`,'utf8'));

test('647: house titles follow how people search for families and dynasties',()=>{
 assert.equal(dynastyTitle(en('maccarthy'),'en'),'MacCarthy dynasty: history and family tree | The Tree of Europe');
 assert.equal(dynastyTitle(en('barberini'),'en'),'Barberini family: history and family tree | The Tree of Europe');
 assert.equal(dynastyTitle(es('castiglione')),'Casa de Castiglione: historia y árbol genealógico | El Árbol de Europa');
});
test('647: a house without a summary names its members instead of a bare count',()=>{
 // 6.5.3: MacCarthy now has a written history. V13: so does Bruce, tested here as it was, without its texts.
 const {resumen:_summary,description:_description,editorial:_editorial,...bruce}=en('bruce');assert.ok(_summary);
 const text=entityDescription(bruce,'dinastia','en');
 assert.match(text,/^The Bruce dynasty/);assert.match(text,/Family tree of Robert de Brus, 4th Lord of Annandale/);assert(!/recorded members/.test(text));
 assert.match(entityDescription(en('maccarthy'),'dinastia','en'),/^A Gaelic house of Munster/);
 const castiglione=entityDescription(es('castiglione'),'dinastia','es');assert.match(castiglione,/Celestino IV/);assert(!/1 miembros/.test(castiglione));
});
test('647: every house description fits the snippet and is distinct',()=>{
 const seen=new Map();
 for(const file of fs.readdirSync('public/dinastias-meta').filter(f=>f.endsWith('.json'))){
  const d=JSON.parse(fs.readFileSync(`public/dinastias-meta/${file}`,'utf8'));if(!d.nombre||`${d.slug}.json`!==file)continue; // aliases share the canonical page
  const text=entityDescription(d,'dinastia','es');assert(text.length<=DESCRIPTION_LIMIT,file);
  seen.set(text,(seen.get(text)||0)+1);
 }
 const duplicates=[...seen].filter(([,n])=>n>1);assert.deepEqual(duplicates,[]);
});
