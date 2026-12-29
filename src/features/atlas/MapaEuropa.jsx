import {renderImperialOverlay} from '../../cartography/imperialOverlay.js';
import MapLegend from './MapLegend.jsx';
import CrownyTip from '../../components/crowny/CrownyTip.jsx';
import lupa from '../../components/crowny/poses/lupa.js';
import './atlas-skeleton.css';
import {authorityColor} from '../../cartography/mapColors.js';
import {locationLabel} from '../../cartography/locationLabels.js';
import {territoriosDe} from '../../domain/genealogy/personAccessors.js';
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  RotateCcw,
  Plus,
  Minus,
  X,
} from "lucide-react";
// Atlas 2nd pass: browser copies written by generate-map-assets.mjs. The map
// layers come without their sources, which load only to inspect a region.
import locationsSvgUrl from "../../generated/euv-locations-crop.svg?url";
import locationsDataUrl from "../../generated/corridorLocations.json?url";
import locationSourcesUrl from "../../generated/corridorSources.json?url";
import burgundianDataUrl from "../../../data/cartography/burgundian-locations.json?url";
// 6.4.0: what the common map paints in every cell, precomputed at build time.
import commonMapUrl from "../../generated/commonMapTimeline.json?url";
import commonMapDaysUrl from "../../generated/commonMapDays.json?url";
import {monthOnMap} from '../../cartography/commonMapDays.js';
import {effectiveMonth, formatMonth, formatAtlasDate} from '../../domain/time/atlasDate.js';
import {napoleonicCellHistory} from '../../cartography/napoleonic/napoleonicMap.js';
import {DATE_EVENTS, UNDATED_REASONS} from '../../cartography/napoleonic/dates1815.js';
import {civilRange, civilDay, personaEnDia} from '../../domain/time/dayModel.js';
import { loadTextAsset, loadJsonAsset, forgetTextAsset } from "../../utils/loadAsset.js";
import { clampMapViewBox, clipMapToBounds, elementBounds, landsViewBox, fittedMapViewBox, mapControlLimits, resizeMapViewBox, zoomMapViewBox } from "./mapViewport.js";
import { pilotImperialFrameFor, pilotLocationContext, mapSourceReference } from "../../cartography/locationMapPilot.js";
import { withLayerSources } from "../../cartography/layerSources.js";
import { buildPoliticalMapIndex, inspectMapRegion, mapAuthoritySources } from "../../cartography/politicalMapIndex.js";
import { useEvidence } from "./useEvidence.js";
import { AUTHORITY_LABELS, mapAuthoritiesForPerson, mapAuthoritiesAcrossLife } from "../../cartography/mapAuthorities.js";
import { PERSONAS } from "../../data/personas.js";
import { subjectRulers } from "../../cartography/tributaryRelations.js";
import {europeMosaicAt, europeMosaicOnDay} from '../../cartography/europePanorama.js';
import {cellPaint, paintAt} from '../../cartography/commonMapTimeline.js';
import {
  agrupacionesPoliticasEnMapa,
  colorTerritorioEnMapa,
} from "../../cartography/kingdomMaps.js";
import { reinadosActivos } from "../../domain/government/reigns.js";
import {authorityFill} from './authorityPatterns.js';
import {useEnglishNotes} from '../english/v6/useEnglishNotes.js';
import {englishLabel,englishNote} from '../english/v6/englishRuntime.js';
import {motionReduced} from '../../ui/motion.js';
import {conciseMapNote} from '../../cartography/mapNotes.js';

const MAP_ZOOM_FACTOR = 0.82;
const MAP_MIN_ZOOM = 0.015;
const MAP_PAN_STEP = 0.12;
const MAP_DRAG_THRESHOLD = 4;
const LEGEND_SPACE = 312;

// The colours of a personal map, the largest first, with the lands that carry each one.
function paintedLands(names) {
  const colors = new Map();
  return {
    add(entry, color) {
      const land = colors.get(color) || {color, names: new Set(), kinds: new Set(), size: 0};
      land.names.add(entry.territory); land.kinds.add(entry.dependencyPattern ? 'dependency' : entry.kind); land.size += entry.ids.length;
      for (const id of entry.ids) names.set(id, entry.territory);
      colors.set(color, land);
    },
    list: () => [...colors.values()].sort((a, b) => b.size - a.size).map(land => ({color: land.color, names: [...land.names], kinds: [...land.kinds]})),
  };
}

// From one year or person to the next, only the lands that change hands change colour, gradually.
const MAX_BLEND = 3000;
function blendFills(before, painted, find) {
  if (!before.size || !painted.size || motionReduced()) return;
  const changed = [];
  for (const id of new Set([...before.keys(), ...painted])) {
    const target = find(id);
    if (target && target.style.getPropertyValue('fill') !== (before.get(id) || '')) changed.push(target);
  }
  if (changed.length > MAX_BLEND) return;
  for (const target of changed) target.style.transition = 'fill .42s ease-out,stroke .42s ease-out';
  setTimeout(() => { for (const target of changed) target.style.removeProperty('transition'); }, 460);
}

function parseViewBox(svg) {
  const values = String(svg.getAttribute("viewBox") || "")
    .trim()
    .split(/[\s,]+/)
    .map(Number);
  if (values.length === 4 && values.every(Number.isFinite) && values[2] > 0 && values[3] > 0) {
    return { x: values[0], y: values[1], width: values[2], height: values[3] };
  }

  const width = Number.parseFloat(svg.getAttribute("width")) || 1200;
  const height = Number.parseFloat(svg.getAttribute("height")) || 680;
  return { x: 0, y: 0, width, height };
}

// Index every addressable map element once. Repainting a year looks up
// thousands of locations; a selector scan per id made each redraw O(n²).
function indexMapElements(svg) {
  const byId = new Map(), byTitle = new Map(), byName = new Map();
  for (const element of svg.querySelectorAll("[id],[title],[data-name]")) {
    for (const [index, attribute] of [[byId, "id"], [byTitle, "title"], [byName, "data-name"]]) {
      const value = element.getAttribute(attribute);
      if (value !== null && !index.has(value)) index.set(value, element);
    }
  }
  return (id) => id
    ? byId.get(id) || byId.get(id.toLowerCase()) || byTitle.get(id) || byName.get(id) || null
    : null;
}

function viewBoxString(box) {
  return `${box.x} ${box.y} ${box.width} ${box.height}`;
}

// El mapa solo reacciona al CLIC (a `seleccion`), no al hover. El movimiento
// y el zoom alteran únicamente el viewBox del SVG: no interfieren con el
// coloreado imperativo de los territorios.
export function MapaEuropa({ seleccion, anioGlobal = null, fechaMes = null, onSelectTerritorio, onSelectPersona, initialViewport = null, onViewportChange, panorama = false, locale = 'es' }) {
  const en=locale==='en',tr=(es,english)=>en?english:es,term=value=>en?englishLabel(value):value,note=value=>en?englishNote(value):value;
  // 6.3.5: a layer note keeps only what concerns the chosen year; an untranslated one is not shown in English.
  const mapNote=value=>{if(!value)return null;const text=en?englishNote(value):value;if(!text)return null;if(en&&text===value)return null;return conciseMapNote(text,anioGlobal,locale);};
  // EU V Locations is the Atlas map. The old Provinces SVG remains only as
  // the geometric source for the migration crosswalk.
  const containerRef = useRef(null);
  const svgInyectadoRef = useRef(false);
  const pintadosRef = useRef(new Set());
  const buscarElementoRef = useRef(null);
  const originalViewBoxRef = useRef(null);
  const initialViewBoxRef = useRef(null);
  const movedRef = useRef(Boolean(initialViewport));
  const framePaintedRef = useRef(null);
  const framedRef = useRef(false);
  const viewportRef = useRef(null);
  const dragRef = useRef(null);
  const suppressClickRef = useRef(false);
  const fingersRef = useRef(new Map());
  const pinchRef = useRef(null);
  const placeLabelRef = useRef(null);
  const [viewBox, setViewBox] = useState(null);
  const [originalMapFrame, setOriginalMapFrame] = useState(null);
  const [mapReady, setMapReady] = useState(false);
  const [paintingLife, setPaintingLife] = useState(false);
  const [showDependencies, setShowDependencies] = useState(true);
  const [showEmpire, setShowEmpire] = useState(false);
  // What the map of a person has painted: the key and the label under the pointer read it.
  const [lands, setLands] = useState([]);
  const [legendSide, setLegendSide] = useState(panorama ? 'left' : 'right');
  const landNamesRef = useRef(new Map());
  const [mapError, setMapError] = useState(false);
  const [mapAttempt, setMapAttempt] = useState(0);
  const [selectedRegionId, setSelectedRegionId] = useState(null);
  useEnglishNotes(en && Boolean(selectedRegionId));
  const [pilotData, setPilotData] = useState(null);
  // The precomputed timeline paints the year at once; the panorama is only
  // computed here if it failed to load or does not cover the year.
  const [commonMap, setCommonMap] = useState({status: 'idle', timeline: null});
  useEffect(() => {
    if (!panorama || commonMap.status !== 'idle') return;
    setCommonMap({status: 'loading', timeline: null});
    loadJsonAsset(commonMapUrl)
      .then(timeline => setCommonMap(timeline?.schema === 1 ? {status: 'ready', timeline} : {status: 'failed', timeline: null}))
      .catch(() => setCommonMap({status: 'failed', timeline: null}));
  }, [panorama, commonMap.status]);
  // 7.0.0: in 1789–1815 the panorama shows a month, painted from the map of
  // change points (its last day). Without a chosen month it shows December,
  // which is the annual map.
  // 7.16.0: the Atlas map of the selected person also answers for the month: its last day decides which
  // governments are in force and which cells of 1801–1815 they hold.
  const chosenMonth = fechaMes ? effectiveMonth(anioGlobal, fechaMes) : null;
  const month = panorama ? chosenMonth : null;
  const monthDay = chosenMonth ? civilRange(chosenMonth).last : null;
  const [monthMap, setMonthMap] = useState({status: 'idle', days: null});
  useEffect(() => {
    if (!month || monthMap.status !== 'idle') return;
    setMonthMap({status: 'loading', days: null});
    loadJsonAsset(commonMapDaysUrl)
      .then(days => setMonthMap(days?.schema === 1 && days.unit === 'point' ? {status: 'ready', days} : {status: 'failed', days: null}))
      .catch(() => setMonthMap({status: 'failed', days: null}));
  }, [month, monthMap.status]);
  const monthState = useMemo(() => month && monthMap.status === 'ready' ? monthOnMap(monthMap.days, month) : null, [month, monthMap]);
  const timelineYear = commonMap.status === 'ready' && Number.isInteger(anioGlobal)
    && anioGlobal >= commonMap.timeline.from && anioGlobal <= commonMap.timeline.through;
  const commonPaint = useMemo(() => monthState ? monthState.paint : panorama && timelineYear && !month ? paintAt(commonMap.timeline, anioGlobal) : null,
    [monthState, month, panorama, timelineYear, commonMap.timeline, anioGlobal]);
  const monthLoading = Boolean(month) && ['idle', 'loading'].includes(monthMap.status);
  const mosaic = useMemo(()=>{
    if (!panorama || !pilotData || !Number.isInteger(anioGlobal) || commonPaint || monthLoading || commonMap.status === 'loading') return null;
    return month ? europeMosaicOnDay(pilotData, monthDay, PERSONAS) : europeMosaicAt(pilotData,anioGlobal,PERSONAS);
  },[panorama,pilotData,anioGlobal,commonPaint,monthLoading,commonMap.status,month,monthDay]);
  const impreciseIds = useMemo(() => monthState ? monthState.imprecise : new Set(mosaic?.impreciseIds || []), [monthState, mosaic]);
  const mosaicCounts = monthState ? monthMap.days.counts[monthMap.days.points.indexOf(monthState.point)] || [0, 0]
    : commonPaint ? commonMap.timeline.counts[anioGlobal] || [0, 0]
    : [mosaic?.reviewedLayerCount || 0, mosaic?.approximateLayerCount || 0];
  const dateLabel = chosenMonth ? formatMonth(chosenMonth, locale) : anioGlobal;
  const controlLimits = mapControlLimits(viewBox, originalMapFrame, viewportRef.current, MAP_MIN_ZOOM);
  const mapAssetUrl = locationsSvgUrl;
  // 9.3: the inspected region lists the sources of each government; they come
  // with the evidence, so the index is rebuilt once it arrives.
  const evidence = useEvidence(Boolean(selectedRegionId));
  // Atlas 2nd pass: the sources of the map layers, joined back on first inspection.
  const [layerSources, setLayerSources] = useState(null);
  useEffect(() => {
    if (!selectedRegionId || layerSources) return undefined;
    let cancelled = false;
    loadJsonAsset(locationSourcesUrl).then(sources => { if (!cancelled) setLayerSources(sources); }).catch(() => {});
    return () => { cancelled = true; };
  }, [selectedRegionId, layerSources]);
  const inspectionData = useMemo(() => withLayerSources(pilotData, layerSources), [pilotData, layerSources]);
  const politicalIndex = useMemo(() => selectedRegionId && Number.isInteger(anioGlobal)
    ? buildPoliticalMapIndex(PERSONAS, anioGlobal, inspectionData, {includeClaims: true, includeDependencies: true, day: monthDay}) : new Map(), [selectedRegionId, anioGlobal, inspectionData, monthDay, evidence]);
  const inspectedRegion = useMemo(() => selectedRegionId && Number.isInteger(anioGlobal)
    ? inspectMapRegion(selectedRegionId, anioGlobal, politicalIndex, inspectionData, monthDay) : null,
  [selectedRegionId, anioGlobal, politicalIndex, inspectionData, monthDay]);
  // Dragging re-renders on every pointer move; keep the region context stable.
  const pilotContext = useMemo(() => selectedRegionId && Number.isInteger(anioGlobal)
    ? pilotLocationContext(inspectionData, selectedRegionId, anioGlobal, seleccion?.id, monthDay) : [],
  [selectedRegionId, anioGlobal, inspectionData, seleccion?.id, monthDay]);
  // 7.0.1: every dated change of the selected cell in 1801–1815.
  const cellHistory = useMemo(() => selectedRegionId && pilotData && anioGlobal >= 1789 && anioGlobal <= 1815
    ? napoleonicCellHistory(inspectionData, selectedRegionId) : [], [selectedRegionId, inspectionData, anioGlobal]);
  const shownDay = chosenMonth ? civilRange(chosenMonth).last : Number.isInteger(anioGlobal) ? civilRange(String(anioGlobal)).last : null;
  const seleccionEnDia = useMemo(() => personaEnDia(seleccion, monthDay), [seleccion, monthDay]);
  const activeGroups = seleccion && Number.isFinite(anioGlobal)
    ? agrupacionesPoliticasEnMapa(seleccionEnDia, anioGlobal) : [];
  const hasImperialOffice = Boolean(seleccion && Number.isFinite(anioGlobal)
    && reinadosActivos(seleccionEnDia, anioGlobal, { soloEfectivos: true })
      .some((gobierno) => gobierno.territorio === 'Sacro Imperio'));
  const imperialOverlayIds = useMemo(()=>panorama && pilotData && Number.isInteger(anioGlobal)
    ? pilotImperialFrameFor(pilotData,anioGlobal,monthDay) : [],[panorama,pilotData,anioGlobal,monthDay]);
  const imperialReferenceActive = hasImperialOffice && Number.isInteger(anioGlobal)
    && pilotImperialFrameFor(pilotData, anioGlobal, monthDay).length > 0;

  useEffect(() => {
    if (!containerRef.current) return;

    let cancelled = false;
    svgInyectadoRef.current = false;
    buscarElementoRef.current = null;
    originalViewBoxRef.current = null;
    initialViewBoxRef.current = null;
    viewportRef.current = null;
    setViewBox(null);
    setOriginalMapFrame(null);
    setMapReady(false);
    setMapError(false);
    setPilotData(null);
    setSelectedRegionId(null);
    Promise.all([loadTextAsset(mapAssetUrl), loadJsonAsset(locationsDataUrl),
      loadJsonAsset(burgundianDataUrl)]).then(([mapSvgContent, locationData, burgundianData]) => {
    if (cancelled || !containerRef.current) return;
    containerRef.current.innerHTML = mapSvgContent;
    svgInyectadoRef.current = true;

    const svg = containerRef.current.querySelector("svg");
    if (!svg) {
      svgInyectadoRef.current = false;
      forgetTextAsset(mapAssetUrl);
      throw new Error("Mapa no válido");
    }
    for (const region of svg.querySelectorAll('[fill="#d8d6ce"]')) {
      region.setAttribute('fill', 'var(--atlas-land)');
      region.setAttribute('stroke', 'var(--atlas-land)');
      region.style.removeProperty('fill');
      region.style.removeProperty('stroke');
    }
    svg.querySelector('#credit-text-svg')?.setAttribute('fill', 'var(--atlas-credit)');
    buscarElementoRef.current = indexMapElements(svg);

    const original = parseViewBox(svg);
    // Reuse saved views only when their coordinates belong to the cropped map;
    // old world-map viewports fall back to the new Europe-first framing.
    const paddingX = original.width * 0.05;
    const paddingY = original.height * 0.05;
    const savedViewFits = initialViewport
      && Number.isFinite(initialViewport.x) && Number.isFinite(initialViewport.y)
      && Number.isFinite(initialViewport.width) && Number.isFinite(initialViewport.height)
      && initialViewport.width > 0 && initialViewport.height > 0
      && initialViewport.x >= original.x - paddingX
      && initialViewport.y >= original.y - paddingY
      && initialViewport.x + initialViewport.width <= original.x + original.width + paddingX
      && initialViewport.y + initialViewport.height <= original.y + original.height + paddingY;
    const bounds = containerRef.current.getBoundingClientRect();
    const viewport = { width: bounds.width || original.width, height: bounds.height || original.height };
    const fitted = fittedMapViewBox(original, viewport);
    const restored = savedViewFits
      ? clampMapViewBox(initialViewport, original, viewport, MAP_MIN_ZOOM)
      : fitted;
    originalViewBoxRef.current = original;
    setOriginalMapFrame(original);
    initialViewBoxRef.current = fitted;
    viewportRef.current = viewport;

    svg.removeAttribute("width");
    svg.removeAttribute("height");
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    svg.style.width = "100%";
    svg.style.height = "100%";
    svg.style.display = "block";
    svg.style.transform = "none";
    svg.style.backgroundColor = "var(--atlas-sea)";
    svg.querySelector("#svg-background")?.setAttribute("fill", "var(--atlas-sea)");
    svg.setAttribute("viewBox", viewBoxString(restored));
    clipMapToBounds(svg, original);
    setViewBox(restored);
    setPilotData(locationData ? { ...locationData, burgundy: burgundianData } : null);
    setMapReady(true);
    }).catch(() => { if (!cancelled) setMapError(true); });
    return () => { cancelled = true; };
  }, [mapAssetUrl, mapAttempt]);

  // The Atlas can resize when its panels, view mode, or viewport change. Keep
  // the same zoom and center while recalculating the outer zoom limit.
  useEffect(() => {
    const node = containerRef.current;
    const original = originalMapFrame;
    if (!mapReady || !node || !original) return;
    let framing = null;
    const update = rect => {
      if (!(rect.width > 0 && rect.height > 0)) return;
      const next = { width: rect.width, height: rect.height };
      const previous = viewportRef.current;
      viewportRef.current = next;
      if (!previous) {
        setViewBox(current => current ? clampMapViewBox(current, original, next, MAP_MIN_ZOOM) : fittedMapViewBox(original, next));
        initialViewBoxRef.current = fittedMapViewBox(original, next);
        return;
      }
      if (Math.abs(previous.width - next.width) < 1 && Math.abs(previous.height - next.height) < 1) return;
      const fitted = fittedMapViewBox(original, next);
      initialViewBoxRef.current = fitted;
      setViewBox(current => current
        ? resizeMapViewBox(current, original, previous, next, MAP_MIN_ZOOM)
        : fitted);
      // The corner map and the large one are the same: a view nobody has moved is framed again.
      clearTimeout(framing);
      if (!movedRef.current && framedRef.current) framing = setTimeout(() => framePaintedRef.current?.(), 60);
    };
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(entries => update(entries[0]?.contentRect || node.getBoundingClientRect()));
      observer.observe(node);
      return () => { clearTimeout(framing); observer.disconnect(); };
    }
    const onResize = () => update(node.getBoundingClientRect());
    window.addEventListener('resize', onResize);
    return () => { clearTimeout(framing); window.removeEventListener('resize', onResize); };
  }, [mapReady, originalMapFrame]);

  useEffect(() => {
    // Only a view chosen by the reader is remembered; the others are framed again on each stage.
    if (viewBox && movedRef.current) onViewportChange?.(viewBox);
  }, [viewBox, onViewportChange]);

  useEffect(() => {
    const svg = containerRef.current?.querySelector("svg");
    if (!svg || !viewBox) return;
    svg.setAttribute("viewBox", viewBoxString(viewBox));
    clipMapToBounds(svg, originalViewBoxRef.current);
  }, [viewBox]);

  useEffect(() => {
    const svg = containerRef.current?.querySelector("svg");
    if (!svg || !pilotData) return;

    const buscarElemento = buscarElementoRef.current || indexMapElements(svg);

    let cancelled = false;
    const controller = new AbortController();
    setPaintingLife(false);
    try {
      const before = new Map();
      pintadosRef.current.forEach((id) => {
        const target = buscarElemento(id);
        if (!target) return;
        before.set(id, target.style.getPropertyValue("fill"));
        target.style.removeProperty("fill");
        target.style.removeProperty("stroke");
        target.style.removeProperty("stroke-width");
      });
      pintadosRef.current = new Set();
      landNamesRef.current = new Map();
      const legend = paintedLands(landNamesRef.current);

      if (imperialReferenceActive) {
        pilotImperialFrameFor(pilotData, anioGlobal, monthDay).forEach((id) => {
          const target = buscarElemento(id);
          if (!target) return;
          target.style.setProperty('fill', '#a49b8e', 'important');
          target.style.setProperty('stroke', '#a49b8e', 'important');
          pintadosRef.current.add(id);
        });
      }

      if (panorama && (commonPaint || mosaic)) {
        const cells = commonPaint || new Map([...mosaic.byLocation].filter(([,layers])=>layers.length).map(([id,layers])=>[id,cellPaint(id,layers)]));
        for(const [id,{colors,kind,mark}] of cells) {
          const target=buscarElemento(id);if(!target)continue;
          const fill=authorityFill(svg,colors,kind,mark,{imprecise:impreciseIds.has(id)});
          target.style.setProperty('fill',fill,'important');target.style.setProperty('stroke',colors[0],'important');
          pintadosRef.current.add(id);
        }
      } else if (seleccion && Number.isInteger(anioGlobal)) {
        for (const entry of mapAuthoritiesForPerson(seleccionEnDia, anioGlobal, pilotData, {includeDependencies: showDependencies, day: monthDay})) {
          if (!entry.paint) continue;
          const color = authorityColor(entry, colorTerritorioEnMapa(seleccion, entry.colorTerritory || entry.territory, anioGlobal));
          const fill = authorityFill(svg, color, entry.dependencyPattern?'dependency':entry.kind);
          legend.add(entry, color);
          for (const id of entry.ids) {
            const target = buscarElemento(id);
            if (!target) continue;
            target.style.setProperty('fill', fill, 'important');
            target.style.setProperty('stroke', color, 'important');
            pintadosRef.current.add(id);
          }
        }
        setLands(legend.list());
      } else if (seleccion) {
        setPaintingLife(true);
        mapAuthoritiesAcrossLife(seleccion, pilotData, {includeDependencies:showDependencies, signal:controller.signal})
          .then(entries => {
            if (cancelled) return;
            for (const entry of entries) {
              const fill = authorityFill(svg, entry.color, entry.dependencyPattern?'dependency':entry.kind);
              legend.add(entry, entry.color);
              for (const id of entry.ids) {
                const target = buscarElemento(id);
                if (!target) continue;
                target.style.setProperty('fill', fill, 'important');
                target.style.setProperty('stroke', entry.color, 'important');
                pintadosRef.current.add(id);
              }
            }
            setLands(legend.list());
            setPaintingLife(false);
            framePaintedRef.current?.();
          }).catch(error => {
            if (cancelled || error.name === 'AbortError') return;
            setPaintingLife(false);
            console.error('[MapaEuropa] Error al reunir ámbitos:', error);
          });
      }

      blendFills(before, pintadosRef.current, buscarElemento);
    } catch (error) {
      console.error("[MapaEuropa] Error al renderizar:", error);
    }
    return () => { cancelled = true; controller.abort(); };
  }, [seleccion, seleccionEnDia, anioGlobal, monthDay, mapReady, imperialReferenceActive, pilotData, showDependencies,panorama,mosaic,commonPaint,impreciseIds]);

  useEffect(()=>{
    const svg=containerRef.current?.querySelector('svg');if(!svg)return;
    renderImperialOverlay(svg,panorama&&showEmpire?imperialOverlayIds:[],buscarElementoRef.current||indexMapElements(svg));
    return ()=>svg.querySelector('[data-imperial-overlay]')?.remove();
  },[mapReady,panorama,showEmpire,imperialOverlayIds,mosaic,commonPaint]);

  const updateViewBox = useCallback((producer) => {
    movedRef.current = true;
    setViewBox((current) => {
      if (!current || !originalViewBoxRef.current) return current;
      return clampMapViewBox(producer(current), originalViewBoxRef.current, viewportRef.current, MAP_MIN_ZOOM);
    });
  }, []);

  const zoomBy = useCallback((factor) => {
    movedRef.current = true;
    setViewBox((current) => {
      const original = originalViewBoxRef.current;
      if (!current || !original) return current;
      return zoomMapViewBox(current, factor, original, viewportRef.current, MAP_MIN_ZOOM);
    });
  }, []);

  const panBy = useCallback((xRatio, yRatio) => {
    updateViewBox((current) => ({
      ...current,
      x: current.x + current.width * xRatio,
      y: current.y + current.height * yRatio,
    }));
  }, [updateViewBox]);

  // 14.2.0 · On a stage that cannot show all Europe, the first view goes to the lands of the
  // chosen person. It never moves a map that the reader has already moved.
  const framePaintedLands = useCallback(() => {
    const svg = containerRef.current?.querySelector('svg'), original = originalViewBoxRef.current;
    if (!svg || !original || panorama || !viewportRef.current) return;
    const buscar = buscarElementoRef.current;
    const boxes = [...pintadosRef.current].map(id => buscar?.(id)).filter(Boolean).map(node => elementBounds(node, svg)).filter(Boolean);
    // The key goes to the side with more room, and while open the lands are framed in what it leaves free.
    const stage = viewportRef.current, key = containerRef.current.parentElement.querySelector('.mapa-color-legend[open]');
    const covered = key && getComputedStyle(key).display !== 'none' && stage.width >= 800 ? LEGEND_SPACE : 0;
    const lands = landsViewBox(boxes, original, {...stage, width: stage.width - covered});
    if (!lands) return;
    const left = lands.x + lands.width / 2 > original.x + original.width / 2;
    const width = lands.width * stage.width / (stage.width - covered);
    setLegendSide(left ? 'left' : 'right');
    if (movedRef.current) return;
    framedRef.current = true;
    setViewBox(clampMapViewBox({...lands, x: left ? lands.x + lands.width - width : lands.x, width}, original, stage, MAP_MIN_ZOOM));
  }, [panorama]);
  framePaintedRef.current = framePaintedLands;

  const resetView = useCallback(() => {
    if (initialViewBoxRef.current) setViewBox({ ...initialViewBoxRef.current });
    movedRef.current = false;
    framePaintedLands();
  }, [framePaintedLands]);

  const zoomAt = useCallback((box, factor, point) => originalViewBoxRef.current
    ? zoomMapViewBox(box, factor, originalViewBoxRef.current, viewportRef.current, MAP_MIN_ZOOM, point) : box, []);

  // Ctrl + wheel, or a pinch on a trackpad. Where the map fills the screen, the wheel alone is enough.
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return undefined;
    const onWheel = event => {
      if (panorama && !event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      movedRef.current = true;
      const rect = node.getBoundingClientRect(), point = {x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height};
      const delta = Math.max(-60, Math.min(60, event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY));
      setViewBox(box => box && zoomAt(box, Math.exp(delta * (event.ctrlKey ? 0.01 : 0.004)), point));
    };
    node.addEventListener('wheel', onWheel, {passive: false});
    return () => node.removeEventListener('wheel', onWheel);
  }, [panorama, zoomAt]);

  const startPinch = node => {
    const [a, b] = [...fingersRef.current.values()], rect = node.getBoundingClientRect();
    return {box: viewBox, distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), rect, x: ((a.x + b.x) / 2 - rect.left) / rect.width, y: ((a.y + b.y) / 2 - rect.top) / rect.height};
  };

  const handlePointerDown = (event) => {
    if (event.button !== 0 || event.target.closest(".mapa-toolbar")) return;
    if (!viewBox) return;
    hidePlaceLabel();
    if (event.pointerType === 'touch') {
      fingersRef.current.set(event.pointerId, {x: event.clientX, y: event.clientY});
      if (fingersRef.current.size === 2) { dragRef.current = null; pinchRef.current = startPinch(event.currentTarget); return; }
    }

    const rect = event.currentTarget.getBoundingClientRect();
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      scale: Math.min(rect.width / viewBox.width, rect.height / viewBox.height),
      viewBox: { ...viewBox },
      moved: false,
    };
    suppressClickRef.current = false;
  };

  const handlePointerMove = (event) => {
    if (fingersRef.current.has(event.pointerId)) fingersRef.current.set(event.pointerId, {x: event.clientX, y: event.clientY});
    const pinch = pinchRef.current;
    if (pinch && fingersRef.current.size === 2) {
      const now = startPinch(event.currentTarget);
      const zoomed = zoomAt(pinch.box, pinch.distance / now.distance, pinch);
      movedRef.current = true; suppressClickRef.current = true;
      setViewBox(clampMapViewBox({...zoomed, x: zoomed.x - (now.x - pinch.x) * zoomed.width, y: zoomed.y - (now.y - pinch.y) * zoomed.height}, originalViewBoxRef.current, viewportRef.current, MAP_MIN_ZOOM));
      return;
    }
    const drag = dragRef.current;
    if (!drag && event.pointerType === 'mouse' && !event.buttons) showPlaceLabel(event);
    if (!drag || drag.pointerId !== event.pointerId || !originalViewBoxRef.current) return;

    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;
    if (!drag.moved && Math.hypot(deltaX, deltaY) >= MAP_DRAG_THRESHOLD) {
      drag.moved = true;
      movedRef.current = true;
      event.currentTarget.setPointerCapture?.(event.pointerId);
    }
    if (!drag.moved) return;

    const next = {
      ...drag.viewBox,
      x: drag.viewBox.x - deltaX / Math.max(0.0001, drag.scale),
      y: drag.viewBox.y - deltaY / Math.max(0.0001, drag.scale),
    };
    setViewBox(clampMapViewBox(next, originalViewBoxRef.current, viewportRef.current, MAP_MIN_ZOOM));
  };

  // The name of the place under the pointer, without a click. It is written straight to the page:
  // the map must not draw again on every movement.
  const hidePlaceLabel = () => { if (placeLabelRef.current) placeLabelRef.current.hidden = true; };
  const showPlaceLabel = event => {
    const label = placeLabelRef.current, path = event.target.closest?.('path[id], polygon[id]');
    if (!label) return;
    const place = path && path.id !== 'svg-background' ? locationLabel(path.id) : null;
    if (!place) { label.hidden = true; return; }
    const land = landNamesRef.current.get(path.id), rect = event.currentTarget.getBoundingClientRect();
    label.textContent = [term(place), land && land !== place ? term(land) : null].filter(Boolean).join(' · ');
    label.hidden = false;
    const x = event.clientX - rect.left, y = event.clientY - rect.top;
    label.style.left = `${Math.min(x + 14, rect.width - label.offsetWidth - 8)}px`;
    label.style.top = `${y > rect.height - 48 ? y - 38 : y + 18}px`;
  };

  const selectRegionAt = (target) => {
    const path = target?.closest?.("path[id], polygon[id]");
    if (!path || !containerRef.current?.contains(path)) return;
    setSelectedRegionId(path.id);
    onSelectTerritorio?.(path.id);
  };

  const finishPointer = (event) => {
    fingersRef.current.delete(event.pointerId);
    if (fingersRef.current.size < 2) pinchRef.current = null;
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    suppressClickRef.current = drag.moved;
    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleClick = (event) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    selectRegionAt(event.target);
  };

  // El SVG se inserta como contenido externo. Sus paths no son elementos
  // creados por React, así que los gestos se escuchan en el DOM nativo.
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    node.addEventListener('pointerdown', handlePointerDown);
    node.addEventListener('pointermove', handlePointerMove);
    node.addEventListener('pointerup', finishPointer);
    node.addEventListener('pointercancel', finishPointer);
    node.addEventListener('click', handleClick);
    node.addEventListener('pointerleave', hidePlaceLabel);
    return () => {
      node.removeEventListener('pointerdown', handlePointerDown);
      node.removeEventListener('pointermove', handlePointerMove);
      node.removeEventListener('pointerup', finishPointer);
      node.removeEventListener('pointercancel', finishPointer);
      node.removeEventListener('click', handleClick);
      node.removeEventListener('pointerleave', hidePlaceLabel);
    };
  }, [viewBox, onSelectTerritorio]);

  const handleMapKeyDown = (event) => {
    if (event.target !== event.currentTarget) return;
    const actions = {
      ArrowLeft: () => panBy(-MAP_PAN_STEP, 0), ArrowRight: () => panBy(MAP_PAN_STEP, 0),
      ArrowUp: () => panBy(0, -MAP_PAN_STEP), ArrowDown: () => panBy(0, MAP_PAN_STEP),
      '+': () => zoomBy(MAP_ZOOM_FACTOR), '=': () => zoomBy(MAP_ZOOM_FACTOR),
      '-': () => zoomBy(1 / MAP_ZOOM_FACTOR), Home: resetView,
      Escape: () => setSelectedRegionId(null),
    };
    if (actions[event.key]) { event.preventDefault(); actions[event.key](); }
  };

  useEffect(() => {
    const svg = containerRef.current?.querySelector('svg');
    svg?.querySelectorAll('[data-atlas-selected]').forEach(path => path.removeAttribute('data-atlas-selected'));
    if (selectedRegionId) svg?.getElementById(selectedRegionId)?.setAttribute('data-atlas-selected', 'true');
  }, [selectedRegionId, mapReady]);

  return (
    <div className={`mapa-stage atlas-loading ${(!mapReady || paintingLife) && !mapError ? "loading" : "loaded"}`} aria-busy={(!mapReady || paintingLife) && !mapError}>
      {(!mapReady || paintingLife) && !mapError && <span className="atlas-loading-bar" aria-hidden="true"/>}
      {(!mapReady || paintingLife) && <div role={mapError ? "alert" : "status"} style={{ position: "absolute", inset: "50% 0 auto", textAlign: "center", zIndex: 2 }}>
        {mapError ? <>{tr('No se ha podido cargar el mapa.','The map could not be loaded.')} <button className="nav-btn" onClick={() => setMapAttempt(n => n + 1)}>{tr('Reintentar','Try again')}</button></> : paintingLife ? tr('Reuniendo los territorios de esta vida…','Gathering territories across this lifetime…') : tr('Cargando mapa…','Loading map…')}
      </div>}
      {panorama && imperialOverlayIds.length>0 && <button type="button" className="mapa-imperial-control" aria-pressed={showEmpire}
          disabled={!mapReady} onClick={()=>setShowEmpire(value=>!value)}><span className="mapa-imperial-indicator" aria-hidden="true"/>{tr('Mostrar Sacro Imperio','Show Holy Roman Empire')}</button>}
      <div className="mapa-toolbar" inert={!mapReady || paintingLife} aria-label={tr('Controles del mapa','Map controls')}>
        <button type="button" className="nav-btn" disabled={!controlLimits.zoomOut} onClick={() => zoomBy(1 / MAP_ZOOM_FACTOR)} title={controlLimits.zoomOut ? tr('Alejar mapa','Zoom out') : tr('Límite del mapa de Europa','Europe map limit')} aria-label={tr('Alejar mapa','Zoom out')}><Minus size={16} aria-hidden="true"/></button>
        <button type="button" className="nav-btn" onClick={resetView} title={tr('Volver a Europa','Return to Europe')} aria-label={tr('Volver a Europa','Return to Europe')}><RotateCcw size={16} aria-hidden="true"/></button>
        <button type="button" className="nav-btn" disabled={!controlLimits.zoomIn} onClick={() => zoomBy(MAP_ZOOM_FACTOR)} title={tr('Acercar mapa','Zoom in')} aria-label={tr('Acercar mapa','Zoom in')}><Plus size={16} aria-hidden="true"/></button>
        <span className="mapa-toolbar-separator" aria-hidden="true" />
        <button type="button" className="nav-btn" disabled={!controlLimits.left} onClick={() => panBy(-MAP_PAN_STEP, 0)} title={tr('Mover mapa a la izquierda','Pan map left')} aria-label={tr('Mover mapa a la izquierda','Pan map left')}><ArrowLeft size={16} aria-hidden="true"/></button>
        <button type="button" className="nav-btn" disabled={!controlLimits.up} onClick={() => panBy(0, -MAP_PAN_STEP)} title={tr('Mover mapa hacia arriba','Pan map up')} aria-label={tr('Mover mapa hacia arriba','Pan map up')}><ArrowUp size={16} aria-hidden="true"/></button>
        <button type="button" className="nav-btn" disabled={!controlLimits.down} onClick={() => panBy(0, MAP_PAN_STEP)} title={tr('Mover mapa hacia abajo','Pan map down')} aria-label={tr('Mover mapa hacia abajo','Pan map down')}><ArrowDown size={16} aria-hidden="true"/></button>
        <button type="button" className="nav-btn" disabled={!controlLimits.right} onClick={() => panBy(MAP_PAN_STEP, 0)} title={tr('Mover mapa a la derecha','Pan map right')} aria-label={tr('Mover mapa a la derecha','Pan map right')}><ArrowRight size={16} aria-hidden="true"/></button>
      </div>
      {(panorama || seleccion) && <MapLegend side={legendSide} inert={!mapReady || paintingLife} panorama={panorama} locale={locale} seleccion={seleccion} anioGlobal={anioGlobal} month={month} lands={lands}
        showEmpire={showEmpire} mosaicCounts={mosaicCounts} activeGroups={activeGroups} showDependencies={showDependencies} setShowDependencies={setShowDependencies}
        imperialReferenceActive={imperialReferenceActive} hasImperialOffice={hasImperialOffice}/>}

      <div
        ref={containerRef}
        className="mapa-wrapper sk dim"
        inert={!mapReady || paintingLife}
        onKeyDown={handleMapKeyDown}
        role="region"
        tabIndex={0}
        aria-label={tr('Mapa histórico de Europa. Flechas para mover, más y menos para zoom, Inicio para volver a Europa','Historical map of Europe. Arrow keys pan, plus and minus zoom, Home returns to Europe')}
      />
      <span ref={placeLabelRef} className="mapa-place-label" hidden aria-hidden="true"/>
      {selectedRegionId && <aside className="mapa-region-inspector" aria-label={`${tr('Información histórica de','Historical information for')} ${term(locationLabel(selectedRegionId))}`}>
        <div className="mapa-region-inspector-head"><div><small>{tr('Región del mapa','Map region')} · {Number.isInteger(anioGlobal) ? dateLabel : tr('sin año','no year selected')}</small><h3>{term(locationLabel(selectedRegionId))}</h3></div><button type="button" onClick={() => setSelectedRegionId(null)} aria-label={tr('Cerrar información de la región','Close region information')}><X size={16}/></button></div>
        {month && impreciseIds.has(selectedRegionId) && <p className="mapa-region-imprecise" role="note">{tr('Fecha no precisa: esta región cambió durante este año, pero las fuentes no dan el mes. El mapa la dibuja como estaba hasta el 31 de diciembre.','Date not precise: this region changed during this year, but the sources do not give the month. The map draws it as it was until 31 December.')}</p>}
        <p className="mapa-region-precision">{inspectedRegion?.precision ? note(inspectedRegion.precision) : tr('Las regiones de esta cartografía aproximan jurisdicciones históricas; no prueban por sí solas una frontera.','The regions in this map approximate historical jurisdictions; they do not by themselves prove a border.')}</p>
        {!Number.isInteger(anioGlobal) ? <p>{tr('Elige un año para consultar quién gobernaba esta región y revisar las fuentes.','Choose a year to see who governed this region and review the sources.')}</p> : <>
          {inspectedRegion?.entries.length > 0 && <ul>{inspectedRegion.entries.map((entry, index) => <li key={`${entry.territory}-${entry.person?.id || 'collective'}-${index}`}>
            <span className={`mapa-authority-badge mapa-authority-${entry.kind}`}>{entry.satellite?tr(entry.relationship.link,entry.relationship.linkEn):entry.relationship?.type==='dependencia'?tr('Dependencia dinástica y militar · gobierno propio','Dynastic and military dependency · own government'):term(AUTHORITY_LABELS[entry.kind])}</span>
            <strong>{term(entry.territory)}</strong>
            {entry.crownRelation&&<p>{entry.crownRelation.summary?note(entry.crownRelation.summary):`${tr(entry.crownRelation.type==='feudo'?'Feudo':'Apanage',entry.crownRelation.type==='feudo'?'Fief':'Appanage')} ${tr('dentro del reino · autoridad superior de Francia','within the kingdom · higher authority of France')}`} · {entry.crownRelation.from}–{entry.crownRelation.through}.</p>}
            {entry.satellite && <p>{subjectRulers(entry.relationship, anioGlobal, PERSONAS).length ? <>{tr('Gobierno propio de','Own government of')} {subjectRulers(entry.relationship, anioGlobal, PERSONAS).map(p => p.nombre).join(', ')}. </> : null}{entry.relationship.type === 'esfera' ? tr('Vínculo','Link') : tr('Vínculo con el Imperio francés','Link with the French Empire')}, {[...new Set([entry.relationship.from, entry.relationship.through])].join('–')}.</p>}
            {entry.relationship && !entry.satellite && <p>{term(entry.relationship.subjectLabel)}{subjectRulers(entry.relationship, anioGlobal, PERSONAS).length ? <> · {tr('gobierno propio de','own government of')} {subjectRulers(entry.relationship, anioGlobal, PERSONAS).map(p => p.nombre).join(', ')}</> : null} · {tr('vínculo','relationship')} {entry.relationship.type === 'dependencia' ? tr('dinástico y militar','dynastic and military') : entry.relationship.type === 'feudo' ? tr('feudal','feudal') : tr('tributario','tributary')} {tr('con','with')} {term(entry.relationship.overlordLabel || entry.relationship.overlord)}, {entry.relationship.from}–{entry.relationship.through}.</p>}
            <div>{entry.relationship?.prefix ? tr(entry.relationship.prefix, entry.relationship.prefixEn) : entry.satellite ? tr('Dependía de: ','Depended on: ') : entry.relationship ? (entry.relationship.type === 'dependencia' ? tr('Dirección dinástica y militar superior: ','Higher dynastic and military direction: ') : entry.relationship.type === 'feudo' ? tr('Soberano del que depende el feudo: ','Sovereign on whom the fief depends: ') : tr('Soberano al que se debe el tributo: ','Sovereign to whom tribute is owed: ')) : entry.crownRelation?tr('Autoridad superior: ','Higher authority: '):null}{entry.person ? <button type="button" className="mapa-region-person" onClick={() => onSelectPersona?.(entry.person.id)}>{entry.person.nombre}</button> : term(entry.collective?.nombre)}</div>
            {entry.government?.soberano && <p>{tr('En nombre de','On behalf of')} {PERSONAS.find(p => p.id === entry.government.soberano)?.nombre || entry.government.soberano}. {tr('El gobierno superior se consulta en su ficha.','The higher government is available in that profile.')}</p>}
            {entry.kind === 'regional' && <small>{tr('La jurisdicción tiene fuentes territoriales; el mandato de su gobernante en este año sigue pendiente de documentar.','The jurisdiction has territorial sources; its ruler’s mandate for this year still awaits documentation.')}</small>}
            {[...new Set((entry.governments||[entry.government]).map(g=>g?.nota).filter(Boolean))].map(text=><p key={text}>{note(text)}</p>)}
            {entry.satellite ? <p>{note(entry.mapNote)}</p> : mapNote(entry.mapNote) && <p>{mapNote(entry.mapNote)}</p>}
            {[...new Map((entry.mapSources || []).map(mapSourceReference).map(source => [source.url, source])).values()].map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{term(source.title || source.label || tr('Fuente territorial','Territorial source'))}{source.locator ? ` · ${en?(source.locatorEn||englishNote(source.locator)):source.locator}` : ''}</a>)}
            {entry.collective && <p>{note(entry.collective.nota)}</p>}
            {entry.collective?.fuente && <a href={entry.collective.fuente.url} target="_blank" rel="noreferrer">{term(entry.collective.fuente.title)}</a>}
            {(entry.governments||[entry.government]).filter(Boolean).map((government,i)=><small key={i}>{term(government.titulo)} · {term(government.condicion)} · {government.desde}–{government.hasta}</small>)}
            {mapAuthoritySources(entry).length ? mapAuthoritySources(entry).map(source => <a key={source.url+'|'+source.locator} href={source.url} target="_blank" rel="noreferrer">{term(source.title)}{source.locator ? ` · ${en?(source.locatorEn||englishNote(source.locator)):source.locator}` : ''}</a>) : entry.relationship?.sources.length || entry.crownRelation || entry.regionalEvidence ? null : <small className="mapa-region-unsourced">{tr('Sin fuente específica para esta afirmación.','No specific source for this statement.')}</small>}
          </li>)}</ul>}
          {inspectedRegion?.claims.length > 0 && <CrownyTip id="pretension" pose={lupa} locale={locale} title={tr('¿Gobernaba o solo tenía el título?','Did they rule, or only hold the title?')}>{tr('El color del mapa muestra quién gobernaba la región ese año. Quien llevaba el título sin controlarla aparece aquí abajo, en «Títulos y pretensiones».','The colour on the map shows who governed the region that year. Anyone who held the title without controlling it is listed below, under “Titles and claims”.')}</CrownyTip>}
          {inspectedRegion?.claims.length > 0 && <details className="mapa-title-claims"><summary>{tr('Títulos y pretensiones · sin color de dominio','Titles and claims · no territorial colour')}</summary><ul>{inspectedRegion.claims.map((entry, i) => <li key={`${entry.person.id}-${entry.territory}-${i}`}>
            <span className="mapa-authority-badge mapa-authority-titular">{entry.relationship?.type==='dependencia'?tr('Dependencia dinástica y militar · gobierno propio','Dynastic and military dependency · own government'):term(AUTHORITY_LABELS[entry.kind])}</span>
            <strong>{term(entry.territory)}</strong><button type="button" className="mapa-region-person" onClick={() => onSelectPersona?.(entry.person.id)}>{entry.person.nombre}</button>
            {(entry.governments||[entry.government]).map((government,i)=><div key={i}><small>{term(government.titulo)} · {government.desde}–{government.hasta}</small><p>{government.nota ? note(government.nota) : tr('Este registro no acredita control territorial para este año.','This record does not document territorial control for this year.')}</p></div>)}
            {mapAuthoritySources(entry).map(source => <a key={source.url+'|'+source.locator} href={source.url} target="_blank" rel="noreferrer">{term(source.title)}{source.locator ? ` · ${en?(source.locatorEn||englishNote(source.locator)):source.locator}` : ''}</a>)}
          </li>)}</ul></details>}
          {pilotContext.length > 0 ? <ul>{pilotContext.map(entry => <li key={`${entry.name}-${entry.corridor}`}>
          <strong>{term(entry.name)}</strong><div>{term(entry.corridor)}</div>
          {mapNote(entry.note) && <p>{mapNote(entry.note)}</p>}
          {entry.activeReason && <p>{note(entry.activeReason)}</p>}
          {entry.source && <a href={entry.source} target="_blank" rel="noreferrer">{tr('Fuente histórica de la capa','Historical layer source')}</a>}
          {entry.correction && <><p>{note(entry.correction.reason)}</p><a href={entry.correction.source} target="_blank" rel="noreferrer">{tr('Fuente de la corrección','Correction source')}</a>{entry.correction.supportingSources?.map(mapSourceReference).map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{term(source.title || source.label || tr('Fuente complementaria','Supporting source'))}</a>)}</>}
        </li>)}</ul> : inspectedRegion?.entries.length ? null : <p>{tr('Esta región no está atribuida a una jurisdicción revisada para este año. No se infiere por ello quién la gobernaba.','This region has no reviewed jurisdictional attribution for this year. No inference is made about who governed it.')}</p>}
          {cellHistory.length > 0 && <details className="mapa-cell-history" open={cellHistory.length <= 3}>
            <summary>{tr(`Cambios de esta región, 1801–1815 (${cellHistory.length})`,`Changes of this region, 1801–1815 (${cellHistory.length})`)}</summary>
            <p>{tr('Cada cambio con el día desde el que se dibuja, el suceso que lo fecha y su fuente. Sin traspaso, la región conserva su situación de 1800.','Each change with the day from which it is drawn, the event that dates it and its source. Without a transfer, the region keeps its situation of 1800.')}</p>
            <ol>{cellHistory.map((item, i) => {
              // In force: the last change drawn on or before the date shown, unless it has ended.
              const later = cellHistory.slice(i + 1).some(other => shownDay !== null && civilDay(other.start) <= shownDay);
              const active = shownDay !== null && !later && civilDay(item.start) <= shownDay && (!item.until || shownDay <= civilDay(item.until));
              return <li key={item.transferId} aria-current={active ? 'true' : undefined}>
                <small>{item.precision === 'ano' ? `${item.on} · ${tr('fecha no precisa','date not precise')}` : formatAtlasDate(item.on, locale)}{item.event ? ` · ${DATE_EVENTS[item.event][en ? 1 : 0]}` : ''}{item.until ? ` · ${tr('hasta','until')} ${formatAtlasDate(item.until, locale)}` : ''}</small>
                <strong>{en ? (item.labelEn || term(item.label)) : item.label}</strong>
                <p>{en ? item.noteEn : item.note}</p>
                {item.reason && <p className="mapa-cell-history-reason">{UNDATED_REASONS[item.reason][en ? 1 : 0]}</p>}
                {item.sources.map(source => <a key={source.url + '|' + (source.locator || '')} href={source.url} target="_blank" rel="noreferrer">{term(source.title)}{source.locator ? ` · ${en ? (source.locatorEn || source.locator) : source.locator}` : ''}</a>)}
              </li>;
            })}</ol>
          </details>}
        </>}
      </aside>}
    </div>
  );
}
