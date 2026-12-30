// Una sola definición de los metadatos para el HTML de compilación y el navegador.
import {translatedEquivalent} from '../english/routes.js';
import {SITE_NAME, SITE_NAME_EN, DEFAULT_SITE_URL} from '../../app/siteConfig.js';
import {OG_DEFAULT_IMAGE, OG_DEFAULT_IMAGE_EN, OG_IMAGE_SIZE} from './ogImages.js';
import {dayTitle,dayDescription,dayPath} from './onThisDayDates.js';
import {INFO_META} from './infoPages.js';
import {eventFromCatalogSlug,eventPath,EVENT_INDEX,EVENT_INDEX_SLUG} from '../../content/eventos/rutas.js';
import {STATISTICS_META,statisticsLocale} from './statisticsRoutes.js';
import {DH_META,dhLocale} from './dhAwards.js';
import {withSeoOverride} from './seoOverrides.js';
import {yearFromCatalogSlug,yearPath,YEAR_INDEX,YEAR_INDEX_SLUG} from '../../content/anios/rutas.js';
import {DISPUTES_PATH, DISPUTES_SLUG} from '../../content/disputas/rutas.js';
import {questionFromCatalogSlug, questionPath, questionCard, QUESTION_INDEX, QUESTION_INDEX_SLUG} from '../../content/preguntas/rutas.js';
import {personTitle,personDescription,dynastyTitle,territoryTitle,entityDescription,clip,limitTitle} from './seoText.js';
export {DEFAULT_SITE_URL} from '../../app/siteConfig.js';
// 6.0.10: Cloudflare serves both homes without the trailing slash (/es/ answers
// with a redirect), so the canonical URLs and alternates use /es and /en.
export const canonicalPath=path=>path==='/es/'?'/es':path==='/en/'?'/en':path;
// 6.2.0: every page shares the site card in its language.
// V17: only the question pages have a card of their own (`card`).
export function publicMeta({title,description,path='/es/',imageAlt,card},siteUrl=DEFAULT_SITE_URL) {
 // 8.3.4: no title over 70 characters (Bing), whatever page builds it.
 title=limitTitle(title);
 const canonical=new URL(canonicalPath(path),siteUrl).href;
 const lang=path.startsWith('/en/')||path==='/en'?'en':'es';
 const imageUrl=new URL(card||(lang==='en'?OG_DEFAULT_IMAGE_EN:OG_DEFAULT_IMAGE),siteUrl).href;
 imageAlt=card?imageAlt:lang==='en'?SITE_NAME_EN:SITE_NAME;
 const equivalent=translatedEquivalent(path,lang==='en'?'es':'en');
 const alternates=[{hreflang:lang,href:canonical},...(equivalent?[{hreflang:lang==='en'?'es':'en',href:new URL(canonicalPath(equivalent),siteUrl).href}]:[]),{hreflang:'x-default',href:lang==='en'&&equivalent?new URL(canonicalPath(equivalent),siteUrl).href:canonical}];
 return {title,description,path,canonical,lang,meta:[
  ['name','description',description],['property','og:site_name',lang==='en'?SITE_NAME_EN:SITE_NAME],
  ['property','og:title',title],['property','og:description',description],
  ['property','og:type','website'],['property','og:locale',lang==='en'?'en_GB':'es_ES'],['property','og:url',canonical],
  ['property','og:image',imageUrl],['property','og:image:width',String(OG_IMAGE_SIZE.width)],['property','og:image:height',String(OG_IMAGE_SIZE.height)],['property','og:image:alt',imageAlt],
  ['name','twitter:card','summary_large_image'],['name','twitter:title',title],['name','twitter:description',description],['name','twitter:image',imageUrl],
 ],alternates};
}
// 8.4.2: hand-written titles for the pages tracked in Search Console win over the generated ones.
export function entityMeta(kind,data,slug) { return withSeoOverride(baseEntityMeta(kind,data,slug)); }
function baseEntityMeta(kind,data,slug) {
 if(kind==='english'&&data?.type==='home')return {title:ENGLISH_HOME_TITLE,description:data.description,path:'/en/',imageAlt:SITE_NAME_EN};
 if(kind==='english')return {imageAlt:SITE_NAME_EN,title:data?.type==='person'?personTitle(data,'en'):data?.type==='dynasty'?dynastyTitle(data,'en'):data?.type==='territory'?territoryTitle(data,'en'):`${data?.nombre||'English edition'} — The Tree of Europe`,description:data?.type==='person'?personDescription(data,'en'):['dynasty','territory'].includes(data?.type)?entityDescription(data,data.type==='dynasty'?'dinastia':'territorio','en'):data?.description||'Explore European families and stories.',path:data?.path||'/en/',...(data?.ogImage?{image:data.ogImage,imageAlt:`${data.type==='dynasty'?'Arms of':'Portrait of'} ${data.nombre}`}:{})};
 if(kind==='historia')return {title:`${data?.nombre || 'Historia'} — ${SITE_NAME}`,description:(data?.chapter?data.pasos[data.chapter-1].texto:data?.descripcion||'Historias de Europa, capítulo a capítulo.').slice(0,155),path:`/es/historia/${encodeURIComponent(data?.slug||slug)}${data?.chapter?`/capitulo/${data.chapter}`:''}`};
 if(kind==='persona')return {
  title:data?personTitle(data):`Persona — ${SITE_NAME}`,
  description:data?personDescription(data):'Ficha histórica en El Árbol de Europa.',
  path:`/es/persona/${encodeURIComponent(slug||'persona')}`,
 };
 if(kind==='dinastia')return {
  title:data?dynastyTitle(data):`Dinastía — ${SITE_NAME}`,
  description:data?entityDescription(data,'dinastia'):'Personas, ramas y territorios de una casa en el Atlas.',
  path:`/es/dinastia/${encodeURIComponent(data?.slug||slug)}`,
 };
 if(kind==='territorio')return {
  title:data?territoryTitle(data):'Territorio',
  description:data?entityDescription(data,'territorio'):'Gobiernos, dinastías y conexiones históricas registradas.',
  path:`/es/territorio/${encodeURIComponent(slug)}`,
 };
 if(kind==='catalogo')return catalogMeta(slug,data);
 throw new Error(`Tipo de ficha desconocido: ${kind}`);
}

// 6.1.0: the English home says what the site is, like the Spanish one.
export const ENGLISH_HOME_TITLE='The Tree of Europe | European royal family tree and historical atlas';
// Same strings as the client components (HomePage, CatalogPage, PeopleIndexPage).
export const HOME_META={title:'El Árbol de Europa | Árbol genealógico de la realeza y atlas histórico',description:'Árbol genealógico interactivo de las casas reales y nobles de Europa (1200–1800): parentescos, reinados, mapa histórico año a año, biografías y fuentes.',path:'/es'};
export const CATALOG_META={
 personas:{title:`Personas — ${SITE_NAME}`,description:'Busca por nombre, título, dinastía o territorio.',path:'/es/personas'},
 dinastias:{title:`Dinastías — ${SITE_NAME}`,description:'Explora el origen de las casas, sus ramas, herencias y conexiones con las personas del Atlas.',path:'/es/dinastias'},
 territorios:{title:`Territorios — ${SITE_NAME}`,description:'Explora entidades históricas, uniones y agrupaciones por región, tipo y gobiernos registrados.',path:'/es/territorios'},
 historias:{title:`Historias — ${SITE_NAME}`,description:'Historias construidas con las personas, mapas, biografías y cronología de la propia aplicación.',path:'/es/historias'},
};
export function catalogMeta(slug,data) {
 if(slug==='inicio')return HOME_META;
 if(INFO_META[slug])return {title:`${INFO_META[slug].title} — ${SITE_NAME}`,description:INFO_META[slug].description,path:`/es/${slug}`};
 if(statisticsLocale(slug))return STATISTICS_META[statisticsLocale(slug)];
 if(dhLocale(slug))return DH_META[dhLocale(slug)];
 // 7.5.0: the page of one day of «Hoy en la Historia».
 if(/^(dia|day)-\d\d-\d\d$/.test(slug)){const en=slug.startsWith('day-'),date={month:Number(slug.slice(-5,-3)),day:Number(slug.slice(-2))},n=data?.items?.length||0;return {title:`${dayTitle(date,en?'en':'es')} — ${en?SITE_NAME_EN:SITE_NAME}`,description:dayDescription(date,n,en?'en':'es'),path:dayPath(date,en?'en':'es')};}
 // 8.1.0: the page of an event and the two indexes.
 {const event=eventFromCatalogSlug(slug);if(event){const en=event.locale==='en';return {title:`${data?.nombre||event.route[event.locale]}${data?.anio?` (${data.anio})`:''} — ${en?SITE_NAME_EN:SITE_NAME}`,description:clip(data?.resumen||'',155),path:eventPath(event.route,event.locale)};}}
 if(slug===EVENT_INDEX_SLUG.es)return {title:`Acontecimientos de la historia de Europa — ${SITE_NAME}`,description:`Batallas, tratados, conquistas y revueltas de la Europa medieval y moderna, cada uno con su fecha, sus protagonistas y sus fuentes.`,path:EVENT_INDEX.es};
 if(slug===EVENT_INDEX_SLUG.en)return {title:`Events in European history — ${SITE_NAME_EN}`,description:'Battles, treaties, conquests and revolts of medieval and early modern Europe, each with its date, its protagonists and its sources.',path:EVENT_INDEX.en};
 // 8.5.0: «Europa por años».
 {const year=yearFromCatalogSlug(slug);if(year){const en=year.locale==='en';return {title:en?`Europe in ${year.year}: map, rulers and events — ${SITE_NAME_EN}`:`Europa en ${year.year}: mapa, gobernantes y hechos — ${SITE_NAME}`,description:clip(data?.resumen||'',155),path:yearPath(year.year,year.locale)};}}
 if(slug===YEAR_INDEX_SLUG.es)return {title:`Europa por años: mapas de 1250 a 1789 — ${SITE_NAME}`,description:'El mapa político de Europa en ocho años clave, de 1250 a 1789, con quién gobernaba, qué estaba ocurriendo y las fuentes de cada dato.',path:YEAR_INDEX.es};
 if(slug===YEAR_INDEX_SLUG.en)return {title:`Europe year by year: maps from 1250 to 1789 — ${SITE_NAME_EN}`,description:'The political map of Europe in eight key years, from 1250 to 1789, with who ruled, what was happening and the sources for each fact.',path:YEAR_INDEX.en};
 // V17: the question pages.
 {const question=questionFromCatalogSlug(slug);if(question){const en=question.locale==='en',name=data?.nombre||question.route[question.locale],full=`${name} — ${en?SITE_NAME_EN:SITE_NAME}`;return {title:full.length<=70?full:name,description:clip(data?.resumen||'',155),path:questionPath(question.route,question.locale),card:questionCard(question.route,question.locale),imageAlt:name};}}
 if(slug===QUESTION_INDEX_SLUG.es)return {title:`Preguntas de historia de Europa — ${SITE_NAME}`,description:'Qué parentesco tenían dos reyes, cómo se heredó un trono o qué territorios cambiaron de manos: respuestas breves con su árbol y sus fuentes.',path:QUESTION_INDEX.es};
 if(slug===QUESTION_INDEX_SLUG.en)return {title:`Questions of European history — ${SITE_NAME_EN}`,description:'How two monarchs were related, how a throne was inherited or which lands changed hands: short answers with their family tree and their sources.',path:QUESTION_INDEX.en};
 if(slug===DISPUTES_SLUG.es)return {title:`Genealogías discutidas de reyes y nobles — ${SITE_NAME}`,description:'Ocho filiaciones que los historiadores discuten, de Eduardo IV a Pablo I de Rusia: las hipótesis, sus pruebas y lo que recoge el Atlas.',path:DISPUTES_PATH.es};
 if(slug===DISPUTES_SLUG.en)return {title:`Disputed royal genealogies — ${SITE_NAME_EN}`,description:'Eight parentages that historians dispute, from Edward IV to Paul I of Russia: the hypotheses, their evidence and what the Atlas records.',path:DISPUTES_PATH.en};
 if(slug==='indice')return {title:`Índice de personas de la A a la Z — ${SITE_NAME}`,description:`Las ${data.items.length} personas del Atlas por orden alfabético, con sus fechas y su casa.`,path:'/es/personas/indice'};
 if(slug==='index-en')return {title:'People from A to Z — The Tree of Europe',description:`All ${data.items.length} people in the Atlas in alphabetical order, with their dates and house.`,path:'/en/people/a-z'};
 // 6.2.4: the people catalogue describes what it lists, with the current count.
 if(slug==='personas'&&data){const total=data.partial?.total||data.items?.length;if(total)return {...CATALOG_META.personas,title:`Personas de la Europa medieval y moderna — ${SITE_NAME}`,description:`Las ${total.toLocaleString('es-ES')} personas del Atlas: reyes, reinas, nobles, papas y figuras de la cultura. Busca por nombre, título, dinastía o territorio.`};}
 if(CATALOG_META[slug])return CATALOG_META[slug];
 throw new Error(`Catálogo desconocido: ${slug}`);
}
export {clip};
