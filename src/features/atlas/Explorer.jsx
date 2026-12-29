import '../public/tables/atlas.js';
import {scrollBehavior} from '../../ui/motion.js';
import {formatHistoricalDate, calendarLabel} from '../../domain/time/historicalDates.js';
import {papalSuccessionPaths, papalVacancyMarkers} from '../../domain/genealogy/papalSuccession.js';
import {useEuropeYearUrl} from './useEuropeYearUrl.js';
import {parseMonth, monthYear, effectiveMonth, isMonthlyYear, stepAtlasDate, MONTHLY_FROM} from '../../domain/time/atlasDate.js';
import {civilRange, personaEnDia} from '../../domain/time/dayModel.js';
import {fueraDeVidaEnDia} from '../../domain/time/monthChronology.js';
import {atlasFilterOptions,personMatchesTerritory} from '../../domain/filters/atlasFilters.js';
import {buildTimelineRows} from './timelineLayout.js';
import {translatedEquivalent} from '../english/routes.js';
import { familyIndex, familyIds, atlasIdsFromLocation, writeAtlasIds } from './progressiveAtlas.js';
import { safeStoryReturn, storyPeopleIds, saveStoryProgress, stepMonth } from '../stories/storyModel.js';
import {resolveStoryNavigation, writeStoryNavigation} from './storyNavigation.js';
import "../../styles/app.css";
import React, { useState, useRef, useEffect, useLayoutEffect, useCallback, useMemo } from "react";
import {reinadosActivos} from "../../domain/government/reigns.js";
import { PERSONAS } from "../../data/personas.js";
import { EVENTOS_HISTORICOS, HISTORIAS } from "../../data/historias.js";
import { DEFAULT_LOCALE, SITE, localeDesdePath, t } from "../../app/i18n.js";
import { textoBusquedaPersona } from "../../domain/people/personPresentation.js";
import { OTRAS_DINASTIAS, GRUPOS_DINASTICOS, getCategoriaDinastía } from "../../domain/genealogy/dynasties.js";
import { SIN_FECHA, normalizaTexto, CATEGORIAS_TITULO, FILTROS_RELACION, ACCENTS, TIMELINE_SCALES, TIMELINE_FIXED_COLUMN, categoriasDeTitulo, cumpleFiltroRelacion } from "./atlasModel.js";
import { slugPublico } from "../../domain/people/personLabels.js";
import { rutaEntidadLocalizada, slugPersonaPorLocale, rutaPublicaDesdePath, personaIdDesdeRuta, valorPorSlug } from "./atlasRoutes.js";
import { setMetaContent, ensureCanonical, setHreflangAlternates } from "../public/headMetadata.js";
import { BY_ID, HIJOS_POR_ID, listaAmantes, siglosDePersona, fechasIncompletas, estaVivaEn, listaParejas } from "../../domain/genealogy/relations.js";
import { splitPartnerComponents, computeTreeLayout, routeFamilyConnectors } from "../../domain/genealogy/treeLayout.js";
import { layoutSelection, SELECTION_TREE_LIMIT } from "../../domain/genealogy/selectionTree.js";
import {
  ancestorsOf, descendantsOf, conjuntoFoco, buildGraph,
  computeParentGroups, rutasEntre,
} from "../../domain/genealogy/relationshipGraph.js";
import {nRomano, nombrePrincipal, TL_MIN, TL_MAX, ANIO_GLOBAL_MAX, inicioEvento, nivelTimelineEvento, anioInicioPersona, anioFinPersona} from "./timelineUtils.js";
import { PersonBox } from "./ExplorerPrimitives.jsx";
import {connectionTree,connectionFromSearch,connectionUrl,routeConnection,CONNECTION_LIMIT} from "../connections/connectionTree.js";
import {selectionEdges,edgePath} from "../connections/selectionLayout.js";
import ExplorerView from "./ExplorerView.jsx";
import { useTreeViewport } from "./useTreeViewport.js";
import { fitPeople, intersectsViewport, pathBounds, uncoveredArea } from "./treeViewport.js";
import { useVirtualRows } from "./useVirtualRows.js";
import { useViewportTask } from "./useViewportTask.js";
import { centeredScroll, personToReveal } from "./virtualRows.js";
import {sanitizeSession} from './atlasSession.js';
import {atlasEntryContext, atlasLanguageUrl, storeLanguageHandoff, consumeLanguageHandoff, canonicalAtlasEntity} from './atlasNavigation.js';
import { useAtlasSession } from "./useAtlasSession.js";
import { useAtlasLayout } from "./useAtlasLayout.js";
import { useFavorites } from "./useFavorites.js";
import { useSavedViews } from "./useSavedViews.js";
import { describeView } from "./savedViews.js";
import { useShareStatus } from "./useShareStatus.js";
import { useDragScroll } from "./useDragScroll.js";
import {TREE_ZOOM, clampZoom, useTreeZoom, zoomFromSearch} from './useTreeZoom.js';
import { useEvidence } from "./useEvidence.js";
import {applyEnglishPersonPresentation,englishLabel,englishPresentationReady,loadEnglishPresentation} from '../english/v6/englishRuntime.js';

// Largest tree that keeps its people on screen while a connection is drawn.
const CONNECTION_TREE_LIMIT = 150;
// Three kinds of family line. Their colours follow the theme (atlas-tree.css).
const FAMILY_LINE = {
  rest: {tone: 'is-rest', order: 0, strokeWidth: 1.05},
  lineage: {tone: 'is-lineage', order: 1, strokeWidth: 1.65},
  close: {tone: 'is-close', order: 2, strokeWidth: 2.05},
};
const SEARCH_TEXT_BY_ID = Object.fromEntries(PERSONAS.map(persona => [persona.id, normalizaTexto([textoBusquedaPersona(persona), nombrePrincipal(persona)].join(" "))]));

export default function Explorer({ initialPanel = null, treeBase: TREE_BASE, loading = false, loadError = false, onRetry, ready = true }) {
  const familyData = useMemo(() => familyIndex(PERSONAS), []);
  const [{session: savedSession, restorePanels}] = useState(() => {
    let storage;
    try { storage = window.sessionStorage; } catch { /* History remains available. */ }
    return atlasEntryContext(window, storage);
  });
  const [atlasIds, setAtlasIds] = useState(() => savedSession ? (savedSession.atlasIds ?? null) : atlasIdsFromLocation(window.location.pathname, window.location.search, familyData));
  useEffect(() => { try { consumeLanguageHandoff(window.sessionStorage); } catch { /* Optional storage. */ } }, []);
  const atlasSet = useMemo(() => atlasIds === null ? null : new Set(atlasIds), [atlasIds]);
  const [atlasUndo, setAtlasUndo] = useState([]);
  const [storyReturn, setStoryReturn] = useState(() => savedSession?.storyReturn || safeStoryReturn(window.location.search));
  const restoringSession = useRef(Boolean(savedSession));
  const initialSearchSignature = useRef(undefined);
  const mapViewportRef = useRef(savedSession?.mapViewport || null);
  const recordMapViewport = useCallback(viewport => { mapViewportRef.current = viewport; }, []);
  const scrollRef = useRef(null);
  // Where the tree was when it last left the screen (Map view, or a phone).
  const treePositionRef = useRef(null);
  const tlScrollRef = useRef(null);
  const timelineListRef = useRef(null);
  const [locale, setLocale] = useState(() => {
    if (typeof window === "undefined") return DEFAULT_LOCALE;
    return localeDesdePath(window.location.pathname);
  });
  // 9.3: the English vocabulary is a separate download. AtlasLoader fetches it
  // before an English Atlas mounts; this covers a later switch to /en/.
  const [englishReady, setEnglishReady] = useState(englishPresentationReady);
  useEffect(() => {
    if (locale !== 'en' || englishReady) return undefined;
    let active = true;
    loadEnglishPresentation().then(() => { if (active) setEnglishReady(true); }).catch(() => {});
    return () => { active = false; };
  }, [locale, englishReady]);
  if (locale === 'en' && englishReady) {
    applyEnglishPersonPresentation(PERSONAS);
    for (const person of PERSONAS) SEARCH_TEXT_BY_ID[person.id]=normalizaTexto([textoBusquedaPersona(person),nombrePrincipal(person)].join(' '));
  }
  const [papalCompact, setPapalCompact] = useState(savedSession?.papalCompact !== false);
  const [europeView, setEuropeView] = useState(savedSession?.europeView || {eventCategory:'all',governmentQuery:'',governmentRegion:'all',peopleLimit:8});
  const updateEuropeView = patch => setEuropeView(value => ({...value,...patch}));
  const [query, setQuery] = useState(savedSession?.query ?? "");
  const [territorialFilterMode,setTerritorialFilterMode]=useState(savedSession?.territorialFilterMode||'associated');
  const [territorios, setTerritorios] = useState(savedSession?.territorios ?? []);
  const [dinastias, setDinastias] = useState(savedSession?.dinastias ?? []);
  const [dinastiasExpandidas, setDinastiasExpandidas] = useState(savedSession?.dinastiasExpandidas ?? []);
  const [territoriosExpandidos, setTerritoriosExpandidos] = useState(savedSession?.territoriosExpandidos ?? []);
  const [titulos, setTitulos] = useState(savedSession?.titulos ?? []);
  const [siglos, setSiglos] = useState(savedSession?.siglos ?? []);
  const [relaciones, setRelaciones] = useState(savedSession?.relaciones ?? []);
  const [hovered, setHovered] = useState(null);
  const [seleccion, setSeleccion] = useState(() => BY_ID[savedSession?.selectedId]
    || BY_ID[new URLSearchParams(window.location.search).get('persona')] || null);
  const [currentSearchIndex, setCurrentSearchIndex] = useState(savedSession?.currentSearchIndex ?? -1);
  const [zoom, setZoom] = useState(() => savedSession?.zoom ?? zoomFromSearch(window.location.search) ?? TREE_ZOOM.base);
  const [mode, setMode] = useState(savedSession?.mode ?? "view");
  const [connectionIds, setConnectionIds] = useState(() => (savedSession?.connectionIds || []).filter(id => BY_ID[id]));
  const [connectionCriterion, setConnectionCriterion] = useState(savedSession?.connectionCriterion || "matrimonio");
  const [focoMenuOpen, setFocoMenuOpen] = useState(false);
  const [focoId, setFocoId] = useState(savedSession?.focoId ?? null);
  const [focoAlcance, setFocoAlcance] = useState(savedSession?.focoAlcance ?? "cercana");
  const [anioGlobal, setAnioGlobal] = useState(() => {
    if (savedSession?.anioGlobal != null) return savedSession.anioGlobal;
    const params = new URLSearchParams(window.location.search);
    // 7.0.0: a link with only `fecha` opens the year of that month.
    const value = params.get('anio') || parseMonth(params.get('fecha'))?.slice(0, 4);
    const year = value ? Number(value) : null;
    return Number.isInteger(year) && year >= 0 && year <= 3000 ? year : (initialPanel === "europa" || new URLSearchParams(window.location.search).get("escena") === "europa" ? 1500 : null);
  });
  const [anioInput, setAnioInput] = useState(anioGlobal != null ? String(anioGlobal) : "");
  // 7.0.0: the month of 1789–1815 shown by Europa (YYYY-MM); null shows December.
  const [fechaMes, setFechaMes] = useState(() => {
    const month = savedSession?.anioGlobal != null ? parseMonth(savedSession.fechaMes) : parseMonth(new URLSearchParams(window.location.search).get('fecha'));
    return month && monthYear(month) === anioGlobal ? month : null;
  });
  // A month belongs to its year: choosing another year forgets it.
  useEffect(() => { if (fechaMes && monthYear(fechaMes) !== anioGlobal) setFechaMes(null); }, [anioGlobal, fechaMes]);
  const cambiarFechaAtlas = useCallback(({year, month}) => {
    setReproduciendoHistoria(false);
    setAnioGlobal(year);
    setAnioInput(String(year));
    setFechaMes(month && monthYear(month) === year ? month : null);
  }, []);
  const [reproduciendoHistoria, setReproduciendoHistoria] = useState(false);

  const [shareStatus, mostrarEstadoCompartir] = useShareStatus();
  const [collapsedIds, setCollapsedIds] = useState(savedSession?.collapsedIds ?? []);
  const [vistasActivas, setVistasActivas] = useState(() => savedSession?.vistasActivas ?? {
    arbol: true,
    mapa: typeof window !== 'undefined' && !window.matchMedia('(max-width: 700px)').matches,
  });
  const { panelesVisibles, filterSectionsOpen, bioSectionsOpen, alternarPanelAuxiliar, alternarSeccionFiltro, alternarSeccionBio, restoreAtlasLayout } = useAtlasLayout(savedSession, restorePanels);
  const [atlasExpansionFeedback, setAtlasExpansionFeedback] = useState(null);
  const [personHistory, setPersonHistory] = useState(savedSession?.personHistory ?? { ids: [], index: -1 });
  const [modoTrabajo, setModoTrabajo] = useState(false);
  const [infoProyecto, setInfoProyecto] = useState(initialPanel === "europa" ? null : initialPanel);
  const [atlasScene,setAtlasScene] = useState(()=>new URLSearchParams(window.location.search).get("escena") === "europa" || initialPanel === "europa" ? "europa" : savedSession?.atlasScene || "atlas");
  const [timelineScaleIndex, setTimelineScaleIndex] = useState(Math.min(TIMELINE_SCALES.length - 1, savedSession?.timelineScaleIndex ?? 1));
  const [timelineMode, setTimelineMode] = useState(savedSession?.timelineMode ?? "ambos");
  const [eventoSeleccionadoId, setEventoSeleccionadoId] = useState(savedSession?.eventoSeleccionadoId ?? null);
  const { favoritos, setFavoritos, favoritosSet, alternarFavorito } = useFavorites();
  const [favoritosOpen, setFavoritosOpen] = useState(false);
  const [soloFavoritos, setSoloFavoritos] = useState(savedSession?.soloFavoritos ?? false);
  const [soloDocumentados, setSoloDocumentados] = useState(savedSession?.soloDocumentados ?? false);
  const storyActionsRef = useRef(null);
  const [historiaActivaId, setHistoriaActivaId] = useState(savedSession?.historiaActivaId ?? null);
  const [historiaPasoIndex, setHistoriaPasoIndex] = useState(savedSession?.historiaPasoIndex ?? 0);
  const focoMenuRef = useRef(null);
  const historiaSnapshotRef = useRef(savedSession?.historiaSnapshot || null);
  const urlStateLoadedRef = useRef(Boolean(savedSession && !savedSession.historiaActivaId));
  const historyPopRef = useRef(false);

  useEffect(() => {
    if (!modoTrabajo || typeof document === "undefined") return undefined;
    document.body.classList.add("atlas-work-mode-active");
    const salirConEscape = (event) => {
      if (event.key === "Escape" && !infoProyecto) setModoTrabajo(false);
    };
    document.addEventListener("keydown", salirConEscape);
    return () => {
      document.body.classList.remove("atlas-work-mode-active");
      document.removeEventListener("keydown", salirConEscape);
    };
  }, [modoTrabajo, infoProyecto]);

  // La geometría base se calcula durante el prebuild/deployment.
  // Solo las vistas filtradas necesitan recalcular layout en el navegador.
  const gen = TREE_BASE.gen;
  const rows = TREE_BASE.rows;
  const graph = useMemo(() => buildGraph(PERSONAS), []);
  // Between two people there can be several shortest paths; the tree draws the one being read.
  const connectionRoutes = useMemo(() => connectionIds.length === 2 ? rutasEntre(graph, connectionIds[0], connectionIds[1], connectionCriterion) : [], [graph, connectionIds, connectionCriterion]);
  const [connectionRouteIndex, setConnectionRouteIndex] = useState(0);
  useEffect(() => { setConnectionRouteIndex(0); }, [connectionIds, connectionCriterion]);
  const connectionRoute = connectionRoutes[Math.min(connectionRouteIndex, connectionRoutes.length - 1)] || null;
  const connectionResult = useMemo(() => connectionRoute ? routeConnection(connectionRoute, connectionCriterion) : connectionTree(graph, connectionIds, connectionCriterion), [graph, connectionIds, connectionCriterion, connectionRoute]);
  const connectionSet = useMemo(() => mode === "conexion" && connectionIds.length >= 2 ? new Set(connectionResult.ids) : null, [mode, connectionResult, connectionIds.length]);
  // The path is drawn inside the reader's own tree. In a very large one it would be
  // scattered, so there it is shown alone.
  const [connectionAlone, setConnectionAlone] = useState(false);
  const connectionFitsTree = Boolean(connectionSet && atlasSet && atlasSet.size <= CONNECTION_TREE_LIMIT && [...atlasSet].some(id => !connectionSet.has(id)));
  const connectionVisible = useMemo(() => connectionSet && (connectionFitsTree && !connectionAlone ? new Set([...atlasSet, ...connectionSet]) : connectionSet), [connectionSet, connectionFitsTree, connectionAlone, atlasSet]);
  const timelinePxPerYear = TIMELINE_SCALES[timelineScaleIndex];
  const timelineTrackWidth = Math.max(1180, Math.round((TL_MAX - TL_MIN) * timelinePxPerYear));
  const eventosOrdenadosTodos = useMemo(() => EVENTOS_HISTORICOS.slice().sort((a, b) => inicioEvento(a) - inicioEvento(b) || a.titulo.localeCompare(b.titulo, "es")), []);
  // Los hitos puramente narrativos de una Historia no forman parte de la cronología
  // general. Reaparecen automáticamente cuando ese paso de Historia está activo.
  const eventosOrdenados = useMemo(() => eventosOrdenadosTodos.filter((evento) => {
    const nivel = nivelTimelineEvento(evento);
    return nivel !== "historia" || evento.id === eventoSeleccionadoId;
  }), [eventosOrdenadosTodos, eventoSeleccionadoId]);

  const eventoSeleccionado = eventosOrdenadosTodos.find((evento) => evento.id === eventoSeleccionadoId) || null;
  const historiaActiva = HISTORIAS.find((historia) => historia.id === historiaActivaId) || null;
  const historiaPasoActual = historiaActiva?.pasos?.[historiaPasoIndex] || null;
  const historiaPersonasSet = useMemo(() => new Set(historiaPasoActual?.personas || (historiaPasoActual?.persona ? [historiaPasoActual.persona] : [])), [historiaPasoActual]);

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;

    const isEnglish = locale === "en";
    document.documentElement.lang = isEnglish ? "en" : "es";

    const personaNombre = seleccion ? (nombrePrincipal(seleccion) || seleccion.nombre) : "";
    const dinastiaUnica = !personaNombre && !historiaActiva && dinastias.length === 1 ? dinastias[0] : "";
    const territorioUnico = !personaNombre && !historiaActiva && !dinastiaUnica && territorios.length === 1 ? territorios[0] : "";

    const pageTitle = isEnglish
      ? "The Tree of Europe | Interactive historical and genealogical atlas"
      : atlasScene === "europa"
        ? `Europa en ${anioGlobal ?? 1500} — ${SITE.name}`
      : personaNombre
        ? t("share.personTitle", { name: personaNombre })
        : historiaActiva?.titulo
          ? `${historiaActiva.titulo} — ${SITE.name}`
          : dinastiaUnica
            ? `${dinastiaUnica} — ${SITE.name}`
            : territorioUnico
              ? `${territorioUnico} — ${SITE.name}`
              : t("meta.defaultTitle");

    const description = isEnglish
      ? "Explore the families, dynasties, reigns and political connections that shaped Europe between 1200 and 1800."
      : atlasScene === "europa"
        ? `Mapa político, acontecimientos, protagonistas y gobiernos de Europa en ${anioGlobal ?? 1500}.`
      : personaNombre
        ? `Explora a ${personaNombre}: parentescos, cronología, reinados y territorios en ${SITE.name}.`
        : historiaActiva?.descripcion
          || (dinastiaUnica ? `Explora la dinastía ${dinastiaUnica} en ${SITE.name}.` : "")
          || (territorioUnico ? `Explora las personas, reinados y conexiones históricas de ${territorioUnico} en ${SITE.name}.` : "")
          || t("meta.defaultDescription");

    const canonicalBase = SITE.publicUrl || window.location.origin;
    const spanishEntityPath = seleccion
      ? rutaEntidadLocalizada("es", "persona", slugPersonaPorLocale(seleccion, "es"))
      : historiaActiva
        ? rutaEntidadLocalizada("es", "historia", slugPublico(historiaActiva.titulo))
        : dinastiaUnica
          ? rutaEntidadLocalizada("es", "dinastia", slugPublico(dinastiaUnica))
          : territorioUnico
            ? rutaEntidadLocalizada("es", "territorio", slugPublico(territorioUnico))
            : "/es";
    const entityCanonicalPath = isEnglish
      ? (seleccion
          ? rutaEntidadLocalizada("en", "persona", slugPersonaPorLocale(seleccion, "en"))
          : translatedEquivalent(spanishEntityPath, "en") || "/en")
      : spanishEntityPath;
    const canonicalPath = atlasScene === "europa" ? (isEnglish ? "/en" : "/es") : entityCanonicalPath;
    const canonicalUrl = new URL(canonicalPath, canonicalBase).toString();

    document.title = pageTitle;
    setMetaContent('meta[name="description"]', { name: "description" }, description);
    setMetaContent('meta[property="og:site_name"]', { property: "og:site_name" }, isEnglish ? "The Tree of Europe" : SITE.name);
    setMetaContent('meta[property="og:title"]', { property: "og:title" }, pageTitle);
    setMetaContent('meta[property="og:description"]', { property: "og:description" }, description);
    setMetaContent('meta[property="og:type"]', { property: "og:type" }, "website");
    setMetaContent('meta[property="og:locale"]', { property: "og:locale" }, isEnglish ? "en_GB" : "es_ES");
    setMetaContent('meta[property="og:url"]', { property: "og:url" }, canonicalUrl);
    setMetaContent('meta[name="twitter:card"]', { name: "twitter:card" }, "summary");
    setMetaContent('meta[name="twitter:title"]', { name: "twitter:title" }, pageTitle);
    setMetaContent('meta[name="twitter:description"]', { name: "twitter:description" }, description);
    ensureCanonical(canonicalUrl);

    const esPath = atlasScene === "europa" ? "/es" : spanishEntityPath;
    const enPersonSlug = atlasScene !== "europa" && seleccion ? slugPersonaPorLocale(seleccion, "en") : null;
    const alternates = [
      { hreflang: "es", href: new URL(esPath, canonicalBase).toString() },
      { hreflang: "x-default", href: new URL(esPath, canonicalBase).toString() },
    ];
    if (atlasScene === "europa" || isEnglish || (!seleccion && !historiaActiva && !dinastiaUnica && !territorioUnico)) {
      alternates.push({ hreflang: "en", href: new URL(isEnglish?canonicalPath:"/en", canonicalBase).toString() });
    } else if (enPersonSlug) {
      alternates.push({ hreflang: "en", href: new URL(rutaEntidadLocalizada("en", "persona", enPersonSlug), canonicalBase).toString() });
    }
    setHreflangAlternates(alternates);
  }, [locale, seleccion, historiaActiva, dinastias, territorios, atlasScene, anioGlobal]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const normalizarRuta = () => {
      const { pathname, search, hash } = window.location;
      const prefijo = pathname.match(/^\/(es|en)(?=\/|$)/);
      if (prefijo) {
        setLocale(prefijo[1]);
        return;
      }

      // Compatibilidad con los enlaces antiguos: /persona/..., /historia/...
      // pasan a su equivalente /es/... sin recargar la SPA.
      const legacy = rutaPublicaDesdePath(pathname);
      let nuevaRuta = "/es/";
      if (legacy?.tipo && legacy?.slug) {
        nuevaRuta = rutaEntidadLocalizada("es", legacy.tipo, legacy.slug);
      } else if (pathname && pathname !== "/") {
        nuevaRuta = `/es${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
      }
      window.history.replaceState(window.history.state, "", `${nuevaRuta}${search}${hash}`);
      setLocale("es");
    };

    normalizarRuta();
    window.addEventListener("popstate", normalizarRuta);
    return () => window.removeEventListener("popstate", normalizarRuta);
  }, []);

  useEffect(() => {
    if (!focoMenuOpen) return undefined;
    const cerrarFuera = (event) => {
      if (!focoMenuRef.current?.contains(event.target)) setFocoMenuOpen(false);
    };
    document.addEventListener("pointerdown", cerrarFuera);
    return () => document.removeEventListener("pointerdown", cerrarFuera);
  }, [focoMenuOpen]);

  useEffect(() => {
    if (!favoritos.length && soloFavoritos) setSoloFavoritos(false);
  }, [favoritos, soloFavoritos]);

  useEffect(() => {
    if (!infoProyecto || typeof document === "undefined") return undefined;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const cerrarConEscape = (event) => {
      if (event.key === "Escape") setInfoProyecto(null);
    };
    document.addEventListener("keydown", cerrarConEscape);
    return () => {
      document.body.style.overflow = anterior;
      document.removeEventListener("keydown", cerrarConEscape);
    };
  }, [infoProyecto]);

  const opciones = useMemo(() => {
    const filterHierarchy=atlasFilterOptions(PERSONAS);
    const uniq=arr=>[...new Set(arr)];
    const siglosDisponibles = uniq(PERSONAS.flatMap(siglosDePersona)).sort((a, b) => a - b);
    const hayPersonasSinFecha = PERSONAS.some(fechasIncompletas);

    return {
      ...filterHierarchy,
      titulos: CATEGORIAS_TITULO.filter((categoria) => PERSONAS.some((persona) => categoria.test(normalizaTexto(persona.titulo)))),
      siglos: siglosDisponibles,
      hayPersonasSinFecha,
      relaciones: FILTROS_RELACION,
    };
  }, []);

  // The profile stays on the chosen person: a pointer crossing the tree only lights up the family lines.
  const personaBio = seleccion || (hovered ? BY_ID[hovered] : null);

  const toggle = (setter, arr, v) => setter(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const focoSet = useMemo(() => {
    if (mode !== "foco" || !focoId) return null;
    return conjuntoFoco(focoId, focoAlcance);
  }, [mode, focoId, focoAlcance]);

  useEffect(() => {
    if (mode === 'foco' && focoId) centerOn(focoId);
  }, [mode, focoId, focoAlcance]);

  const collapsedSet = useMemo(() => new Set(collapsedIds), [collapsedIds]);
  const hiddenByCollapse = useMemo(() => {
    const ocultos = new Set();
    collapsedIds.forEach((rootId) => {
      const descendientes = descendantsOf(rootId);
      descendientes.delete(rootId);
      descendientes.forEach((id) => ocultos.add(id));

      // Los cónyuges y amantes de una persona ocultada forman parte visual de
      // esa rama, pero no propagamos el cierre hacia sus familias de origen.
      const antepasadosRaiz = ancestorsOf(rootId);
      descendientes.forEach((id) => {
        listaParejas(BY_ID[id]).forEach((partnerId) => {
          if (partnerId !== rootId && !antepasadosRaiz.has(partnerId)) ocultos.add(partnerId);
        });
      });
    });
    return ocultos;
  }, [collapsedIds]);

  const toggleDescendants = useCallback((id) => {
    setCollapsedIds((actuales) =>
      actuales.includes(id) ? actuales.filter((actual) => actual !== id) : [...actuales, id]
    );
  }, []);

  const ajustarAnio = useCallback((valor) => {
    const numero = Number(valor);
    if (!Number.isFinite(numero)) return null;
    return Math.max(TL_MIN, Math.min(ANIO_GLOBAL_MAX, Math.round(numero)));
  }, []);

  const actualizarAnioDesdeRango = useCallback((valor) => {
    const ajustado = ajustarAnio(valor);
    if (!Number.isFinite(ajustado)) return;
    setReproduciendoHistoria(false);
    setAnioGlobal(ajustado);
    setAnioInput(String(ajustado));
  }, [ajustarAnio]);

  const confirmarAnioEscrito = useCallback(() => {
    setReproduciendoHistoria(false);
    const limpio = anioInput.trim();
    if (!limpio) {
      setAnioGlobal(null);
      setAnioInput("");
      return;
    }
    const ajustado = ajustarAnio(limpio);
    if (!Number.isFinite(ajustado)) {
      setAnioInput(Number.isFinite(anioGlobal) ? String(anioGlobal) : "");
      return;
    }
    setAnioGlobal(ajustado);
    setAnioInput(String(ajustado));
  }, [ajustarAnio, anioGlobal, anioInput]);

  const restablecerAnio = useCallback(() => {
    setReproduciendoHistoria(false);
    setAnioGlobal(null);
    setAnioInput("");
  }, []);

  const moverAnioHistoria = useCallback((delta) => {
    setReproduciendoHistoria(false);
    setAnioGlobal((actual) => {
      const base = Number.isFinite(actual)
        ? actual
        : (delta >= 0 ? TL_MIN - delta : ANIO_GLOBAL_MAX - delta);
      const siguiente = Math.max(TL_MIN, Math.min(ANIO_GLOBAL_MAX, base + delta));
      setAnioInput(String(siguiente));
      return siguiente;
    });
  }, []);

  const alternarReproduccionHistoria = useCallback(() => {
    setReproduciendoHistoria((actual) => {
      if (!actual && (!Number.isFinite(anioGlobal) || anioGlobal >= ANIO_GLOBAL_MAX && (!fechaMes || fechaMes === `${ANIO_GLOBAL_MAX}-12`))) {
        setAnioGlobal(TL_MIN);
        setAnioInput(String(TL_MIN));
        setFechaMes(null);
      }
      return !actual;
    });
  }, [anioGlobal, fechaMes]);

  // 7.16.0: the player goes by years until 1788 and by months from January 1789 to December 1815,
  // in the Atlas as in Europa.
  const fechaAtlasRef = useRef({year: anioGlobal, month: fechaMes});
  useEffect(() => { fechaAtlasRef.current = {year: anioGlobal, month: fechaMes}; }, [anioGlobal, fechaMes]);
  useEffect(() => {
    if (!reproduciendoHistoria) return undefined;
    let timer = null;
    const tick = () => {
      const {year, month} = fechaAtlasRef.current;
      const base = Number.isFinite(year) ? year : TL_MIN;
      const next = isMonthlyYear(base) || base + 1 === MONTHLY_FROM
        ? stepAtlasDate({year: base, month: month || (isMonthlyYear(base) ? `${base}-01` : null)}, 1, {min: TL_MIN, max: ANIO_GLOBAL_MAX})
        : {year: Math.min(ANIO_GLOBAL_MAX, base + 1), month: null};
      const done = next.year >= ANIO_GLOBAL_MAX && (!isMonthlyYear(next.year) || next.month === `${ANIO_GLOBAL_MAX}-12`);
      fechaAtlasRef.current = next;
      setAnioGlobal(next.year);
      setAnioInput(String(next.year));
      setFechaMes(next.month);
      if (done) { setReproduciendoHistoria(false); return; }
      timer = window.setTimeout(tick, isMonthlyYear(next.year) ? 300 : 500);
    };
    timer = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timer);
  }, [reproduciendoHistoria]);

  const mostrarArbol = vistasActivas.arbol;
  const mostrarMapa = vistasActivas.mapa;
  const mostrarFiltros = panelesVisibles.filtros;
  const mostrarBiografia = panelesVisibles.biografia;
  const mostrarCronologia = panelesVisibles.cronologia;
  const vistaPrincipal = mostrarArbol && mostrarMapa ? "ambos" : (mostrarArbol ? "arbol" : "mapa");

  // 7.16.0: inside 1789–1815 a chosen month decides who is alive and who rules (its last day).
  const diaAtlas = useMemo(() => fechaMes && monthYear(fechaMes) === anioGlobal ? civilRange(fechaMes).last : null, [fechaMes, anioGlobal]);
  const personasVivasEnAnio = useMemo(() =>
    Number.isFinite(anioGlobal) ? PERSONAS.filter((persona) => estaVivaEn(persona, anioGlobal) && !fueraDeVidaEnDia(persona, diaAtlas)) : [],
  [anioGlobal, diaAtlas]);
  const gobernantesActivosEnAnio = useMemo(() =>
    Number.isFinite(anioGlobal)
      ? PERSONAS.filter((persona) => reinadosActivos(personaEnDia(persona, diaAtlas), anioGlobal, { soloEfectivos: true }).length > 0)
      : [],
  [anioGlobal, diaAtlas]);
  const vivasEnFechaSet = useMemo(() => new Set(personasVivasEnAnio.map(p => p.id)), [personasVivasEnAnio]);
  const gobernandoEnFechaSet = useMemo(() => new Set(gobernantesActivosEnAnio.map(p => p.id)), [gobernantesActivosEnAnio]);

  // Los filtros distintos se combinan con AND. Dentro de un mismo grupo
  // (varios territorios, dinastías, categorías, siglos o relaciones) se usa
  // OR, que suele ser el comportamiento más útil al explorar una genealogía.
  const matches = (persona) => {
    if (!persona) return false;
    if (connectionVisible) return connectionVisible.has(persona.id);
    if (soloDocumentados && !documentedPeopleSet.has(persona.id)) return false;
    if (!focoSet && atlasSet && !atlasSet.has(persona.id)) return false;
    if (!focoSet && hiddenByCollapse.has(persona.id)) return false;
    if (focoSet && !focoSet.has(persona.id)) return false;
    if (soloFavoritos && !favoritosSet.has(persona.id)) return false;

    if (territorios.length) {
      const coincideTerritorio = territorios.some(filtro=>personMatchesTerritory(persona,filtro,anioGlobal,territorialFilterMode==='government'));
      if (!coincideTerritorio) return false;
    }

    if (dinastias.length) {
      const coincideDinastia = dinastias.some((filtro) => {
        if (filtro === persona.dinastia) return true;
        if (filtro === OTRAS_DINASTIAS) return opciones.otrasDinastias.has(persona.dinastia);
        return (GRUPOS_DINASTICOS[filtro] || []).includes(persona.dinastia);
      });
      if (!coincideDinastia) return false;
    }

    if (titulos.length) {
      const categorias = categoriasDeTitulo(persona);
      if (!titulos.some((categoria) => categorias.includes(categoria))) return false;
    }

    if (siglos.length) {
      const siglosPersona = siglosDePersona(persona);
      const coincidePeriodo = siglos.some((filtro) =>
        filtro === SIN_FECHA ? fechasIncompletas(persona) : siglosPersona.includes(filtro)
      );
      if (!coincidePeriodo) return false;
    }

    if (relaciones.length && !relaciones.some((filtro) => cumpleFiltroRelacion(persona, filtro))) return false;
    return true;
  };

  // 15.6.0: the evidence comes with whatever shows it: here, the «documented» filter,
  // which shows nobody rather than everybody until it arrives.
  const evidence = useEvidence(soloDocumentados);
  const documentedPeopleSet = useMemo(() => soloDocumentados
    ? new Set(evidence ? PERSONAS.filter(evidence.hasDocumentedClaim).map(person => person.id) : []) : null, [soloDocumentados, evidence]);
  const visiblePeople = useMemo(() => PERSONAS.filter(matches), [atlasSet, connectionVisible, hiddenByCollapse, focoSet, soloFavoritos, favoritosSet, soloDocumentados, documentedPeopleSet, territorios, dinastias, titulos, siglos, relaciones, opciones.otrasDinastias,anioGlobal,territorialFilterMode]);
  const timelinePeople=atlasScene==='europa'?PERSONAS:visiblePeople;
  const timelineRows = useMemo(()=>timelineMode === 'eventos' ? [] : buildTimelineRows(timelinePeople,timelinePxPerYear),[timelinePeople,timelinePxPerYear,timelineMode]);
  const timelineVirtual = useVirtualRows(timelineRows, tlScrollRef, timelineListRef, mostrarCronologia);
  // A packed lane can contain several people; all retain their own navigation anchor.
  for(const row of timelineVirtual.items) for(const entry of row.people || []) timelineVirtual.byKey.set(`person:${entry.person.id}`,row);
  const visibleIds = visiblePeople.map((persona) => persona.id);
  const visibleSignature = visibleIds.join("|");
  // 6.3.2: una selección parcial calcula sus propias filas (hermanos juntos,
  // hijos una fila por debajo); el árbol completo usa la base precalculada.
  const selectionTree = useMemo(() => {
    if (visiblePeople.length === PERSONAS.length || visiblePeople.length > SELECTION_TREE_LIMIT) return null;
    return layoutSelection(visiblePeople, BY_ID, HIJOS_POR_ID, {papalCompact});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleSignature, papalCompact]);
  // 6.3.3: columnas por dinastía del árbol completo, para una selección muy grande.
  const baseColumns = useMemo(() => new Map(Object.entries(TREE_BASE.columns || {})), [TREE_BASE.columns]);
  const treeGen = useMemo(() => selectionTree ? {...gen, ...selectionTree.gen} : gen, [selectionTree, gen]);
  const inheritedRows = useMemo(() => {
    if (selectionTree) return null;
    const visible = new Set(visibleIds);
    return rows.map((row) =>
      row.flatMap((unit) => {
        const visibleIdsEnUnidad = unit.filter((id) => visible.has(id));
        return splitPartnerComponents(visibleIdsEnUnidad, BY_ID);
      })
    );
    // La firma contiene exactamente los IDs visibles y mantiene el layout
    // estable cuando solo cambia el texto de búsqueda.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows, visibleSignature, selectionTree]);
  const visibleRows = selectionTree ? selectionTree.rows : inheritedRows;
  const treeLayout = useMemo(() => {
    const layout = selectionTree ? selectionTree.layout
      : visiblePeople.length === PERSONAS.length && papalCompact ? TREE_BASE.layout : computeTreeLayout(visibleRows, BY_ID, HIJOS_POR_ID, {columnOf: baseColumns, papalCompact});
    return layout;
  }, [visibleRows, selectionTree, visiblePeople.length, TREE_BASE.layout, baseColumns, papalCompact]);
  const positions = treeLayout.positions;
  const treeViewport = useTreeViewport(scrollRef, zoom, mostrarArbol);
  const renderedTreeUnits = useMemo(() => treeLayout.units.filter(unit => intersectsViewport(unit, treeViewport)), [treeLayout.units, treeViewport]);
  // One card at a time takes part in Tab: the chosen person or, if it is out of view, the one nearest the centre.
  // The arrows go to the others, so leaving the tree takes a single key and not hundreds.
  const tabStopId = useMemo(() => {
    const boxes = renderedTreeUnits.flatMap(unit => unit.boxes.map(box => ({id: box.id, x: unit.x + unit.width / 2, y: unit.y + unit.height / 2})));
    if (boxes.some(box => box.id === seleccion?.id)) return seleccion.id;
    const x = treeViewport ? treeViewport.x + treeViewport.width / 2 : 0, y = treeViewport ? treeViewport.y + treeViewport.height / 2 : 0;
    const far = box => Math.hypot(box.x - x, box.y - y);
    return boxes.reduce((near, box) => !near || far(box) < far(near) ? box : near, null)?.id;
  }, [renderedTreeUnits, seleccion?.id, treeViewport]);
  // The canvas has a minimum width; `people` is where the last person ends.
  const canvasSize = { w: treeLayout.width, h: treeLayout.height, people: treeLayout.units.reduce((end, unit) => Math.max(end, unit.x + unit.width), 0) };

  const queueViewport = useViewportTask((task, secondPass) => {
    const tree = scrollRef.current, timeline = tlScrollRef.current, list = timelineListRef.current;
    const previousTimeline = timeline && { left: timeline.scrollLeft, top: timeline.scrollTop };
    if (task.treeId && tree && positions[task.treeId] && !secondPass) {
      const clear = uncoveredArea(tree);
      const target = centeredScroll(positions[task.treeId], zoom, {clientWidth:clear.width,clientHeight:clear.height});
      tree.scrollTo({ left: Math.max(0, target.left + clear.margin - clear.left), top: target.top, behavior: scrollBehavior() });
    }
    const fitted = !secondPass && tree ? (task.fit || []).map(id => positions[id]).filter(Boolean) : [];
    if (fitted.length) {
      const target = fitPeople(fitted, uncoveredArea(tree));
      if (target.zoom === zoom) tree.scrollTo({ left: target.left, top: target.top, behavior: "instant" });
      else {
        pendingZoomCenterRef.current = { x: (target.left + tree.clientWidth / 2) / target.zoom, y: (target.top + tree.clientHeight / 2) / target.zoom };
        setZoom(target.zoom);
      }
    }
    if (task.treeCenter && tree && !secondPass) {
      tree.scrollTo({ left: task.treeCenter.x * zoom - tree.clientWidth / 2, top: task.treeCenter.y * zoom - tree.clientHeight / 2, behavior: "instant" });
    }
    if (task.revealPeople && tree && !secondPass && !task.treeCenter && !positions[task.treeId]) {
      const {left, width} = uncoveredArea(tree);
      const id = personToReveal(positions, visibleIds, {left: (tree.scrollLeft + left) / zoom, top: tree.scrollTop / zoom, width: width / zoom, height: tree.clientHeight / zoom}, seleccion?.id);
      if (id) tree.scrollTo({ ...centeredScroll(positions[id], zoom, tree), behavior: "instant" });
    }
    if (task.timelineScroll && timeline) {
      const anchor = timelineVirtual.byKey.get(task.timelineAnchor?.key);
      timeline.scrollTo({ ...task.timelineScroll, ...(anchor && list ? { top: list.offsetTop + anchor.start + task.timelineAnchor.offset } : {}), behavior: "instant" });
    }
    const row = task.timelineId && timelineVirtual.byKey.get(`person:${task.timelineId}`);
    const person = task.timelineId && BY_ID[task.timelineId];
    const start = anioInicioPersona(person), end = anioFinPersona(person);
    const year = Number.isFinite(task.timelineYear) ? task.timelineYear : Number.isFinite(start) ? (start + (end ?? start)) / 2 : null;
    if (timeline && (row || Number.isFinite(year))) {
      const left = Number.isFinite(year)
        ? TIMELINE_FIXED_COLUMN + (year - TL_MIN) * timelinePxPerYear - (timeline.clientWidth + TIMELINE_FIXED_COLUMN) / 2
        : timeline.scrollLeft;
      timeline.scrollTo({ left: Math.max(0, left), top: row && list ? list.offsetTop + row.start + row.size / 2 - timeline.clientHeight / 2 : timeline.scrollTop, behavior: "instant" });
    }
    return timeline && (Math.abs(timeline.scrollTop - previousTimeline.top) > 0.5 || Math.abs(timeline.scrollLeft - previousTimeline.left) > 0.5);
  }, task => JSON.stringify([
    zoom, positions[task.treeId], timelineVirtual.byKey.get(`person:${task.timelineId}`)?.start,
    timelineVirtual.byKey.get(`person:${task.timelineId}`)?.size, timelineVirtual.total,
    timelinePxPerYear, timelineListRef.current?.offsetTop,
    ...[scrollRef, tlScrollRef].flatMap(ref => [ref.current?.clientWidth, ref.current?.clientHeight, ref.current?.scrollHeight]),
  ]), [scrollRef, tlScrollRef]);

  // Choosing a filter redraws the tree: bring someone back into view if nobody is left there.
  const filterKey = [territorios, dinastias, titulos, siglos, relaciones, soloFavoritos, documentedPeopleSet?.size ?? null, territorios.length ? [territorialFilterMode, anioGlobal] : null].map(value => JSON.stringify(value)).join('|');
  const filtering = soloFavoritos || soloDocumentados || [territorios, dinastias, titulos, siglos, relaciones].some(list => list.length);
  const previousFilterKey = useRef(null);
  useEffect(() => {
    if (!ready || previousFilterKey.current === filterKey) return;
    const first = previousFilterKey.current === null;
    previousFilterKey.current = filterKey;
    if (!historiaActiva && (!first || filtering)) queueViewport({ revealPeople: true });
  }, [filterKey, filtering, historiaActiva, queueViewport, ready]);

  const previousPapalCompact = useRef(papalCompact);
  useEffect(() => {
    if (previousPapalCompact.current === papalCompact) return;
    previousPapalCompact.current = papalCompact;
    if (seleccion?.id && positions[seleccion.id]) queueViewport({treeId: seleccion.id, treeCenter: null});
  }, [papalCompact, seleccion?.id, positions, queueViewport]);

  const saveAtlasSession = useAtlasSession({
    ...savedSession, ready, atlasIds, query, territorios, territorialFilterMode, dinastias, titulos, siglos, relaciones, collapsedIds,
    dinastiasExpandidas, territoriosExpandidos, selectedId: seleccion?.id || null,
    currentSearchIndex, zoom, mode, connectionIds, connectionCriterion, focoId, focoAlcance,
    anioGlobal, fechaMes, atlasScene, vistasActivas, panelesVisibles, personHistory, timelineScaleIndex, timelineMode, europeView, papalCompact,
    eventoSeleccionadoId, soloFavoritos, soloDocumentados, historiaActivaId, historiaPasoIndex, storyReturn, historiaSnapshot: historiaSnapshotRef.current,
  }, scrollRef, tlScrollRef, () => {
    const top = tlScrollRef.current && timelineListRef.current ? tlScrollRef.current.scrollTop - timelineListRef.current.offsetTop : null;
    const anchor = top !== null && timelineVirtual.items.find(row => row.start + row.size >= top);
    return { mapViewport: mapViewportRef.current, ...(anchor ? { timelineAnchor: { key: anchor.key, offset: top - anchor.start } } : {}) };
  });
  useLayoutEffect(() => {
    if (!ready || !restoringSession.current || !savedSession) return;
    restoringSession.current = false;
    queueViewport({ treeCenter: savedSession.treeCenter, timelineScroll: savedSession.timelineScroll, timelineAnchor: savedSession.timelineAnchor });
  }, [savedSession, queueViewport, ready]);

  // Coincidencias del buscador: solo entre las personas que ya son visibles
  // según los filtros de chips (si una persona está oculta por un filtro,
  // no tiene sentido "encontrarla" con el buscador).
  const queryTrim = normalizaTexto(query);
  const searchMatchIds = useMemo(() => {
    if (!queryTrim) return [];
    return PERSONAS.filter((persona) => {
      return SEARCH_TEXT_BY_ID[persona.id].includes(queryTrim);
    }).map((persona) => persona.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryTrim]);
  const searchMatchSet = useMemo(() => new Set(searchMatchIds), [searchMatchIds]);
  const searchSignature = searchMatchIds.join("|");
  const searchCurrentId = searchMatchIds.length ? searchMatchIds[((currentSearchIndex % searchMatchIds.length) + searchMatchIds.length) % searchMatchIds.length] : null;

  // La búsqueda del Atlas incluye otros tipos de contenido. El árbol solo se
  // desplaza cuando la persona se elige expresamente en los resultados.
  useEffect(() => {
    const signature = `${queryTrim}|${searchSignature}`;
    if (savedSession && initialSearchSignature.current === undefined) initialSearchSignature.current = signature;
    if (initialSearchSignature.current === signature) return;
    initialSearchSignature.current = null;
    setCurrentSearchIndex(0);
    // `searchSignature` también cambia cuando un filtro altera las coincidencias.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryTrim, searchSignature]);

  const irACoincidencia = (dir) => {
    if (!searchMatchIds.length) return;
    const next = ((currentSearchIndex + dir) % searchMatchIds.length + searchMatchIds.length) % searchMatchIds.length;
    setCurrentSearchIndex(next);
    seleccionarPersonaPorId(searchMatchIds[next], { centrar: Boolean(positions[searchMatchIds[next]]) });
  };

  const limpiarSoloFiltros = () => { setTerritorios([]); setDinastias([]); setTitulos([]); setSiglos([]); setRelaciones([]); setSoloFavoritos(false); setSoloDocumentados(false); };
  const limpiar = () => { setQuery(""); limpiarSoloFiltros(); };

  const lineage = hovered
    ? ancestorsOf(hovered)
    : (seleccion?.id ? ancestorsOf(seleccion.id) : new Set());

  const groupsByRow = useMemo(() => computeParentGroups(PERSONAS, treeGen), [treeGen]);

  const routing = useMemo(() => routeFamilyConnectors({
    groupsByRow,
    positions,
    pairContacts: treeLayout.pairContacts,
    gen: treeGen,
    rows: visibleRows,
    rowBands: treeLayout.rowBands,
    canvasWidth: treeLayout.width,
  }), [groupsByRow, positions, treeLayout.pairContacts, treeGen, visibleRows, treeLayout.rowBands, treeLayout.width]);

  const relacionFocoId = hovered || seleccion?.id || null;
  const amantesFoco = new Set(relacionFocoId ? listaAmantes(BY_ID[relacionFocoId]) : []);

  const styleForFamilyLine = ({ parentIds, childIds, allChildIds = childIds, childId = null }) => {
    const relevantChildren = childId ? [childId] : childIds;
    const isImmediate = Boolean(
      relacionFocoId
      && (parentIds.includes(relacionFocoId) || allChildIds.includes(relacionFocoId) || relevantChildren.includes(relacionFocoId))
    );
    const isLineage = relevantChildren.some((cid) =>
      lineage.has(cid) && parentIds.some((pid) => lineage.has(pid))
    );

    // While connecting people, only the path between them stands out.
    if (connectionSet) return FAMILY_LINE.rest;
    if (isImmediate) return FAMILY_LINE.close;
    if (isLineage) return FAMILY_LINE.lineage;
    return FAMILY_LINE.rest;
  };

  // Mantener el SVG montado permite actualizar colores sin recrear todas las líneas.
  const connectorLayerKey = visibleSignature;

  // The connection between people, drawn over the usual lines of the tree.
  const connectionLines = !connectionSet ? [] : connectionResult.edges.map((edge, i) => {
    const a = positions[edge.from], b = positions[edge.to];
    if (!a || !b) return null;
    let d = null;
    if (edge.type === "sangre") {
      const child = BY_ID[edge.to]?.padre === edge.from || BY_ID[edge.to]?.madre === edge.from ? edge.to : edge.from;
      const parent = child === edge.to ? edge.from : edge.to;
      d = routing.families.find(family => family.parentIds.includes(parent) && family.childIds.includes(child))?.branches.find(branch => branch.childId === child)?.lineD;
    } else if (a.y !== b.y) {
      const [upper, lower] = a.y < b.y ? [a, b] : [b, a];
      d = `M ${upper.x + upper.w / 2} ${upper.y + upper.h} L ${lower.x + lower.w / 2} ${lower.y}`;
    }
    return <path key={`connection-${edge.from}-${edge.to}`} className={`connection-line is-${edge.type}`} d={d || edgePath(edge, positions, i)} fill="none"/>;
  });

  // Only the lines that cross the part of the tree in view are drawn: the whole tree has more than five thousand.
  const connectorBounds = useMemo(() => new Map(), [routing]);
  const lineInView = d => {
    if (!d) return false;
    if (!connectorBounds.has(d)) connectorBounds.set(d, pathBounds(d));
    return intersectsViewport(connectorBounds.get(d), treeViewport);
  };
  const familyLine = (key, part, d, {order: _order, tone, ...lineStyle}) => <path key={`family-${key}-${part}`}
    className={`family-connector family-connector-${part.split('-')[0]} ${tone}`} d={d} fill="none" strokeLinecap="round" strokeLinejoin="round" {...lineStyle}/>;

  // The lines of the chosen person's family go last, so that no other line crosses over them.
  const connectors = routing.families.flatMap(family => {
    const trunk = lineInView(family.trunkD), buses = (family.busDs || []).map((d, index) => [d, index]).filter(([d]) => lineInView(d));
    const branches = family.branches.filter(branch => lineInView(branch.d));
    return trunk || buses.length || branches.length ? [{family, trunk, buses, branches, shared: styleForFamilyLine(family)}] : [];
  }).sort((a, b) => a.shared.order - b.shared.order).map(({family, trunk, buses, branches, shared}) => <React.Fragment key={`family-${family.key}`}>
    {trunk && familyLine(family.key, 'trunk', family.trunkD, shared)}
    {buses.map(([d, index]) => familyLine(family.key, `bus-${index}`, d, shared))}
    {branches.map(branch => familyLine(family.key, `branch-${branch.childId}`, branch.d, styleForFamilyLine({...family, childId: branch.childId})))}
  </React.Fragment>);

  // 6.3.2: una pareja que la selección deja en filas contiguas se une con una
  // línea discontinua entre sus fichas.
  const crossPartnerLines = (treeLayout.crossPartners || []).map(({key, upper, lower}) => {
    const a = positions[upper], b = positions[lower];
    if (!a || !b) return null;
    const focus = relacionFocoId === upper || relacionFocoId === lower;
    return <path key={`partners-${key}`} className={`family-connector family-connector-partners ${focus ? FAMILY_LINE.close.tone : FAMILY_LINE.rest.tone}`}
      d={`M ${a.x + a.w / 2} ${a.y + a.h} L ${b.x + b.w / 2} ${b.y}`} fill="none" strokeDasharray="6 5"
      strokeWidth={focus ? 2.05 : 1.25}/>;
  });

  const papalLines = connectionSet && connectionVisible === connectionSet ? [] : papalSuccessionPaths(positions).filter(({d}) => lineInView(d)).map(({from, to, kind, d}) =>
    <path key={`papal-${from}-${to}`} className="papal-succession-connector" d={d}
      fill="none" stroke="#9B8246" strokeWidth={2} strokeDasharray="7 5">
      <title>{({roman:locale==='en'?'Papal succession':'Sucesión pontificia',succession:locale==='en'?'Succession within an obedience':'Sucesión dentro de una obediencia',split:locale==='en'?'Rival obedience':'Obediencia rival',council:locale==='en'?'Conciliar settlement':'Resolución conciliar',deposition:locale==='en'?'Deposition at Constance; Benedict XIII continued his claim':'Deposición en Constanza; Benedicto XIII mantuvo su pretensión',reconciliation:locale==='en'?'Felix V’s resignation and recognition of Nicholas V, 1449':'Renuncia de Félix V y reconocimiento de Nicolás V, 1449'})[kind]}</title>
    </path>);

  const vacancyLabels = connectionSet ? [] : papalVacancyMarkers(positions).filter(v => intersectsViewport({x:v.x,y:v.y,width:v.w,height:v.h}, treeViewport)).map(v => <div key={`vacancy-${v.from}`} className="papal-vacancy" role="note" aria-label={`${v.romanOnly?(locale==='en'?'Roman see vacant':'Sede romana vacante'):'Sede vacante'} · ${formatHistoricalDate(v.inicio,locale)} – ${formatHistoricalDate(v.fin,locale)} · ${calendarLabel(v.inicio.calendario,locale)}`} style={{left:v.x,top:v.y,width:v.w,height:v.h}} title={`${formatHistoricalDate(v.inicio,locale)} – ${formatHistoricalDate(v.fin,locale)} · ${calendarLabel(v.inicio.calendario,locale)}`}>
    <span>{v.romanOnly ? (locale==='en'?'Roman line vacant':'Sede romana vacante') : (locale==='en'?'Sede vacante':'Sede vacante')}</span><small>{v.inicio.valor.slice(0,4)}–{v.fin.valor.slice(0,4)}</small>
  </div>);

  const scrollBy = (dx, dy) => scrollRef.current?.scrollBy({ left: dx, top: dy, behavior: scrollBehavior() });
  const { onPointerDown, onPointerMove, endDrag } = useDragScroll(scrollRef);
  useTreeZoom(scrollRef, zoom, setZoom, mostrarArbol && ready);

  const centerOn = id => queueViewport({ treeId: id, treeCenter: null, fit: null });

  // The whole path comes into view each time it changes.
  useEffect(() => { if (connectionSet) queueViewport({ fit: [...connectionSet], treeId: null, treeCenter: null }); }, [connectionSet, connectionAlone, queueViewport]);

  // El zoom se ancla SIEMPRE al centro visual actual del viewport. No importa
  // qué persona esté seleccionada, buscada o bajo el cursor: el punto que está
  // justo en el centro de la pantalla antes del zoom debe seguir allí después.
  const pendingZoomCenterRef = useRef(null);

  const cambiarZoomArbol = (objetivo) => {
    const scrollEl = scrollRef.current;
    const zoomNuevo = clampZoom(Number(objetivo.toFixed?.(2) ?? objetivo));
    if (!Number.isFinite(zoomNuevo) || zoomNuevo === zoom) return;

    if (scrollEl) {
      pendingZoomCenterRef.current = {
        x: (scrollEl.scrollLeft + scrollEl.clientWidth / 2) / Math.max(zoom, 0.001),
        y: (scrollEl.scrollTop + scrollEl.clientHeight / 2) / Math.max(zoom, 0.001),
      };
    }
    setZoom(zoomNuevo);
  };

  useLayoutEffect(() => {
    const center = pendingZoomCenterRef.current;
    const scrollEl = scrollRef.current;
    if (!center || !scrollEl) return;

    const targetLeft = center.x * zoom - scrollEl.clientWidth / 2;
    const targetTop = center.y * zoom - scrollEl.clientHeight / 2;
    const maxLeft = Math.max(0, scrollEl.scrollWidth - scrollEl.clientWidth);
    const maxTop = Math.max(0, scrollEl.scrollHeight - scrollEl.clientHeight);

    scrollEl.scrollLeft = Math.max(0, Math.min(maxLeft, targetLeft));
    scrollEl.scrollTop = Math.max(0, Math.min(maxTop, targetTop));
    pendingZoomCenterRef.current = null;
  }, [zoom]);

  // Centra la barra correspondiente de la línea temporal (si está montada,
  // es decir, si el panel "Línea temporal" está abierto).
  const centerOnTimeline = id => queueViewport({ timelineId: id, timelineYear: null, timelineScroll: null });

  const registrarHistorialPersona = (id) => {
    if (!BY_ID[id]) return;
    setPersonHistory((actual) => {
      if (actual.ids[actual.index] === id) return actual;
      const base = actual.ids.slice(0, actual.index + 1);
      base.push(id);
      const ids = base.slice(-60);
      return { ids, index: ids.length - 1 };
    });
  };

  const actualizarUrlPersonaSeleccionada = (persona, { reemplazar = false, quitarPanorama = false } = {}) => {
    if (!persona || typeof window === "undefined" || historyPopRef.current) return;
    const slug = slugPersonaPorLocale(persona, locale);
    if (!slug) return;
    const url = new URL(window.location.href);
    if (historiaActiva) url.searchParams.set("persona", persona.id);
    else {url.pathname = rutaEntidadLocalizada(locale, "persona", slug);url.searchParams.delete("persona");}
    if(quitarPanorama){url.searchParams.delete("escena");if(url.searchParams.get("panel")==="europa")url.searchParams.delete("panel");}
    url.searchParams.set("atlas", "1");
    if(Number.isInteger(anioGlobal))url.searchParams.set('anio',String(anioGlobal));else url.searchParams.delete('anio');
    writeAtlasIds(url, atlasIds);
    const destino = `${url.pathname}${url.search}${url.hash}`;
    const actual = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (destino === actual) return;
    const metodo = reemplazar ? "replaceState" : "pushState";
    window.history[metodo]({ eade: "persona", id: persona.id }, "", destino);
  };

  const seleccionarPersonaPorId = (id, { registrar = true, reemplazarUrl = false, centrar = true, abrirAtlas = false } = {}) => {
    const persona = BY_ID[id];
    if (!persona) return;
    setHovered(null);
    setSeleccion(persona);
    setAtlasExpansionFeedback(null);
    if(abrirAtlas){setAtlasScene("atlas");setReproduciendoHistoria(false);requestAnimationFrame(()=>{window.scrollTo({top:0,behavior:'instant'});document.querySelector('.atlas-scene-switch button[aria-pressed="true"]')?.focus({preventScroll:true});});}
    if (registrar) registrarHistorialPersona(id);
    actualizarUrlPersonaSeleccionada(persona, { reemplazar: reemplazarUrl, quitarPanorama: abrirAtlas });
    if (centrar) {
      centerOn(id);
      centerOnTimeline(id);
    }
  };

  const navegarHistorialPersona = (delta) => {
    const siguiente = Math.max(0, Math.min(personHistory.ids.length - 1, personHistory.index + delta));
    if (siguiente === personHistory.index || siguiente < 0) return;
    const id = personHistory.ids[siguiente];
    if (!BY_ID[id]) return;
    setPersonHistory((actual) => ({ ...actual, index: siguiente }));
    seleccionarPersonaPorId(id, { registrar: false, reemplazarUrl: true, centrar: true });
  };

  const centrarSeleccion = () => {
    if (!seleccion?.id) return;
    setHovered(null);
    centerOn(seleccion.id);
    centerOnTimeline(seleccion.id);
  };

  const cerrarSeleccion = () => {
    setHovered(null);
    setSeleccion(null);
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.pathname = locale === 'en' ? "/en/" : "/es/";
    url.searchParams.delete("persona");
    writeAtlasIds(url, atlasIds);
    window.history.pushState({ eade: "atlas" }, "", `${url.pathname}${url.search}${url.hash}`);
  };

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const onPopState = event => {
      historyPopRef.current = true;
      setReproduciendoHistoria(false);
      const restored = sanitizeSession(event.state?.atlasSession);
      if (restored) {
        setAtlasIds(restored.atlasIds); setAtlasUndo([]);
        setQuery(restored.query); setTerritorios(restored.territorios); setDinastias(restored.dinastias);
        setTitulos(restored.titulos); setSiglos(restored.siglos); setRelaciones(restored.relaciones);
        setTerritorialFilterMode(restored.territorialFilterMode);
        setSoloFavoritos(restored.soloFavoritos); setSoloDocumentados(restored.soloDocumentados);
        setSeleccion(BY_ID[restored.selectedId] || null); setHovered(null);
        setPersonHistory(restored.personHistory || {ids: [], index: -1});
        setCurrentSearchIndex(restored.currentSearchIndex); setZoom(restored.zoom);
        setMode(restored.mode); setConnectionIds(restored.connectionIds); setConnectionCriterion(restored.connectionCriterion);
        setFocoId(restored.focoId); setFocoAlcance(restored.focoAlcance);
        setCollapsedIds(restored.collapsedIds); setDinastiasExpandidas(restored.dinastiasExpandidas); setTerritoriosExpandidos(restored.territoriosExpandidos);
        setAtlasScene(restored.atlasScene); setAnioGlobal(restored.anioGlobal); setAnioInput(restored.anioGlobal == null ? '' : String(restored.anioGlobal)); setFechaMes(restored.fechaMes);
        setEuropeView(restored.europeView); setPapalCompact(restored.papalCompact);
        setVistasActivas(restored.vistasActivas);
        restoreAtlasLayout(restored.panelesVisibles);
        setTimelineScaleIndex(restored.timelineScaleIndex); setTimelineMode(restored.timelineMode); setEventoSeleccionadoId(restored.eventoSeleccionadoId);
        setHistoriaActivaId(restored.historiaActivaId); setHistoriaPasoIndex(restored.historiaPasoIndex); setStoryReturn(restored.storyReturn);
        historiaSnapshotRef.current = restored.historiaSnapshot || null;
        mapViewportRef.current = restored.mapViewport || null;
        queueViewport({treeCenter: restored.treeCenter, timelineScroll: restored.timelineScroll, timelineAnchor: restored.timelineAnchor});
        window.setTimeout(() => { historyPopRef.current = false; }, 0);
        return;
      }
      const incomingStory = resolveStoryNavigation(window.location.pathname, window.location.search, HISTORIAS);
      if (incomingStory) {
        setAtlasScene("atlas");
        storyActionsRef.current.start(incomingStory.story.id, incomingStory.index, {returnPath:incomingStory.returnPath});
        const selectedId = new URLSearchParams(window.location.search).get('persona');
        if (BY_ID[selectedId]) {setSeleccion(BY_ID[selectedId]);centerOn(selectedId);}
        historyPopRef.current = false;
        return;
      }
      const sceneParams=new URLSearchParams(window.location.search);
      setTerritorialFilterMode(sceneParams.get('criterio')==='gobierno'?'government':'associated');
      // Old links without a scene retain their existing interpretation.
      const explicitScene=sceneParams.has('escena')||sceneParams.get('panel')==='europa';
      const incomingScene=sceneParams.get('escena')==='europa'||sceneParams.get('panel')==='europa'?'europa':'atlas';
      if(explicitScene)setAtlasScene(incomingScene);
      const incomingMonth=parseMonth(sceneParams.get('fecha'));
      const yearValue=sceneParams.get('anio')||incomingMonth?.slice(0,4);
      const incomingYear=yearValue?Number(yearValue):incomingScene==='europa'?1500:null;
      if(incomingYear===null||Number.isInteger(incomingYear)){setAnioGlobal(incomingYear);setAnioInput(incomingYear===null?'':String(incomingYear));setFechaMes(incomingMonth&&monthYear(incomingMonth)===incomingYear?incomingMonth:null);}
      setStoryReturn(null);
      setAtlasIds(atlasIdsFromLocation(window.location.pathname, window.location.search, familyData));
      setAtlasUndo([]);
      const incomingConnection = connectionFromSearch(window.location.search, BY_ID);
      if (incomingConnection.ids.length) {
        setHistoriaActivaId(null);setHistoriaPasoIndex(0);historiaSnapshotRef.current=null;
        setConnectionIds(incomingConnection.ids);setConnectionCriterion(incomingConnection.criterion);setMode('conexion');
        if(incomingConnection.ids.length<2)centerOn(incomingConnection.ids[0]);historyPopRef.current = false;return;
      }
      const ruta = canonicalAtlasEntity(window.location.pathname);
      const personaId = personaIdDesdeRuta(window.location.pathname) || BY_ID[sceneParams.get("persona")]?.id;

      // Al volver atrás desde una Historia, recupera también el estado del Atlas
      // que existía antes de iniciar el recorrido, no solo la URL.
      const anteriorHistoria = historiaSnapshotRef.current;
      if (anteriorHistoria && ruta?.tipo !== "historia") {
        setAtlasIds(anteriorHistoria.atlasIds ?? null);
        setQuery(anteriorHistoria.query);
        setTerritorios(anteriorHistoria.territorios);
        setTerritorialFilterMode(anteriorHistoria.territorialFilterMode||'associated');
        setDinastias(anteriorHistoria.dinastias);
        setTitulos(anteriorHistoria.titulos);
        setSiglos(anteriorHistoria.siglos);
        setRelaciones(anteriorHistoria.relaciones);
        setSoloFavoritos(anteriorHistoria.soloFavoritos);
        setSoloDocumentados(anteriorHistoria.soloDocumentados ?? false);
        setAtlasScene(anteriorHistoria.atlasScene || "atlas");
        setAnioGlobal(anteriorHistoria.anioGlobal);
        setAnioInput(Number.isFinite(anteriorHistoria.anioGlobal) ? String(anteriorHistoria.anioGlobal) : "");
        setVistasActivas(anteriorHistoria.vistasActivas);
        setTimelineMode(anteriorHistoria.timelineMode);
        setEventoSeleccionadoId(anteriorHistoria.eventoSeleccionadoId || null);
        setMode(anteriorHistoria.mode || "view");
    setConnectionIds(anteriorHistoria.connectionIds || []);
    setConnectionCriterion(anteriorHistoria.connectionCriterion || "matrimonio");
        setFocoId(anteriorHistoria.focoId || null);
        setFocoAlcance(anteriorHistoria.focoAlcance || "cercana");
        setCollapsedIds(anteriorHistoria.collapsedIds || []);
        setHistoriaActivaId(null);
        setHistoriaPasoIndex(0);
        historiaSnapshotRef.current = null;
      }

      if (personaId && BY_ID[personaId]) {
        setHistoriaActivaId(null);
        setHistoriaPasoIndex(0);
        historiaSnapshotRef.current = null;
        setHovered(null);
        setSeleccion(BY_ID[personaId]);
        setPersonHistory((actual) => {
          const existente = actual.ids.lastIndexOf(personaId);
          if (existente >= 0) return { ...actual, index: existente };
          const base = actual.ids.slice(0, actual.index + 1);
          base.push(personaId);
          const ids = base.slice(-60);
          return { ids, index: ids.length - 1 };
        });
        centerOn(personaId);
        centerOnTimeline(personaId);
      } else if (ruta?.tipo === "dinastia") {
        const valores = [...opciones.dinastias, ...Object.values(opciones.ramasPorPrincipal).flat()];
        const valor = valorPorSlug(ruta.slug, valores);
        if (valor) {
          setSeleccion(null);
          setTerritorios([]);
          setDinastias([valor]);
          setHistoriaActivaId(null);
          historiaSnapshotRef.current = null;
        }
      } else if (ruta?.tipo === "territorio") {
        const valores = [...opciones.territorios, ...Object.values(opciones.subsPorTerritorio).flat()];
        const valor = valorPorSlug(ruta.slug, valores);
        if (valor) {
          setSeleccion(null);
          setDinastias([]);
          setTerritorios([valor]);
          setHistoriaActivaId(null);
          historiaSnapshotRef.current = null;
        }
      } else if (ruta?.tipo === "historia") {
        const historia = HISTORIAS.find((item) => slugPublico(item.titulo) === ruta.slug || slugPublico(item.id) === ruta.slug);
        if (historia?.disponible) window.setTimeout(() => iniciarHistoria(historia.id), 0);
      } else if (["/", "/es", "/es/", "/en", "/en/"].includes(window.location.pathname)) {
        setHistoriaActivaId(null);
        setHistoriaPasoIndex(0);
        historiaSnapshotRef.current = null;
        setHovered(null);
        setSeleccion(null);
      }
      window.setTimeout(() => { historyPopRef.current = false; }, 0);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const centerTimelineOnYear = anio => queueViewport({ timelineYear: anio, timelineId: null, timelineScroll: null });

  const seleccionarEvento = (evento) => {
    if (!evento) return;
    const anio = inicioEvento(evento);
    setEventoSeleccionadoId(evento.id);
    setReproduciendoHistoria(false);
    if (Number.isFinite(anio)) {
      setAnioGlobal(anio);
      setAnioInput(String(anio));
    }
    const personaPrincipal = (evento.personas || []).find((id) => BY_ID[id]);
    if (personaPrincipal) {
      seleccionarPersonaPorId(personaPrincipal, { centrar: false });
    } else {
      setSeleccion(null);
      setHovered(null);
    }
    if (personaPrincipal) centerOn(personaPrincipal);
    centerTimelineOnYear(anio);
  };

  const aplicarPasoHistoria = (historia, index, {replace = false, returnPath = storyReturn, preserveView = true} = {}) => {
    const paso = historia?.pasos?.[index];
    if (!paso) return;
    setHistoriaPasoIndex(index);
    limpiar();setMode('view');setFocoId(null);setCollapsedIds([]);
    const ids = storyPeopleIds(historia).filter(id => BY_ID[id]);
    setAtlasIds(ids);
    const currentUrl = new URL(window.location.href);
    if (preserveView) currentUrl.searchParams.set('vista', vistaPrincipal);
    for (const key of ['q','territorio','dinastia','funcion','siglo','relacion']) currentUrl.searchParams.delete(key);
    const principal = paso.persona || paso.personas?.find(id=>BY_ID[id]);
    if (principal) currentUrl.searchParams.set('persona',principal);
    const url = writeStoryNavigation(currentUrl, historia, index, returnPath, ids);
    setStoryReturn(url.searchParams.get('regreso'));
    try { saveStoryProgress(window.localStorage, historia.id, historia.pasos.length, index + 1); } catch { /* Storage can be unavailable. */ }
    if (!historyPopRef.current) {
      const destination = url.pathname + url.search;
      if (destination !== window.location.pathname + window.location.search) window.history[replace ? 'replaceState' : 'pushState']({eade:'historia',id:historia.id,index}, '', destination);
    }
    setReproduciendoHistoria(false);
    setTimelineMode("ambos");
    setAnioGlobal(paso.anio);
    setAnioInput(String(paso.anio));
    // 7.5.1: a chapter with a month opens that month's map.
    setFechaMes(stepMonth(paso));
    setEventoSeleccionadoId(paso.eventoId || null);
    const personaId = paso.persona || (paso.personas || []).find((id) => BY_ID[id]);
    if (!personaId && atlasIds?.length) centerOn(atlasIds[0]);
    if (personaId && BY_ID[personaId]) {
      setSeleccion(BY_ID[personaId]);
      setHovered(null);
    }
    if (personaId && BY_ID[personaId]) centerOn(personaId);
    centerTimelineOnYear(paso.anio);
  };

  const iniciarHistoria = (historiaId, index = 0, {returnPath = storyReturn, replace = false} = {}) => {
    const historia = HISTORIAS.find((item) => item.id === historiaId && item.disponible);
    if (!historia?.pasos?.length) return;
    if (!historiaSnapshotRef.current) {
      const historiaAbiertaDesdeEnlace = Boolean(resolveStoryNavigation(window.location.pathname, window.location.search, HISTORIAS));
      historiaSnapshotRef.current = {
        atlasIds, query, territorios, territorialFilterMode, dinastias, titulos, siglos, relaciones, soloFavoritos, soloDocumentados, anioGlobal, atlasScene,
        vistasActivas, seleccionId: seleccion?.id || null, timelineMode, eventoSeleccionadoId,
        mode, connectionIds, connectionCriterion, focoId, focoAlcance, collapsedIds,
        rutaAnterior: typeof window !== "undefined"
          ? (historiaAbiertaDesdeEnlace ? (returnPath || (locale==='en'?'/en/stories':'/es/historias')) : `${window.location.pathname}${window.location.search}${window.location.hash}`)
          : (locale==='en'?'/en/':"/es/"),
        historiaAbiertaDesdeEnlace,
      };
    }
    setQuery("");
    setTerritorios([]);
    setDinastias([]);
    setTitulos([]);
    setSiglos([]);
    setRelaciones([]);
    setSoloFavoritos(false);
    setSoloDocumentados(false);
    setMode("view");
    setFocoId(null);
    setCollapsedIds([]);
    const requestedView = new URLSearchParams(window.location.search).get("vista");
    setVistasActivas({arbol:requestedView !== "mapa",mapa:requestedView !== "arbol"});
    if (panelesVisibles.cronologia) alternarPanelAuxiliar('cronologia');
    setHistoriaActivaId(historia.id);
    setInfoProyecto(null);
    aplicarPasoHistoria(historia, Math.max(0, Math.min(historia.pasos.length - 1, index)), {returnPath, replace, preserveView:false});
  };

  const cambiarPasoHistoria = (delta) => {
    if (!historiaActiva?.pasos?.length) return;
    const siguiente = Math.max(0, Math.min(historiaActiva.pasos.length - 1, historiaPasoIndex + delta));
    aplicarPasoHistoria(historiaActiva, siguiente);
  };

  const salirHistoria = () => {
    setHistoriaActivaId(null);
    setHistoriaPasoIndex(0);
    setEventoSeleccionadoId(null);
    setStoryReturn(null);
    historiaSnapshotRef.current = null;
    // Closing the guide keeps the current selection, year, view and viewport.
    const url = new URL(window.location.href);
    for (const key of ['historia','paso','regreso','resaltar']) url.searchParams.delete(key);
    url.pathname = locale==='en'?'/en/':'/es/';
    url.searchParams.set('atlas','1');
    url.searchParams.set('vista',vistaPrincipal);
    window.history.replaceState({eade:'atlas'}, '', url.pathname+url.search);
  };

  storyActionsRef.current = {start:iniciarHistoria};

  // 6.5.0: the same link serves «Compartir persona» and «Guardar vista»; a saved view needs no selected person.
  const construirEnlaceVista = useCallback(({requirePerson = true} = {}) => {
    if ((requirePerson && !seleccion) || typeof window === "undefined") return "";
    if (mode === "conexion" && connectionIds.length) return new URL(connectionUrl(connectionIds, connectionCriterion, locale), window.location.origin).href;
    const url = new URL(window.location.href);
    if (historiaActiva) {
      if (seleccion) url.searchParams.set('persona',seleccion.id);
      url.searchParams.set('vista',vistaPrincipal);
      return writeStoryNavigation(url,historiaActiva,historiaPasoIndex,storyReturn,storyPeopleIds(historiaActiva).filter(id=>BY_ID[id])).href;
    }
    url.pathname = seleccion ? rutaEntidadLocalizada(locale, "persona", slugPersonaPorLocale(seleccion, locale)) : (locale === 'en' ? '/en/' : '/es/');
    url.search = "";
    writeAtlasIds(url, focoSet ? visibleIds : atlasIds);
    url.hash = "";
    if (Number.isFinite(anioGlobal)) url.searchParams.set("anio", String(anioGlobal));
    if (fechaMes && monthYear(fechaMes) === anioGlobal) url.searchParams.set("fecha", fechaMes);
    url.searchParams.set("vista", vistaPrincipal);
    if (query.trim()) url.searchParams.set("q", query.trim());
    territorios.forEach((valor) => url.searchParams.append("territorio", valor));
    if(territorialFilterMode==='government')url.searchParams.set('criterio','gobierno');
    dinastias.forEach((valor) => url.searchParams.append("dinastia", valor));
    titulos.forEach((valor) => url.searchParams.append("funcion", valor));
    siglos.forEach((valor) => url.searchParams.append("siglo", String(valor)));
    relaciones.forEach((valor) => url.searchParams.append("relacion", valor));
    if (soloDocumentados) url.searchParams.set("evidencia", "1");
    return url.toString();
  }, [historiaActiva, historiaPasoIndex, storyReturn, focoSet, visibleIds, atlasIds, seleccion, mode, connectionIds, connectionCriterion, anioGlobal, fechaMes, vistaPrincipal, query, territorios, dinastias, titulos, siglos, relaciones, soloDocumentados,territorialFilterMode,locale]);
  const construirEnlaceCompartido = useCallback(() => construirEnlaceVista(), [construirEnlaceVista]);
  const savedViews = useSavedViews();
  const guardarVistaActual = useCallback((name) => {
    const href = construirEnlaceVista({requirePerson: false});
    if (!href) return false;
    const people = mode === 'conexion' && connectionIds.length ? connectionIds.length : visibleIds.length;
    const filters = territorios.length + dinastias.length + titulos.length + siglos.length + relaciones.length + Number(soloDocumentados) + Number(Boolean(query.trim()));
    savedViews.save({name, href, summary: describeView({locale, year: anioGlobal, people, filters, person: seleccion?.nombre})});
    return true;
  }, [construirEnlaceVista, mode, connectionIds, visibleIds, territorios, dinastias, titulos, siglos, relaciones, soloDocumentados, query, savedViews, locale, anioGlobal, seleccion]);
  const nombreSugeridoVista = useCallback(() => {
    const en = locale === 'en';
    const base = seleccion?.nombre || (dinastias[0] ? (en ? `House of ${dinastias[0]}` : `Casa ${dinastias[0]}`) : territorios[0] || (en ? 'Atlas view' : 'Vista del Atlas'));
    return Number.isFinite(anioGlobal) ? `${base} · ${anioGlobal}` : base;
  }, [locale, seleccion, dinastias, territorios, anioGlobal]);

  // 6.5.1 · One «Compartir» for the whole view: with a person it names them, without one it shares the Atlas as it is.
  const compartirEnlace = useCallback(async (enlace, {title, text} = {}) => {
    if (!enlace) return;
    try {
      if (navigator.share) {
        await navigator.share({title, text, url: enlace});
        mostrarEstadoCompartir(locale==='en'?"Link shared":"Enlace compartido");
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(enlace);
        mostrarEstadoCompartir(locale==='en'?"Link copied":"Enlace copiado");
        return;
      }
      window.prompt(locale==='en'?"Copy this link:":"Copia este enlace:", enlace);
      mostrarEstadoCompartir(locale==='en'?"Link ready":"Enlace preparado");
    } catch (error) {
      if (error?.name === "AbortError") return;
      try {
        await navigator.clipboard?.writeText?.(enlace);
        mostrarEstadoCompartir(locale==='en'?"Link copied":"Enlace copiado");
      } catch {
        window.prompt(locale==='en'?"Copy this link:":"Copia este enlace:", enlace);
      }
    }
  }, [mostrarEstadoCompartir, locale]);
  const compartirPersona = useCallback(async () => {
    const enlace = construirEnlaceVista({requirePerson: false});
    if (!enlace) return;
    if (mode !== 'foco') window.history.replaceState({}, "", enlace);
    const name = seleccion ? (nombrePrincipal(seleccion) || seleccion.nombre) : null;
    await compartirEnlace(enlace, name
      ? {title: t("share.personTitle", {name}), text: t("share.personText", {name})}
      : {title: locale==='en'?'The Tree of Europe · Atlas':'El Árbol de Europa · Atlas'});
  }, [construirEnlaceVista, compartirEnlace, seleccion, mode, locale]);
  const copiarEnlaceVista = useCallback((href) => {
    if (typeof window === 'undefined' || !href) return;
    const enlace = new URL(href, window.location.origin).href;
    // «Copiar enlace» copia siempre; el panel del sistema queda para «Compartir».
    if (!navigator.clipboard?.writeText) { window.prompt(locale==='en'?"Copy this link:":"Copia este enlace:", enlace); return; }
    return navigator.clipboard.writeText(enlace)
      .then(() => mostrarEstadoCompartir(locale==='en'?"Link copied":"Enlace copiado"))
      .catch(() => mostrarEstadoCompartir(locale==='en'?"The link could not be copied":"No se pudo copiar el enlace"));
  }, [locale, mostrarEstadoCompartir]);

  useEffect(() => {
    if (!ready || urlStateLoadedRef.current || typeof window === "undefined") return;
    urlStateLoadedRef.current = true;
    const params = new URLSearchParams(window.location.search);
    const connection = connectionFromSearch(params, BY_ID);
    if (connection.ids.length) { setConnectionIds(connection.ids); setConnectionCriterion(connection.criterion); setMode("conexion"); if (connection.ids.length < 2) centerOn(connection.ids[0]); }
    // `?conectar=` with nobody yet (the link of the home page) opens the choice of the two people.
    else if (params.has('conectar')) { setMode("conexion"); setVistasActivas({ arbol: true, mapa: false }); }
    const incomingStory = resolveStoryNavigation(window.location.pathname, window.location.search, HISTORIAS);
    if (incomingStory) {
      iniciarHistoria(incomingStory.story.id, incomingStory.index, {returnPath:incomingStory.returnPath,replace:true});
      const selectedId = params.get('persona');
      if (BY_ID[selectedId] && incomingStory.ids.includes(selectedId)) {
        setSeleccion(BY_ID[selectedId]);centerOn(selectedId);
        const url=new URL(window.location.href);url.searchParams.set('persona',selectedId);window.history.replaceState({eade:'historia'},'',url.pathname+url.search);
      }
      return;
    }
    if (savedSession?.historiaActivaId) {
      iniciarHistoria(savedSession.historiaActivaId,savedSession.historiaPasoIndex,{returnPath:savedSession.storyReturn,replace:true});
      setVistasActivas(savedSession.vistasActivas);
      const resumedUrl=new URL(window.location.href);
      resumedUrl.searchParams.set("vista",savedSession.vistasActivas.arbol ? (savedSession.vistasActivas.mapa ? "ambos" : "arbol") : "mapa");
      window.history.replaceState({eade:"historia"},"",resumedUrl.pathname+resumedUrl.search);
      if (BY_ID[savedSession.selectedId]) {
        setSeleccion(BY_ID[savedSession.selectedId]);centerOn(savedSession.selectedId);
        const url=new URL(window.location.href);url.searchParams.set('persona',savedSession.selectedId);window.history.replaceState({eade:'historia'},'',url.pathname+url.search);
      }
      return;
    }

    const todosTerritorios = new Set([
      ...opciones.territorios,
      ...Object.values(opciones.subsPorTerritorio).flat(),
    ]);
    const todasDinastias = new Set([
      ...opciones.dinastias,
      ...Object.values(opciones.ramasPorPrincipal).flat(),
    ]);
    const funcionesValidas = new Set(opciones.titulos.map((item) => item.id));
    const relacionesValidas = new Set(FILTROS_RELACION.map((item) => item.id));

    const q = params.get("q");
    if (q) setQuery(q);
    setTerritorialFilterMode(params.get('criterio')==='gobierno'?'government':'associated');
    setTerritorios(params.getAll("territorio").filter((valor) => todosTerritorios.has(valor)));
    setDinastias(params.getAll("dinastia").filter((valor) => todasDinastias.has(valor)));
    setTitulos(params.getAll("funcion").filter((valor) => funcionesValidas.has(valor)));
    setSiglos(params.getAll("siglo").map((valor) => valor === SIN_FECHA ? SIN_FECHA : Number(valor)).filter((valor) =>
      valor === SIN_FECHA || opciones.siglos.includes(valor)
    ));
    setRelaciones(params.getAll("relacion").filter((valor) => relacionesValidas.has(valor)));
    setSoloDocumentados(params.get("evidencia") === "1");

    const rutaPublica = canonicalAtlasEntity(window.location.pathname);
    if (rutaPublica?.tipo === "territorio") {
      const valor = valorPorSlug(rutaPublica.slug, [...todosTerritorios]);
      if (valor) setTerritorios([valor]);
    } else if (rutaPublica?.tipo === "dinastia") {
      const valor = valorPorSlug(rutaPublica.slug, [...todasDinastias]);
      if (valor) setDinastias([valor]);
    } else if (rutaPublica?.tipo === "historia") {
      const historia = HISTORIAS.find((item) => slugPublico(item.titulo) === rutaPublica.slug || slugPublico(item.id) === rutaPublica.slug);
      if (historia?.disponible && historia?.pasos?.length) {
        window.setTimeout(() => iniciarHistoria(historia.id), 80);
      } else if (historia) {
        setInfoProyecto("historias");
      }
    }

    const vista = params.get("vista");
    if (vista === "arbol") setVistasActivas({ arbol: true, mapa: false });
    else if (vista === "mapa") setVistasActivas({ arbol: false, mapa: true });
    else if (vista === "ambos") setVistasActivas({ arbol: true, mapa: true });

    const anioParam = params.get("anio");
    const año = anioParam === null ? null : ajustarAnio(anioParam);
    if (Number.isFinite(año)) {
      setAnioGlobal(año);
      setAnioInput(String(año));
    }

    const personaId = params.get("persona") || params.get("familia") || personaIdDesdeRuta(window.location.pathname);
    if (!personaId && atlasIds?.length) centerOn(atlasIds[0]);
    if (personaId && BY_ID[personaId]) {
      setSeleccion(BY_ID[personaId]);
      setPersonHistory({ ids: [personaId], index: 0 });
      centerOn(personaId);
      centerOnTimeline(personaId);
    }
  }, [opciones, ajustarAnio, ready]);

  const previousConnectionMode = useRef(false);
  useEffect(() => {
    if (!urlStateLoadedRef.current) return;
    if (mode === 'conexion') {
      if(historiaActivaId){setHistoriaActivaId(null);setStoryReturn(null);historiaSnapshotRef.current=null;}
      const url = new URL(connectionUrl(connectionIds, connectionCriterion, locale), window.location.origin);
      if (seleccion && connectionResult.ids.includes(seleccion.id)) url.searchParams.set('persona', seleccion.id);
      window.history.replaceState({eade:'conexion'}, '', url.pathname + url.search);
    } else if (previousConnectionMode.current && !historiaActivaId) {
      const url = new URL(window.location.href);
      url.searchParams.delete('conectar'); url.searchParams.delete('vinculos');
      url.searchParams.set('vista', vistaPrincipal);
      writeAtlasIds(url, atlasIds);
      window.history.replaceState({eade:'atlas'}, '', url.pathname + url.search);
    }
    previousConnectionMode.current = mode === 'conexion';
  }, [mode, connectionIds, connectionCriterion, seleccion?.id, historiaActivaId]);

  const handleBoxClick = (p) => {
    if (mode === "conexion") {
      // Once two people are connected, pressing a card only reads its profile; more are added by name.
      setConnectionIds(ids => ids.includes(p.id) || ids.length >= 2 ? ids : [...ids, p.id]);
      seleccionarPersonaPorId(p.id);
    } else if (mode === "foco") {
      setFocoId(p.id);
      seleccionarPersonaPorId(p.id);
    } else {
      seleccionarPersonaPorId(p.id);
    }
  };
  
  const getBoxHandlers = (id) => {
    const p = BY_ID[id];
    return {
      onEnter: () => {
        setHovered(id);
      },
      onLeave: () => {
        setHovered(null);
      },
      onClick: () => {
        if (typeof handleBoxClick === 'function') {
          handleBoxClick(p);
        } else {
          seleccionarPersonaPorId(p.id);
        }
      }
    };
  };

  // Centraliza el cálculo de clases y eventos de cada ficha del árbol.
  const renderPersonBox = (id, boxLayout) => {
    const p = BY_ID[id];
    let cls = "box";
    if (boxLayout?.mini) cls += " box-mini";
    if (boxLayout?.papalCompact) cls += " box-papal-compact";
    if (seleccion?.id === id) cls += " selected";
    if (hovered === id) cls += " hovered";
    else if (lineage.has(id)) cls += " lineage";
    if (mode === "conexion" && connectionIds.includes(id)) cls += " pick";
    if (connectionSet) cls += connectionSet.has(id) ? " on-path" : " off-path";
    if (searchMatchSet.has(id)) cls += id === searchCurrentId ? " search-current" : " search-match";
    if (amantesFoco.has(id)) cls += " lover-related";
    if (historiaPersonasSet.has(id)) cls += " story-related";
    if (Number.isFinite(anioGlobal)) {
      if (!vivasEnFechaSet.has(id)) cls += " year-inactive";
      if (gobernandoEnFechaSet.has(id)) cls += " year-ruling";
    }
    const h = getBoxHandlers(id);
    return (
      <PersonBox
        key={id}
        p={p}
        papalCompact={boxLayout?.papalCompact}
        locale={locale}
        year={anioGlobal}
        cls={cls}
        accent={ACCENTS[p.dinastia] || ACCENTS[getCategoriaDinastía(p.dinastia)] || "#71717A"}
        style={boxLayout ? {
          position: "absolute",
          left: boxLayout.x,
          top: boxLayout.y,
          width: boxLayout.w,
          height: boxLayout.h,
        } : undefined}
        onEnter={h.onEnter}
        onLeave={h.onLeave}
        onClick={h.onClick}
        tabStop={id === tabStopId}
        showDates={zoom >= 0.65}
        hasDescendants={mode !== "conexion" && (HIJOS_POR_ID[id] || []).length > 0}
        descendantsCollapsed={collapsedSet.has(id)}
        onToggleDescendants={() => toggleDescendants(id)}
      />
    );
  };
  
  const miniW = 180, miniH = 110;
  const miniScaleX = canvasSize.w ? miniW / canvasSize.w : 1;
  const miniScaleY = canvasSize.h ? miniH / canvasSize.h : 1;
  const onMinimapClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / miniScaleX;
    const relY = (e.clientY - rect.top) / miniScaleY;
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;
    scrollEl.scrollTo({ left: relX * zoom - scrollEl.clientWidth / 2, top: relY * zoom - scrollEl.clientHeight / 2, behavior: scrollBehavior() });
  };

  const changeAtlasScene = useCallback(scene=>{
    setReproduciendoHistoria(false);
    setAtlasScene(scene);
    if(scene==='europa'&&!Number.isInteger(anioGlobal)){setAnioGlobal(1500);setAnioInput('1500');}
    const url=new URL(window.location.href);
    if(url.searchParams.get('panel')==='europa')url.searchParams.delete('panel');
    url.searchParams.set('escena',scene);
    if(Number.isInteger(anioGlobal))url.searchParams.set('anio',String(anioGlobal));else if(scene==='europa')url.searchParams.set('anio','1500');
    window.history.pushState({eade:'atlas'},'',url.pathname+url.search+url.hash);
  },[anioGlobal]);
  useEuropeYearUrl({ready,scene:atlasScene,year:anioGlobal,month:fechaMes,playing:reproduciendoHistoria});

  const filtrosActivosCompactos = useMemo(() => {
    const lista = [];
    if (queryTrim) lista.push(`“${query.trim()}”`);
    territorios.forEach((valor) => lista.push(valor));
    dinastias.forEach((valor) => lista.push(valor));
    titulos.forEach((id) => {
      const categoria = opciones.titulos.find((item) => item.id === id);
      lista.push(locale==='en'?englishLabel(categoria?.label || id):(categoria?.label || id));
    });
    siglos.forEach((valor) => lista.push(valor === SIN_FECHA ? "Fechas incompletas" : `s. ${nRomano[valor] || valor}`));
    relaciones.forEach((id) => {
      const filtro = FILTROS_RELACION.find((item) => item.id === id);
      lista.push(filtro?.label || id);
    });
    if (soloFavoritos) lista.push(locale==='en'?"Favourites":"Favoritos");
    if (soloDocumentados) lista.push(locale==='en'?"With documented data":"Con datos documentados");
    return lista;
  }, [queryTrim, query, territorios, dinastias, titulos, siglos, relaciones, soloFavoritos, soloDocumentados, opciones.titulos,locale]);

  const cambiarIdioma = useCallback((siguiente) => {
    if (typeof window === "undefined" || !["es", "en"].includes(siguiente) || siguiente === locale) return;
    const snapshot = saveAtlasSession();
    if (!snapshot) return;
    const url = atlasLanguageUrl(window.location.href, siguiente, snapshot);
    try { storeLanguageHandoff(window.sessionStorage, url, snapshot); } catch { /* The URL retains the selection. */ }
    window.location.assign(url.pathname + url.search + url.hash);
  }, [locale, saveAtlasSession]);

  const getExportSelection = (scope) => {
    let ids, edges, title;
    if (scope === 'branch') { ids = seleccion ? familyIds(familyData, seleccion.id) : []; title = seleccion ? `${locale==='en'?'Family of':'Familia de'} ${seleccion.nombre}` : (locale==='en'?'Family':'Familia'); }
    else if (scope === 'visible') {
      const el=scrollRef.current;
      ids=el?visibleIds.filter(id=>{const p=positions[id];return p&&p.x+p.w>=el.scrollLeft/zoom&&p.x<=(el.scrollLeft+el.clientWidth)/zoom&&p.y+p.h>=el.scrollTop/zoom&&p.y<=(el.scrollTop+el.clientHeight)/zoom;}):[];
      title=locale==='en'?'Visible Atlas frame':'Encuadre visible del Atlas';
    }
    else if (mode === 'conexion' && connectionSet) { ids = connectionResult.ids; edges = connectionResult.edges; title = locale==='en'?'Connection between people':'Conexión entre personas'; }
    else { ids = atlasIds ?? visibleIds; title = seleccion ? `${locale==='en'?'Selection for':'Selección de'} ${seleccion.nombre}` : (locale==='en'?'Atlas selection':'Selección del Atlas'); }

    return {papalColumn:mode!=='conexion',people:ids.map(id=>BY_ID[id] ? {...BY_ID[id],slug:slugPersonaPorLocale(BY_ID[id], locale)} : null).filter(Boolean),edges:edges || selectionEdges(graph,ids),gen,terminals:mode==='conexion'?connectionIds:[seleccion?.id].filter(Boolean),title,url:mode==='conexion'?new URL(connectionUrl(connectionIds,connectionCriterion,locale), window.location.origin).href:(construirEnlaceCompartido() || window.location.href)};
  };

  const changeAtlasScope = (next, { remember = true, center = null, replaceUrl = false } = {}) => {
    setAtlasExpansionFeedback(null);
    if (remember) setAtlasUndo(previous => [...previous.slice(-19), atlasIds]);
    setAtlasIds(next);
    const url = writeAtlasIds(new URL(window.location.href), next);
    window.history[replaceUrl ? 'replaceState' : 'pushState']({ eade: 'atlas-selection' }, '', url.pathname + url.search);
    if (center) centerOn(center);
  };
  const startFamily = id => {
    const ids = familyIds(familyData, id);
    if (!ids.length) return;
    limpiar(); setMode('view'); setFocoId(null); setCollapsedIds([]);
    setSeleccion(BY_ID[id]);
    changeAtlasScope(ids, { center: id });
  };
  const familyBranches = seleccion ? {
    family: familyIds(familyData, seleccion.id),
    ancestors: [...ancestorsOf(seleccion.id)],
    descendants: [...descendantsOf(seleccion.id)],
  } : { family: [], ancestors: [], descendants: [] };
  const additions = Object.fromEntries(Object.entries(familyBranches).map(([kind, ids]) => [kind, atlasSet ? ids.filter(id => !atlasSet.has(id)) : []]));
  const expandFamily = (kind) => {
    if (historiaActiva || !seleccion || atlasIds === null || !additions[kind]?.length) return;
    const count = additions[kind].length;
    changeAtlasScope([...new Set([...atlasIds, ...familyBranches[kind]])], { center: seleccion.id });
    setMode('view');
    setFocoId(null);
    setAtlasExpansionFeedback({ count, kind, person: seleccion.nombre });
  };
  // Choosing someone in the search puts them in the tree; their family is one more press.
  const addPerson = id => {
    if (historiaActiva || atlasIds === null || atlasSet.has(id) || !BY_ID[id]) return;
    setMode('view'); setFocoId(null);
    changeAtlasScope([...atlasIds, id], { center: id, replaceUrl: seleccion?.id !== id });
    setAtlasExpansionFeedback({ count: 1, kind: 'person', person: BY_ID[id].nombre });
  };
  const chooseFound = id => {
    if (mode === 'conexion') { handleBoxClick(BY_ID[id]); return; }
    const inTree = Boolean(positions[id]);
    seleccionarPersonaPorId(id, { centrar: inTree });
    if (!inTree) addPerson(id);
  };
  const removePerson = id => {
    if (historiaActiva || !atlasSet?.has(id)) return;
    changeAtlasScope(atlasIds.filter(other => other !== id));
  };
  const viewsBeforeConnection = useRef(null);
  const startConnection = (ids = seleccion ? [seleccion.id] : [], criterion = connectionCriterion) => {
    if (mode !== 'conexion') viewsBeforeConnection.current = vistasActivas;
    if (historiaActiva) salirHistoria();
    setFocoId(null); setMode('conexion'); setConnectionAlone(false);
    setConnectionIds(ids); setConnectionCriterion(criterion);
    setVistasActivas({ arbol: true, mapa: false });
  };
  // The path stays in the tree after closing, and can be undone like any other addition.
  const endConnection = () => {
    const added = connectionSet && connectionResult.connected && atlasSet ? connectionResult.ids.filter(id => !atlasSet.has(id)) : [];
    setMode('view'); setConnectionIds([]);
    if (viewsBeforeConnection.current) setVistasActivas(viewsBeforeConnection.current);
    viewsBeforeConnection.current = null;
    const center = seleccion && (!connectionSet || connectionSet.has(seleccion.id)) ? seleccion.id : connectionIds[0];
    if (center) centerOn(center);
    if (!added.length) return;
    changeAtlasScope([...atlasIds, ...added], { center, replaceUrl: true });
    setAtlasExpansionFeedback({ count: added.length, kind: 'path', person: null });
  };
  const selectedHidden = Boolean(seleccion && !positions[seleccion.id] && (atlasSet === null || atlasSet.has(seleccion.id)));
  const growth = { ids: atlasIds, inTree: Boolean(seleccion && atlasSet?.has(seleccion.id)), hidden: selectedHidden,
    onAdd: addPerson, onRemove: removePerson, onReveal: () => { limpiarSoloFiltros(); setCollapsedIds([]); centerOn(seleccion.id); }, onConnect: () => startConnection(), selected: seleccion, query, results: searchMatchIds.map(id => BY_ID[id]), additions, feedback: atlasExpansionFeedback,
    onStart: startFamily, onSelect: chooseFound,
    onExpand: expandFamily,
    onUndo: () => { setMode('view');setFocoId(null);const previous = atlasUndo.at(-1); setAtlasUndo(atlasUndo.slice(0, -1)); changeAtlasScope(previous, { remember: false, center: previous?.[0] }); },
    canUndo: atlasUndo.length > 0, onFull: () => { limpiar(); setMode('view'); setFocoId(null); setCollapsedIds([]); changeAtlasScope(null); },
    onNew: () => { limpiar(); setMode('view'); setSeleccion(null); changeAtlasScope([]); },
    onFilters: () => {if (!historiaActiva) alternarPanelAuxiliar('filtros');}, filtersOpen: mostrarFiltros && !historiaActiva,
  };

  const viewModel = {
    growth,
    storyReturn,
    connectionIds, setConnectionIds, connectionCriterion, setConnectionCriterion, connectionResult, getExportSelection,
    connectionRoute, connectionRoutes, setConnectionRouteIndex, connectionAlone, setConnectionAlone, connectionFitsTree, startConnection, endConnection,
    initialMapViewport: mapViewportRef.current, recordMapViewport, timelineVirtual, timelineListRef, scrollRef, tlScrollRef, locale, query, setQuery,
    territorios, setTerritorios, dinastias, setDinastias, dinastiasExpandidas, setDinastiasExpandidas, territoriosExpandidos, setTerritoriosExpandidos,
    titulos, setTitulos, siglos, setSiglos, relaciones, setRelaciones, hovered,
    seleccion, currentSearchIndex, zoom, mode, setMode,
    setFocoMenuOpen, focoId, setFocoId, focoAlcance, setFocoAlcance,
    anioGlobal, anioInput, setAnioInput, reproduciendoHistoria, setReproduciendoHistoria,
    shareStatus, collapsedIds, setCollapsedIds, setVistasActivas,
    atlasScene, changeAtlasScene, infoProyecto, setInfoProyecto, timelineScaleIndex, setTimelineScaleIndex, timelineMode, setTimelineMode, setEventoSeleccionadoId,
    favoritos, setFavoritos, favoritosOpen, setFavoritosOpen, soloFavoritos, setSoloFavoritos, soloDocumentados, setSoloDocumentados,
    historiaPasoIndex,
    territorialFilterMode, setTerritorialFilterMode, filterSectionsOpen,
    bioSectionsOpen, personHistory, modoTrabajo, setModoTrabajo,
    alternarSeccionFiltro, alternarSeccionBio,
    graph, favoritosSet, timelinePeople, timelinePxPerYear, timelineTrackWidth,
    eventosOrdenados, eventoSeleccionado,
    historiaActiva, opciones, personaBio, toggle, focoSet,
    hiddenByCollapse, fechaMes, cambiarFechaAtlas, actualizarAnioDesdeRango, confirmarAnioEscrito, restablecerAnio, moverAnioHistoria, alternarReproduccionHistoria,
    mostrarArbol, mostrarMapa, mostrarFiltros, mostrarBiografia, mostrarCronologia, vistaPrincipal,
    alternarPanelAuxiliar, personasVivasEnAnio, gobernantesActivosEnAnio, visiblePeople,
    renderedTreeUnits, positions, canvasSize, queryTrim, searchMatchIds, papalCompact, setPapalCompact, europeView, updateEuropeView, vacancyLabels,
    irACoincidencia, limpiarSoloFiltros,
    connectorLayerKey, connectors: [...papalLines, ...crossPartnerLines, ...connectors, ...connectionLines], scrollBy, onPointerDown,
    onPointerMove, endDrag, cambiarZoomArbol, seleccionarPersonaPorId, navegarHistorialPersona, centrarSeleccion, treePositionRef, cerrarSeleccion,
    centerTimelineOnYear, alternarFavorito, seleccionarEvento, aplicarPasoHistoria, iniciarHistoria, cambiarPasoHistoria, salirHistoria,
    compartirPersona, copiarEnlaceVista, savedViews, guardarVistaActual, nombreSugeridoVista, renderPersonBox, miniScaleX, miniScaleY,
    onMinimapClick, filtrosActivosCompactos, cambiarIdioma,
  };
  return <ExplorerView vm={viewModel} loading={loading} loadError={loadError} onRetry={onRetry} ready={ready} />;
}
