// Home previews use the same cell colours and authority marks as the Atlas.
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
import {PERSONAS} from '../../src/data/personas.js';
import {europeMosaicAt} from '../../src/cartography/europePanorama.js';
import {cellPaint} from '../../src/cartography/commonMapTimeline.js';
import {HOME_YEARS} from '../../src/features/public/homeYears.js';
import {paintHomeMap,homeMapFingerprint} from '../lib/home-maps.mjs';
const SVG=await fs.readFile('data/cartography/euv-locations-crop.svg','utf8');
const data={...JSON.parse(await fs.readFile('data/cartography/corridor-locations.json','utf8')),burgundy:JSON.parse(await fs.readFile('data/cartography/burgundian-locations.json','utf8'))};
const manifestPath='src/features/public/homeMapManifest.json';
const manifest=JSON.parse(await fs.readFile(manifestPath,'utf8').catch(()=>'{"schema":1,"assets":{}}'));
const requested=process.argv.slice(2).map(Number);
if(requested.some(y=>!Number.isInteger(y)||y<1200||y>1800))throw Error('Years must be integers from 1200 to 1800');
const hash=buffer=>createHash('sha256').update(buffer).digest('hex').slice(0,16);
await fs.mkdir('public/home',{recursive:true});
for(const year of requested.length?requested:[...HOME_YEARS,1655]){
 const mosaic=europeMosaicAt(data,year,PERSONAS);
 const cells=new Map([...mosaic.byLocation].filter(([,layers])=>layers.length).map(([id,layers])=>[id,cellPaint(id,layers)]));
 for(const theme of ['claro','oscuro']){
  const painted=paintHomeMap(SVG,cells,theme);
  for(const width of year===1655?[2000]:[2000,800]){
   const filename=`mapa-${year}-${theme}${width===800?'-800':''}.webp`;
   const input=homeMapFingerprint(painted,width,sharp.versions.sharp);
   const old=manifest.assets[filename],out=`public/home/${filename}`;
   const existing=await fs.readFile(out).catch(()=>null);
   if(old?.input===input&&existing&&hash(existing)===old.hash)continue;
   const buffer=await sharp(Buffer.from(painted),{density:150}).resize({width}).webp({quality:82,smartSubsample:true}).toBuffer();
   await fs.writeFile(out,buffer);
   manifest.assets[filename]={input,hash:hash(buffer),width};
   console.log(`Home map: ${filename}`);
  }
 }
}
manifest.assets=Object.fromEntries(Object.entries(manifest.assets).sort(([a],[b])=>a.localeCompare(b)));
await fs.writeFile(manifestPath,JSON.stringify(manifest,null,2)+'\n');
