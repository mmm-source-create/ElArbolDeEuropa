// 6.4.1 · Venetian doges and margraves of Brandenburg before 1415.
// Reads the reviewed research files of this folder and writes the bilingual records, the
// persons and mandates in personas.js, the per-claim evidence and the English notes.
// Re-running it replaces its own earlier output.
import fs from 'node:fs';
import {PERSONAS} from '../../../src/data/personas.js';

const DIR='scripts/research/release641';
const read=file=>JSON.parse(fs.readFileSync(`${DIR}/${file}`,'utf8'));
const DOGES={...read('doges-1205-1400.json'),...read('doges-1606-1797.json')};
const MARGRAVES=read('margraves.json');
const TRECCANI=read('treccani-sources.json');
const REVIEWED_AT='2026-11-30';
const DOGE_NOTE='Cargo electivo de la República de Venecia, no señorío familiar.';
// Government windows whose limits come from another article or from an approximate event.
const INFERRED=new Set(['MICHELE_MOROSINI_DOGE','ALVISE_MOCENIGO_III_DOGE','OTTO6BRAND','JUAN4BRAND','ALB3BRAND','JUAN5BRAND']);

const treccani=slug=>{
  const s=TRECCANI[slug];if(!s)throw Error('Unregistered Treccani source '+slug);
  const work=s.work==='Dizionario Biografico degli Italiani'?`Dizionario Biografico degli Italiani, vol. ${s.vol} (${s.year})`:s.work==='Enciclopedia Italiana'?'Enciclopedia Italiana (1934)':'Enciclopedia on line';
  return {titulo:`Treccani · ${work} · ${s.subject}`,url:`https://www.treccani.it/enciclopedia/${slug}/`};
};
const margraveSource=key=>{const s=MARGRAVES.sources[key];if(!s)throw Error('Unregistered source '+key);return s;};

const records={},persons=[],reviews={},notes={};
const review=(key,source,[locator,locatorEn],certainty='documented')=>{
  if(!locator||!locatorEn)throw Error('Missing locator '+key);
  reviews[key]={reviewedAt:REVIEWED_AT,editor:'El Árbol de Europa',certainty,sources:[{title:source.titulo,url:source.url,locator,locatorEn}]};
};
const documentation=pair=>pair?(notes[pair[0]]=pair[1],{documentacion:{notas:[{campo:'Fechas',texto:pair[0],estado:'aclaracion'}]}}):{};

for(const [id,d] of Object.entries(DOGES)){
  const refs=d.refs.map(treccani);
  const government={territorio:'Venecia',desde:d.desde,hasta:d.hasta,titulo:'Dogo',clase:'gobierno',condicion:'efectivo',nota:DOGE_NOTE};
  persons.push({id,nombre:d.nombre,dinastia:d.fam,reinos:['Venecia'],titulo:'Dogo',
    ...(d.nac?{nac:d.nac}:{}),...(d.nacAprox?{nacAprox:true}:{}),muer:d.muer,...(d.padre?{padre:d.padre}:{}),
    ...(d.aliases?{aliases:d.aliases}:{}),gobiernos:[government],...documentation(d.notaDoc)});
  records[id]={name:d.nombre,role:'Doge of Venice',aliases:d.aliases||[],resumen:d.resumen,summary:d.summary,parts:d.parts,refs};
  const L=d.loc;
  if(d.nac)review(`person:${id}:birth`,refs[0],L.birth,d.nacAprox?'approximate':'documented');
  review(`person:${id}:death`,refs[L.deathSource||0],L.death);
  if(d.padre)review(`person:${id}:father`,refs[0],L.father);
  review(`person:${id}:government:Venecia:${d.desde}:${d.hasta}:Dogo`,refs[L.governmentSource||0],L.government,INFERRED.has(id)?'inferred':'documented');
}

for(const [id,m] of Object.entries(MARGRAVES.people)){
  const refs=m.refs.map(margraveSource);
  const gobiernos=m.gob.map(([desde,hasta,condicion,note])=>{
    const nota=note&&MARGRAVES.notes[note];if(nota)notes[nota[0]]=nota[1];
    return {territorio:'Brandeburgo',desde,hasta,titulo:'Margrave',clase:'margraviato',condicion,...(nota?{nota:nota[0]}:{})};
  });
  persons.push({id,nombre:m.nombre,dinastia:'Ascania',reinos:['Brandeburgo'],titulo:'Margrave',
    ...(m.nac?{nac:m.nac}:{}),...(m.nacAprox?{nacAprox:true}:{}),muer:m.muer,...(m.padre?{padre:m.padre}:{}),
    aliases:[m.name,...(m.aliases||[])],gobiernos,...documentation(m.notaDoc)});
  records[id]={name:m.name,role:'Margrave of Brandenburg',aliases:[m.nombre,...(m.aliases||[])],resumen:m.resumen,summary:m.summary,parts:m.parts,refs};
  const pick=([index,es,en])=>[refs[index],[es,en]];
  const L=m.loc;
  if(m.nac){const [s,l]=pick(L.birth);review(`person:${id}:birth`,s,l,m.nacAprox?'approximate':'documented');}
  {const [s,l]=pick(L.death);review(`person:${id}:death`,s,l);}
  if(m.padre){const [s,l]=pick(L.father);review(`person:${id}:father`,s,l);}
  for(const g of gobiernos){const [s,l]=pick(L.government);review(`person:${id}:government:Brandeburgo:${g.desde}:${g.hasta}:Margrave`,s,l,INFERRED.has(id)||g.condicion==='pretensión'?'inferred':'documented');}
}

// Existing rulers keep their records; only the Brandenburg mandates are added.
const ADDED=Object.fromEntries(Object.entries(MARGRAVES.existing).map(([id,list])=>[id,list.map(g=>{
  const nota=g.nota&&MARGRAVES.notes[g.nota];if(nota)notes[nota[0]]=nota[1];
  review(`person:${id}:government:Brandeburgo:${g.desde}:${g.hasta}:${g.titulo}`,margraveSource(g.src),g.loc,g.condicion==='regencia'?'inferred':'documented');
  return {territorio:'Brandeburgo',desde:g.desde,hasta:g.hasta,titulo:g.titulo,clase:'margraviato',condicion:g.condicion,...(nota?{nota:nota[0]}:{})};
})]));

const ids=new Set(persons.map(p=>p.id));
const byId=new Map(PERSONAS.map(p=>[p.id,p]));
for(const id of Object.keys(ADDED))if(!byId.has(id))throw Error('Missing existing ruler '+id);
const updated=PERSONAS.filter(p=>!ids.has(p.id)).map(p=>{
  if(!ADDED[p.id])return p;
  const fresh=ADDED[p.id],same=g=>fresh.some(f=>f.territorio===g.territorio&&f.desde===g.desde&&f.hasta===g.hasta);
  return {...p,reinos:[...new Set([...(p.reinos||[]),'Brandeburgo'])],gobiernos:[...(p.gobiernos||[]).filter(g=>!same(g)),...fresh]};
});
const all=[...updated,...persons],known=new Set(all.map(p=>p.id));
for(const p of persons)if(p.padre&&!known.has(p.padre))throw Error('Missing parent '+p.padre);
for(const p of persons)if(byId.has(p.id)&&!DOGES[p.id]&&!MARGRAVES.people[p.id])throw Error('Duplicate '+p.id);

fs.writeFileSync('src/data/personas.js','export const PERSONAS = [\n'+all.map(p=>'  '+JSON.stringify(p)).join(',\n')+'\n];\n');
fs.mkdirSync('src/content/v641',{recursive:true});
fs.writeFileSync('src/content/v641/people.json',JSON.stringify(records,null,1)+'\n');
fs.writeFileSync('src/evidence/release641Reviews.js','// 6.4.1 · Individual reviews of the new doges and margraves and of the Brandenburg mandates added\n// to existing rulers. Generated by scripts/research/release641/build.mjs.\nexport const RELEASE_641_REVIEWS='+JSON.stringify(reviews,null,1)+';\n');
// Venetian family names are the same in English.
const families=Object.fromEntries([...new Set(Object.values(DOGES).map(d=>d.fam))].sort().map(f=>[f,f]));
fs.writeFileSync('src/features/english/vocabulary641.js','// 6.4.1 · English labels and notes of the new doges and margraves.\nexport const LABELS_641='+JSON.stringify(families,null,1)+';\nexport const NOTES_641='+JSON.stringify(notes,null,1)+';\n');
// Families of the new doges that had no dynasty page yet: Spanish pages are generated from the
// persons; these English entries give each one its route, without an editorial history.
const NEW_FAMILIES=['Bembo','Celsi','Contarini','Corner','Dolfin','Erizzo','Falier','Foscarini','Giustinian','Manin','Memmo','Molin','Pesaro','Pisani','Renier','Ruzzini','Sagredo','Soranzo','Tiepolo','Valier','Zeno','Ziani','Zorzi'];
const familyEntries=NEW_FAMILIES.map(name=>({key:name,es:name.toLowerCase(),en:name.toLowerCase(),name,summary:'',origin:'',history:'',legacy:'',editorial:false,houses:{}}));
fs.writeFileSync('src/features/english/venetianFamilies641.js','// 6.4.1 · English routes of the Venetian families of the new doges (no editorial history).\n// Generated by scripts/research/release641/build.mjs.\nexport const VENETIAN_FAMILIES_641='+JSON.stringify(familyEntries,null,1)+';\n');
console.log(`${persons.length} new people (${Object.keys(DOGES).length} doges, ${Object.keys(MARGRAVES.people).length} margraves); ${Object.keys(ADDED).length} existing rulers with Brandenburg mandates; ${Object.keys(reviews).length} reviews.`);
