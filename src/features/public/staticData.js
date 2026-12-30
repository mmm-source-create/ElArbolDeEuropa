import {englishRoute} from '../english/routes.js';
import {packPage, parsePage} from './pageTransport.js';
import {dayFromPath, daySlug, dayPath} from './onThisDayDates.js';
import {INFO_SLUGS} from './infoPages.js';
import {STATISTICS_PATH, STATISTICS_SLUG, statisticsLocale} from './statisticsRoutes.js';
import {DH_PATH, DH_SLUG, dhLocale} from './dhAwards.js';
import {disputesLocale, disputesSlugLocale, DISPUTES_PATH, DISPUTES_SLUG} from '../../content/disputas/rutas.js';
import {questionFromPath, questionFromCatalogSlug, questionCatalogSlug, questionPath, questionIndexLocale, QUESTION_INDEX, QUESTION_INDEX_SLUG} from '../../content/preguntas/rutas.js';
import {yearFromPath, yearFromCatalogSlug, yearCatalogSlug, yearPath, yearIndexLocale, YEAR_INDEX, YEAR_INDEX_SLUG} from '../../content/anios/rutas.js';
import {eventFromPath, eventCatalogSlug, eventPath, eventFromCatalogSlug, EVENT_INDEX, EVENT_INDEX_SLUG} from '../../content/eventos/rutas.js';
export {parsePage} from './pageTransport.js';
// Sin dependencias del DOM: también se utiliza para validar el HTML generado.
export const STATIC_SCHEMA = 2;
export const STATIC_DATA_ID = 'eade-initial-page';
export const STATIC_FOLDERS = {persona:'personas-meta',dinastia:'dinastias-meta',territorio:'territorios-meta',historia:'historias-meta',english:'english-meta',catalogo:'catalogos'};
// 6.0.10: the Spanish home, its catalogues and the A–Z people index (both
// languages) are also served as static HTML, so that every record is reachable
// through plain links. Slug = data file in /catalogos.
export const CATALOG_ROUTES = Object.freeze({'/es':'inicio','/es/personas':'personas','/es/dinastias':'dinastias','/es/territorios':'territorios','/es/historias':'historias','/es/personas/indice':'indice','/en/people/a-z':'index-en',
 [STATISTICS_PATH.es]:STATISTICS_SLUG.es,[STATISTICS_PATH.en]:STATISTICS_SLUG.en,
 [DH_PATH.es]:DH_SLUG.es,[DH_PATH.en]:DH_SLUG.en,
 // 7.19.0: the Spanish information pages, so crawlers that run no JavaScript can read them.
 ...Object.fromEntries(INFO_SLUGS.map(slug=>[`/es/${slug}`,slug]))});
export function staticRoute(pathname) {
 const clean=String(pathname).replace(/(.)\/$/,'$1');
 if(Object.hasOwn(CATALOG_ROUTES,clean))return {kind:'catalogo',slug:CATALOG_ROUTES[clean],chapter:null,path:clean};
 // 7.5.0: the page of each day of «Hoy en la Historia», in both languages.
 const day=dayFromPath(pathname);if(day)return {kind:'catalogo',slug:daySlug(day,day.locale),chapter:null,path:dayPath(day,day.locale)};
 // 8.1.0: the event pages and their two indexes.
 const event=eventFromPath(pathname);if(event)return {kind:'catalogo',slug:eventCatalogSlug(event.route,event.locale),chapter:null,path:eventPath(event.route,event.locale)};
 for(const locale of ['es','en'])if(clean===EVENT_INDEX[locale])return {kind:'catalogo',slug:EVENT_INDEX_SLUG[locale],chapter:null,path:clean};
 // 8.5.0: «Europa por años», the year pages and their two indexes.
 {const year=yearFromPath(pathname);if(year)return {kind:'catalogo',slug:yearCatalogSlug(year.year,year.locale),chapter:null,path:yearPath(year.year,year.locale)};}
 {const locale=yearIndexLocale(clean);if(locale)return {kind:'catalogo',slug:YEAR_INDEX_SLUG[locale],chapter:null,path:YEAR_INDEX[locale]};}
 // V17: the question pages and their two indexes.
 {const question=questionFromPath(pathname);if(question)return {kind:'catalogo',slug:questionCatalogSlug(question.route,question.locale),chapter:null,path:questionPath(question.route,question.locale)};}
 {const locale=questionIndexLocale(clean);if(locale)return {kind:'catalogo',slug:QUESTION_INDEX_SLUG[locale],chapter:null,path:QUESTION_INDEX[locale]};}
 {const locale=disputesLocale(clean);if(locale)return {kind:'catalogo',slug:DISPUTES_SLUG[locale],chapter:null,path:DISPUTES_PATH[locale]};}
 const english=englishRoute(pathname);if(english)return english;
 const story=String(pathname).match(/^\/es\/historia\/([a-z0-9]+(?:-[a-z0-9]+)*)(?:\/capitulo\/([1-9][0-9]*))?\/?$/);
 if(story)return {kind:'historia',slug:story[1],chapter:story[2]?Number(story[2]):null,path:`/es/historia/${story[1]}${story[2]?`/capitulo/${story[2]}`:''}`};
 const match=String(pathname).match(/^\/es\/(persona|dinastia|territorio)\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/);
 return match?{kind:match[1],slug:match[2],path:`/es/${match[1]}/${match[2]}`}:null;
}
export function validatePage(page) {
 const route=staticRoute(page?.path);
 if(page?.schema!==STATIC_SCHEMA||!route||route.kind!==page.kind||route.slug!==page.slug||typeof page.data?.nombre!=='string'||!page.data.nombre.trim())return false;
 if(typeof page.data.slug!=='string'||!page.data.slug.match(/^[a-z0-9]+(?:-[a-z0-9]+)*$/))return false;
 if(page.kind!=='dinastia'&&page.data.slug!==page.slug)return false;
 if(page.kind==='english')return page.data.path===route.path&&page.chapter===route.chapter&&page.data.chapter===route.chapter&&['home','about','stories','people','methodology','licences','acknowledgements','person','story','dynasty','territory','dynasties','territories','challenge'].includes(page.data.type)&&(page.data.type!=='story'||Array.isArray(page.data.pasos)&&page.data.pasos.length>0&&(!page.chapter||page.chapter<=page.data.pasos.length)&&Array.isArray(page.data.protagonists));
 if(page.kind==='historia')return page.chapter===route.chapter&&page.data.chapter===route.chapter&&Array.isArray(page.data.pasos)&&page.data.pasos.length>0&&(!page.chapter||page.chapter<=page.data.pasos.length)&&['protagonists','fuentes'].every(k=>Array.isArray(page.data[k]));
 if(page.kind==='catalogo'&&INFO_SLUGS.includes(page.slug))return page.data.slug===page.slug;
 if(page.kind==='catalogo'&&statisticsLocale(page.slug))return ['centuries','houses','lands','longest','children'].every(k=>Array.isArray(page.data[k])&&page.data[k].length>0)&&Array.isArray(page.data.coverage?.fields);
 if(page.kind==='catalogo'&&dhLocale(page.slug))return Array.isArray(page.data.line)&&page.data.line.length>0&&page.data.places>page.data.ancestors;
 if(page.kind==='catalogo'&&eventFromCatalogSlug(page.slug))return Array.isArray(page.data.secciones)&&page.data.secciones.length>0&&Array.isArray(page.data.fuentes)&&page.data.fuentes.length>0&&typeof page.data.fecha?.valor==='string';
 if(page.kind==='catalogo'&&yearFromCatalogSlug(page.slug))return Array.isArray(page.data.secciones)&&page.data.secciones.length>0&&Array.isArray(page.data.fuentes)&&page.data.fuentes.length>0&&Array.isArray(page.data.gobernantes)&&page.data.anio===yearFromCatalogSlug(page.slug).year;
 if(page.kind==='catalogo'&&questionFromCatalogSlug(page.slug))return ['secciones','fuentes','figuras','personas'].every(k=>Array.isArray(page.data[k])&&page.data[k].length>0)&&Array.isArray(page.data.grafico?.nodes||page.data.grafico?.filas);
 if(page.kind==='catalogo'&&disputesSlugLocale(page.slug))return Array.isArray(page.data.casos)&&page.data.casos.length>0;
 if(page.kind==='catalogo')return page.slug==='inicio'?typeof page.data.stats==='object'&&page.data.stats!==null:Array.isArray(page.data.items)&&page.data.items.length>0;
 if(page.kind==='persona')return typeof page.data.id==='string'&&Array.isArray(page.data.gobiernos)&&Array.isArray(page.data.fuentes)&&!['reinados','reinado','conyuge','conyuge2'].some(field=>Object.hasOwn(page.data,field));
 if(page.kind==='dinastia')return ['miembros','ramas','gobiernos','fuentes','territorios','protagonistas'].every(k=>Array.isArray(page.data[k]));
 return ['gobiernos','personas','fuentes','dinastias','historias','eventos','relacionados','componentes'].every(k=>Array.isArray(page.data[k]));
}
export function initialPageForLocation(page,pathname,search='') {
 const params=new URLSearchParams(search);
 if(params.get('atlas')==='1')return null;
 // The SPA also opens panels and legacy ?persona= links from the home page.
 if(page?.kind==='catalogo'&&page.slug==='inicio'&&(params.has('panel')||params.has('persona')))return null;
 const route=staticRoute(pathname);
 return validatePage(page)&&route?.path===page.path?page:null;
}
export function readInitialPage(document,location) {
 const element=document.getElementById(STATIC_DATA_ID);
 if(!element)return null;
 try{return initialPageForLocation(parsePage(element.textContent),location.pathname,location.search);}catch{return null;}
}
export const serializePage = (page,compact=true) => JSON.stringify(compact?packPage(page):page).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
