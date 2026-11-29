import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {authorityFill} from '../src/features/atlas/authorityPatterns.js';
import {originalPreservationMap} from '../scripts/audits/audit-germany-completion.mjs';
import corrections from '../data/cartography/germany-completion-preservation-corrections.json' with {type:'json'};
import {PERSONAS} from '../src/data/personas.js';
import {TERRITORIOS} from '../src/data/territorios.js';
import {territorialIdentity,politicalColorGroup} from '../src/cartography/territorialIdentity.js';
import {europeMosaicAt} from '../src/cartography/europePanorama.js';
import {mosaicCellColors,mosaicCellAuthorityKind} from '../src/cartography/mosaicAuthorityKind.js';
const data=JSON.parse(fs.readFileSync(new URL('../data/cartography/corridor-locations.json',import.meta.url)));
data.burgundy=JSON.parse(fs.readFileSync(new URL('../data/cartography/burgundian-locations.json',import.meta.url)));
const mosaic=year=>europeMosaicAt(data,year,PERSONAS);
const entries=(m,entity)=>[...m.byLocation.values()].flat().filter(l=>l.entityId===entity);
test('Bar and Lorraine share a dated political colour, with separate successions and occupations retained',()=>{
 for(const year of [1440,1523,1600,1665,1720]){
  const m=mosaic(year),bar=entries(m,'Bar'),lorraine=entries(m,'Lorena');
  assert(bar.length&&lorraine.length,`${year}: both duchies represented`);
  assert.deepEqual([...new Set(bar.map(l=>l.mosaicColor))],[...new Set(lorraine.map(l=>l.mosaicColor))],String(year));
 }
 for(const year of [1400,1460,1479,1640,1680,1770])assert.equal(politicalColorGroup('Bar',year)?.id==='lorraine-bar',false,String(year));
});
test('the medieval Galicia-Volhynia has one identity and one Horde relationship across both survey labels',()=>{
 assert.equal(territorialIdentity('Principado de Galicia-Volinia'),'Galicia-Volinia');
 assert(Object.hasOwn(TERRITORIOS,'Galicia-Volinia'));
 assert(!Object.hasOwn(TERRITORIOS,'Principado de Galicia-Volinia'));
 const m=mosaic(1260),lands=entries(m,'Galicia-Volinia');
 assert(lands.length);
 assert(lands.every(l=>l.tributaryRelation?.id==='galicia-volhynia-horde'));
 assert.equal(new Set(lands.map(l=>l.mosaicColor)).size,1);
 assert.notEqual(territorialIdentity('Reino de Galicia y Lodomeria'),'Galicia-Volinia');
});
test('La Seu takes the surrounding Catalan crown colour without absorbing Andorra',()=>{
 for(const year of [1250,1550,1750]){
  const m=mosaic(year),seu=m.byLocation.get('Seu_Durgell');
  assert(seu.some(l=>l.entityId==='Obispado de Urgell'));
  assert.equal(new Set(seu.map(l=>l.mosaicColor)).size,1,String(year));
  const barcelona=m.byLocation.get('Barcelona');
  assert.equal(seu[0].mosaicColor,barcelona[0].mosaicColor,String(year));
 }
 assert.notEqual(territorialIdentity('Andorra'),'Condado de Barcelona');
});
test('unsplit Carpathian ridge cells use a geographic fill, retaining both slopes for inspection',()=>{
 for(const year of [1200,1250,1500,1638,1750]){
  const m=mosaic(year);
  for(const id of ['Southern_Carpathians1','Southern_Carpathians2','Southern_Carpathians3']){
   const layers=m.byLocation.get(id);assert(layers?.length>1);
   assert.deepEqual(mosaicCellColors(id,layers),['#9B927C']);
   assert.equal(mosaicCellAuthorityKind(id,layers),'physical');
   assert.equal(authorityFill(null,mosaicCellColors(id,layers),mosaicCellAuthorityKind(id,layers)),'#9B927C');
  }
 }
 const occupation=[{mosaicColor:'#ff0000',scopes:[{ids:['Southern_Carpathians1'],condition:'ocupación'}]}];
 assert.deepEqual(mosaicCellColors('Southern_Carpathians1',occupation),['#ff0000']);
});

test('Galicia identity corrections preserve the independent attribution and reject other territorial changes',()=>{
 const reviewed=corrections.filter(c=>c.id.startsWith('galicia-6311'));
 assert.equal(reviewed.length,63);
 for(const c of reviewed){
  assert(c.previous.includes('Principado de Galicia-Volinia'));
  assert(c.expected.includes('Galicia-Volinia'));
  const current=new Map([[c.locationId,c.expected.map(entityId=>({entityId}))]]);
  assert.deepEqual(originalPreservationMap(current,c.from,[c]).get(c.locationId).map(l=>l.entityId),c.previous);
  assert.throws(()=>originalPreservationMap(new Map([[c.locationId,[{entityId:'Francia'}]]]),c.from,[c]),/Unexpected preservation correction/);
 }
});
