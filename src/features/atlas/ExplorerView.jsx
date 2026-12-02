import {isNamedDynasty} from '../../data/dynastyNames.js';
// Los imports sin nombre de componentes que ahora usa ./view/ conservan aquí el orden de sus estilos en la cascada.
import {dynastyRegions} from '../../domain/filters/atlasFilters.js';
import AtlasTimeline from './AtlasTimeline.jsx';
import './europe-panorama.css';
import {AtlasLoadError} from './AtlasSkeleton.jsx';
import './AtlasGrowth.jsx';
import StoryAtlasGuide from './StoryAtlasGuide.jsx';
import StoryWorkspace from './StoryWorkspace.jsx';
import '../stories/stories.css';
import ConnectionControls from "../connections/ConnectionControls.jsx";
import "../connections/TreeExport.jsx";
import React from "react";
import {createPortal} from 'react-dom';
import {useAtlasMobile} from './useAtlasLayout.js';
import { X, Crosshair, SlidersHorizontal, List } from "lucide-react";
import "./MapaEuropa.jsx";
import { TERRITORIOS } from "../../data/territorios.js";
import { PERSONAS } from "../../data/personas.js";
import { EVENTOS_HISTORICOS, HISTORIAS } from "../../data/historias.js";
import "../../ui/FavoriteStar.jsx";
import "../../ui/HoldButton.jsx";
import useReducedMotion from "../../ui/useReducedMotion.js";
import SiteHeader from "../../components/SiteHeader.jsx";
import SiteFooter from "../../components/SiteFooter.jsx";
import { normalizaTexto } from "./atlasModel.js";
import { ModalProyecto } from "./ExplorerPrimitives.jsx";
import AtlasGuide from "./AtlasGuide.jsx";
import { atlasSearch } from "./atlasSearch.js";
import '../../components/EvidencePanel.jsx';
import CoverageDialog from '../../components/CoverageDialog.jsx';
import {readPreferences} from '../settings/preferences.js';
import "./atlas-controls.css";
import "../../ui/SegmentedControl.jsx";
import ActionDial from "../../ui/ActionDial.jsx";
import "./atlas-interactions.css";
import "./atlas-refinements.css";
import "./atlas-mobile.css";
import AtlasToolbar from './view/AtlasToolbar.jsx';
import AtlasTopbar from './view/AtlasTopbar.jsx';
import CompareBar from './view/CompareBar.jsx';
import FocusBar from './view/FocusBar.jsx';
import AtlasFiltersPanel from './view/AtlasFiltersPanel.jsx';
import AtlasTreeStage from './view/AtlasTreeStage.jsx';
import AtlasMapStage from './view/AtlasMapStage.jsx';
import AtlasBiographyPanel from './view/AtlasBiographyPanel.jsx';
import {englishLabel,englishNote} from '../english/v6/atlasPresentation.js';

const SEARCH_DYNASTIES = [...new Set(PERSONAS.map(persona => persona.dinastia).filter(isNamedDynasty))];
const SEARCH_TERRITORIES = Object.keys(TERRITORIOS);

const loadEuropeYearView = () => import('./EuropeYearView.jsx');
const EuropeYearView = React.lazy(loadEuropeYearView);

export default function ExplorerView({ vm, loading = false, loadError = false, onRetry, ready = true }) {
  const mobile = useAtlasMobile();
  const [searchOpen,setSearchOpen] = React.useState(false);
  const [mobileToolsOpen,setMobileToolsOpen] = React.useState(false);
  const [guideOpen,setGuideOpen] = React.useState(() => typeof window !== "undefined" && new URLSearchParams(window.location.search).get("tutorial") === "1");
  const [bioSection,setBioSection] = React.useState('resumen');
  const bioScrollRef = React.useRef(null);
  const [bioMobileOpen,setBioMobileOpen] = React.useState(false);
  const [treeListOpen,setTreeListOpen] = React.useState(() => {
    try { return readPreferences(window.localStorage).treeView === 'list'; } catch { return false; }
  });
  React.useEffect(() => {
    const onPreferences = (event) => setTreeListOpen(event.detail?.treeView === 'list');
    window.addEventListener('eade:preferences-changed', onPreferences);
    return () => window.removeEventListener('eade:preferences-changed', onPreferences);
  }, []);
  const guideButtonRef = React.useRef(null);
  const guideOpenerRef = React.useRef(null);
  const viewMenuRef = React.useRef(null);
  const panelsMenuRef = React.useRef(null);
  const toolsMenuRef = React.useRef(null);
  const toolbarMenus = [viewMenuRef, panelsMenuRef, toolsMenuRef];
  const closeOtherToolbarMenus = (current) => {
    toolbarMenus.forEach((ref) => { if (ref.current && ref.current !== current) ref.current.open = false; });
  };
  React.useEffect(() => {
    const onPointerDown = (event) => {
      if (toolbarMenus.some((ref) => ref.current?.contains(event.target))) return;
      toolbarMenus.forEach((ref) => { if (ref.current) ref.current.open = false; });
    };
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      const menu = toolbarMenus.find((ref) => ref.current?.open)?.current;
      if (!menu) return;
      menu.open = false;
      if (menu.contains(event.target)) { event.preventDefault(); menu.querySelector('summary')?.focus(); }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => { document.removeEventListener('pointerdown', onPointerDown); document.removeEventListener('keydown', onKeyDown); };
  }, []);
  const openGuide = () => { guideOpenerRef.current = document.activeElement; setGuideOpen(true); };
  const closeGuide = () => { setGuideOpen(false); requestAnimationFrame(() => (guideOpenerRef.current?.isConnected ? guideOpenerRef.current : guideButtonRef.current)?.focus()); };
  const {
    connectionIds, setConnectionIds, connectionCriterion, setConnectionCriterion, connectionResult, locale, territorios,
    dinastias, titulos, siglos, relaciones, seleccion, mode, compareMenuOpen, setCompareMenuOpen, anioGlobal, atlasScene,
    infoProyecto, setInfoProyecto, favoritosOpen, setFavoritosOpen, soloFavoritos, soloDocumentados, historiaPasoIndex,
    compareMenuRef, favoritosMenuRef, personHistory, modoTrabajo, setModoTrabajo, graph, historiaActiva, opciones,
    actualizarAnioDesdeRango, mostrarArbol, mostrarMapa, mostrarFiltros, mostrarBiografia, mostrarCronologia, vistaPrincipal,
    layoutLaterales, alternarPanelAuxiliar, visiblePeople, queryTrim, seleccionarPersonaPorId, centrarSeleccion,
    seleccionarEvento, aplicarPasoHistoria, iniciarHistoria, cambiarPasoHistoria, salirHistoria, filtrosActivosCompactos,
    cambiarIdioma,
  } = vm;
  const en = locale === 'en';
  const filtrosCompactosVisibles = filtrosActivosCompactos.slice(0, 6);
  const filtrosCompactosRestantes = Math.max(0, filtrosActivosCompactos.length - filtrosCompactosVisibles.length);
  const filterCount = territorios.length + dinastias.length + titulos.length + siglos.length + relaciones.length + Number(soloFavoritos) + Number(soloDocumentados);
  const personaAnteriorId = personHistory.index > 0 ? personHistory.ids[personHistory.index - 1] : null;
  const personaSiguienteId = personHistory.index >= 0 && personHistory.index < personHistory.ids.length - 1
    ? personHistory.ids[personHistory.index + 1]
    : null;
  const canAddFamily = Boolean(seleccion && !historiaActiva && vm.growth.ids !== null && vm.growth.additions.family.length);
  const prepareTutorialPerson = (id) => {
    if (historiaActiva) salirHistoria();
    vm.changeAtlasScene('atlas');
    vm.setMode('view');
    vm.setVistasActivas({arbol:true,mapa:mostrarMapa});
    if (!mostrarBiografia) alternarPanelAuxiliar('biografia');
    setBioMobileOpen(true);
    seleccionarPersonaPorId(id);
  };
  const tutorialAction = (step) => {
    if (!ready) return;
    if (step.action === 'search') {
      vm.changeAtlasScene('atlas');
      vm.setQuery(locale === 'en' ? 'Charles V' : 'Carlos V');
      setSearchOpen(true);
      document.getElementById('atlas-person-search')?.focus();
    } else if (['select','sources','relative'].includes(step.action)) {
      prepareTutorialPerson(step.person);
      if (step.action === 'sources' || step.action === 'relative') requestAnimationFrame(() => scrollToBioSection(step.action === 'sources' ? 'fuentes' : 'familia'));
    } else if (step.action === 'family') {
      vm.setVistasActivas({arbol:true,mapa:mostrarMapa});
      vm.growth.onExpand('family');
    } else if (step.action === 'year') actualizarAnioDesdeRango(step.year);
    else if (step.action === 'timeline') { if (!mostrarCronologia) alternarPanelAuxiliar('cronologia'); }
    else if (step.action === 'connection') {
      if (mode !== 'conexion') vistasAntesDeConectarRef.current = {arbol:mostrarArbol,mapa:mostrarMapa};
      prepareTutorialPerson(step.people[0]);
      vm.setVistasActivas({arbol:true,mapa:false});
      setConnectionIds(step.people);
      setConnectionCriterion(step.criterion || 'matrimonio');
      vm.setMode('conexion');
    } else if (step.action === 'connectionExit') {
      vm.setMode('view');
      if (vistasAntesDeConectarRef.current) vm.setVistasActivas(vistasAntesDeConectarRef.current);
    } else if (step.action === 'personalMap') {
      prepareTutorialPerson(step.person);
      actualizarAnioDesdeRango(step.year);
      vm.setVistasActivas({arbol:false,mapa:true});
    } else if (step.action === 'europe') {
      vm.setMode('view');
      if (historiaActiva) salirHistoria();
      actualizarAnioDesdeRango(step.year);
      vm.changeAtlasScene('europa');
    } else if (step.action === 'atlas') {
      vm.setMode('view');
      vm.changeAtlasScene('atlas');
      vm.setVistasActivas({arbol:true,mapa:true});
    } else if (['filters','filterHouse','filterGovernment'].includes(step.action)) {
      vm.changeAtlasScene('atlas');
      if (!mostrarFiltros) alternarPanelAuxiliar('filtros');
      if (step.action !== 'filters') {
        vm.limpiarSoloFiltros();
        vm.growth.onExpand('family');
        vm.setDinastias(['Habsburgo']);
        if (step.action === 'filterGovernment') {
          vm.setTerritorios(['Castilla']);
          vm.setTerritorialFilterMode('government');
          actualizarAnioDesdeRango(step.year);
        }
      }
    } else if (step.action === 'clearFilters') vm.limpiarSoloFiltros();
    else if (step.action === 'favorite') {
      prepareTutorialPerson(step.person);
      vm.setFavoritos(previous => [...new Set([...previous,step.person])]);
    } else if (step.action === 'share') vm.compartirPersona();
    else if (step.action === 'favorites') {
      vm.changeAtlasScene('atlas');
      setMobileToolsOpen(true);
      setFavoritosOpen(true);
    }
    else if (step.action === 'center') {
      vm.changeAtlasScene('atlas');
      vm.setVistasActivas({arbol:true,mapa:mostrarMapa});
      centrarSeleccion();
    }
  };
  const vistasAntesDeConectarRef = React.useRef(null);
  const regionesDinasticas = React.useMemo(() => dynastyRegions(PERSONAS, opciones.dinastias), [opciones.dinastias]);
  // Changing scene slides the whole view; the inactive pane is hidden once it settles.
  const reducedMotion = useReducedMotion();
  // Warm the Europa scene once the Atlas is idle, so the slide reveals content.
  React.useEffect(() => {
    if (!ready) return;
    const idle = window.requestIdleCallback || (callback => setTimeout(callback, 1500));
    const handle = idle(() => { loadEuropeYearView().catch(() => {}); });
    return () => (window.cancelIdleCallback || clearTimeout)(handle);
  }, [ready]);
  // The sticky Atlas toolbar sits right under the site header, whatever its height.
  React.useEffect(() => {
    const header = document.querySelector('.site-header');
    const root = document.documentElement;
    // 6.5.0: the year bar sticks right under the Atlas toolbar, so the map and the year stay on screen together.
    const toolbar = document.querySelector('.wrap .atlas-toolbar');
    const update = () => {
      const position = header && window.getComputedStyle?.(header).position;
      const sticky = position === 'sticky' || position === 'fixed';
      root.style.setProperty('--atlas-header-offset', sticky ? `${header.getBoundingClientRect().height}px` : '0px');
      root.style.setProperty('--atlas-toolbar-height', toolbar ? `${toolbar.getBoundingClientRect().height}px` : '0px');
      // When search sits above the year (narrow screens), it slides under the toolbar and only the year row stays.
      const topbar = document.querySelector('.wrap .workspace-topbar'), year = topbar?.querySelector('.workspace-toolbar-year');
      const tuck = topbar && year ? Math.max(0, year.getBoundingClientRect().top - topbar.getBoundingClientRect().top - (parseFloat(window.getComputedStyle(topbar).paddingTop) || 0)) : 0;
      root.style.setProperty('--atlas-topbar-tuck', `${tuck}px`);
    };
    update();
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(update) : null;
    if (header) observer?.observe(header);
    if (toolbar) observer?.observe(toolbar);
    const topbar = document.querySelector('.wrap .workspace-topbar');
    if (topbar) observer?.observe(topbar);
    return () => { observer?.disconnect(); for (const name of ['--atlas-header-offset','--atlas-toolbar-height','--atlas-topbar-tuck']) root.style.removeProperty(name); };
  }, [modoTrabajo]);
  const [sceneSliding, setSceneSliding] = React.useState(false);
  const previousSceneRef = React.useRef(atlasScene);
  React.useEffect(() => {
    if (previousSceneRef.current === atlasScene) return;
    previousSceneRef.current = atlasScene;
    if (reducedMotion) return;
    setSceneSliding(true);
    const timer = setTimeout(() => setSceneSliding(false), 650);
    return () => clearTimeout(timer);
  }, [atlasScene, reducedMotion]);
  const searchResults = React.useMemo(() => atlasSearch(queryTrim, {
    people: PERSONAS, dynasties: SEARCH_DYNASTIES, territories: SEARCH_TERRITORIES,
    stories: HISTORIAS, events: EVENTOS_HISTORICOS, normalize: normalizaTexto,
    localize:value=>locale==='en'?(englishLabel(value)!==value?englishLabel(value):englishNote(value)):value,
  }, 4), [queryTrim,locale]);
  React.useEffect(() => {
    setBioSection('resumen');
    setBioMobileOpen(Boolean(guideOpen) && !historiaActiva);
    if (bioScrollRef.current) bioScrollRef.current.scrollTop = 0;
  }, [seleccion?.id,historiaActiva?.id,guideOpen]);
  const scrollToBioSection = (key) => {
    const scroller = bioScrollRef.current;
    const section = scroller?.querySelector(`#bio-section-${key}`);
    if (!scroller || !section) return;
    setBioSection(key);
    const top = section.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - 8;
    scroller.scrollTo({ top, behavior: 'instant' });
    section.focus({ preventScroll: true });
  };
  const updateBioSectionOnScroll = () => {
    const scroller = bioScrollRef.current;
    if (!scroller) return;
    const top = scroller.getBoundingClientRect().top + 16;
    const sections = [...scroller.querySelectorAll('[data-bio-section]')];
    const current = sections.filter(section => section.getBoundingClientRect().top <= top).at(-1) || sections[0];
    if (current) setBioSection(current.dataset.bioSection);
  };
  const onToolbarMenuToggle = (event) => {
    if (!event.currentTarget.open) return;
    closeOtherToolbarMenus(event.currentTarget);
    setCompareMenuOpen(false);
    setFavoritosOpen(false);
  };
  const biography = mostrarBiografia && <AtlasBiographyPanel vm={vm} bioMobileOpen={bioMobileOpen} bioScrollRef={bioScrollRef} bioSection={bioSection} personaAnteriorId={personaAnteriorId} personaSiguienteId={personaSiguienteId} scrollToBioSection={scrollToBioSection} setBioMobileOpen={setBioMobileOpen} updateBioSectionOnScroll={updateBioSectionOnScroll} />;
  React.useEffect(() => {
    const onEscape = (event) => {
      if (event.key !== 'Escape') return;
      if (compareMenuOpen) { setCompareMenuOpen(false); compareMenuRef.current?.querySelector('.compare-menu-btn')?.focus(); }
      if (favoritosOpen) { setFavoritosOpen(false); favoritosMenuRef.current?.querySelector('button')?.focus(); }
    };
    document.addEventListener('keydown', onEscape);
    return () => document.removeEventListener('keydown', onEscape);
  }, [compareMenuOpen, favoritosOpen, compareMenuRef, favoritosMenuRef, setCompareMenuOpen, setFavoritosOpen]);
  return (
    <div className={`atlas-loading ${loading ? "loading" : ready ? "loaded" : ""}`} aria-busy={loading}>
      {loading && <span className="atlas-loading-status" role="status">{en ? 'Loading the Atlas…' : 'Cargando el atlas…'}</span>}
      {loadError && <AtlasLoadError onRetry={onRetry} locale={locale}/>}
      {!modoTrabajo && <SiteHeader variant="atlas" locale={locale} onLanguageChange={cambiarIdioma} />}
    <div className={`wrap atlas-scene-${atlasScene}${historiaActiva ? " story-reading-active" : ""}${modoTrabajo ? " atlas-work-mode" : ""}`} inert={!ready}>
      {/* V5.20 · Cabecera fija: vistas y paneles, escena en el centro y acciones. */}
      <AtlasToolbar vm={vm} closeOtherToolbarMenus={closeOtherToolbarMenus} guideButtonRef={guideButtonRef} mobileToolsOpen={mobileToolsOpen} onToolbarMenuToggle={onToolbarMenuToggle} panelsMenuRef={panelsMenuRef} setGuideOpen={openGuide} setMobileToolsOpen={setMobileToolsOpen} toolsMenuRef={toolsMenuRef} vistasAntesDeConectarRef={vistasAntesDeConectarRef} />
      <AtlasTopbar vm={vm} searchOpen={searchOpen} searchResults={searchResults} setSearchOpen={setSearchOpen} />
      {atlasScene === 'atlas' && <div className="atlas-mobile-shortcuts" aria-label={en ? 'Atlas shortcuts' : 'Accesos del Atlas'}>
        <button type="button" aria-pressed={mostrarArbol && !mostrarMapa} onClick={() => vm.setVistasActivas({arbol:true,mapa:false})}>{en ? 'Tree' : 'Árbol'}</button>
        <button type="button" aria-pressed={mostrarMapa && !mostrarArbol} onClick={() => vm.setVistasActivas({arbol:false,mapa:true})}>{en ? 'Map' : 'Mapa'}</button>
        {!historiaActiva && <button type="button" aria-expanded={mostrarFiltros} aria-controls="atlas-filters-panel" onClick={() => alternarPanelAuxiliar('filtros')}><SlidersHorizontal size={14} aria-hidden="true"/>{en ? 'Filters' : 'Filtros'}{filterCount > 0 && ` (${filterCount})`}</button>}
        {!modoTrabajo && <button type="button" aria-expanded={mobileToolsOpen} aria-controls="atlas-secondary-tools" onClick={() => setMobileToolsOpen(open => !open)}>{en ? 'More' : 'Más'}</button>}
      </div>}

      <p className="atlas-visually-hidden" role="status" aria-live="polite">
        {seleccion ? `${en ? 'Selected person' : 'Persona seleccionada'}: ${seleccion.nombre}.` : en ? 'No person selected.' : 'No hay persona seleccionada.'}
        {Number.isFinite(anioGlobal) ? ` ${en ? 'Year' : 'Año'} ${anioGlobal}.` : en ? ' All years.' : ' Todos los años.'}
      </p>

      {vm.growth.feedback && !historiaActiva && (
        <div className="family-expansion-feedback" role="status">
          <span>{en ? `${vm.growth.feedback.count} ${vm.growth.feedback.count === 1 ? 'person' : 'people'} from ${vm.growth.feedback.person}’s family added to the tree.` : `Se añadieron ${vm.growth.feedback.count} persona${vm.growth.feedback.count === 1 ? '' : 's'} de la familia de ${vm.growth.feedback.person} al árbol.`}</span>
          <button type="button" onClick={vm.growth.onUndo}>{en ? 'Undo' : 'Deshacer'}</button>
        </div>
      )}

      {modoTrabajo && (
        <button
          type="button"
          className="work-mode-exit"
          onClick={() => setModoTrabajo(false)}
          title={en ? 'Exit work mode (Esc)' : 'Salir del modo de trabajo (Esc)'}
          aria-label={en ? 'Exit work mode' : 'Salir del modo de trabajo'}
        >
          <X size={16} />
        </button>
      )}

      {mode === "conexion" && <ConnectionControls people={PERSONAS} graph={graph} ids={connectionIds} onChange={setConnectionIds} criterion={connectionCriterion} onCriterion={setConnectionCriterion} result={connectionResult} onSelect={seleccionarPersonaPorId} locale={locale}/>}

      {mode === "compare" && <CompareBar vm={vm} />}

      {mode === "foco" && <FocusBar vm={vm} />}



      <StoryWorkspace active={Boolean(historiaActiva)}>
      {historiaActiva && <StoryAtlasGuide story={historiaActiva} index={historiaPasoIndex} returnPath={vm.storyReturn} count={vm.growth.ids?.length || 0} onStep={cambiarPasoHistoria} onCenter={()=>aplicarPasoHistoria(historiaActiva,historiaPasoIndex,{replace:true})} onExit={salirHistoria} onPerson={()=>{if(atlasScene==='europa')vm.changeAtlasScene('atlas');if(!mostrarBiografia)alternarPanelAuxiliar('biografia');setBioMobileOpen(true);}}/>}
      {/* V5.20 · Atlas y Europa comparten URL y se deslizan como dos paneles contiguos. */}
      <div className={`atlas-scenes is-${atlasScene}${sceneSliding ? ' is-sliding' : ''}`}>
      <div className="atlas-scenes-track">
      <div className="atlas-traditional" hidden={atlasScene !== 'atlas' && !sceneSliding}>
      <div
        className={`workspace-grid ${historiaActiva ? (mostrarBiografia ? "workspace-layout-right" : "workspace-layout-center") : layoutLaterales} workspace-no-timeline`}
        style={{
          // V5.20 · Anchos fijos: sin redimensionar, sin saltos ni marcos de arrastre.
          "--workspace-left-width": "280px",
          "--workspace-right-width": "330px",
        }}
      >
        {mostrarFiltros && !historiaActiva && <AtlasFiltersPanel vm={vm} filterCount={filterCount} filtrosCompactosRestantes={filtrosCompactosRestantes} filtrosCompactosVisibles={filtrosCompactosVisibles} regionesDinasticas={regionesDinasticas} />}

        <main
          className={`workspace-main workspace-main-${vistaPrincipal}`}
          style={mostrarArbol && mostrarMapa ? {
            "--tree-pane-fr": "1fr",
            "--map-pane-fr": "1fr",
          } : undefined}
        >
          {mostrarArbol && <AtlasTreeStage vm={vm} setGuideOpen={openGuide} setTreeListOpen={setTreeListOpen} treeListOpen={treeListOpen} />}

          {mostrarMapa && atlasScene === 'atlas' && <AtlasMapStage vm={vm} />}
        </main>

        {!mobile && biography}

      </div>
      {mostrarCronologia && atlasScene === 'atlas' && <AtlasTimeline vm={vm}/>}
      </div>
      <div className="atlas-europe-pane" hidden={atlasScene !== 'europa' && !sceneSliding}>
      {(atlasScene === 'europa' || sceneSliding) && <React.Suspense fallback={<p role="status">{en ? 'Preparing Europe in this year…' : 'Preparando Europa en este año…'}</p>}><EuropeYearView viewState={vm.europeView} onViewStateChange={vm.updateEuropeView} year={anioGlobal ?? 1500} onYearChange={actualizarAnioDesdeRango} onSelect={id=>seleccionarPersonaPorId(id,{abrirAtlas:true})} onEvent={seleccionarEvento} timeline={mostrarCronologia && atlasScene === 'europa' ? <AtlasTimeline vm={vm}/> : null} locale={locale}/></React.Suspense>}
      </div>
      </div>
      </div>

      </StoryWorkspace>
      {mobile && biography && createPortal(<div className="wrap atlas-mobile-profile-root"><div className="workspace-grid">{biography}</div></div>,document.body)}

      {!modoTrabajo && (
        <SiteFooter
          compact
          onOpenStats={() => setInfoProyecto("estadisticas")}
          onReport={() => setInfoProyecto("reportar")}
          locale={locale}
        />
      )}

      {!modoTrabajo && !guideOpen && !infoProyecto && <ActionDial className="atlas-quick-actions" label={en ? 'Atlas actions' : 'Acciones del Atlas'} actions={[
        {id:'center',label:en?'Centre person':'Centrar persona',Icon:Crosshair,disabled:!seleccion,onClick:centrarSeleccion},
        {id:'filters',disabled:Boolean(historiaActiva),label:en?(mostrarFiltros?'Hide filters':'Show filters'):(mostrarFiltros?'Ocultar filtros':'Mostrar filtros'),Icon:SlidersHorizontal,onClick:()=>alternarPanelAuxiliar('filtros')},
        {id:'timeline',label:en?(mostrarCronologia?'Hide timeline':'Show timeline'):(mostrarCronologia?'Ocultar cronología':'Mostrar cronología'),Icon:List,onClick:()=>alternarPanelAuxiliar('cronologia')},
      ]}/>}
      {guideOpen && <AtlasGuide locale={locale} onClose={closeGuide} onAction={tutorialAction} selectedId={seleccion?.id} selectedInTree={Boolean(vm.positions[seleccion?.id])} canExpand={canAddFamily} exampleReady={!historiaActiva && mode === 'view' && atlasScene === 'atlas'} hasFilters={filterCount > 0} onClearFilters={vm.limpiarSoloFiltros} getExportSelection={vm.getExportSelection} favoriteSaved={vm.favoritos.includes('CARLOS5')} shareStatus={vm.shareStatus} ready={ready} />}
      {infoProyecto === 'cobertura' && <CoverageDialog onClose={() => setInfoProyecto(null)} locale={locale} />}
      {infoProyecto !== 'cobertura' && <ModalProyecto seccion={infoProyecto} onClose={() => setInfoProyecto(null)} persona={seleccion} personasVista={visiblePeople} onStartHistoria={iniciarHistoria} locale={locale} />}

    </div>
    </div>
  );
}
