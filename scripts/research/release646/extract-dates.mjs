// 6.4.6 · Exact days in the articles the tree already cites (NDB and Treccani).
// Reads the registered sources, caches each page in .cache/release646 and writes
// candidates.json: one dated claim per line with the short passage it comes from.
// The subject is the person the source is first registered with, and the year
// must agree with the profile; ambiguous days ("1. oder 2.2.") are not read.
import fs from 'node:fs';
import {SOURCES} from '../../../src/content/sources.js';
import {PERSONAS} from '../../../src/data/personas.js';
const P=new Map(PERSONAS.map(p=>[p.id,p])),cache='.cache/release646/';
const strip=h=>h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g,'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(n)).replace(/\s+/g,' ');
async function page(kind,url){fs.mkdirSync(cache+kind,{recursive:true});const f=cache+kind+'/'+url.split('#')[0].replace(/\W+/g,'_')+'.txt';
 if(!fs.existsSync(f)){const r=await fetch(url.split('#')[0],{headers:{'user-agent':'research-bot/1.0'}});if(!r.ok)throw Error(url+' '+r.status);fs.writeFileSync(f,strip(await r.text()));await new Promise(r=>setTimeout(r,300));}
 return fs.readFileSync(f,'utf8').replace(/&#x27;|&#39;/g,"'");}
const pad=n=>String(n).padStart(2,'0'),out=[];
const MONTHS={genn:1,gennaio:1,febbr:2,febbraio:2,marzo:3,apr:4,aprile:4,magg:5,maggio:5,giugno:6,luglio:7,ag:8,agosto:8,sett:9,settembre:9,ott:10,ottobre:10,nov:11,novembre:11,dic:12,dicembre:12};
const IT=String.raw`(\d{1,2})°? (genn|gennaio|febbr|febbraio|marzo|apr|aprile|magg|maggio|giugno|luglio|ag|agosto|sett|settembre|ott|ottobre|nov|novembre|dic|dicembre)\.? (\d{4})`;
for(const s of SOURCES){
 const subject=P.get(s.personas?.[0]);if(!subject)continue;
 if(/deutsche-biographie\.de/.test(s.url)){
  const t=await page('ndb',s.url),i=t.indexOf('folgender Artikel -->');if(i<0)continue;
  const art=t.slice(i+21,i+4000),g=art.indexOf('Genealogie'),head=art.slice(0,g>0?g:400);
  const b=head.match(/\*\s+((\d{1,2})\.(\d{1,2})\.(\d{4}))(?!\s*\/)/),d=head.match(/†\s+((\d{1,2})\.(\d{1,2})\.(\d{4}))/);
  for(const [m,field] of [[b,'nac'],[d,'muer']])if(m&&+m[4]===subject[field])
   out.push({id:subject.id,field,value:`${m[4]}-${pad(m[3])}-${pad(m[2])}`,source:{title:s.titulo,url:s.url},kind:'ndb',passage:head.slice(head.indexOf(m[0])-2,head.indexOf(m[0])+m[0].length+28).trim()});
 } else if(/treccani\.it/.test(s.url)){
  const t=await page('trec',s.url),start=t.search(/\b[Nn]acque\b/);if(start<0)continue;const body=t.slice(start,start+60000);
  const b=body.slice(0,700).match(new RegExp(String.raw`[Nn]acque[^.]{0,160}?`+IT));
  const d=[...body.matchAll(new RegExp(String.raw`\b[Mm]orì[^.]{0,120}?`+IT,'g'))].find(m=>+m[3]===subject.muer);
  for(const [m,field] of [[b,'nac'],[d,'muer']])if(m&&+m[3]===subject[field])
   out.push({id:subject.id,field,value:`${m[3]}-${pad(MONTHS[m[2]])}-${pad(m[1])}`,source:{title:s.titulo,url:s.url},kind:'treccani',passage:m[0].slice(m[0].search(/[Nn]acque|[Mm]orì/)).slice(0,140)});
 }
}
const seen=new Set(),unique=out.filter(c=>{const k=`${c.id}:${c.field}`;if(seen.has(k))return false;seen.add(k);return true;});
fs.writeFileSync('scripts/research/release646/candidates.json',JSON.stringify(unique,null,1)+'\n');
console.log(`${unique.length} candidate dates from ${new Set(unique.map(c=>c.source.url)).size} articles.`);
