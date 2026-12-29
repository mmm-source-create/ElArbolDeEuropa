// Reproducible transcription of the reviewed selection, not an automatic date extractor.
import fs from 'node:fs';
import {PERSONAS} from '../../../src/data/personas.js';
import {EVENTOS_HISTORICOS} from '../../../src/data/historias.js';
import {TRANSLATED_PEOPLE} from '../../../src/features/english/translatedRoutes.js';
import {historicalDate,validHistoricalEvent,formatHistoricalDate,calendarLabel} from '../../../src/domain/time/historicalDates.js';
const people=new Map(PERSONAS.map(p=>[p.id,p])),routes=new Map(TRANSLATED_PEOPLE.map(p=>[p.id,p]));
const legacy=new Set(EVENTOS_HISTORICOS.map(e=>e.id));
const events=fs.readFileSync(new URL('./selection.psv',import.meta.url),'utf8').trim().split('\n').map(line=>{
 const columns=line.split('|');if(columns.length!==12)throw Error(`Expected 12 columns: ${columns[0]}`);
 const [key,tipo,es,en,start,end,cal,personIds,url,title,locator,locatorEn]=columns,personas=personIds.split(',');
 for(const id of personas)if(!people.has(id))throw Error(`Unknown person ${id}`);
 return {id:`key643-${key.toLowerCase().replaceAll('_','-')}`,seleccion:'6.4.3',...(legacy.has(key)?{eventoBaseId:key}:{}),tipo,titulo:{es,en},personas,inicio:historicalDate(start,cal),...(end?{fin:historicalDate(end,cal)}:{}),fuentes:[{title,url,locator,locatorEn}],destino:{tipo:'persona',id:personas[0]}};
});
const byKey=key=>events.find(e=>e.id===`key643-${key.toLowerCase().replaceAll('_','-')}`);
const note=(key,es,en)=>byKey(key).notas={es,en};
note('MAGNA_CARTA','15 de junio es la fecha de la carta de 1215. Su preparación, expedición y difusión formaron un proceso de varios días.','15 June is the date borne by the 1215 charter. Preparation, issue and circulation took place over several days.');
note('CRISIS_CAPETA_1328','La ceremonia de coronación de Felipe VI se celebró en Reims; su acceso al trono había ocurrido antes.','Philip VI’s coronation ceremony took place at Reims; his accession preceded it.');
note('BULA_ORO','Los capítulos I–XXIII se promulgaron en Núremberg el 10 de enero; los XXIV–XXXI se añadieron en Metz el 25 de diciembre de 1356.','Chapters I–XXIII were promulgated at Nuremberg on 10 January; chapters XXIV–XXXI followed at Metz on 25 December 1356.');
byKey('BULA_ORO').hitos=[{titulo:{es:'Promulgación de los capítulos de Metz',en:'Promulgation of the Metz chapters'},fecha:historicalDate('1356-12-25','juliano'),fuentes:byKey('BULA_ORO').fuentes}];
note('CISMA_OCCIDENTE','La elección de Roberto de Ginebra como Clemente VII abrió la obediencia rival de la de Urbano VI.','The election of Robert of Geneva as Clement VII established the obedience rival to Urban VI’s.');
note('KOSOVO_1389','15 de junio corresponde al calendario juliano de 1389. La conmemoración actual de Vidovdan se celebra el 28 de junio del calendario gregoriano.','15 June belongs to the Julian calendar in 1389. The present-day Vidovdan commemoration falls on 28 June in the Gregorian calendar.');
note('KALMAR_1397','Se fecha la coronación de Erico como monarca de los tres reinos. El documento de confirmación se expidió el 13 de julio.','This dates Eric’s coronation as monarch of the three kingdoms. The confirmation document was issued on 13 July.');
note('LUTERO_1517','La carta a Alberto de Maguncia está fechada en la víspera de Todos los Santos de 1517 y acompaña la intervención de Lutero sobre las indulgencias.','The letter to Albert of Mainz is dated on the eve of All Saints in 1517 and accompanies Luther’s intervention on indulgences.');
note('ESTOCOLMO_1520','El intervalo corresponde a las ejecuciones en Stortorget. Las detenciones y el proceso habían comenzado el día 7.','The interval covers the executions in Stortorget. Arrests and proceedings had begun on 7 November.');
note('SACO_ROMA_1527','El asalto comenzó el 6 de mayo. El saqueo y la ocupación continuaron después.','The assault began on 6 May. Pillaging and occupation continued afterwards.');
note('SUPREMACIA_1534','La cronología de The National Archives fecha la ley en noviembre de 1534. La asignación de un día concreto queda pendiente de una fuente que lo establezca.','The National Archives chronology dates the act to November 1534. Assigning an individual day awaits a source that establishes it.');
note('TRENTO_1545','El concilio se reunió en varias etapas, con suspensiones y traslados entre su apertura y clausura.','The council met in several phases, with suspensions and transfers between its opening and closure.');
note('ABDICACION_CARLOS','La ceremonia de Bruselas transfirió a Felipe los Países Bajos. Las renuncias de Carlos a los reinos hispánicos y al Imperio siguieron en 1556.','The Brussels ceremony transferred the Netherlands to Philip. Charles’s renunciations of the Spanish kingdoms and the Empire followed in 1556.');
note('SAN_BARTOLOME_1572','La fecha corresponde al comienzo de la matanza parisina. La violencia continuó en París y se extendió a otras ciudades.','The date marks the beginning of the Paris massacre. Violence continued in Paris and spread to other cities.');
note('ELECCION_1573','El primado proclamó la elección el 11 de mayo. El sector de Jan Firlej aceptó la nominación el 16; la coronación tuvo lugar en 1574.','The primate proclaimed the election on 11 May. Jan Firlej’s supporters accepted the nomination on 16 May; coronation took place in 1574.');
note('ARMADA_1588','La fuente emplea el 8 de agosto, estilo nuevo; corresponde al 29 de julio juliano. Se fecha la batalla de Gravelinas dentro de la campaña de la Armada.','The source uses 8 August, New Style, equivalent to 29 July Julian. This dates the battle of Gravelines within the Armada campaign.');
note('EDICTO_NANTES_1598','El edicto lleva datación de abril de 1598. La bibliografía examina el 30 de abril y la fecha tradicional del 13; se conserva precisión mensual y ambas propuestas.','The edict bears an April 1598 dateline. Scholarship discusses 30 April and the traditional 13 April; month precision and both proposed days are retained.');
byKey('EDICTO_NANTES_1598').inicio.alternativas=['1598-04-13','1598-04-30'].map(value=>historicalDate(value,'gregoriano','discutida'));
note('CARLOS1_EJECUCION_1649','El año se expresa con comienzo en enero. En la datación legal inglesa que comenzaba el 25 de marzo, el día pertenecía a 1648.','The year is expressed with a January beginning. In English legal dating beginning on 25 March, the day belonged to 1648.');
note('BILL_RIGHTS_1689','El 16 de diciembre de 1689 es la sanción real. La legislación conserva Bill of Rights 1688 como título abreviado.','16 December 1689 is the royal-assent date. The legislation retains Bill of Rights 1688 as its short title.');
note('POLTAVA_1709','27 de junio juliano equivale a 8 de julio gregoriano. El calendario sueco intermedio empleado entonces fechaba el combate el 28 de junio.','27 June Julian equals 8 July Gregorian. The intermediate Swedish calendar then in use dated the battle to 28 June.');
note('UTRECHT_1713','Se fecha el instrumento franco-neerlandés del 11 de abril. El conjunto de acuerdos que resolvió la guerra se firmó en varios lugares y años.','This dates the Franco-Dutch instrument of 11 April. The wider settlement of the war comprised agreements signed in several places and years.');
note('FIN_POLONIA_1795','El acuerdo de octubre cerró el reparto territorial entre las potencias; la convención definitiva siguió en enero de 1797.','The October agreement completed the territorial division between the powers; the final convention followed in January 1797.');
note('BRUMARIO_1799','La fuente proporciona la equivalencia gregoriana de los días 18 y 19 de brumario del año VIII del calendario republicano francés.','The source supplies the Gregorian equivalence of 18 and 19 Brumaire Year VIII in the French Republican calendar.');
for(const [key,value,cal]of [['ARMADA_1588','1588-07-29','juliano'],['ROMANOV_ELECCION_1613','1613-03-03','gregoriano'],['WESTFALIA','1648-10-14','juliano'],['POLTAVA_1709','1709-07-08','gregoriano'],['NYSTAD_1721','1721-09-10','gregoriano'],['FIN_POLONIA_1795','1795-10-13','juliano']])byKey(key).inicio.equivalencias=[historicalDate(value,cal)];
byKey('ELECCION_1573').fuentes.push({title:'The Historical Journal · Henry Valois’s court and elective kingship',url:'https://www.cambridge.org/core/journals/historical-journal/article/henry-valoiss-court-and-elective-kingship-in-the-polishlithuanian-commonwealth-15731574/71BBEAD54E2633B860CBD8810366B7EE',locator:'Párrafo sobre el parlamento electoral: proclamación por el primado el 11 de mayo; aceptación por Jan Firlej y sus partidarios el 16.',locatorEn:'Election-parliament paragraph: proclamation by the primate on 11 May; acceptance by Jan Firlej and his supporters on 16 May.'});
events.sort((a,b)=>a.inicio.valor.localeCompare(b.inicio.valor));
if(events.length!==100||new Set(events.map(e=>e.id)).size!==100||events.some(e=>!validHistoricalEvent(e)))throw Error('Invalid curated event selection');
fs.writeFileSync('src/data/datedEvents643.json',JSON.stringify(events,null,2)+'\n');
fs.mkdirSync('docs/reviews',{recursive:true});
for(const locale of ['es','en']){
 const en=locale==='en';
 let out=en?'# One hundred events in the tree · 6.4.3\n\n':'# Cien acontecimientos del árbol · 6.4.3\n\n';
 out+=en?'Editorial selection ordered chronologically, covering 1204–1799. It prioritises changes in political power, dynastic connections, religious institutions and cultural life represented in the existing tree. Numbers identify entries, rather than a ranking.\n\n':'Selección editorial en orden cronológico, de 1204 a 1799. Prioriza cambios del poder político, conexiones dinásticas, instituciones religiosas y vida cultural representados en el árbol existente. La numeración identifica entradas, sin establecer una clasificación entre ellas.\n\n';
 out+=en?'98 entries have day precision; two retain month precision supported by the consulted sources. Six intervals record both endpoints. Original Julian dates are retained before the Gregorian reform and in jurisdictions that adopted it later. Explicit calendar equivalents denote the same day; disputed alternatives remain separate. The French Republican dates of Brumaire are recorded with the source’s explicit Gregorian conversion. Years are normalised to a January beginning.\n\n':'98 entradas tienen precisión de día; dos conservan la precisión mensual sostenida por las fuentes consultadas. Seis intervalos registran ambos extremos. Se conservan las fechas julianas anteriores a la reforma gregoriana y las de jurisdicciones que la adoptaron después. Las equivalencias explícitas representan el mismo día; las alternativas discutidas permanecen separadas. Para brumario se indica la conversión gregoriana publicada por la fuente. Los años se expresan con comienzo en enero.\n\n';
 out+=en?'This list extends the structured historical-date registry for future anniversaries. Each entry links to an existing profile. Broad timeline events retain their original scope; a dated battle or ceremony can be linked to a wider campaign or succession through `eventoBaseId`.\n\n':'Esta lista amplía el registro estructurado de fechas para las futuras efemérides. Cada entrada enlaza a una ficha existente. Los acontecimientos amplios de la cronología conservan su alcance; una batalla o ceremonia fechada puede vincularse a una campaña o sucesión mediante `eventoBaseId`.\n\n';
 for(const [index,e]of events.entries()){
  const p=people.get(e.destino.id),r=routes.get(p.id);if(!r?.en)throw Error('Missing English route '+p.id);
  const url=`https://www.treeofeurope.eu/${en?'en/person/'+r.en:'es/persona/'+r.es}`;
  out+=`## ${String(index+1).padStart(3,'0')}. ${e.titulo[locale]}\n\n`;
  out+=`**${formatHistoricalDate(e.inicio,locale)}${e.fin?' – '+formatHistoricalDate(e.fin,locale):''}** · ${calendarLabel(e.inicio.calendario,locale)}. [${en?'Profile':'Ficha'}](<${url}>).\n\n`;
  if(e.notas)out+=e.notas[locale]+'\n\n';
  for(const h of e.hitos||[])out+=`${h.titulo[locale]}: **${formatHistoricalDate(h.fecha,locale)}** · ${calendarLabel(h.fecha.calendario,locale)}.\n\n`;
  for(const d of e.inicio.equivalencias||[])out+=`${en?'Calendar equivalent':'Equivalencia'}: ${formatHistoricalDate(d,locale)} · ${calendarLabel(d.calendario,locale)}.\n\n`;
  for(const s of e.fuentes)out+=`[${s.title}](<${s.url}>) — ${en?s.locatorEn:s.locator}\n\n`;
 }
 fs.writeFileSync(`docs/reviews/6.4.3-events${en?'-en':''}.md`,out);
}
console.log(`100 curated events; ${events.filter(e=>e.inicio.precision==='dia').length} day-precision entries; ${events.filter(e=>e.fin).length} intervals.`);
