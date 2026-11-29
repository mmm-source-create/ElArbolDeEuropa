import fs from 'node:fs';
const dir='scripts/research/release6311';const images=JSON.parse(fs.readFileSync(dir+'/image-research.json'));
for(const [name,row]of Object.entries(images).filter(([name,row])=>/Lorraine/.test(name)&&row.gnd)){
 const file='.cache/research-6311/GND-'+row.gnd+'.html';if(fs.existsSync(file))continue;
 try{const r=await fetch('https://www.deutsche-biographie.de/gnd'+row.gnd+'.html',{signal:AbortSignal.timeout(30000)});if(!r.ok)throw Error(r.status);fs.writeFileSync(file,await r.text());console.log(name,row.gnd);}catch(e){console.log(name,e.message);}
}
const r=await fetch('https://fmg.ac/Projects/MedLands/LORRAINE.htm',{signal:AbortSignal.timeout(30000)});fs.writeFileSync('.cache/research-6311/FMG-LORRAINE.html',await r.text());
