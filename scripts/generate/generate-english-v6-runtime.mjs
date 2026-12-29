import {V605_PROFILES} from '../../src/content/v605People.js';
import {V607_PROFILES} from '../../src/content/v607People.js';
import {V603_PROFILES} from '../../src/content/v603People.js';
import {V602_PROFILES} from '../../src/features/english/v602Profiles.js';
import {TIMELINE_TITLES,TIMELINE_DESCRIPTIONS} from '../../src/features/english/timelineTranslations.js';
import {slugPublico} from '../../src/domain/people/personLabels.js';
import {HISTORIAS,EVENTOS_HISTORICOS} from '../../src/data/historias.js';
import {repairEnglishPresentation,englishNameText} from '../../src/features/english/nameCorrections.js';
import {englishAliases} from '../../src/features/english/aliasTranslations.js';
import fs from 'node:fs/promises';
import {PERSONAS} from '../../src/data/personas.js';
import {slugBasePersona} from '../../src/domain/people/personPresentation.js';
import {V6_DYNASTIES,V6_LABELS,V6_NAMES,V6_NOTES,V6_PEOPLE,V6_PORTRAITS,V6_STORIES,V6_TERRITORIES} from '../../src/features/english/v6/index.js';
import {COMPLETE_ENGLISH_PROFILES} from '../../src/features/english/fullProfiles.js';

const profiles=Object.fromEntries(Object.entries(COMPLETE_ENGLISH_PROFILES).map(([id,profile])=>[id,{
 name:englishNameText(profile.name),
 slugName:profile.slugName||profile.name,
 role:profile.role,
 nickname:profile.nickname,
 aliases:englishAliases(profile.aliases).map(englishNameText),
 summary:englishNameText(profile.summary),
 governmentNotes:profile.governmentNotes,
}]));
const dynasties=V6_DYNASTIES.map(({key,es,en,name})=>({key,es,en,name}));
const territories=V6_TERRITORIES.map(({key,es,en,name})=>({key,es,en,name}));
const storyRoutes=Object.fromEntries(Object.entries(V6_STORIES).map(([id,entry])=>[id,{enSlug:entry.enSlug,esSlug:slugPublico(HISTORIAS.find(story=>story.id===id)?.titulo||entry.content?.slug||id),esTitle:HISTORIAS.find(story=>story.id===id)?.titulo,chapters:(entry.content?.pasos||[]).length}]));
const timelineLabels=Object.fromEntries(EVENTOS_HISTORICOS.map(event=>{if(!TIMELINE_TITLES[event.id])throw Error(`Missing English event title: ${event.id}`);return [event.titulo,TIMELINE_TITLES[event.id]];}));
const timelineNotes=Object.fromEntries(EVENTOS_HISTORICOS.filter(event=>TIMELINE_DESCRIPTIONS[event.id]).map(event=>[event.descripcion,TIMELINE_DESCRIPTIONS[event.id]]));
const runtime={additionalPeople:Object.fromEntries(Object.entries({...V602_PROFILES,...V605_PROFILES,...V607_PROFILES,...Object.fromEntries(['FRANCESCOSALVIATIARC','RODRIGOCALDERON','CRISTOBALSANDOVALUCEDA'].map(id=>[id,V603_PROFILES[id]]))}).filter(([id])=>!Object.hasOwn(V6_PEOPLE,id)).map(([id,p])=>[id,p.slugName||p.name])),v6People:Object.fromEntries(Object.entries(V6_PEOPLE).map(([id,profile])=>[id,profile.slugName||profile.name])),dynasties,territories,storyRoutes};
// 6.3.2: the Spanish address of every translated person, so that the route
// table does not load the whole people database in the browser.
const spanishCounts=PERSONAS.reduce((result,person)=>{const base=slugBasePersona(person,'es');result[base]=(result[base]||0)+1;return result;},{});
runtime.spanishSlugs=Object.fromEntries(PERSONAS.filter(person=>Object.hasOwn(runtime.v6People,person.id)||Object.hasOwn(runtime.additionalPeople,person.id)).map(person=>{const base=slugBasePersona(person,'es');return [person.id,spanishCounts[base]>1?`${base}-${slugPublico(person.id)}`:base];}));
await fs.mkdir(new URL('../../src/generated/',import.meta.url),{recursive:true});
await Promise.all([
 fs.writeFile(new URL('../../src/generated/englishV6Runtime.json',import.meta.url),JSON.stringify(runtime)),
 fs.writeFile(new URL('../../src/generated/englishProfilesRuntime.json',import.meta.url),JSON.stringify({profiles})),
 fs.writeFile(new URL('../../src/generated/englishVocabularyRuntime.json',import.meta.url),JSON.stringify({names:V6_NAMES,labels:V6_LABELS,notes:V6_NOTES,portraits:V6_PORTRAITS,timelineLabels,timelineNotes,entityLabels:{}})),
 fs.writeFile(new URL('../../src/generated/englishStoriesRuntime.json',import.meta.url),JSON.stringify({stories:V6_STORIES})),
]);
console.log(`English V6 runtime: ${Object.keys(profiles).length} complete people (${Object.keys(V6_PEOPLE).length} V6), ${dynasties.length} V6 dynasties, ${territories.length} V6 territories, ${Object.keys(V6_STORIES).length} V6 story entries.`);

// 6.0.10: reviewed English names of every house and territory, resolved here so
// the browser vocabulary does not load the full entity translations. Imported
// only now: entity translations read the runtime files written above.
const {ENGLISH_DYNASTIES,ENGLISH_TERRITORIES}=await import('../../src/features/english/entityTranslations.js');
const entityLabels=Object.fromEntries([...Object.values(ENGLISH_DYNASTIES),...Object.values(ENGLISH_TERRITORIES)].filter(entity=>entity?.key&&entity?.name).map(entity=>[entity.key,entity.name]));
await fs.writeFile(new URL('../../src/generated/englishVocabularyRuntime.json',import.meta.url),JSON.stringify({names:V6_NAMES,labels:V6_LABELS,notes:V6_NOTES,portraits:V6_PORTRAITS,timelineLabels,timelineNotes,entityLabels}));

// Keep label-only consumers independent of profiles, notes and image credits.
const {PROFILE_LABELS}=await import('../../src/features/english/profileVocabulary.js');
await fs.writeFile(new URL('../../src/generated/englishLabelsRuntime.json',import.meta.url),JSON.stringify(PROFILE_LABELS));

// Only this table exists by now; the others are written below.
const [{provideTable},{default:labels}]=await Promise.all([import('../../src/utils/pageTables.js'),import('../../src/features/public/tables/labels.js')]);
provideTable('labels',labels);
const {ENGLISH_STORIES}=await import('../../src/features/english/content.js');
await fs.writeFile(new URL('../../src/generated/englishStoryContentRuntime.json',import.meta.url),JSON.stringify({stories:repairEnglishPresentation(ENGLISH_STORIES)}));
// 16.5.0: what an English Atlas needs before it opens: the names of the people, the titles of the stories and what
// happened in each event.
const {englishNote}=await import('../../src/features/english/v6/atlasNotes.js');
const storyNames=Object.fromEntries(HISTORIAS.map(story=>[story.id,[V6_STORIES[story.id]?.content?.titulo||ENGLISH_STORIES[story.id]?.title,V6_STORIES[story.id]?.content?.subtitulo||ENGLISH_STORIES[story.id]?.subtitle]]).filter(([,[title]])=>title));
await fs.writeFile(new URL('../../src/generated/englishNamesRuntime.json',import.meta.url),JSON.stringify({
 people:Object.fromEntries(Object.entries(profiles).map(([id,{name,role,nickname,aliases}])=>[id,[name,role||0,nickname||0,aliases?.length?aliases:0]])),
 stories:repairEnglishPresentation(storyNames),
 events:Object.fromEntries(EVENTOS_HISTORICOS.filter(event=>event.descripcion).map(event=>[event.id,englishNote(event.descripcion)])),
}));

// Atlas 2nd pass: the bilingual route tables, resolved here so the Spanish
// start-up (language switch, Atlas links) does not load englishV6Runtime.json.
const routeTables=await import('../../src/features/english/routeTables.source.js');
await fs.writeFile(new URL('../../src/generated/englishRoutes.json',import.meta.url),JSON.stringify({
 dynasties:routeTables.TRANSLATED_DYNASTIES.map(({es,en})=>[es,en]),
 territories:routeTables.TRANSLATED_TERRITORIES.map(({es,en})=>[es,en]),
 stories:routeTables.TRANSLATED_STORIES.map(({id,es,en,chapters})=>[id,es,en,chapters]),
 people:routeTables.TRANSLATED_PEOPLE.map(({id,es,en})=>[id,es,en]),
}));
// 15.6.0: of the English addresses of people, the browser only needs what the route table does not say.
const {englishPersonSlugs}=await import('../../src/features/english/personSlugs.source.js');
const slugNames=Object.fromEntries(Object.entries(profiles).filter(([,profile])=>profile?.name).map(([id,profile])=>[id,profile.slugName||profile.name]));
await fs.writeFile(new URL('../../src/generated/englishPersonSlugs.json',import.meta.url),JSON.stringify(englishPersonSlugs(PERSONAS,slugNames,routeTables.TRANSLATED_PEOPLE)));
