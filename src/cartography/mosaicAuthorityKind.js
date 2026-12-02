// The panorama and personal map use the same meaning for dots and stripes.
export function mosaicAuthorityKind(layers,disputed=false){
 if(disputed||layers.some(l=>l.institution?.id.startsWith('ocupacion-')))return 'disputed';
 if(layers.some(l=>l.tributaryRelation?.type==='dependencia'))return 'dependency';
 if(layers.some(l=>l.tributaryRelation&&l.tributaryRelation.type!=='feudo'))return 'tributary';
 if(layers.some(l=>l.crownRelation||l.tributaryRelation?.type==='feudo'||l.institution?.autonomous))return 'apanage';
 return 'sovereign';
}

// These three unsplit SVG cells cross the southern Carpathian watershed.
// The survey records each slope, not two powers jointly ruling the whole cell.
// A neutral mountain fill avoids inventing either a frontier or a dependency;
// inspection retains the dated jurisdictions and their documentary scopes.
const CARPATHIAN_RIDGE_CELLS = new Set(['Southern_Carpathians1','Southern_Carpathians2','Southern_Carpathians3']);
function isGeographicRidge(id,layers) {
 const scopes=layers.flatMap(l=>(l.scopes||[]).filter(s=>s.ids.includes(id)));
 return CARPATHIAN_RIDGE_CELLS.has(id)&&scopes.length>1&&scopes.every(s=>s.condition==='composición geográfica');
}

// 6.4.6: the overlord's colour for the pattern's lines, when the vassal keeps its own.
export const mosaicCellMarkColor=layers=>[...new Set(layers.map(l=>l.markColor).filter(Boolean))].join(',')||null;
export const mosaicCellColors=(id,layers)=>isGeographicRidge(id,layers)?['#9B927C']:[...new Set(layers.map(l=>l.mosaicColor))];
export const mosaicCellAuthorityKind=(id,layers,disputed=false)=>isGeographicRidge(id,layers)?'physical':mosaicAuthorityKind(layers,disputed);
