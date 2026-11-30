import fs from 'node:fs';
import {applyRegionalReview} from '../../cartography/apply-regional-review.mjs';
const file='data/cartography/france-low-countries-full-review.json',r=JSON.parse(fs.readFileSync(file));
r.sources.avignon1251={title:'Ville d’Avignon · Plan de sauvegarde, rapport de présentation (2007)',url:'https://www.avignon.fr/fileadmin/actualites/Documents/2024/07_Juillet/PSMV/PSMV_Numerise/1_Rapport_de_Presentation_12-juin-2007.pdf',locator:'Historia: abolición de la comuna en 1251 por Carlos de Anjou y Alfonso de Poitiers; soberanía compartida con el rey de Francia tras 1271; conde de Provenza como único señor desde 1290. El Comtat pasa al papado en 1274.',locatorEn:'History: abolition of the commune in 1251 by Charles of Anjou and Alphonse of Poitiers; shared suzerainty with the King of France after 1271; the Count of Provence as sole lord from 1290. The Comtat passed to the papacy in 1274.'};
r.sources.avignon1290={title:'BnF · CCFr · Cession des droits sur Avignon',url:'https://ccfr.bnf.fr/portailccfr/ark:/16871/004D36G13264',locator:'Folio 213: cesión de Felipe IV a Carlos II. París, octava de la Natividad de la Virgen de 1290, normalizada como 15 de septiembre en el calendario juliano.',locatorEn:'Folio 213: cession by Philip IV to Charles II. Paris, octave of the Nativity of the Virgin in 1290, normalised as 15 September in the Julian calendar.'};
r.reviewedAt='2026-11-30';
r.sources.avignon1348={title:'BnF · CCFr · Acte de vente de la ville d’Avignon',url:'https://ccfr.bnf.fr/portailccfr/ark:/16871/004D36G10832',locator:'Folio 80: venta de Aviñón por Juana y Luis de Tarento a Clemente VI, el 9 de junio de 1348; copia de 1356 de un vidimus.',locatorEn:'Folio 80: sale of Avignon by Joanna and Louis of Taranto to Clement VI on 9 June 1348; a 1356 copy of a vidimus.'};
r.assignments=r.assignments.filter(p=>!(p.ids.length===1&&p.ids[0]==='Avignon'&&p.through<=1347));
const phase=(from,through,identity,territories,note,label)=>({from,through,identity,governmentTerritories:territories,ids:['Avignon'],sourceKeys:['avignon1251','avignon1348'],note,precision:'regional_approximation',limitedCore:false,name:`${label} · ${from}–${through}`,scopeLabel:`${label} · ${from}–${through}`});
r.assignments.push(
 phase(1200,1250,'Consulado de Aviñón',[],'La comuna de Aviñón conserva su consulado hasta su abolición en 1251.','Consulado de Aviñón'),
 phase(1251,1270,'Provenza',['Provenza','Toulouse'],'Aviñón queda bajo la coseñoría de los condes de Provenza y Toulouse tras la abolición de la comuna en 1251.','Aviñón · coseñoría provenzal y tolosana'),
 phase(1271,1289,'Provenza',['Provenza','Francia'],'Aviñón comparte señorío provenzal y real francés; el conde de Provenza reúne toda la señoría en 1290.','Aviñón · coseñoría provenzal y francesa'),
 phase(1290,1347,'Provenza',['Provenza'],'Aviñón pertenece al conde de Provenza desde 1290. Juana I vende la ciudad a Clemente VI el 9 de junio de 1348, según el calendario juliano.','Aviñón bajo Provenza'),
 phase(1274,1347,'Estados Pontificios',['Estados Pontificios'],'El Comtat Venaissin pasa al papado en 1274. La celda incluye tanto el Comtat como Aviñón, que permanece bajo señorío provenzal hasta 1348; los dos dominios se representan conjuntamente a esta escala.','Comtat Venaissin'),
);
for(const p of r.assignments.filter(p=>p.ids.includes('Avignon')&&p.from===1348&&p.identity==='Estados Pontificios')){p.sourceKeys=[...new Set([...p.sourceKeys,'avignon1348'])];p.note='Compra de Aviñón el 9 de junio de 1348 (calendario juliano). La ciudad y el Comtat Venaissin permanecen bajo soberanía pontificia hasta su reunión con Francia en 1791.';}
r.allowedMixedCells=r.allowedMixedCells.filter(x=>!(x.id==='Avignon'&&x.note?.includes('6.4.2')));
r.allowedMixedCells.push({id:'Avignon',from:1274,through:1347,identities:['Provenza','Estados Pontificios'],sourceKeys:['avignon1251','avignon1348'],note:'6.4.2: celda regional compartida por Aviñón, bajo señorío provenzal, y el Comtat Venaissin pontificio. No se asigna a ambos la misma soberanía.'});
for(const p of r.assignments.filter(p=>p.ids.includes('Avignon')&&p.identity==='Provenza'))p.sourceKeys.push('avignon1290');
fs.writeFileSync(file,JSON.stringify(r,null,2)+'\n');
// Rebuild the regional layers in place; keep every other region and every unrelated French layer unchanged.
const rootFile='data/cartography/corridor-locations.json',data=JSON.parse(fs.readFileSync(rootFile));
const before=data.additionalTerritories,oldNames=new Set(data.franceLowCountriesReview.layerNames),index=before.findIndex(l=>oldNames.has(l.name));
const oldFrench=new Map(before.filter(l=>oldNames.has(l.name)).map(l=>[l.name,l]));
applyRegionalReview(data,r,'franceLowCountriesReview','Francia y Países Bajos · continuidad geográfica completa');
const newNames=new Set(data.franceLowCountriesReview.layerNames),layers=data.additionalTerritories.filter(l=>newNames.has(l.name));
for(const layer of layers){const old=oldFrench.get(layer.name);if(old&&!old.versions.some(v=>v.ids.includes('Avignon'))&&JSON.stringify(old)!==JSON.stringify(layer))throw Error('Unrelated regional change: '+layer.name);}
const remaining=before.filter(l=>!oldNames.has(l.name));remaining.splice(index,0,...layers);data.additionalTerritories=remaining;
fs.writeFileSync(rootFile,JSON.stringify(data,null,2)+'\n');
