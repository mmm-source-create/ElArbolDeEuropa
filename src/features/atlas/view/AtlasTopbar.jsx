import {useMemo, useState} from 'react';
import {Search, ChevronRight, X, RotateCcw, CalendarDays, Pause, Play, SkipForward} from 'lucide-react';
import {slugPublico} from '../../../domain/people/personLabels.js';
import {TL_MIN, ANIO_GLOBAL_MAX as TL_MAX} from '../timelineUtils.js';
import {PERSONAS} from '../../../data/personas.js';
import {atlasChangeIndex, nextAtlasChange, monthsWithChanges} from '../../../cartography/atlasChanges.js';
import {civilRange} from '../../../domain/time/dayModel.js';
import {isMonthlyYear, formatAtlasDate, formatMonth, stepAtlasDate} from '../../../domain/time/atlasDate.js';
import {describeChange} from '../EuropeDateBar.jsx';
import {translatedEquivalent} from '../../english/routes.js';
import {englishLabel} from '../../english/v6/englishRuntime.js';

// Barra del año: se queda al pie de la pantalla, bajo el árbol y el mapa.
// On a phone the row holds the views and the filters, and the year opens from its button.
export function AtlasYearBar({vm, mobile = false, children}) {
  const [yearOpen, setYearOpen] = useState(false);
  const {actualizarAnioDesdeRango, alternarReproduccionHistoria, anioGlobal, cambiarFechaAtlas, fechaMes, anioInput, confirmarAnioEscrito, gobernantesActivosEnAnio, personasVivasEnAnio, reproduciendoHistoria, restablecerAnio, setAnioInput, setReproduciendoHistoria} = vm.date;
  const {atlasScene} = vm.surface;
  const {locale} = vm;
  const en=locale==='en';
  // 7.0.4 · «Siguiente cambio» lives next to the player: the next recorded day after the date shown, up to 1815.
  const changeIndex=useMemo(()=>atlasChangeIndex(PERSONAS),[]);
  const after=fechaMes?civilRange(fechaMes).last:civilRange(String(Number.isFinite(anioGlobal)?anioGlobal:TL_MIN-1)).last;
  const nextFound=nextAtlasChange(changeIndex,after);
  // 7.16.0 · From 1789 to 1815 the Atlas also goes month by month: the tree, the counts and the person's
  // map show the last day of the chosen month. «Año» keeps the annual view.
  const monthsChanged=useMemo(()=>monthsWithChanges(changeIndex),[changeIndex]);
  const showMonths=isMonthlyYear(anioGlobal)&&atlasScene!=='europa';
  const shortMonths=en?['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']:['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  const onMonthKey=event=>{
    const delta={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[event.key];
    if(!delta)return;
    event.preventDefault();
    const group=event.currentTarget;
    const next=stepAtlasDate({year:anioGlobal,month:fechaMes||`${anioGlobal}-${delta>0?'01':'12'}`},fechaMes?delta:0,{unit:event.shiftKey?'year':'month',min:TL_MIN,max:TL_MAX});
    cambiarFechaAtlas(next);
    window.requestAnimationFrame(()=>group.querySelector('[aria-pressed="true"]')?.focus());
  };
  const nextChange=nextFound&&nextFound.year<=TL_MAX?nextFound:null;
  const nextText=nextChange?`${formatAtlasDate(nextChange.date,locale)} · ${describeChange(nextChange.changes[0],locale)}`:(en?'No later change up to 1815':'No hay más cambios hasta 1815');
  const goNextChange=()=>nextChange&&cambiarFechaAtlas({year:nextChange.year,month:isMonthlyYear(nextChange.year)?nextChange.date.slice(0,7):null});
  return (
    <div className={`atlas-year-dock${mobile ? ' is-compact' : ''}`}>
        {mobile && <div className="atlas-mobile-row">{children}
          <button type="button" className="atlas-year-chip" aria-expanded={yearOpen} aria-controls="atlas-year-controls" aria-label={`${en?'Year':'Año'}: ${Number.isFinite(anioGlobal) ? anioGlobal : en?'all':'todos'}`} onClick={() => setYearOpen(open => !open)}><CalendarDays size={16} aria-hidden="true"/><span>{Number.isFinite(anioGlobal) ? anioGlobal : en?'Year':'Año'}</span></button></div>}
        <section id="atlas-year-controls" className="workspace-toolbar-year" hidden={mobile && !yearOpen}>
          <div className="global-year-heading-row">
            <div className="toolbar-label sk" style={{"--sk-index":0}}>{en?'Global year':'Año global'}{showMonths&&fechaMes?<span className="global-year-header-date"> · {en?'end of':'a final de'} {formatMonth(fechaMes,locale)}</span>:null}</div>

            {Number.isFinite(anioGlobal) && (
              <span className="global-year-header-summary">
                {personasVivasEnAnio.length} {en?'alive':'vivas'} · {gobernantesActivosEnAnio.length} {en?'ruling':'gobernando'}
              </span>
            )}
          </div>
          <div className="global-year-control global-year-control-inline" aria-label={en?'Global year selector':'Selector global de año'}>
            {/* V5.20 · El año se lee dentro del tirador del control. */}
            <div className={`global-year-slider${Number.isFinite(anioGlobal) ? "" : " is-idle"}`}
              style={{"--p": ((Number.isFinite(anioGlobal) ? anioGlobal : Math.max(TL_MIN, Math.min(TL_MAX, 1500))) - TL_MIN) / (TL_MAX - TL_MIN)}}>
              <input
                className={`global-year-range${Number.isFinite(anioGlobal) ? "" : " is-idle"}`}
                type="range"
                min={TL_MIN}
                max={TL_MAX}
                step="1"
                value={Number.isFinite(anioGlobal) ? anioGlobal : Math.max(TL_MIN, Math.min(TL_MAX, 1500))}
                onChange={(event) => actualizarAnioDesdeRango(event.target.value)}
                aria-label={en?'Select year':'Seleccionar año'}
                aria-valuetext={Number.isFinite(anioGlobal) ? String(anioGlobal) : en?'All years':"Todos los años"}
              />
              <span className="global-year-thumb" aria-hidden="true">{Number.isFinite(anioGlobal) ? anioGlobal : en?'All':"Todos"}</span>
            </div>
            <div className="global-year-entry-row">
              <input
                className="global-year-number"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={anioInput}
                placeholder={en?'Year':'Año'}
                onChange={(event) => {
                  const valor = event.target.value;
                  setReproduciendoHistoria(false);
                  if (/^\d*$/.test(valor)) setAnioInput(valor);
                }}
                onBlur={confirmarAnioEscrito}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    confirmarAnioEscrito();
                    event.currentTarget.blur();
                  }
                  if (event.key === "Escape") {
                    event.preventDefault();
                    setAnioInput(Number.isFinite(anioGlobal) ? String(anioGlobal) : "");
                  }
                }}
                aria-label={en?'Exact global year':'Año global exacto'}
                title={en?`Enter a year from ${TL_MIN} to ${TL_MAX} and press Enter`:`Escribe un año entre ${TL_MIN} y ${TL_MAX} y pulsa Enter`}
              />
              <button
                type="button"
                className="global-year-reset"
                disabled={atlasScene === "europa"}
                onClick={restablecerAnio}
                title={en?'Show all years':'Mostrar todos los años'}
                aria-label={en?'Show all years':'Mostrar todos los años'}
              >
                <RotateCcw size={14} />
              </button>
            </div>
            <div id="atlas-year-playback" className="history-playback-controls" aria-label={en?'Play the years':'Reproducir los años'}>
              <button
                type="button"
                className={`history-playback-btn history-playback-main${reproduciendoHistoria ? " active" : ""}`}
                onClick={alternarReproduccionHistoria}
                title={reproduciendoHistoria ? (en?'Pause playback':"Pausar reproducción") : (en?'Play: 1 year every 0.5 seconds, and 1 month from 1789 to 1815':"Reproducir: 1 año cada 0,5 segundos y, de 1789 a 1815, 1 mes")}
                aria-label={reproduciendoHistoria ? (en?'Pause playback':"Pausar reproducción") : (en?'Play story':"Reproducir historia")}
              >
                {reproduciendoHistoria ? <Pause size={14} /> : <Play size={14} />}
              </button>
              <button
                type="button"
                className="history-playback-btn history-playback-next"
                onClick={goNextChange}
                disabled={!nextChange}
                title={`${en?'Next change':'Siguiente cambio'}: ${nextText}`}
                aria-label={`${en?'Next change':'Siguiente cambio'}: ${nextText}`}
              >
                <SkipForward size={14} />
              </button>
            </div>
          </div>
          {showMonths&&<div className="global-year-months" role="group" onKeyDown={onMonthKey}
            aria-label={en?`Months of ${anioGlobal}. The dot marks months with dated changes. Arrows: one month; Shift + arrows: one year.`:`Meses de ${anioGlobal}. El punto marca los meses con cambios fechados. Flechas: un mes; Mayús + flechas: un año.`}>
            <button type="button" className="global-year-months-year" aria-pressed={!fechaMes} onClick={()=>cambiarFechaAtlas({year:anioGlobal,month:null})}
              title={en?'The whole year':'Todo el año'}>{en?'Year':'Año'}</button>
            {shortMonths.map((name,i)=>{
              const value=`${anioGlobal}-${String(i+1).padStart(2,'0')}`,has=monthsChanged.has(value);
              return <button key={value} type="button" aria-pressed={fechaMes===value} data-changes={has||undefined}
                aria-label={`${formatMonth(value,locale)}${has?(en?' · with changes':' · con cambios'):''}`} onClick={()=>cambiarFechaAtlas({year:anioGlobal,month:value})}>{name}</button>;
            })}
          </div>}
        </section>

      </div>
  );
}

// Búsqueda del Atlas, en la barra superior.
export default function AtlasSearch({vm, searchOpen, searchResults, setSearchOpen}) {
  const {atlasScene} = vm.surface;
  const {currentSearchIndex, irACoincidencia, query, queryTrim, searchMatchIds, setQuery} = vm.filters;
  const {seleccionarPersonaPorId} = vm.selection;
  const {seleccionarEvento} = vm.story;
  const {positions} = vm.tree;
  const {locale} = vm;
  const en=locale==='en';
  const label=value=>en?englishLabel(value):value;
  const entityHref=(kind,name)=>{const esKind={dinastia:'dinastia',territorio:'territorio',historia:'historia'}[kind],path=`/es/${esKind}/${slugPublico(name)}`;return en?(translatedEquivalent(path,'en')||path):path;};
  return (
        <section className="workspace-toolbar-search" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setSearchOpen(false);}}>
          <div className="toolbar-label sk" style={{"--sk-index":0}}>{en?'Search':'Búsqueda'}</div>
          {/* 6.2.1: the whole box is the field; a press anywhere but on a control focuses it. */}
          <div className="search-box toolbar-search-box sk" style={{"--sk-index":1}} onMouseDown={e=>{if(e.target.closest('button,input'))return;e.preventDefault();e.currentTarget.querySelector('input')?.focus();}}>
            <Search size={14} aria-hidden="true" />
            <input
              id="atlas-person-search"
              placeholder={en?'Search people, houses, places, stories…':'Buscar personas, casas, lugares, historias…'}
              aria-label={en?'Search the entire Atlas':'Buscar en todo el Atlas'}
              aria-expanded={searchOpen && Boolean(queryTrim)}
              aria-controls="atlas-search-results"
              value={query}
              onFocus={()=>setSearchOpen(true)}
              onChange={(event) => {setQuery(event.target.value);setSearchOpen(true);}}
              onKeyDown={(event) => {
                if (event.key === "Escape") setSearchOpen(false);
                if (event.key === "Enter" && searchResults.people.length) {
                  event.preventDefault();
                  vm.growth.onSelect(searchResults.people[0].id);
                  setSearchOpen(false);
                }
              }}
            />
              <div className="toolbar-search-nav" hidden={!queryTrim}>
                <span className="toolbar-search-count" aria-label={searchMatchIds.length?`${Math.max(1,currentSearchIndex+1)} / ${searchMatchIds.length} ${en?'people':'personas'}`:`0 ${en?'people':'personas'}`}>
                  {searchMatchIds.length ? `${Math.max(1, currentSearchIndex + 1)} / ${searchMatchIds.length}` : '0'}
                </span>
                <button type="button" className="nav-btn search-nav-btn" aria-label={en?'Previous person in search':'Persona anterior de la búsqueda'} disabled={!searchMatchIds.length} onClick={() => irACoincidencia(-1)}>
                  <ChevronRight size={14} style={{ transform: "rotate(180deg)" }} />
                </button>
                <button type="button" className="nav-btn search-nav-btn" aria-label={en?'Next person in search':'Persona siguiente de la búsqueda'} disabled={!searchMatchIds.length} onClick={() => irACoincidencia(1)}>
                  <ChevronRight size={14} />
                </button>
                <button type="button" className="nav-btn search-nav-btn" aria-label={en?'Clear search':'Borrar búsqueda'} title={en?'Clear search':'Borrar búsqueda'} onClick={() => { setQuery(''); setSearchOpen(false); }}><X size={14}/></button>
              </div>
          </div>
          {searchOpen && queryTrim && <div id="atlas-search-results" className="atlas-search-results" aria-label={en?'Results from the entire database':'Resultados de toda la base'}>
            <span role="status">{searchResults.total ? `${searchResults.total} ${en?'matches in the Atlas':'coincidencias en el Atlas'}` : en?'No matches':'No hay coincidencias'}</span>
            {searchResults.people.length > 0 && <section aria-label={en?'People':'Personas'}><strong>{en?'People':'Personas'}</strong>{searchResults.people.map(p=><button type="button" key={p.id} onClick={()=>{if(atlasScene === "europa")seleccionarPersonaPorId(p.id,{abrirAtlas:true});vm.growth.onSelect(p.id);setSearchOpen(false);}}><span>{p.nombre}</span><small>{vm.tree.mode==='conexion'?(vm.connection.connectionIds.length<2?(en?'Connect':'Conectar'):(en?'View profile':'Ver ficha')):positions[p.id]?(en?'View in tree':'Ver en el árbol'):vm.growth.ids!==null&&!vm.growth.ids.includes(p.id)&&!vm.story.historiaActiva?(en?'Add to tree':'Añadir al árbol'):(en?'View profile':'Ver ficha')}</small></button>)}</section>}
            {searchResults.dynasties.length > 0 && <section aria-label={en?'Dynasties':'Dinastías'}><strong>{en?'Dynasties':'Dinastías'}</strong>{searchResults.dynasties.map(name=><a key={name} href={entityHref('dinastia',name)}><span>{label(name)}</span><small>{en?'Open house':'Abrir casa'}</small></a>)}</section>}
            {searchResults.territories.length > 0 && <section aria-label={en?'Territories':'Territorios'}><strong>{en?'Territories':'Territorios'}</strong>{searchResults.territories.map(name=><a key={name} href={entityHref('territorio',name)}><span>{label(name)}</span><small>{en?'Open territory':'Abrir territorio'}</small></a>)}</section>}
            {searchResults.stories.length > 0 && <section aria-label={en?'Stories':'Historias'}><strong>{en?'Stories':'Historias'}</strong>{searchResults.stories.map(story=><a key={story.id} href={entityHref('historia',story.titulo)}><span>{label(story.titulo)}</span><small>{en?'Read story':'Leer historia'}</small></a>)}</section>}
            {searchResults.events.length > 0 && <section aria-label={en?'Events':'Acontecimientos'}><strong>{en?'Events':'Acontecimientos'}</strong>{searchResults.events.map(event=><button type="button" key={event.id} onClick={()=>{seleccionarEvento(event);setSearchOpen(false);}}><span>{label(event.titulo)}</span><small>{en?'Go to year':'Ir al año'} {event.anio ?? event.desde}</small></button>)}</section>}
          </div>}
        </section>
  );
}
