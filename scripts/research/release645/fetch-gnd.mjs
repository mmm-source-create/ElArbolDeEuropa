// Re-reads each GND record of the vital selection through lobid and stores what it records.
// Run once from the root; the build reads only the stored file.
import fs from 'node:fs';
const authority=fs.readFileSync('src/evidence/authorityReviews.js','utf8');
const DATA=JSON.parse(authority.slice(authority.indexOf('const DATA = ')+13,authority.indexOf('};\n',authority.indexOf('const DATA = '))+1));
const rows=fs.readFileSync('scripts/research/release645/vital-selection.txt','utf8').split('\n').filter(l=>l&&!l.startsWith('#'));
const out={};
for(const id of new Set(rows.map(r=>r.split(' ')[0]))){
 const gnd=DATA[id].g,r=await fetch(`https://lobid.org/gnd/${gnd}.json`);if(!r.ok)throw Error(`${id} ${r.status}`);
 const j=await r.json();out[id]={gnd,name:j.preferredName,birth:j.dateOfBirth?.[0]||null,death:j.dateOfDeath?.[0]||null,birthPlace:j.placeOfBirth?.[0]?.label||null,deathPlace:j.placeOfDeath?.[0]?.label||null};
}
fs.writeFileSync('scripts/research/release645/gnd-records.json',JSON.stringify(out,null,1)+'\n');
let bad=0;for(const row of rows){const [id,tipo,date]=row.split(' ');const v=out[id][tipo==='nacimiento'?'birth':'death'];if(v!==date){bad++;console.log('MISMATCH',id,tipo,date,v);}}
console.log(Object.keys(out).length,'records;',rows.length,'dates;',bad,'mismatches');
