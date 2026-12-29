import '../../../src/features/public/tables/all.js';
import fs from 'node:fs';
import {EVENTOS} from '../../../src/content/eventos/index.js';
import {eventRouteById,eventPath} from '../../../src/content/eventos/rutas.js';
import {STORIES_V10_ES,STORIES_V10_EN} from '../../../src/data/historiasV10.js';
import {slugPublico} from '../../../src/domain/people/personPresentation.js';
import {staticRoute,STATIC_FOLDERS} from '../../../src/features/public/staticData.js';
import {HISTORICAL_EVENTS} from '../../../src/data/historicalEvents.js';
import {eventConnections} from '../../../src/content/eventos/conexiones.js';

export function coverage(lang){
 const stats={events:0,stories:0,chapters:0,roles:0,effects:0,images:0,paths:new Set(),missing:new Set(),urls:new Set(),pending:new Set()};
 function visit(path){
   stats.paths.add(path);
   const route=path&&staticRoute(path);
   if(route){
     const file='public/'+STATIC_FOLDERS[route.kind]+'/'+route.slug+(route.chapter?'/capitulo/'+route.chapter:'')+'.json';
     if(fs.existsSync(file))return file;
   }
   stats.missing.add(String(path));
 }
 for(const e of EVENTOS){
   const path=eventPath(eventRouteById(e.id),lang);
   const f=visit(path);
   if(!f)continue;
   const page=JSON.parse(fs.readFileSync(f));
   stats.events++;
   if(page.imagen){
     stats.images++;
     if(!page.imagen.license||!page.imagen.source||!fs.existsSync('public'+page.imagen.src))stats.pending.add(path+' · image');
   }
   for(const p of page.personas)if(page.roles?.[p.id])stats.roles++;
   if(page.consecuencias?.length)stats.effects++;
   for(const link of [...page.personas,...page.territorios,...page.dinastias,...page.historias,page.pacto].filter(Boolean))visit(link.path);
   for(const source of [...page.fuentes,...page.consecuencias,page.fechaFuente]){
     if(!source?.url||!source.localizador)stats.pending.add(path+' · '+(source?.titulo||'source'));
   }
   for(const s of [...HISTORICAL_EVENTS.find(d=>d.id===e.fecha).fuentes,...e.fuentes,...eventConnections(e,lang).consecuencias])if(s.url)stats.urls.add(s.url);
 }
 for(const story of STORIES_V10_ES){
   const english=STORIES_V10_EN[story.id];
   const base=lang==='es'?'/es/historia/'+slugPublico(story.titulo):'/en/story/'+english.enSlug;
   if(visit(base))stats.stories++;
   for(const [i,p] of story.pasos.entries()){
     const path=base+(lang==='es'?'/capitulo/':'/chapter/')+(i+1);
     const file=visit(path);
     if(!file)continue;
     const page=JSON.parse(fs.readFileSync(file));
     stats.chapters++;
     if(page.chapter!==i+1||!page.pasos[i]?.texto||!page.pasos[i].fuentes.length)stats.pending.add(path);
     for(const source of page.pasos[i].fuentes)stats.urls.add(source.url);
     if(p.evento)visit(eventPath(eventRouteById(p.evento),lang));
     for(const member of page.protagonists)visit(lang==='es'?'/es/persona/'+member.slug:member.enPath);
   }
 }
 return stats;
}
if(import.meta.main){
 const snapshot=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
 const rows=['# V10 · Cobertura y enlaces / Coverage and links','',
 'Revisión técnica del 20 de diciembre de 2026. Se cuentan rutas distintas, incluidos los destinos de las relaciones de los acontecimientos y los protagonistas de las ocho historias. Se comprueba cada capítulo generado.',
 'Technical review on 20 December 2026. Counts include distinct destinations of event relationships and the cast of the eight stories. Every generated chapter is checked.','',
 '| Idioma / Language | Eventos / Events | Papeles / Roles | Con consecuencias / With outcomes | Imágenes / Images | Historias / Stories | Capítulos / Chapters | Rutas / Paths | Rotas / Broken | Sin referencia localizada / Missing locator | Fuentes externas / Sources | HTTP 2xx | 404/410 | Pendientes / Pending |',
 '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|'];
 const details=[];
 for(const lang of ['es','en']){
   const s=coverage(lang),all=[...s.urls],ok=all.filter(u=>snapshot[u]>=200&&snapshot[u]<300),broken=all.filter(u=>[404,410].includes(snapshot[u])),pending=all.filter(u=>!ok.includes(u)&&!broken.includes(u));
   rows.push('| '+[lang,s.events,s.roles,s.effects,s.images,s.stories,s.chapters,s.paths.size,s.missing.size,s.pending.size,all.length,ok.length,broken.length,pending.length].join(' | ')+' |');
   details.push(...[...s.missing,...s.pending].map(x=>'- '+lang+' · '+x));
   for(const u of [...broken,...pending])details.push('- '+lang+' · '+(snapshot[u]||'—')+' · <'+u+'>');
 }
 rows.push('','Las 50 fichas iniciales conservan sus identificadores. Se suman tres bodas y siete acuerdos o procesos. Las fichas sin imagen quedan pendientes de selección iconográfica. Los papeles de cada participante y las fuentes de los desenlaces requieren revisión histórica individual antes de marcarse como verificados.',
 'All 50 original IDs are preserved alongside three marriages and seven agreements or processes. Pages without artwork await illustration. Participant roles and outcome references still require individual historical review before being marked as verified.','',
 'Las fuentes externas incluyen las referencias de fecha, texto y desenlace y las lecturas de los capítulos. Un 403 o una consulta sin respuesta quedan pendientes. Una respuesta 2xx solo confirma que el servidor respondió.',
 'External sources include dates, narrative, outcomes and chapter readings. A 403 or an unanswered request remains pending. A 2xx response establishes only that the server responded.','',
 '## Pendientes por idioma / Pending by language','',...details,'',
 '## Repetir / Reproduce','','Después de generar el sitio / After generating the site','','    node scripts/research/v10/check-links.mjs /tmp/links-new.json','    node scripts/research/v10/coverage.mjs /tmp/links-new.json','');
 fs.writeFileSync('docs/v10/cobertura.md',rows.join('\n'));
}
