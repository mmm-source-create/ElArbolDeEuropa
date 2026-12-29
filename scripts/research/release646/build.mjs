// 6.4.6 · Builds the dated records and the profiles' precise vital dates from
// candidates.json (extract-dates.mjs) and the marriages below. Run from the root
// after `npm run generate`. Calendars: Julian before 15 October 1582; afterwards
// Gregorian for Italy, France, Spain, the Low Countries and the Catholic German
// lands listed below, and for every German land from 1700. Protestant German
// lands before 1700, Sweden and Russia are left for a calendar review.
import fs from 'node:fs';
import {PERSONAS} from '../../../src/data/personas.js';
import {HISTORICAL_EVENTS as EARLIER} from '../../../src/data/historicalEvents.js';
import {TRANSLATED_PEOPLE} from '../../../src/features/english/translatedRoutes.js';
import {historicalDate,validHistoricalEvent,formatHistoricalDate,calendarLabel} from '../../../src/domain/time/historicalDates.js';
const dir='scripts/research/release646/';
const people=new Map(PERSONAS.map(p=>[p.id,p])),routes=new Map(TRANSLATED_PEOPLE.map(p=>[p.id,p]));
const profiles=JSON.parse(fs.readFileSync('src/generated/englishProfilesRuntime.json','utf8')).profiles;
const nameEn=id=>{const n=profiles[id]?.name;if(!n)throw Error('Missing English name '+id);return n;};
const CATHOLIC_EARLY=new Set(['CARLOS4LORENA','NICOLASFRANLORENA','CARLOS3PHILIPPAL']);
const EXCLUDED=new Set(['PETER3RUS','FEDERICO1SUE','FREDERIC1WURTTKING']);// Russia, Sweden; duplicate profile of FRED2WURTT
const calendar=(c,value)=>{
 if(value<'1582-10-15')return 'juliano';
 if(c.kind==='treccani')return 'gregoriano';
 if(value>='1700-03-01'||CATHOLIC_EARLY.has(c.id))return 'gregoriano';
 return null;};
const registered=new Set(EARLIER.filter(e=>e.seleccion!=='6.4.6').flatMap(e=>/nacimiento|fallecimiento|matrimonio/.test(e.tipo)?e.personas.map(id=>`${e.tipo}:${id}`):[]));
const kept=[],skipped=[];
for(const c of JSON.parse(fs.readFileSync(dir+'candidates.json','utf8'))){
 const tipo=c.field==='nac'?'nacimiento':'fallecimiento',cal=calendar(c,c.value),p=people.get(c.id);
 const why=EXCLUDED.has(c.id)?'excluded':/\d+\.? o (?:il )?\d+|oder/.test(c.passage)?'ambiguous':!cal?'calendar':registered.has(`${tipo}:${c.id}`)?'registered':p.documentacion?.fechas?.[c.field]&&!(p.documentacion.fechas[c.field].tipo==='precisa'&&p.documentacion.fechas[c.field].valor===c.value)?'documented':!routes.get(c.id)?.en?'route':null;
 if(why){skipped.push({...c,why});continue;}
 kept.push({...c,tipo,cal});
}
const isNdb=c=>c.kind==='ndb';
export const NOTE='Día documentado en la fuente citada.';
const locator=c=>isNdb(c)?{es:`Encabezamiento del artículo: «${c.passage}».`,en:`Article heading: “${c.passage}”.`}:{es:`Pasaje del artículo: «${c.passage}».`,en:`Article passage: “${c.passage}”.`};
const source=c=>({title:c.source.title,url:c.source.url,locator:locator(c).es,locatorEn:locator(c).en});
const events=kept.map(c=>({id:`key646-${c.tipo==='nacimiento'?'birth':'death'}-${c.id.toLowerCase()}`,seleccion:'6.4.6',tipo:c.tipo,
 titulo:{es:`${c.tipo==='nacimiento'?'Nacimiento':'Fallecimiento'} de ${people.get(c.id).nombre}`,en:`${c.tipo==='nacimiento'?'Birth':'Death'} of ${nameEn(c.id)}`},
 personas:[c.id],inicio:historicalDate(c.value,c.cal),fuentes:[source(c)],destino:{tipo:'persona',id:c.id}}));
const MARRIAGES=[
 ['ISABTIR','ALB1HAB','1274-11-20','juliano','ndb','Neue Deutsche Biographie · Isabel de Tirol','https://www.deutsche-biographie.de/pnd119324660.html','⚭ 20.11.1274 Albrecht ( † 1308) , dt. König'],
 ['ALB1BAV','MARGBRIEGBAV','1353-07-11','juliano','ndb','Neue Deutsche Biographie · Albrecht I.','https://www.deutsche-biographie.de/sfz69312.html#ndbcontent','⚭ 1) Passau 11.7.1353 Margarethe, T Herzog Ludwigs I. v. Brieg'],
 ['OTTO7BAV','CATBOHOTTO','1366-03-19','juliano','ndb','Deutsche Biographie · Otto V. der Faule (NDB/ADB)','https://www.deutsche-biographie.de/gnd124868878.html','⚭ 19.3.1366 Katharina v. Luxemburg ( † 1395)'],
 ['CRISTINAFRA','VICTORAMADEO1SAB','1619-02-10','gregoriano','treccani','Treccani · Cristina de Francia','https://www.treccani.it/enciclopedia/cristina-di-francia-duchessa-di-savoia_(Dizionario-Biografico)/','Il matrimonio fu celebrato poi privatamente il 10 febbr. 1619, al Louvre'],
 ['FRANCESCO2ESTE','MARGMARIAFARNESIO','1692-07-14','gregoriano','treccani','Treccani · Francisco II de Este','https://www.treccani.it/enciclopedia/francesco-ii-d-este-duca-di-modena-e-reggio_(Dizionario-Biografico)/','il matrimonio fu celebrato il 14 luglio 1692'],
 ['FRANCISCOFARNESIO','DOROTHEASOPHIEFARN','1696-09-07','gregoriano','treccani','Treccani · Francesco Farnese','https://www.treccani.it/enciclopedia/francesco-farnese-duca-di-parma-e-piacenza_(Dizionario-Biografico)/','il matrimonio seguito di lì a poco - il 7 sett. 1696 - con la vedova del fratello'],
];
for(const [a,b,value,cal,kind,title,url,passage] of MARRIAGES){
 if(!people.get(a)?.conyuges?.includes(b))throw Error(`Not recorded as spouses: ${a} ${b}`);
 events.push({id:`key646-marriage-${a.toLowerCase()}`,seleccion:'6.4.6',tipo:'matrimonio',titulo:{es:`Matrimonio de ${people.get(a).nombre} y ${people.get(b).nombre}`,en:`Marriage of ${nameEn(a)} and ${nameEn(b)}`},personas:[a,b],inicio:historicalDate(value,cal),fuentes:[source({kind,passage,source:{title,url}})],destino:{tipo:'persona',id:a}});
}
for(const e of events){if(!validHistoricalEvent(e))throw Error('Invalid '+e.id);for(const id of e.personas)if(!routes.get(id)?.en)throw Error('Route '+id);}
if(new Set(events.map(e=>e.id)).size!==events.length)throw Error('Duplicate events');
events.sort((a,b)=>a.inicio.valor.localeCompare(b.inicio.valor)||a.id.localeCompare(b.id));
fs.writeFileSync('src/data/datedEvents646.json',JSON.stringify(events,null,2)+'\n');
// Profiles: the same day becomes the person's documented vital date.
const file='src/data/personas.js',lines=fs.readFileSync(file,'utf8').split('\n');let profilesUpdated=0;
const byId=new Map(kept.map(c=>[`${c.id}:${c.field}`,c]));
for(let i=0;i<lines.length;i++){const m=lines[i].match(/^\s*\{"id":"([^"]+)"/);if(!m)continue;
 const fields=['nac','muer'].filter(f=>byId.has(`${m[1]}:${f}`));if(!fields.length)continue;
 const comma=lines[i].trimEnd().endsWith(','),o=JSON.parse(lines[i].trim().replace(/,$/,''));
 o.documentacion={...(o.documentacion||{}),fechas:{...(o.documentacion?.fechas||{})}};
 for(const f of fields){const c=byId.get(`${m[1]}:${f}`);o.documentacion.fechas[f]={tipo:'precisa',...historicalDate(c.value,c.cal),nota:NOTE,fuentes:[source(c)]};}
 lines[i]='  '+JSON.stringify(o)+(comma?',':'');profilesUpdated++;}
fs.writeFileSync(file,lines.join('\n'));
const count=t=>events.filter(e=>e.tipo===t).length;
for(const locale of ['es','en']){const en=locale==='en';
 let out=en?`# Exact days from the sources already cited · 6.4.6\n\n${events.length} records: ${count('nacimiento')} births, ${count('fallecimiento')} deaths and ${count('matrimonio')} marriages. Each day comes from a Neue Deutsche Biographie or Treccani article that the person’s profile already cited; the year must agree with the profile, and passages with two possible days are not read. The same dates are added to ${profilesUpdated} profiles as documented vital dates.\n\nDates before 15 October 1582 are Julian. Later dates are Gregorian in Italy, France, Spain, the Low Countries, Lorraine and Palatinate-Neuburg, and in every German land from 1700. Protestant German lands before 1700, Sweden and Russia are left out (${skipped.filter(s=>['calendar','excluded'].includes(s.why)).length} dates) until their calendar can be stated. ${skipped.filter(s=>s.why==='registered').length} dates were already registered and are not duplicated.\n\n`
  :`# Días exactos de las fuentes ya citadas · 6.4.6\n\n${events.length} registros: ${count('nacimiento')} nacimientos, ${count('fallecimiento')} fallecimientos y ${count('matrimonio')} matrimonios. Cada día procede de un artículo de la Neue Deutsche Biographie o de Treccani que la ficha de la persona ya citaba; el año debe coincidir con la ficha y no se leen los pasajes con dos días posibles. Las mismas fechas se añaden a ${profilesUpdated} fichas como fechas vitales documentadas.\n\nLas fechas anteriores al 15 de octubre de 1582 son julianas. Las posteriores son gregorianas en Italia, Francia, España, los Países Bajos, Lorena y el Palatinado-Neoburgo, y en todos los territorios alemanes desde 1700. Los territorios alemanes protestantes antes de 1700, Suecia y Rusia quedan fuera (${skipped.filter(s=>['calendar','excluded'].includes(s.why)).length} fechas) hasta poder indicar su calendario. ${skipped.filter(s=>s.why==='registered').length} fechas ya estaban registradas y no se duplican.\n\n`;
 for(const [i,e] of events.entries()){const r=routes.get(e.destino.id),url=`https://www.treeofeurope.eu/${en?'en/person/'+r.en:'es/persona/'+r.es}`;
  out+=`${i+1}. **${formatHistoricalDate(e.inicio,locale)}** · ${calendarLabel(e.inicio.calendario,locale)} · [${e.titulo[locale]}](<${url}>) — [${e.fuentes[0].title}](<${e.fuentes[0].url}>): ${en?e.fuentes[0].locatorEn:e.fuentes[0].locator}\n`;}
 fs.writeFileSync(`docs/reviews/6.4.6-dates${en?'-en':''}.md`,out);}
fs.writeFileSync(dir+'skipped.json',JSON.stringify(skipped.map(({id,field,value,why})=>({id,field,value,why})),null,1)+'\n');
console.log(`${events.length} records (${count('nacimiento')} births, ${count('fallecimiento')} deaths, ${count('matrimonio')} marriages); ${profilesUpdated} profiles; skipped: ${JSON.stringify(skipped.reduce((a,s)=>(a[s.why]=(a[s.why]||0)+1,a),{}))}`);
