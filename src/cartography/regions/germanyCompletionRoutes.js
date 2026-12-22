import {archducalLingenJurisdictions} from '../archducalLingen638.js';
import review from '../../../data/cartography/germany-completion-review.json' with {type:'json'};
import {PERSONAS} from '../../data/personas.js';
import {gobiernosDe} from '../../domain/genealogy/personAccessors.js';
import {authorityKind} from '../../domain/government/authorityKind.js';
import {regionalReviewRoutes} from './regionalReviewRoutes.js';
const routes = regionalReviewRoutes(review);
export const GERMANY_COMPLETION_IDENTITIES = routes.identities;
// A linked phase only fills cells the map left empty: it supplements, and
// never replaces, the approximate geometry a government already had.
export const isCompletionSupplement = name => Object.hasOwn(GERMANY_COMPLETION_IDENTITIES, name);

// The completion phases name their jurisdiction but no ruler. A documented
// mandate over that jurisdiction governs the filled cells. Identities named
// after their holder are linked to the holder's mandate, with dates where
// the name alone is not enough (Mark and Ravensberg before 1609 were Cleves').
const HOLDER_TERRITORIES = Object.freeze({
  'Pomerania de Brandeburgo':[{territory:'Brandeburgo'}],
  'Cottbus · adquisición brandeburguesa':[{territory:'Brandeburgo'}],
  'Alta Lusacia bajo Brandeburgo':[{territory:'Brandeburgo'}],
  'Baja Lusacia bajo Brandeburgo':[{territory:'Brandeburgo'}],
  Mark:[{territory:'Mark'},{territory:'Brandeburgo',from:1609}],
  Ravensberg:[{territory:'Ravensberg'},{territory:'Brandeburgo',from:1609}],
  'Prusia de la Orden':[{territory:'Prusia',through:1524}],
  'Alta Lusacia bajo Sajonia':[{territory:'Sajonia'}],
  'Baja Lusacia bajo Sajonia':[{territory:'Sajonia'}],
  'Pomerania sueca':[{territory:'Suecia'}],
  'Pomerania bajo ocupación sueca':[{territory:'Suecia'}],
  'Señorío sueco de Wismar':[{territory:'Suecia'}],
  'Ducados de Bremen-Verden':[{territory:'Suecia'}],
  'Administración danesa de Bremen-Verden':[{territory:'Dinamarca'}],
  'Señorío de Rostock bajo Dinamarca':[{territory:'Dinamarca'}],
  'Prusia Real':[{territory:'Polonia'}],
  // Before the kingdom was restored (1295), the Polish lands on the Neumark frontier (Santok,
  // Drawsko) were held by the dukes of Greater Poland, not by a «Polonia» without a king.
  Polonia:[{territory:'Ducado de Gran Polonia',through:1259},{territory:'Polonia',from:1260}],
  'Señorío de Jever bajo Rusia':[{territory:'Rusia'}],
  // The Piast duchies of Silesia keep one synthetic layer each on the common map. Their dukes are linked only
  // while one duke holds the whole layer (Lower Silesia stays united under Wrocław until 1248); partitions
  // after those years stay unassigned rather than credit one branch with its cousins' lands.
  'Ducados piastas de Breslavia':[{territory:'Ducado de Wrocław',through:1296}],
  'Ducados piastas de Legnica y Jawor':[{territory:'Ducado de Wrocław',through:1247},{territory:'Ducado de Legnica',from:1248,through:1277}],
  'Ducados piastas de Świdnica-Jawor':[{territory:'Ducado de Wrocław',through:1247},{territory:'Ducado de Legnica',from:1248,through:1277},
    {territory:'Ducado de Jawor',from:1278,through:1290},{territory:'Ducado de Świdnica',from:1291,through:1301},{territory:'Ducado de Świdnica',from:1346,through:1368}],
  'Ducados piastas de Głogów-Żagań':[{territory:'Ducado de Wrocław',through:1250},{territory:'Ducado de Głogów',from:1251,through:1309}],
  'Ducados piastas de Opole-Racibórz':[{territory:'Ducado de Racibórz',through:1201},{territory:'Ducado de Opole',from:1202,through:1281}],
  // Opava is a Moravian province until Ottokar II grants it to his son Nicholas (1269; documented as duke from 1281).
  'Moravia y ducados de Opava':[{territory:'Moravia',through:1280},{territory:'Ducado de Opava',from:1281}],
  'Señorío de Jever bajo Rusia':[{territory:'Rusia'}],
  // The Piast duchies of Silesia keep one synthetic layer each on the common map; their dukes are recorded on
  // the duchy that held those lands in each period (Lower Silesia stays united under Wrocław until 1248).
  'Ducados piastas de Breslavia':[{territory:'Ducado de Wrocław'}],
  'Ducados piastas de Legnica y Jawor':[{territory:'Ducado de Wrocław',through:1247},{territory:'Ducado de Legnica',from:1248}],
  'Ducados piastas de Świdnica-Jawor':[{territory:'Ducado de Wrocław',through:1247},{territory:'Ducado de Legnica',from:1248,through:1277},
    {territory:'Ducado de Jawor',from:1278,through:1290},{territory:'Ducado de Świdnica',from:1291}],
  'Ducados piastas de Głogów-Żagań':[{territory:'Ducado de Wrocław',through:1250},{territory:'Ducado de Głogów',from:1251,through:1331},
    {territory:'Ducado de Żagań',from:1332}],
  'Ducados piastas de Opole-Racibórz':[{territory:'Ducado de Racibórz',through:1201},{territory:'Ducado de Opole',from:1202}],
  // Opava is a Moravian province until Ottokar II grants it to his son Nicholas (1269; documented as duke from 1281).
  'Moravia y ducados de Opava':[{territory:'Moravia',through:1280},{territory:'Ducado de Opava',from:1281}],
  // The genealogical base records the dukes of Schwerin under «Mecklemburgo».
  'Mecklemburgo-Schwerin':[{territory:'Mecklemburgo'}],
});
const phasesByTerritory = new Map();
for (const phase of review.assignments) if (!phase.governmentTerritories.length)
  for (const link of HOLDER_TERRITORIES[phase.identity] || [{territory:phase.identity}]) {
    if (!phasesByTerritory.has(link.territory)) phasesByTerritory.set(link.territory, []);
    phasesByTerritory.get(link.territory).push({phase, from:Math.max(phase.from, link.from ?? -Infinity),
      through:Math.min(phase.through, link.through ?? Infinity)});
  }

// Partitions and rival lines share a territory name: link only one sovereign
// line without a partial «ambito» (the outgoing and incoming holders of a
// succession year count as one line), never every duke of a divided duchy.
// A regent or administrator governs the cells only in years without any
// sovereign holder (Mecklenburg under imperial administration, 1729–1746).
let holders = null;
function linkedHolders(territory, year) {
  if (!holders) {
    holders = new Map();
    for (const person of PERSONAS) for (const government of gobiernosDe(person)) {
      if (!phasesByTerritory.has(government.territorio)) continue;
      if (!holders.has(government.territorio)) holders.set(government.territorio, []);
      holders.get(government.territorio).push({personId:person.id, government});
    }
  }
  const holding = kind => (holders.get(territory) || []).filter(({government}) => government.desde <= year
    && year <= government.hasta && authorityKind(government, year) === kind
    && government.condicion !== 'corregente' && !government.ambito);
  const sovereign = holding('sovereign');
  const active = sovereign.length ? sovereign : holding('delegated');
  const incoming = new Set(active.filter(({government}) => government.desde === year).map(h => h.personId));
  const outgoing = new Set(active.filter(({government}) => government.hasta === year && government.desde < year).map(h => h.personId));
  // A holder who succeeds and dies within the same year is one more link of
  // that succession (Louis VII of Hesse-Darmstadt in 1678), not a rival line.
  const transient = new Set(active.filter(({government}) => government.desde === year && government.hasta === year).map(h => h.personId));
  const lines = new Set(active.map(h => h.personId).filter(id => (!outgoing.has(id) || incoming.has(id)) && !transient.has(id)));
  if (lines.size > 1) return new Set();
  if (!lines.size && !transient.size) return outgoing.size === 1 ? outgoing : new Set();
  return new Set([...lines, ...transient, ...(incoming.size ? outgoing : [])]);
}

export function germanyCompletionJurisdictions(names, territory, year, personId) {
  const routed = routes.jurisdictions(names, territory, year, personId);
  // Zerbst's dated core is inside a layer that also contains other Anhalt
  // branches. Its explicit authority scope filters out Ballenstedt/Bernburg.
  if(territory==='Anhalt-Zerbst'&&year>=1742&&year<=1793
    &&['CHRISTIANANHALTZERBST','FRIEDRICHAUGUSTANHALT','JOHANNAELISAHOLST'].includes(personId))
    routed.push(...review.assignments.filter(phase=>['Anhalt','Anhalt-Zerbst'].includes(phase.identity)
      &&phase.from<=year&&year<=phase.through).map(phase=>phase.name));
  const linked = (phasesByTerritory.get(territory) || []).filter(link => link.from <= year && year <= link.through);
  if (linked.length && personId != null && linkedHolders(territory, year).has(personId))
    routed.push(...linked.map(link => link.phase.name));
  return archducalLingenJurisdictions([...new Set(routed)], territory, year, personId);
}
