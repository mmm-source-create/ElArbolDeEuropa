import {NOTES_642} from '../../../src/features/english/vocabulary642.js';
import fs from 'node:fs';
import {PERSONAS} from '../../../src/data/personas.js';
import {V642_RECORDS,PAPAL_SOURCES_642 as S} from '../../../src/content/v642/people.js';
import {PAPAL_TERMS} from '../../../src/domain/genealogy/papalTerms642.js';
import {PAPAL_SUCCESSION,PAPAL_CLAIMANTS,vacancyBetween} from '../../../src/domain/genealogy/papalSuccession.js';
import {historicalDate,validHistoricalEvent} from '../../../src/domain/time/historicalDates.js';
import {PAPAL_DEPENDENCIES_642} from '../../../src/cartography/papalDependencies642.js';
const people=new Map(PERSONAS.map(p=>[p.id,p])),events=[];
const source=(s,es,en)=>({title:s.titulo||s.title,url:s.url,locator:es,locatorEn:en});
const point=(id,personas,es,en,value,calendar,s)=>events.push({id,tipo:'acontecimiento',titulo:{es,en},personas,inicio:historicalDate(value,calendar),fuentes:[s],destino:{tipo:'persona',id:personas[0]}});
for(const id of PAPAL_SUCCESSION){const t=PAPAL_TERMS[id];events.push({id:`pontificate-${id}`,tipo:'pontificado',titulo:{es:`Pontificado de ${people.get(id).nombre}`,en:`Pontificate of ${t.nombreIngles}`},personas:[id],inicio:t.inicio,fin:t.fin,fuentes:t.fuentes,destino:{tipo:'persona',id}});}
const rivalKeys={ANTIPAPA_CLEMENTE7:'clement',ANTIPAPA_BENEDICTO13:'benedict',ANTIPAPA_ALEJANDRO5:'alexander',ANTIPAPA_JUAN23:'john',AMEDEO8SAB:'felix'};
for(const [id,key]of Object.entries(rivalKeys)){
 const t=PAPAL_TERMS[id];events.push({id:`obedience-${id}`,tipo:'pontificado_disputado',titulo:{es:`${id==='AMEDEO8SAB'?'Félix V':people.get(id).nombre} · obediencia pontificia`,en:`${id==='AMEDEO8SAB'?'Felix V':V642_RECORDS[id].name} · papal obedience`},personas:[id],inicio:t.inicio,fin:t.fin,fuentes:[source(S[key],`Elección: ${t.inicio.valor}; ${key==='john'?'deposición':'fin de la pretensión'}: ${t.fin.valor}.`,`Election: ${t.inicio.valor}; ${key==='john'?'deposition':'end of claim'}: ${t.fin.valor}.`)],destino:{tipo:'persona',id}});
 for(const field of ['nac','muer']){
  const d=people.get(id).documentacion?.fechas?.[field];if(!d)throw Error('Missing detailed date '+id+' '+field);
  const dates=d.tipo==='intervalo'?{inicio:{...historicalDate(String(d.desde),d.calendario,d.certeza||'aproximada'),intervaloIncertidumbre:{desde:historicalDate(String(d.desde),d.calendario),hasta:historicalDate(String(d.hasta),d.calendario)}}}:{inicio:Object.fromEntries(Object.entries(d).filter(([k])=>['valor','calendario','precision','certeza','alternativas'].includes(k)))};
  events.push({id:`${field==='nac'?'birth':'death'}-${id}`,tipo:field==='nac'?'nacimiento':'fallecimiento',titulo:{es:`${field==='nac'?'Nacimiento':'Fallecimiento'} de ${people.get(id).nombre}`,en:`${field==='nac'?'Birth':'Death'} of ${V642_RECORDS[id].name}`},personas:[id],...dates,notas:{es:d.nota,en:NOTES_642[d.nota]},fuentes:d.fuentes,destino:{tipo:'persona',id}});
 }
}
for(let i=1;i<PAPAL_SUCCESSION.length;i++){
 const a=PAPAL_SUCCESSION[i-1],b=PAPAL_SUCCESSION[i],v=vacancyBetween(a,b);if(!v)continue;
 events.push({id:`vacancy-${a}-${b}`,tipo:'sede_vacante',titulo:{es:v.romanOnly?'Sede romana vacante':'Sede vacante',en:v.romanOnly?'Roman see vacant':'Sede vacante'},personas:[a,b],inicio:v.inicio,fin:v.fin,fuentes:[...PAPAL_TERMS[a].fuentes,...PAPAL_TERMS[b].fuentes],destino:{tipo:'persona',id:b}});
}
point('clement-vii-coronation',['ANTIPAPA_CLEMENTE7'],'Coronación de Clemente VII en Fondi','Coronation of Clement VII at Fondi','1378-10-31','juliano',source(S.clementDhs,'Coronado en Fondi el 31 de octubre de 1378.','Crowned at Fondi on 31 October 1378.'));
point('clement-vii-avignon',['ANTIPAPA_CLEMENTE7'],'Entrada de Clemente VII en Aviñón','Clement VII enters Avignon','1379-06-20','juliano',source(S.clementDhs,'Entrada solemne en Aviñón el 20 de junio de 1379.','Solemn entry into Avignon on 20 June 1379.'));
point('benedict-xiii-deposition',['ANTIPAPA_BENEDICTO13'],'Deposición de Benedicto XIII en Constanza','Deposition of Benedict XIII at Constance','1417-07-26','juliano',source(S.benedict,'Deposición por el concilio el 26 de julio de 1417.','Deposition by the council on 26 July 1417.'));
point('cossa-recognises-martin',['ANTIPAPA_JUAN23','PAPA_MARTIN5'],'Baldassare Cossa reconoce a Martín V','Baldassare Cossa recognises Martin V','1419-06-23','juliano',source(S.john,'Cossa comparece ante Martín V en Florencia el 23 de junio de 1419 y lo reconoce.','Cossa appeared before Martin V at Florence on 23 June 1419 and recognised him.'));
point('felix-ducal-abdication',['AMEDEO8SAB'],'Renuncia ducal de Amadeo VIII','Amadeus VIII relinquishes the duchy','1440-01-06','juliano',source(S.felix,'Renuncia definitiva a la dignidad ducal el 6 de enero de 1440.','Definitive renunciation of ducal rank on 6 January 1440.'));
point('avignon-royal-cession',['FEL4FRA','CARLOS2NAP'],'Cesión de los derechos reales sobre Aviñón','Cession of royal rights over Avignon','1290-09-15','juliano',{title:'BnF · CCFr · Cession des droits sur Avignon',url:'https://ccfr.bnf.fr/portailccfr/ark:/16871/004D36G13264',locator:'Folio 213: París, octava de la Natividad de la Virgen de 1290; normalización litúrgica al 15 de septiembre (juliano).',locatorEn:'Folio 213: Paris, octave of the Nativity of the Virgin in 1290; liturgical normalisation to 15 September (Julian).'});
point('avignon-purchase',['JUANA1NAP','PAPA_CLEMENTE6'],'Venta de Aviñón a Clemente VI','Sale of Avignon to Clement VI','1348-06-09','juliano',{title:'BnF · CCFr · Acte de vente de la ville d’Avignon',url:'https://ccfr.bnf.fr/portailccfr/ark:/16871/004D36G10832',locator:'Folio 80, acto de venta fechado el 9 de junio de 1348; copia de 1356 de un vidimus.',locatorEn:'Folio 80, deed of sale dated 9 June 1348; a 1356 copy of a vidimus.'});
for(const [relationId,field,person,es,en]of [
 ['naples-papacy','investiture','CARLOS1ANJ','Investidura de Carlos de Anjou','Investiture of Charles of Anjou'],
 ['naples-papacy','habsburgInvestiture','CARLOS6HRE','Investidura napolitana de Carlos VI','Neapolitan investiture of Charles VI'],
 ['naples-papacy','bourbonInvestiture','CARLOS3ESP','Investidura napolitana de Carlos de Borbón','Neapolitan investiture of Charles of Bourbon'],
 ['ferrara-papacy','investiture','BORSOESTE','Investidura ducal de Borso de Este','Ducal investiture of Borso d’Este'],
 ['parma-papacy','investiture','PIERLUIGIFARNESE_DUCA','Investidura de Pier Luigi Farnesio','Investiture of Pier Luigi Farnese'],
 ]){const r=PAPAL_DEPENDENCIES_642.find(r=>r.id===relationId);events.push({id:`${relationId}-${field}`,tipo:'investidura',titulo:{es,en},personas:[person],inicio:r.dates[field],fuentes:r.sources,destino:{tipo:'persona',id:person}});}
if(new Set(events.map(e=>e.id)).size!==events.length)throw Error('Duplicate events');
for(const e of events){if(!validHistoricalEvent(e))throw Error('Invalid event '+e.id);for(const id of e.personas)if(!people.has(id))throw Error('Missing person '+id);}
fs.writeFileSync('src/data/datedEvents642.json',JSON.stringify(events,null,2)+'\n');console.log(events.length+' dated events');
