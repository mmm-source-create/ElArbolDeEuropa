import TreeExport from '../../connections/TreeExport.jsx';
import {ChevronDown, GitCompare, CircleHelp, SlidersHorizontal, Share2, Maximize2, ListFilter, CalendarRange, UserRound} from 'lucide-react';
import SegmentedControl from '../../../ui/SegmentedControl.jsx';
import SavedViewsMenu from './SavedViewsMenu.jsx';

// Cabecera fija del Atlas. 6.5.1: un solo sitio para cada cosa. Vistas y paneles a la izquierda,
// escena en el centro; Conectar, Compartir, Guardados, Ayuda y Herramientas a la derecha.
export default function AtlasToolbar({vm, closeOtherToolbarMenus, guideButtonRef, mobileToolsOpen, onToolbarMenuToggle, setGuideOpen, setMobileToolsOpen, toolsMenuRef, vistasAntesDeConectarRef, filterCount = 0}) {
  const {alternarPanelAuxiliar, atlasScene, changeAtlasScene, compartirPersona, connectionIds, getExportSelection, historiaActiva, locale, mode, modoTrabajo, mostrarArbol, mostrarBiografia, mostrarCronologia, mostrarFiltros, mostrarMapa, seleccion, setConnectionIds, setFocoMenuOpen, setMode, setModoTrabajo, setVistasActivas, shareStatus} = vm;
  const en=locale==='en';
  const viewOptions=[{value:'arbol',label:en?'Tree':'Árbol'},{value:'mapa',label:en?'Map':'Mapa'},{value:'ambos',label:en?'Tree and map':'Árbol y mapa'}];
  const scenes=[{value:'atlas',label:'Atlas'},{value:'europa',label:en?'Europe in this year':'Europa en este año'}];
  const panelButton=(key,pressed,label,Icon,extra={})=>(
    <button type="button" className="atlas-panel-toggle" aria-pressed={pressed} onClick={()=>alternarPanelAuxiliar(key)} {...extra}><Icon size={14} aria-hidden="true"/><span>{label}</span></button>
  );
  return (
    <div className={`atlas-toolbar${atlasScene !== 'atlas' ? ' is-europa' : ''}`}>
        <div className="atlas-scene-switch"><SegmentedControl options={scenes} value={atlasScene} onChange={changeAtlasScene} label={en?'Exploration mode':'Modo de exploración'}/></div>
        {!modoTrabajo && <button type="button" className="atlas-tools-toggle" aria-expanded={mobileToolsOpen} aria-controls="atlas-secondary-tools" onClick={()=>setMobileToolsOpen(open=>!open)}>{en?'Tools':'Herramientas'}{filterCount>0 && <b className="atlas-panel-count">{filterCount}</b>} <ChevronDown size={12} aria-hidden="true"/></button>}
        {!modoTrabajo && (
        <div id="atlas-secondary-tools" className={`workspace-topbar-secondary${mobileToolsOpen?' is-expanded':''}`} inert={atlasScene !== 'atlas' ? true : undefined}>
          <section className="workspace-topbar-section workspace-toolbar-view workspace-toolbar-panels">
            <SegmentedControl className="atlas-view-pills" label={en?'Main view':'Vista principal'} options={viewOptions} value={mostrarArbol && mostrarMapa ? 'ambos' : mostrarMapa ? 'mapa' : 'arbol'} onChange={value=>setVistasActivas({arbol:value!=='mapa',mapa:value!=='arbol'})}/>
            <div className="atlas-panel-toggles" role="group" aria-label={en?'Visible panels':'Paneles visibles'}>
              {panelButton('filtros',mostrarFiltros && !historiaActiva,<>{en?'Filters':'Filtros'}{filterCount>0 && <b className="atlas-panel-count">{filterCount}</b>}</>,ListFilter,{disabled:Boolean(historiaActiva),title:historiaActiva?(en?'Close the story to open filters':'Cierra la historia para abrir los filtros'):undefined,'aria-controls':'atlas-filters-panel'})}
              {panelButton('biografia',mostrarBiografia,en?'Biography':'Biografía',UserRound)}
              {panelButton('cronologia',mostrarCronologia,en?'Timeline':'Cronología',CalendarRange)}
            </div>
          </section>

          <section className="workspace-topbar-section workspace-toolbar-actions">
            <div className="nav-controls topbar-mode-controls">
              {/* V5.21 · Comparar y Conectar son una sola herramienta: de dos a cinco personas. */}
              <button
                type="button"
                className={`nav-btn atlas-text-action compare-main-btn ${mode === "conexion" ? "active" : ""}`}
                aria-pressed={mode === "conexion"}
                onClick={() => {
                  const entrar = mode !== "conexion";
                  setMode(entrar ? "conexion" : "view");
                  if (entrar) {
                    vistasAntesDeConectarRef.current = {arbol: mostrarArbol, mapa: mostrarMapa};
                    setVistasActivas({arbol: true, mapa: false});
                    if (!connectionIds.length && seleccion?.id) setConnectionIds([seleccion.id]);
                  } else if (vistasAntesDeConectarRef.current) setVistasActivas(vistasAntesDeConectarRef.current);
                  setFocoMenuOpen(false);
                }}
              >
                <GitCompare size={14} aria-hidden="true" /><span>{en?'Connect':'Conectar'}</span><span className="ui-sr-only">{en?' people':' personas'}</span>
              </button>
              <button type="button" className="nav-btn atlas-text-action atlas-share-btn" onClick={compartirPersona} title={seleccion ? (en?`Share ${seleccion.nombre} with this view`:`Compartir ${seleccion.nombre} con esta vista`) : (en?'Share this view':'Compartir esta vista')}>
                <Share2 size={14} aria-hidden="true"/><span>{en?'Share':'Compartir'}</span>
              </button>
              <span className="ui-sr-only" role="status">{shareStatus}</span>
              <SavedViewsMenu vm={vm} onOpen={() => closeOtherToolbarMenus()}/>
              <button type="button" className="nav-btn ui-tip" data-tip={en?'Help and guide':'Ayuda y guía'} ref={guideButtonRef} onClick={() => { if (toolsMenuRef.current) toolsMenuRef.current.open = false; setGuideOpen(true); }}><CircleHelp size={14} aria-hidden="true" /><span className="ui-sr-only">{en?'Help':'Ayuda'}</span></button>
              <details ref={toolsMenuRef} className="atlas-toolbar-menu atlas-tools-menu" onToggle={onToolbarMenuToggle}>
                <summary className="ui-tip" data-tip={en?'Tools':'Herramientas'}><SlidersHorizontal size={14} aria-hidden="true" /><span className="ui-sr-only">{en?'Tools':'Herramientas'}</span></summary>
                <div className="atlas-toolbar-menu-panel" role="group" aria-label={en?'Atlas tools':'Herramientas del Atlas'}>
                  <TreeExport getSelection={getExportSelection} label={en?'Export tree':'Exportar árbol'} locale={locale} />
                  <button type="button" onClick={() => setModoTrabajo(true)}><Maximize2 size={13} /> {en?'Work screen':'Pantalla de trabajo'}</button>
                </div>
              </details>
            </div>
          </section>
        </div>
        )}
      </div>
  );
}
