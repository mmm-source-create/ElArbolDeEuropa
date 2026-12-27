import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {escudoDe} from '../src/content/dinastias/escudos.js';

const read=path=>fs.readFileSync(path,'utf8');
const person=new Map(PERSONAS.map(p=>[p.id,p]));

test('651: the Atlas keeps one place for each feature',()=>{
 const toolbar=read('src/features/atlas/view/AtlasToolbar.jsx'),view=read('src/features/atlas/ExplorerView.jsx');
 assert(!fs.existsSync('src/features/atlas/view/CompareBar.jsx'));assert(!fs.existsSync('src/ui/ActionDial.jsx'));
 assert(!/ActionDial|atlas-mobile-shortcuts|CompareBar/.test(view));
 assert(!/atlas-panels-menu|Compartir persona|Cobertura documental|Centrar persona/.test(toolbar));
 assert.match(toolbar,/atlas-filters-toggle/);assert.match(toolbar,/<SavedViewsMenu vm=\{vm\}/);
 assert(!/tree-list-toggle/.test(read('src/features/atlas/view/AtlasTreeStage.jsx')));
 assert.match(read('src/features/atlas/view/AtlasTreeStage.jsx'),/centrarSeleccion/);
 assert(!/workspace-map-hint/.test(read('src/features/atlas/view/AtlasMapStage.jsx')));
 assert(!/SkipBack/.test(read('src/features/atlas/view/AtlasTopbar.jsx'))); // 7.0.4: SkipForward is «Siguiente cambio»
 assert(!/vidas compatibles/.test(read('src/features/atlas/AtlasTimeline.jsx')));
 assert.match(read('src/features/atlas/view/SavedViewsMenu.jsx'),/role="tablist"/);
 assert(!/onOpenCoverage|onOpenStats/.test(read('src/features/atlas/ExplorerPrimitives.jsx')+view)); // They have their own page: /es/estadisticas.
 assert(!read('src/features/atlas/atlasSession.js').includes("'compare'"));
});

test('651: Henry VI joins Barbarossa, Beatrice and Frederick II',()=>{
 const h=person.get('ENRIQUE6HOH');
 assert.equal(h.padre,'FED1BARBARROJA');assert.equal(h.madre,'BEATRIZ1BORGCONDE');
 assert.equal(person.get('FED2HOH').padre,'ENRIQUE6HOH');
 assert.equal(h.documentacion.fechas.muer.valor,'1197-09-28');assert.equal(h.documentacion.fechas.nac.precision,'ano');
 assert.deepEqual(h.gobiernos.map(g=>[g.territorio,g.desde,g.hasta]),[['Alemania',1190,1197],['Sacro Imperio',1191,1197],['Sicilia',1194,1197]]);
});

test('651: one record for Frederick I of Württemberg, with redirects',()=>{
 assert(!person.has('FRED2WURTT'));
 const f=person.get('FREDERIC1WURTTKING');assert.equal(f.documentacion.fechas.nac.valor,'1754-11-06');assert(f.aliases.includes('Federico II de Württemberg'));
 const routes=JSON.parse(read('routes.json'));
 assert(routes.redirects.some(r=>r.source==='/es/persona/federico-ii-de-wurttemberg'&&r.destination==='/es/persona/federico-i-de-wurtemberg'));
 assert(routes.redirects.some(r=>r.source==='/en/person/frederick-ii-of-wurttemberg'&&r.destination==='/en/person/frederick-i-king-of-wurttemberg'));
 assert(!PERSONAS.some(p=>[p.padre,p.madre,...(p.conyuges||[])].includes('FRED2WURTT')));
});

test('651: Nassau uses the Ivrea arms and Chalon the author’s drawing',()=>{
 assert.equal(escudoDe('Nassau').imagen.archivo,escudoDe('Ivrea').imagen.archivo);
 assert.equal(escudoDe('Ivrea-Chalon').imagen.archivo,'/escudos/ivrea-chalon.svg');
 assert.match(escudoDe('Ivrea-Chalon').imagen.fuente,/heraldicon\.org\/arms\/7zLTQX/);
 const svg=read('public/escudos/ivrea-chalon.svg');assert(!/metadata|pattern|transition/.test(svg));assert(svg.length<2000);
 assert(!fs.existsSync('public/escudos/nassau-coronado.svg'));
});
