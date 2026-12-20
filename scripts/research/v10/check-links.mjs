// Run separately from CI. A refused request is not evidence that a source is missing.
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import fs from 'node:fs';
import {HISTORICAL_EVENTS} from '../../../src/data/historicalEvents.js';
import {EVENTOS} from '../../../src/content/eventos/index.js';
import {eventConnections} from '../../../src/content/eventos/conexiones.js';
import {STORIES_V10_ES} from '../../../src/data/historiasV10.js';
const urls=new Set();
for(const e of EVENTOS){
  for(const s of [...HISTORICAL_EVENTS.find(d=>d.id===e.fecha).fuentes,...e.fuentes,...(eventConnections(e,'es').consecuencias||[])])if(s.url)urls.add(s.url);
}
for(const story of STORIES_V10_ES) for(const f of story.fuentes)urls.add(f.url);
const file=process.argv[2];
if(!file)throw Error('Provide the HTTP snapshot file');
const log=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{};
const byHost=new Map();
for(const url of urls){
 if(url in log)continue;
 const host=new URL(url).hostname;
 if(!byHost.has(host))byHost.set(host,[]);
 byHost.get(host).push(url);
}
const groups=[...byHost.values()].sort((a,b)=>a.length-b.length);
const run=promisify(execFile);
async function worker(){
 while(groups.length){
   for(const url of groups.pop()){
     try{
       const {stdout}=await run('curl',['--proto','=https,http','--max-time','14','--max-filesize','3000000','--connect-timeout','6','--max-redirs','5','-sL','-o','/dev/null','-w','%{http_code}',url]);
       log[url]=Number(stdout);
     }catch(e){ log[url]=Number(e.stdout)||0; }
     fs.writeFileSync(file,JSON.stringify(log,null,2)+'\n');
   }
 }
}
await Promise.all(Array.from({length:5},worker));
console.log(urls.size,'sources');
