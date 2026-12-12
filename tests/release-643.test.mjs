import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {JSDOM} from 'jsdom';
import {KEY_EVENTS_643,HISTORICAL_EVENTS} from '../src/data/historicalEvents.js';
import {historicalDate,historicalDay,validHistoricalDate,validHistoricalEvent} from '../src/domain/time/historicalDates.js';
import {auditHistoricalDates} from '../scripts/audits/audit-historical-dates.mjs';
import {paintHomeMap,homeMapFingerprint} from '../scripts/lib/home-maps.mjs';
import {homeMapImage} from '../src/features/public/homeMapAssets.js';
import {HOME_YEARS} from '../src/features/public/homeYears.js';
import {escudoDe} from '../src/content/dinastias/escudos.js';
const event=key=>KEY_EVENTS_643.find(e=>e.eventoBaseId===key);

test('643: one hundred distinct bilingual events extend the existing dated registry',()=>{
 assert.equal(KEY_EVENTS_643.length,100);assert.equal(HISTORICAL_EVENTS.filter(e=>!['6.4.5','6.4.6','7.0.6','7.0.7','7.2.1','7.2.3','7.10.0','8.3.0'].includes(e.seleccion)).length,214);
 assert.equal(new Set(KEY_EVENTS_643.map(e=>e.id)).size,100);assert.deepEqual(auditHistoricalDates(),[]);
 assert.equal(KEY_EVENTS_643.filter(e=>e.inicio.precision==='dia').length,98);
 assert.equal(KEY_EVENTS_643.filter(e=>e.fin).length,6);
 for(const e of KEY_EVENTS_643)assert(e.fuentes.every(s=>s.locator&&s.locatorEn));
});
test('643: phases, uncertainty and duration remain different historical concepts',()=>{
 const bull=event('BULA_ORO');assert.equal(bull.inicio.valor,'1356-01-10');assert(!bull.fin);assert.equal(bull.hitos[0].fecha.valor,'1356-12-25');
 const nantes=event('EDICTO_NANTES_1598');assert.equal(nantes.inicio.valor,'1598-04');assert(!nantes.fin);assert(nantes.inicio.alternativas.every(d=>d.certeza==='discutida'));
 assert.equal(event('SUPREMACIA_1534').inicio.valor,'1534-11');
 assert.equal(event('BANNOCKBURN_1314').fin.valor,'1314-06-24');
 assert.equal(event('WORMS_1521').inicio.valor,'1521-04-17');assert.equal(event('WORMS_1521').fin.valor,'1521-04-18');
 const bad=structuredClone(bull);bad.hitos[0].fecha=historicalDate('1356','juliano');delete bad.hitos[0].fuentes;assert(!validHistoricalEvent(bad));
});
test('643: equivalent calendars agree on a day and cannot silently move an event',()=>{
 for(const e of KEY_EVENTS_643)for(const d of e.inicio.equivalencias||[])assert.equal(historicalDay(e.inicio),historicalDay(d));
 const wrong={...historicalDate('1709-06-27','juliano'),equivalencias:[historicalDate('1709-07-07','gregoriano')]};assert(!validHistoricalDate(wrong));
 assert.equal(event('KOSOVO_1389').inicio.valor,'1389-06-15');assert(!event('KOSOVO_1389').inicio.equivalencias,'modern commemorations do not redefine a medieval civil date');
});
test('643: homepage painting preserves dependency marks and composite colours',()=>{
 const source='<svg style="background-color:#faf7ef"><defs></defs><rect id="svg-background" fill="#faf7ef"/><path id="A" fill="#d8d6ce" stroke="#d8d6ce" style="fill:#d8d6ce;stroke:#d8d6ce;stroke-width:0.08"/><path id="B" fill="#d8d6ce" stroke="#d8d6ce"/><text>Label</text></svg>';
 const cells=new Map([['A',{colors:['#aa3322','#3344aa'],kind:'dependency'}]]);
 const light=paintHomeMap(source,cells,'claro'),doc=new JSDOM(light,{contentType:'image/svg+xml'}).window.document;
 const fill=doc.querySelector('#A').getAttribute('fill'),pattern=doc.querySelector(fill.slice(4,-1));
 assert(pattern);assert(pattern.querySelector('polygon[fill="#aa3322"]'));assert(pattern.querySelector('polygon[fill="#3344aa"]'));assert(pattern.querySelector('path[stroke="#1b1712"]'));
 assert.equal(doc.querySelector('#A').getAttribute('style'),null);assert.equal(doc.querySelector('#B').getAttribute('fill'),'#FBF7EC');assert(!doc.querySelector('text'));
 const fingerprint=homeMapFingerprint(light,800,'test');assert.notEqual(fingerprint,homeMapFingerprint(light,2000,'test'));assert.notEqual(fingerprint,homeMapFingerprint(paintHomeMap(source,cells,'oscuro'),800,'test'));
 cells.set('A',{colors:['#000000'],kind:'sovereign'});assert.notEqual(fingerprint,homeMapFingerprint(paintHomeMap(source,cells,'claro'),800,'test'));
});
test('643: all homepage sizes have matching content hashes and cache-aware URLs',()=>{
 const manifest=JSON.parse(fs.readFileSync('src/features/public/homeMapManifest.json','utf8'));
 assert.equal(Object.keys(manifest.assets).length,34);
 for(const year of HOME_YEARS)for(const dark of [false,true])for(const small of [false,true]){
  const url=homeMapImage(year,dark,small),[path,query]=url.split('?'),entry=manifest.assets[path.split('/').at(-1)];
  const hash=createHash('sha256').update(fs.readFileSync('public'+path)).digest('hex').slice(0,16);
  assert.equal(entry.hash,hash);assert.equal(query,`v=${hash}`);assert.equal(entry.width,small?800:2000);
 }
});
test('643: the two existing houses resolve identified arms with bilingual descriptions',()=>{
 for(const house of ['Bentivoglio','Petrucci']){const arms=escudoDe(house);assert(arms.en.blazon&&arms.en.note&&arms.imagen.en.modifications);assert(fs.existsSync('public'+arms.imagen.archivo));}
 assert.match(escudoDe('Petrucci').nota,/Siena/);assert.match(escudoDe('Petrucci').imagen.archivo,/petrucci-siena/);
});
