import TreeExport from '../../connections/TreeExport.jsx';
import {GitCompare, CircleHelp, Ellipsis, Share2, Maximize2, ListFilter, CalendarRange, UserRound, Church} from 'lucide-react';
import {PAPAL_RANK} from '../../../domain/genealogy/papalSuccession.js';
import SegmentedControl from '../../../ui/SegmentedControl.jsx';
import SavedViewsMenu from './SavedViewsMenu.jsx';
import useReducedMotion from '../../../ui/useReducedMotion.js';
import AtlasSearch from './AtlasTopbar.jsx';

// Barra única del Atlas: buscar, elegir vista y filtrar. Lo que se usa menos va en «Más opciones».
export default function AtlasToolbar({vm, mobile, showTree, showMap, closeOtherToolbarMenus, onToolbarMenuToggle, openGuide, toolsMenuRef, vistasAntesDeConectarRef, filterCount = 0, searchOpen, searchResults, setSearchOpen}) {
  const {alternarPanelAuxiliar, atlasScene, changeAtlasScene, compartirPersona, connectionIds, getExportSelection, historiaActiva, locale, mode, modoTrabajo, mostrarArbol, mostrarBiografia, mostrarCronologia, mostrarFiltros, mostrarMapa, papalCompact, seleccion, setConnectionIds, setFocoMenuOpen, setMode, setModoTrabajo, setPapalCompact, setVistasActivas, shareStatus, visiblePeople} = vm;
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  const europe = atlasScene === 'europa';
  const reducedMotion = useReducedMotion();
  const views = [
    {value: 'arbol', label: tr('Árbol', 'Tree')},
    {value: 'mapa', label: tr('Mapa', 'Map')},
    // A phone shows one canvas at a time.
    ...(mobile ? [] : [{value: 'ambos', label: tr('Los dos', 'Both')}]),
    {value: 'europa', label: tr('Europa', 'Europe')},
  ];
  const changeView = value => {
    if (value === 'europa') { changeAtlasScene('europa'); return; }
    if (europe) changeAtlasScene('atlas');
    setVistasActivas({arbol: value !== 'mapa', mapa: value !== 'arbol'});
  };
  const closeMenu = () => {
    const menu = toolsMenuRef.current;
    if (!menu) return;
    menu.open = false;
    menu.querySelector('summary')?.focus();
  };
  // V5.21 · Comparar y Conectar son una sola herramienta: de dos a cinco personas.
  const toggleConnection = () => {
    const entrar = mode !== 'conexion';
    setMode(entrar ? 'conexion' : 'view');
    if (entrar) {
      vistasAntesDeConectarRef.current = {arbol: mostrarArbol, mapa: mostrarMapa};
      setVistasActivas({arbol: true, mapa: false});
      if (!connectionIds.length && seleccion?.id) setConnectionIds([seleccion.id]);
    } else if (vistasAntesDeConectarRef.current) setVistasActivas(vistasAntesDeConectarRef.current);
    setFocoMenuOpen(false);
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
    <button type="button" aria-pressed={pressed} onClick={onClick}><Icon size={15} aria-hidden="true"/>{label}</button>
  );
  return (
    <div className={`atlas-toolbar${europe ? ' is-europa' : ''}`}>
      <AtlasSearch vm={vm} searchOpen={searchOpen} searchResults={searchResults} setSearchOpen={setSearchOpen}/>
      <SegmentedControl className="atlas-view-pills" label={tr('Vista principal', 'Main view')} options={views} value={europe ? 'europa' : showTree && showMap ? 'ambos' : showMap ? 'mapa' : 'arbol'} onChange={changeView}/>
      <div className="atlas-toolbar-actions">
        {!europe && <button type="button" className="atlas-filters-toggle" aria-pressed={mostrarFiltros && !historiaActiva} aria-controls="atlas-filters-panel" disabled={Boolean(historiaActiva)} title={historiaActiva ? tr('Cierra la historia para abrir los filtros', 'Close the story to open filters') : undefined} onClick={() => alternarPanelAuxiliar('filtros')}>
          <ListFilter size={16} aria-hidden="true"/><span>{tr('Filtros', 'Filters')}</span>{filterCount > 0 && <b className="atlas-panel-count">{filterCount}</b>}
        </button>}
        {!modoTrabajo && <SavedViewsMenu vm={vm} onOpen={() => closeOtherToolbarMenus()}/>}
        {!modoTrabajo && <details ref={toolsMenuRef} className="atlas-toolbar-menu atlas-tools-menu" onToggle={onToolbarMenuToggle}>
          <summary className="ui-tip" data-tip={tr('Más opciones', 'More options')}><Ellipsis size={18} aria-hidden="true"/><span className="ui-sr-only">{tr('Más opciones', 'More options')}</span></summary>
          <div className="atlas-toolbar-menu-panel" role="group" aria-label={tr('Herramientas del Atlas', 'Atlas tools')}>
            {!europe && <>
              <button type="button" className="compare-main-btn" aria-pressed={mode === 'conexion'} onClick={toggleConnection}><GitCompare size={15} aria-hidden="true"/>{tr('Conectar personas', 'Connect people')}</button>
              <button type="button" className="atlas-share-btn" onClick={compartirPersona} title={seleccion ? tr(`Compartir ${seleccion.nombre} con esta vista`, `Share ${seleccion.nombre} with this view`) : undefined}><Share2 size={15} aria-hidden="true"/>{tr('Compartir esta vista', 'Share this view')}</button>
              <TreeExport getSelection={getExportSelection} label={tr('Exportar árbol', 'Export tree')} locale={locale}/>
              <hr/>
              {!mobile && panelOption('biografia', mostrarBiografia, tr('Biografía', 'Biography'), UserRound)}
            </>}
            {panelOption('cronologia', mostrarCronologia, tr('Cronología', 'Timeline'), CalendarRange, showTimeline)}
            {!europe && visiblePeople.some(person => PAPAL_RANK.has(person.id)) && <button type="button" aria-pressed={papalCompact} onClick={() => setPapalCompact(value => !value)}><Church size={15} aria-hidden="true"/>{tr('Pontificados compactos', 'Compact pontificates')}</button>}
            <hr/>
            {!mobile && !europe && <button type="button" onClick={() => setModoTrabajo(true)}><Maximize2 size={15} aria-hidden="true"/>{tr('Pantalla de trabajo', 'Work screen')}</button>}
            <button type="button" onClick={() => { closeMenu(); openGuide(); }}><CircleHelp size={15} aria-hidden="true"/>{tr('Ayuda', 'Help')}</button>
          </div>
        </details>}
        <span className="atlas-share-status" role="status">{shareStatus}</span>
      </div>
    </div>
  );
}
