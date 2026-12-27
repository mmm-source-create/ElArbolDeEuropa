// Data of the home page taken from the records of the Atlas: who reigned in each year of the time line, the houses
// and sovereigns of twelve kingdoms from 1200 to 1800, and a line of parents and children. Used by generate-home.mjs.
import {PERSONAS} from '../../src/data/personas.js';
import {IMAGENES_PERSONAS} from '../../src/data/imagenesPersonas.js';
import {listaReinados, reinadoEsEfectivo} from '../../src/domain/government/reigns.js';
import {ACCENTS} from '../../src/domain/genealogy/dynastyColors.js';

export const CHART_FROM = 1200, CHART_TO = 1800;
export const KINGDOMS = ['Castilla', 'Aragón', 'Portugal', 'Francia', 'Inglaterra', 'Escocia', 'Alemania', 'Bohemia', 'Hungría', 'Polonia', 'Dinamarca', 'Suecia'];
// Territories offered for the ten portraits of a year, in this order.
const PRIORITY = ['Portugal', 'Castilla', 'Aragón', 'Francia', 'Inglaterra', 'Gran Bretaña', 'Alemania', 'Dinamarca', 'Polonia', 'Hungría', 'Bohemia', 'Suecia', 'Escocia', 'Rusia', 'Navarra', 'Nápoles', 'Prusia', 'Chipre', 'Bulgaria', 'Serbia', 'Noruega', 'Kartli'];
// A year in which one reign ends and another begins, or two people reign together: who stands for that year.
const CHOSEN = {
  '1500 Castilla': 'ISAB1CAST', '1556 Alemania': 'CARLOS5', '1556 Inglaterra': 'MARIA1ING',
  '1648 Bohemia': 'FERN3HRE', '1648 Hungría': 'FERN3HRE',
};
// Husbands who reigned by right of their wives: the queen is the one shown.
const CONSORTS = new Set(['FERN2ARAG Castilla 1474', 'FEL2ESP Inglaterra 1554']);
const CLASSES = new Set(['reinado', 'imperio', 'zarato', 'gran_principado']);
const NO_HOUSE = 'Sin casa identificada';

// From Isabella I of Castile to Marie Antoinette: each person is the father or mother of the next.
export const LINE = ['ISAB1CAST', 'JUANA1CAST', 'CARLOS5', 'FEL2ESP', 'FEL3ESP', 'ANAAUSTRIAFRA', 'FELIPE1ORLEANS', 'ISABELCARLOTAORL', 'FRAN1HRE', 'MARIAANTONIETA'];

const reigns = new Map();
for (const person of PERSONAS) for (const r of listaReinados(person)) {
  if (!CLASSES.has(r.clase) || !reinadoEsEfectivo(r) || CONSORTS.has(`${person.id} ${r.territorio} ${r.desde}`)) continue;
  if (!reigns.has(r.territorio)) reigns.set(r.territorio, []);
  reigns.get(r.territorio).push({id: person.id, house: person.dinastia || NO_HOUSE, from: r.desde, to: r.hasta, sole: r.condicion === 'efectivo'});
}
for (const list of reigns.values()) list.sort((a, b) => a.from - b.from || a.to - b.to);
const reignsOf = territory => [...(reigns.get(territory) || []), ...(territory === 'Inglaterra' ? reigns.get('Gran Bretaña') || [] : [])];
const latest = list => list.reduce((best, r) => r.from > best.from || (r.from === best.from && r.to > best.to) ? r : best);

// The whole time a person held a territory, joining reigns that follow or overlap each other.
function span(list, reign) {
  let {from, to} = reign, grown = true;
  while (grown) {
    grown = false;
    for (const r of list) if (r.id === reign.id && r.from <= to + 1 && r.to >= from - 1 && (r.from < from || r.to > to)) {
      from = Math.min(from, r.from); to = Math.max(to, r.to); grown = true;
    }
  }
  return {from, to};
}

// Up to ten different sovereigns of a year, each with a portrait: [{id, territory, from, to}].
export function sovereignsOf(year, size = 10) {
  const found = new Map();
  for (const territory of PRIORITY) {
    const list = reigns.get(territory) || [], active = list.filter(r => r.from <= year && year <= r.to);
    if (!active.length || found.size === size) continue;
    const reign = active.find(r => r.id === CHOSEN[`${year} ${territory}`]) || latest(active);
    if (IMAGENES_PERSONAS[reign.id] && !found.has(reign.id)) found.set(reign.id, {id: reign.id, territory, ...span(list, reign)});
  }
  return [...found.values()];
}

// Who is shown for a kingdom in a year. The last to begin, unless an older reign really overlaps it (co-regents and
// heirs crowned in life). Joanna I kept the title until 1555, but her son Charles reigned from 1516.
function rulerAt(list, year) {
  const active = list.filter(r => r.from <= year && year <= r.to && !(r.id === 'JUANA1CAST' && year >= 1516));
  if (!active.length) return null;
  const sole = active.some(r => r.sole) ? active.filter(r => r.sole) : active, last = latest(sole);
  return [...sole].sort((a, b) => a.from - b.from).find(r => r.from < last.from && r.to > last.from + 1) || last;
}

// Toned down so that twelve rows of colour read as one drawing; the page then mixes them with its background.
function softened(hex = '#8a8272') {
  const rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)), grey = .3 * rgb[0] + .59 * rgb[1] + .11 * rgb[2];
  return `#${rgb.map(value => Math.round(value * .72 + grey * .28).toString(16).padStart(2, '0')).join('')}`;
}

// Rows of the chart: sovereigns [from, to, id] and houses [from, to, name, colour], year by year.
export function kingdomRows() {
  return KINGDOMS.map(kingdom => {
    const list = reignsOf(kingdom), rulers = [], houses = [];
    const extend = (rows, year, key, ...rest) => {
      const previous = rows.at(-1);
      if (previous && previous[1] === year - 1 && previous[2] === key) previous[1] = year;
      else rows.push([year, year, key, ...rest]);
    };
    for (let year = CHART_FROM; year <= CHART_TO; year++) {
      const ruler = rulerAt(list, year);
      if (!ruler) continue;
      extend(rulers, year, ruler.id);
      if (ruler.house !== NO_HOUSE) extend(houses, year, ruler.house, softened(ACCENTS[ruler.house]));
    }
    return {kingdom, rulers, houses};
  });
}
