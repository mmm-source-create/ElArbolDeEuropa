import fs from 'node:fs';import sharp from 'sharp';
const S=process.argv[2];const cand=JSON.parse(fs.readFileSync('scripts/research/release655/image-research.json'));
const ids=process.argv[3].split(',');
const dir='.cache/portraits655';fs.mkdirSync(dir,{recursive:true});
const ua={'User-Agent':'TreeOfEurope/6.5.5 (historical portrait research)'};
for(const id of ids){const c=cand[id];const t=`${dir}/${id}_655.webp`;if(fs.existsSync(t))continue;
 const url=c.info.thumburl||c.info.url;
 try{const r=await fetch(url,{headers:ua,signal:AbortSignal.timeout(30000)});if(!r.ok)throw Error(r.status);
 await sharp(Buffer.from(await r.arrayBuffer())).rotate().resize({width:960,height:1400,fit:'inside',withoutEnlargement:true}).webp({quality:88}).toFile(t);console.log('ok',id);}catch(e){console.log('FAIL',id,e.message)}
 await new Promise(r=>setTimeout(r,800));}
// contact sheet
const tiles=[];for(const id of ids){const t=`${dir}/${id}_655.webp`;if(!fs.existsSync(t))continue;tiles.push({id,buf:await sharp(t).resize(200,260,{fit:'contain',background:'#fff'}).png().toBuffer()});}
const cols=6,rows=Math.ceil(tiles.length/cols);
await sharp({create:{width:cols*210,height:rows*290,channels:3,background:'#ddd'}}).composite(tiles.flatMap((t,i)=>[{input:t.buf,left:(i%cols)*210+5,top:Math.floor(i/cols)*290+5},{input:Buffer.from(`<svg width="200" height="20"><text x="2" y="15" font-size="13">${t.id}</text></svg>`),left:(i%cols)*210+5,top:Math.floor(i/cols)*290+266}])).png().toFile(S+'/sheet.png');
