import {HISTORIAS} from '../../src/data/historias.js';
import {STORIES_V10_ES} from '../../src/data/historiasV10.js';
import {STORIES_V17_ES} from '../../src/data/historiasV17.js';
import fs from 'node:fs/promises';
import {V6_DYNASTIES,V6_PEOPLE,V6_READY,V6_STATUSES,V6_STORIES,V6_TERRITORIES} from '../../src/features/english/v6/index.js';
import {COMPLETE_ENGLISH_PROFILES} from '../../src/features/english/fullProfiles.js';
import {PERSONAS} from '../../src/data/personas.js';
import {TERRITORIOS} from '../../src/data/territorios.js';
import {ENGLISH_DYNASTIES,ENGLISH_TERRITORIES} from '../../src/features/english/entityTranslations.js';
import {TRANSLATED_STORIES,englishPaths} from '../../src/features/english/translatedRoutes.js';

const manifest=JSON.parse(await fs.readFile(new URL('../../docs/v6/manifest.json',import.meta.url),'utf8'));
const errors=[];
const same=(actual,expected,label)=>{
  const a=[...actual].sort(),e=[...expected].sort();
  if(a.length!==e.length||a.some((value,index)=>value!==e[index])){
    const missing=e.filter(value=>!a.includes(value));
    const extra=a.filter(value=>!e.includes(value));
    errors.push(`${label}: expected ${e.length}, received ${a.length}; missing ${missing.slice(0,8).join(', ')||'none'}; extra ${extra.slice(0,8).join(', ')||'none'}`);
  }
};
const nonempty=(value,label)=>{if(typeof value!=='string'||!value.trim())errors.push(`${label}: missing English text`);};
const itemKey=item=>item?.es;
const BROKEN_ENGLISH=[
  /without a seed/i,/\bhappened to (?:his|her|their)\b/i,/\bvasalage\b/i,/\bduchies agreed\b/i,
  /\bcondom house\b/i,/\bherdress\b/i,/\bHabsburgese\b/i,/\bJacuba\b/i,/\bnew headline\b/i,
  /principals from the Netherlands/i,/\bstatuder\b/i,/\bTitleus\b/i,/\boutlying secret\b/i,
  /\bKilling of Kalmar\b/i,/\bviscision\b/i,/\bconnal\b/i,/\bindivise\b/i,/\bcourtian\b/i,
  /\bsignage\b/i,/without confusion/i,/offspring were an unoffspring/i,/pounding his way/i,
  /have been interviewing with/i,/\bpatron saint of the Renaissance\b/i,
];
const SPANISH_PROSE=/\b(?:el|la|los|las|que|fue|murió|nació|reino|rey|reina|duque|duquesa|conde|condesa|hijo|hija|señor|señora|casó|sucesión|gobierno|territorio)\b/giu;
const auditEnglishText=(value,label)=>{
  if(typeof value==='string'){
    for(const pattern of BROKEN_ENGLISH)if(pattern.test(value)){errors.push(`${label}: known degraded-English pattern ${pattern}`);break;}
    if(value.length>=80&&(value.match(SPANISH_PROSE)||[]).length>=5)errors.push(`${label}: likely untranslated Spanish prose`);
    return;
  }
  if(Array.isArray(value)){value.forEach((item,index)=>auditEnglishText(item,`${label}[${index}]`));return;}
  if(value&&typeof value==='object')for(const [key,item] of Object.entries(value))auditEnglishText(item,`${label}.${key}`);
};

for(const batch of manifest.batches){
  const root=new URL(`../../src/features/english/v6/batch-${batch.batch}/`,import.meta.url);
  const read=async name=>JSON.parse(await fs.readFile(new URL(`${name}.json`,root),'utf8'));
  const [people,names,labels,notes,portraits,dynasties,territories,stories,status]=await Promise.all(['people','names','labels','notes','portraits','dynasties','territories','stories','status'].map(read));
  if(status.ready!==true)errors.push(`batch ${batch.batch}: status is not ready`);
  if(status.batch!==batch.batch)errors.push(`batch ${batch.batch}: status.batch is ${status.batch}`);
  if(status.missing?.length)errors.push(`batch ${batch.batch}: ${status.missing.length} missing items reported`);
  same(Object.keys(people),batch.people,`batch ${batch.batch} people`);
  same(dynasties.map(itemKey),batch.dynasties,`batch ${batch.batch} dynasties`);
  same(territories.map(itemKey),batch.territories,`batch ${batch.batch} territories`);
  same(Object.keys(stories),[...batch.stories,...batch.plannedStories],`batch ${batch.batch} stories`);
  for(const id of batch.people){const profile=people[id];if(!profile)continue;nonempty(profile.name,`${id}.name`);nonempty(profile.role,`${id}.role`);nonempty(profile.summary,`${id}.summary`);if(profile.sections&&!Array.isArray(profile.sections))errors.push(`${id}.sections: expected array`);}
  for(const entity of dynasties){nonempty(entity.en,`${entity.key}.en`);nonempty(entity.name,`${entity.key}.name`);if(!entity.translatedSource||typeof entity.translatedSource!=='object')errors.push(`${entity.key}: missing translatedSource`);}
  for(const entity of territories){nonempty(entity.en,`${entity.key}.en`);nonempty(entity.name,`${entity.key}.name`);if(!entity.translatedSource||typeof entity.translatedSource!=='object')errors.push(`${entity.key}: missing translatedSource`);}
  for(const id of batch.stories){const story=stories[id];if(!story?.content?.pasos?.length)errors.push(`${id}: complete story has no translated chapters`);nonempty(story?.enSlug,`${id}.enSlug`);}
  for(const id of batch.plannedStories){const story=stories[id];if(!story)continue;if(story.content?.pasos?.length)errors.push(`${id}: planned story unexpectedly has chapters`);nonempty(story.enSlug,`${id}.enSlug`);}
  auditEnglishText({people,names,labels,notes,portraits,dynasties,territories,stories},`batch ${batch.batch}`);
}

const unique=(values,label)=>{const seen=new Set();for(const value of values){if(!value)errors.push(`${label}: empty value`);else if(seen.has(value))errors.push(`${label}: duplicate ${value}`);else seen.add(value);}};
if(!V6_READY)errors.push('central V6 readiness is false');
// 6.3.6: Sancha/Sancia of Aragon is one person; the retired URL redirects.
// 6.5.1: the duplicate record of Frederick I of Württemberg was merged into FREDERIC1WURTTKING.
if(Object.keys(V6_PEOPLE).length!==2094)errors.push(`pending people total: ${Object.keys(V6_PEOPLE).length}/2094`);
if(V6_DYNASTIES.length!==493)errors.push(`pending dynasties total: ${V6_DYNASTIES.length}/493`);
// 6.3.4–6.3.5: eight duplicate territory records were merged into their main entity.
if(V6_TERRITORIES.length!==1036)errors.push(`pending territories total: ${V6_TERRITORIES.length}/1036`);
// 6.1.2: ten dynasty stories.
// 6.1.3: six more stories.
const v10Ids=new Set([...STORIES_V10_ES,...STORIES_V17_ES].map(s=>s.id));
const legacy=Object.keys(V6_STORIES).filter(id=>!v10Ids.has(id));
if(legacy.length!==57)errors.push(`legacy story entries total: ${legacy.length}/57`);
for(const s of [...STORIES_V10_ES,...STORIES_V17_ES]){
  if(V6_STORIES[s.id]?.content?.pasos?.length!==s.pasos.length)errors.push(`Missing V10 chapters for ${s.id}`);
}
if(Object.keys(COMPLETE_ENGLISH_PROFILES).length!==PERSONAS.length)errors.push(`complete people total: ${Object.keys(COMPLETE_ENGLISH_PROFILES).length}/${PERSONAS.length}`);
// 8.3.0: nine family houses with complete bilingual histories.
// 6.4.5: the houses of Ivrea-Chalon and Molina.
// 6.4.6: the Ivrea trunk.
// 8.6.1: the Garai house (Celje already had an English page).
// V11.5: the Töre, the house of the Kazakh khans.
// V13: seventeen houses of the painted territories.
if(ENGLISH_DYNASTIES.length!==600)errors.push(`complete dynasties total: ${ENGLISH_DYNASTIES.length}/600`);
// 6.8.0: the United Kingdom, the Austrian Empire and the kingdoms of Italy, Holland and Westphalia.
if(ENGLISH_TERRITORIES.length!==Object.keys(TERRITORIOS).length)errors.push(`complete territories total: ${ENGLISH_TERRITORIES.length}/${Object.keys(TERRITORIOS).length}`); // 9.0.0: compared with the data.
same(TRANSLATED_STORIES.filter(s=>s.chapters>0).map(s=>s.id),
     HISTORIAS.filter(s=>s.disponible).map(s=>s.id),'complete story IDs');
if(TRANSLATED_STORIES.filter(story=>story.chapters===0).length!==0)errors.push(`planned story cards total: ${TRANSLATED_STORIES.filter(story=>story.chapters===0).length}/0`);
unique(V6_DYNASTIES.map(item=>item.en),'dynasty slugs');
unique(V6_TERRITORIES.map(item=>item.en),'territory slugs');
unique(Object.values(V6_STORIES).map(item=>item.enSlug),'story slugs');
unique(englishPaths(),'English paths');

const summary={ready:V6_READY,batches:V6_STATUSES.map(status=>({batch:status.batch,ready:status.ready,missing:status.missing?.length||0})),people:Object.keys(COMPLETE_ENGLISH_PROFILES).length,dynasties:ENGLISH_DYNASTIES.length,territories:ENGLISH_TERRITORIES.length,completeStories:TRANSLATED_STORIES.filter(story=>story.chapters>0).length,plannedStories:TRANSLATED_STORIES.filter(story=>story.chapters===0).length,paths:englishPaths().length,errors:errors.length};
console.log(JSON.stringify(summary,null,2));
if(errors.length){for(const error of errors)console.error(`- ${error}`);process.exitCode=1;}
