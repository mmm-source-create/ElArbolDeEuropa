// 7.18.0 · Portraits of Dalberg, Berthier, Talleyrand and the rulers of Lippe and Schaumburg-Lippe, from
// Wikimedia Commons (Wikidata P18). The originals were downloaded on a machine that reaches Wikimedia with
// scripts/assets/fetch-portraits-7180-raw.mjs and left in .cache/portraits-7180/; the credits are in
// scripts/assets/sources/portraits-7180.json.
// Usage: node scripts/assets/portraits-7180.mjs   (then: portrait-variants.mjs .cache/portraits-7180/originals)
import fs from 'node:fs';
import sharp from 'sharp';
// [Spanish name, English name, date (es), date (en), Spanish author, English author, frame]
const PEOPLE={
 DALBERGKT:['Carlos Teodoro de Dalberg','Karl Theodor von Dalberg','1812','1812','Franz Seraph Stirnbrand','Franz Seraph Stirnbrand','50% 20%'],
 BERTHIERLA:['Luis Alejandro Berthier','Louis-Alexandre Berthier','1808','1808','Jacques Augustin Catherine Pajou','Jacques Augustin Catherine Pajou','50% 15%'],
 TALLEYRAND:['Carlos Mauricio de Talleyrand','Charles-Maurice de Talleyrand','1808','1808','François Gérard','François Gérard','50% 15%'],
 LEOP1LIPPE:['Leopoldo I de Lippe','Leopold I of Lippe','','','Anónimo','Anonymous','50% 20%'],
 PAULINELIPPE:['Paulina de Lippe','Pauline of Lippe','1796','1796','Karl Christian Kehrer','Karl Christian Kehrer','50% 20%'],
 JULIANESL:['Juliana de Hesse-Philippsthal','Juliane of Hesse-Philippsthal','Hacia 1780','Circa 1780','Pintor no identificado','Unidentified painter','50% 20%'],
 GEORGWILSL:['Jorge Guillermo de Schaumburg-Lippe','George William of Schaumburg-Lippe','','','Anónimo','Anonymous','50% 20%'],
};
const cache='.cache/portraits-7180',originals=cache+'/originals';fs.mkdirSync(originals,{recursive:true});
const credits=JSON.parse(fs.readFileSync('scripts/assets/sources/portraits-7180.json','utf8'));
const es={},en={};
for(const [id,[nameEs,nameEn,dateEs,dateEn,authorEs,authorEn,frame]] of Object.entries(PEOPLE)){
 const c=credits[id],file=id+'_7180.webp';
 await sharp(`${cache}/${id}.raw`).rotate().resize({width:900,withoutEnlargement:true}).webp({quality:84}).toFile('public/personas-img/'+file);
 fs.copyFileSync('public/personas-img/'+file,`${originals}/${id}_7180.webp`);
 es[id]={archivo:'/personas-img/'+file,encuadre:frame,tipo:'Retrato pintado',obra:'Retrato de '+nameEs,autor:authorEs,fecha:dateEs,alt:'Retrato de '+nameEs,
  fuente:'Wikimedia Commons',fuenteUrl:c.descriptionUrl,derechos:'Dominio público',derechosUrl:c.licenceUrl||'https://creativecommons.org/publicdomain/mark/1.0/'};
 en[id]={tipo:'Painted portrait',obra:'Portrait of '+nameEn,autor:authorEn,fecha:dateEn,alt:'Portrait of '+nameEn};
 console.log(file);
}
fs.writeFileSync('src/data/imagenesPersonas7180.js','// 7.18.0 · Portraits of Dalberg, Berthier, Talleyrand and the rulers of Lippe and Schaumburg-Lippe, from Wikimedia Commons.\nexport const PORTRAITS_7180='+JSON.stringify(es,null,1)+';\n');
fs.writeFileSync('src/features/english/portraits7180.js','// 7.18.0 · English artwork credits.\nexport const PORTRAITS_7180_EN='+JSON.stringify(en,null,1)+';\n');
