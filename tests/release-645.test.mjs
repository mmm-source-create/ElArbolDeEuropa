import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {KEY_EVENTS_645,HISTORICAL_EVENTS} from '../src/data/historicalEvents.js';
import {auditHistoricalDates} from '../scripts/audits/audit-historical-dates.mjs';
import {escudoDe} from '../src/content/dinastias/escudos.js';
import {HISTORIA_DINASTIAS} from '../src/content/dinastias/index.js';
import {GRUPOS_DINASTICOS_GENEALOGICOS} from '../src/domain/genealogy/dynasties.js';
import {RELEASE_645_REVIEWS} from '../src/evidence/release645Reviews.js';
import {V607_PROFILES} from '../src/content/v607People.js';
import {V607_REFERENCES} from '../src/content/v607References.js';
const person=new Map(PERSONAS.map(p=>[p.id,p]));
const p=id=>person.get(id);

test('645: three Caucasian family units connect mothers and spouses with reviewed claims',()=>{
 assert.equal(p('GIORGI11KARTLI').madre,'RODAMQAPLANISHVILI');assert.equal(p('LEVANKARTLI').madre,'RODAMQAPLANISHVILI');assert.equal(p('ARCHILGEO').madre,'RODAMQAPLANISHVILI');
 assert(p('VAKHTANG5KARTLI').conyuges.includes('RODAMQAPLANISHVILI'));
 assert.equal(p('KAIKHOSROKARTLI').madre,'TUTAGURIELI');assert.equal(p('JESSEKARTLI').madre,'TINATINAVALISHVILI');
 assert.deepEqual(p('LEVANKARTLI').conyuges,['TUTAGURIELI','TINATINAVALISHVILI']);
 assert.equal(p('TEIMURAZ2GEO').madre,'ANACHOLOKASHVILI');assert.equal(p('DAVID2KAKH').madre,'ANACHOLOKASHVILI');
 assert(p('EREKLE1GEO').conyuges.includes('ANACHOLOKASHVILI'));assert.equal(p('CONST2KAKH').madre,undefined,'Constantine II was born to another woman');
 assert.equal(RELEASE_645_REVIEWS['person:GIORGI11KARTLI:mother'].certainty,'documented');
 assert.equal(RELEASE_645_REVIEWS['person:JESSEKARTLI:mother'].certainty,'inferred');
 for(const review of Object.values(RELEASE_645_REVIEWS))for(const s of review.sources){assert(s.locator&&s.locatorEn);assert(!/wikipedia\.org/.test(s.url));}
});
test('645: the three new women have bilingual records with reference works',()=>{
 for(const id of ['RODAMQAPLANISHVILI','TINATINAVALISHVILI','ANACHOLOKASHVILI']){
  assert(p(id));const profile=V607_PROFILES[id];assert(profile.summary&&profile.sections.length===3);
  assert(V607_REFERENCES[id].length>=2);assert(V607_REFERENCES[id].every(r=>!/wikipedia/.test(r.url)));
 }
});
test('645: seven houses resolve the chosen arms with bilingual blazons and credits',()=>{
 const files={Pignatelli:'pignatelli',Fieschi:'fieschi',Dandolo:'dandolo',Cornaro:'cornaro','La Cerda':'la-cerda-antes-1376',Molina:'molina','Ivrea-Chalon':'ivrea-chalon'};
 for(const [house,file]of Object.entries(files)){
  const arms=escudoDe(house);assert.equal(arms.imagen.archivo,`/escudos/${file}.svg`);assert(arms.en.blazon&&arms.en.note&&arms.imagen.en.modifications);
  const svg=fs.readFileSync(`public/escudos/${file}.svg`,'utf8');assert.match(svg,/viewBox=/);assert(!/<metadata|sodipodi:namedview|inkscape:perspective/.test(svg));
 }
 assert.equal(escudoDe('Corner').imagen.archivo,'/escudos/cornaro.svg');
 assert(fs.statSync('public/escudos/dandolo.svg').size<100_000);
});
test('645: Ivrea-Chalon and Molina are houses of their own inside the Ivrea group',()=>{
 for(const id of ['OTON4BORG','JUANA2BORG','BLANCABORG1296'])assert.equal(p(id).dinastia,'Ivrea-Chalon');
 for(const id of ['ALFMOL','MARIAMOL'])assert.equal(p(id).dinastia,'Molina');
 assert.equal(p('ALFMOL').padre,'ALF9LEON');assert.equal(p('ALFMOL').madre,'BERENGCAST');
 assert(GRUPOS_DINASTICOS_GENEALOGICOS.Ivrea.includes('Ivrea-Chalon')&&GRUPOS_DINASTICOS_GENEALOGICOS.Ivrea.includes('Molina'));
 for(const house of ['Ivrea-Chalon','Molina'])assert(HISTORIA_DINASTIAS[house].resumen&&HISTORIA_DINASTIAS[house].fuentes.every(url=>!/wikipedia/.test(url)));
 assert(!HISTORIA_DINASTIAS['Ivrea-Borgoña'].protagonistas.includes('OTON4BORG'));
 // 6.4.6: «Ivrea» returns as the trunk house; its page replaces the 5.34 redirect.
});
test('645: 79 day-precision records with explicit calendars extend the registry',()=>{
 assert.equal(KEY_EVENTS_645.length,79);assert.equal(HISTORICAL_EVENTS.filter(e=>!e.seleccion||['6.4.3','6.4.5'].includes(e.seleccion)).length,293);assert.deepEqual(auditHistoricalDates(),[]);
 assert(KEY_EVENTS_645.every(e=>e.inicio.precision==='dia'&&e.fuentes.every(s=>s.locator&&s.locatorEn)));
 const count=t=>KEY_EVENTS_645.filter(e=>e.tipo===t).length;
 assert.equal(count('nacimiento'),32);assert.equal(count('fallecimiento'),32);assert(count('matrimonio')>=3&&count('coronacion')>=2&&count('batalla')>=5&&count('tratado')>=4);
 for(const e of KEY_EVENTS_645){const gregorian=e.inicio.valor>='1582-10-15';assert.equal(e.inicio.calendario,gregorian?'gregoriano':'juliano',e.id);}
 const muret=KEY_EVENTS_645.find(e=>e.id==='key645-muret-1213');assert.equal(muret.inicio.certeza,'discutida');assert.equal(muret.inicio.alternativas[0].valor,'1213-09-12');
 assert.equal(KEY_EVENTS_645.find(e=>e.id==='key645-bolonia-1530').hitos[0].fecha.valor,'1530-02-22');
});
test('645: vital dates match the stored GND records and the profile year',()=>{
 const gnd=JSON.parse(fs.readFileSync('scripts/research/release645/gnd-records.json','utf8'));
 for(const e of KEY_EVENTS_645.filter(e=>/nacimiento|fallecimiento/.test(e.tipo))){
  const id=e.personas[0],birth=e.tipo==='nacimiento';
  assert.equal(gnd[id][birth?'birth':'death'],e.inicio.valor,e.id);assert.equal(+e.inicio.valor.slice(0,4),p(id)[birth?'nac':'muer']);
  assert.equal(e.fuentes[0].url,`https://d-nb.info/gnd/${gnd[id].gnd}`);
 }
});
