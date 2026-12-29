import TreeExport from '../../connections/TreeExport.jsx';
import {GitCompare, CircleHelp, Ellipsis, Share2, Maximize2, ListFilter, CalendarRange, UserRound, Church} from 'lucide-react';
import {PAPAL_RANK} from '../../../domain/genealogy/papalSuccession.js';
import SegmentedControl from '../../../ui/SegmentedControl.jsx';
import SavedViewsMenu from './SavedViewsMenu.jsx';
import {SiteMark} from '../../../components/SiteLogo.jsx';
import {viewTransition} from '../../../ui/motion.js';
import useReducedMotion from '../../../ui/useReducedMotion.js';
import {prepareEurope} from '../loadEuropeYearView.js';
import AtlasSearch from './AtlasTopbar.jsx';

// Tree, map, both or Europe. At the top on a computer; within reach of the thumb on a phone.
export function AtlasViews({vm, mobile, showTree, showMap}) {
  const {atlasScene, changeAtlasScene, setVistasActivas} = vm.surface;
  const {locale} = vm;
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  const europe = atlasScene === 'europa';
  const views = [
    {value: 'arbol', label: tr('Árbol', 'Tree')},
    {value: 'mapa', label: tr('Mapa', 'Map')},
    // A phone shows one canvas at a time.
    ...(mobile ? [] : [{value: 'ambos', label: tr('Los dos', 'Both')}]),
    {value: 'europa', label: tr('Europa', 'Europe'), onIntent: prepareEurope},
  ];
  const changeView = value => {
    if (value === 'europa') { changeAtlasScene('europa'); return; }
    const show = () => setVistasActivas({arbol: value !== 'mapa', mapa: value !== 'arbol'});
    // Coming from Europe the two scenes already slide; between tree and map, the map grows or shrinks.
    if (europe) { changeAtlasScene('atlas'); show(); }
    else viewTransition('atlas', show);
  };
  return <SegmentedControl className="atlas-view-pills" label={tr('Vista principal', 'Main view')} options={views} value={europe ? 'europa' : showTree && showMap ? 'ambos' : showMap ? 'mapa' : 'arbol'} onChange={changeView}/>;
}

export function AtlasFiltersToggle({vm, filterCount = 0}) {
  const {alternarPanelAuxiliar, atlasScene, mostrarFiltros} = vm.surface;
  const {historiaActiva} = vm.story;
  const {mode} = vm.tree;
  const {locale} = vm;
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  const connecting = mode === 'conexion';
  if (atlasScene === 'europa') return null;
  return <button type="button" className="atlas-filters-toggle" aria-pressed={mostrarFiltros && !historiaActiva && !connecting} aria-controls="atlas-filters-panel" disabled={Boolean(historiaActiva) || connecting} title={connecting ? tr('Termina de conectar personas para abrir los filtros', 'Finish connecting people to open filters') : historiaActiva ? tr('Cierra la historia para abrir los filtros', 'Close the story to open filters') : undefined} onClick={() => alternarPanelAuxiliar('filtros')}>
    <ListFilter size={16} aria-hidden="true"/><span>{tr('Filtros', 'Filters')}</span>{filterCount > 0 && <b className="atlas-panel-count">{filterCount}</b>}
  </button>;
}

// Barra única del Atlas: buscar, elegir vista y filtrar. Lo que se usa menos va en «Más opciones».
export default function AtlasToolbar({vm, mobile, showTree, showMap, closeOtherToolbarMenus, onToolbarMenuToggle, openGuide, toolsMenuRef, filterCount = 0, searchOpen, searchResults, setSearchOpen, siteMenuOpen = false, onSiteMenu}) {
  const {alternarPanelAuxiliar, atlasScene, modoTrabajo, mostrarBiografia, mostrarCronologia, setModoTrabajo} = vm.surface;
  const {seleccion} = vm.selection;
  const {endConnection, startConnection} = vm.connection;
  const {compartirPersona, getExportSelection, shareStatus} = vm.sharing;
  const {mode, papalCompact, setPapalCompact, visiblePeople} = vm.tree;
  const {locale} = vm;
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  const europe = atlasScene === 'europa';
  const reducedMotion = useReducedMotion();
  const closeMenu = () => {
    const menu = toolsMenuRef.current;
    if (!menu) return;
    menu.open = false;
    menu.querySelector('summary')?.focus();
  };
  // V5.21 · Comparar y Conectar son una sola herramienta: de dos a cinco personas.
  const connecting = mode === 'conexion';
  const toggleConnection = () => {
    if (connecting) endConnection(); else startConnection();
    closeMenu();
  };
  // The timeline opens under the canvas, out of view: go to it.
  const showTimeline = () => {
    alternarPanelAuxiliar('cronologia');
    if (mostrarCronologia) return;
    closeMenu();
    setTimeout(() => document.querySelector('.atlas-timeline')?.scrollIntoView?.({block: 'start', behavior: reducedMotion ? 'instant' : 'smooth'}), 60);
  };
  const panelOption = (key, pressed, label, Icon, onClick = () => alternarPanelAuxiliar(key)) => (
    <button type="button" aria-pressed={pressed} onClick={onClick}><Icon size={16} aria-hidden="true"/>{label}</button>
  );
  return (
    <div className={`atlas-toolbar${europe ? ' is-europa' : ''}`}>
      {mobile && !modoTrabajo && <button type="button" className="atlas-site-menu" aria-expanded={siteMenuOpen} aria-label={tr('Menú de El Árbol de Europa', 'The Tree of Europe menu')} onClick={onSiteMenu}><SiteMark/></button>}
      <AtlasSearch vm={vm} searchOpen={searchOpen} searchResults={searchResults} setSearchOpen={setSearchOpen}/>
      {!mobile && <AtlasViews vm={vm} showTree={showTree} showMap={showMap}/>}
      <div className="atlas-toolbar-actions">
        {!mobile && <AtlasFiltersToggle vm={vm} filterCount={filterCount}/>}
        {!modoTrabajo && <SavedViewsMenu vm={vm} onOpen={() => closeOtherToolbarMenus()}/>}
        {!modoTrabajo && <details ref={toolsMenuRef} className="atlas-toolbar-menu atlas-tools-menu" onToggle={onToolbarMenuToggle}>
          <summary className="ui-tip" data-tip={tr('Más opciones', 'More options')}><Ellipsis size={16} aria-hidden="true"/><span className="ui-sr-only">{tr('Más opciones', 'More options')}</span></summary>
          <div className="atlas-toolbar-menu-panel" role="group" aria-label={tr('Herramientas del Atlas', 'Atlas tools')}>
            {!europe && <>
              <button type="button" className="compare-main-btn" aria-pressed={connecting} onClick={toggleConnection}><GitCompare size={16} aria-hidden="true"/>{tr('Conectar personas', 'Connect people')}</button>
              <button type="button" className="atlas-share-btn" onClick={compartirPersona} title={seleccion ? tr(`Compartir ${seleccion.nombre} con esta vista`, `Share ${seleccion.nombre} with this view`) : undefined}><Share2 size={16} aria-hidden="true"/>{tr('Compartir esta vista', 'Share this view')}</button>
              <TreeExport getSelection={getExportSelection} label={tr('Exportar árbol', 'Export tree')} locale={locale}/>
              <hr/>
              {!mobile && panelOption('biografia', mostrarBiografia, tr('Biografía', 'Biography'), UserRound)}
            </>}
            {panelOption('cronologia', mostrarCronologia, tr('Cronología', 'Timeline'), CalendarRange, showTimeline)}
            {!europe && visiblePeople.some(person => PAPAL_RANK.has(person.id)) && <button type="button" aria-pressed={papalCompact} onClick={() => setPapalCompact(value => !value)}><Church size={16} aria-hidden="true"/>{tr('Pontificados compactos', 'Compact pontificates')}</button>}
            <hr/>
            {!europe && <button type="button" onClick={() => { closeMenu(); setModoTrabajo(true); }}><Maximize2 size={16} aria-hidden="true"/>{tr('Pantalla completa', 'Full screen')}</button>}
            <button type="button" onClick={() => { closeMenu(); openGuide(); }}><CircleHelp size={16} aria-hidden="true"/>{tr('Ayuda', 'Help')}</button>
          </div>
        </details>}
        <span className="atlas-share-status" role="status">{shareStatus}</span>
      </div>
    </div>
  );
}
