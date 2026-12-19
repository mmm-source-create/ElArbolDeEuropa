import duchies from '../data/silesianDuchies.json' with {type:'json'};
// Local ducal governments use limited urban cores. They do not inherit the
// full regional extent of the Bohemian Crown's superior sovereignty in Silesia.
// These lookup layers do not replace the common map's researched boundaries.
export const SILESIAN_DUCAL_CORES=duchies.map(d=>({name:`${d.name} · núcleo ducal`,corridor:'Ducados de Silesia y Opava',color:d.color,
 coverage:{from:d.from,through:1800},active:{from:d.from,through:1800},precision:'regional_approximation',limitedCore:true,ducalCore:true,
 versions:[{from:d.from,ids:d.cell?[d.cell]:[],oldIds:[],borderline:[],event:d.note}],
 note:`${d.note} Se representa solo el núcleo urbano; no el contorno completo de las posesiones del duque.`,
 sources:[{title:'Foundation for Medieval Genealogy · MedLands, Silesia',url:'https://fmg.ac/Projects/MedLands/SILESIA.htm',locator:`Entrada del ducado de ${d.en.replace('Duchy of ','')}: dinastía, particiones y sucesiones; el núcleo corresponde a su sede.`}]}));
export const SILESIAN_DUCAL_ROUTES=new Map(duchies.map((d,i)=>[d.name,SILESIAN_DUCAL_CORES[i]]));
export const SILESIAN_DUCAL_COLORS=Object.fromEntries(duchies.map(d=>[d.name,d.color]));
