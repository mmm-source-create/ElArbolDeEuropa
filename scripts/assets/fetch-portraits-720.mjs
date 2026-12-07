// 7.2.0 · Portraits of the thinkers new to the tree (Hobbes, Locke, Hume, Smith, Burke, Kant).
// Takes the main image (P18) of each person in Wikidata, downloads it from Wikimedia Commons with
// its licence and writes the 900 px WebP, the Spanish and English credits and the source register.
// Usage: node scripts/assets/fetch-portraits-720.mjs   (then: portrait-variants.mjs .cache/portraits-720/originals)
import fs from 'node:fs';
import sharp from 'sharp';
// [birth year, Spanish name, English name, frame]; the person is found in Wikidata by name and birth year.
const PEOPLE={
 THOMASHOBBES:[1588,'Thomas Hobbes','Thomas Hobbes','50% 18%'],
 JOHNLOCKE:[1632,'John Locke','John Locke','50% 18%'],
 DAVIDHUME:[1711,'David Hume','David Hume','50% 18%'],
 ADAMSMITH:[1723,'Adam Smith','Adam Smith','50% 18%'],
 EDMUNDBURKE:[1729,'Edmund Burke','Edmund Burke','50% 18%'],
 IMMANUELKANT:[1724,'Immanuel Kant','Immanuel Kant','50% 18%'],
};
const cache='.cache/portraits-720',originals=cache+'/originals';fs.mkdirSync(originals,{recursive:true});
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function get(url,json=false){for(let n=0;n<6;n++){try{const r=await fetch(url,{headers:{'User-Agent':'TreeOfEurope/7.2.0 (https://www.treeofeurope.eu/)'},signal:AbortSignal.timeout(45000)});if(r.ok)return json?await r.json():Buffer.from(await r.arrayBuffer());console.warn(r.status,url.slice(0,90));}catch(e){console.warn(e.message);}await pause(6000*(n+1));}throw Error(url);}
const clean=x=>String(x||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
const es={},en={},credits={};
const born=e=>Number(String(e.claims?.P569?.[0]?.mainsnak?.datavalue?.value?.time||'').slice(1,5));
for(const [id,[year,nameEs,nameEn,frame]] of Object.entries(PEOPLE)){
 const hits=(await get('https://www.wikidata.org/w/api.php?action=wbsearchentities&format=json&language=en&limit=10&search='+encodeURIComponent(nameEn),true)).search;
 let qid,entity;
 for(const h of hits){const e=(await get(`https://www.wikidata.org/wiki/Special:EntityData/${h.id}.json`,true)).entities[h.id];if(born(e)===year){qid=h.id;entity=e;break;}}
 if(!entity)throw Error('Not found in Wikidata '+id);
 const title=entity.claims.P18?.[0]?.mainsnak?.datavalue?.value;if(!title)throw Error('No P18 '+id);
 const data=await get('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=900&titles='+encodeURIComponent('File:'+title),true);
 const info=Object.values(data.query.pages)[0]?.imageinfo?.[0];if(!info)throw Error('Missing file '+id);
 const m=info.extmetadata||{},licence=clean(m.LicenseShortName?.value);if(!licence)throw Error('No licence '+id);
 const raw=cache+'/'+id+'.raw';if(!fs.existsSync(raw))fs.writeFileSync(raw,await get(info.thumburl||info.url));
 const file=id+'_720.webp';
 await sharp(raw).rotate().resize({width:900,withoutEnlargement:true}).webp({quality:84}).toFile('public/personas-img/'+file);
 fs.copyFileSync('public/personas-img/'+file,originals+'/'+id+'_720.webp');
 const author=clean(m.Artist?.value)||'Autor desconocido',date=clean(m.DateTimeOriginal?.value);
 es[id]={archivo:'/personas-img/'+file,encuadre:frame,tipo:'Retrato',obra:'Retrato de '+nameEs,autor:author,fecha:date,alt:'Retrato de '+nameEs,fuente:'Wikimedia Commons',fuenteUrl:info.descriptionurl,derechos:licence==='Public domain'?'Dominio público':licence,derechosUrl:clean(m.LicenseUrl?.value)||'https://creativecommons.org/publicdomain/mark/1.0/'};
 en[id]={tipo:'Portrait',obra:'Portrait of '+nameEn,autor:author,fecha:date,alt:'Portrait of '+nameEn};
 credits[id]={title:'File:'+title,qid,descriptionUrl:info.descriptionurl,width:info.width,height:info.height,licence,licenceUrl:es[id].derechosUrl,sourceUrl:info.url,artist:author,date};
 console.log(id,title,'|',author,'|',date,'|',licence);await pause(1600);
}
fs.writeFileSync('src/data/imagenesPersonas720.js','// 7.2.0 · Portraits of the thinkers new to the tree, from Wikimedia Commons.\nexport const PORTRAITS_720='+JSON.stringify(es,null,1)+';\n');
fs.writeFileSync('src/features/english/portraits720.js','// 7.2.0 · English artwork credits.\nexport const PORTRAITS_720_EN='+JSON.stringify(en,null,1)+';\n');
fs.writeFileSync('scripts/assets/sources/portraits-720.json',JSON.stringify(credits,null,2)+'\n');
