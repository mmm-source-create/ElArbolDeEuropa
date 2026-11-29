import fs from 'node:fs';
import {PERSONAS} from '../../../src/data/personas.js';
const records=JSON.parse(fs.readFileSync('src/content/v6311/people.json'));
const locators=JSON.parse(fs.readFileSync('scripts/research/release6311/fact-locators.json'));
const by=new Map(PERSONAS.map(p=>[p.id,p]));const reviews={};
const review=(key,source,locator,locatorEn,certainty='documented',extra={})=>{reviews[key]={reviewedAt:'2026-11-29',editor:'El Árbol de Europa',certainty,sources:[{title:source.titulo,url:source.url,locator,locatorEn}],...extra};};
for(const [id,r]of Object.entries(records)){
 const p=by.get(id),f=locators[id];const primary=r.refs[0];
 for(const [kind,field,flag]of [['birth','nac','nacAprox'],['death','muer','muerAprox']]){
  if(p[field]==null||!f[kind])continue;
  let source=primary;
  if(id==='GINEVRASFORZA')source=r.refs.at(-1);
  if(id==='LUDOVICO3GONZAGA'&&kind==='birth'||id==='VILLIERSISLEADAM'&&kind==='birth'||id==='JEANDELAVALETTE'&&kind==='birth'||id==='ALFONSO2CARRETTO'&&kind==='birth')source=r.refs.at(-1);
  if(id==='FABIOPETRUCCI')source=kind==='birth'?r.refs[1]:r.refs[2];
  const certainty=p[flag]?'approximate':'documented';
  review(`person:${id}:${kind}`,source,f[kind],`${r.name}: ${kind==='birth'?'birth':'death'} passage, ${p[flag]?'approximately ':''}${p[field]}. ${id==='BERTASUABIALOR'?'Medieval Lands, chapter 1.A, wife of Mathieu I; death between October 1194 and March 1195.':id==='YOLANDAANJOUBAR'?'Medieval Lands, chapter 3.A, wife of Ferry of Vaudémont, gives 1484; other chronologies give 1483.':id==='JUAN2LORENA'&&kind==='birth'?'Deutsche Biographie authority heading gives 1424; some art catalogues use 1426.':id==='LUDOVICO3GONZAGA'&&kind==='birth'?'Palazzo Ducale, Il Medagliere, entry 3: Ludovico II, 1412–1478, the second Marquis of Mantua.':id==='GINEVRASFORZA'?'Rodríguez-Mesa, Estudios Románicos 31 (2022), page 20, footnote 3: Ginevra’s dates and paternal family.':'Biographical heading or the paragraph concerning the beginning or end of the subject’s life.'}`,certainty);
 }
 for(const kind of ['padre','madre'])if(p[kind]&&by.has(p[kind])){
  const parent=by.get(p[kind]);let source=primary;
  if(primary.url.includes('deutsche-biographie')&&r.refs.some(x=>x.url.includes('fmg.ac')))source=r.refs.find(x=>x.url.includes('fmg.ac'));
  const chapter=source.url.includes('fmg.ac')?'Medieval Lands, entrada de '+r.name+' en los capítulos ducales de Lorena':'Párrafo genealógico de la biografía de '+r.name;
  review(`person:${id}:${kind==='padre'?'father':'mother'}`,source,`${chapter}: filiación con ${parent.nombre}.`,`${source.url.includes('fmg.ac')?'Medieval Lands, Lorraine ducal chapters, entry':'Genealogical paragraph of the biographical entry for'} ${r.name}: ${kind==='padre'?'father':'mother'}, ${records[parent.id]?.name||parent.nombre}.`);
 }
 for(const spouse of p.conyuges||[]){if(!by.has(spouse))continue;
  let source=primary;if(r.refs.some(x=>x.url.includes('fmg.ac')))source=r.refs.find(x=>x.url.includes('fmg.ac'));
  review(`person:${id}:spouse:${spouse}`,source,`Entrada de ${r.name}, párrafo del matrimonio con ${by.get(spouse).nombre}.`,`Entry for ${r.name}, passage concerning the marriage to ${records[spouse]?.name||by.get(spouse).nombre}.`);
 }
 for(const g of p.gobiernos||[]){if(!f.government)continue;let source=primary;
  if(f.government.startsWith('Medieval Lands'))source=r.refs.find(x=>x.url.includes('fmg.ac'))||primary;
  if(id==='LUDOVICO3GONZAGA')source=r.refs[1];
  if(id==='GIANFRANCESCO2PICO')source=r.refs[1];
  if(id==='NINOVISCONTI'&&g.territorio==='República de Pisa')source=r.refs[1];
  const en=`${r.name}: passages concerning accession, interruptions and the end of rule; ${g.territorio}, ${g.desde}–${g.hasta}. ${g.condicion==='titular'?'This interval concerns retention of a title without effective government.':'The yearly interval is derived from the dated events in the biography.'}`;
  review(`person:${id}:government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`,source,f.government,en,'inferred');
 }
}
const fm={titulo:'Foundation for Medieval Genealogy · Dukes of Lorraine',url:'https://fmg.ac/Projects/MedLands/LORRAINE.htm'};
const oldParents=[['ISABLORENA','father','CARLOS2LORENA'],['FRANCISCO1LORENA','father','ANTONIOLORENA'],['CLAUDIOGUISA','father','RENATO2LORENA'],['MARGARETLORALEN','mother','YOLANDAANJOUBAR'],['CHARLES5LOR','father','NICOLASFRANLORENA']];
for(const [id,kind,parent]of oldParents)review(`person:${id}:${kind}`,fm,`Capítulos 1–3, lista de hijos de ${by.get(parent).nombre}: incluye a ${by.get(id).nombre}.`,`Chapters 1–3, children of ${records[parent].name}: includes ${by.get(id).nombre}.`);
for(const [id,parent]of [['FRAN2GONZAGA','FEDERICO1GONZAGA'],['ISABELGONZAGAURBINO','FEDERICO1GONZAGA'],['HERC1ESTE','NICCOLO3ESTE'],['LUISAMARIAGONZAGA','CARLOS1GONZAGANEVERS']])review(`person:${id}:father`,records[parent].refs[0],`Biografía de ${records[parent].name}, relación de descendientes: ${by.get(id).nombre}.`,`Biography of ${records[parent].name}, children: ${by.get(id).nombre}.`);
// Extra Bar mandates derive from the recorded Lorraine chronology AND the joint ducal inheritance.
const barSource={titulo:'Académie des sciences de Göttingen · Lothringen/Bar',url:'https://adw-goe.de/en/digitale-bibliothek/hoefe-und-residenzen-im-spaetmittelalterlichen-reich/id/rf15_I_121220-29/'};
for(const p of PERSONAS)for(const g of p.gobiernos||[])if(g.territorio==='Bar'&&['RENATOANJOU','RENATO2LORENA','ANTONIOLORENA','FRANCISCO1LORENA','CARLOS3LOR','ENRIQUE2LORENA','NICOLALORENA','FRANCISCO2LORENA','CARLOS4LORENA','NICOLASFRANLORENA','CHARLES5LOR','LEOPOLDLORENA','FRAN1HRE','STAN1LESZ'].includes(p.id)){
 const key=`person:${p.id}:government:Bar:${g.desde}:${g.hasta}:${g.titulo}`;
 const s=records[p.id]?.refs[0]||fm;
 review(key,s,`Entrada de ${p.nombre}, sucesión y cronología ducal; se cruza con la historia de la unión de Bar y Lorena.`,`Entry for ${records[p.id]?.name||p.nombre}, ducal succession and chronology, read alongside the history of the Bar–Lorraine inheritance.`,'inferred');
 reviews[key].sources.push({title:barSource.titulo,url:barSource.url,locator:'Historia territorial, herencia de Renato de Anjou y unión de Bar con Lorena bajo Renato II desde 1480.',locatorEn:'Territorial history: René of Anjou’s inheritance and the union of Bar with Lorraine under René II from 1480.'});
}
reviews['person:YOLANDAANJOUBAR:death'].sources.push({title:records.YOLANDAANJOUBAR.refs[1].titulo,url:records.YOLANDAANJOUBAR.refs[1].url,locator:'Sigilla, notice 45669, Général: naissance 1428, mort 1483. La discrepancia con 1484 en Medieval Lands se conserva.',locatorEn:'Sigilla, record 45669, General: birth 1428, death 1483. The difference from Medieval Lands’ 1484 is retained.'});
fs.writeFileSync('src/evidence/release6311Reviews.js','// Individual fact reviews; yearly government windows derived from events remain inferred.\nexport const RELEASE_6311_REVIEWS='+JSON.stringify(reviews,null,2)+';\n');
console.log(Object.keys(reviews).length,'individual reviews');
