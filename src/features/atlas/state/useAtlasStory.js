import {useMemo, useRef, useState} from 'react';
import {HISTORIAS} from '../../../data/historias.js';
import {BY_ID} from '../../../domain/genealogy/relations.js';
import {safeStoryReturn, storyPeopleIds, saveStoryProgress, stepMonth} from '../../stories/storyModel.js';
import {resolveStoryNavigation, writeStoryNavigation} from '../storyNavigation.js';
import {inicioEvento} from '../timelineUtils.js';
import {restoreWith} from './restoreState.js';

// What a story changes in the Atlas and gives back when the reader goes back.
const SNAPSHOT = ['atlasIds', 'query', 'territorios', 'territorialFilterMode', 'dinastias', 'titulos', 'siglos', 'relaciones', 'soloFavoritos', 'soloDocumentados',
  'anioGlobal', 'atlasScene', 'vistasActivas', 'timelineMode', 'eventoSeleccionadoId', 'mode', 'connectionIds', 'connectionCriterion', 'focoId', 'focoAlcance', 'collapsedIds'];
export const beforeStory = session => Object.fromEntries(SNAPSHOT.filter(field => session?.[field] !== undefined).map(field => [field, session[field]]));

export function useAtlasStory({savedSession}) {
  const [historiaActivaId, setHistoriaActivaId] = useState(savedSession?.historiaActivaId ?? null);
  const [historiaPasoIndex, setHistoriaPasoIndex] = useState(savedSession?.historiaPasoIndex ?? 0);
  const [storyReturn, setStoryReturn] = useState(() => savedSession?.storyReturn || safeStoryReturn(window.location.search));
  const historiaSnapshotRef = useRef(savedSession?.historiaSnapshot || null);
  const historiaActiva = HISTORIAS.find(historia => historia.id === historiaActivaId) || null;
  const paso = historiaActiva?.pasos?.[historiaPasoIndex] || null;
  const historiaPersonasSet = useMemo(() => new Set(paso?.personas || (paso?.persona ? [paso.persona] : [])), [paso]);
  return {
    historiaActiva, historiaActivaId, setHistoriaActivaId, historiaPasoIndex, setHistoriaPasoIndex, storyReturn, setStoryReturn, historiaSnapshotRef, historiaPersonasSet,
    leave: () => { setHistoriaActivaId(null); setHistoriaPasoIndex(0); historiaSnapshotRef.current = null; },
    session: {historiaActivaId, historiaPasoIndex, storyReturn, historiaSnapshot: historiaSnapshotRef.current},
    restore: restoreWith({historiaActivaId: setHistoriaActivaId, historiaPasoIndex: setHistoriaPasoIndex, storyReturn: setStoryReturn}),
  };
}

// Reading a story inside the Atlas: opening it, moving between its chapters and closing it. And choosing an event.
export function useStoryActions({story, scope, filters, date, surface, timeline, selection, viewport, choosePerson, historyPopRef, locale, session}) {
  const {historiaActiva, historiaPasoIndex, storyReturn, setStoryReturn, historiaSnapshotRef} = story;

  const aplicarPasoHistoria = (historia, index, {replace = false, returnPath = storyReturn, preserveView = true} = {}) => {
    const paso = historia?.pasos?.[index];
    if (!paso) return;
    story.setHistoriaPasoIndex(index);
    filters.limpiar(); scope.plainTree(); scope.setCollapsedIds([]);
    const ids = storyPeopleIds(historia).filter(id => BY_ID[id]);
    scope.setAtlasIds(ids);
    const personaId = paso.persona || (paso.personas || []).find(id => BY_ID[id]);
    const currentUrl = new URL(window.location.href);
    if (preserveView) currentUrl.searchParams.set('vista', surface.vistaPrincipal);
    for (const key of ['q', 'territorio', 'dinastia', 'funcion', 'siglo', 'relacion']) currentUrl.searchParams.delete(key);
    if (personaId) currentUrl.searchParams.set('persona', personaId);
    const url = writeStoryNavigation(currentUrl, historia, index, returnPath, ids);
    setStoryReturn(url.searchParams.get('regreso'));
    try { saveStoryProgress(window.localStorage, historia.id, historia.pasos.length, index + 1); } catch { /* Storage can be unavailable. */ }
    const destination = url.pathname + url.search;
    if (!historyPopRef.current && destination !== window.location.pathname + window.location.search)
      window.history[replace ? 'replaceState' : 'pushState']({eade: 'historia', id: historia.id, index}, '', destination);
    // 7.5.1: a chapter with a month opens that month's map.
    date.cambiarFechaAtlas({year: paso.anio, month: stepMonth(paso)});
    timeline.setTimelineMode('ambos');
    timeline.setEventoSeleccionadoId(paso.eventoId || null);
    if (BY_ID[personaId]) { selection.show(personaId); viewport.centerOn(personaId); }
    else if (scope.atlasIds?.length) viewport.centerOn(scope.atlasIds[0]);
    viewport.centerTimelineOnYear(paso.anio);
  };

  const iniciarHistoria = (historiaId, index = 0, {returnPath = storyReturn, replace = false} = {}) => {
    const historia = HISTORIAS.find(item => item.id === historiaId && item.disponible);
    if (!historia?.pasos?.length) return;
    const {pathname, search, hash} = window.location;
    if (!historiaSnapshotRef.current) {
      const historiaAbiertaDesdeEnlace = Boolean(resolveStoryNavigation(pathname, search, HISTORIAS));
      historiaSnapshotRef.current = {
        ...beforeStory(session), seleccionId: selection.seleccion?.id || null, historiaAbiertaDesdeEnlace,
        rutaAnterior: historiaAbiertaDesdeEnlace ? (returnPath || (locale === 'en' ? '/en/stories' : '/es/historias')) : `${pathname}${search}${hash}`,
      };
    }
    const requestedView = new URLSearchParams(search).get('vista');
    surface.setVistasActivas({arbol: requestedView !== 'mapa', mapa: requestedView !== 'arbol'});
    if (surface.mostrarCronologia) surface.alternarPanelAuxiliar('cronologia');
    surface.setInfoProyecto(null);
    story.setHistoriaActivaId(historia.id);
    aplicarPasoHistoria(historia, Math.max(0, Math.min(historia.pasos.length - 1, index)), {returnPath, replace, preserveView: false});
  };

  const cambiarPasoHistoria = delta => {
    if (!historiaActiva?.pasos?.length) return;
    aplicarPasoHistoria(historiaActiva, Math.max(0, Math.min(historiaActiva.pasos.length - 1, historiaPasoIndex + delta)));
  };

  // Closing the guide keeps the current selection, year, view and viewport.
  const salirHistoria = () => {
    story.leave();
    timeline.setEventoSeleccionadoId(null);
    setStoryReturn(null);
    const url = new URL(window.location.href);
    for (const key of ['historia', 'paso', 'regreso', 'resaltar']) url.searchParams.delete(key);
    url.pathname = locale === 'en' ? '/en/' : '/es/';
    url.searchParams.set('atlas', '1');
    url.searchParams.set('vista', surface.vistaPrincipal);
    window.history.replaceState({eade: 'atlas'}, '', url.pathname + url.search);
  };

  const seleccionarEvento = evento => {
    if (!evento) return;
    const year = inicioEvento(evento), personaId = (evento.personas || []).find(id => BY_ID[id]);
    timeline.setEventoSeleccionadoId(evento.id);
    date.stopPlaying();
    if (Number.isFinite(year)) date.showYear(year);
    if (personaId) { choosePerson(personaId, {centrar: false}); viewport.centerOn(personaId); }
    else selection.show(null);
    viewport.centerTimelineOnYear(year);
  };
  return {aplicarPasoHistoria, iniciarHistoria, cambiarPasoHistoria, salirHistoria, seleccionarEvento};
}
