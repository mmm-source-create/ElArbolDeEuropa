// 7.14.0 · Retratos de la tercera tanda de biografías de referencia.
// Hildegarda se toma de la imagen principal (P18) de Wikidata; Cristina y Sofonisba usan las obras
// que eligió Manuel: el retrato de Jacob Ferdinand Voet y el autorretrato de 1556 del castillo de Łańcut.
// Escribe el WebP de 900 px, los créditos en español e inglés y el registro de fuentes.
// Uso: node scripts/assets/fetch-portraits-7140.mjs   (después: portrait-variants.mjs .cache/portraits-7140/originals)
import fs from 'node:fs';
import sharp from 'sharp';
// [Wikidata o archivo de Commons, nombre español, nombre inglés, encuadre]
const PEOPLE={
 HILDEGARDABINGEN:[{qid:'Q70991'},'Hildegarda de Bingen','Hildegard of Bingen','50% 30%'],
 CRISTINASUE:[{file:'Jacob_Ferdinand_Voet_-_Queen_Christina_of_Sweden.jpg'},'Cristina de Suecia','Christina of Sweden','50% 20%'],
 SOFONISBAANGUISSOLA:[{file:'Sofonisba_Anguissola,_Selvportræt_ved_staffeliet,_1556,_Museum_Castle_in_Łańcut.jpg'},'Sofonisba Anguissola','Sofonisba Anguissola','50% 20%'],
};
const cache='.cache/portraits-7140',originals=cache+'/originals';fs.mkdirSync(originals,{recursive:true});
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function get(url,json=false){for(let n=0;n<6;n++){try{const r=await fetch(url,{headers:{'User-Agent':'TreeOfEurope/7.14.0 (https://www.treeofeurope.eu/)'},signal:AbortSignal.timeout(45000)});if(r.ok)return json?await r.json():Buffer.from(await r.arrayBuffer());console.warn(r.status,url.slice(0,90));}catch(e){console.warn(e.message);}await pause(6000*(n+1));}throw Error(url);}
const clean=x=>String(x||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
const es={},en={},credits={};
for(const [id,[where,nameEs,nameEn,frame]] of Object.entries(PEOPLE)){
 let title=where.file?.replace(/_/g,' '),qid=where.qid||null;
 if(qid){const e=(await get(`https://www.wikidata.org/wiki/Special:EntityData/${qid}.json`,true)).entities[qid];title=e.claims.P18?.[0]?.mainsnak?.datavalue?.value;if(!title)throw Error('No P18 '+id);}
 const data=await get('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=900&titles='+encodeURIComponent('File:'+title),true);
 const info=Object.values(data.query.pages)[0]?.imageinfo?.[0];if(!info)throw Error('Missing file '+id);
 const m=info.extmetadata||{},licence=clean(m.LicenseShortName?.value);if(!licence)throw Error('No licence '+id);
 const raw=cache+'/'+id+'.raw';if(!fs.existsSync(raw))fs.writeFileSync(raw,await get(info.thumburl||info.url));
 const file=id+'_7140.webp';
 await sharp(raw).rotate().resize({width:900,withoutEnlargement:true}).webp({quality:84}).toFile('public/personas-img/'+file);
 fs.copyFileSync('public/personas-img/'+file,originals+'/'+id+'_7140.webp');
 const author=clean(m.Artist?.value)||'Autor desconocido',date=clean(m.DateTimeOriginal?.value),work=clean(m.ObjectName?.value);
 es[id]={archivo:'/personas-img/'+file,encuadre:frame,tipo:'Retrato',obra:'Retrato de '+nameEs,autor:author,fecha:date,alt:'Retrato de '+nameEs,fuente:'Wikimedia Commons',fuenteUrl:info.descriptionurl,derechos:licence==='Public domain'?'Dominio público':licence,derechosUrl:clean(m.LicenseUrl?.value)||'https://creativecommons.org/publicdomain/mark/1.0/'};
 en[id]={tipo:'Portrait',obra:'Portrait of '+nameEn,autor:author,fecha:date,alt:'Portrait of '+nameEn};
 credits[id]={title:'File:'+title,qid,objectName:work,descriptionUrl:info.descriptionurl,width:info.width,height:info.height,licence,licenceUrl:es[id].derechosUrl,sourceUrl:info.url,artist:author,date};
 console.log(id,title,'|',author,'|',date,'|',licence);await pause(1600);
}
fs.writeFileSync('src/data/imagenesPersonas7140.js','// 7.14.0 · Retratos de la tercera tanda de biografías de referencia, de Wikimedia Commons.\nexport const PORTRAITS_7140='+JSON.stringify(es,null,1)+';\n');
fs.writeFileSync('src/features/english/portraits7140.js','// 7.14.0 · English artwork credits.\nexport const PORTRAITS_7140_EN='+JSON.stringify(en,null,1)+';\n');
fs.mkdirSync('scripts/assets/sources',{recursive:true});
fs.writeFileSync('scripts/assets/sources/portraits-7140.json',JSON.stringify(credits,null,2)+'\n');
