import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import sharp from 'sharp';
const research=JSON.parse(fs.readFileSync('scripts/research/release6311/image-research.json'));
const choices=JSON.parse(fs.readFileSync('scripts/research/release6311/portrait-choices.json'));
const people=JSON.parse(fs.readFileSync('scripts/research/release6311/people-data.json'));
const records=JSON.parse(fs.readFileSync('src/content/v6311/people.json'));
const cache='.cache/portraits-6311';fs.mkdirSync(cache,{recursive:true});
const variantsDir=cache+'/originals';fs.mkdirSync(variantsDir,{recursive:true});
const es={},en={},credits={};
const clean=x=>String(x||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
async function get(url){for(let n=0;n<5;n++){const r=await fetch(url,{headers:{'User-Agent':'TreeOfEurope/6.3.11 (https://www.treeofeurope.eu/)'},signal:AbortSignal.timeout(60000)});if(r.ok)return Buffer.from(await r.arrayBuffer());if(![429,502,503].includes(r.status))throw Error(r.status+' '+url);await new Promise(resolve=>setTimeout(resolve,Math.min(45000,10000*(n+1))));}throw Error('Portrait download failed');}
for(const [id,c]of Object.entries(choices)){
 const info=research[c.key]?.imageInfo;if(!info)throw Error('No image metadata: '+id);
 const m=info.extmetadata||{},licence=clean(m.LicenseShortName?.value);if(!licence)throw Error('Missing licence '+id);
 const raw=cache+'/'+id+'.raw';if(!fs.existsSync(raw))fs.writeFileSync(raw,await get(info.thumburl||info.url));
 const name=id+'_6311.webp';if(!fs.existsSync('public/personas-img/'+name))await sharp(raw).rotate().resize({width:900,withoutEnlargement:true}).webp({quality:84}).toFile('public/personas-img/'+name);
 fs.writeFileSync(variantsDir+'/'+name,fs.readFileSync('public/personas-img/'+name));
 es[id]={archivo:'/personas-img/'+name,encuadre:c.frame||'50% 20%',tipo:c.type[0],obra:c.work?.[0]||'Retrato de '+people[id].nombre,autor:c.author[0],fecha:c.date[0],...(c.institution?{institucion:c.institution}:{}),alt:c.work?.[0]||'Retrato de '+people[id].nombre,fuente:info.sourceName||'Wikimedia Commons',fuenteUrl:info.descriptionurl,derechos:licence==='Public domain'?'Dominio público':licence,derechosUrl:clean(m.LicenseUrl?.value)||'https://creativecommons.org/publicdomain/mark/1.0/'};
 en[id]={tipo:c.type[1],obra:c.work?.[1]||'Portrait of '+records[id].name,autor:c.author[1],fecha:c.date[1],alt:c.work?.[1]||'Portrait of '+records[id].name,...(c.institution?{institucion:c.institution}:{})};
 credits[id]={file:research[c.key].image,descriptionUrl:info.descriptionurl,sourceUrl:info.url,licence,licenceUrl:es[id].derechosUrl,artistMetadata:m.Artist?.value||'',attributionRequired:m.AttributionRequired?.value||'',credit:m.Credit?.value||''};
 fs.writeFileSync('src/data/imagenesPersonas6311.js','export const PORTRAITS_6311='+JSON.stringify(es,null,2)+';\n');
 fs.writeFileSync('src/features/english/portraits6311.js','export const PORTRAITS_6311_EN='+JSON.stringify(en,null,2)+';\n');
 fs.writeFileSync('scripts/assets/sources/portraits-6311.json',JSON.stringify(credits,null,2)+'\n');
 console.log(id,licence);await new Promise(resolve=>setTimeout(resolve,1000));
}

execFileSync(process.execPath,['scripts/assets/portrait-variants.mjs',variantsDir],{stdio:'inherit'});
