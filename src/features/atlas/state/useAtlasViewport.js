import {useEffect, useLayoutEffect, useRef} from 'react';
import {scrollBehavior} from '../../../ui/motion.js';
import {BY_ID} from '../../../domain/genealogy/relations.js';
import {TIMELINE_FIXED_COLUMN} from '../atlasModel.js';
import {TL_MIN, anioInicioPersona, anioFinPersona} from '../timelineUtils.js';
import {fitPeople, uncoveredArea} from '../treeViewport.js';
import {useViewportTask} from '../useViewportTask.js';
import {useDragScroll} from '../useDragScroll.js';
import {clampZoom, useTreeZoom} from '../useTreeZoom.js';
import {centeredScroll, personToReveal} from '../virtualRows.js';

const middleYear = person => {
  const start = anioInicioPersona(person), end = anioFinPersona(person);
  return Number.isFinite(start) ? (start + (end ?? start)) / 2 : null;
};

// Moves the tree and the timeline: to a person, to a year, to a group or to where a session left them.
export function useAtlasViewport({tree, timeline, visibleIds, selectedId, active, ready}) {
  const {scrollRef, positions, zoom, setZoom} = tree;
  const {tlScrollRef, timelineListRef, timelineVirtual, timelinePxPerYear} = timeline;
  // The point that a change of scale keeps in the centre of the screen.
  const pendingZoomCenterRef = useRef(null);

  const moveTree = (task, node, secondPass) => {
    if (secondPass) return;
    if (task.treeId && positions[task.treeId]) {
      const clear = uncoveredArea(node);
      const target = centeredScroll(positions[task.treeId], zoom, {clientWidth: clear.width, clientHeight: clear.height});
      node.scrollTo({left: Math.max(0, target.left + clear.margin - clear.left), top: target.top, behavior: scrollBehavior()});
    }
    const fitted = (task.fit || []).map(id => positions[id]).filter(Boolean);
    if (fitted.length) {
      const target = fitPeople(fitted, uncoveredArea(node));
      if (target.zoom === zoom) node.scrollTo({left: target.left, top: target.top, behavior: 'instant'});
      else {
        pendingZoomCenterRef.current = {x: (target.left + node.clientWidth / 2) / target.zoom, y: (target.top + node.clientHeight / 2) / target.zoom};
        setZoom(target.zoom);
      }
    }
    if (task.treeCenter) node.scrollTo({left: task.treeCenter.x * zoom - node.clientWidth / 2, top: task.treeCenter.y * zoom - node.clientHeight / 2, behavior: 'instant'});
    else if (task.revealPeople && !positions[task.treeId]) {
      const {left, width} = uncoveredArea(node);
      const id = personToReveal(positions, visibleIds, {left: (node.scrollLeft + left) / zoom, top: node.scrollTop / zoom, width: width / zoom, height: node.clientHeight / zoom}, selectedId);
      if (id) node.scrollTo({...centeredScroll(positions[id], zoom, node), behavior: 'instant'});
    }
  };
  const moveTimeline = (task, node, list) => {
    const before = {left: node.scrollLeft, top: node.scrollTop};
    if (task.timelineScroll) {
      const anchor = timelineVirtual.byKey.get(task.timelineAnchor?.key);
      node.scrollTo({...task.timelineScroll, ...(anchor && list ? {top: list.offsetTop + anchor.start + task.timelineAnchor.offset} : {}), behavior: 'instant'});
    }
    const row = task.timelineId && timelineVirtual.byKey.get(`person:${task.timelineId}`);
    const year = Number.isFinite(task.timelineYear) ? task.timelineYear : middleYear(task.timelineId && BY_ID[task.timelineId]);
    if (row || Number.isFinite(year)) {
      const left = Number.isFinite(year)
        ? TIMELINE_FIXED_COLUMN + (year - TL_MIN) * timelinePxPerYear - (node.clientWidth + TIMELINE_FIXED_COLUMN) / 2
        : node.scrollLeft;
      node.scrollTo({left: Math.max(0, left), top: row && list ? list.offsetTop + row.start + row.size / 2 - node.clientHeight / 2 : node.scrollTop, behavior: 'instant'});
    }
    return Math.abs(node.scrollTop - before.top) > 0.5 || Math.abs(node.scrollLeft - before.left) > 0.5;
  };
  const queueViewport = useViewportTask((task, secondPass) => {
    if (scrollRef.current) moveTree(task, scrollRef.current, secondPass);
    return tlScrollRef.current && moveTimeline(task, tlScrollRef.current, timelineListRef.current);
  }, task => JSON.stringify([
    zoom, positions[task.treeId], timelineVirtual.byKey.get(`person:${task.timelineId}`)?.start,
    timelineVirtual.byKey.get(`person:${task.timelineId}`)?.size, timelineVirtual.total,
    timelinePxPerYear, timelineListRef.current?.offsetTop,
    ...[scrollRef, tlScrollRef].flatMap(ref => [ref.current?.clientWidth, ref.current?.clientHeight, ref.current?.scrollHeight]),
  ]), [scrollRef, tlScrollRef]);

  const centerOn = id => queueViewport({treeId: id, treeCenter: null, fit: null});
  // Centra la barra correspondiente de la línea temporal (si está montada,
  // es decir, si el panel "Línea temporal" está abierto).
  const centerOnTimeline = id => queueViewport({timelineId: id, timelineYear: null, timelineScroll: null});
  const centerTimelineOnYear = year => queueViewport({timelineYear: year, timelineId: null, timelineScroll: null});

  // El zoom se ancla SIEMPRE al centro visual actual del viewport. No importa
  // qué persona esté seleccionada, buscada o bajo el cursor: el punto que está
  // justo en el centro de la pantalla antes del zoom debe seguir allí después.
  const cambiarZoomArbol = objetivo => {
    const node = scrollRef.current, next = clampZoom(Number(objetivo.toFixed?.(2) ?? objetivo));
    if (!Number.isFinite(next) || next === zoom) return;
    if (node) pendingZoomCenterRef.current = {x: (node.scrollLeft + node.clientWidth / 2) / Math.max(zoom, 0.001), y: (node.scrollTop + node.clientHeight / 2) / Math.max(zoom, 0.001)};
    setZoom(next);
  };
  useLayoutEffect(() => {
    const center = pendingZoomCenterRef.current, node = scrollRef.current;
    if (!center || !node) return;
    node.scrollLeft = Math.max(0, Math.min(Math.max(0, node.scrollWidth - node.clientWidth), center.x * zoom - node.clientWidth / 2));
    node.scrollTop = Math.max(0, Math.min(Math.max(0, node.scrollHeight - node.clientHeight), center.y * zoom - node.clientHeight / 2));
    pendingZoomCenterRef.current = null;
  }, [scrollRef, zoom]);

  const drag = useDragScroll(scrollRef);
  useTreeZoom(scrollRef, zoom, setZoom, active && ready);
  const scrollBy = (dx, dy) => scrollRef.current?.scrollBy({left: dx, top: dy, behavior: scrollBehavior()});
  const scrollToPoint = (x, y) => {
    const node = scrollRef.current;
    node?.scrollTo({left: x * zoom - node.clientWidth / 2, top: y * zoom - node.clientHeight / 2, behavior: scrollBehavior()});
  };
  return {queueViewport, centerOn, centerOnTimeline, centerTimelineOnYear, cambiarZoomArbol, scrollBy, scrollToPoint, ...drag};
}

// What moves the tree by itself: a new filter, a change in the popes' column, a family in focus and a connection.
export function useAutomaticViewport({queueViewport, centerOn, ready, scope, filters, connection, positions, selectedId, storyOpen, year}) {
  const {mode, focoId, focoAlcance, papalCompact} = scope, {connectionSet, connectionAlone} = connection;
  useEffect(() => {
    if (mode === 'foco' && focoId) centerOn(focoId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, focoId, focoAlcance]);

  // Choosing a filter redraws the tree: bring someone back into view if nobody is left there.
  const {territorios, dinastias, titulos, siglos, relaciones, soloFavoritos, documentedSet, territorialFilterMode, filtering} = filters;
  const filterKey = JSON.stringify([territorios, dinastias, titulos, siglos, relaciones, soloFavoritos, documentedSet?.size ?? null, territorios.length ? [territorialFilterMode, year] : null]);
  const previousFilterKey = useRef(null);
  useEffect(() => {
    if (!ready || previousFilterKey.current === filterKey) return;
    const first = previousFilterKey.current === null;
    previousFilterKey.current = filterKey;
    if (!storyOpen && (!first || filtering)) queueViewport({revealPeople: true});
  }, [filterKey, filtering, storyOpen, queueViewport, ready]);

  const previousPapalCompact = useRef(papalCompact);
  useEffect(() => {
    if (previousPapalCompact.current === papalCompact) return;
    previousPapalCompact.current = papalCompact;
    if (selectedId && positions[selectedId]) queueViewport({treeId: selectedId, treeCenter: null});
  }, [papalCompact, selectedId, positions, queueViewport]);

  // The whole path comes into view each time it changes.
  useEffect(() => { if (connectionSet) queueViewport({fit: [...connectionSet], treeId: null, treeCenter: null}); }, [connectionSet, connectionAlone, queueViewport]);
}
