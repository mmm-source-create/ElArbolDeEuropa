// V13 · The branches of a house. A branch starts in one or more people (`raices`); everyone who descends from
// them in the male line belongs to it, until another branch starts lower down. `miembros` places the people whose
// father is not in the database, and `soberanos` adds rulers whose own page is that of another house.
import {HOUSE_MAPS} from './animatedHouses.js';
import {armsGallery} from '../../content/dinastias/armasGalerias.js';
import {canonicalDynasty} from '../../data/dynastyAliases.js';
import {slugPublico} from '../people/personLabels.js';
import {gobiernosDe} from './personAccessors.js';

// A regent, a delegate, a rival or the holder of an empty title does not hold the land.
const WITHOUT_CONTROL = new Set(['titular', 'pretensión', 'rival', 'regencia', 'gobierno delegado']);
export const effectiveGovernments = person => gobiernosDe(person).filter(g => !WITHOUT_CONTROL.has(g.condicion));

export function lineageMembers(profile, personas) {
  const houses = new Set(profile.linaje);
  const guests = new Set(profile.ramas.flatMap(branch => branch.soberanos || []));
  return personas.filter(p => houses.has(canonicalDynasty(p.dinastia)) || guests.has(p.id));
}

export function branchByPerson(profile, personas) {
  const byId = new Map(personas.map(p => [p.id, p]));
  const roots = new Map(profile.ramas.flatMap(branch => [...branch.raices, ...(branch.miembros || []), ...(branch.soberanos || [])].map(id => [id, branch.id])));
  const found = new Map();
  for (const person of lineageMembers(profile, personas)) {
    const seen = new Set();
    for (let current = person; current && !seen.has(current.id); current = byId.get(current.padre)) {
      seen.add(current.id);
      if (roots.has(current.id)) { found.set(person.id, roots.get(current.id)); break; }
    }
  }
  return found;
}

// Every branch with its rulers and its years: those of the profile and, when it gives none, those of its people.
export function branchSummaries(profile, personas) {
  const branchOf = branchByPerson(profile, personas), members = lineageMembers(profile, personas);
  return profile.ramas.map(branch => {
    const people = members.filter(p => branchOf.get(p.id) === branch.id);
    const rulers = people.map(person => ({person, governments: effectiveGovernments(person)})).filter(r => r.governments.length)
      .map(({person, governments}) => ({id: person.id, desde: Math.min(...governments.map(g => g.desde)), hasta: Math.max(...governments.map(g => g.hasta))}))
      .sort((a, b) => a.desde - b.desde || a.hasta - b.hasta);
    const years = [...people.flatMap(p => [p.nac, p.muer]), ...rulers.flatMap(r => [r.desde, r.hasta])].filter(Number.isFinite);
    // The house whose page lists these people, when it is not the one of the profile.
    const otra = people.map(p => canonicalDynasty(p.dinastia)).find(house => house !== profile.casa);
    return {id: branch.id, total: people.length, ...(otra ? {otra} : {}), gobernantes: rulers,
      inicio: branch.desde ?? Math.min(...(rulers.length ? rulers.map(r => r.desde) : years)), fin: branch.hasta ?? Math.max(...years)};
  });
}

// The lands of the house in one year, by branch and ruler.
export function landsIn(profile, personas, year) {
  const branchOf = branchByPerson(profile, personas), members = lineageMembers(profile, personas);
  return profile.ramas.map(branch => ({rama: branch.id, gobernantes: members.filter(p => branchOf.get(p.id) === branch.id)
    .map(p => ({id: p.id, territorios: [...new Set(effectiveGovernments(p).filter(g => g.desde <= year && g.hasta >= year).map(g => g.territorio))]}))
    .filter(ruler => ruler.territorios.length)})).filter(branch => branch.gobernantes.length);
}

// The common map covers these years.
export const mapYears = profile => profile.cortes.filter(year => year >= 1200 && year <= 1815);

export function auditDynastyProfile(profile, personas) {
  const issues = [], ids = new Set(personas.map(p => p.id)), add = message => issues.push(`${profile.casa}: ${message}`);
  const known = list => { for (const id of list) if (!ids.has(id)) add(`persona inexistente ${id}`); };
  known([...(profile.fundador ? [profile.fundador.id] : []), ...(profile.matrimonios || []).flatMap(m => m.personas), ...(profile.conEnlace || []), ...profile.ramas.flatMap(b => [...b.raices, ...(b.miembros || []), ...(b.soberanos || [])])]);
  const branchIds = profile.ramas.map(b => b.id), seen = new Set();
  if (new Set(branchIds).size !== branchIds.length) add('rama repetida');
  // A branch comes after the one it leaves, so the tree has no cycles.
  for (const branch of profile.ramas) { if (branch.de && !seen.has(branch.de)) add(`la rama ${branch.id} sale de ${branch.de}, que no va antes`); seen.add(branch.id); }
  const branchOf = branchByPerson(profile, personas);
  for (const person of lineageMembers(profile, personas)) if (!branchOf.has(person.id)) add(`${person.id} no tiene rama`);
  for (const year of profile.cortes) if (!landsIn(profile, personas, year).length) add(`sin tierras en ${year}`);
  return issues;
}

// The profile in one language, with the people as page references. A house may have only its branches and
// lands: then it keeps the short texts, and `capitulos` is missing here too.
export function buildDynastyProfile(profile, personas, ref) {
  const members = branchByPerson(profile, personas);
  const people = new Map(personas.map(p => [p.id, p]));
  const branchRuler = entry => {
    if (!HOUSE_MAPS[profile.casa]) return ruler(entry);
    const mandatos = effectiveGovernments(people.get(entry.id)).map(({desde,hasta,territorio}) => ({desde,hasta,territorio}));
    return {...ruler(entry), mandatos};
  };
  const summaries = new Map(branchSummaries(profile, personas).map(s => [s.id, s]));
  const ruler = ({id, ...rest}) => ({persona: ref(id), ...rest});
  return {
    ...(profile.capitulos ? {
      fundador: {persona: ref(profile.fundador.id), texto: profile.fundador.texto},
      capitulos: profile.capitulos.map(({id, periodo, titulo, texto}) => ({id, periodo, titulo, texto})),
      matrimonios: profile.matrimonios.map(({anio, personas: couple, texto}) => ({anio, personas: couple.map(ref), texto})),
      cronologia: profile.cronologia.map(({anio, texto}) => ({anio, texto})),
    } : {}),
    ...(profile.armas ? {armas: armsGallery(profile.armas)} : {}),
    ramas: profile.ramas.map(({id, nombre, desde, hasta, de, casa, texto}) => {
      const {total, otra, gobernantes, inicio, fin} = summaries.get(id);
      return {id, nombre, desde, hasta, de, casa, texto, total, otra, inicio, fin, miembros: [...members].filter(([,branch]) => branch === id).map(([person]) => person), gobernantes: gobernantes.map(branchRuler)};
    }),
    cortes: profile.cortes.map(anio => ({anio, ramas: landsIn(profile, personas, anio).map(b => ({rama: b.rama, gobernantes: b.gobernantes.map(ruler)}))})),
    mapa: {archivo: `/dinastias-mapa/${slugPublico(profile.casa)}.json`, anios: mapYears(profile), maximo: profile.maximo},
  };
}

// The same data in English: `person` turns a page reference into its English card and `term` names a place.
export function englishDynastyProfile(data, profile, person, term, housePath) {
  const ruler = r => ({...r, persona: person(r.persona), ...(r.mandatos ? {
    mandatos: r.mandatos.map(({territorio:key, ...dates}) => ({...dates, territorio:{key, name:term(key)}}))
  } : {}), ...(r.territorios ? {territorios: r.territorios.map(key => ({key, name: term(key)}))} : {})});
  return {
    ...(data.capitulos ? {
      fundador: {persona: person(data.fundador.persona), texto: profile.fundador.text},
      capitulos: profile.capitulos.map(({id, periodo, period, title, text}) => ({id, periodo: period || periodo, titulo: title, texto: text})),
      matrimonios: data.matrimonios.map((marriage, i) => ({...marriage, personas: marriage.personas.map(person), texto: profile.matrimonios[i].text})),
      cronologia: profile.cronologia.map(({anio, text}) => ({anio, texto: text})),
    } : {}),
    ...(profile.armas ? {armas: armsGallery(profile.armas, 'en')} : {}),
    ramas: data.ramas.map((branch, i) => ({...branch, nombre: profile.ramas[i].name, texto: profile.ramas[i].text, gobernantes: branch.gobernantes.map(ruler), ...(branch.otra ? {ruta: housePath(branch.otra)} : {})})),
    cortes: data.cortes.map(cut => ({...cut, ramas: cut.ramas.map(branch => ({...branch, gobernantes: branch.gobernantes.map(ruler)}))})),
    mapa: data.mapa,
  };
}
