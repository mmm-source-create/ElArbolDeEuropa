import fs from 'node:fs';
import {PAPAL_SUCCESSION} from '../../../src/domain/genealogy/papalSuccession.js';
import {historicalDate} from '../../../src/domain/time/historicalDates.js';
const rows=JSON.parse(fs.readFileSync('.cache/release642/vatican-rows.json'));
const months=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
function parse(text){const year=text.match(/\d{4}/)?.[0],month=text.match(/\.([IVX]+)(?=[.,])/)?.[1],day=text.match(/\d{1,2}/)?.[0];if(!year||!month||!day)throw Error(text);return `${year}-${String(months.indexOf(month)+1).padStart(2,'0')}-${day.padStart(2,'0')}`;}
const terms=Object.fromEntries(rows.map((r,i)=>{
 const id=PAPAL_SUCCESSION[i];let start=parse(r[2]),end=parse(r[3]);if(id==='PAPA_SIXTO4')start='1471-08-09';
 const d=value=>historicalDate(value,value<'1582-10-15'?'juliano':'gregoriano');
 const sources=[{title:'Santa Sede · Pontiffs',url:'https://www.vatican.va/content/vatican/en/holy-father.html',locator:`Fila ${r[0]}, ${r[1]}: comienzo ${r[2]}; fin ${r[3]}. Se distingue elección de coronación y ordenación.`,locatorEn:`Row ${r[0]}, ${r[1]}: beginning ${r[2]}; end ${r[3]}. Election is distinguished from coronation and ordination.`}];
 const notes={};
 if(id==='PAPA_SIXTO4')sources.push({title:'Treccani · Sisto IV',url:'https://www.treccani.it/enciclopedia/sisto-iv_(Enciclopedia-dei-Papi)/',locator:'Elección de Francesco della Rovere el 9 de agosto de 1471.',locatorEn:'Election of Francesco della Rovere on 9 August 1471.'});

 if(id==='PAPA_GREGORIO11'){end='1378-03-27';notes.es='La biografía de Treccani sitúa la muerte de Gregorio XI el 27 de marzo; la tabla de la Santa Sede indica el 26.';notes.en='Treccani’s biography dates Gregory XI’s death to 27 March; the Holy See’s table gives 26 March.';sources.push({title:'Treccani · Gregorio XI',url:'https://www.treccani.it/enciclopedia/gregorio-xi_(Enciclopedia-dei-Papi)/',locator:'Último periodo de la biografía: fallecimiento en la noche del 26 al 27 de marzo de 1378.',locatorEn:'Final period of the biography: death during the night of 26–27 March 1378.'});}
 const a=d(start),b=d(end);if(notes.es){b.certeza='discutida';b.alternativas=[d('1378-03-26')];}
 if(id==='PAPA_JUAN21'){a.certeza='discutida';notes.es='La elección de Juan XXI se sitúa probablemente el 16 de septiembre de 1276; su coronación tuvo lugar el día 20.';notes.en='John XXI’s election is placed probably on 16 September 1276; his coronation took place on 20 September.';sources.push({title:'Treccani · Giovanni XXI',url:'https://www.treccani.it/enciclopedia/giovanni-xxi_(Enciclopedia-dei-Papi)/',locator:'La elección se fecha «probabilmente il 16 settembre 1276»; coronación el 20.',locatorEn:'The election is dated probably 16 September 1276; coronation on 20 September.'});}
 return [id,{nombreIngles:r[1],inicio:a,fin:b,fuentes:sources,...(notes.es?{nota:notes}:{})}];
}));
fs.writeFileSync('src/data/pontificates642.json',JSON.stringify(terms,null,2)+'\n');
