// Avisa a los buscadores que usan IndexNow (Bing, Yandex, Seznam, Naver…)
// de las URL nuevas tras un despliegue. Bing alimenta también a ChatGPT,
// Copilot y DuckDuckGo. La clave se publica en /<clave>.txt (public/).
//
//   node scripts/deploy/indexnow.mjs --previous prev-sitemap.xml   # URL nuevas + portadas
//   node scripts/deploy/indexnow.mjs --all                          # todo el sitemap
//
// Nunca hace fallar el despliegue: los errores se registran y sale con 0.
import fs from 'node:fs';
import path from 'node:path';

const SITE='https://www.treeofeurope.eu';
const HOST=new URL(SITE).host;
const ENDPOINT='https://api.indexnow.org/indexnow';
const ALWAYS=['/','/es','/en'];
const BATCH=10000;

export function findKey(dir='public'){
  const keys=fs.readdirSync(dir).filter(name=>/^[0-9a-f]{32}\.txt$/.test(name));
  if(keys.length!==1)throw new Error(`Se esperaba una clave IndexNow en ${dir}, hay ${keys.length}`);
  const key=keys[0].slice(0,-4);
  if(fs.readFileSync(path.join(dir,keys[0]),'utf8').trim()!==key)throw new Error('El archivo de la clave IndexNow no contiene la clave');
  return key;
}

export const locsFromSitemap=xml=>[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1].replaceAll('&amp;','&'));

export function urlsToSubmit({current,previous=null,all=false}){
  const picked=all||previous===null?current:current.filter(url=>!previous.has(url));
  const always=current.filter(url=>ALWAYS.includes(new URL(url).pathname));
  return [...new Set([...always,...picked])];
}

async function main(){
  const args=process.argv.slice(2);
  const all=args.includes('--all');
  const prevIdx=args.indexOf('--previous');
  const key=findKey();
  const live=await fetch(`${SITE}/sitemap-full.xml`).then(r=>{if(!r.ok)throw new Error(`sitemap ${r.status}`);return r.text();});
  const current=locsFromSitemap(live);
  let previous=null;
  if(!all&&prevIdx>=0){
    const file=args[prevIdx+1];
    if(file&&fs.existsSync(file)&&fs.statSync(file).size>0)previous=new Set(locsFromSitemap(fs.readFileSync(file,'utf8')));
  }
  // Sin sitemap anterior no se manda todo: solo las portadas.
  const urls=urlsToSubmit({current,previous:previous??(all?null:new Set(current)),all});
  console.log(`IndexNow: ${urls.length} URL (${all?'todo el sitemap':'nuevas y portadas'}) de ${current.length}`);
  for(let i=0;i<urls.length;i+=BATCH){
    const res=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},
      body:JSON.stringify({host:HOST,key,keyLocation:`${SITE}/${key}.txt`,urlList:urls.slice(i,i+BATCH)})});
    console.log(`IndexNow: lote ${i/BATCH+1} → HTTP ${res.status}`);
  }
}

if(import.meta.url===`file://${process.argv[1]}`){
  main().catch(error=>{console.error(`IndexNow: no enviado (${error.message})`);});
}
