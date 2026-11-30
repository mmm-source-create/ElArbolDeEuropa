// Stage selected Commons reproductions for visual review; credits are published separately.
import fs from 'node:fs';
import sharp from 'sharp';
const research=JSON.parse(fs.readFileSync('scripts/research/release641/image-research.json'));
const dir='.cache/portraits641';fs.mkdirSync(dir,{recursive:true});
const pending=Object.entries(research).filter(([,r])=>r.imageInfo);
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function download([id,r]){
 const target=`${dir}/${id}_641.webp`;if(fs.existsSync(target))return;
 const urls=[r.imageInfo.thumburl].filter(url=>url?.includes('/thumb/'));
 if(!urls.length)throw Error('Run refresh-thumbnails.mjs first: '+id);
 for(const url of [...new Set(urls)]){
  try {
   const response=await fetch(url,{headers:{'User-Agent':'TreeOfEurope/6.4.1 (historical portrait research)'},signal:AbortSignal.timeout(30000)});
   if(!response.ok)throw Error(`HTTP ${response.status}`);
   await sharp(Buffer.from(await response.arrayBuffer())).rotate().resize({width:960,height:1400,fit:'inside',withoutEnlargement:true}).webp({quality:88}).toFile(target);
   console.log(id,r.image);return;
  }catch(e){console.warn(id,e.message);}
 }
 console.warn('PENDING',id);

}
for(const item of pending){await download(item);await pause(600);}
