import {gobiernoEfectivo} from '../../../domain/government/effectiveGovernment.js';
import {isNamedDynasty} from '../../../data/dynastyNames.js';

// The maps are taken every ten years, from 1205 to 1800.
export const FIRST_MAP = 1205, LAST_MAP = 1800;
export const mapYear = year => year < FIRST_MAP ? null : year < 1210 ? FIRST_MAP : Math.min(LAST_MAP, Math.floor(year / 10) * 10);

const regency = g => g.clase === 'regencia';
// The records of the territory itself; a grouping or a composite entity has no line of its own.
export function ownRulers(governments, name) {
  return governments.filter(g => g.territorio === name && gobiernoEfectivo(g) && !regency(g)).sort((a, b) => a.desde - b.desde || a.hasta - b.hasta);
}

// Consecutive rulers of one house make one stretch. A later ruler starts where the last one ends.
export function houseStrip(rulers) {
  const strip = [];
  let end = -Infinity;
  for (const g of rulers) {
    const from = Math.max(g.desde, end), house = g.persona.dinastia;
    if (g.hasta <= end) continue;
    const last = strip.at(-1);
    if (last && last.casa === house && from <= last.hasta + 1) last.hasta = g.hasta;
    else strip.push({desde: from, hasta: g.hasta, casa: house, nombre: isNamedDynasty(house) ? g.englishDynasty || house : null});
    end = g.hasta;
  }
  return strip;
}

// Who governed in a year: one entry per person, with the territories of the group they held.
export function rulersIn(governments, year, name, limit = 3) {
  const effective = governments.filter(g => gobiernoEfectivo(g, year) && g.desde <= year && g.hasta >= year);
  // In a year of change the person who arrives is shown, not the one who leaves.
  const current = effective.filter(g => g.hasta > year || g.desde === g.hasta);
  const seated = current.length ? current : effective;
  const own = seated.filter(g => g.territorio === name);
  const people = new Map();
  for (const g of (own.length ? own : seated)) {
    const entry = people.get(g.persona.id) || {...g, territorios: []};
    entry.territorios.push(g.englishTerritory || g.territorio);
    people.set(g.persona.id, entry);
  }
  const list = [...people.values()].sort((a, b) => regency(a) - regency(b) || new Set(b.territorios).size - new Set(a.territorios).size || a.desde - b.desde);
  return {shown: list.slice(0, limit).map(g => ({...g, territorios: [...new Set(g.territorios)], propio: own.length > 0})), more: Math.max(0, list.length - limit)};
}

export function timelineOf({gobiernos = [], mapas, situacion}, name) {
  const own = ownRulers(gobiernos, name), effective = gobiernos.filter(g => gobiernoEfectivo(g));
  const cuts = mapas?.cortes || [];
  const starts = own.map(g => g.desde);
  const stops = [...new Set([...cuts, ...starts])].sort((a, b) => a - b);
  if (stops.length < 2) return null;
  const lines = own.length ? own : effective;
  const from = Math.min(stops[0], ...lines.map(g => g.desde)), to = Math.max(stops.at(-1), ...lines.map(g => g.hasta));
  if (to - from < 5) return null;
  const start = Math.min(to, Math.max(from, situacion?.anio ?? own[0].desde));
  return {from, to, stops, start, strip: houseStrip(own)};
}

export function axisYears(from, to) {
  const span = to - from, step = span > 350 ? 100 : span > 160 ? 50 : span > 70 ? 25 : 10, years = [];
  for (let year = Math.ceil(from / step) * step; year <= to; year += step) years.push(year);
  return years;
}
