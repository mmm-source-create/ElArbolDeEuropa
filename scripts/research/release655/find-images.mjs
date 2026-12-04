// 6.5.5 · Candidate likenesses for the new rulers: the Wikipedia lead image and its Commons metadata.
import fs from 'node:fs';
const T={GOTTHARDKETTLER:'Gotthard Kettler',JAKOBKETTLER:'Jacob Kettler',ERNSTJOHANNBIRON:'Ernst Johann von Biron',PETERBIRON:'Peter von Biron',HEINRICH1HESSE:'Henry I, Landgrave of Hesse',LUDWIG1HESSE:'Louis I, Landgrave of Hesse',WILHELM2HESSE:'William II, Landgrave of Hesse',RAMON5TOLOSA:'Raymond V, Count of Toulouse',ALFONSOJORDAN:'Alfonso Jordan',ALKAMIL:'Al-Kamil',BAYBARS:'Baybars',QALAWUN:'Qalawun',CORMACMACCARTHAIG:'Cormac Mac Carthaig',DIARMAITMACCARTHAIG:'Diarmait Mac Carthaig'};
const ua={'User-Agent':'TreeOfEurope/6.5.5 (historical portrait research)'};
const j=async u=>(await fetch(u,{headers:ua})).json();
const F='scripts/research/release655/image-research.json';const out=fs.existsSync(F)?JSON.parse(fs.readFileSync(F)):{};
for(const [id,title] of Object.entries(T)){
 if(out[id]||process.argv.includes('--only')&&!process.argv.includes(id))continue;
 await new Promise(r=>setTimeout(r,3000));
 const p=await j(`https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=name&titles=${encodeURIComponent(title)}`);
 const page=Object.values(p.query.pages)[0];const file=page.pageimage;
 if(!file){console.log(id,'— none');continue;}
 const i=await j(`https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=1000&titles=File:${encodeURIComponent(file)}`);
 const info=Object.values(i.query.pages)[0].imageinfo?.[0];
 if(!info){console.log(id,file,'— not on Commons');continue;}
 const m=info.extmetadata||{};
 out[id]={title:page.title,file,info};
 console.log(id,'|',file,'|',(m.LicenseShortName?.value||'').trim(),'|',(m.DateTimeOriginal?.value||'').replace(/<[^>]+>/g,'').slice(0,60),'|',(m.Artist?.value||'').replace(/<[^>]+>/g,'').slice(0,50),'|',(m.ImageDescription?.value||'').replace(/<[^>]+>/g,'').slice(0,120).replace(/\s+/g,' '));
 fs.writeFileSync(F,JSON.stringify(out,null,1));
}
