import fs from 'node:fs'; import sharp from 'sharp';
const file='scripts/research/release642/image-research.json',rows=JSON.parse(fs.readFileSync(file));
rows.AMEDEO8SAB.image='Ritratto di Amedeo VIII - Google Art Project.jpg';
rows.ANTIPAPA_JUAN23.image="Tomba dell'antipapa giovanni xxiii, 13.JPG";
rows.ANTIPAPA_BENEDICTO13.image='Benedicto XIII por Juan Rexach.jpg';
rows.ANTIPAPA_ALEJANDRO5.image="Papa Alessandro V, di Cristofano dell'Altissimo, 1568-69 -FG.jpg";
const headers={'User-Agent':'TreeOfEurope/6.4.2 (https://www.treeofeurope.eu; research)'};
const url='https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=500&titles='+encodeURIComponent(Object.values(rows).map(r=>'File:'+r.image).join('|'));
const j=await (await fetch(url,{headers})).json();fs.mkdirSync('.cache/portraits642',{recursive:true});
for(const [id,r]of Object.entries(rows)){
 const p=Object.values(j.query.pages).find(p=>p.title.replaceAll('_',' ')==='File:'+r.image.replaceAll('_',' '));r.imageInfo=p.imageinfo[0];
 const dest=`.cache/portraits642/${id}_642.webp`;const stamp=dest+'.source';if(!fs.existsSync(dest)||!fs.existsSync(stamp)||fs.readFileSync(stamp,'utf8')!==r.image){
 const img=await fetch(r.imageInfo.thumburl,{headers});if(!img.ok)throw Error(id+' '+img.status);await sharp(Buffer.from(await img.arrayBuffer())).rotate().webp({quality:90}).toFile(dest);fs.writeFileSync(stamp,r.image);}
 console.log(id,r.imageInfo.extmetadata.LicenseShortName?.value,r.imageInfo.extmetadata.Artist?.value);
}
fs.writeFileSync(file,JSON.stringify(rows,null,2)+'\n');
