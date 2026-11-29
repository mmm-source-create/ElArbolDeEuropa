import fs from 'node:fs';
import {PERSONAS} from '../../../src/data/personas.js';
const updates=JSON.parse(fs.readFileSync('scripts/research/release6311/people-data.json'));
const existing=new Map(PERSONAS.map(p=>[p.id,p]));
for(const [id,u] of Object.entries(updates)){
 const old=existing.get(id);
 existing.set(id,old?{...old,...u,reinos:[...new Set([...(old.reinos||[]),...(u.reinos||[])])],aliases:[...new Set([...(old.aliases||[]),...(u.aliases||[])])]}:u);
}
const p=[...existing.values()],by=new Map(p.map(p=>[p.id,p]));
const link=(id,parent,kind='padre')=>{if(!by.has(id)||!by.has(parent))throw Error('Unregistered relationship '+id+' '+parent);by.get(id)[kind]=parent;};
link('SIMON2LORENA','MATEO1LORENA');link('SIMON2LORENA','BERTASUABIALOR','madre');link('FERRY1LORENA','MATEO1LORENA');link('FERRY1LORENA','BERTASUABIALOR','madre');link('FRAN2GONZAGA','FEDERICO1GONZAGA');link('ISABELGONZAGAURBINO','FEDERICO1GONZAGA');
link('ISABLORENA','CARLOS2LORENA');link('FRANCISCO1LORENA','ANTONIOLORENA');link('CLAUDIOGUISA','RENATO2LORENA');link('MARGARETLORALEN','YOLANDAANJOUBAR','madre');link('CHARLES5LOR','NICOLASFRANLORENA');link('HERC1ESTE','NICCOLO3ESTE');link('LUISAMARIAGONZAGA','CARLOS1GONZAGANEVERS');
for(const person of p){
 for(const spouse of person.conyuges||[]){const partner=by.get(spouse);if(!partner)throw Error('Missing spouse '+spouse);if(updates[person.id]&&!partner.conyuges?.includes(person.id))partner.conyuges=[...(partner.conyuges||[]),person.id];}
}
// The ducal records retain Bar independently of Lorraine's succession.
const barHolders=['RENATOANJOU','RENATO2LORENA','ANTONIOLORENA','FRANCISCO1LORENA','CARLOS3LOR','ENRIQUE2LORENA','NICOLALORENA','FRANCISCO2LORENA','CARLOS4LORENA','NICOLASFRANLORENA','CHARLES5LOR','LEOPOLDLORENA','FRAN1HRE','STAN1LESZ'];
for(const id of barHolders){const person=by.get(id);if(!person)continue;person.reinos=[...new Set([...person.reinos,'Bar'])];
 const intervals=id==='RENATOANJOU'?[{territorio:'Bar',desde:1430,hasta:1480,titulo:'Duque',clase:'ducado',condicion:'efectivo'}]
  :id==='RENATO2LORENA'?[{territorio:'Bar',desde:1480,hasta:1508,titulo:'Duque',clase:'ducado',condicion:'efectivo'}]
  :person.gobiernos.filter(g=>g.territorio==='Lorena').map(g=>({...g,territorio:'Bar'}));
 person.gobiernos=[...person.gobiernos.filter(g=>g.territorio!=='Bar'),...intervals];
}
const isabella=by.get('ISABLORENA');if(!isabella.gobiernos?.some(g=>g.territorio==='Lorena'))isabella.gobiernos=[...(isabella.gobiernos||[]),{territorio:'Lorena',desde:1431,hasta:1453,titulo:'Duquesa',clase:'ducado',condicion:'efectivo'}];
const hercules=by.get('HERC1ESTE');if(!hercules.gobiernos.some(g=>g.territorio==='Módena')){hercules.gobiernos.push({territorio:'Módena',desde:1471,hasta:1505,titulo:'Duque',clase:'ducado',condicion:'efectivo'});hercules.reinos.push('Módena');}
fs.writeFileSync('src/data/personas.js','export const PERSONAS = [\n'+p.map(p=>'  '+JSON.stringify(p)).join(',\n')+'\n];\n');
console.log(`${p.length} personas; ${Object.keys(updates).length} fichas 6.3.11.`);
