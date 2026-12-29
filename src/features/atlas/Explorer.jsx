import '../public/tables/atlas.js';
import '../../styles/app.css';
import React, {useCallback, useEffect, useLayoutEffect, useRef, useState} from 'react';
import {PERSONAS} from '../../data/personas.js';
import ExplorerView from './ExplorerView.jsx';
import {atlasEntryContext, atlasLanguageUrl, storeLanguageHandoff, consumeLanguageHandoff} from './atlasNavigation.js';
import {useAtlasSession} from './useAtlasSession.js';
import {useEuropeYearUrl} from './useEuropeYearUrl.js';
import {useFavorites} from './useFavorites.js';
import {useAtlasLocale} from './state/useAtlasLocale.js';
import {useAtlasDate} from './state/useAtlasDate.js';
import {useAtlasFilters} from './state/useAtlasFilters.js';
import {useAtlasScope} from './state/useAtlasScope.js';
import {useAtlasSurface} from './state/useAtlasSurface.js';
import {useAtlasConnection} from './state/useAtlasConnection.js';
import {useAtlasTimeline} from './state/useAtlasTimeline.js';
import {useVisiblePeople} from './state/useVisiblePeople.js';
import {useAtlasTree} from './state/useAtlasTree.js';
import {useTreeLines} from './state/useTreeLines.jsx';
import {useAtlasViewport, useAutomaticViewport} from './state/useAtlasViewport.js';
import {usePersonSelection, usePersonNavigation} from './state/usePersonSelection.js';
import {useAtlasStory, useStoryActions} from './state/useAtlasStory.js';
import {useAtlasMetadata} from './state/useAtlasMetadata.js';
import {useAtlasUrl} from './state/useAtlasUrl.js';
import {useAtlasSharing} from './state/useAtlasSharing.js';
import {useAtlasGrowth} from './state/useAtlasGrowth.js';
import {usePersonCards} from './state/usePersonCards.jsx';

const MINIMAP = {w: 180, h: 110};

function entryContext() {
  let storage;
  try { storage = window.sessionStorage; } catch { /* History remains available. */ }
  return atlasEntryContext(window, storage);
}

// The Atlas. Each part of its state lives in its own hook (./state): this component only puts them together, and hands
// the view one group of values for each part. A part offers `session`, what is saved of it, and `restore`, to bring it back.
export default function Explorer({initialPanel = null, treeBase, loading = false, loadError = false, onRetry, ready = true}) {
  const [{session: savedSession, restorePanels}] = useState(entryContext);
  useEffect(() => { try { consumeLanguageHandoff(window.sessionStorage); } catch { /* Optional storage. */ } }, []);
  // While the browser goes back, choosing a person or a chapter does not write a new address.
  const historyPopRef = useRef(false);
  const mapViewportRef = useRef(savedSession?.mapViewport || null);
  const recordMapViewport = useCallback(viewport => { mapViewportRef.current = viewport; }, []);

  const {locale, english} = useAtlasLocale();
  const favorites = useFavorites();
  const [favoritosOpen, setFavoritosOpen] = useState(false);
  const date = useAtlasDate({savedSession, initialPanel});
  const surface = useAtlasSurface({savedSession, restorePanels, initialPanel});
  const filters = useAtlasFilters({savedSession, locale, english, favoritos: favorites.favoritos});
  const scope = useAtlasScope({savedSession});
  const selection = usePersonSelection({savedSession});
  const story = useAtlasStory({savedSession});
  const connection = useAtlasConnection({savedSession, mode: scope.mode, atlasSet: scope.atlasSet});
  const {seleccion} = selection, {historiaActiva} = story, {anioGlobal, fechaMes} = date, {atlasScene, mostrarArbol} = surface;

  const {visiblePeople, visibleIds} = useVisiblePeople({scope, filters, connectionVisible: connection.connectionVisible, favoritosSet: favorites.favoritosSet, year: anioGlobal});
  const timeline = useAtlasTimeline({savedSession, people: visiblePeople, open: surface.mostrarCronologia, onScreen: atlasScene === 'atlas'});
  const tree = useAtlasTree({savedSession, treeBase, visiblePeople, visibleIds, papalCompact: scope.papalCompact, active: mostrarArbol, selectedId: seleccion?.id});
  const {positions, canvasSize, zoom} = tree;
  const lines = useTreeLines({tree, connection, focusId: selection.focusId, locale});
  const viewport = useAtlasViewport({tree, timeline, visibleIds, selectedId: seleccion?.id, active: mostrarArbol, ready});
  const {queueViewport} = viewport;
  useAutomaticViewport({...viewport, ready, scope, filters, connection, positions, selectedId: seleccion?.id, storyOpen: Boolean(historiaActiva), year: anioGlobal});
  useAtlasMetadata({locale, seleccion, historiaActiva, dinastias: filters.dinastias, territorios: filters.territorios, atlasScene, anioGlobal});

  const session = {
    ...savedSession, ready, ...scope.session, ...filters.session, ...date.session, ...surface.session, ...timeline.session,
    ...selection.session, ...connection.session, ...story.session, ...tree.session,
  };
  const saveAtlasSession = useAtlasSession(session, tree.scrollRef, timeline.tlScrollRef, () => {
    const {tlScrollRef, timelineListRef, timelineVirtual} = timeline;
    const top = tlScrollRef.current && timelineListRef.current ? tlScrollRef.current.scrollTop - timelineListRef.current.offsetTop : null;
    const anchor = top !== null && timelineVirtual.items.find(row => row.start + row.size >= top);
    return {mapViewport: mapViewportRef.current, ...(anchor ? {timelineAnchor: {key: anchor.key, offset: top - anchor.start}} : {})};
  });
  const restoringSession = useRef(Boolean(savedSession));
  useLayoutEffect(() => {
    if (!ready || !restoringSession.current || !savedSession) return;
    restoringSession.current = false;
    queueViewport({treeCenter: savedSession.treeCenter, timelineScroll: savedSession.timelineScroll, timelineAnchor: savedSession.timelineAnchor});
  }, [savedSession, queueViewport, ready]);

  const [feedback, setFeedback] = useState(null);
  const navigation = usePersonNavigation({selection, scope, surface, date, viewport, historiaActiva, locale, setFeedback, historyPopRef});
  const {seleccionarPersonaPorId} = navigation;
  const storyActions = useStoryActions({story, scope, filters, date, surface, timeline, selection, viewport, choosePerson: seleccionarPersonaPorId, historyPopRef, locale, session});
  useAtlasUrl({ready, savedSession, scope, filters, date, surface, timeline, selection, connection, story, viewport, tree, storyActions, historyPopRef, mapViewportRef, locale});
  useEuropeYearUrl({ready, scene: atlasScene, year: anioGlobal, month: fechaMes, playing: date.reproduciendoHistoria});

  const clickPerson = person => {
    // Once two people are connected, pressing a card only reads its profile; more are added by name.
    if (scope.mode === 'conexion') connection.setConnectionIds(ids => ids.includes(person.id) || ids.length >= 2 ? ids : [...ids, person.id]);
    else if (scope.mode === 'foco') scope.setFocoId(person.id);
    seleccionarPersonaPorId(person.id);
  };
  const renderPersonBox = usePersonCards({
    locale, zoom, tabStopId: tree.tabStopId, collapsedSet: scope.collapsedSet, toggleDescendants: scope.toggleDescendants, setHovered: selection.setHovered, onChoose: clickPerson,
    marks: {
      selectedId: seleccion?.id, hovered: selection.hovered, lineage: lines.lineage, lovers: lines.amantesFoco, mode: scope.mode,
      connectionIds: connection.connectionIds, connectionSet: connection.connectionSet, found: filters.searchMatchSet, foundId: filters.searchCurrentId,
      storyPeople: story.historiaPersonasSet, year: anioGlobal, alive: date.vivasEnFechaSet, ruling: date.gobernandoEnFechaSet,
    },
  });
  const sharing = useAtlasSharing({scope, filters, connection, date, surface, selection, story, tree, visibleIds, locale});
  const {growth, startConnection, endConnection} = useAtlasGrowth({
    scope, filters, connection, surface, selection, story, viewport, positions, feedback, setFeedback,
    choosePerson: seleccionarPersonaPorId, clickPerson, leaveStory: storyActions.salirHistoria,
  });

  const irACoincidencia = step => {
    const {searchMatchIds, currentSearchIndex, setCurrentSearchIndex} = filters, count = searchMatchIds.length;
    if (!count) return;
    const next = ((currentSearchIndex + step) % count + count) % count;
    setCurrentSearchIndex(next);
    seleccionarPersonaPorId(searchMatchIds[next], {centrar: Boolean(positions[searchMatchIds[next]])});
  };
  const changeAtlasScene = scene => {
    const year = Number.isInteger(anioGlobal) ? anioGlobal : scene === 'europa' ? 1500 : null;
    date.stopPlaying();
    surface.setAtlasScene(scene);
    if (year !== anioGlobal) date.showYear(year);
    const url = new URL(window.location.href);
    if (url.searchParams.get('panel') === 'europa') url.searchParams.delete('panel');
    url.searchParams.set('escena', scene);
    if (year !== null) url.searchParams.set('anio', String(year));
    window.history.pushState({eade: 'atlas'}, '', url.pathname + url.search + url.hash);
  };
  const cambiarIdioma = next => {
    if (!['es', 'en'].includes(next) || next === locale) return;
    const snapshot = saveAtlasSession();
    if (!snapshot) return;
    const url = atlasLanguageUrl(window.location.href, next, snapshot);
    try { storeLanguageHandoff(window.sessionStorage, url, snapshot); } catch { /* The URL retains the selection. */ }
    window.location.assign(url.pathname + url.search + url.hash);
  };
  const miniScaleX = canvasSize.w ? MINIMAP.w / canvasSize.w : 1, miniScaleY = canvasSize.h ? MINIMAP.h / canvasSize.h : 1;
  const onMinimapClick = event => {
    const rect = event.currentTarget.getBoundingClientRect();
    viewport.scrollToPoint((event.clientX - rect.left) / miniScaleX, (event.clientY - rect.top) / miniScaleY);
  };

  const vm = {
    locale, cambiarIdioma, growth, date, sharing,
    surface: {...surface, changeAtlasScene},
    filters: {...filters, irACoincidencia},
    favorites: {...favorites, favoritosOpen, setFavoritosOpen},
    selection: {...selection, ...navigation},
    story: {...story, ...storyActions},
    connection: {...connection, startConnection, endConnection},
    timeline: {...timeline, timelinePeople: atlasScene === 'europa' ? PERSONAS : visiblePeople, centerTimelineOnYear: viewport.centerTimelineOnYear},
    tree: {...scope, ...tree, ...lines, ...viewport, visiblePeople, renderPersonBox, miniScaleX, miniScaleY, onMinimapClick},
    map: {initialMapViewport: mapViewportRef.current, recordMapViewport},
  };
  return <ExplorerView vm={vm} loading={loading} loadError={loadError} onRetry={onRetry} ready={ready}/>;
}
