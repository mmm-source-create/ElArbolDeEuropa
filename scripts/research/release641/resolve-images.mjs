// Fetch primary Commons image descriptions for editorial selection; never publishes an image.
import fs from 'node:fs';
const dir='scripts/research/release641';
const records=JSON.parse(fs.readFileSync('src/content/v641/people.json'));
const titles={
 GIOVANNI_CORNER_I_DOGE:'Giovanni I Cornaro',GIOVANNI_CORNER_II_DOGE:'Giovanni II Cornaro',
 FRANCESCO_CORNER_DOGE:'Francesco Cornaro',MARCO_CORNER_DOGE:'Marco Cornaro',
 DOMENICO_CONTARINI_DOGE:'Domenico II Contarini',LODOVICO_MANIN_DOGE:'Ludovico Manin',
 OTTO2BRAND:'Otto II, Margrave of Brandenburg',ALB2BRAND:'Albert II, Margrave of Brandenburg',
 JUAN1BRAND:'John I, Margrave of Brandenburg',OTTO3BRAND:'Otto III, Margrave of Brandenburg',
 JUAN2BRAND:'John II, Margrave of Brandenburg-Stendal',OTTO4BRAND:'Otto IV, Margrave of Brandenburg-Stendal',
 CONRADO1BRAND:'Conrad, Margrave of Brandenburg-Stendal',OTTO5BRAND:'Otto V, Margrave of Brandenburg-Salzwedel',
 ALB3BRAND:'Albert III, Margrave of Brandenburg-Salzwedel',OTTO6BRAND:'Otto VI, Margrave of Brandenburg-Salzwedel',
 HERMANNBRAND:'Herman, Margrave of Brandenburg-Salzwedel',JUAN4BRAND:'John IV, Margrave of Brandenburg-Stendal',
 WALDEMARBRAND:'Waldemar, Margrave of Brandenburg-Stendal',JUAN5BRAND:'John V, Margrave of Brandenburg-Salzwedel',
 ENRIQUE1BRAND:'Henry I, Margrave of Brandenburg-Stendal',ENRIQUE2BRAND:'Henry II, Margrave of Brandenburg-Stendal',
};
const outFile=`${dir}/image-research.json`;
const out=fs.existsSync(outFile)?JSON.parse(fs.readFileSync(outFile)):{};
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const get=async url=>{
 for(let attempt=0;attempt<5;attempt++){
  try {const r=await fetch(url,{headers:{'User-Agent':'TreeOfEurope/6.4.1 (historical portrait research)'},signal:AbortSignal.timeout(30000)});if(r.ok)return await r.json();console.warn(r.status,url.slice(0,110));}catch(e){console.warn(e.message);}
  await pause(15000*(attempt+1));
 }
 throw Error(url);
};
const pendingTitles=Object.entries(records).filter(([id])=>!out[id]).map(([id,r])=>[id,titles[id]||r.name.replace(/\b(II|III|IV) Mocenigo\b/,'Mocenigo $1')]);
for(let i=0;i<pendingTitles.length;i+=50){
 const batch=pendingTitles.slice(i,i+50);
 const info=await get('https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageprops|pageimages&piprop=name&titles='+encodeURIComponent(batch.map(([,title])=>title).join('|')));
 for(const [id,title] of batch){
  let canonical=info.query.normalized?.find(r=>r.from===title)?.to||title;
  canonical=info.query.redirects?.find(r=>r.from===canonical)?.to||canonical;
  const page=Object.values(info.query.pages).find(p=>p.title===canonical);
  out[id]={title:page?.title||title,qid:page?.pageprops?.wikibase_item,image:page?.pageimage||null};
  console.log(id,out[id].title,out[id].image||'NO IMAGE');
 }
 fs.writeFileSync(outFile,JSON.stringify(out,null,1)+'\n');await pause(15000);
}
const pending=Object.entries(out).filter(([,r])=>r.image&&!r.imageInfo);
for(let i=0;i<pending.length;i+=20){
 const batch=pending.slice(i,i+20);const media=await get('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=960&titles='+encodeURIComponent(batch.map(([,r])=>'File:'+r.image).join('|')));
 for(const page of Object.values(media.query.pages)){const match=batch.find(([,r])=>('File:'+r.image).replaceAll('_',' ')===page.title.replaceAll('_',' '));for(const [id,r] of batch)if(('File:'+r.image).replaceAll('_',' ')===page.title.replaceAll('_',' '))out[id].imageInfo=page.imageinfo?.[0];}
 fs.writeFileSync(outFile,JSON.stringify(out,null,1)+'\n');console.log('Metadata',i,batch.length);await pause(15000);
}
