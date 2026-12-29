import {dayFromPath, dayPath} from '../public/onThisDayDates.js';
import {eventFromPath, eventPath, EVENT_INDEX} from '../../content/eventos/rutas.js';
import {yearFromPath, yearPath, yearIndexLocale, YEAR_INDEX} from '../../content/anios/rutas.js';
// Atlas 2nd pass: the route tables are computed at generate time from
// routeTables.source.js; here only the compact es/en pairs are loaded.
import table from '../../generated/englishRoutes.json' with {type:'json'};
export const TRANSLATED_DYNASTIES=table.dynasties.map(([es,en])=>({es,en}));
export const TRANSLATED_TERRITORIES=table.territories.map(([es,en])=>({es,en}));
export const TRANSLATED_STORIES=table.stories.map(([id,es,en,chapters])=>({id,es,en,chapters}));
export const TRANSLATED_PEOPLE=table.people.map(([id,es,en])=>({id,es,en}));
export function englishRoute(pathname) {
 const path=String(pathname).replace(/\/$/,'');
 const simple={'/en':'home','/en/about':'about','/en/methodology':'methodology','/en/licences':'licences','/en/acknowledgements':'acknowledgements','/en/stories':'stories','/en/people':'people','/en/dynasties':'dynasties','/en/territories':'territories','/en/challenge':'challenge'};
 if(simple[path])return {kind:'english',slug:simple[path],chapter:null,path:path==='/en'?'/en/':path};
 const match=path.match(/^\/en\/(story|person|dynasty|territory)\/([a-z0-9]+(?:-[a-z0-9]+)*)(?:\/chapter\/([1-9][0-9]*))?$/);
 if(!match||match[1]!=='story'&&match[3])return null;
 return {kind:'english',slug:`${match[1]}-${match[2]}`,chapter:match[3]?Number(match[3]):null,path};
}
// Forma del esqueleto de carga para una ruta inglesa.
export const englishSkeletonKind=route=>route?.slug?.startsWith('person-')?'person':/^(dynasty|territory)-/.test(route?.slug||'')?'entity-body':route?.slug==='home'?'home':['people','stories','dynasties','territories','challenge'].includes(route?.slug)?'catalog':['methodology','about','licences','acknowledgements'].includes(route?.slug)?'methodology':'story';

export function translatedEquivalent(pathname,locale) {
 const path=String(pathname).replace(/\/$/,'');
 for(const [es,en] of [['/es','/en/'],['/es/proyecto','/en/about'],['/es/fuentes','/en/methodology'],['/es/licencias','/en/licences'],['/es/agradecimientos','/en/acknowledgements'],['/es/historias','/en/stories'],['/es/personas','/en/people'],['/es/privacidad','/en/privacy'],['/es/dinastias','/en/dynasties'],['/es/territorios','/en/territories'],['/es/desafio','/en/challenge'],['/es/estadisticas','/en/statistics'],['/es/dh-awards','/en/dh-awards']]) {
  if(locale==='en'&&path===es)return en;
  if(locale==='es'&&path===en.replace(/\/$/,''))return es==='\/es'?'/es/':es;
 }
 for(const s of TRANSLATED_STORIES){
  const from=locale==='en'?`/es/historia/${s.es}`:`/en/story/${s.en}`,to=locale==='en'?`/en/story/${s.en}`:`/es/historia/${s.es}`;
  if(path===from)return to;
  const prefix=from+(locale==='en'?'/capitulo/':'/chapter/');
  if(path.startsWith(prefix)&&/^[1-9][0-9]*$/.test(path.slice(prefix.length)))return to+(locale==='en'?'/chapter/':'/capitulo/')+path.slice(prefix.length);
 }
 for(const [items,esKind,enKind] of [[TRANSLATED_DYNASTIES,'dinastia','dynasty'],[TRANSLATED_TERRITORIES,'territorio','territory']])for(const p of items){if(locale==='en'&&path===`/es/${esKind}/${p.es}`)return `/en/${enKind}/${p.en}`;if(locale==='es'&&path===`/en/${enKind}/${p.en}`)return `/es/${esKind}/${p.es}`;}
 // 7.5.0: the pages of «Hoy en la Historia» / “Today in History”.
 {const day=dayFromPath(path);if(day&&day.locale!==locale&&dayPath(day,day.locale)===path)return dayPath(day,locale);}
 // 8.1.0: the event pages and their indexes.
 {const event=eventFromPath(path);if(event&&event.locale!==locale)return eventPath(event.route,locale);if(path===EVENT_INDEX.es&&locale==='en')return EVENT_INDEX.en;if(path===EVENT_INDEX.en&&locale==='es')return EVENT_INDEX.es;}
 // 8.5.0: «Europa por años».
 {const year=yearFromPath(path);if(year&&year.locale!==locale)return yearPath(year.year,locale);const index=yearIndexLocale(path);if(index&&index!==locale)return YEAR_INDEX[locale];}
 for(const p of TRANSLATED_PEOPLE){if(locale==='en'&&path===`/es/persona/${p.es}`)return `/en/person/${p.en}`;if(locale==='es'&&path===`/en/person/${p.en}`)return `/es/persona/${p.es}`;}
 return null;
}
export function englishPaths() {
 return ['/en/dynasties','/en/territories','/en/challenge',...TRANSLATED_DYNASTIES.map(p=>`/en/dynasty/${p.en}`),...TRANSLATED_TERRITORIES.map(p=>`/en/territory/${p.en}`),'/en/','/en/about','/en/stories','/en/people','/en/methodology','/en/licences','/en/acknowledgements',...TRANSLATED_PEOPLE.map(p=>`/en/person/${p.en}`),...TRANSLATED_STORIES.filter(s=>s.chapters>0).flatMap(s=>[`/en/story/${s.en}`,...Array.from({length:s.chapters},(_,i)=>`/en/story/${s.en}/chapter/${i+1}`)])];
}
