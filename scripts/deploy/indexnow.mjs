// Avisa a los buscadores que usan IndexNow (Bing, Yandex, Seznam, Naver…)
// de las URL nuevas. Bing alimenta también a ChatGPT, Copilot y DuckDuckGo.
// La clave se publica en /<clave>.txt (public/).
//
//   node scripts/deploy/indexnow.mjs --previous antes.xml --current despues.xml --wait
//       URL nuevas entre dos sitemaps + portadas; con --wait espera a que
//       Cloudflare publique las nuevas antes de avisar (hasta 45 min).
//   node scripts/deploy/indexnow.mjs --all     todo el sitemap publicado
//
// Nunca falla: los errores se registran y sale con 0.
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

const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const liveSitemap=()=>fetch(`${SITE}/sitemap-full.xml`,{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error(`sitemap ${r.status}`);return r.text();}).then(locsFromSitemap);
const arg=(args,name)=>{const i=args.indexOf(name);return i>=0?args[i+1]:null;};
const readLocs=file=>file&&fs.existsSync(file)?locsFromSitemap(fs.readFileSync(file,'utf8')):null;

async function main(){
  const args=process.argv.slice(2);
  const all=args.includes('--all');
  const key=findKey();
  let urls;
  if(all){
    urls=urlsToSubmit({current:await liveSitemap(),all:true});
  }else{
    const current=readLocs(arg(args,'--current')),previous=readLocs(arg(args,'--previous'));
    if(!current||!previous)throw new Error('faltan --previous y --current');
    const fresh=urlsToSubmit({current,previous:new Set(previous)}).filter(url=>!previous.includes(url));
    if(!fresh.length){console.log('IndexNow: no hay URL nuevas');return;}
    if(args.includes('--wait')){
      for(let tries=0;;tries++){
        const live=new Set(await liveSitemap().catch(()=>[]));
        if(fresh.every(url=>live.has(url)))break;
        if(tries>=45)throw new Error('Cloudflare aún no publica las URL nuevas');
        await sleep(60000);
      }
    }
    urls=urlsToSubmit({current,previous:new Set(previous)});
  }
  console.log(`IndexNow: ${urls.length} URL`);
  for(let i=0;i<urls.length;i+=BATCH){
    const res=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},
      body:JSON.stringify({host:HOST,key,keyLocation:`${SITE}/${key}.txt`,urlList:urls.slice(i,i+BATCH)})});
    console.log(`IndexNow: lote ${i/BATCH+1} → HTTP ${res.status}`);
  }
}

if(import.meta.url===`file://${process.argv[1]}`){
  main().catch(error=>{console.error(`IndexNow: no enviado (${error.message})`);});
}
