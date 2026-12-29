import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import React, {act} from 'react';
import {createRoot} from 'react-dom/client';
import {renderToStaticMarkup} from 'react-dom/server';
import {JSDOM} from 'jsdom';
import {PERSONAS} from '../src/data/personas.js';
import {HISTORIAS} from '../src/data/historias.js';
import StoryCatalog from '../src/features/stories/StoryCatalog.jsx';
import {readCatalogParams,writeCatalogParams} from '../src/features/public/useCatalogParams.js';
import {storyCardExtras} from '../scripts/lib/story-card.mjs';
import DynastyArms from '../src/components/DynastyArms.jsx';
import {escudoDe} from '../src/content/dinastias/escudos.js';
import {mapAuthoritiesForPerson} from '../src/cartography/mapAuthorities.js';
import {COMPLETE_ENGLISH_PROFILES} from '../src/features/english/fullProfiles.js';
import {completeEnglishProfile} from '../scripts/generate/complete-english-profile.mjs';
import {personClaims} from '../src/evidence/claims.js';
import {biografiaExtensaPersona} from '../src/content/biografias-extensas.js';

test('las colecciones, el orden y la búsqueda filtran las historias y quedan en la dirección', async () => {
  const dom = new JSDOM('<div id="root"></div>', {url:'https://example.org/es/historias'});
  const previous = {window:global.window, document:global.document, IS_REACT_ACT_ENVIRONMENT:global.IS_REACT_ACT_ENVIRONMENT};
  global.window=dom.window;global.document=dom.window.document;global.IS_REACT_ACT_ENVIRONMENT=true;
  const root=createRoot(document.getElementById('root'));
  const items=HISTORIAS.map(s=>({...s,slug:s.id,...storyCardExtras(s)}));
  const total=HISTORIAS.filter(s=>s.disponible).length;
  const cards=()=>[...document.querySelectorAll('.story-book')];
  const select=(label,option)=>act(()=>{
    const field=document.querySelector(`.catalog-tools select[aria-label="${label}"]`)||document.querySelector('.catalog-order select');
    field.value=[...field.options].find(o=>o.textContent.replace(/ \(\d+\)$/,'')===option).value;
    field.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
  });
  const title=card=>card.querySelector('strong').textContent,clear=()=>press([...document.querySelectorAll('.catalog-chips button')].at(-1));
  const press=button=>act(()=>button.click());
  document.documentElement.dataset.eadeStories='reading';
  try {
    await act(()=>root.render(React.createElement(StoryCatalog,{items})));
    assert.equal(document.documentElement.dataset.eadeStories,undefined);
    // Every story keeps its link in the page; the ones after the first 24 wait for «Ver más».
    assert.equal(cards().length,total);
    assert.equal(cards().filter(c=>!c.hidden).length,24);
    await press(document.querySelector('.people-more'));
    assert.equal(cards().filter(c=>!c.hidden).length,Math.min(48,total));
    for(const [label,n] of [['Cruzadas',7],['Cultura Popular',5],['Herencias conflictivas',16]]){
      await select('Colección',label);
      assert.equal(document.querySelector('.catalog-chips button').textContent,label);
      assert.equal(cards().length,n,label);
      assert.equal(cards().filter(c=>title(c)==='El reino de los cielos').length,label==='Herencias conflictivas'?0:1);
    }
    assert.equal(window.location.search,'?coleccion=herencias-conflictivas');
    await clear();
    assert.equal(cards().length,total);assert.equal(window.location.search,'');
    await select('Ordenar por','Orden cronológico');
    assert.equal(title(cards()[0]),'Leonor de Aquitania: dos coronas y una dinastía');
    await select('Siglo','s. XII');
    assert.ok(cards().length>0&&cards().length<total);
    // Reading progress adds its own filter and the shortcut to go on.
    await act(()=>root.render(React.createElement(StoryCatalog,{items,progress:{gioconda:{last:3,read:[1,2]}}})));
    await clear();
    assert.equal(document.querySelector('.story-opening .story-entry-actions a').getAttribute('href'),'/es/historia/gioconda/capitulo/3');
    await select('Lectura','Empezadas');
    assert.deepEqual(cards().map(c=>title(c)),['En busca de la Gioconda']);
  } finally {
    await act(()=>root.unmount());dom.window.close();Object.assign(global,previous);
  }
});

test('la dirección solo acepta filtros conocidos y conserva los demás parámetros', () => {
  const schema={region:{param:'region',initial:'',valid:v=>v==='italy'},order:{param:'orden',initial:'a'}};
  assert.deepEqual(readCatalogParams(schema,'?region=nada&orden=b'),{region:'',order:'b'});
  assert.equal(writeCatalogParams(schema,{region:'italy',order:'a'},'?otro=1&orden=b'),'?otro=1&region=italy');
  assert.equal(writeCatalogParams(schema,{region:'',order:'a'},'?region=italy'),'');
});

test('la Beltraneja tiene filiación, matrimonio recíproco y traducción completa sin posesión territorial', () => {
  const p=PERSONAS.find(p=>p.id==='JUANABELTRANEJA');
  assert.equal(p.padre,'ENRIQ4CAST');assert.equal(p.madre,'JUANAPORTCAST');
  assert.ok(PERSONAS.find(p=>p.id==='ALF5PORT').conyuges.includes(p.id));
  assert.deepEqual(p.gobiernos.map(g=>[g.territorio,g.condicion]),[['Castilla','titular'],['León','titular']]);
  const mapData=JSON.parse(fs.readFileSync(new URL('../data/cartography/corridor-locations.json',import.meta.url),'utf8'));
  assert.equal(mapAuthoritiesForPerson(p,1476,mapData).filter(e=>e.paint).length,0);
  assert.ok(mapAuthoritiesForPerson(PERSONAS.find(p=>p.id==='ISAB1CAST'),1476,mapData).some(e=>e.paint));
  const en=completeEnglishProfile({...p,biografiaExtensa:biografiaExtensaPersona(p),padres:[],conyuges:[],hijos:[],relacionadosDinastia:[],contemporaneos:[],historias:[]});
  const claims=personClaims(p);assert.ok(claims.every(c=>c.sources.length));assert.equal(claims.find(c=>c.field==='Padre').certainty,'disputed');
  assert.ok(en.localizedClaims.every(c=>c.sources.length&&c.note!==claims.find(s=>s.id===c.id).note));
  assert.equal(en.translationComplete,true);assert.equal(en.sobrenombre,'la Beltraneja');
  assert.equal(en.biografiaExtensa.length,3);assert.equal(COMPLETE_ENGLISH_PROFILES[p.id].name,'Joanna of Castile');
});

test('Osmanlí identifica la tuğra de Orhan sin inventar armas de Osman; Báthory conserva procedencia', () => {
  const emblem=escudoDe('Osmanlí');assert.equal(emblem.tipo,'tughra');assert.match(emblem.nota,/no se conoce una de Osman I/);
  const html=renderToStaticMarkup(React.createElement(DynastyArms,{dinastia:'Osmanlí'}));
  assert.match(html,/Tuğra de Orhan/);assert.doesNotMatch(html,/alt="Armas/);assert.doesNotMatch(html,/<svg/);
  assert.equal(escudoDe('Báthory').imagen.procedencia,'WappenWiki');
  assert.match(escudoDe('Báthory').imagen.archivo,/bathory.svg$/);
});
