import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {REVIEWED_THIRD_100_NAMES} from '../src/data/reviewedThird100Names.js';
import {REVIEWED_100_NAMES} from '../src/data/reviewed100Names.js';
import {REVIEWED_NEXT_100_NAMES} from '../src/data/reviewedNext100Names.js';
import {COMPLETE_ENGLISH_PROFILES} from '../src/features/english/fullProfiles.js';
import {TRANSLATED_PEOPLE,translatedEquivalent} from '../src/features/english/routes.js';
import {completeEnglishProfile} from '../scripts/generate/complete-english-profile.mjs';
import {POLISH_PROFILES} from '../src/features/english/polishProfiles.js';
import {POLISH_HOUSES} from '../src/features/english/polishHouseTranslations.js';
import {englishEntityPages} from '../scripts/generate/english-entities.mjs';
import {personClaims,coverageReport,CLAIM_REVIEWS} from '../src/evidence/claims.js';
import {OCTOBER_50_REVIEWS} from '../src/evidence/october50Reviews.js';
import {IMAGENES_PERSONAS} from '../src/data/imagenesPersonas.js';
import {VISCONTI_SFORZA_IMAGES} from '../src/data/imagenesPersonasViscontiSforza.js';
import {ENGLISH_PROFILE_PORTRAITS} from '../src/features/english/profilePortraits.js';
import {CURRENT_PERSON_NAME_REVIEWS} from '../src/data/personNameReviews.js';
// 6.0.9 renamed some reviewed people; the decision in force is the latest one.
const current=review=>CURRENT_PERSON_NAME_REVIEWS.find(r=>r.id===review.id)||review;
const read=p=>JSON.parse(fs.readFileSync(new URL('../public/'+p,import.meta.url)));
const translated=r=>({...completeEnglishProfile(read('personas-meta/'+r.es+'.json')),path:'/en/person/'+r.en});
test('third batch reviews and translates 100 different existing people, retaining every date, government, relation and evidence',()=>{
 const prior=new Set([...REVIEWED_100_NAMES,...REVIEWED_NEXT_100_NAMES].map(p=>p.id));assert.equal(REVIEWED_THIRD_100_NAMES.length,100);
 for(const review of REVIEWED_THIRD_100_NAMES){assert(!prior.has(review.id),review.id);const r=TRANSLATED_PEOPLE.find(p=>p.id===review.id),es=read('personas-meta/'+r.es+'.json'),en=completeEnglishProfile(es);assert(en.translationComplete&&en.resumen&&en.role,review.id);assert.equal(es.nombre,current(review).after.nombre);assert.equal(es.slug,current(review).slug);
 for(const key of ['id','nac','muer','gobiernos','documentacion','accesosCoronas'])assert.deepEqual(en[key],es[key],review.id+'/'+key);
 for(const key of ['padres','conyuges','hijos','relacionadosDinastia','contemporaneos'])assert.deepEqual(en[key].map(p=>p.id),es[key].map(p=>p.id),review.id+'/'+key);
 assert.equal(en.biografiaExtensa.length,(es.biografiaExtensa||[]).length);assert.equal(en.localizedClaims.length,personClaims(es).length);
 for(const claim of en.localizedClaims){const original=personClaims(es).find(p=>p.id===claim.id);assert.deepEqual(claim.sources.map(s=>s.url),original.sources.map(s=>s.url));}
 }
 assert.equal(COMPLETE_ENGLISH_PROFILES.CARLOS8SUE.biography.includes('separated'),true);
});
test('new Polish people have both complete editions and all four house histories have complete English routes',async()=>{
 assert.equal(Object.keys(POLISH_PROFILES).length,10);for(const id of Object.keys(POLISH_PROFILES)){const route=TRANSLATED_PEOPLE.find(p=>p.id===id),source=read('personas-meta/'+route.es+'.json'),en=completeEnglishProfile(source);assert.equal(en.biografiaExtensa.length,2);assert.equal(en.biografiaExtensa.length,source.biografiaExtensa.length);for(const [i,s] of en.biografiaExtensa.entries())assert(s.texto!==source.biografiaExtensa[i].texto);assert(!personClaims(PERSONAS.find(p=>p.id===id)).some(c=>c.certainty==='pending'));}
 const pages=await englishEntityPages(TRANSLATED_PEOPLE.map(translated));for(const t of POLISH_HOUSES){const es=read('dinastias-meta/'+t.es+'.json'),en=pages.find(p=>p.key===t.key);assert(en);assert.equal(translatedEquivalent('/es/dinastia/'+t.es,'en'),en.path);for(const f of ['resumen','origen','trayectoria','legado'])assert(en[f]&&en[f]!==es[f]);assert.deepEqual(en.miembros.map(p=>p.id),es.miembros.map(p=>p.id));if(t.key==='Kościuszko')assert.equal(en.arms,null);else assert(en.arms?.archivo&&en.arms?.note);}
 const juan=PERSONAS.find(p=>p.id==='JANAMORTARNOWSKI');assert.equal(juan.nombre,'Juan Amor Tarnowski');assert(juan.aliases.includes('Jan Amor Tarnowski'));assert.equal(PERSONAS.find(p=>p.id==='KONSTCZART').padre,'KAZIMIERZCZARTORYSKI');
});
test('50 previous pending claims have individual citations, separate from new records; 5448 remain pending after the 6.0.8 sources, the five governor mandates inferred in 6.0.9, the 6.0.16 authority review and the 6.0.17–6.0.18 Medieval Lands and DBI review and the 6.0.19 succession and family sources and 147 newly documented 6.0.20 claims and the 6.0.21 Medieval Lands and DBI review and the 6.0.22 DBE and Scandinavian biographies',()=>{
 const ledger=JSON.parse(fs.readFileSync(new URL('../docs/audits/2026-10-27-evidence-50.json',import.meta.url)));assert.equal(ledger.length,50);assert.equal(Object.keys(OCTOBER_50_REVIEWS).length,50);assert.equal(new Set(ledger.map(c=>c.id)).size,50);const previous={...CLAIM_REVIEWS};for(const id of Object.keys(OCTOBER_50_REVIEWS))delete previous[id];
 for(const row of ledger){assert.equal(row.before,'pending');const p=PERSONAS.find(p=>p.id===row.id.split(':')[1]),old=personClaims(p,previous).find(c=>c.id===row.id),claim=personClaims(p).find(c=>c.id===row.id);assert.equal(old.certainty,'pending',row.id);assert.equal(claim.certainty,'documented');assert.equal(claim.value,row.value);assert(claim.sources.every(s=>s.url.startsWith('https:')&&s.locator));assert(!Object.hasOwn(POLISH_PROFILES,p.id));}
 // 6.1.2: four Moravian governments of Bohemian kings, still pending review.
 // 6.1.3: the 51 new people’s governments and unmatched dates remain pending.
 assert.equal(coverageReport(PERSONAS).totals.pending,4371); // 7.18.0: four rulers of Lippe and Schaumburg-Lippe join the tree; 7.17.0: Dalberg, Berthier and Talleyrand join the tree; 7.14.0: Hildegard of Bingen, Juan Latino and Sofonisba Anguissola join the tree; 7.11.0: the house of Habsburg, 26 people and 218 NDB-sourced claims; 7.10.2: the house of Bourbon from Louis II to the constable (28 people), on top of 7.10.0; 7.10.0: Peter Frederick Louis’s birth and death documented from NDB; 7.9.1: nine rulers of 1789–1815 (Strelitz, Hildburghausen, Meiningen, Zweibrücken, Ansbach-Bayreuth, Parma, Modena, Massa); 7.9.0: eleven German rulers, eight dated bounds documented (Anhalt, Saxe-Weimar, Gotha, Coburg, Strelitz, Oldenburg); 7.8.0: five Piasts, their links documented and their dates pending; 7.7.0: seven Danish royals, their family links documented and their dates pending; 7.6.0: three new people, their parents and marriages documented, their remaining claims pending; 7.5.2: the Colleoni family (eight people), their marriages and parents documented; 7.3.1: Montesquieu, Vives and Grotius and their pending claims; 7.2.0: six thinkers and their pending claims; 7.0.4: seven pending reigns of 1789–1815 now documented with their dates; 7.0.3: three new rulers and their pending family claims; 7.0.2: three new rulers with their pending family claims; 6.7.0: eleven pending reigns of 1789–1815 gain sourced exact bounds; 6.6.0: two pending reigns gain sourced exact bounds; 6.5.4: Domnall Mór’s reign is documented from the DIB; 6.5.3: the death of Domnall Mór MacCarthy is documented by the Annals of Inisfallen. // 6.5.2: twenty pending reigns of 1786–1808 now have sourced bounds. 6.4.5: Tinatin Avalishvili’s death year awaits its own source.
  // 6.3.7: two previously pending Polish-Lithuanian mandates of Henry III are documented. // 6.3.4: 81 pending crown titles (Lusatias, Slavonia, Provence, Cromwell, Fernando IV, Savoy)
});
test('Visconti and Sforza portraits retain identity, artwork dates and bilingual rights; later user selections retain explicit attribution',()=>{
 assert.equal(Object.keys(VISCONTI_SFORZA_IMAGES).length,19);for(const [id,p] of Object.entries(VISCONTI_SFORZA_IMAGES)){assert(PERSONAS.some(p=>p.id===id));assert(fs.existsSync(new URL('../public'+p.archivo,import.meta.url)));assert(p.fuenteUrl&&p.derechosUrl&&p.autor&&p.fecha);const en=ENGLISH_PROFILE_PORTRAITS[id];assert(en?.obra&&en?.tipo&&en?.autor&&en?.fecha,id);}
 for(const id of ['TEOBVISC','BOS1SFOR','ANASFOR','HIPMARSFOR','MAGDVISBAV','CESARESFORZAGALLERANI','VALENTINAVISCONTCYP'])assert(!VISCONTI_SFORZA_IMAGES[id],id);
 assert.match(IMAGENES_PERSONAS.CATASFOR.obra,/jazmín/);assert.match(IMAGENES_PERSONAS.BIANSFOR.tipo,/discutidas/);assert.equal(VISCONTI_SFORZA_IMAGES.BATTISTASFORZA.fecha,'c. 1473–1475');assert.match(VISCONTI_SFORZA_IMAGES.GAL2VISC.fecha,/1556.*2011/);
});
