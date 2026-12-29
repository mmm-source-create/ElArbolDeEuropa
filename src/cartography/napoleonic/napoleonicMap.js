// 6.10.0 · The Atlas of 1801–1815.
// The reviewed regional layers end in 1800. For 1801–1815 every cell starts
// from what the map shows in 1800 and changes only through a dated transfer
// with its source (treaty, annexation decree or reference work). A cell
// without a transfer keeps its 1800 authority; that continuity is stated in the
// inspector, never presented as a new finding.
// The annual map shows the situation at the end of each year: a change that
// took effect during a year is drawn from that year on.
import {PERSONAS} from '../../data/personas.js';
import {reviewedEuropeMosaicAt} from '../reviewedEuropeMosaic.js';
import {NAPOLEONIC_POLITIES} from './polities1815.js';
import {NAPOLEONIC_TRANSFERS} from './transfers1815.js';
import {TRANSFER_DATES, undatedReason} from './dates1815.js';
import {civilDay, civilDate, civilRange} from '../../domain/time/dayModel.js';

export const NAPOLEONIC_BASE_YEAR = 1800;
export const NAPOLEONIC_RANGE = Object.freeze({from: 1801, through: 1815});
export const isNapoleonicYear = year => Number.isInteger(year)
  && year >= NAPOLEONIC_RANGE.from && year <= NAPOLEONIC_RANGE.through;

import {CONTINUITY_NOTE, CONTINUITY_NOTE_EN} from './notes.js';
export {CONTINUITY_NOTE, CONTINUITY_NOTE_EN};

const polity = id => {
  const entry = NAPOLEONIC_POLITIES[id];
  if (!entry) throw new Error(`Unknown 1801–1815 polity: ${id}`);
  return entry;
};

// What the 1800 map says about one cell: its labels, its reviewed layers
// (named before the first « · ») and the territories of its governments.
function describeBaseCell(id, layers) {
  return {
    layers,
    label: [...new Set(layers.map(layer => layer.politicalLabel || layer.displayName || layer.name))].join(' / '),
    members: new Set(layers.flatMap(layer => (layer.scopes || [{name: layer.name, ids: [id]}])
      .filter(scope => scope.ids.includes(id)).map(scope => scope.name.split(' · ')[0]))),
    territories: new Set(layers.flatMap(layer => (layer.candidates || [])
      .filter(candidate => candidate.ids?.has?.(id)).map(candidate => candidate.territory))),
  };
}

function selects(selector, id, cell) {
  if (selector.ids?.includes(id)) return true;
  if (selector.labels?.includes(cell.label)) return true;
  if (selector.members?.some(name => cell.members.has(name))) return true;
  if (selector.territories?.some(name => cell.territories.has(name))) return true;
  return false;
}

// 6.11.0: each transfer starts on a day. A dated transfer starts on its day;
// one known to the month, on the last day of that month; one known only to its
// year, on 31 December, the day the annual map shows. Before that last day the
// cell is imprecise (`window`). A temporary transfer ends on 31 December of
// `through`.
const yearEnd = year => civilRange(String(year)).last;
const civilYear = day => Number(civilDate(day).slice(0, 4));
export function transferWindow(transfer) {
  const date = TRANSFER_DATES[transfer.id];
  const range = date ? civilRange(date.on.length === 10 ? null : date.on) : civilRange(String(transfer.from));
  const day = date?.on.length === 10 ? civilDay(date.on) : null;
  const first = day ?? range.first, start = day ?? range.last;
  return {first, start, end: transfer.through ? yearEnd(transfer.through) : yearEnd(NAPOLEONIC_RANGE.through),
    date: date || null, reason: date ? null : undatedReason(transfer.id)};
}

// Transfers apply in the order of their start day; a later transfer replaces an
// earlier one. A transfer may select the cells another polity holds that day.
function buildOwnership(cells) {
  const history = new Map();
  const ownerOnDay = (id, day) => {
    const entries = history.get(id) || [];
    for (let i = entries.length - 1; i >= 0; i--) {
      const entry = entries[i];
      if (entry.start <= day && day <= entry.end) return entry;
    }
    return null;
  };
  const ordered = NAPOLEONIC_TRANSFERS.map((transfer, index) => ({transfer, index, ...transferWindow(transfer)}))
    .sort((a, b) => a.start - b.start || a.index - b.index);
  for (const {transfer, first, start, end} of ordered) {
    polity(transfer.polity);
    const selector = transfer.select;
    for (const [id, cell] of cells) {
      if (transfer.except?.includes(id)) continue;
      // Explicit cells always move. Otherwise a cell still in its 1800 state
      // is chosen by its 1800 description, and a transferred cell by its polity.
      const previous = ownerOnDay(id, start);
      const matches = Boolean(selector.ids?.includes(id))
        || (previous ? Boolean(selector.polities?.includes(previous.polity)) : selects(selector, id, cell));
      if (!matches) continue;
      if (!history.has(id)) history.set(id, []);
      history.get(id).push({first, start, end, from: transfer.from, through: transfer.through ?? null,
        polity: transfer.polity, transfer});
    }
  }
  // The annual map: the situation on 31 December.
  const ownerAt = (id, year) => ownerOnDay(id, yearEnd(year));
  // A day is imprecise for a cell when a transfer of that cell may already have
  // happened but is drawn only from a later day.
  const impreciseOnDay = (id, day) => (history.get(id) || []).some(entry => entry.first <= day && day < entry.start);
  return {history, ownerAt, ownerOnDay, impreciseOnDay};
}

const baseCache = new WeakMap();
// The 1800 mosaic of the given map data with the full list of people.
export function napoleonicBase(data) {
  if (!data) return null;
  if (!baseCache.has(data)) {
    const mosaic = reviewedEuropeMosaicAt(data, NAPOLEONIC_BASE_YEAR, PERSONAS);
    const cells = new Map();
    for (const [id, layers] of mosaic.byLocation) if (layers.length) cells.set(id, describeBaseCell(id, layers));
    // A polity that existed in 1800 is drawn with the layers of its named cell
    // and governs the territories of every 1800 cell with the same label.
    const states = new Map();
    for (const [id, entry] of Object.entries(NAPOLEONIC_POLITIES)) {
      if (!entry.base) continue;
      const cell = cells.get(entry.base);
      if (!cell) throw new Error(`1801–1815 polity ${id}: base cell ${entry.base} is not on the 1800 map`);
      const territories = new Set();
      for (const other of cells.values()) if (other.label === cell.label) other.territories.forEach(name => territories.add(name));
      // 7.0.1: a polity may keep the drawing of its base cell but govern fewer territories.
      states.set(id, {label: cell.label, layers: cell.layers, territories: entry.territories || [...territories]});
    }
    for (const transfer of NAPOLEONIC_TRANSFERS) for (const id of [...(transfer.select.ids || []), ...(transfer.except || [])])
      if (!cells.has(id)) throw new Error(`1801–1815 transfer ${transfer.id}: cell ${id} is not on the 1800 map`);
    // 7.14.0: a territory divided between two 1800 states (Silesia, Prussian and Austrian)
    // follows a transferred cell only if the cell itself belonged to it in 1800.
    const holders = new Map();
    for (const [id, state] of states) for (const name of state.territories) holders.set(name, (holders.get(name) || 0) + 1);
    // Tyrol was Bavarian from 1806 and Austrian again from 1814, while Salzburg went the other way: it is also told by the cell.
    const shared = new Set([...[...holders].filter(([, count]) => count > 1).map(([name]) => name), 'Tirol']);
    baseCache.set(data, {cells, states, shared, ...buildOwnership(cells), years: new Map()});
  }
  return baseCache.get(data);
}

// The authority of one cell in a year: a dated transfer or 1800 continuity.
export function napoleonicCellAt(data, id, year, day = null) {
  const base = napoleonicBase(data);
  if (!base || !isNapoleonicYear(year)) return null;
  const cell = base.cells.get(id);
  if (!cell) return null;
  const owner = Number.isInteger(day) && civilYear(day) === year ? base.ownerOnDay(id, day) : base.ownerAt(id, year);
  return owner ? {kind: 'transfer', polity: polity(owner.polity), polityId: owner.polity, transfer: owner.transfer, cell}
    : {kind: 'continuity', cell};
}

const labelOf = (base, id) => polity(id).label || base.states.get(id)?.label || id;
const territoriesOf = (base, id) => base.states.get(id)?.territories || polity(id).territories || [];

// The transfer's sources and, first, the source of its date.
function sourcesOf(transfer) {
  const date = transfer ? TRANSFER_DATES[transfer.id] : null;
  return [...new Map([...(date ? [date.source] : []), ...(transfer?.sources || [])].map(source => [source.url, source])).values()];
}

function polityLayer(base, id, year) {
  const entry = polity(id);
  const overlord = entry.overlord ? {...polity(entry.overlord), label: labelOf(base, entry.overlord)} : null;
  const ids = [];
  return {
    key: `napoleonic\u0000${id}`, name: entry.label, entityId: `napoleonic:${id}`, displayName: entry.label,
    corridor: 'Atlas 1801–1815', politicalLabel: entry.label, politicalGroup: `napoleonic-${id}`,
    mosaicColor: entry.color, baseColor: entry.color, ownerColor: null,
    markColor: overlord ? overlord.color : null,
    tributaryRelation: entry.kind === 'dependency' ? {id: `napoleonic-${id}`, type: 'dependencia',
      overlord: overlord?.label, subject: entry.label, preservePolityColor: true} : null,
    crownRelation: null, institution: null, confederation: null, approximate: false,
    scopes: [{name: entry.label, ids, condition: entry.kind === 'disputed' ? 'control disputado' : null}],
    candidates: [], ids, year, napoleonic: true, polityId: id,
    note: entry.note, sources: entry.sources || [], transfersById: new Map(),
  };
}

// The panorama of a year of 1801–1815, cell by cell: its 31 December.
export function napoleonicMosaicAt(data, year) {
  if (!isNapoleonicYear(year)) return null;
  return napoleonicMosaicOnDay(data, yearEnd(year));
}

// 6.11.0: the panorama of any day of 1801–1815 (a civil day number).
export function napoleonicMosaicOnDay(data, day) {
  const base = napoleonicBase(data);
  if (!base || !Number.isInteger(day)) return null;
  const year = civilYear(day);
  if (!isNapoleonicYear(year)) return null;
  const key = `day:${day}`;
  if (base.years.has(key)) return base.years.get(key);
  const byLocation = new Map(), layers = new Map();
  for (const [id, cell] of base.cells) {
    const owner = base.ownerOnDay(id, day);
    if (!owner) {
      byLocation.set(id, cell.layers);
      for (const layer of cell.layers) layers.set(layer.key || layer.name, layer);
      continue;
    }
    const state = base.states.get(owner.polity);
    if (state) {
      byLocation.set(id, state.layers);
      for (const layer of state.layers) layers.set(layer.key || layer.name, layer);
      continue;
    }
    if (!layers.has(`napoleonic\u0000${owner.polity}`)) layers.set(`napoleonic\u0000${owner.polity}`, polityLayer(base, owner.polity, year));
    const layer = layers.get(`napoleonic\u0000${owner.polity}`);
    layer.ids.push(id);
    layer.transfersById.set(id, owner.transfer);
    byLocation.set(id, [layer]);
  }
  const list = [...layers.values()];
  const mosaic = {year, day, layers: list, byLocation,
    overlapCount: [...byLocation.values()].filter(matches => matches.length > 1).length,
    reviewedLayerCount: list.length, approximateLayerCount: 0, approximateLocationCount: 0,
    impreciseIds: [...base.cells.keys()].filter(id => base.impreciseOnDay(id, day))};
  base.years.set(key, mosaic);
  return mosaic;
}

// Cells of a government's territory in a year of 1801–1815: the polities that
// name the territory and, without a transfer, the 1800 cells of that territory.
export function napoleonicCellsForTerritory(data, territory, year, day = null, personId = null) {
  const base = napoleonicBase(data);
  if (!base || !isNapoleonicYear(year) || !territory) return [];
  const on = Number.isInteger(day) && civilYear(day) === year ? day : yearEnd(year);
  const key = `territories:${on}`;
  if (!base.years.has(key)) {
    const index = new Map();
    const add = (name, id) => { if (!index.has(name)) index.set(name, []); index.get(name).push(id); };
    for (const [id, cell] of base.cells) {
      const owner = base.ownerOnDay(id, on);
      // 7.0.1: a 1800 cell without territories is governed as the state of its label.
      const names = owner ? territoriesOf(base, owner.polity).filter(name => !base.shared.has(name) || cell.territories.has(name))
        : cell.territories.size ? [...cell.territories] : labelTerritories(base, cell.label);
      const state = owner ? owner.polity : stateWithLabel(base, cell.label);
      for (const name of new Set(names)) {
        add(name, id);
        if (base.shared.has(name) && state) add(`${name}@${state}`, id);
      }
    }
    base.years.set(key, index);
  }
  const index = base.years.get(key);
  // 7.14.0: a ruler of a divided territory (the Habsburg or the Prussian part of Silesia)
  // governs only the cells of the state he rules through his other titles.
  if (base.shared.has(territory) && personId) {
    const others = new Set(gobiernosActivos(personId, year).filter(name => name !== territory));
    const states = Object.keys(NAPOLEONIC_POLITIES).filter(id => territoriesOf(base, id).some(name => others.has(name)));
    if (states.length) return [...new Set(states.flatMap(id => index.get(`${territory}@${id}`) || []))];
  }
  return [...(index.get(territory) || [])];
}

function stateWithLabel(base, label) {
  // A frontier cell carries the labels of both its states.
  const names = [label, ...label.split(' / ')];
  for (const name of names) for (const [id, state] of base.states) if (state.label === name) return id;
  return null;
}

function gobiernosActivos(personId, year) {
  const person = PERSONAS.find(p => p.id === personId);
  return (person?.gobiernos || []).filter(g => g.desde <= year && year <= g.hasta).map(g => g.territorio);
}

function labelTerritories(base, label) {
  for (const [id, state] of base.states) if (state.label === label && polity(id).territories) return state.territories;
  return [];
}

// Evidence of each cell for the inspector: the transfer that placed it, or
// the continuity of 1800.
export function napoleonicScopesFor(data, ids, year, day = null) {
  const groups = new Map();
  for (const id of ids) {
    const state = napoleonicCellAt(data, id, year, day);
    if (!state) continue;
    const key = state.kind === 'transfer' ? `t:${state.transfer.id}` : 'continuity';
    if (!groups.has(key)) groups.set(key, state.kind === 'transfer'
      ? {ids: [], note: state.transfer.note, sources: sourcesOf(state.transfer)}
      : {ids: [], note: CONTINUITY_NOTE, sources: []});
    groups.get(key).ids.push(id);
  }
  return [...groups.values()];
}

// Inspector entries for cells whose polity has no recorded ruler in the year.
// 7.0.0: with `day` (a civil day of that year) the entries are those of that
// day, and a cell whose change of the year has no known month says so.
export function napoleonicRegionalEntries(data, year, day = null) {
  const base = napoleonicBase(data);
  if (!base || !isNapoleonicYear(year)) return [];
  const on = Number.isInteger(day) && civilYear(day) === year ? day : yearEnd(year);
  const entries = [];
  for (const [id, cell] of base.cells) {
    const owner = base.ownerOnDay(id, on);
    const imprecise = base.impreciseOnDay(id, on);
    if (owner) {
      const entry = polity(owner.polity);
      entries.push({id, territory: labelOf(base, owner.polity), kind: entry.kind === 'disputed' ? 'disputed' : 'regional',
        mapNote: owner.transfer.note, mapSources: sourcesOf(owner.transfer), polityId: owner.polity, imprecise});
    } else entries.push({id, territory: cell.label, kind: 'regional', mapNote: CONTINUITY_NOTE, mapSources: [], imprecise});
  }
  return entries;
}

// The Holy Roman Empire was dissolved on 6 August 1806: its frame is drawn until
// 5 August 1806, without the cells already transferred to polities outside it.
// 7.0.2: with `day` (a civil day of that year) the frame follows the day, so the
// monthly map keeps it from January to July 1806 and drops it from August.
export const IMPERIAL_DISSOLUTION = '1806-08-06';
export function napoleonicImperialFrame(data, frame1800, year, day = null) {
  const base = napoleonicBase(data);
  if (!base || !isNapoleonicYear(year)) return [];
  const on = Number.isInteger(day) && civilYear(day) === year ? day : null;
  if (on === null ? year > 1805 : on >= civilDay(IMPERIAL_DISSOLUTION)) return [];
  return frame1800.filter(id => {
    const owner = on === null ? base.ownerAt(id, year) : base.ownerOnDay(id, on);
    return !owner || !polity(owner.polity).outsideEmpire;
  });
}

// 6.11.0 · The days of 1801–1815 on which the map can change: the start of every
// transfer and the day after a temporary one ends.
export function napoleonicChangeDays() {
  const last = yearEnd(NAPOLEONIC_RANGE.through), days = new Set();
  for (const transfer of NAPOLEONIC_TRANSFERS) {
    const {start, end} = transferWindow(transfer);
    days.add(start);
    if (end < last) days.add(end + 1);
  }
  return [...days].sort((a, b) => a - b);
}

// Cells drawn from a later day than the one on which their transfer may have
// happened: [first possible day, day drawn, transfer id, cell ids].
export function napoleonicImpreciseWindows(data) {
  const base = napoleonicBase(data);
  if (!base) return [];
  const windows = new Map();
  for (const [id, entries] of base.history) for (const entry of entries) {
    if (entry.first >= entry.start) continue;
    const key = entry.transfer.id;
    if (!windows.has(key)) windows.set(key, [entry.first, entry.start, key, []]);
    windows.get(key)[3].push(id);
  }
  return [...windows.values()].sort((a, b) => a[0] - b[0] || a[2].localeCompare(b[2]));
}

// 7.0.1 · Every change of one cell in 1801–1815, in order: the day it is drawn
// from, how precisely that day is known, the event, the new polity and the
// transfer's note and sources. Used by the inspector's «Historia de esta región».
export function napoleonicCellHistory(data, id) {
  const base = napoleonicBase(data);
  if (!base?.cells.has(id)) return [];
  return (base.history.get(id) || []).map(entry => {
    const date = TRANSFER_DATES[entry.transfer.id] || null;
    const entity = polity(entry.polity);
    return {
      transferId: entry.transfer.id, polityId: entry.polity, start: civilDate(entry.start),
      until: entry.through ? civilDate(entry.end) : null,
      on: date ? date.on : String(entry.from), precision: date ? (date.on.length === 10 ? 'dia' : 'mes') : 'ano',
      event: date?.event || null, reason: date ? null : undatedReason(entry.transfer.id),
      label: labelOf(base, entry.polity), labelEn: entity.labelEn || null,
      note: entry.transfer.note, noteEn: entry.transfer.noteEn, sources: sourcesOf(entry.transfer),
    };
  });
}
