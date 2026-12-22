// Links to houses and territories and the English names of the ranks, shared by both entity pages.
import {slugPublico} from '../../domain/people/personLabels.js';
import {translatedEquivalent} from './routes.js';
// 6.1.2: the same hero as the Spanish page: rank and kind, counts and actions.
const RANK_LABELS={grupo_geografico:'Geographical group',gobierno:'Government',principado:'Principality',señorío:'Lordship',reino:'Kingdom',ducado:'Duchy',ciudad:'City',condado:'County',margraviato:'Margraviate',grupo_historico:'Historical group',emirato:'Emirate',territorio_compuesto:'Composite territory',archiducado:'Archduchy',banato:'Banate',vizcondado:'Viscounty',imperio:'Empire',electorado:'Electorate',califato:'Caliphate',corona_compuesta:'Composite crown',despotado:'Despotate',sultanato:'Sultanate',estado_pontificio:'Papal state',republica:'Republic',landgraviato:'Landgraviate',judicado:'Judicate',gran_ducado:'Grand duchy',marquesado:'Marquisate',burgraviato:'Burgraviate',union_compuesta:'Composite union',zarato:'Tsardom'};
// The generated data may carry the rank already in English ("county").
export const rankLabel=clase=>RANK_LABELS[clase]||(clase?String(clase).replaceAll('_',' ').replace(/^./,c=>c.toUpperCase()):'Territory');
export const entityPath=(kind,key)=>{const es=`/es/${kind}/${slugPublico(key)}`;return translatedEquivalent(es,'en')||es;};
export function EntityLink({kind,name,label}){const path=entityPath(kind,name);return <a href={path}>{label||name}{path.startsWith('/es/')?' · ES':''}</a>;}
