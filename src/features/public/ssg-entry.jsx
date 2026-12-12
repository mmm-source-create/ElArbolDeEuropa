import EnglishPage from '../english/EnglishPage.jsx';
import EnglishChallenge from '../english/EnglishChallenge.jsx';
import React from 'react';
import {renderToString} from 'react-dom/server';
import StaticPublicPage from './StaticPublicPage.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import PrivacyPage, {privacyMeta} from './PrivacyPage.jsx';
import {validatePage} from './staticData.js';
import {entityMeta,publicMeta} from './publicMeta.js';
import {pageJsonLd} from './structuredData.js';
import {CHALLENGE_PUBLIC} from '../desafio/visibility.js';
import {isThinTerritory} from './thinPages.js';
export function renderPage(page,siteUrl) {
 if(!validatePage(page))throw new Error(`Datos iniciales inválidos: ${page?.path}`);
 const meta=publicMeta(entityMeta(page.kind,page.data,page.slug),siteUrl);
 meta.jsonLd=pageJsonLd(page,meta,siteUrl);
 // 7.15.2: el Desafío oculto no se indexa ni declara canónica ni alternativas.
 if(!CHALLENGE_PUBLIC&&page.kind==='english'&&page.data.type==='challenge'){meta.meta.push(['name','robots','noindex,follow']);meta.canonical=null;meta.alternates=[];}
 // 8.3.5: empty territory pages stay reachable but out of the index.
 if((page.kind==='territorio'||page.kind==='english'&&page.data.type==='territory')&&isThinTerritory(page.data))meta.meta.push(['name','robots','noindex,follow']);
 return {html:renderToString(<React.StrictMode>{page.kind==='english'&&page.data.type==='challenge'?<EnglishPage page={page} challengeContent={<EnglishChallenge/>}/>:<StaticPublicPage page={page}/>}</React.StrictMode>),meta};
}
export function renderNotFound(locale='es',siteUrl) {
 const english=locale==='en',meta=publicMeta({title:english?'Error 404 — This branch does not exist':'Error 404 — Esta rama no existe',description:english?'Page not found in The Tree of Europe.':'Página no encontrada en El Árbol de Europa.',path:english?'/en/404':'/es/404'},siteUrl);
 meta.meta.push(['name','robots','noindex,follow']);
 // 6.2.4: a noindex page declares no canonical URL or language alternates.
 meta.canonical=null;meta.alternates=[];
 return {html:renderToString(<React.StrictMode><NotFoundPage locale={locale}/></React.StrictMode>),meta};
}

// 8.3.4: the privacy page was served as the empty application shell, with the
// generic title and no <h1> (Bing: «H1 tag missing»). It is now static HTML;
// the application still renders it in the browser, as it does the 404 page.
export function renderPrivacy(locale='es',siteUrl) {
 const meta=publicMeta(privacyMeta(locale),siteUrl);
 return {html:renderToString(<React.StrictMode><PrivacyPage locale={locale}/></React.StrictMode>),meta};
}
