// 6.4.5 · Reproducible transcription of the dated selection: GND vital dates and hand-checked acts.
// Run from the root after `npm run generate`; reads only the files of this folder.
import fs from 'node:fs';
import {PERSONAS} from '../../../src/data/personas.js';
import {HISTORICAL_EVENTS as EARLIER} from '../../../src/data/historicalEvents.js';
import {EVENTOS_HISTORICOS} from '../../../src/data/historias.js';
import {TRANSLATED_PEOPLE} from '../../../src/features/english/translatedRoutes.js';
import {historicalDate,validHistoricalEvent,formatHistoricalDate,calendarLabel} from '../../../src/domain/time/historicalDates.js';
const dir='scripts/research/release645/';
const people=new Map(PERSONAS.map(p=>[p.id,p])),routes=new Map(TRANSLATED_PEOPLE.map(p=>[p.id,p]));
const profiles=JSON.parse(fs.readFileSync('src/generated/englishProfilesRuntime.json','utf8')).profiles;
const nameEn=id=>{const n=profiles[id]?.name;if(!n)throw Error('Missing English name '+id);return n;};
const legacy=new Set(EVENTOS_HISTORICOS.map(e=>e.id));
const gnd=JSON.parse(fs.readFileSync(dir+'gnd-records.json','utf8'));
const dmy=v=>v.split('-').reverse().join('.');
const events=[];
for(const line of fs.readFileSync(dir+'vital-selection.txt','utf8').split('\n')){
 if(!line||line.startsWith('#'))continue;
 const [id,tipo,date,cal]=line.split(' '),g=gnd[id],birth=tipo==='nacimiento';
 if(g[birth?'birth':'death']!==date)throw Error(`GND does not record ${date} for ${id}`);
 if(+date.slice(0,4)!==people.get(id)[birth?'nac':'muer'])throw Error(`Year differs from the profile: ${id}`);
 const place=g[birth?'birthPlace':'deathPlace'];
 events.push({id:`key645-${birth?'birth':'death'}-${id.toLowerCase()}`,seleccion:'6.4.5',tipo,
  titulo:{es:`${birth?'Nacimiento':'Fallecimiento'} de ${people.get(id).nombre}`,en:`${birth?'Birth':'Death'} of ${nameEn(id)}`},
  personas:[id],inicio:historicalDate(date,cal),
  fuentes:[{title:`Deutsche Nationalbibliothek · Ficha de autoridad GND · ${g.name}`,url:`https://d-nb.info/gnd/${g.gnd}`,
   locator:`Datos de vida de la ficha: ${birth?'nacimiento':'muerte'} el ${dmy(date)}${place?` en ${place}`:''}.`,
   locatorEn:`Life data in the record: ${birth?'born':'died'} ${dmy(date)}${place?` at ${place}`:''}.`}],
  destino:{tipo:'persona',id}});
}
const vital=events.length;
for(const line of fs.readFileSync(dir+'selection.psv','utf8').trim().split('\n')){
 const columns=line.split('|');if(columns.length!==12)throw Error(`Expected 12 columns: ${columns[0]}`);
 const [key,tipo,es,en,start,end,cal,ids,url,title,locator,locatorEn]=columns,personas=ids.split(',');
 events.push({id:`key645-${key.toLowerCase().replaceAll('_','-')}`,seleccion:'6.4.5',...(legacy.has(key)?{eventoBaseId:key}:{}),tipo,titulo:{es,en},personas,inicio:historicalDate(start,cal),...(end?{fin:historicalDate(end,cal)}:{}),fuentes:[{title,url,locator,locatorEn}],destino:{tipo:'persona',id:personas[0]}});
}
const byKey=key=>events.find(e=>e.id===`key645-${key.toLowerCase().replaceAll('_','-')}`);
const note=(key,es,en)=>byKey(key).notas={es,en};
note('MURET_1213','La enciclopedia da el 13 de septiembre y recoge el 12 que proponen otras versiones; se conservan ambas fechas.','The encyclopedia gives 13 September and records the 12th proposed by other accounts; both dates are kept.');
byKey('MURET_1213').inicio={...historicalDate('1213-09-13','juliano','discutida'),alternativas:[historicalDate('1213-09-12','juliano','discutida')]};
note('BOLONIA_1530','Dos días antes, el 22 de febrero, Carlos recibió en la capilla del Palacio Público la corona de hierro de rey de Italia.','Two days earlier, on 22 February, Charles received the iron crown of the King of Italy in the chapel of the Palazzo Pubblico.');
byKey('BOLONIA_1530').hitos=[{titulo:{es:'Coronación con la corona de hierro',en:'Coronation with the iron crown'},fecha:historicalDate('1530-02-22','juliano'),fuentes:byKey('BOLONIA_1530').fuentes}];
note('VERSALLES_1770','La boda por poderes se había celebrado en Viena el 19 de abril. El 16 de mayo tuvo lugar la ceremonia en la capilla real de Versalles.','The proxy wedding had been celebrated in Vienna on 19 April. The ceremony in the Royal Chapel at Versailles took place on 16 May.');
byKey('VERSALLES_1770').hitos=[{titulo:{es:'Boda por poderes en Viena',en:'Proxy wedding in Vienna'},fecha:historicalDate('1770-04-19','gregoriano'),fuentes:byKey('VERSALLES_1770').fuentes}];
note('NUEVA_PLANTA_1707','Es el primero de los decretos de Nueva Planta, dos meses después de Almansa. Cataluña y Mallorca recibieron los suyos en 1715 y 1716.','It is the first of the Nueva Planta decrees, two months after Almansa. Catalonia and Majorca received theirs in 1715 and 1716.');
note('TORDESILLAS_1494','Fecha de la firma en Tordesillas. Las ratificaciones de ambas coronas siguieron en julio y septiembre.','Date of signature at Tordesillas. Both crowns ratified it in July and September.');
const earlierIds=new Set(EARLIER.filter(e=>e.seleccion!=='6.4.5').map(e=>e.id));
const earlierKeys=new Set(EARLIER.filter(e=>e.seleccion!=='6.4.5').map(e=>`${e.tipo}:${e.personas.join()}:${e.inicio.valor}`));
for(const e of events){
 if(!validHistoricalEvent(e))throw Error('Invalid event '+e.id);
 if(earlierIds.has(e.id)||earlierKeys.has(`${e.tipo}:${e.personas.join()}:${e.inicio.valor}`))throw Error('Already registered '+e.id);
 for(const id of e.personas){if(!people.has(id))throw Error('Unknown person '+id);if(!routes.get(id)?.en)throw Error('Missing English route '+id);}
}
if(new Set(events.map(e=>e.id)).size!==events.length)throw Error('Duplicate events');
events.sort((a,b)=>a.inicio.valor.localeCompare(b.inicio.valor)||a.id.localeCompare(b.id));
fs.writeFileSync('src/data/datedEvents645.json',JSON.stringify(events,null,2)+'\n');
const kinds=Object.entries(events.reduce((c,e)=>(c[e.tipo]=(c[e.tipo]||0)+1,c),{}));
const KIND={nacimiento:['nacimientos','births'],fallecimiento:['fallecimientos','deaths'],matrimonio:['matrimonios','marriages'],coronacion:['coronaciones','coronations'],batalla:['batallas','battles'],tratado:['paces y tratados','peaces and treaties'],acto:['decretos','decrees']};
for(const locale of ['es','en']){
 const en=locale==='en';
 let out=en?'# Dated births, deaths, marriages, coronations, battles and peaces · 6.4.5\n\n':'# Nacimientos, muertes, matrimonios, coronaciones, batallas y paces con fecha · 6.4.5\n\n';
 out+=en?`${events.length} records, all with day precision: ${kinds.map(([k,n])=>`${n} ${KIND[k][1]}`).join(', ')}.\n\n${vital} vital dates come from the GND authority records already used by the tree; each record was re-read through lobid and must give the same day, and the same year as the profile. Dates before 15 October 1582 are Julian. Later dates are included only for jurisdictions using the Gregorian calendar at the time (France, Spain, Portugal, Poland, the Habsburg lands and Brandenburg-Prussia from 1700). England, Scandinavia and Russia are left out until their calendar can be stated.\n\nThe other ${events.length-vital} acts were checked one by one against the cited page. Muret keeps both proposed days.\n\n`:`${events.length} registros, todos con precisión de día: ${kinds.map(([k,n])=>`${n} ${KIND[k][0]}`).join(', ')}.\n\n${vital} fechas vitales proceden de las fichas de autoridad GND que el árbol ya utilizaba; cada ficha se volvió a leer mediante lobid y debe dar el mismo día, y el mismo año que la ficha del árbol. Las fechas anteriores al 15 de octubre de 1582 son julianas. Las posteriores solo se incluyen en territorios que usaban entonces el calendario gregoriano (Francia, España, Portugal, Polonia, las tierras de los Habsburgo y Brandeburgo-Prusia desde 1700). Inglaterra, Escandinavia y Rusia quedan fuera hasta poder indicar su calendario.\n\nLos otros ${events.length-vital} actos se comprobaron uno a uno en la página citada. Muret conserva los dos días propuestos.\n\n`;
 for(const [index,e]of events.entries()){
  const r=routes.get(e.destino.id),url=`https://www.treeofeurope.eu/${en?'en/person/'+r.en:'es/persona/'+r.es}`;
  out+=`## ${String(index+1).padStart(3,'0')}. ${e.titulo[locale]}\n\n**${formatHistoricalDate(e.inicio,locale)}** · ${calendarLabel(e.inicio.calendario,locale)}. [${en?'Profile':'Ficha'}](<${url}>).\n\n`;
  if(e.notas)out+=e.notas[locale]+'\n\n';
  for(const h of e.hitos||[])out+=`${h.titulo[locale]}: **${formatHistoricalDate(h.fecha,locale)}** · ${calendarLabel(h.fecha.calendario,locale)}.\n\n`;
  for(const d of e.inicio.alternativas||[])out+=`${en?'Alternative':'Alternativa'}: ${formatHistoricalDate(d,locale)}.\n\n`;
  for(const s of e.fuentes)out+=`[${s.title}](<${s.url}>) — ${en?s.locatorEn:s.locator}\n\n`;
 }
 fs.writeFileSync(`docs/reviews/6.4.5-events${en?'-en':''}.md`,out);
}
console.log(`${events.length} dated records: ${kinds.map(([k,n])=>n+' '+k).join(', ')}.`);
