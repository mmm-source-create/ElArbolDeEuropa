import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';import {LOTES} from '../src/lotes/index.js';import {personClaims} from '../src/evidence/claims.js';
import {TERRITORIOS} from '../src/data/territorios.js';import {TERRITORY_REGION} from '../src/domain/filters/filterRegions.js';
import {ENGLISH_TERRITORIES} from '../src/features/english/entityTranslations.js';
import {governmentGroupsAt} from '../src/domain/government/governmentPresentation.js';
import {colorTerritorioEnMapa,politicalGroupingReview} from '../src/cartography/kingdomMaps.js';
import {pilotLocationsFor} from '../src/cartography/locationMapPilot.js';
import duchies from '../src/data/silesianDuchies.json' with {type:'json'};
const by=new Map(PERSONAS.map(p=>[p.id,p])),lotes=LOTES.filter(l=>/^98[789]-/.test(l.nombre));
const data=JSON.parse(fs.readFileSync(new URL('../data/cartography/corridor-locations.json',import.meta.url)));
test('new profiles have two complete language editions and resolvable family links',()=>{
 assert.equal(lotes.reduce((n,l)=>n+l.personas.length,0),55);
 for(const l of lotes)for(const p of l.personas){const f=l.fichas[p.id];assert(f.resumen&&f.summary&&f.name&&f.role,p.id);assert(f.parts.length>=2,p.id);assert(f.parts.every(x=>x.length===4&&x.every(s=>typeof s==='string'&&s.length>4)),p.id);assert(f.refs.length,p.id);
  for(const id of [p.padre,p.madre,...(p.conyuges||[])].filter(Boolean))assert(by.has(id),`${p.id}/${id}`);
 }
 for(const l of lotes)for(const key of Object.keys(l.revisiones)){const c=personClaims(by.get(key.split(':')[1])).find(c=>c.id===key);assert(c,key);assert(c.sources.every(s=>s.url&&s.locator&&s.locatorEn),key);}
});
test('Piast branches connect existing people through documented parents',()=>{
 for(const [id,f,m]of [['ENRIQUE2SIL','ENRIQUE1BARBUDO','EDUVIGESANDECHS'],['BOLESLAO5CRAC','LESZEKBLANCO','GRZYMISLAWACRAC'],['KONRAD1MAZ','CASIMIRO2POL','HELENACRACOVIA'],['ENRIQ2SWI','BERNARDOSWIDNICA','CUNEGUNDAPOLSWID']]){assert.equal(by.get(id).padre,f);assert.equal(by.get(id).madre,m)}
 assert.equal(by.get('LADI1').madre,'EUFROSINAOPOLE');assert.equal(by.get('MARGOPAVA').madre,'ANARACIBORZ');
 assert.equal(by.get('WLADYSLAW2EXILIO').slug,'ladislao-ii-el-desterrado');
 assert.notEqual(by.get('WLADYSLAW2EXILIO').id,by.get('LADI2').id);
});
test('duchies are independently catalogued, translated and limited to their own cores',()=>{
 assert.equal(duchies.length,18);
 for(const d of duchies){assert(TERRITORIOS[d.name],d.name);assert.equal(TERRITORY_REGION[d.name],3);assert(ENGLISH_TERRITORIES.some(t=>t.key===d.name&&t.name===d.en&&t.summary===d.noteEn),d.name);assert.deepEqual(pilotLocationsFor(data,d.name,Math.max(d.from,1300)),d.cell?[d.cell]:[],d.name);}
 assert(!pilotLocationsFor(data,'Ducado de Opava',1340,'NICOLAS2OPAVA').includes('Brno'));
 assert(!pilotLocationsFor(data,'Ducado de Wrocław',1289,'ENRIQUE4PROBUS').includes('Legnica'));
});
test('personal unions stay separate personally, while the panorama groups foreign policy',()=>{
 for(const [id,a,b,y]of [['WEN2','Bohemia','Polonia',1302],['WEN3','Bohemia','Polonia',1305],['CARLOS5','Castilla','Aragón',1530],['FEL2ESP','Castilla','Condado de Barcelona',1585],['CARLOS3ESP','Nápoles','Trinacria',1750],['LEOP1HRE','Austria','Hungría',1700]]){
  const p=by.get(id);assert.notEqual(colorTerritorioEnMapa(p,a,y),colorTerritorioEnMapa(p,b,y),id);
  const g=governmentGroupsAt(p,y,{view:'panorama'}),find=t=>g.find(x=>x.mandates.some(m=>m.territorio===t));assert.equal(find(a)?.color,find(b)?.color,id);
 }
 const w=governmentGroupsAt(by.get('WEN2'),1302,{view:'panorama'}).find(g=>g.mandates.some(m=>m.territorio==='Polonia'));assert(w.source.includes('deutsche-biographie.de'),w.source);
 for(const g of politicalGroupingReview()){assert(!String(g.source||g.fuente).includes('acc-capodimonte'));}
});
test('baptism and internally conflicting dates never become invented exact births or deaths',()=>{
 const p=by.get('JUANPALAREA'),j=by.get('JULIANSANCHEZ');assert(!p.documentacion.fechas?.nac);assert(p.nacAprox);assert(j.nacAprox);assert(!j.documentacion.fechas?.muer);assert(j.documentacion.notas.some(n=>n.campo==='Fallecimiento'&&n.estado==='discutida'));
 for(const id of ['DOMINGOMURIEL','ESPOZMINA','EMPECINADO','JERONIMOMERINO','MANUELLORENZO'])for(const d of Object.values(by.get(id).documentacion.fechas)){assert.equal(d.calendario,'gregoriano');assert.match(d.valor,/^\d{4}-\d{2}-\d{2}$/);assert(d.fuentes.length)}
});
