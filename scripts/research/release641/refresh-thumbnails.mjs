// Commons returns the original URL when the requested width exceeds the image.
// Original downloads are tightly limited; ask the API for a smaller standard width.
import fs from 'node:fs';
const file='scripts/research/release641/image-research.json';
const records=JSON.parse(fs.readFileSync(file));
const batches=new Map();
for(const [id,r]of Object.entries(records)){
 if(!r.imageInfo||fs.existsSync(`.cache/portraits641/${id}_641.webp`))continue;
 const width=[500,330,250,120,60,40,20].find(w=>w<r.imageInfo.width);
 if(!width)throw Error('No standard thumbnail for '+id);
 if(!batches.has(width))batches.set(width,[]);batches.get(width).push([id,r]);
}
for(const [width,rows]of batches){
 const url='https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth='+width+'&titles='+encodeURIComponent([...new Set(rows.map(([,r])=>'File:'+r.image))].join('|'));
 const response=await fetch(url,{headers:{'User-Agent':'TreeOfEurope/6.4.1 (https://www.treeofeurope.eu; historical portrait research)'},signal:AbortSignal.timeout(30000)});
 if(!response.ok)throw Error(`Metadata HTTP ${response.status}`);
 const result=await response.json();
 for(const p of Object.values(result.query.pages))for(const [id,r]of rows)if(p.title.replaceAll('_',' ')==='File:'+r.image.replaceAll('_',' ')){
  if(!p.imageinfo?.[0]?.thumburl?.includes('/thumb/'))throw Error('No thumbnail for '+id);
  records[id].imageInfo=p.imageinfo[0];console.log(id,width);
 }
 fs.writeFileSync(file,JSON.stringify(records,null,1)+'\n');
 await new Promise(r=>setTimeout(r,3000));
}
