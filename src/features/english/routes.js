import {dayFromPath, dayPath} from '../public/onThisDayDates.js';
import {eventFromPath, eventPath, EVENT_INDEX} from '../../content/eventos/rutas.js';
import {yearFromPath, yearPath, yearIndexLocale, YEAR_INDEX} from '../../content/anios/rutas.js';
import {disputesLocale, DISPUTES_PATH} from '../../content/disputas/rutas.js';
import {questionFromPath, questionPath, questionIndexLocale, QUESTION_INDEX} from '../../content/preguntas/rutas.js';
import {readTable} from '../../utils/pageTables.js';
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
 // 7.5.0: the pages of «Hoy en la Historia» / “Today in History”.
 {const day=dayFromPath(path);if(day&&day.locale!==locale&&dayPath(day,day.locale)===path)return dayPath(day,locale);}
 // 8.1.0: the event pages and their indexes.
 {const event=eventFromPath(path);if(event&&event.locale!==locale)return eventPath(event.route,locale);if(path===EVENT_INDEX.es&&locale==='en')return EVENT_INDEX.en;if(path===EVENT_INDEX.en&&locale==='es')return EVENT_INDEX.es;}
 // 8.5.0: «Europa por años».
 {const year=yearFromPath(path);if(year&&year.locale!==locale)return yearPath(year.year,locale);const index=yearIndexLocale(path);if(index&&index!==locale)return YEAR_INDEX[locale];}
 // V17: the question pages and their indexes.
 {const question=questionFromPath(path);if(question&&question.locale!==locale)return questionPath(question.route,locale);const index=questionIndexLocale(path);if(index&&index!==locale)return QUESTION_INDEX[locale];}
 {const from=disputesLocale(path);if(from&&from!==locale)return DISPUTES_PATH[locale];}
 // 16.1.0: stories, houses, territories and people, from the entries of the page or the complete table.
 const record=path.match(locale==='en'?/^(\/es\/(?:dinastia|territorio|persona|historia)\/[^/]+)$|^(\/es\/historia\/[^/]+)\/capitulo\/([1-9][0-9]*)$/:/^(\/en\/(?:dynasty|territory|person|story)\/[^/]+)$|^(\/en\/story\/[^/]+)\/chapter\/([1-9][0-9]*)$/);
 if(!record)return null;
 const target=readTable('equivalents',record[1]||record[2]);
 return target&&record[3]?`${target}/${locale==='en'?'chapter':'capitulo'}/${record[3]}`:target;
}
