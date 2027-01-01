import {useEffect, useLayoutEffect, useRef} from 'react';
import {HISTORIAS} from '../../../data/historias.js';
import {BY_ID} from '../../../domain/genealogy/relations.js';
import {parseMonth, monthYear} from '../../../domain/time/atlasDate.js';
import {slugPublico} from '../../../domain/people/personLabels.js';
import {connectionFromSearch, connectionUrl} from '../../connections/connectionTree.js';
import {SIN_FECHA, FILTROS_RELACION} from '../atlasModel.js';
import {personaIdDesdeRuta, valorPorSlug} from '../atlasRoutes.js';
import {canonicalAtlasEntity} from '../atlasNavigation.js';
import {sanitizeSession} from '../atlasSession.js';
import {atlasIdsFromLocation, writeAtlasIds} from '../progressiveAtlas.js';
import {resolveStoryNavigation} from '../storyNavigation.js';
import {clampYear} from './useAtlasDate.js';
import {beforeStory} from './useAtlasStory.js';
import {withVisited} from './usePersonSelection.js';

const allHouses = opciones => [...opciones.dinastias, ...Object.values(opciones.ramasPorPrincipal).flat()];
const allTerritories = opciones => [...opciones.territorios, ...Object.values(opciones.subsPorTerritorio).flat()];

// The filters written in an address, without the values that the Atlas does not know.
export function filtersFromParams(params, opciones) {
  const among = (name, values) => { const known = new Set(values); return params.getAll(name).filter(value => known.has(value)); };
  const centuries = params.getAll('siglo').map(value => value === SIN_FECHA ? SIN_FECHA : Number(value));
  return {
    ...(params.get('q') ? {query: params.get('q')} : {}),
    territorialFilterMode: params.get('criterio') === 'gobierno' ? 'government' : 'associated',
    territorios: among('territorio', allTerritories(opciones)), dinastias: among('dinastia', allHouses(opciones)),
    titulos: among('funcion', opciones.titulos.map(item => item.id)), relaciones: among('relacion', FILTROS_RELACION.map(item => item.id)),
    siglos: centuries.filter(value => value === SIN_FECHA || opciones.siglos.includes(value)),
    soloDocumentados: params.get('evidencia') === '1',
  };
}

// What the path of a house, a territory or a story names.
export function entityFromPath(pathname, opciones) {
  const ruta = canonicalAtlasEntity(pathname);
  if (ruta?.tipo === 'dinastia') return {tipo: ruta.tipo, valor: valorPorSlug(ruta.slug, allHouses(opciones))};
  if (ruta?.tipo === 'territorio') return {tipo: ruta.tipo, valor: valorPorSlug(ruta.slug, allTerritories(opciones))};
  if (ruta?.tipo === 'historia') return {tipo: ruta.tipo, valor: HISTORIAS.find(item => slugPublico(item.titulo) === ruta.slug || slugPublico(item.id) === ruta.slug)};
  return {tipo: ruta?.tipo || null, valor: null};
}

const writePersonInStory = id => {
  const url = new URL(window.location.href);
  url.searchParams.set('persona', id);
  window.history.replaceState({eade: 'historia'}, '', url.pathname + url.search);
};

// The address opens the Atlas, follows it while people are being connected and brings it back with «back».
export function useAtlasUrl(atlas) {
  const {ready, savedSession, scope, filters, date, surface, timeline, selection, connection, story, viewport, tree, storyActions, historyPopRef, mapViewportRef, locale} = atlas;
  const latest = useRef(atlas);
  useLayoutEffect(() => { latest.current = atlas; });
  const loadedRef = useRef(Boolean(savedSession && !savedSession.historiaActivaId));

  useEffect(() => {
    const restoreEntry = restored => {
      for (const part of [scope, filters, date, surface, timeline, selection, connection, story, tree]) part.restore(restored);
      scope.setAtlasUndo([]);
      if (!restored.personHistory) selection.setPersonHistory({ids: [], index: -1});
      story.historiaSnapshotRef.current = restored.historiaSnapshot || null;
      mapViewportRef.current = restored.mapViewport || null;
      viewport.queueViewport({treeCenter: restored.treeCenter, timelineScroll: restored.timelineScroll, timelineAnchor: restored.timelineAnchor});
    };
    const openAddress = () => {
      const {pathname, search, hash} = window.location, params = new URLSearchParams(search);
      const incomingStory = resolveStoryNavigation(pathname, search, HISTORIAS);
      if (incomingStory) {
        surface.setAtlasScene('atlas');
        latest.current.storyActions.iniciarHistoria(incomingStory.story.id, incomingStory.index, {returnPath: incomingStory.returnPath});
        const selectedId = params.get('persona');
        if (BY_ID[selectedId]) { selection.setSeleccion(BY_ID[selectedId]); viewport.centerOn(selectedId); }
        return;
      }
      filters.setTerritorialFilterMode(params.get('criterio') === 'gobierno' ? 'government' : 'associated');
      const scene = params.get('escena') === 'europa' || params.get('panel') === 'europa' ? 'europa' : 'atlas';
      // Old links without a scene retain their existing interpretation.
      if (params.has('escena') || params.get('panel') === 'europa') surface.setAtlasScene(scene);
      const month = parseMonth(params.get('fecha')), yearValue = params.get('anio') || month?.slice(0, 4);
      const year = yearValue ? Number(yearValue) : scene === 'europa' ? 1500 : null;
      if (year === null || Number.isInteger(year)) date.restore({anioGlobal: year, fechaMes: month && monthYear(month) === year ? month : null});
      story.setStoryReturn(null);
      scope.setAtlasIds(atlasIdsFromLocation(pathname, search, scope.familyData, null, hash));
      scope.setAtlasUndo([]);
      const linked = connectionFromSearch(search, BY_ID);
      if (linked.ids.length) {
        story.leave();
        connection.setConnectionIds(linked.ids); connection.setConnectionCriterion(linked.criterion); scope.setMode('conexion');
        if (linked.ids.length < 2) viewport.centerOn(linked.ids[0]);
        return;
      }
      const {tipo, valor} = entityFromPath(pathname, filters.opciones);
      const personaId = personaIdDesdeRuta(pathname) || BY_ID[params.get('persona')]?.id;
      // Al volver atrás desde una Historia, recupera también el estado del Atlas
      // que existía antes de iniciar el recorrido, no solo la URL.
      const before = story.historiaSnapshotRef.current;
      if (before && tipo !== 'historia') {
        for (const part of [scope, filters, date, surface, timeline, connection]) part.restore(beforeStory(before));
        story.leave();
      }
      if (BY_ID[personaId]) {
        story.leave();
        selection.show(personaId);
        selection.setPersonHistory(history => {
          const index = history.ids.lastIndexOf(personaId);
          return index >= 0 ? {...history, index} : withVisited(history, personaId);
        });
        viewport.centerOn(personaId);
        viewport.centerOnTimeline(personaId);
      } else if (tipo === 'dinastia' || tipo === 'territorio') {
        if (!valor) return;
        selection.setSeleccion(null);
        filters.setTerritorios(tipo === 'territorio' ? [valor] : []);
        filters.setDinastias(tipo === 'dinastia' ? [valor] : []);
        story.setHistoriaActivaId(null);
        story.historiaSnapshotRef.current = null;
      } else if (tipo === 'historia') {
        if (valor?.disponible) window.setTimeout(() => latest.current.storyActions.iniciarHistoria(valor.id), 0);
      } else if (/^\/(?:(?:es|en)\/?)?$/.test(pathname)) {
        story.leave();
        selection.show(null);
      }
    };
    const onPopState = event => {
      historyPopRef.current = true;
      date.stopPlaying();
      const restored = sanitizeSession(event.state?.atlasSession);
      if (restored) restoreEntry(restored); else openAddress();
      window.setTimeout(() => { historyPopRef.current = false; }, 0);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
    // The setters and the queue of the viewport are the same in every render; the rest is read from `latest`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const {opciones} = filters;
  useEffect(() => {
    if (!ready || loadedRef.current) return;
    loadedRef.current = true;
    const {pathname, search} = window.location, params = new URLSearchParams(search);
    const linked = connectionFromSearch(params, BY_ID);
    if (linked.ids.length) {
      connection.setConnectionIds(linked.ids); connection.setConnectionCriterion(linked.criterion); scope.setMode('conexion');
      if (linked.ids.length < 2) viewport.centerOn(linked.ids[0]);
    // `?conectar=` with nobody yet (the link of the home page) opens the choice of the two people.
    } else if (params.has('conectar')) scope.setMode('conexion');

    const incomingStory = resolveStoryNavigation(pathname, search, HISTORIAS);
    if (incomingStory) {
      storyActions.iniciarHistoria(incomingStory.story.id, incomingStory.index, {returnPath: incomingStory.returnPath, replace: true});
      const selectedId = params.get('persona');
      if (BY_ID[selectedId] && incomingStory.ids.includes(selectedId)) {
        selection.setSeleccion(BY_ID[selectedId]); viewport.centerOn(selectedId);
        writePersonInStory(selectedId);
      }
      return;
    }
    if (savedSession?.historiaActivaId) {
      storyActions.iniciarHistoria(savedSession.historiaActivaId, savedSession.historiaPasoIndex, {returnPath: savedSession.storyReturn, replace: true});
      surface.setVistasActivas(savedSession.vistasActivas);
      const url = new URL(window.location.href), {arbol, mapa} = savedSession.vistasActivas;
      url.searchParams.set('vista', arbol ? (mapa ? 'ambos' : 'arbol') : 'mapa');
      window.history.replaceState({eade: 'historia'}, '', url.pathname + url.search);
      if (BY_ID[savedSession.selectedId]) {
        selection.setSeleccion(BY_ID[savedSession.selectedId]); viewport.centerOn(savedSession.selectedId);
        writePersonInStory(savedSession.selectedId);
      }
      return;
    }

    filters.restore(filtersFromParams(params, opciones));
    const {tipo, valor} = entityFromPath(pathname, opciones);
    if (tipo === 'territorio' && valor) filters.setTerritorios([valor]);
    else if (tipo === 'dinastia' && valor) filters.setDinastias([valor]);
    else if (valor?.disponible && valor.pasos?.length) window.setTimeout(() => latest.current.storyActions.iniciarHistoria(valor.id), 80);
    else if (tipo === 'historia' && valor) surface.setInfoProyecto('historias');

    const year = params.get('anio') === null ? null : clampYear(params.get('anio'));
    if (Number.isFinite(year)) date.showYear(year);

    const personaId = params.get('persona') || params.get('familia') || personaIdDesdeRuta(pathname);
    if (BY_ID[personaId]) {
      selection.setSeleccion(BY_ID[personaId]);
      selection.setPersonHistory({ids: [personaId], index: 0});
      viewport.centerOn(personaId);
      viewport.centerOnTimeline(personaId);
    } else if (!personaId && scope.atlasIds?.length) viewport.centerOn(scope.atlasIds[0]);
    // Only once, when the Atlas is ready.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opciones, ready]);

  const {mode} = scope, {connectionIds, connectionCriterion, connectionResult} = connection, {seleccion} = selection;
  const wasConnecting = useRef(false);
  useEffect(() => {
    if (!loadedRef.current) return;
    if (mode === 'conexion') {
      if (story.historiaActivaId) { story.setHistoriaActivaId(null); story.setStoryReturn(null); story.historiaSnapshotRef.current = null; }
      const url = new URL(connectionUrl(connectionIds, connectionCriterion, locale), window.location.origin);
      if (seleccion && connectionResult.ids.includes(seleccion.id)) url.searchParams.set('persona', seleccion.id);
      window.history.replaceState({eade: 'conexion'}, '', url.pathname + url.search);
    } else if (wasConnecting.current && !story.historiaActivaId) {
      const url = new URL(window.location.href);
      url.searchParams.delete('conectar'); url.searchParams.delete('vinculos');
      url.searchParams.set('vista', surface.vistaPrincipal);
      writeAtlasIds(url, scope.atlasIds);
      window.history.replaceState({eade: 'atlas'}, '', url.pathname + url.search + url.hash);
    }
    wasConnecting.current = mode === 'conexion';
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, connectionIds, connectionCriterion, seleccion?.id, story.historiaActivaId]);
}
