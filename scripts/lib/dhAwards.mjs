// Data of the page for DH Awards voters (/en/dh-awards, /es/dh-awards), taken from the same base as the Atlas.
import {PERSONAS} from '../../src/data/personas.js';
import {DH_GENERATIONS, DH_LINE, DH_META, DH_SLUG} from '../../src/features/public/dhAwards.js';

const byId = new Map(PERSONAS.map(person => [person.id, person]));

// The ancestors of a person in one generation, one entry per place in the pedigree.
export function ancestorPlaces(id, generation) {
  let row = [id];
  for (let i = 0; i < generation; i++) row = row.flatMap(key => [byId.get(key)?.padre, byId.get(key)?.madre]).filter(key => byId.has(key));
  return row;
}

export function dhPageData(locale, people, statistics) {
  const records = new Map(people.map(person => [person.id, person]));
  const entry = id => {
    const record = records.get(id), person = byId.get(id);
    if (!record || !person) throw Error(`DH Awards: falta ${id}`);
    return {id, name: record.nombre, path: record.path || `/es/persona/${record.slug}`, born: person.nac, died: person.muer};
  };
  const places = ancestorPlaces('CARLOS2ESP', DH_GENERATIONS);
  const {coverage} = statistics;
  return {
    nombre: DH_META[locale].heading, slug: DH_SLUG[locale],
    line: DH_LINE.map(({id, wife, tie}) => ({...entry(id), ...(wife ? {wife: entry(wife), tie} : {})})),
    places: places.length, ancestors: new Set(places).size,
    people: statistics.people, dynasties: statistics.dynasties, territories: statistics.territories,
    sourced: coverage.sourced, claims: coverage.claims,
  };
}
