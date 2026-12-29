import {useLayoutEffect, useRef, useState} from 'react';
import AtlasGrowth from '../AtlasGrowth.jsx';
import TreeExport from '../../connections/TreeExport.jsx';
import {Map as MapIcon, Crosshair, Minus, Plus} from 'lucide-react';
import useTreeArrival from '../useTreeArrival.js';
import {TREE_ZOOM} from '../useTreeZoom.js';
import {PERSONAS} from '../../../data/personas.js';
import {ACCENTS} from '../atlasModel.js';
import {getCategoriaDinastía} from '../../../domain/genealogy/dynasties.js';
import TreeAccessibleList from '../TreeAccessibleList.jsx';

// Lienzo del árbol con minimapa y zoom; la lista accesible se elige en Configuración.
export default function AtlasTreeStage({vm, setGuideOpen, treeListOpen, showMap}) {
  // The overview covers people, so it opens on request.
  const [overviewOpen, setOverviewOpen] = useState(false);
  const {anioGlobal} = vm.date;
  const {modoTrabajo} = vm.surface;
  const {centrarSeleccion, seleccion, seleccionarPersonaPorId} = vm.selection;
  const {historiaActiva} = vm.story;
  const {getExportSelection} = vm.sharing;
  const {treePositionRef, vacancyLabels, cambiarZoomArbol, canvasSize, collapsedIds, connectorLayerKey, connectors, endDrag, hiddenByCollapse, miniScaleX, miniScaleY, mode, onMinimapClick, onPointerDown, onPointerMove, positions, renderPersonBox, renderedTreeUnits, scrollBy, scrollRef, setCollapsedIds, visiblePeople, zoom} = vm.tree;
  const {locale} = vm;
  const en=locale==='en',tr=(es,english)=>en?english:es;
  useTreeArrival(scrollRef, positions);
  const personId = useRef(null);
  useLayoutEffect(() => { personId.current = seleccion?.id || null; });
  // Back from the map, the tree returns to where it was, or to the person chosen meanwhile.
  useLayoutEffect(() => {
    const tree = scrollRef.current, last = treePositionRef.current;
    if (tree && last) {
      if (personId.current && personId.current !== last.personId) centrarSeleccion();
      else tree.scrollTo({left: last.left, top: last.top, behavior: 'instant'});
    }
    return () => { if (tree) treePositionRef.current = {left: tree.scrollLeft, top: tree.scrollTop, personId: personId.current}; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <section className={`workspace-stage sk dim workspace-tree-stage${showMap ? " tree-with-map" : ""}${historiaActiva ? " story-tree-stage" : ""}${treeListOpen ? " showing-list" : ""}`} aria-label={tr('Árbol genealógico','Family tree')}>
              <div className="tree-toolbar atlas-canvas-controls" role="group" aria-label={tr('Controles del árbol','Tree controls')}>
                <button type="button" className="nav-btn" disabled={zoom <= TREE_ZOOM.min} onClick={() => cambiarZoomArbol(zoom - 0.1)} title={tr('Alejar árbol (−)','Zoom tree out (−)')} aria-label={tr('Alejar árbol','Zoom tree out')}><Minus size={16} aria-hidden="true"/></button>
                <button type="button" className="nav-btn tree-zoom-level" onClick={() => cambiarZoomArbol(TREE_ZOOM.base)} title={tr('Volver al 100 % (0)','Back to 100% (0)')} aria-label={tr(`Restablecer árbol. Ahora, ${Math.round(zoom * 100)} %`,`Reset tree. Now ${Math.round(zoom * 100)}%`)}>{Math.round(zoom * 100)}{en ? '%' : ' %'}</button>
                <button type="button" className="nav-btn" disabled={zoom >= TREE_ZOOM.max} onClick={() => cambiarZoomArbol(zoom + 0.1)} title={tr('Acercar árbol (+)','Zoom tree in (+)')} aria-label={tr('Acercar árbol','Zoom tree in')}><Plus size={16} aria-hidden="true"/></button>
                {!treeListOpen && <><i className="atlas-canvas-separator" aria-hidden="true"/>
                <button type="button" className="nav-btn tree-center-btn" disabled={!seleccion} onClick={centrarSeleccion} title={tr('Centrar persona','Centre person')} aria-label={tr('Centrar persona seleccionada','Centre the selected person')}><Crosshair size={16} aria-hidden="true"/></button>
                <button type="button" className="nav-btn tree-overview-btn" aria-pressed={overviewOpen} onClick={() => setOverviewOpen(open => !open)} title={tr('Vista general del árbol','Tree overview')} aria-label={tr('Vista general del árbol','Tree overview')}><MapIcon size={16} aria-hidden="true"/></button></>}
                <span className="tree-scope-label sk" style={{"--sk-index":2}}>{visiblePeople.length.toLocaleString(en?'en-GB':'es-ES')} {visiblePeople.length===1?tr('persona','person'):tr('personas','people')}</span>
                {modoTrabajo && <TreeExport getSelection={getExportSelection} label={tr('Exportar árbol','Export tree')} locale={locale} />}
              </div>


              {mode !== "conexion" && collapsedIds.length > 0 && (
                <div className="branch-collapse-bar branch-collapse-bar-floating">
                  <span>{en?`${collapsedIds.length} closed ${collapsedIds.length===1?'branch':'branches'} · ${hiddenByCollapse.size} hidden profiles`:`${collapsedIds.length} rama${collapsedIds.length === 1 ? "" : "s"} cerrada${collapsedIds.length === 1 ? "" : "s"} · ${hiddenByCollapse.size} fichas ocultas`}</span>
                  <button type="button" onClick={() => setCollapsedIds([])}>{tr('Abrir todas','Open all')}</button>
                </div>
              )}

              <div className="tree-outer">
                {!historiaActiva && mode==="view" && <AtlasGrowth {...vm.growth} onHelp={() => setGuideOpen(true)} locale={locale}/>}
                {overviewOpen && !treeListOpen && <div className="minimap" onClick={onMinimapClick}>
                  {PERSONAS.map((persona) => {
                    const pos = positions[persona.id];
                    if (!pos) return null;
                    return (
                      <span
                        key={persona.id}
                        className="minimap-dot"
                        style={{
                          left: pos.x * miniScaleX,
                          top: pos.y * miniScaleY,
                          background: ACCENTS[persona.dinastia] || ACCENTS[getCategoriaDinastía(persona.dinastia)] || "#71717A",
                        }}
                      />
                    );
                  })}
                </div>}

                <div
                  className={`tree-scroll tree-zoom-${zoom < 0.65 ? 'far' : 'near'}${seleccion ? ' has-choice' : ''}`}
                  hidden={treeListOpen}
                  inert={treeListOpen ? true : undefined}
                  ref={scrollRef}
                  tabIndex={0}
                  aria-label={tr('Árbol genealógico. Usa las flechas para desplazarte; + y − para acercar y alejar; Tab para entrar en una persona y las flechas para pasar a las que tiene cerca.','Family tree. Use the arrow keys to move; + and − to zoom; press Tab to enter a person and the arrow keys to move to those nearby.')}
                  onKeyDown={(event) => {
                    if (event.target !== event.currentTarget) return;
                    const offsets = { ArrowLeft: [-200, 0], ArrowRight: [200, 0], ArrowUp: [0, -150], ArrowDown: [0, 150] };
                    if (offsets[event.key]) { event.preventDefault(); scrollBy(...offsets[event.key]); }
                    const scale = event.ctrlKey || event.metaKey || event.altKey ? null : { '+': zoom + 0.1, '=': zoom + 0.1, '-': zoom - 0.1, 0: TREE_ZOOM.base }[event.key];
                    if (scale) { event.preventDefault(); cambiarZoomArbol(scale); }
                  }}
                  onMouseDown={onPointerDown}
                  onMouseMove={onPointerMove}
                  onMouseUp={endDrag}
                  onMouseLeave={endDrag}
                  style={{ width: "100%" }}
                >
                  <div className="tree-canvas-frame" style={{ "--tree-people-width": `${canvasSize.people * zoom}px`, width: canvasSize.w * zoom, height: canvasSize.h * zoom, position: "relative" }}>
                    <div
                      className="tree-canvas"
                      style={{
                        width: canvasSize.w,
                        height: canvasSize.h,
                        transform: `scale(${zoom})`,
                        transformOrigin: "0 0",
                      }}
                    >
                      {vacancyLabels}
                      <svg
                        key={connectorLayerKey}
                        className="svg-overlay"
                        width={canvasSize.w}
                        height={canvasSize.h}
                        viewBox={`0 0 ${canvasSize.w} ${canvasSize.h}`}
                        aria-hidden="true"
                      >
                        {connectors}
                      </svg>

                      {renderedTreeUnits.map((unit) => (
                        <div
                          className="unit"
                          key={unit.key}
                          style={{
                            left: unit.x,
                            top: unit.y,
                            width: unit.width,
                            height: unit.height,
                          }}
                        >
                          {unit.boxes.map((box) => renderPersonBox(box.id, box))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {treeListOpen && <TreeAccessibleList year={anioGlobal} people={visiblePeople} selectedId={seleccion?.id} onSelect={seleccionarPersonaPorId} locale={locale}/>}
            </section>
  );
}
