import React, {useMemo} from 'react';
import {BY_ID, listaAmantes} from '../../../domain/genealogy/relations.js';
import {ancestorsOf} from '../../../domain/genealogy/relationshipGraph.js';
import {papalSuccessionPaths, papalVacancyMarkers} from '../../../domain/genealogy/papalSuccession.js';
import {formatHistoricalDate, calendarLabel} from '../../../domain/time/historicalDates.js';
import {edgePath} from '../../connections/selectionLayout.js';
import {intersectsViewport, pathBounds} from '../treeViewport.js';

const NOBODY = new Set();
// Three kinds of family line. Their colours follow the theme (atlas-tree.css).
const FAMILY_LINE = {
  rest: {tone: 'is-rest', order: 0, strokeWidth: 1.05},
  lineage: {tone: 'is-lineage', order: 1, strokeWidth: 1.65},
  close: {tone: 'is-close', order: 2, strokeWidth: 2.05},
};
const PAPAL_LINE = {
  roman: ['Sucesión pontificia', 'Papal succession'],
  succession: ['Sucesión dentro de una obediencia', 'Succession within an obedience'],
  split: ['Obediencia rival', 'Rival obedience'],
  council: ['Resolución conciliar', 'Conciliar settlement'],
  deposition: ['Deposición en Constanza; Benedicto XIII mantuvo su pretensión', 'Deposition at Constance; Benedict XIII continued his claim'],
  reconciliation: ['Renuncia de Félix V y reconocimiento de Nicolás V, 1449', 'Felix V’s resignation and recognition of Nicholas V, 1449'],
};

export function familyLineStyle({parentIds, childIds, allChildIds = childIds, childId = null}, {focusId, lineage}) {
  const children = childId ? [childId] : childIds;
  if (focusId && (parentIds.includes(focusId) || allChildIds.includes(focusId) || children.includes(focusId))) return FAMILY_LINE.close;
  return children.some(id => lineage.has(id)) && parentIds.some(id => lineage.has(id)) ? FAMILY_LINE.lineage : FAMILY_LINE.rest;
}

const familyLine = (key, part, d, {order: _order, tone, ...lineStyle}) => <path key={`family-${key}-${part}`}
  className={`family-connector family-connector-${part.split('-')[0]} ${tone}`} d={d} fill="none" strokeLinecap="round" strokeLinejoin="round" {...lineStyle}/>;

// The connection between people, drawn over the usual lines of the tree.
function connectionLine(edge, index, positions, families) {
  const a = positions[edge.from], b = positions[edge.to];
  if (!a || !b) return null;
  let d = null;
  if (edge.type === 'sangre') {
    const child = BY_ID[edge.to]?.padre === edge.from || BY_ID[edge.to]?.madre === edge.from ? edge.to : edge.from;
    const parent = child === edge.to ? edge.from : edge.to;
    d = families.find(family => family.parentIds.includes(parent) && family.childIds.includes(child))?.branches.find(branch => branch.childId === child)?.lineD;
  } else if (a.y !== b.y) {
    const [upper, lower] = a.y < b.y ? [a, b] : [b, a];
    d = `M ${upper.x + upper.w / 2} ${upper.y + upper.h} L ${lower.x + lower.w / 2} ${lower.y}`;
  }
  return <path key={`connection-${edge.from}-${edge.to}`} className={`connection-line is-${edge.type}`} d={d || edgePath(edge, positions, index)} fill="none"/>;
}

function Vacancy({marker: v, locale}) {
  const tr = (es, english) => locale === 'en' ? english : es;
  const dates = `${formatHistoricalDate(v.inicio, locale)} – ${formatHistoricalDate(v.fin, locale)} · ${calendarLabel(v.inicio.calendario, locale)}`;
  return <div className="papal-vacancy" role="note" aria-label={`${v.romanOnly ? tr('Sede romana vacante', 'Roman see vacant') : 'Sede vacante'} · ${dates}`} style={{left: v.x, top: v.y, width: v.w, height: v.h}} title={dates}>
    <span>{v.romanOnly ? tr('Sede romana vacante', 'Roman line vacant') : 'Sede vacante'}</span><small>{v.inicio.valor.slice(0, 4)}–{v.fin.valor.slice(0, 4)}</small>
  </div>;
}

// Every line of the tree in view: families, couples in different rows, popes and the connection being read.
export function useTreeLines({tree, connection, focusId, locale}) {
  const {positions, treeViewport, routing, crossPartners} = tree, {connectionSet, connectionVisible, connectionResult} = connection;
  const lineage = useMemo(() => focusId ? ancestorsOf(focusId) : NOBODY, [focusId]);
  const amantesFoco = useMemo(() => new Set(focusId ? listaAmantes(BY_ID[focusId]) : []), [focusId]);

  // Only the lines that cross the part of the tree in view are drawn: the whole tree has more than five thousand.
  // The lines of the chosen person's family go last, so that no other line crosses over them.
  const families = useMemo(() => {
    const inView = line => intersectsViewport(line.bounds, treeViewport);
    // While connecting people, only the path between them stands out.
    const styleOf = family => connectionSet ? FAMILY_LINE.rest : familyLineStyle(family, {focusId, lineage});
    return routing.lines.filter(inView).flatMap(({family, parts}) => {
      const shown = parts.filter(inView);
      return shown.length ? [{family, shown, shared: styleOf(family)}] : [];
    }).sort((a, b) => a.shared.order - b.shared.order).map(({family, shown, shared}) => <React.Fragment key={`family-${family.key}`}>
      {shown.map(({part, d, childId}) => familyLine(family.key, part, d, childId ? styleOf({...family, childId}) : shared))}
    </React.Fragment>);
  }, [routing, treeViewport, focusId, lineage, connectionSet]);

  // 6.3.2: una pareja que la selección deja en filas contiguas se une con una
  // línea discontinua entre sus fichas.
  const couples = crossPartners.map(({key, upper, lower}) => {
    const a = positions[upper], b = positions[lower];
    if (!a || !b) return null;
    const focus = focusId === upper || focusId === lower;
    return <path key={`partners-${key}`} className={`family-connector family-connector-partners ${focus ? FAMILY_LINE.close.tone : FAMILY_LINE.rest.tone}`}
      d={`M ${a.x + a.w / 2} ${a.y + a.h} L ${b.x + b.w / 2} ${b.y}`} fill="none" strokeDasharray="6 5" strokeWidth={focus ? 2.05 : 1.25}/>;
  });

  const papal = useMemo(() => ({
    lines: papalSuccessionPaths(positions).filter(({d}) => d).map(line => ({...line, bounds: pathBounds(line.d)})),
    vacancies: papalVacancyMarkers(positions).map(marker => ({...marker, bounds: {x: marker.x, y: marker.y, width: marker.w, height: marker.h}})),
  }), [positions]);
  const popes = connectionSet && connectionVisible === connectionSet ? [] : papal.lines.filter(({bounds}) => intersectsViewport(bounds, treeViewport)).map(({from, to, kind, d}) =>
    <path key={`papal-${from}-${to}`} className="papal-succession-connector" d={d} fill="none" stroke="#9B8246" strokeWidth={2} strokeDasharray="7 5">
      <title>{PAPAL_LINE[kind]?.[locale === 'en' ? 1 : 0]}</title>
    </path>);
  const vacancyLabels = connectionSet ? [] : papal.vacancies.filter(({bounds}) => intersectsViewport(bounds, treeViewport))
    .map(marker => <Vacancy key={`vacancy-${marker.from}`} marker={marker} locale={locale}/>);

  const path = connectionSet ? connectionResult.edges.map((edge, index) => connectionLine(edge, index, positions, routing.families)) : [];
  return {lineage, amantesFoco, vacancyLabels, connectors: [...popes, ...couples, ...families, ...path]};
}
