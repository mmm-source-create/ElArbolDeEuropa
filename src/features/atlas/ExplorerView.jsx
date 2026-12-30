import {settle} from '../../ui/motion.js';
import {isNamedDynasty} from '../../data/dynastyNames.js';
// Los imports sin nombre de componentes que ahora usa ./view/ conservan aquí el orden de sus estilos en la cascada.
import {dynastyRegions} from '../../domain/filters/atlasFilters.js';
import AtlasTimeline from './AtlasTimeline.jsx';
import './europe-panorama.css';
import {AtlasLoadError,AtlasSkeletonSurface} from './AtlasSkeleton.jsx';
import './AtlasGrowth.jsx';
import StoryAtlasGuide from './StoryAtlasGuide.jsx';
import StoryWorkspace from './StoryWorkspace.jsx';
import '../stories/stories.css';
import ConnectionControls from "../connections/ConnectionControls.jsx";
import "../connections/TreeExport.jsx";
import React from "react";
import {createPortal} from 'react-dom';
import {useAtlasMobile, useAtlasSheet} from './useAtlasLayout.js';
import { X } from "lucide-react";
import { TERRITORIOS } from "../../data/territorios.js";
import { PERSONAS } from "../../data/personas.js";
import { EVENTOS_HISTORICOS, HISTORIAS } from "../../data/historias.js";
import "../../ui/FavoriteStar.jsx";
import "../../ui/HoldButton.jsx";
import useReducedMotion from "../../ui/useReducedMotion.js";
import SiteHeader from "../../components/SiteHeader.jsx";
import SiteSearch from "../search/SiteSearch.jsx";
import SiteFooter from "../../components/SiteFooter.jsx";
import { normalizaTexto } from "./atlasModel.js";
import { ModalProyecto } from "./ExplorerPrimitives.jsx";
import AtlasGuide from "./AtlasGuide.jsx";
import { atlasSearch } from "./atlasSearch.js";
import '../../components/evidence.css';
// 9.3: the coverage report reads all the evidence; it is downloaded when opened.
import {readPreferences} from '../settings/preferences.js';
import "./atlas-controls.css";
import "../../ui/SegmentedControl.jsx";
import "./atlas-interactions.css";
import "./atlas-refinements.css";
import "./atlas-mobile.css";
import "./view/atlas-workspace.css";
import "./view/atlas-canvas.css";
import "./view/atlas-profile.css";
import "./view/atlas-phone.css";
import './view/atlas-map.css';
import {loadEuropeYearView} from './loadEuropeYearView.js';
import AtlasToolbar, {AtlasFiltersToggle, AtlasViews} from './view/AtlasToolbar.jsx';
import {AtlasYearBar} from './view/AtlasTopbar.jsx';
import FocusBar from './view/FocusBar.jsx';
import AtlasFiltersPanel from './view/AtlasFiltersPanel.jsx';
import AtlasTreeStage from './view/AtlasTreeStage.jsx';
import AtlasBiographyPanel from './view/AtlasBiographyPanel.jsx';
import {useEnglishNotes} from '../english/v6/useEnglishNotes.js';
import {englishLabel,englishNote} from '../english/v6/englishRuntime.js';

let dynasties = null;
const searchDynasties = () => dynasties ||= [...new Set(PERSONAS.map(persona => persona.dinastia).filter(isNamedDynasty))];
const SEARCH_TERRITORIES = Object.keys(TERRITORIOS);

// The map brings its own borders and rules: the tree does not wait for them.
const AtlasMapStage = React.lazy(() => import('./view/AtlasMapStage.jsx'));
const EuropeYearView = React.lazy(loadEuropeYearView);

export default function ExplorerView({ vm, loading = false, loadError = false, onRetry, ready = true }) {
  const mobile = useAtlasMobile(), sheetProfile = useAtlasSheet();
  const [searchOpen,setSearchOpen] = React.useState(false);
  const [guideOpen,setGuideOpen] = React.useState(() => typeof window !== "undefined" && new URLSearchParams(window.location.search).get("tutorial") === "1");
  const [bioSection,setBioSection] = React.useState('resumen');
  const bioScrollRef = React.useRef(null);
  // The profile on a phone: a line with the name (peek), half the screen or all of it.
  const [sheet,setSheet] = React.useState('peek');
  const setBioMobileOpen = open => setSheet(open ? 'half' : 'peek');
  const [siteMenuOpen,setSiteMenuOpen] = React.useState(false);
  const [treeListOpen,setTreeListOpen] = React.useState(() => {
    try { return readPreferences(window.localStorage).treeView === 'list'; } catch { return false; }
  });
  React.useEffect(() => {
    const onPreferences = (event) => setTreeListOpen(event.detail?.treeView === 'list');
    window.addEventListener('eade:preferences-changed', onPreferences);
    return () => window.removeEventListener('eade:preferences-changed', onPreferences);
  }, []);
  const guideOpenerRef = React.useRef(null);
  const toolsMenuRef = React.useRef(null);
  const toolbarMenus = [toolsMenuRef];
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
  React.useEffect(() => {
    if (!siteMenuOpen) return undefined;
    const onKeyDown = event => { if (event.key === 'Escape') { setSiteMenuOpen(false); document.querySelector('.atlas-site-menu')?.focus(); } };
    document.querySelector('.site-header .site-brand')?.focus({preventScroll: true});
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [siteMenuOpen]);
  // With the profile over half the screen, the person moves to the part of the tree that is left.
  React.useEffect(() => {
    if (!sheetProfile || sheet !== 'half' || !showTree) return undefined;
    const timer = setTimeout(centrarSeleccion, 340);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sheetProfile, sheet]);
  const openGuide = () => { guideOpenerRef.current = document.activeElement; setGuideOpen(true); };
  const closeGuide = () => { setGuideOpen(false); requestAnimationFrame(() => (guideOpenerRef.current?.isConnected ? guideOpenerRef.current : toolsMenuRef.current?.querySelector('summary'))?.focus()); };
  const {anioGlobal, actualizarAnioDesdeRango} = vm.date;
  const {atlasScene, infoProyecto, setInfoProyecto, modoTrabajo, setModoTrabajo, mostrarArbol, mostrarMapa, mostrarFiltros, mostrarBiografia, mostrarCronologia, vistaPrincipal, alternarPanelAuxiliar} = vm.surface;
  const {territorios, dinastias, titulos, siglos, relaciones, soloFavoritos, soloDocumentados, opciones, queryTrim, filtrosActivosCompactos} = vm.filters;
  const {setFavoritosOpen} = vm.favorites;
  const {seleccion, personHistory, seleccionarPersonaPorId, centrarSeleccion} = vm.selection;
  const {historiaPasoIndex, historiaActiva, seleccionarEvento, aplicarPasoHistoria, iniciarHistoria, cambiarPasoHistoria, salirHistoria} = vm.story;
  const {mode} = vm.tree;
  const {locale, cambiarIdioma} = vm;
  const en = locale === 'en';
  // A phone shows one canvas at a time: with both views active, the tree.
  const showTree = mostrarArbol, showMap = mostrarMapa && !(mobile && mostrarArbol);
  const canvasView = showTree && showMap ? 'ambos' : vistaPrincipal === 'ambos' ? 'arbol' : vistaPrincipal;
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
    vm.surface.changeAtlasScene('atlas');
    vm.tree.setMode('view');
    vm.surface.setVistasActivas({arbol:true,mapa:mostrarMapa});
    if (!mostrarBiografia) alternarPanelAuxiliar('biografia');
    setBioMobileOpen(true);
    seleccionarPersonaPorId(id);
  };
  const tutorialAction = (step) => {
    if (!ready) return;
    if (step.action === 'search') {
      vm.surface.changeAtlasScene('atlas');
      vm.filters.setQuery(locale === 'en' ? 'Charles V' : 'Carlos V');
      setSearchOpen(true);
      document.getElementById('atlas-person-search')?.focus();
    } else if (['select','sources','relative'].includes(step.action)) {
      prepareTutorialPerson(step.person);
      if (step.action === 'sources' || step.action === 'relative') requestAnimationFrame(() => scrollToBioSection(step.action === 'sources' ? 'fuentes' : 'familia'));
    } else if (step.action === 'family') {
      vm.surface.setVistasActivas({arbol:true,mapa:mostrarMapa});
      vm.growth.onExpand('family');
    } else if (step.action === 'year') actualizarAnioDesdeRango(step.year);
    else if (step.action === 'timeline') { if (!mostrarCronologia) alternarPanelAuxiliar('cronologia'); }
    else if (step.action === 'connection') {
      prepareTutorialPerson(step.people[0]);
      vm.connection.startConnection(step.people, step.criterion || 'matrimonio');
    } else if (step.action === 'connectionExit') {
      if (mode === 'conexion') vm.connection.endConnection();
    } else if (step.action === 'personalMap') {
      prepareTutorialPerson(step.person);
      actualizarAnioDesdeRango(step.year);
      vm.surface.setVistasActivas({arbol:false,mapa:true});
    } else if (step.action === 'europe') {
      vm.tree.setMode('view');
      if (historiaActiva) salirHistoria();
      actualizarAnioDesdeRango(step.year);
      vm.surface.changeAtlasScene('europa');
    } else if (step.action === 'atlas') {
      vm.tree.setMode('view');
      vm.surface.changeAtlasScene('atlas');
      vm.surface.setVistasActivas({arbol:true,mapa:true});
    } else if (['filters','filterHouse','filterGovernment'].includes(step.action)) {
      vm.surface.changeAtlasScene('atlas');
      if (!mostrarFiltros) alternarPanelAuxiliar('filtros');
      if (step.action !== 'filters') {
        vm.filters.limpiarSoloFiltros();
        vm.growth.onExpand('family');
        vm.filters.setDinastias(['Habsburgo']);
        if (step.action === 'filterGovernment') {
          vm.filters.setTerritorios(['Castilla']);
          vm.filters.setTerritorialFilterMode('government');
          actualizarAnioDesdeRango(step.year);
        }
      }
    } else if (step.action === 'clearFilters') vm.filters.limpiarSoloFiltros();
    else if (step.action === 'favorite') {
      prepareTutorialPerson(step.person);
      vm.favorites.setFavoritos(previous => [...new Set([...previous,step.person])]);
    } else if (step.action === 'share') vm.sharing.compartirPersona();
    else if (step.action === 'favorites') {
      vm.surface.changeAtlasScene('atlas');
      setFavoritosOpen(true);
    }
    else if (step.action === 'center') {
      vm.surface.changeAtlasScene('atlas');
      vm.surface.setVistasActivas({arbol:true,mapa:mostrarMapa});
      centrarSeleccion();
    }
  };
  const regionesDinasticas = React.useMemo(() => dynastyRegions(PERSONAS, opciones.dinastias), [opciones.dinastias]);
  // Changing scene slides the whole view; the inactive pane is hidden once it settles.
  const reducedMotion = useReducedMotion();
  // The sticky Atlas toolbar sits right under the site header, whatever its height.
  React.useEffect(() => {
    const header = document.querySelector('.site-header');
    const root = document.documentElement;
    const toolbar = document.querySelector('.wrap .atlas-toolbar'), dock = document.querySelector('.wrap .atlas-year-dock');
    const update = () => {
      const position = header && window.getComputedStyle?.(header).position;
      // On a phone the site header opens from the crown, above the Atlas, and takes no room.
      const sticky = !mobile && (position === 'sticky' || position === 'fixed');
      // Measure everything first and write only what changes: each write makes the whole page be laid out again.
      // The months of 1789–1815 add a row to the year bar.
      const sizes = {'--atlas-header-offset': sticky ? `${header.getBoundingClientRect().height}px` : '0px',
        '--atlas-toolbar-height': toolbar ? `${toolbar.getBoundingClientRect().height}px` : '0px',
        ...(dock ? {'--atlas-dock-height': `${dock.getBoundingClientRect().height}px`} : {})};
      for (const [name, size] of Object.entries(sizes)) if (root.style.getPropertyValue(name) !== size) root.style.setProperty(name, size);
    };
    update();
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(update) : null;
    if (header) observer?.observe(header);
    if (toolbar) observer?.observe(toolbar);
    if (dock) observer?.observe(dock);
    return () => { observer?.disconnect(); for (const name of ['--atlas-header-offset','--atlas-toolbar-height','--atlas-dock-height']) root.style.removeProperty(name); };
  }, [modoTrabajo, mobile]);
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
  const notesReady = useEnglishNotes(en && Boolean(queryTrim));
  const searchResults = React.useMemo(() => atlasSearch(queryTrim, {
    people: PERSONAS, dynasties: searchDynasties(), territories: SEARCH_TERRITORIES,
    stories: HISTORIAS, events: EVENTOS_HISTORICOS, normalize: normalizaTexto,
    localize:value=>locale==='en'?(englishLabel(value)!==value?englishLabel(value):englishNote(value)||value):value,
  }, 4), [queryTrim,locale,notesReady]);
  React.useEffect(() => {
    setBioSection('resumen');
    setBioMobileOpen(Boolean(guideOpen) && !historiaActiva);
    if (bioScrollRef.current) bioScrollRef.current.scrollTop = 0;
    if (seleccion?.id) settle(bioScrollRef.current);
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
    // A short last section never reaches the top: at the end of the profile, it is the current one.
    const atEnd = scroller.scrollTop > 0 && scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
    const current = atEnd ? sections.at(-1) : sections.filter(section => section.getBoundingClientRect().top <= top).at(-1) || sections[0];
    if (current) setBioSection(current.dataset.bioSection);
  };
  const onToolbarMenuToggle = (event) => {
    if (!event.currentTarget.open) return;
    closeOtherToolbarMenus(event.currentTarget);
    setFavoritosOpen(false);
  };
  const biography = mostrarBiografia && <AtlasBiographyPanel vm={vm} sheet={sheet} setSheet={setSheet} mobile={sheetProfile} bioScrollRef={bioScrollRef} bioSection={bioSection} personaAnteriorId={personaAnteriorId} personaSiguienteId={personaSiguienteId} scrollToBioSection={scrollToBioSection} updateBioSectionOnScroll={updateBioSectionOnScroll} />;
  return (
    <div className={`atlas-loading${siteMenuOpen && mobile ? ' is-site-menu-open' : ''} ${loading ? "loading" : ready ? "loaded" : ""}`} aria-busy={loading}>
      {loading && <span className="atlas-loading-status" role="status">{en ? 'Loading the Atlas…' : 'Cargando el atlas…'}</span>}
      {loadError && <AtlasLoadError onRetry={onRetry} locale={locale}/>}
      {siteMenuOpen && mobile && <div className="atlas-site-menu-backdrop" onClick={() => setSiteMenuOpen(false)}/>}
      {!modoTrabajo ? <SiteHeader variant="atlas" locale={locale} onLanguageChange={cambiarIdioma} /> : <SiteSearch locale={locale} button={false}/>}
      {loading && <AtlasSkeletonSurface locale={locale} person={Boolean(seleccion) && showTree && showMap}/>}
    <div className={`wrap atlas-scene-${atlasScene}${historiaActiva ? " story-reading-active" : ""}${modoTrabajo ? " atlas-work-mode" : ""}`} inert={!ready}>
      {/* Una sola barra fija: buscar, elegir vista, filtrar y «Más opciones». */}
      <AtlasToolbar vm={vm} mobile={mobile} showTree={showTree} showMap={showMap} closeOtherToolbarMenus={closeOtherToolbarMenus} onToolbarMenuToggle={onToolbarMenuToggle} openGuide={openGuide} toolsMenuRef={toolsMenuRef} filterCount={filterCount} searchOpen={searchOpen} searchResults={searchResults} setSearchOpen={setSearchOpen} siteMenuOpen={siteMenuOpen} onSiteMenu={() => setSiteMenuOpen(open => !open)} />

      {atlasScene !== 'europa' && <h1 className="atlas-visually-hidden">{en ? 'Family tree and map of Europe' : 'Árbol genealógico y mapa de Europa'}</h1>}
      <p className="atlas-visually-hidden" role="status" aria-live="polite">
        {seleccion ? `${en ? 'Selected person' : 'Persona seleccionada'}: ${seleccion.nombre}.` : en ? 'No person selected.' : 'No hay persona seleccionada.'}
        {Number.isFinite(anioGlobal) ? ` ${en ? 'Year' : 'Año'} ${anioGlobal}.` : en ? ' All years.' : ' Todos los años.'}
      </p>

      {modoTrabajo && (
        <button
          type="button"
          className="work-mode-exit"
          onClick={() => setModoTrabajo(false)}
          title={en ? 'Exit full screen (Esc)' : 'Salir de la pantalla completa (Esc)'}
          aria-label={en ? 'Exit full screen' : 'Salir de la pantalla completa'}
        >
          <X size={16} />
        </button>
      )}

      {mode === "foco" && <FocusBar vm={vm} />}



      <StoryWorkspace active={Boolean(historiaActiva)} over={atlasScene==='atlas'}>
      {historiaActiva && <StoryAtlasGuide locale={locale} story={historiaActiva} index={historiaPasoIndex} returnPath={vm.story.storyReturn} count={vm.growth.ids?.length || 0} onStep={cambiarPasoHistoria} onCenter={()=>aplicarPasoHistoria(historiaActiva,historiaPasoIndex,{replace:true})} onExit={salirHistoria} onPerson={()=>{if(atlasScene==='europa')vm.surface.changeAtlasScene('atlas');if(!mostrarBiografia)alternarPanelAuxiliar('biografia');setBioMobileOpen(true);}}/>}
      {/* V5.20 · Atlas y Europa comparten URL y se deslizan como dos paneles contiguos. */}
      <div className={`atlas-scenes is-${atlasScene}${sceneSliding ? ' is-sliding' : ''}`}>
      <div className="atlas-scenes-track">
      <div className="atlas-traditional" hidden={atlasScene !== 'atlas' && !sceneSliding}>
      <div
        className={`workspace-grid ${mostrarBiografia && !sheetProfile ? "workspace-layout-right" : "workspace-layout-center"} workspace-no-timeline`}
        style={{
          // V5.20 · Anchos fijos: sin redimensionar, sin saltos ni marcos de arrastre.
          "--workspace-right-width": "330px",
        }}
      >
        {mode === 'conexion' && showTree && <ConnectionControls vm={vm} mobile={mobile}/>}
        {mostrarFiltros && !historiaActiva && mode !== 'conexion' && <AtlasFiltersPanel vm={vm} filterCount={filterCount} filtrosCompactosRestantes={filtrosCompactosRestantes} filtrosCompactosVisibles={filtrosCompactosVisibles} regionesDinasticas={regionesDinasticas} />}

        <main
          className={`workspace-main workspace-main-${canvasView}`}
        >
          {showTree && <AtlasTreeStage vm={vm} setGuideOpen={openGuide} treeListOpen={treeListOpen} showMap={showMap} />}

          {/* With both views, the map sits in the corner of the tree, once there is a person to show. */}
          {showMap && atlasScene === 'atlas' && (!showTree || (seleccion && vm.tree.visiblePeople.length > 0)) && <React.Suspense fallback={<section className="workspace-stage workspace-map-stage" aria-busy="true"/>}><AtlasMapStage vm={vm} inset={showTree} /></React.Suspense>}
        </main>

        {!sheetProfile && biography}

      </div>
      {mostrarCronologia && atlasScene === 'atlas' && <AtlasTimeline vm={vm}/>}
      </div>
      <div className="atlas-europe-pane" hidden={atlasScene !== 'europa' && !sceneSliding}>
      {(atlasScene === 'europa' || sceneSliding) && <React.Suspense fallback={<p role="status">{en ? 'Preparing Europe in this year…' : 'Preparando Europa en este año…'}</p>}><EuropeYearView viewState={vm.surface.europeView} onViewStateChange={vm.surface.updateEuropeView} year={anioGlobal ?? 1500} month={vm.date.fechaMes} onDateChange={vm.date.cambiarFechaAtlas} onYearChange={actualizarAnioDesdeRango} onSelect={id=>seleccionarPersonaPorId(id,{abrirAtlas:true})} onEvent={seleccionarEvento} timeline={mostrarCronologia && atlasScene === 'europa' ? <AtlasTimeline vm={vm}/> : null} locale={locale}/></React.Suspense>}
      </div>
      </div>
      </div>

      </StoryWorkspace>
      <AtlasYearBar vm={vm} mobile={mobile}>{mobile && <><AtlasViews vm={vm} mobile showTree={showTree} showMap={showMap}/><AtlasFiltersToggle vm={vm} filterCount={filterCount}/></>}</AtlasYearBar>
      {sheetProfile && biography && createPortal(<div className="wrap atlas-mobile-profile-root"><div className="workspace-grid">{biography}</div></div>,document.body)}

      {guideOpen && <AtlasGuide locale={locale} onClose={closeGuide} onAction={tutorialAction} selectedId={seleccion?.id} selectedInTree={Boolean(vm.tree.positions[seleccion?.id])} canExpand={canAddFamily} exampleReady={!historiaActiva && mode === 'view' && atlasScene === 'atlas'} hasFilters={filterCount > 0} onClearFilters={vm.filters.limpiarSoloFiltros} getExportSelection={vm.sharing.getExportSelection} favoriteSaved={vm.favorites.favoritos.includes('CARLOS5')} shareStatus={vm.sharing.shareStatus} ready={ready} />}
      {infoProyecto && createPortal(<ModalProyecto seccion={infoProyecto} onClose={() => setInfoProyecto(null)} persona={seleccion} onStartHistoria={iniciarHistoria} locale={locale} />,
      document.body)}

    </div>
      {/* Outside `.wrap`, whose smaller type scale is only for the workspace. */}
      {!modoTrabajo && <SiteFooter onReport={() => setInfoProyecto("reportar")} locale={locale}/>}
    </div>
  );
}
