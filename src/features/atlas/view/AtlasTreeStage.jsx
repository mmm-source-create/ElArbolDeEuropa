import {PAPAL_RANK} from '../../../domain/genealogy/papalSuccession.js';
import AtlasGrowth from '../AtlasGrowth.jsx';
import TreeExport from '../../connections/TreeExport.jsx';
import {Crosshair, ZoomOut, RotateCcw, ZoomIn} from 'lucide-react';
import {PERSONAS} from '../../../data/personas.js';
import {ACCENTS} from '../atlasModel.js';
import {getCategoriaDinastía} from '../../../domain/genealogy/dynasties.js';
import TreeAccessibleList from '../TreeAccessibleList.jsx';

// Lienzo del árbol con minimapa y zoom; la lista accesible se elige en Configuración.
const MINIMAP_FROM = 40;

export default function AtlasTreeStage({vm, setGuideOpen, treeListOpen}) {
  const { centrarSeleccion, papalCompact, setPapalCompact, vacancyLabels, anioGlobal, cambiarZoomArbol, canvasSize, collapsedIds, connectorLayerKey, connectors, endDrag, getExportSelection, hiddenByCollapse, historiaActiva, locale, miniScaleX, miniScaleY, mode, modoTrabajo, mostrarMapa, onMinimapClick, onPointerDown, onPointerMove, positions, renderPersonBox, renderedTreeUnits, scrollBy, scrollRef, seleccion, seleccionarPersonaPorId, setCollapsedIds, visiblePeople, zoom} = vm;
  const en=locale==='en',tr=(es,english)=>en?english:es;
  return (
    <section className={`workspace-stage sk dim workspace-tree-stage${mostrarMapa ? " tree-with-map" : ""}${historiaActiva ? " story-tree-stage" : ""}${treeListOpen ? " showing-list" : ""}`} aria-label={tr('Árbol genealógico','Family tree')}>
              {/* 14.2.0 · A family is a part of the tree: the way to the rest is always in sight. */}
              {!historiaActiva && mode === 'view' && vm.growth.ids?.length > 0 && <button type="button" className="tree-full-btn" onClick={vm.growth.onFull}>{tr('Ver el árbol completo','See the whole tree')}</button>}
              <div className="tree-toolbar" aria-label={tr('Controles del árbol','Tree controls')}>
                <span className="tree-scope-label sk" style={{"--sk-index":2}}>{visiblePeople.length} {tr('personas','people')}</span>
                {visiblePeople.some(p=>PAPAL_RANK.has(p.id)) && <button type="button" className="nav-btn papal-view-toggle" aria-pressed={papalCompact} onClick={() => setPapalCompact(v=>!v)}>{tr('Pontificados','Pontificates')}: {papalCompact?tr('compactos','compact'):tr('fichas','cards')}</button>}
                {modoTrabajo && <TreeExport getSelection={getExportSelection} label={tr('Exportar árbol','Export tree')} locale={locale} />}
                {!treeListOpen && <button type="button" className="nav-btn tree-center-btn" disabled={!seleccion} onClick={centrarSeleccion} title={tr('Centrar persona','Centre person')} aria-label={tr('Centrar persona seleccionada','Centre the selected person')}><Crosshair size={13} aria-hidden="true"/></button>}
                <button type="button" className="nav-btn" onClick={() => cambiarZoomArbol(zoom - 0.1)} title={tr('Alejar árbol','Zoom tree out')} aria-label={tr('Alejar árbol','Zoom tree out')}><ZoomOut size={13} /></button>
                <button type="button" className="nav-btn" onClick={() => cambiarZoomArbol(0.8)} title={tr('Restablecer árbol','Reset tree')} aria-label={tr('Restablecer árbol','Reset tree')}><RotateCcw size={12} /></button>
                <button type="button" className="nav-btn" onClick={() => cambiarZoomArbol(zoom + 0.1)} title={tr('Acercar árbol','Zoom tree in')} aria-label={tr('Acercar árbol','Zoom tree in')}><ZoomIn size={13} /></button>
              </div>


              {mode !== "conexion" && collapsedIds.length > 0 && (
                <div className="branch-collapse-bar branch-collapse-bar-floating">
                  <span>{en?`${collapsedIds.length} closed ${collapsedIds.length===1?'branch':'branches'} · ${hiddenByCollapse.size} hidden profiles`:`${collapsedIds.length} rama${collapsedIds.length === 1 ? "" : "s"} cerrada${collapsedIds.length === 1 ? "" : "s"} · ${hiddenByCollapse.size} fichas ocultas`}</span>
                  <button type="button" onClick={() => setCollapsedIds([])}>{tr('Abrir todas','Open all')}</button>
                </div>
              )}

              <div className="tree-outer">
                {!historiaActiva && mode!=="foco" && <AtlasGrowth {...vm.growth} onHelp={() => setGuideOpen(true)} locale={locale}/>}
                {/* The overview only helps when the tree is much larger than the stage. */}
                {vm.visiblePeople.length > MINIMAP_FROM && <div className="minimap" onClick={onMinimapClick}>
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
                  className={`tree-scroll tree-zoom-${zoom < 0.65 ? 'far' : zoom < 1.05 ? 'middle' : 'near'}`}
                  hidden={treeListOpen}
                  inert={treeListOpen ? true : undefined}
                  ref={scrollRef}
                  tabIndex={0}
                  aria-label={tr('Árbol genealógico. Usa las flechas para desplazarte; Tab para recorrer las personas visibles.','Family tree. Use the arrow keys to move; use Tab to visit visible people.')}
                  onKeyDown={(event) => {
                    if (event.target !== event.currentTarget) return;
                    const offsets = { ArrowLeft: [-200, 0], ArrowRight: [200, 0], ArrowUp: [0, -150], ArrowDown: [0, 150] };
                    if (offsets[event.key]) { event.preventDefault(); scrollBy(...offsets[event.key]); }
                  }}
                  onMouseDown={onPointerDown}
                  onMouseMove={onPointerMove}
                  onMouseUp={endDrag}
                  onMouseLeave={endDrag}
                  style={{ width: "100%" }}
                >
                  <div style={{ width: canvasSize.w * zoom, height: canvasSize.h * zoom, position: "relative" }}>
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
