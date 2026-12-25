import {gobiernosDe, territoriosDe} from '../../src/domain/genealogy/personAccessors.js';
import {UNIONES_CORONAS} from '../../src/content/coronas/index.js';
import {prepararUniones} from '../../src/domain/government/crowns.js';
import {RELEVOS,CRISIS} from '../../src/content/sucesiones/index.js';
import {prepararSucesiones} from '../../src/domain/government/successionHistory.js';
import {SOURCES} from '../../src/content/sources.js';
import {rankStages} from '../../src/domain/government/territoryRank.js';
import {territoryThumb} from '../lib/territory-thumb.mjs';
import fs from 'node:fs/promises';
import {TERRITORIOS,componentesDe} from '../../src/data/territorios.js';
import {HISTORIA_TERRITORIOS,FUENTES_TERRITORIOS} from '../../src/content/territorios/index.js';
import {gobiernoSinPersona,incluye,parteDe,quienGobernaba} from '../../src/content/territorios/instituciones/index.js';
import {slugPublico,slugBasePersona,resumenCortoPersona} from '../../src/domain/people/personPresentation.js';
import {PERSONAS} from '../../src/data/personas.js';
import {EVENTOS_HISTORICOS,HISTORIAS} from '../../src/data/historias.js';
const slugs = new Map();
for(const p of PERSONAS) {const s=slugBasePersona(p);slugs.set(s,(slugs.get(s)||0)+1);}
// V12: cells of the largest extent of each territory, from generate-situacion.mjs.
const situaciones=JSON.parse(await fs.readFile('src/generated/territorySituation.json','utf8'));
const evoluciones=JSON.parse(await fs.readFile('src/generated/territoryEvolution.json','utf8'));
const ref=p=>({id:p.id,nombre:p.nombre,slug:slugBasePersona(p)+(slugs.get(slugBasePersona(p))>1?'-'+slugPublico(p.id):''),dinastia:p.dinastia,resumen:resumenCortoPersona(p)});
const sucesiones=prepararSucesiones(PERSONAS,RELEVOS,CRISIS,ref,SOURCES);
const uniones=prepararUniones(UNIONES_CORONAS,id=>{const p=PERSONAS.find(p=>p.id===id);return p?ref(p):null;},SOURCES);
const out='public/territorios-meta';await fs.mkdir(out,{recursive:true});
for(const [nombre,entidad] of Object.entries(TERRITORIOS)) {
 const nombres=[nombre,...componentesDe(nombre)];
 const personas=PERSONAS.filter(p=>territoriosDe(p).some(t=>nombres.includes(t)));
 const ids=new Set(personas.map(p=>p.id));
 const gobiernos=personas.flatMap(p=>gobiernosDe(p).filter(g=>nombres.includes(g.territorio) && (entidad.naturaleza!=="compuesta" || !Number.isFinite(entidad.desde) || g.hasta>=entidad.desde)).map(g=>({...g,persona:ref(p)}))).sort((a,b)=>a.desde-b.desde||a.hasta-b.hasta);
 // V12: rulers first, by their first government; then the rest in the order of the data.
 const primero=new Map();for(const g of gobiernos)if(!primero.has(g.persona.id))primero.set(g.persona.id,primero.size);
 const relacionadas=[...personas].sort((a,b)=>(primero.get(a.id)??Infinity)-(primero.get(b.id)??Infinity)||0);
 // V12: with recorded governments, only the events of the years when their people ruled here (Henry III's French
 // years do not belong to Poland); without them, all the events of its people.
 const efectivos=gobiernos.filter(g=>!['nominal','titular','pretendiente','pretensión','rival','disputado'].includes(g.condicion)),fecha=e=>e.anio??e.desde;
 const vinculado=e=>efectivos.length?(e.personas||[]).some(id=>efectivos.some(g=>g.persona.id===id&&g.desde<=(e.hasta??fecha(e))&&fecha(e)<=g.hasta)):(e.personas||[]).some(id=>ids.has(id));
 const etapas=rankStages(entidad,gobiernos);
 const dinastias=[...new Set(gobiernos.map(g=>g.persona.dinastia).filter(Boolean))];
 const historia=HISTORIA_TERRITORIOS[nombre]||{};
 const relacionados=Object.entries(TERRITORIOS).filter(([n,t])=>n!==nombre&&(t.componentes.includes(nombre)||entidad.componentes.includes(n))).map(([n,t])=>({nombre:n,clase:t.clase,slug:slugPublico(n)}));
 // V13: who governed without a personal ruler, and the territories that only existed within another one.
 const enlazar=t=>({nombre:t.territorio,slug:slugPublico(t.territorio),desde:t.desde,hasta:t.hasta,nota:t.nota});
 const instituciones=quienGobernaba(nombre).map(({who,text,...etapa})=>etapa),parte=parteDe(nombre).map(enlazar),partes=incluye(nombre).map(enlazar);
 const tramos=[...instituciones.filter(e=>e.desde),...parte],sinPersona=gobiernoSinPersona(nombre,tramos.length?Math.min(...tramos.map(t=>t.desde)):0,tramos.length?Math.max(...tramos.map(t=>t.hasta)):0);
 const meta={...(instituciones.length?{instituciones}:{}),...(parte.length?{parteDe:parte}:{}),...(partes.length?{incluye:partes}:{}),...(sinPersona?{sinPersona}:{}),uniones:uniones.filter(u=>u.territorios.some(t=>nombres.includes(t))),sucesiones:{relevos:sucesiones.relevos.filter(r=>nombres.includes(r.territorio)),crisis:sucesiones.crisis.filter(c=>c.territorios.some(t=>nombres.includes(t)))},nombre,slug:slugPublico(nombre),...entidad,...historia,...(etapas.length?{etapas}:{}),...(situaciones[nombre]?{situacion:situaciones[nombre]}:{}),...(evoluciones[nombre]?{mapas:evoluciones[nombre]}:{}),editorial:Boolean(historia.resumen),fuentes:FUENTES_TERRITORIOS[nombre]||[],gobiernos,dinastias,relacionados,
 personas:relacionadas.map(p=>({...ref(p),titulo:p.titulo,nac:p.nac,muer:p.muer})),
 eventos:EVENTOS_HISTORICOS.filter(vinculado).sort((a,b)=>fecha(a)-fecha(b)),
 historias:HISTORIAS.filter(h=>h.disponible&&(h.pasos||[]).some(p=>(p.personas||[]).some(id=>ids.has(id)))).map(h=>({titulo:h.titulo,slug:slugPublico(h.titulo)}))};
 await fs.writeFile(`${out}/${meta.slug}.json`,JSON.stringify(meta));
}
// Small location maps for the cards of the territory index, loaded after the page.
await fs.mkdir('public/catalogos',{recursive:true});
await fs.writeFile('public/catalogos/territorios-mapas.json',JSON.stringify(Object.fromEntries(Object.entries(situaciones).map(([nombre,situacion])=>[nombre,territoryThumb(situacion)]))));
console.log(`Fichas territoriales: ${Object.keys(TERRITORIOS).length}; historias editoriales: ${Object.keys(HISTORIA_TERRITORIOS).length}`);
