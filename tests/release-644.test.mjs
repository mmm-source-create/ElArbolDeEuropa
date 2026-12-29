import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {JSDOM} from 'jsdom';
import GovernmentsTable from '../src/features/atlas/EuropeGovernments.jsx';
import {PERSONAS} from '../src/data/personas.js';
import {applyEnglishPersonPresentation} from '../src/features/english/v6/atlasPresentation.js';
import {atlasLanguageUrl, atlasEntryContext, atlasEntrySession, rememberAtlasEntry, storeLanguageHandoff, consumeLanguageHandoff, canonicalAtlasEntity} from '../src/features/atlas/atlasNavigation.js';
import {sanitizeSession, shouldResumeAtlas, writeAtlasSession} from '../src/features/atlas/atlasSession.js';
import {resolverRuta} from '../src/app/routing.js';
import {COLLECTIVE_AUTHORITIES} from '../src/cartography/politicalMapIndex.js';
import {englishLabel, englishNote} from '../src/features/english/v6/atlasPresentation.js';
import {englishStoryTitle, englishProtagonistReason} from '../src/features/english/europePresentation.js';
import {HISTORIAS} from '../src/data/historias.js';
import {loadEnglishPresentation, loadEnglishNotes} from '../src/features/english/v6/englishRuntime.js';
// 9.3: the Atlas views read the English vocabulary once it has been loaded.
await Promise.all([loadEnglishPresentation(), loadEnglishNotes()]);
import {TRANSLATED_STORIES} from '../src/features/english/translatedRoutes.js';
import {englishRoute} from '../src/features/english/routes.js';

const state = sanitizeSession({version:1, atlasScene:'europa', anioGlobal:1648, query:'Carlos', territorios:['Francia'], dinastias:['Habsburgo'], titulos:['rey'], siglos:[17], relaciones:['con-hijos'], atlasIds:['CARLOS5','FEL2ESP'], selectedId:'FEL2ESP', territorialFilterMode:'government', soloDocumentados:true, zoom:1.2, treeCenter:{x:800,y:400}, vistasActivas:{arbol:false,mapa:true}, panelesVisibles:{filtros:false,biografia:true,cronologia:false}});
function storage() {const data=new Map();return {getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};}
const browser = (url, entry = {}) => ({location:new URL(url), history:{state:entry, replaceState(next){this.state=next;}}});

test('644: switching languages retains a self-contained year, selection and filters in both directions',()=>{
  for (const locale of ['es','en']) {
    const url=atlasLanguageUrl('https://www.treeofeurope.eu/es/persona/felipe-ii?atlas=1&panel=europa#detail',locale,state);
    assert.equal(url.pathname,`/${locale}/`); assert.equal(url.hash,'#detail');
    for (const [key,value] of Object.entries({escena:'europa',anio:'1648',q:'Carlos',persona:'FEL2ESP',territorio:'Francia',dinastia:'Habsburgo',funcion:'rey',siglo:'17',relacion:'con-hijos',criterio:'gobierno',evidencia:'1',vista:'mapa'})) assert.equal(url.searchParams.get(key),value,key);
    assert.deepEqual(url.searchParams.getAll('seleccion'),state.atlasIds);
    assert.equal(url.searchParams.has('panel'),false); assert.equal(url.searchParams.has('continuar'),false);
    assert.equal(resolverRuta(url.pathname,url.search).view,'explorer');
  }
});
test('644: a language handoff is one-use, short-lived and scoped to the destination',()=>{
  const url=atlasLanguageUrl('https://www.treeofeurope.eu/es/?atlas=1','en',state);
  const memory=storage(); storeLanguageHandoff(memory,url,state,1000);
  const target=browser(url.href); assert.deepEqual(atlasEntrySession(target,memory,1100),state);
  assert.deepEqual(atlasEntrySession(target,memory,1100),state,'repeated React initialisation is stable');
  consumeLanguageHandoff(memory);
  assert.equal(atlasEntrySession(target,memory,1101),null);
  storeLanguageHandoff(memory,url,state,1000); assert.equal(atlasEntrySession(target,memory,121000),null);
  storeLanguageHandoff(memory,url,state,1000); assert.equal(atlasEntrySession(browser('https://www.treeofeurope.eu/en/?atlas=1&anio=1500'),memory,1100),null);
});
test('644: production canonical redirects preserve the language handoff in both editions',()=>{
  const session={...state,europeView:{eventCategory:'guerras',governmentQuery:'Ragusa',governmentRegion:'Balcanes y Bizancio',peopleLimit:16}};
  for(const locale of ['es','en']) {
    const url=atlasLanguageUrl('https://www.treeofeurope.eu/es/?atlas=1',locale,session);
    const redirected=new URL(url); redirected.pathname=redirected.pathname.replace(/\/$/,'');
    const memory=storage(); storeLanguageHandoff(memory,url,session,1000);
    const restored=atlasEntryContext(browser(redirected.href),memory,1100);
    assert.deepEqual(restored.session,session,locale);
    assert.equal(restored.restorePanels,true);
    redirected.searchParams.set('anio','1500');
    assert.equal(atlasEntrySession(browser(redirected.href),memory,1100),null,'different destinations remain isolated');
  }
});
test('644: Europe local filters and return links to story chapters survive a language change',()=>{
  const session={...state,europeView:{eventCategory:'guerras',governmentQuery:'Francia',governmentRegion:'Francia y Países Bajos',peopleLimit:16},storyReturn:'/es/historia/una-corona-demasiado-grande/capitulo/2'};
  const url=atlasLanguageUrl('https://www.treeofeurope.eu/es/?atlas=1','en',session),memory=storage();
  storeLanguageHandoff(memory,url,session,1000);
  const restored=atlasEntrySession(browser(url.href),memory,1100);
  assert.deepEqual(restored.europeView,session.europeView);
  assert.equal(restored.storyReturn,'/en/story/a-crown-too-great/chapter/2');
  assert.equal(url.searchParams.get('regreso'),restored.storyReturn);
  assert.deepEqual(restored.siglos,[17]);
});
test('644: history entries restore their own context and retain unrelated browser state',()=>{
  const first=browser('https://www.treeofeurope.eu/es/?atlas=1',{retained:'value'});
  rememberAtlasEntry(first,state); assert.equal(first.history.state.retained,'value');
  const second=browser('https://www.treeofeurope.eu/es/?atlas=1&anio=1500');
  rememberAtlasEntry(second,{...state,anioGlobal:1500,selectedId:'CARLOS5',query:''});
  assert.equal(atlasEntrySession(first,storage()).anioGlobal,1648);
  assert.equal(atlasEntrySession(first,storage()).query,'Carlos');
  assert.equal(atlasEntrySession(second,storage()).selectedId,'CARLOS5');
  assert.deepEqual(atlasEntrySession(first,storage()).treeCenter,{x:800,y:400});
});
test('644: only handoff and history entries restore a panel snapshot',()=>{
  const memory=storage();
  const url=atlasLanguageUrl('https://www.treeofeurope.eu/es/?atlas=1','en',state);
  storeLanguageHandoff(memory,url,state,1000);
  assert.deepEqual(atlasEntryContext(browser(url.href),memory,1100),{session:state,restorePanels:true});
  consumeLanguageHandoff(memory);
  const resumed=browser('https://www.treeofeurope.eu/en/?atlas=1&continuar=1');
  writeAtlasSession(memory,state);
  assert.deepEqual(atlasEntryContext(resumed,memory),{session:state,restorePanels:false});
  rememberAtlasEntry(resumed,state);
  assert.deepEqual(atlasEntryContext(resumed,memory),{session:state,restorePanels:true});
});
test('644: optional storage and history cannot block language navigation',()=>{
  const blocked={getItem(){throw Error('blocked');},setItem(){throw Error('blocked');},removeItem(){throw Error('blocked');}};
  const b=browser('https://www.treeofeurope.eu/en/?atlas=1'); b.history.replaceState=()=>{throw Error('restricted');};
  assert.deepEqual(rememberAtlasEntry(b,state),state);
  assert.equal(atlasEntrySession(b,blocked),null);
  assert.doesNotThrow(()=>storeLanguageHandoff(blocked,atlasLanguageUrl(b.location.href,'es',state),state));
});
test('644: explicit links override saved sessions and English entity Atlas links survive reloads',()=>{
  for (const locale of ['es','en']) {
    assert(shouldResumeAtlas(`/${locale}/?atlas=1&continuar=1`));
    for(const query of ['anio=1500','persona=CARLOS5','panel=europa','escena=europa','territorio=Francia']) assert.equal(shouldResumeAtlas(`/${locale}/?atlas=1&continuar=1&${query}`),false);
  }
  for(const path of ['/en/person/charles-v','/en/territory/france','/en/dynasty/habsburg']) {
    assert.equal(resolverRuta(path,'?atlas=1&anio=1530').view,'explorer',path);
    assert.equal(resolverRuta(path,'').view,'english',path);
  }
  assert.equal(canonicalAtlasEntity('/en/territory/france').slug,'francia');
  assert.equal(canonicalAtlasEntity('/en/dynasty/habsburg').slug,'habsburgo');
});
test('644: every institutional authority has English names, offices and notes',()=>{
  for(const c of COLLECTIVE_AUTHORITIES) for(const [text,translate] of [[c.nombre,englishLabel],[c.cargo,englishLabel],[c.nota,englishNote]]) assert.notEqual(translate(text),text,c.nombre);
  assert.equal(englishLabel('Cronología'),'Timeline'); assert.equal(englishLabel('Protagonistas'),'People');
  assert.equal(englishLabel('Gobierno registrado: Francia · Polonia'),'Recorded government: France · Poland');
});
test('644: protagonist stories and chapter captions reuse all sixty published translations',()=>{
  for(const story of HISTORIAS.filter(s=>s.disponible!==false)) {
    const route=TRANSLATED_STORIES.find(r=>r.id===story.id),meta=englishRoute(`/en/story/${route.en}`);
    const translated=JSON.parse(fs.readFileSync(`public/english-meta/${meta.slug}.json`,'utf8'));
    assert.equal(englishStoryTitle(story),translated.nombre,story.id);
    for(const [i,step] of story.pasos.entries()) assert.equal(englishProtagonistReason(step.titulo,[story]),translated.pasos[i].titulo,`${story.id}/${i}`);
  }
});
test('644: the rendered governments search finds the displayed English and Spanish country names',()=>{
  for(const locale of ['es','en']) {
    const en=locale==='en',people=en?applyEnglishPersonPresentation(PERSONAS.map(p=>({...p}))):PERSONAS;
    const html=renderToStaticMarkup(React.createElement(GovernmentsTable,{people,year:1648,locale,filters:{governmentQuery:en?'France':'Francia',governmentRegion:'all'}}));
    const doc=new JSDOM(html).window.document;
    const heading=[...doc.querySelectorAll('h4')].find(n=>n.textContent===(en?'France':'Francia'));
    assert.ok(heading);
    assert.match(heading.closest('article').querySelector('[data-person]').textContent,en?/Louis XIV/:/Luis XIV/);
  }
});
