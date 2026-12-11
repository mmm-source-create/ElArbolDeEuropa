// 7.18.0 · Downloads, on a machine that reaches Wikimedia, the Commons portraits (Wikidata P18) of seven
// Napoleonic-era rulers. No dependencies. Writes portraits-7180/<ID>.raw and portraits-7180/credits.json.
// Usage: node fetch-portraits-7180-raw.mjs
import fs from 'node:fs';
// [search text, expected birth year]
const PEOPLE={
 DALBERGKT:['Karl Theodor von Dalberg',1744],
 BERTHIERLA:['Louis-Alexandre Berthier',1753],
 TALLEYRAND:['Charles Maurice de Talleyrand-Périgord',1754],
 LEOP1LIPPE:['Leopold I, Prince of Lippe',1767],
 PAULINELIPPE:['Pauline zur Lippe',1769],
 JULIANESL:['Juliane of Hesse-Philippsthal',1761],
 GEORGWILSL:['George William, Prince of Schaumburg-Lippe',1784],
};
const out='portraits-7180';fs.mkdirSync(out,{recursive:true});
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function get(url,json=false){for(let n=0;n<6;n++){try{const r=await fetch(url,{headers:{'User-Agent':'TreeOfEurope/7.18.0 (https://www.treeofeurope.eu/)'},signal:AbortSignal.timeout(45000)});if(r.ok)return json?await r.json():Buffer.from(await r.arrayBuffer());console.warn(r.status,url.slice(0,90));}catch(e){console.warn(e.message);}await pause(5000*(n+1));}throw Error(url);}
const clean=x=>String(x||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
const credits={};
for(const [id,[search,born]] of Object.entries(PEOPLE)){
 try{
  const hits=(await get(`https://www.wikidata.org/w/api.php?action=wbsearchentities&format=json&language=en&limit=8&search=${encodeURIComponent(search)}`,true)).search||[];
  let entity=null,qid=null;
  for(const h of hits){const e=(await get(`https://www.wikidata.org/wiki/Special:EntityData/${h.id}.json`,true)).entities[h.id];
   const t=e.claims?.P569?.[0]?.mainsnak?.datavalue?.value?.time||'';if(t.startsWith('+'+born)){entity=e;qid=h.id;break;}await pause(800);}
  if(!entity){console.log(id,'NO ENTITY with birth',born);continue;}
  const title=entity.claims.P18?.[0]?.mainsnak?.datavalue?.value;if(!title){console.log(id,qid,'NO P18');continue;}
  const data=await get('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=960&titles='+encodeURIComponent('File:'+title),true);
  const info=Object.values(data.query.pages)[0]?.imageinfo?.[0];if(!info){console.log(id,'missing file',title);continue;}
  const m=info.extmetadata||{};
  fs.writeFileSync(`${out}/${id}.raw`,await get(info.thumburl||info.url));
  credits[id]={qid,title:'File:'+title,objectName:clean(m.ObjectName?.value),descriptionUrl:info.descriptionurl,width:info.width,height:info.height,
   licence:clean(m.LicenseShortName?.value),licenceUrl:clean(m.LicenseUrl?.value),sourceUrl:info.url,artist:clean(m.Artist?.value),date:clean(m.DateTimeOriginal?.value)};
  console.log(id,qid,title,'|',credits[id].artist,'|',credits[id].licence);
 }catch(e){console.log(id,'ERROR',e.message);}
 await pause(1500);
}
fs.writeFileSync(`${out}/credits.json`,JSON.stringify(credits,null,2)+'\n');
