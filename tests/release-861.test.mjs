import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {V860_RECORDS} from '../src/content/v860/index.js';
import MANIFEST from '../src/content/v860/manifest.json' with {type:'json'};
import {personClaims} from '../src/evidence/claims.js';
import {RELEASE_860_REVIEWS} from '../src/evidence/release860Reviews.js';
import {biografiaExtensaPersona} from '../src/content/biografias-extensas.js';
import {TRANSLATED_PEOPLE} from '../src/features/english/translatedRoutes.js';
import {HISTORICAL_EVENTS} from '../src/data/historicalEvents.js';
import {validHistoricalEvent} from '../src/domain/time/historicalDates.js';
import {HOUSES_860,HOUSES_860_EN,CONNECTIONS_860,CONNECTIONS_860_EN} from '../src/content/dinastias/houses860.js';
import {HISTORIA_DINASTIAS,RAMAS_DINASTICAS} from '../src/content/dinastias/index.js';

const people=new Map(PERSONAS.map(p=>[p.id,p]));
function ancestors(id){const result=new Set(),queue=[id];while(queue.length){const p=people.get(queue.pop());for(const x of [p?.padre,p?.madre])if(x&&!result.has(x)){result.add(x);queue.push(x);}}return result;}

test('8.6.1: four generations of Cilli counts reach Barbara, Ulrich II and Margaret',()=>{
 for(const id of ['FRIEDRICH1CILLI','DIEMUTWALSEE','HERMANN1CILLI','KATARINABOSCILLI','HERMANN2CILLI','ANNASCHAUNCILLI'])assert(ancestors('ULRICH2CILLI').has(id),id);
 assert(ancestors('BARBCEL').has('FRIEDRICH1CILLI'));
 assert(ancestors('ISABLUX').has('VLADISLAVBOS'));
 assert(ancestors('MARGARETACILLI').has('HERMANN2CILLI'));
 assert.equal(people.get('HERMANN2CILLI').padre,'HERMANN1CILLI');
 assert.equal(people.get('HERMANN2CILLI').madre,'KATARINABOSCILLI');
 for(const id of ['FRIEDRICH2CILLI','HERMANN3CILLI','ELISABCILLIGORZ','ANNACILLIGARAI','BARBCEL'])assert.equal(people.get(id).madre,'ANNASCHAUNCILLI',id);
 assert.equal(people.get('HERMANNCILLIFREISING').madre,undefined);
});

test('8.6.1: the Cilli marriages connect Poland, Bosnia, Serbia, Gorizia, the Garai and Bavaria',()=>{
 assert(ancestors('EDUVIGESLIT').has('CASI3'));
 assert.deepEqual(people.get('LADI2').conyuges,['EDUV1','ANNACILLIREINA','SOFIAH']);
 assert(ancestors('ELISABCILLICORVINO').has('DJURADJBRANKOVIC'));
 assert(ancestors('ELISABCILLICORVINO').has('IRENEKANTAK'));
 assert.equal(people.get('LEONHARDGORIZIA').padre,'ENRIQUE4GORIZIA');
 assert.equal(people.get('LEONHARDGORIZIA').madre,'KATALINGARAI');
 assert.equal(people.get('BEATRIZBAVCILLI').padre,'ERNESTBAV');
 assert(people.get('JOHNPALNEUMARK').conyuges.includes('BEATRIZBAVCILLI'));
 // A betrothal is not recorded as a marriage.
 assert(!people.get('MATIAS1HUN').conyuges?.includes('ELISABCILLICORVINO'));
 assert.equal(people.get('ELISABCILLICORVINO').conyuges,undefined);
 // Spouses are recorded on both sides.
 for(const p of PERSONAS)for(const c of p.conyuges||[])if(V860_RECORDS[p.id]||V860_RECORDS[c])assert(people.get(c)?.conyuges?.includes(p.id),`${p.id}↔${c}`);
});

test('8.6.1: every new profile is bilingual and every family link and date is individually sourced',()=>{
 assert.equal(MANIFEST.new.length,26);
 for(const [id,p] of Object.entries(V860_RECORDS)){
  assert(people.has(id),id);
  assert(TRANSLATED_PEOPLE.some(x=>x.id===id),id);
  assert(p.summary&&p.resumen&&p.parts.length>=3&&p.refs.length,id);
  assert.equal(biografiaExtensaPersona(id).length,p.parts.length,id);
  for(const [title,titleEn,body,bodyEn] of p.parts)assert(title&&titleEn&&body.length>100&&bodyEn.length>100,id);
  for(const c of personClaims(people.get(id)))assert(c.certainty!=='pending'&&c.sources.length&&c.sources.every(s=>s.url&&s.locator&&s.locatorEn),c.id);
 }
 for(const id of Object.keys(RELEASE_860_REVIEWS))assert(personClaims(people.get(id.split(':')[1])).some(c=>c.id===id),id);
 for(const id of ['HERMANN2CILLI','LEONHARDGORIZIA'])for(const c of personClaims(people.get(id)).filter(c=>['Padre','Madre'].includes(c.field)))assert.equal(c.certainty,'documented',c.id);
 // Dates before 1582 stay in the Julian calendar; disagreements are kept.
 const events=HISTORICAL_EVENTS.filter(e=>e.seleccion==='8.6.1');
 assert.equal(events.length,36);
 for(const e of events){assert(validHistoricalEvent(e),e.id);assert.equal(e.inicio.calendario,'juliano',e.id);}
 assert.equal(people.get('VERONIKADESENICE').documentacion.fechas.muer.certeza,'discutida');
 assert(people.get('FRIEDRICH1CILLI').documentacion.fechas.muer.alternativas.some(a=>a.valor==='1360'));
});

test('8.6.1: Cilli and Garai have bilingual histories and eight sourced marriage alliances',()=>{
 for(const key of ['Celje','Garai']){
  const h=HOUSES_860[key],en=HOUSES_860_EN.find(x=>x.key===key);
  assert(h&&en&&HISTORIA_DINASTIAS[key]===h,key);
  for(const field of ['resumen','origen','trayectoria','legado'])assert(h[field].length>80,key+field);
  for(const field of ['summary','origin','history','legacy'])assert(en[field].length>80,key+field);
 }
 assert.equal(CONNECTIONS_860.length,8);
 for(const c of CONNECTIONS_860){
  assert(RAMAS_DINASTICAS.some(r=>r.id===c.id),c.id);
  assert(CONNECTIONS_860_EN[c.id]?.texto&&c.fuentes.length,c.id);
  for(const id of [c.fundador,...c.personas])assert(people.has(id),`${c.id}: ${id}`);
 }
});
