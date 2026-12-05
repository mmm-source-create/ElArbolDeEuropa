// 6.9.0 · Candidate likenesses for the new rulers: the Wikipedia lead image and its Commons metadata.
import fs from 'node:fs';
const T={LUIS18FRA:'Louis XVIII',FERN7ESP:'Ferdinand VII',MUSTAFA4OSM:'Mustafa IV',MAHMUD2OSM:'Mahmud II',LUDOVICO1ETR:'Louis I of Etruria',CARLOLUDOVICOETR:'Charles II, Duke of Parma',MARIALUISAETR:'Maria Luisa, Duchess of Lucca',CHRISTIAN8DEN:'Christian VIII of Denmark'};
const ua={'User-Agent':'TreeOfEuropeBot/6.9 (https://www.treeofeurope.eu; historical portrait research)'};
const j=async u=>(await fetch(u,{headers:ua})).json();
const F='scripts/research/release690/image-research.json';const out=fs.existsSync(F)?JSON.parse(fs.readFileSync(F)):{};
for(const [id,title] of Object.entries(T)){
 if(out[id]||process.argv.includes('--only')&&!process.argv.includes(id))continue;
 await new Promise(r=>setTimeout(r,8000));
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
