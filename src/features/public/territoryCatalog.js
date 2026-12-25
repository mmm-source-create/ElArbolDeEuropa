import {normalizarBusquedaPublica} from '../../domain/people/personLabels.js';
import {centuriesBetween} from './centuries.js';

export const TERRITORY_REGIONS = {
  iberia: ['Península ibérica', 'Iberian Peninsula'],
  'france-low-countries': ['Francia y Países Bajos', 'France and the Low Countries'],
  'british-isles': ['Islas Británicas', 'British Isles'],
  'central-alps': ['Europa central y Alpes', 'Central Europe and the Alps'],
  italy: ['Italia y sus islas', 'Italy and its islands'],
  'nordic-baltic': ['Escandinavia y Báltico', 'Scandinavia and the Baltic'],
  'eastern-europe': ['Europa oriental y estepas', 'Eastern Europe and the steppes'],
  balkans: ['Balcanes y Egeo', 'Balkans and the Aegean'],
  'africa-asia': ['África y Asia', 'Africa and Asia'],
  'atlantic-americas': ['Atlántico y América', 'Atlantic and the Americas'],
};
export const TERRITORY_NATURES = {
  entidad: ['Entidad histórica', 'Historical entity'],
  compuesta: ['Entidad compuesta', 'Composite entity'],
  agrupacion: ['Agrupación de exploración', 'Exploration grouping'],
};
export const TERRITORY_CLASSES = {
  gobierno:['Gobierno y jurisdicción','Government and jurisdiction'], principado:['Principado','Principality'],
  grupo_geografico:['Agrupación geográfica','Geographic grouping'], margraviato:['Margraviato','Margraviate'],
  condado:['Condado','County'], ducado:['Ducado','Duchy'], señorío:['Señorío','Lordship'], emirato:['Emirato','Emirate'],
  banato:['Banato','Banate'], despotado:['Despotado','Despotate'], imperio:['Imperio','Empire'],
  marquesado:['Marquesado','Marquisate'], reino:['Reino','Kingdom'], republica:['República','Republic'],
  sultanato:['Sultanato','Sultanate'], zarato:['Zarato','Tsardom'], califato:['Califato','Caliphate'],
  judicado:['Judicado','Judicate'], vizcondado:['Vizcondado','Viscounty'], grupo_historico:['Agrupación histórica','Historical grouping'],
  landgraviato:['Landgraviato','Landgraviate'], territorio_compuesto:['Territorio compuesto','Composite territory'],
  ciudad:['Ciudad','City'], burgraviato:['Burgraviato','Burgraviate'], archiducado:['Archiducado','Archduchy'],
  gran_ducado:['Gran ducado','Grand duchy'], electorado:['Electorado','Electorate'],
  estado_pontificio:['Estado pontificio','Papal state'], corona_compuesta:['Corona compuesta','Composite crown'],
  union_compuesta:['Unión compuesta','Composite union'],
};
// Curated entry points in canonical keys; labels and URLs come from each locale.
export const TERRITORY_FEATURED = ['España','Corona de Castilla','Corona de Aragón','Portugal','Navarra','Granada',
  'Francia','Borgoña','Condado de Borgoña','Países Bajos','Provincias Unidas','Borgoña y Países Bajos',
  'Inglaterra','Escocia','Irlanda','Gran Bretaña','Gales','Tír Eoghain',
  'Sacro Imperio','Austria','Bohemia','Hungría','Confederación Suiza','Baviera',
  'Estados Italianos','Estados Pontificios','Venecia','Milán','Nápoles','Sicilia',
  'Dinamarca','Noruega','Suecia','Prusia','Curlandia','Orden de Livonia',
  'Polonia-Lituania','Polonia','Lituania','Rusia','Moscú','Kanato de Crimea',
  'Bizancio','Imperio otomano','Serbia','Bosnia','Bulgaria','Atenas',
  'Jerusalén','Georgia','Armenia cilicia','Egipto','Persia','Sultanato mameluco',
  'Brasil','Guanartematos de Gran Canaria','Menceyatos de Tenerife'];
export const territoryFeaturedOrder = (items,locale='es',region=null) => territoryOrder(items,locale).sort((a,b)=>{
  const rank=item=>{const index=TERRITORY_FEATURED.indexOf(item.key||item.nombre);return index<0?Infinity:index;};
  return (region?Number(a.regiones[0]!==region)-Number(b.regiones[0]!==region):0)||rank(a)-rank(b);
});

export function territoryExcerpt(text,limit=240) {
  if(!text || text.length<=limit)return text||'';
  const sentence=text.slice(0,limit+1).lastIndexOf('. ');
  if(sentence>=55)return text.slice(0,sentence+1);
  const cut=text.lastIndexOf(' ',limit);
  return text.slice(0,cut>0?cut:limit).replace(/[ ,;:]$/,'')+'…';
}

export const territoryLabel = (labels, key, locale='es') => labels[key]?.[locale==='en'?1:0] || key;
export const territoryPath = item => item.path || `/es/territorio/${item.slug}`;
export const territoryOrder = (items,locale='es') => items.slice().sort((a,b)=>a.nombre.localeCompare(b.nombre,locale));

export const territoryCenturies = item => new Set((item.intervalos||[]).flatMap(([from,to])=>centuriesBetween(from,to)));

export function territoryFacets(items) {
  const regiones={}, clases={}, naturalezas={}, siglos={};
  for(const item of items) {
    for(const region of item.regiones || []) regiones[region]=(regiones[region]||0)+1;
    for(const century of territoryCenturies(item)) siglos[century]=(siglos[century]||0)+1;
    clases[item.clase]=(clases[item.clase]||0)+1;
    naturalezas[item.naturaleza]=(naturalezas[item.naturaleza]||0)+1;
  }
  return {regiones,clases,naturalezas,siglos};
}

export function filterTerritories(items,{query='',region='',nature='',type='',century='',year='',history=false}={}) {
  const q=normalizarBusquedaPublica(query.trim());
  const hasYear=String(year).trim()!=='';
  const value=Number(year);
  return items.filter(item=>(!q || normalizarBusquedaPublica([item.nombre,...(item.aliases||[]),...(item.searchAliases||[]),...(item.miembros||[]).map(p=>p.nombre)].join(' ')).includes(q))
    && (!region || item.regiones?.includes(region)) && (!nature || item.naturaleza===nature)
    && (!type || item.clase===type) && (!history || item.editorial)
    && (!century || territoryCenturies(item).has(Number(century)))
    && (!hasYear || (Number.isInteger(value) && item.intervalos?.some(([from,to])=>value>=from&&value<=to))));
}

// What the reader typed comes first in the name, then in its variants and
// last in the people of the territory, where a common name matches many.
export function territoryMatchOrder(items,query) {
  const q=normalizarBusquedaPublica(query.trim());
  if(!q)return items;
  const rank=item=>{
    const name=normalizarBusquedaPublica(item.nombre);
    if(name===q)return 0;
    if(name.startsWith(q))return 1;
    if(name.includes(q))return 2;
    return [...(item.aliases||[]),...(item.searchAliases||[])].some(alias=>normalizarBusquedaPublica(alias).includes(q))?3:4;
  };
  return items.map(item=>[rank(item),item]).sort((a,b)=>a[0]-b[0]).map(([,item])=>item);
}

export const TERRITORY_ORDERS=['regions','rulers','people','oldest','alphabetical'];
export function orderTerritories(items,order,query='',locale='es',region=null) {
  const names=territoryOrder(items,locale),start=item=>item.intervalos?.[0]?.[0]??Infinity;
  const list=order==='regions'?territoryFeaturedOrder(items,locale,region)
    :order==='rulers'?names.sort((a,b)=>(b.gobernantes||0)-(a.gobernantes||0))
    :order==='people'?names.sort((a,b)=>b.total-a.total)
    :order==='oldest'?names.sort((a,b)=>start(a)===start(b)?0:start(a)-start(b)):names;
  return order==='regions'?territoryMatchOrder(list,query):list;
}

// Balanced regional previews, rather than the 120 territories with most people.
export function territoryPreview(items,limit=120,locale='es') {
  const ordered=territoryFeaturedOrder(items,locale), selected=new Map();
  for(const region of Object.keys(TERRITORY_REGIONS))for(const item of territoryFeaturedOrder(ordered.filter(t=>t.regiones?.includes(region)),locale,region).slice(0,10))selected.set(territoryPath(item),item);
  for(const item of ordered)if(selected.size<limit)selected.set(territoryPath(item),item);
  return [...selected.values()].slice(0,limit);
}

export function territoryDirectory(items,locale='es') {
  return territoryOrder(items,locale).map(item=>({n:item.nombre,p:territoryPath(item)}));
}
