import {buildBiographyLinkIndex,biographyLinks,biographyRelatives} from '../../src/domain/people/biographyLinks.js';
import {BY_ID,HIJOS_POR_ID} from '../../src/domain/genealogy/relations.js';
import {conyugesDe} from '../../src/domain/genealogy/personAccessors.js';
import {repairEnglishPresentation,englishNameText} from '../../src/features/english/nameCorrections.js';
import {catalogPreview} from '../../src/features/public/catalogPreview.js';
import {englishSourceTitle} from '../../src/features/english/v535Vocabulary.js';
import {featuredPeopleForLocale} from '../../src/features/public/homeSearch.js';
import {englishEntityPages} from './english-entities.mjs';
import {completeEnglishProfile} from './complete-english-profile.mjs';
import fs from 'node:fs/promises';
import {ENGLISH_STORIES,ENGLISH_PEOPLE,ENGLISH_METHOD,ENGLISH_ABOUT,ENGLISH_ABOUT_USES,ENGLISH_LICENCES,ENGLISH_ACKNOWLEDGEMENTS} from '../../src/features/english/content.js';
import {HERITAGE_PERSON_NAMES} from '../../src/features/english/heritageStories.js';
import {SOURCE_GROUPS} from '../../src/content/sources.js';
import {PERSON_NAMING_POLICY} from '../../src/content/personNamingPolicy.js';
import {TRANSLATED_STORIES,TRANSLATED_PEOPLE,englishRoute,englishPaths,translatedEquivalent} from '../../src/features/english/routes.js';
import {V6_STORIES} from '../../src/features/english/v6/index.js';
import {COMPLETE_ENGLISH_PROFILES} from '../../src/features/english/fullProfiles.js';
import {HISTORIAS} from '../../src/data/historias.js';
import {storyCardExtras} from '../lib/story-card.mjs';
const ALL_ENGLISH_PEOPLE={...ENGLISH_PEOPLE,...COMPLETE_ENGLISH_PROFILES};
const people=[];
for(const p of TRANSLATED_PEOPLE){const source=JSON.parse(await fs.readFile(`public/personas-meta/${p.es}.json`,'utf8')),translation=ALL_ENGLISH_PEOPLE[p.id];if(source.id!==p.id)throw Error(`Traducción enlazada a otra persona: ${p.id}`);const {biografiaExtensa,...shortBase}=source;const base=completeEnglishProfile(source,Object.fromEntries(Object.entries(ALL_ENGLISH_PEOPLE).map(([id,p])=>[id,p.name])))||shortBase;people.push({...base,...translation,aliases:base.aliases,nombre:translation.name,path:`/en/person/${p.en}`,esPath:`/es/persona/${p.es}`,summary:translation.summary,translated:true});}
const linkedPerson=p=>{const translated=people.find(x=>x.id===p.id);return translated?{...p,nombre:translated.nombre,sobrenombre:translated.sobrenombre,aliases:translated.aliases,resumen:translated.resumen,role:translated.role,path:translated.path}:{...p};};
for(const person of people)for(const field of ['abuelos','padres','conyuges','otrasParejas','hijos','relacionadosDinastia','contemporaneos'])person[field]=(person[field]||[]).map(linkedPerson);
// 8.0.0: links to other people inside each English biography, first mention by name only, to English pages.
// Computed on the repaired text that is published (repairEnglishPresentation), in the loop that writes the pages.
const bioLinkIndex=buildBiographyLinkIndex(people.map(p=>({id:p.id,path:p.path,names:[p.nombre,...(p.aliases||[])].map(name=>repairEnglishPresentation(name)),nac:p.nac,muer:p.muer})));
const bioRelatives={parents:id=>[BY_ID[id]?.padre,BY_ID[id]?.madre].filter(Boolean),children:id=>HIJOS_POR_ID[id]||[],partners:id=>BY_ID[id]?conyugesDe(BY_ID[id]):[]};
const englishBioLinks=person=>biographyLinks(person,person.biografiaExtensa?.length?person.biografiaExtensa.map(part=>part.texto):[person.biografia||person.summary],bioLinkIndex,biographyRelatives(person.id,bioRelatives)).map(({t,p})=>({t,p}));
const stories=[],plannedStories=[];
for(const s of TRANSLATED_STORIES){
 const v6=V6_STORIES[s.id];
 if(v6){
  const source=JSON.parse(await fs.readFile(`public/historias-meta/${s.es}.json`,'utf8').catch(error=>{if(!s.chapters&&error.code==='ENOENT')return '{}';throw error;}));
  const content=v6.content||{};
  const item={...source,...content,fuentes:source.fuentes,id:s.id,period:source.period,colecciones:source.colecciones||[],nombre:content.titulo||content.nombre,title:content.titulo||content.nombre,storyTitle:content.titulo||content.nombre,subtitle:content.subtitulo||content.subtitle||'',subtitulo:content.subtitulo||content.subtitle||'',path:`/en/story/${s.en}`,esPath:`/es/historia/${s.es}`,description:content.descripcion||content.description||content.subtitulo,protagonists:(source.protagonists||[]).map(p=>({...p,nombre:ALL_ENGLISH_PEOPLE[p.id]?.name||HERITAGE_PERSON_NAMES[p.id]||p.nombre,summary:ALL_ENGLISH_PEOPLE[p.id]?.summary||p.summary||null,enPath:people.find(x=>x.id===p.id)?.path||null})),recommendations:(source.recommendations||[]).map(item=>{const route=TRANSLATED_STORIES.find(s=>s.id===item.id),entry=V6_STORIES[item.id]?.content,legacy=ENGLISH_STORIES[item.id];return {...item,titulo:entry?.titulo||legacy?.title||item.titulo,subtitulo:entry?.subtitulo||legacy?.subtitle||'',path:route?`/en/story/${route.en}`:item.path};}),translated:true};
  if(!s.chapters||content.disponible===false){plannedStories.push({...item,disponible:false,pasos:0});continue;}
  if(!Array.isArray(content.pasos)||content.pasos.length!==s.chapters)throw Error(`Traducción incompleta: ${s.id}`);
  stories.push(item);continue;
 }
 const source=JSON.parse(await fs.readFile(`public/historias-meta/${s.es}.json`,'utf8')),translation=ENGLISH_STORIES[s.id];if(source.pasos.length!==translation.chapters.length)throw Error(`Traducción incompleta: ${s.id}`);stories.push({...source,...translation,fuentes:source.fuentes,nombre:translation.title,path:`/en/story/${s.en}`,esPath:`/es/historia/${s.es}`,subtitulo:translation.subtitle,pasos:source.pasos.map((p,i)=>({...p,titulo:translation.chapters[i][0],texto:translation.chapters[i][1]})),protagonists:source.protagonists.map(p=>({...p,nombre:ALL_ENGLISH_PEOPLE[p.id]?.name||HERITAGE_PERSON_NAMES[p.id]||p.nombre,summary:ALL_ENGLISH_PEOPLE[p.id]?.summary||p.summary||null,enPath:people.find(x=>x.id===p.id)?.path||null})),recommendations:(source.recommendations||[]).map(item=>{const translated=ENGLISH_STORIES[item.id],route=TRANSLATED_STORIES.find(s=>s.id===item.id);return translated&&route?{...item,titulo:translated.title,subtitulo:translated.subtitle,path:`/en/story/${route.en}`}:{...item,...(item.id==='ochenta-anos'?{titulo:'From Flanders to the Republic',subtitulo:'The Dutch Revolt and the division of the Burgundian Netherlands'}:{})};}),translated:true});
}
// Story bibliographies: our Spanish descriptions of each source are translated; works keep their own titles.
const localSources=list=>(list||[]).map(f=>f&&typeof f==='object'?{...f,...(f.localizadorEn?{localizador:f.localizadorEn}:{}),...(f.titulo?{titulo:englishSourceTitle(f.titulo)}:{}),...(f.label?{label:englishSourceTitle(f.label)}:{})}:f);
// 7.9.1: the English stories follow the Spanish order, so both home pages and both story catalogues list them alike.
const spanishOrder=new Map(HISTORIAS.map((h,i)=>[h.id,i]));
for(const list of [stories,plannedStories])list.sort((a,b)=>(spanishOrder.get(a.id)??1e9)-(spanishOrder.get(b.id)??1e9));
for(const story of [...stories,...plannedStories]){story.fuentes=localSources(story.fuentes);if(Array.isArray(story.pasos))story.pasos=story.pasos.map(step=>step&&typeof step==='object'&&step.fuentes?{...step,fuentes:localSources(step.fuentes)}:step);}
for(const person of people)person.historias=(person.historias||[]).map(h=>{const story=stories.find(s=>s.id===h.id);return story?{...h,path:story.path,titulo:story.title||story.nombre,subtitulo:story.subtitle||story.subtitulo}:h;});
const entities=await englishEntityPages(people);
const spanishCatalogues=Object.fromEntries(await Promise.all(['personas','dinastias','territorios'].map(async kind=>[kind,JSON.parse(await fs.readFile(`public/catalogos/${kind}.json`,'utf8')).items])));
const peopleById=new Map(people.map(person=>[person.id,person]));
const personCard=person=>{const p=peopleById.get(person.id);return {id:p.id,slug:person.slug,nombre:p.nombre,path:p.path,role:p.role,aliases:p.aliases,searchAliases:p.searchAliases,sobrenombre:p.sobrenombre,nac:p.nac,muer:p.muer,nacAprox:p.nacAprox,muerAprox:p.muerAprox,dinastia:p.englishLabels[p.dinastia]||p.dinastia,reinos:(p.reinos||[]).map(value=>p.englishLabels[value]||value),siglo:person.siglo,papel:person.papel,region:person.region,relevancia:person.relevancia};};
const entityCard=(kind,item)=>{const source=spanishCatalogues[kind].find(p=>`/es/${kind==='dinastias'?'dinastia':'territorio'}/${p.slug}`===item.esPath);return {...(kind==='territorios'?{clase:source.clase,naturaleza:source.naturaleza,regiones:source.regiones,intervalos:source.intervalos,searchAliases:[source.nombre,...(source.aliases||[])],gobernantes:source.gobernantes,gobiernos:source.gobiernos}:{desde:source.desde,hasta:source.hasta,siglos:source.siglos,regiones:source.regiones}),nombre:item.nombre,slug:item.slug,path:item.path,key:item.key,description:item.description,resumen:item.resumen,total:source?.total??item.total,editorial:source?.editorial??false,aliases:kind==='territorios'?[...new Set([source.nombre,...(source.aliases||[])])]:[...(source?.aliases||[])],arms:item.arms,miembros:(source?.miembros||[]).map(personCard)};};
const dynastyBySpanishPath=new Map(entities.filter(e=>e.type==='dynasty').map(item=>[item.esPath,item]));
// Reuse the Spanish ranking, which counts members of cadet branches too.
const orderedDynasties=spanishCatalogues.dinastias.map(source=>{const item=dynastyBySpanishPath.get(`/es/dinastia/${source.slug}`);if(!item)throw Error(`Missing English dynasty: ${source.nombre}`);return entityCard('dinastias',item);});
// Reading time of the Spanish chapters: both editions show the same.
const storyCovers=JSON.parse(await fs.readFile('src/generated/storyCovers.json','utf8'));
const storyMinutes=new Map(JSON.parse(await fs.readFile('public/catalogos/historias.json','utf8')).items.map(s=>[s.id,s.minutos]));
const catalogue={dynasties:orderedDynasties,territories:entities.filter(e=>e.type==='territory').map(item=>entityCard('territorios',item)),people:spanishCatalogues.personas.map(personCard),stories:[...stories.map(({id,nombre,path,description,period,pasos,colecciones,revisionPendiente,subtitulo})=>({id,nombre,titulo:nombre,path,subtitulo,descripcion:description,description,period,colecciones,revisionPendiente,pasos:pasos.length,minutos:storyMinutes.get(id),portada:storyCovers[id],...storyCardExtras(HISTORIAS.find(s=>s.id===id)),disponible:true})),...plannedStories]};
const sourceTitles={'Archivos e instituciones':'Archives and institutions','Repertorios principales':'Main reference works','Historia cultural y política':'Cultural and political history','Cartografía':'Cartography','Casas y filiaciones':'Houses and parentage','Europa oriental y Báltico':'Eastern Europe and the Baltic','Fuentes principales':'Main sources','Fuentes de apoyo':'Supporting sources','Heráldica':'Heraldry'};
const sourceSections=SOURCE_GROUPS.map(group=>({title:sourceTitles[group.title]||group.title,links:group.sources.map(source=>[englishSourceTitle(source.titulo),source.url])}));
const entityCatalogues=[{path:'/en/dynasties',type:'dynasties',nombre:'Dynasties',description:'Explore the histories, members and branches of the Atlas’s houses.',dynasties:catalogue.dynasties},{path:'/en/territories',type:'territories',nombre:'Territories',description:'Explore historical entities, unions and groupings by region, type and recorded governments.',territories:catalogue.territories},{path:'/en/challenge',type:'challenge',nombre:'How far can you go?',description:'Identify historical portraits using English names and nicknames. Build a streak, learn from each answer and open the complete profiles.',people:people.filter(p=>p.portrait).map(({id,nombre,path,role,summary,sobrenombre,aliases,portrait})=>({id,nombre,path,role,summary,sobrenombre,aliases,portrait}))}];
// 6.1.0: the home description says what the site is (it was a 64-character slogan).
// Counts are rounded down to the hundred, so it does not change with every person added.
const hundreds=n=>(Math.floor(n/100)*100).toLocaleString('en-GB');
const homeDescription=`A free interactive family tree of European royalty and nobility, 1200–1800: more than ${hundreds(people.length)} people, ${hundreds(catalogue.dynasties.length)} houses and ${hundreds(catalogue.territories.length)} territories, with a historical map and sources.`;
const spanishHome=JSON.parse(await fs.readFile('src/generated/home.json','utf8'));
const featuredPeople=featuredPeopleForLocale(spanishHome.personasDestacadas,people);
const infoSections=items=>items.map(item=>Array.isArray(item)?{title:item[0],paragraphs:item.slice(1)}:item);
// 7.19.0: the About page opens with a plain summary that carries the current counts.
const count=n=>n.toLocaleString('en-GB');
const aboutSummary=['In brief',`The Tree of Europe is a free, interactive family tree of European royalty and nobility, joined to a historical map of Europe. It brings together ${count(people.length)} people, ${count(catalogue.dynasties.length)} royal and noble houses, ${count(catalogue.territories.length)} territories and ${count(stories.length)} guided stories, mainly between 1200 and 1800.`,'There are five indexes to start from: people, dynasties, territories, events and stories. The interactive atlas and the map of Europe year by year complete them.','Every person has a profile with dates, parents, spouses, children, titles, reigns and the sources that document them. The Atlas is available in English and Spanish, and needs no sign-up.'];
const pages=[...entityCatalogues,...entities,{path:'/en/',nombre:'The history of Europe, seen as a network',type:'home',description:homeDescription,counts:{people:people.length,dynasties:catalogue.dynasties.length,territories:catalogue.territories.length,stories:stories.length},stories:catalogue.stories,people:featuredPeople.map(personCard)},{path:'/en/about',nombre:'About The Tree of Europe',type:'about',description:'What the Atlas is, what it is for, and its scope and author.',sections:infoSections([aboutSummary,ENGLISH_ABOUT_USES,...ENGLISH_ABOUT])},{path:'/en/licences',nombre:'Licences and third-party material',type:'licences',description:'Rights applying to original project material, maps, images and coats of arms.',sections:infoSections(ENGLISH_LICENCES)},{path:'/en/acknowledgements',nombre:'Acknowledgements',type:'acknowledgements',description:'People, institutions and tools that help improve the Atlas.',sections:infoSections(ENGLISH_ACKNOWLEDGEMENTS)},{path:'/en/stories',nombre:'Stories in English',type:'stories',description:`${stories.length} complete stories translated chapter by chapter.`,stories:catalogue.stories},{path:'/en/people',nombre:'People',type:'people',description:`${people.length} complete profiles in English, including biographies, nicknames, governments, relationships, documentary notes and image credits.`,people:catalogue.people},{path:'/en/methodology',nombre:'Sources and methodology',type:'methodology',description:'How to read the dates, relationships and coverage of the Atlas, with the full project bibliography.',sections:[...sourceSections,{title:'Working criteria',paragraphs:ENGLISH_METHOD.map(([,text])=>text)},PERSON_NAMING_POLICY.en]},...people.map(p=>({...p,type:'person',description:p.summary})),...stories.flatMap(s=>[{...s,type:'story'},...s.pasos.map((p,i)=>({...s,type:'story',path:`${s.path}/chapter/${i+1}`,storyPath:s.path,chapter:i+1,nombre:p.titulo,description:p.texto.slice(0,155)}))])];
// 6.1.0: the English catalogues keep their first items in the page; the complete
// list is a separate file the page loads (as /catalogos/*.json in Spanish).
const CATALOG_TYPES={people:'personas',dynasties:'dinastias',territories:'territorios'};
for(const data of pages){const route=englishRoute(data.path);let out={...data,slug:route.slug,chapter:route.chapter,esPath:translatedEquivalent(data.path,'es'),nombre:data.nombre};
out=repairEnglishPresentation(out);
if(data.type==='person')out.enlacesBio=englishBioLinks(out);
if(CATALOG_TYPES[data.type]&&Array.isArray(out[data.type])){const full=`/catalogos/${data.type}-en.json`;await fs.writeFile(`public${full}`,JSON.stringify({nombre:out.nombre,items:out[data.type]}));out=catalogPreview(out,{tipo:CATALOG_TYPES[data.type],key:data.type,full,locale:'en'});}const file=`public/english-meta/${route.slug}${route.chapter?`/capitulo/${route.chapter}`:''}.json`;await fs.mkdir(file.slice(0,file.lastIndexOf('/')),{recursive:true});await fs.writeFile(file,JSON.stringify(out));}
if(pages.length!==englishPaths().length)throw Error('Las rutas inglesas no coinciden con la generación');
console.log(`Edición inglesa: ${pages.length} páginas, ${stories.length} historias completas y ${people.length} fichas (${people.filter(p=>p.translationComplete).length} completas).`);
