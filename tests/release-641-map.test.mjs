import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {governmentGroupsAt} from '../src/domain/government/governmentPresentation.js';
import {authorityKind} from '../src/domain/government/authorityKind.js';
import {europeMosaicAt} from '../src/cartography/europePanorama.js';
import {REINO_COLOR} from '../src/cartography/kingdomMaps.js';
const by=new Map(PERSONAS.map(p=>[p.id,p]));
const data=JSON.parse(fs.readFileSync(new URL('../data/cartography/corridor-locations.json',import.meta.url)));
data.burgundy=JSON.parse(fs.readFileSync(new URL('../data/cartography/burgundian-locations.json',import.meta.url)));

test('the new doges govern the dated Venetian possessions without extending Venice into Ragusa',()=>{
 for(const [year,id]of [[1210,'PIETRO_ZIANI_DOGE'],[1270,'LORENZO_TIEPOLO_DOGE'],[1345,'ANDREA_DANDOLO_DOGE'],[1620,'ANTONIO_PRIULI_DOGE'],[1705,'ALVISE_MOCENIGO_II_DOGE'],[1796,'LODOVICO_MANIN_DOGE']]){
  const groups=governmentGroupsAt(by.get(id),year,{view:'panorama'});
  assert(groups.some(g=>g.kind==='sovereign'&&g.label==='Venecia'),id);
  const m=europeMosaicAt(data,year,PERSONAS);
  assert(m.byLocation.get('Venice').some(l=>l.mosaicColor===REINO_COLOR.Venecia),String(year));
  assert(!m.byLocation.get('Dubrovnik')?.some(l=>l.entityId==='Venecia'&&l.candidates.some(c=>c.personId===id)),String(year));
 }
});

test('a regent and an uninvested claimant do not become sovereign colour anchors',()=>{
 const charles=by.get('CARLOS4').gobiernos.find(g=>g.territorio==='Brandeburgo');
 const henry=by.get('ENRIQUE2BRAND').gobiernos[0];
 assert.equal(authorityKind(charles,1374),'delegated');assert.equal(authorityKind(henry,1320),'titular');
 assert(!governmentGroupsAt(by.get('ENRIQUE2BRAND'),1320,{view:'panorama'}).some(g=>g.kind==='sovereign'));
});

test('the added Brandenburg mandates follow the existing common foreign-policy rule',()=>{
 for(const [id,year,senior]of [['LUIS5BAV',1348,'Baviera'],['SEGIS1',1387,'Hungría'],['JOBSTMOR',1395,'Moravia']]){
  const groups=governmentGroupsAt(by.get(id),year,{view:'panorama'});
  const brand=groups.find(g=>g.mandates.some(m=>m.territorio==='Brandeburgo'));
  const primary=groups.find(g=>g.mandates.some(m=>m.territorio===senior));
  assert(brand&&primary,id);assert.equal(brand.color,primary.color,id);
 }
 // 6.4.2 restores Prussian blue for the composite monarchy from 1618.
 for(const year of [1617,1618,1701,1760,1800]){
  const m=europeMosaicAt(data,year,PERSONAS);
  assert(m.byLocation.get('Berlin').every(l=>l.mosaicColor===(year<1618?REINO_COLOR.Brandeburgo:REINO_COLOR.Prusia)),String(year));
 }
});
