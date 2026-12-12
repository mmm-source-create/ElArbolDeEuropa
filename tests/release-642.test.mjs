import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {historicalDate,validHistoricalDate,historicalDay,formatHistoricalDate} from '../src/domain/time/historicalDates.js';
import {auditHistoricalDates} from '../scripts/audits/audit-historical-dates.mjs';
import {HISTORICAL_EVENTS} from '../src/data/historicalEvents.js';
import {PAPAL_TERMS} from '../src/domain/genealogy/papalTerms642.js';
import {PAPAL_SUCCESSION,PAPAL_CLAIMANTS,PAPAL_RANK,papalSuccessionPaths,papalVacancyMarkers} from '../src/domain/genealogy/papalSuccession.js';
import {PERSONAS} from '../src/data/personas.js';
import {layoutSelection} from '../src/domain/genealogy/selectionTree.js';
import {governmentCalendarLabel,governmentDateRange} from '../src/domain/time/governmentDates.js';
import {V642_RECORDS} from '../src/content/v642/people.js';
import {RELEASE_642_REVIEWS} from '../src/evidence/release642Reviews.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {PORTRAITS_642_EN} from '../src/features/english/portraits642.js';
import {TRIBUTARY_RELATIONS} from '../src/cartography/tributaryRelations.js';
import {treeSvg} from '../src/features/connections/treeExport.js';
import {europeMosaicAt} from '../src/cartography/europePanorama.js';
import {REINO_COLOR} from '../src/cartography/kingdomMaps.js';
const people=new Map(PERSONAS.map(p=>[p.id,p]));
const tree=()=>JSON.parse(fs.readFileSync('src/generated/treeBase.json','utf8'));

test('642: calendar arithmetic preserves Julian leap days and the 1582 transition',()=>{
 const jul=historicalDate('1500-02-29','juliano');assert(validHistoricalDate(jul));
 assert.throws(()=>historicalDate('1500-02-29','gregoriano'));
 assert.equal(formatHistoricalDate(jul,'en'),'29 February 1500');
 assert.equal(historicalDay(historicalDate('1582-10-04','juliano'))+1,historicalDay(historicalDate('1582-10-15','gregoriano')));
 assert.equal(historicalDate('1342','juliano').precision,'ano');assert.equal(historicalDate('1393-10','juliano').precision,'mes');
 assert.equal(historicalDay(historicalDate('1342','juliano')),null);
 assert(!validHistoricalDate({...jul,alternativas:[{valor:'invented'}]}));
});

test('642: every dated event has bilingual evidence and a live person destination',()=>{
 assert.deepEqual(auditHistoricalDates(),[]);assert.equal(HISTORICAL_EVENTS.filter(e=>!['6.4.3','6.4.5','6.4.6','7.0.6','7.0.7','7.2.1','7.2.3','7.10.0','8.3.0'].includes(e.seleccion)).length,114);
 for(const e of HISTORICAL_EVENTS){assert(!e.titulo.es.includes('PAPA_'));assert(people.has(e.destino.id));if(['nacimiento','fallecimiento'].includes(e.tipo))assert(!e.fin,'uncertainty is not an event duration');}
 const disputed=HISTORICAL_EVENTS.find(e=>e.id==='death-ANTIPAPA_BENEDICTO13');
 assert.equal(disputed.inicio.valor,'1423-05-23');assert.equal(disputed.inicio.certeza,'discutida');assert.equal(disputed.inicio.alternativas[0].valor,'1422-11-29');
 const broken=structuredClone(HISTORICAL_EVENTS[0]);delete broken.inicio.calendario;assert(auditHistoricalDates([broken]).some(e=>e.includes('calendario')));
});

test('642: Gregory XIII spans two calendars; institutional dates retain the territorial breaks of Pius VI and VII',()=>{
 const g=people.get('PAPA_GREGORIO13').gobiernos[0];
 assert.match(governmentCalendarLabel(g,'en'),/Julian.*Gregorian/);assert.match(governmentDateRange(g,'en'),/13 May 1572.*10 April 1585/);
 assert.equal(people.get('PAPA_PIO6').gobiernos.find(g=>g.condicion==='efectivo').hasta,1798); // 6.7.0: Rome until the Republic of 15 February 1798
 assert.equal(PAPAL_TERMS.PAPA_PIO6.fin.valor,'1799-08-29');
 assert.equal(people.get('PAPA_PIO7').gobiernos[0].hasta,1808);assert.equal(PAPAL_TERMS.PAPA_PIO7.fin.valor,'1823-08-20');
 for(const r of Object.values(RELEASE_642_REVIEWS).filter(r=>r.dateSources))for(const field of ['desdeFecha','hastaFecha'])assert(r.dateSources[field].some(s=>s.locator&&s.locatorEn));
});

test('642: the five rival pontificates have complete bilingual profiles, real images and distinct identities',()=>{
 for(const id of PAPAL_CLAIMANTS){const p=people.get(id),r=V642_RECORDS[id];assert(p&&r,id);assert(r.summary&&r.resumen&&r.parts.length===3&&r.parts.every(c=>c.length===4&&c.every(Boolean)),id);assert(IMAGENES_PERSONAS[id],id);if(id!=='AMEDEO8SAB')assert(PORTRAITS_642_EN[id],id);}
 assert.equal(people.get('AMEDEO8SAB').dinastia,'Saboya');assert.equal(people.get('AMEDEO8SAB').padre,'AMEDEO7SAB');assert(people.get('AMEDEO8SAB').conyuges.includes('MARIABORGSAB'));
 assert.notEqual(people.get('ANTIPAPA_CLEMENTE7').id,people.get('PAPA_CLEMENTE7').id);
 assert.notEqual(people.get('ANTIPAPA_BENEDICTO13').id,people.get('PAPA_BENEDICTO13').id);
 assert(people.get('ANTIPAPA_BENEDICTO13').gobiernos.some(g=>g.desdeFecha==='1417-07-26'&&g.hastaFecha==='1423-05-23'));
});

test('642: the regenerated compact tree has parallel branches, visible vacancies and no card collisions',()=>{
 const t=tree(),pos=t.layout.positions;
 const mainX=pos.PAPA_URBANO6.x;assert(pos.ANTIPAPA_CLEMENTE7.x>mainX);assert(pos.ANTIPAPA_ALEJANDRO5.x>pos.ANTIPAPA_CLEMENTE7.x);
 assert.equal(pos.ANTIPAPA_CLEMENTE7.x,pos.ANTIPAPA_BENEDICTO13.x);
 assert.equal(pos.ANTIPAPA_ALEJANDRO5.x,pos.ANTIPAPA_JUAN23.x);
 const edges=papalSuccessionPaths(pos);assert(edges.some(e=>e.from==='ANTIPAPA_JUAN23'&&e.to==='PAPA_MARTIN5'));
 for(const edge of edges){
  const points=[...edge.d.matchAll(/[ML]\s*(-?[\d.]+)\s+(-?[\d.]+)/g)].map(m=>[+m[1],+m[2]]);
  for(let i=1;i<points.length;i++)for(const [id,r]of Object.entries(pos)){
   if(id===edge.from||id===edge.to)continue;const [a,b]=[points[i-1],points[i]];
   const intersects=a[1]===b[1]?a[1]>r.y+.1&&a[1]<r.y+r.h-.1&&Math.min(a[0],b[0])<r.x+r.w-.1&&Math.max(a[0],b[0])>r.x+.1
    :a[0]>r.x+.1&&a[0]<r.x+r.w-.1&&Math.min(a[1],b[1])<r.y+r.h-.1&&Math.max(a[1],b[1])>r.y+.1;
   assert(!intersects,`${edge.from} → ${edge.to} crosses ${id}`);
  }
 }
 assert(edges.some(e=>e.from==='AMEDEO8SAB'&&e.to==='PAPA_NICOLAS5'&&e.kind==='reconciliation'));
 assert(!edges.some(e=>e.from==='AMEDEO8SAB'&&e.to==='PAPA_MARTIN5'));
 const vacancies=papalVacancyMarkers(pos);for(const year of ['1268','1292','1314','1415'])assert(vacancies.some(v=>v.inicio.valor.startsWith(year)),year);
 assert(vacancies.find(v=>v.inicio.valor.startsWith('1415')).romanOnly);
 for(const id of PAPAL_RANK.keys()){const a=pos[id];assert(a.papalCompact&&a.h>=44,id);for(const [other,b] of Object.entries(pos))if(other!==id)assert(a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y,`${id} overlaps ${other}`);}
 const subset=PAPAL_SUCCESSION.map(id=>people.get(id)),byId=Object.fromEntries(people);
 const compact=layoutSelection(subset,byId,{}, {swapLimit:0}).layout;
 const full=layoutSelection(subset,byId,{}, {swapLimit:0,papalCompact:false}).layout;
 assert(compact.height<full.height*.7);
});

test('642: exports of a rival obedience retain succession without inventing parentage',()=>{
 const selected=['ANTIPAPA_CLEMENTE7','ANTIPAPA_BENEDICTO13'].map(id=>people.get(id));
 const svg=treeSvg({people:selected,edges:[],locale:'en'}).svg;assert.match(svg,/stroke-dasharray="7 5"/);assert.match(svg,/Clement/);assert.match(svg,/Benedict/);
 assert.equal(people.get('ANTIPAPA_BENEDICTO13').padre,undefined);
});

test('642: papal fiefs are bounded around annexations, disputed investitures and imperial claims',()=>{
 const active=(id,y)=>TRIBUTARY_RELATIONS.find(r=>r.id===id).periods.some(([a,b])=>a<=y&&y<=b);
 assert(active('naples-papacy',1600));assert(!active('naples-papacy',1710));assert(active('naples-papacy',1723));assert(!active('naples-papacy',1735));assert(active('naples-papacy',1750));assert(!active('naples-papacy',1788));
 assert(active('ferrara-papacy',1500));assert(!active('ferrara-papacy',1598));
 assert(active('urbino-papacy',1500));assert(!active('urbino-papacy',1631));
 assert(active('parma-papacy',1600));assert(!active('parma-papacy',1750));
});

test('642: rendered Avignon preserves the Comtat and identifies Robert of Anjou in 1320',()=>{
 const data=JSON.parse(fs.readFileSync('data/cartography/corridor-locations.json'));
 data.burgundy=JSON.parse(fs.readFileSync('data/cartography/burgundian-locations.json'));
 const at=y=>europeMosaicAt(data,y,PERSONAS).byLocation.get('Avignon');
 assert.deepEqual(at(1250).map(l=>l.entityId),['Consulado de Aviñón']);
 assert.deepEqual(at(1251).map(l=>l.entityId),['Provenza']);
 assert.deepEqual(new Set(at(1274).map(l=>l.entityId)),new Set(['Provenza','Estados Pontificios']));
 const layers=at(1320);assert(layers.find(l=>l.entityId==='Provenza').candidates.some(c=>c.personId==='ROB1NAP'));
 assert(layers.find(l=>l.entityId==='Estados Pontificios').candidates.some(c=>c.personId==='PAPA_JUAN22'));
 assert.deepEqual(at(1348).map(l=>l.entityId),['Estados Pontificios']);
});

test('642: rendered fief patterns and Prussian/order colours match their dated identities',()=>{
 const data=JSON.parse(fs.readFileSync('data/cartography/corridor-locations.json'));
 data.burgundy=JSON.parse(fs.readFileSync('data/cartography/burgundian-locations.json'));
 const map=y=>europeMosaicAt(data,y,PERSONAS);
 const m=map(1600);assert(m.byLocation.get('Naples')[0].tributaryRelation?.id==='naples-papacy');
 assert(m.byLocation.get('Parma')[0].tributaryRelation?.id==='parma-papacy');
 assert(m.byLocation.get('Urbino')[0].tributaryRelation?.id==='urbino-papacy');
 assert(!m.byLocation.get('Ferrara')[0].tributaryRelation,'annexed Ferrara is direct papal territory');
 assert(!map(1788).byLocation.get('Naples')[0].tributaryRelation);
 const bourbon=map(1750);assert.equal(bourbon.byLocation.get('Naples')[0].mosaicColor,bourbon.byLocation.get('Palermo')[0].mosaicColor,'papal feudal homage does not split a common foreign-policy colour');
 const angevin=map(1290);for(const id of ['Butrint','Corfu','Nafpaktos','Vonitsa'])assert(!angevin.byLocation.get(id)?.some(l=>l.tributaryRelation?.id==='naples-papacy'),`${id}: overseas lordship needs its own evidence`);
 const late=map(1760);for(const id of ['Berlin','Konigsberg'])assert(late.byLocation.get(id).every(l=>l.mosaicColor===REINO_COLOR.Prusia));
 // 6.4.6: the Order's colour changes; Livonia shares it and is marked as an autonomous branch.
 const early=map(1393);assert.equal(early.byLocation.get('Konigsberg')[0].mosaicColor,'#5B5549');
 assert.equal(early.byLocation.get('Aizkraukle')[0].mosaicColor,'#5B5549');
});
