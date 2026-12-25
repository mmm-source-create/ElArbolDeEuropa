import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {build} from 'vite';
import {EVENTOS} from '../src/content/eventos/index.js';
import {EVENTOS_831} from '../src/content/eventos/eventos831.js';
import {EVENT_ARTWORKS_831} from '../src/content/eventos/artworks831.js';
import {eventRouteById, eventCatalogSlug} from '../src/content/eventos/rutas.js';
import {formatEventDate, eventDateNotes} from '../src/features/public/eventDates.js';
import {chapterEventPage} from '../src/features/labs/movingPolygonsNavigation.js';
import {HISTORICAL_EVENTS} from '../src/data/historicalEvents.js';
import SOURCES from '../scripts/assets/sources/events-831.json' with {type:'json'};
const read = p => fs.readFileSync(new URL(p, import.meta.url), 'utf8');
const json = p => JSON.parse(read(p));
const page = (id, locale) => json(`../public/catalogos/${eventCatalogSlug(eventRouteById(id),locale)}.json`);

test('8.3.1: twenty additions make 34 bilingual, illustrated events with sources by section', () => {
  assert.equal(EVENTOS_831.length,20);
  // Since 8.4.1 later batches follow (release-841): this check covers the first 34.
  const first = EVENTOS.slice(0,34);
  assert(EVENTOS.length >= 34);
  assert.equal(Object.keys(EVENT_ARTWORKS_831).length,34);
  for (const event of first) for (const locale of ['es','en']) {
    const data = page(event.id,locale);
    assert.equal(data.secciones.length,event[locale].secciones.length);
    assert(data.secciones.every(section => section.texto.length > 80 && section.fuentes.length && section.fuentes.every(n => data.fuentes[n]?.localizador)));
    const art = data.imagen;
    assert(art.title && art.alt && art.caption && art.artist && art.date && art.collection,`${event.id}/${locale}: credits`);
    assert(art.width > 0 && art.height > 0 && art.srcSet);
    assert(fs.existsSync(new URL(`../public${art.src}`,import.meta.url)));
    assert(/^https:\/\/commons.wikimedia.org\/wiki\//.test(art.source));
    assert(/^https:\/\/creativecommons.org\//.test(art.licenseUrl));
    assert(['Public domain','CC0'].includes(SOURCES[event.id].license));
    assert.match(SOURCES[event.id].sourceSha256,/^[a-f0-9]{64}$/);
    assert.notEqual(page(event.id,'es').imagen.caption,page(event.id,'en').imagen.caption);
  }
});

test('8.3.1: generated dates preserve ranges, disputed alternatives and calendar equivalents', () => {
  for (const locale of ['es','en']) {
    const muret = page('muret-1213',locale).fecha;
    assert.equal(muret.certeza,'discutida');assert.equal(muret.alternativas[0].valor,'1213-09-12');
    assert(eventDateNotes(muret,locale).some(s=>s.includes('12')));
    const worms = page('worms-1521',locale).fecha;
    assert.equal(worms.valor,'1521-04-17');assert.equal(worms.fin,'1521-04-18');
    assert.match(formatEventDate(worms,locale),/17.*18/);
    const poltava = page('poltava-1709',locale).fecha;
    assert.equal(poltava.calendario,'juliano');assert.equal(poltava.equivalencias[0].valor,'1709-07-08');
    assert(eventDateNotes(poltava,locale).some(s=>s.includes('8')));
  }
  const legnano = HISTORICAL_EVENTS.find(e=>e.id==='key831-legnano-1176');
  assert.equal(legnano.inicio.valor,'1176-05-29');assert.equal(legnano.inicio.calendario,'juliano');
  assert(legnano.fuentes.every(f=>f.locator&&f.locatorEn));
});

test('8.3.1: the server renders real images, credits and dating caveats in both languages', async () => {
  const root=fileURLToPath(new URL('../',import.meta.url));
  fs.mkdirSync(path.join(root,'.cache'),{recursive:true});
  const temp=fs.mkdtempSync(path.join(root,'.cache','event-831-test-'));
  const nodeEnv=process.env.NODE_ENV;
  try {
  await build({root,configFile:false,publicDir:false,logLevel:'error',build:{ssr:'tests/fixtures/event-page-entry.jsx',outDir:temp,emptyOutDir:false,minify:false,rolldownOptions:{output:{entryFileNames:'entry.mjs'}}}});
  const {renderEvent}=await import(pathToFileURL(path.join(temp,'entry.mjs')).href);
  for(const locale of ['es','en']) {
    const html = renderEvent(page('muret-1213',locale),locale);
    assert.match(html,/<figure class="event-artwork" data-shape="(wide|tall|small)">/);
    assert.match(html,/srcSet=|srcset=/);assert.match(html,/width="\d+" height="\d+"/);
    assert(html.includes(locale==='en'?'Disputed date.':'Fecha discutida.'));
    assert(html.includes(locale==='en'?'Source and credits':'Fuente y créditos'));
    assert(html.includes('PARES'));assert(!html.includes('undefined'));
  }
  } finally {
    if(nodeEnv===undefined)delete process.env.NODE_ENV;else process.env.NODE_ENV=nodeEnv;
    fs.rmSync(temp,{recursive:true,force:true});
  }
});

test('8.3.1: the lab resolves Nancy from the expanded catalogue without linking an earlier capture', () => {
  for (const locale of ['es','en']) {
    const events=json(`../public/catalogos/${locale==='en'?'events-en':'eventos'}.json`).items;
    const chapter={date:'1477-01-05',es:'Muerte en Nancy; Luis XI invade',en:'Death at Nancy; Louis XI invades'};
    assert.equal(chapterEventPage(chapter,locale,events)?.id,'nancy-1477');
    assert.equal(chapterEventPage({...chapter,date:'1475-11-30'},locale,events),null);
  }
});

test('8.3.1: the shared agent policy prioritises appropriate Spanish sources without hiding uncertainty', () => {
  const rules=read('../AGENTS.md');
  for(const term of ['personajes hispanos','Real Academia de la Historia','PARES','Britannica','pasaje','discrepancias'])assert(rules.includes(term),term);
  assert.match(read('../src/features/public/PersonPage.jsx'),/Acontecimientos relacionados','Related events/);
});
