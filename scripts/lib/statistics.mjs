// The figures of the Statistics page (/es/estadisticas, /en/statistics), taken from the same data as the Atlas.
import '../../src/features/public/tables/all.js';
import {PERSONAS} from '../../src/data/personas.js';
import {TERRITORIOS} from '../../src/data/territorios.js';
import {HISTORIAS} from '../../src/data/historias.js';
import {isNamedDynasty} from '../../src/data/dynastyNames.js';
import {HIJOS_POR_ID, listaAmantes, listaConyuges} from '../../src/domain/genealogy/relations.js';
import {territoriosDe} from '../../src/domain/genealogy/personAccessors.js';
import {listaReinados, reinadoEsEfectivo} from '../../src/domain/government/reigns.js';
import {coverageReport} from '../../src/evidence/claims.js';
import {CLAIM_FIELD_EN} from '../../src/evidence/claimFormat.js';
import {englishLabel} from '../../src/features/english/presentationLabels.js';
import {STATISTICS_META, STATISTICS_SLUG} from '../../src/features/public/statisticsRoutes.js';

const TOP = 10, RECORDS = 5;
const centuryOf = year => Math.ceil(year / 100);

// People joined by a relation, each couple once.
function couples(relationOf) {
  const ids = new Set(PERSONAS.map(person => person.id)), pairs = new Set();
  for (const person of PERSONAS) for (const other of relationOf(person)) if (ids.has(other)) pairs.add([person.id, other].sort().join('|'));
  return pairs.size;
}
function count(values) {
  const totals = new Map();
  for (const value of values) if (value != null) totals.set(value, (totals.get(value) || 0) + 1);
  return [...totals];
}
const ranking = values => count(values).sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0]), 'es')).slice(0, TOP);

function atlasStatistics() {
  const reigns = PERSONAS.flatMap(person => listaReinados(person).filter(reinadoEsEfectivo).map(reign => ({person, reign})));
  const dated = reigns.filter(({reign}) => Number.isFinite(reign.desde) && Number.isFinite(reign.hasta));
  const longest = dated.map(({person, reign}) => ({id: person.id, territory: reign.territorio, from: reign.desde, to: reign.hasta, years: reign.hasta - reign.desde}))
    .sort((a, b) => b.years - a.years || a.from - b.from);
  const once = new Set();
  const children = PERSONAS.map(person => ({id: person.id, total: (HIJOS_POR_ID[person.id] || []).length})).sort((a, b) => b.total - a.total || a.id.localeCompare(b.id));
  const coverage = coverageReport(PERSONAS, TERRITORIOS, HISTORIAS);
  return {
    people: PERSONAS.length,
    dynasties: count(PERSONAS.map(person => person.dinastia).filter(isNamedDynasty)).length,
    territories: Object.keys(TERRITORIOS).length,
    marriages: couples(listaConyuges),
    lovers: couples(listaAmantes),
    rulers: new Set(reigns.map(({person}) => person.id)).size,
    // By birth or, without it, by death.
    centuries: count(PERSONAS.map(person => Number.isFinite(person.nac) ? centuryOf(person.nac) : Number.isFinite(person.muer) ? centuryOf(person.muer) : null)).sort((a, b) => a[0] - b[0]),
    houses: ranking(PERSONAS.map(person => person.dinastia).filter(isNamedDynasty)),
    lands: ranking(PERSONAS.flatMap(person => [...new Set(territoriosDe(person))]).filter(name => TERRITORIOS[name])),
    // One entry per ruler: a composite monarchy would fill the list with one person.
    longest: longest.filter(({id}) => !once.has(id) && once.add(id)).slice(0, RECORDS),
    children: children.slice(0, RECORDS),
    coverage: {
      claims: coverage.total, sourced: coverage.sourced,
      uncertain: coverage.totals.approximate + coverage.totals.disputed + coverage.totals.inferred,
      withoutParents: coverage.withoutParents, incompleteDates: coverage.incompleteDates, territoryGaps: coverage.territoryGaps,
      fields: Object.entries(coverage.byField).map(([field, {sourced, total}]) => [field, sourced, total]).sort((a, b) => b[2] - a[2]),
    },
  };
}

// The data of the page in one language: names and addresses come from the catalogues of that language.
const byKey = items => new Map(items.map(item => [item.id || item.key || item.nombre, item]));
let figures;
export function statisticsPageData(locale, catalogues) {
  const statistics = figures ??= atlasStatistics(), {coverage} = statistics, en = locale === 'en';
  const persons = byKey(catalogues.people), dynasties = byKey(catalogues.dynasties), territories = byKey(catalogues.territories);
  const link = (map, key, folder) => {
    const item = map.get(key);
    if (!item) throw Error(`Estadísticas: falta ${key}`);
    return {name: item.nombre, path: item.path || `/es/${folder}/${item.slug}`};
  };
  return {
    ...statistics, nombre: STATISTICS_META[locale].heading, slug: STATISTICS_SLUG[locale],
    houses: statistics.houses.map(([key, total]) => ({...link(dynasties, key, 'dinastia'), total})),
    lands: statistics.lands.map(([key, total]) => ({...link(territories, key, 'territorio'), total})),
    longest: statistics.longest.map(({id, territory, ...reign}) => ({...link(persons, id, 'persona'), ...reign, territory: en ? territories.get(territory)?.nombre || englishLabel(territory) : territory})),
    children: statistics.children.map(({id, total}) => ({...link(persons, id, 'persona'), total})),
    coverage: {...coverage, fields: coverage.fields.map(([field, sourced, total]) => ({name: en ? CLAIM_FIELD_EN[field] : field, sourced, total}))},
  };
}
