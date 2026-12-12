import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {KEY_EVENTS_646,HISTORICAL_EVENTS} from '../src/data/historicalEvents.js';
import {auditHistoricalDates} from '../scripts/audits/audit-historical-dates.mjs';
import {escudoDe} from '../src/content/dinastias/escudos.js';
import {HISTORIA_DINASTIAS} from '../src/content/dinastias/index.js';
import {HOUSE_PARENTS} from '../src/content/dinastias/houseRelations.js';
import {cellPaint,readSignature,cellSignature} from '../src/cartography/commonMapTimeline.js';
import {authorityPatternSpec} from '../src/features/atlas/authorityPatterns.js';
import {institutionalPolityAt,TEUTONIC_ORDER_COLOR} from '../src/cartography/institutionalPolities638.js';
import {overlordMarkColor,tributaryColor} from '../src/cartography/mapColors.js';
import {relationsOf} from '../src/cartography/relations/registry.js';
const person=new Map(PERSONAS.map(p=>[p.id,p]));

test('646: the Ivrea trunk has two branches and Beatrice I joins Barbarossa',()=>{
 assert.deepEqual(HOUSE_PARENTS['Ivrea-Borgoña'],['Ivrea']);assert.deepEqual(HOUSE_PARENTS['Ivrea-Chalon'],['Ivrea']);
 for(const h of ['Molina','La Cerda','Trastámara'])assert.deepEqual(HOUSE_PARENTS[h],['Ivrea-Borgoña'],h);
 assert(HISTORIA_DINASTIAS.Ivrea.resumen&&HISTORIA_DINASTIAS.Ivrea.protagonistas.includes('BEATRIZ1BORGCONDE'));
 const b=person.get('BEATRIZ1BORGCONDE');assert.equal(b.dinastia,'Ivrea');assert.deepEqual(person.get('FED1BARBARROJA').conyuges,['BEATRIZ1BORGCONDE']);
 assert.equal(person.get('FELIPESUABIA').madre,'BEATRIZ1BORGCONDE');assert.equal(b.documentacion.fechas.muer.valor,'1184-11-15');
 const routes=JSON.parse(fs.readFileSync('routes.json','utf8'));assert(!routes.redirects.some(r=>r.source==='/es/dinastia/ivrea'),'the trunk page replaces the 5.34 redirect');
});
test('646: arms for the trunk, Chalon and Contarini',()=>{
 assert.equal(escudoDe('Ivrea').imagen.archivo,'/escudos/condado-borgona-ivrea.svg');
 assert.equal(escudoDe('Ivrea-Chalon').imagen.archivo,'/escudos/ivrea-chalon.svg');assert.equal(escudoDe('Ivrea-Chalon').en.blazon,'Gules, a bend or.');
 assert.equal(escudoDe('Contarini').imagen.archivo,'/escudos/contarini.svg');assert(fs.statSync('public/escudos/contarini.svg').size<100_000);
});
test('646: a vassal that keeps its colour shows its overlord in the pattern lines',()=>{
 const naples=relationsOf('dependency').find(r=>r.id==='naples-papacy')||{overlord:'Estados Pontificios'};
 assert.equal(overlordMarkColor({overlord:'Estados Pontificios'},1300),'#C9C6AE');assert.equal(overlordMarkColor({overlord:'Polonia'},1630),'#C4627A');
 const layers=[{mosaicColor:'#56298E',markColor:'#C9C6AE',tributaryRelation:{type:'feudo'},scopes:[]}];
 const paint=cellPaint('Naples',layers);assert.deepEqual(paint,{colors:['#56298E'],kind:'apanage',mark:'#C9C6AE'});
 assert.equal(readSignature(cellSignature('Naples',layers)).mark,'#C9C6AE');
 const {shapes}=authorityPatternSpec(['#56298E'],'apanage','#C9C6AE');assert(shapes.some(s=>s.name==='path'&&s.stroke==='#C9C6AE'));
 assert(authorityPatternSpec(['#56298E'],'apanage').shapes.some(s=>s.stroke==='#1b1712'),'other fiefs keep the neutral lines');
 for(const id of ['prussia-poland','prussia-order-poland'])assert(relationsOf('dependency').find(r=>r.id===id).preservePolityColor,id);
});
test('646: one name and a new colour for the Order; Livonia shares it as an autonomous branch',()=>{
 assert.notEqual(TEUTONIC_ORDER_COLOR,'#303C59');
 assert.equal(institutionalPolityAt('Prusia de la Orden',1300).label,'Prusia de la Orden');assert.equal(institutionalPolityAt('Prusia de la Orden',1480).label,'Prusia de la Orden');
 const livonia=institutionalPolityAt('Orden de Livonia',1500);assert.equal(livonia.color,TEUTONIC_ORDER_COLOR);assert(livonia.autonomous);
 assert.equal(tributaryColor({id:'tlemcen-zayyanid-spain'},1520),'#D4BE62');
});
test('646: exact days from the sources each profile already cites',()=>{
 assert.equal(KEY_EVENTS_646.length,169);assert.deepEqual(auditHistoricalDates(),[]);
 assert.equal(HISTORICAL_EVENTS.filter(e=>!['7.0.6','7.0.7','7.2.1','7.2.3','7.10.0','8.3.0'].includes(e.seleccion)).length,462);
 assert.equal(KEY_EVENTS_646.filter(e=>e.tipo==='matrimonio').length,6);
 for(const e of KEY_EVENTS_646){
  assert(/deutsche-biographie|treccani/.test(e.fuentes[0].url),e.id);assert(e.fuentes[0].locator&&e.fuentes[0].locatorEn);
  if(e.inicio.valor<'1582-10-15')assert.equal(e.inicio.calendario,'juliano',e.id);
  for(const id of e.personas)if(e.tipo!=='matrimonio'){const p=person.get(id),f=e.tipo==='nacimiento'?'nac':'muer';assert.equal(+e.inicio.valor.slice(0,4),p[f],e.id);assert.equal(p.documentacion.fechas[f].valor,e.inicio.valor,e.id);}
 }
 for(const id of ['PETER3RUS','FEDERICO1SUE'])assert(!KEY_EVENTS_646.some(e=>e.personas.includes(id)),id);
});
