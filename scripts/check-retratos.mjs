// V13 · Compares the portraits served by an address with the package just built.
//   node scripts/check-retratos.mjs https://www.treeofeurope.eu [how many]
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {setTimeout as sleep} from 'node:timers/promises';

const origin=new URL(process.argv[2]).origin,amount=Number(process.argv[3]||120);
const root='.cloudflare/retratos/personas-img';
const all=(await fs.readdir(root,{recursive:true,withFileTypes:true})).filter(e=>e.isFile())
  .map(e=>`${e.parentPath}/${e.name}`.replaceAll('\\','/').slice(root.length+1)).sort();
const step=Math.max(1,all.length/amount);
const sample=[...new Set(Array.from({length:Math.min(amount,all.length)},(_,i)=>all[Math.floor(i*step)]))];

async function check(name){
  const response=await fetch(`${origin}/personas-img/${name}`,{redirect:'manual',cache:'no-store'});
  const body=Buffer.from(await response.arrayBuffer());
  assert.equal(response.status,200,name);
  assert.match(response.headers.get('Content-Type'),/^image\//,name);
  assert.equal(response.headers.get('X-EADE-Routing'),null,`The main Worker answered for ${name}`);
  assert.equal(response.headers.get('X-Content-Type-Options'),'nosniff',name);
  assert(body.equals(await fs.readFile(`${root}/${name}`)),`Different bytes: ${name}`);
}
for(const name of sample){
  // A new version takes a few seconds to reach every location.
  for(let attempt=1;;attempt++){
    try{await check(name);break;}
    catch(error){if(attempt===6)throw error;await sleep(attempt*2000);}
  }
}
const missing=await fetch(`${origin}/personas-img/no-existe-${Date.now()}.webp`,{redirect:'manual'});
assert.equal(missing.status,404);await missing.arrayBuffer();
console.log(`Retratos · ${sample.length} de ${all.length} comprobados en ${origin}.`);
