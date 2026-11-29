import fs from 'node:fs';
const dir='scripts/research/release6311';
const sources=JSON.parse(fs.readFileSync(dir+'/primary-sources.json'));
fs.mkdirSync('.cache/research-6311',{recursive:true});
for(const [id,slug]of Object.entries(sources)){
 const url=slug.startsWith('https://')?slug:'https://www.treccani.it/enciclopedia/'+slug+'/';
 const file='.cache/research-6311/'+id+'.html';
 if(fs.existsSync(file))continue;
 try{const r=await fetch(url,{signal:AbortSignal.timeout(25000)});if(!r.ok){console.log(id,r.status);continue;}fs.writeFileSync(file,await r.text());console.log(id,r.status);}catch(e){console.log(id,e.message);}
}
