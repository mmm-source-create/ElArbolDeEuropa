import fs from 'node:fs';
import {PERSONAS} from '../../../src/data/personas.js';
import {V642_RECORDS,PAPAL_SOURCES_642 as S} from '../../../src/content/v642/people.js';
import {PAPAL_TERMS} from '../../../src/domain/genealogy/papalTerms642.js';
import {historicalDate,formatHistoricalDate} from '../../../src/domain/time/historicalDates.js';
const reviews={},notes={};const stamp='2026-11-30';
const located=(s,es,en)=>({title:s.titulo||s.title,url:s.url,locator:es,locatorEn:en});
const ref={
 clement:located(S.clementDhs,'Datos biográficos y elección: nacimiento en Annecy en 1342; elección el 20 de septiembre de 1378; muerte el 16 de septiembre de 1394.','Biographical data and election: born at Annecy in 1342; elected 20 September 1378; died 16 September 1394.'),
 benedict:located(S.benedict,'Párrafos iniciales: nacimiento discutido entre 1328–1329 y 1342–1343; elección el 28 de septiembre de 1394. Última etapa: deposición el 26 de julio de 1417; muerte fechada el 23 de mayo de 1423 o el 29 de noviembre de 1422.','Opening paragraphs: disputed birth in 1328–1329 or 1342–1343; election on 28 September 1394. Final period: deposition on 26 July 1417; death dated 23 May 1423 or 29 November 1422.'),
 alexander:located(S.alexander,'Comienzo: nacimiento hacia 1340. Elección el 26 de junio de 1409; último periodo: fallecimiento en Bolonia el 3 de mayo de 1410.','Opening: birth around 1340. Election on 26 June 1409; final period: death at Bologna on 3 May 1410.'),
 john:located(S.john,'Comienzo: nacimiento hacia 1360–1365. Elección el 17 de mayo de 1410; suspensión el 24 y deposición el 29 de mayo de 1415. Último párrafo: muerte en Florencia el 27 de diciembre de 1419.','Opening: birth around 1360–1365. Election on 17 May 1410; suspension on 24 and deposition on 29 May 1415. Final paragraph: death at Florence on 27 December 1419.'),
 felix:located(S.felix,'Nacimiento el 4 de septiembre de 1383; elección el 5 de noviembre de 1439; renuncia el 7 de abril de 1449; fallecimiento en Ginebra el 7 de enero de 1451.','Born 4 September 1383; elected 5 November 1439; resigned 7 April 1449; died at Geneva on 7 January 1451.'),
};
const calendarSource={title:'Smithsonian National Postal Museum · Gregorian calendar reform',url:'https://postalmuseum.si.edu/object/npm_1984.0014.2712',locator:'Reforma de 1582: al jueves 4 de octubre siguió el viernes 15 de octubre. Las fechas pontificias anteriores se conservan en calendario juliano y las posteriores en gregoriano.',locatorEn:'The 1582 reform: Thursday 4 October was followed by Friday 15 October. Earlier papal dates retain the Julian calendar and later dates the Gregorian calendar.'};
const addReview=(key,sources,certainty='documented',extra={})=>reviews[key]={reviewedAt:stamp,editor:'El Árbol de Europa',certainty,sources,...(key.includes(':government:')?{dateSources:{desdeFecha:sources,hastaFecha:sources}}:{}),...extra};
const doc=(value,source,note,certainty='documentada',extra={})=>({tipo:'precisa',...historicalDate(value,'juliano',certainty),nota:note,fuentes:[source],...extra});
const birthNotes={
 clement:['Nacimiento documentado en 1342; no se conoce mes ni día.','Birth is documented in 1342; month and day are unknown.'],
 benedict:['El nacimiento de Pedro de Luna se sitúa tradicionalmente en 1328–1329; otros estudios proponen 1342–1343.','Pedro de Luna’s birth is traditionally placed in 1328–1329; other studies propose 1342–1343.'],
 alexander:['Nacimiento aproximado hacia 1340; no se conoce mes ni día.','Approximate birth around 1340; month and day are unknown.'],
 john:['Treccani sitúa el nacimiento hacia 1360–1365; la Opera di Santa Maria del Fiore propone hacia 1370. No se conoce mes ni día.','Treccani places the birth around 1360–1365; the Opera di Santa Maria del Fiore proposes around 1370. Month and day are unknown.'],
 felix:['Nacimiento y fallecimiento documentados en el calendario juliano.','Birth and death are documented in the Julian calendar.'],
};
Object.values(birthNotes).forEach(([es,en])=>notes[es]=en);
const benDeath=['La crónica de Martín de Alpartil fecha la muerte el 23 de mayo de 1423; algunos biógrafos proponen el 29 de noviembre de 1422. Ambas fechas corresponden al calendario juliano.','Martín de Alpartil’s chronicle dates the death to 23 May 1423; some biographers propose 29 November 1422. Both dates are in the Julian calendar.'];notes[benDeath[0]]=benDeath[1];
const governmentNotes={
 clement:['Pontificado de la obediencia de Aviñón, rival de la línea romana.','Pontificate of the Avignon obedience, rival to the Roman line.'],
 benedict:['Pontificado de la obediencia de Aviñón; el Concilio de Constanza lo depuso el 26 de julio de 1417.','Pontificate of the Avignon obedience; the Council of Constance deposed him on 26 July 1417.'],
 benedictClaim:['Pretensión mantenida en Peñíscola después de la deposición conciliar y de la elección de Martín V.','Claim maintained at Peñíscola after conciliar deposition and Martin V’s election.'],
 alexander:['Elegido por el Concilio de Pisa; Gregorio XII y Benedicto XIII conservaron sus obediencias.','Elected by the Council of Pisa; Gregory XII and Benedict XIII retained their obediences.'],
 john:['Pontificado de la obediencia de Pisa hasta la deposición por el Concilio de Constanza.','Pontificate of the Pisan obedience until deposition by the Council of Constance.'],
 felix:['Elegido por el Concilio de Basilea frente a Eugenio IV. Aceptó después de deliberar; la renuncia de 1449 fue seguida del reconocimiento de Nicolás V.','Elected by the Council of Basel in opposition to Eugene IV. He accepted after deliberation; his resignation in 1449 was followed by recognition of Nicholas V.'],
};Object.values(governmentNotes).forEach(([es,en])=>notes[es]=en);
const government=(id,key,start,end)=>({territorio:'Estados Pontificios',desde:Number(start.slice(0,4)),hasta:Number(end.slice(0,4)),titulo:'Antipapa',clase:'pontificado',condicion:'pretensión',desdeFecha:start,hastaFecha:end,calendarioFechas:'juliano',nota:governmentNotes[key][0]});
const newPeople=[
 {id:'ANTIPAPA_CLEMENTE7',nombre:'Clemente VII de Aviñón',dinastia:'Ginebra',nac:1342,muer:1394,key:'clement'},
 {id:'ANTIPAPA_BENEDICTO13',nombre:'Benedicto XIII de Aviñón',dinastia:'Luna',nac:1328,nacAprox:true,muer:1423,key:'benedict'},
 {id:'ANTIPAPA_ALEJANDRO5',nombre:'Alejandro V de Pisa',dinastia:'Sin casa identificada',nac:1340,nacAprox:true,muer:1410,key:'alexander'},
 {id:'ANTIPAPA_JUAN23',nombre:'Juan XXIII de Pisa',dinastia:'Cossa',nac:1360,nacAprox:true,muer:1419,key:'john'},
].map(({key,...p})=>{
 const t=PAPAL_TERMS[p.id],r=V642_RECORDS[p.id];let birth=doc(String(p.nac),ref[key],birthNotes[key][0],p.nacAprox?'aproximada':'documentada');
 if(key==='benedict'){birth.certeza='discutida';birth.alternativas=['1329','1342','1343'].map(d=>historicalDate(d,'juliano'));}
 if(key==='john')birth={tipo:'intervalo',desde:1360,hasta:1370,calendario:'juliano',precision:'ano',certeza:'discutida',nota:birthNotes.john[0],fuentes:[ref.john,located(S.johnArtwork,'La ficha de la obra fecha el nacimiento hacia 1370.','The artwork entry dates the birth to about 1370.')]};
 const death=doc(key==='john'?'1419-12-27':t.fin.valor,ref[key],key==='benedict'?benDeath[0]:'Fecha documentada en el calendario juliano.',key==='benedict'?'discutida':'documentada',key==='benedict'?{alternativas:t.fin.alternativas}:{});
 notes['Fecha documentada en el calendario juliano.']='A documented date in the Julian calendar.';
 const govs=key==='benedict'?[government(p.id,key,'1394-09-28','1417-07-26'),government(p.id,'benedictClaim','1417-07-26','1423-05-23')]:[government(p.id,key,t.inicio.valor,t.fin.valor)];
 addReview(`person:${p.id}:birth`,birth.fuentes,['benedict','john'].includes(key)?'disputed':p.nacAprox?'approximate':'documented');
 addReview(`person:${p.id}:death`,[ref[key]],key==='benedict'?'disputed':'documented');
 for(const g of govs)addReview(`person:${p.id}:government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`,[ref[key],calendarSource],key==='benedict'?'disputed':'documented',{precision:'day'});
 return {...p,reinos:['Estados Pontificios'],titulo:'Antipapa',aliases:r.aliases,gobiernos:govs,documentacion:{fechas:{nac:birth,muer:death},notas:[{campo:'Fechas',estado:key==='benedict'?'discutida':'aclaracion',texto:birthNotes[key][0]},...(key==='benedict'?[{campo:'Fallecimiento',estado:'discutida',texto:benDeath[0]}]:[])]}};
});
let people=PERSONAS.filter(p=>!newPeople.some(n=>n.id===p.id)).map(p=>{
 if(p.id==='AMEDEO8SAB'){
  const t=PAPAL_TERMS[p.id],g=government(p.id,'felix',t.inicio.valor,t.fin.valor);
  addReview(`person:${p.id}:government:Estados Pontificios:1439:1449:Antipapa`,[ref.felix,calendarSource],'documented',{precision:'day'});
  for(const field of ['birth','death'])addReview(`person:${p.id}:${field}`,[ref.felix],'documented',{precision:'day'});
  return {...p,aliases:[...new Set([...(p.aliases||[]),...V642_RECORDS[p.id].aliases])],reinos:[...new Set([...p.reinos,'Estados Pontificios'])],gobiernos:[...p.gobiernos.filter(x=>x.titulo!=='Antipapa'),g],documentacion:{...p.documentacion,fechas:{...p.documentacion?.fechas,nac:doc('1383-09-04',ref.felix,birthNotes.felix[0]),muer:doc('1451-01-07',ref.felix,birthNotes.felix[0])}}};
 }
 const t=PAPAL_TERMS[p.id];if(!t||t.branch)return p;
 const governments=p.gobiernos.map(g=>{
  if(g.titulo!=='Papa')return g;
  if(g.desde!==Number(t.inicio.valor.slice(0,4))||g.hasta!==Number(t.fin.valor.slice(0,4)))return g; // Territorial intervals remain distinct from the institutional pontificate.
  const calendars=t.inicio.calendario===t.fin.calendario?{calendarioFechas:t.inicio.calendario}:{calendarioDesde:t.inicio.calendario,calendarioHasta:t.fin.calendario};
  addReview(`person:${p.id}:government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`,[...t.fuentes,calendarSource],t.nota?'disputed':'documented',{precision:'day',...(t.nota?{note:t.nota.es,noteEn:t.nota.en}:{})});
  if(t.nota)notes[t.nota.es]=t.nota.en;
  return {...g,desdeFecha:t.inicio.valor,hastaFecha:t.fin.valor,...calendars};
 });
 return {...p,gobiernos:governments,...(t.nota?{documentacion:{...p.documentacion,notas:[...(p.documentacion?.notas||[]).filter(n=>n.campo!=='Cronología pontificia'),{campo:'Cronología pontificia',estado:'discutida',texto:t.nota.es}]}}:{})};
});
people.push(...newPeople);fs.writeFileSync('src/data/personas.js','export const PERSONAS = [\n'+people.map(p=>'  '+JSON.stringify(p)+',').join('\n')+'\n];\n');
fs.writeFileSync('src/evidence/release642Reviews.js','export const RELEASE_642_REVIEWS='+JSON.stringify(reviews,null,2)+';\n');
fs.writeFileSync('src/features/english/vocabulary642.js','export const LABELS_642={Antipapa:"Antipope","Duque / Antipapa":"Duke / Antipope","Cronología pontificia":"Papal chronology","Obediencia de Aviñón":"Avignon obedience","Obediencia de Pisa":"Pisan obedience","Concilio de Basilea":"Council of Basel"};\nexport const NOTES_642='+JSON.stringify(notes,null,2)+';\n');
console.log(people.length+' personas; '+Object.keys(reviews).length+' revisiones.');
