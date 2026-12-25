import test from 'node:test';import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {personClaims,coverageReport,CLAIM_REVIEWS} from '../src/evidence/claims.js';
import {authorityParentReview} from '../src/evidence/authorityReviews.js';
import {REVIEWS_620,SOURCES_620} from '../src/evidence/reviews620.js';
import {RELEASE_642_REVIEWS} from '../src/evidence/release642Reviews.js';
import values from '../src/evidence/reviewValues620.json' with {type:'json'};
import {applyEnglishPersonPresentation} from '../src/features/english/v6/atlasPresentation.js';
const people=new Map(PERSONAS.map(p=>[p.id,p]));

test('147 previously pending claims are individually sourced, tied to their values and bilingual',()=>{
 assert.equal(Object.keys(REVIEWS_620).length,147);assert.equal(Object.keys(values).length,147);
 const previous={...CLAIM_REVIEWS};for(const id of Object.keys(REVIEWS_620))delete previous[id];
 const seen=new Set();for(const [id,review]of Object.entries(REVIEWS_620)){
  const p=people.get(id.split(':')[1]),suffix=id.split(':')[2];
  const before=personClaims(p,previous).find(c=>c.id===id),after=personClaims(p).find(c=>c.id===id);
  assert.equal(before?.certainty,'pending',id);
  if(['father','mother'].includes(suffix))assert.notEqual(authorityParentReview(p,suffix)?.certainty,'documented',id);
  assert.equal(after?.certainty,RELEASE_642_REVIEWS[id]?.certainty||'documented',id);
  // Later precision reviews (6.4.2, 6.6.0) retain these annual values and add civil dates.
  const annual=suffix==='government'?Object.fromEntries(Object.keys(values[id]).map(k=>[k,after.value[k]])):after.value;
  assert.deepEqual(annual,values[id],id);
  if(RELEASE_642_REVIEWS[id]&&suffix==='government')assert(CLAIM_REVIEWS[id].dateSources&&after.value.desdeFecha&&after.value.hastaFecha,id);
  assert.equal(review.reviewedAt,'2026-11-22');assert(review.note&&review.noteEn,id);
  assert(review.sources.every(s=>s.locator&&s.locatorEn&&s.url.startsWith('https://')),id);
  seen.add(p.id);
 }
 assert.equal(seen.size,97);assert.equal(SOURCES_620.length,31);
 // 6.3.11 retains approximate life dates and explicitly inferred yearly government windows.
 const totals=coverageReport(PERSONAS).totals;assert(totals.documented>=6994,String(totals.documented));// 6.1.3: the new people add approximate and disputed dates; 6.2.2 adds three approximate and two disputed claims.
 // 6.4.2 adds approximate births and explicitly disputed papal chronologies.
 assert.deepEqual([totals.approximate,totals.inferred],[939,218]); // lote v14-02: María Calderón’s birth around 1611; lote v13-80: Philip II's investiture with Siena (1555–1557) is approximate; lote 981 (V12): four approximate dates (Otto I, Jutta of Saxony, Beatrice of Bohemia, Anna Holszańska); lote 830 (V12): seven approximate births and one approximate death of the Garter founders; lote 985 (V12): six approximate dates of the new parents (Canute Lavard, Judith of Bavaria, Ingeborg of Kiev, Magnus I, Sophia of Brandenburg); V12: the duplicate Conrado of Brandenburg is merged, and his inferred joint government becomes a cited approximate one; lote 984 (V12): seven approximate births and one approximate death of the new mothers; lote 983 (V12): five governments of lands that followed another crown, or with a later end in the source, are approximate; lote 992 (V12): five approximate dates (Maria of Durazzo, James of La Marche, Costanza Chiaramonte, the 12th Earl of Warwick); lote 997 (V11.5): one approximate date among the Kazakh khans; lote 995 (V11.2): 393 governments of important cards get a cited passage; earlier inferred ones become at most approximate; lote 994: approximate births of Matilda of Brunswick, Przemko, Bolko and Catherine of Głogów and Catherine’s death; lote 991: eight approximate births of the first Piasts and their wives; lote 975: 29 approximate dates around Juan I of Castile, Bolesław the Pious and Yolanda; 8.7.0: Francis I’s inferred Tyrol to 1835 is split at the Peace of Pressburg and documented; 8.6.1: thirteen Cilli dates are approximate; 7.11.0: an inferred Habsburg family link is now documented by the NDB; 7.10.2: Gilbert of Montpensier and Jeanne of France born around 1447 and 1435; 7.10.0: Henry V’s approximate birth; 7.8.0: five Piast births are approximate; 7.5.2: Medea Colleoni’s birth around 1456; 6.8.0: Francis’s Transylvania and Galicia are documented to 1835; 6.7.0: Ercole III’s two Modena reigns are now documented by dated DBI passages; 6.5.5: Domnall Ruad’s probable reign and Heinrich I of Hesse’s; 6.5.4: Justin MacCarthy’s birth around 1643 and Fíngen’s inferred reign; 6.4.6: Beatrice I’s birth around 1140–1144
  // 6.4.5: six family links inferred from marriage dates
 assert.ok(totals.disputed>=100,String(totals.disputed)); // 9.0.0: a floor; disputes are kept, never dropped.
});

test('documentation remains confined to the named crowns and leaves unresolved dates pending',()=>{
 for(const [person,territory]of [['CARLOS1','Croacia'],['ENRIQ14BAV','Baviera'],['ESTEBAN1BAV','Baviera'],['LUIS3BAV','Baviera'],['MARGARITA1NORD','Suecia'],['BIRGERJARL','Suecia']])assert(personClaims(people.get(person)).some(c=>c.field==='Gobierno'&&c.value.territorio===territory&&c.certainty==='pending'),person);
 const original=personClaims(people.get('JUANAGREY')).find(c=>c.field==='Gobierno');assert.equal(original.certainty,'disputed');
 assert(!Object.keys(REVIEWS_620).some(id=>id.includes(':accession:')||id.includes(':succession:')));
});

test('English evidence uses the reviewed English note and locator, including marriage and reign records',()=>{
 for(const id of ['OTON3','JUDITASWIBAV','ALEXANDER3SCOT','PAPA_GREGORIO12']){
  const [translated]=applyEnglishPersonPresentation([{...people.get(id)}]);
  const claims=translated.localizeClaims().filter(c=>Object.hasOwn(REVIEWS_620,c.id));assert(claims.length,id);
  for(const claim of claims){const r=RELEASE_642_REVIEWS[claim.id]||REVIEWS_620[claim.id];assert.equal(claim.note,r.noteEn||'');assert.equal(claim.sources[0].locator,r.sources[0].locatorEn);}
 }
});
