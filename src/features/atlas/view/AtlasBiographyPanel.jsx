import {governmentDateRange, governmentCalendarLabel} from '../../../domain/time/governmentDates.js';
import {isNamedDynasty} from '../../../data/dynastyNames.js';
import {governmentSummary} from '../../../domain/government/governmentPresentation.js';
import {parseMonth} from '../../../domain/time/atlasDate.js';
import {civilRange, personaEnDia} from '../../../domain/time/dayModel.js';
import {gobiernosDe, territoriosDe} from '../../../domain/genealogy/personAccessors.js';
import DocumentationNotes from '../../../components/DocumentationNotes.jsx';
import {responsiveImage} from '../../../utils/responsiveImage.js';
import React from 'react';
import {ChevronDown, ChevronRight, ArrowLeft, ArrowRight, Maximize2, Minimize2, X, ExternalLink} from 'lucide-react';
import {listaReinados} from '../../../domain/government/reigns.js';
import {PERSONAS} from '../../../data/personas.js';
import {IMAGENES_PERSONAS} from '../../../data/imagenesPersonas.js';
import {HISTORIAS} from '../../../data/historias.js';
import {useProfileSheet} from '../useProfileSheet.js';
import BioRelations from '../BioRelations.jsx';
import BioDiscovery from '../BioDiscovery.jsx';
import FavoriteStar from '../../../ui/FavoriteStar.jsx';
import {resumenCortoPersona, etiquetaClaseGobierno} from '../../../domain/people/personPresentation.js';
import {ACCENTS, etiquetaTipoReinado, normalizaTexto} from '../atlasModel.js';
import {getCategoriaDinastía} from '../../../domain/genealogy/dynasties.js';
import {BY_ID, listaConyuges, listaAmantes, HIJOS_POR_ID, siglosDePersona} from '../../../domain/genealogy/relations.js';
import {rutaEntidadLocalizada, slugPersonaPorLocale} from '../atlasRoutes.js';
import {slugPublico} from '../../../domain/people/personLabels.js';
import {nombrePrincipal, sobrenombreDePersona, formatoFechas, nRomano} from '../timelineUtils.js';
import {usePersonRecord} from '../usePersonRecord.js';
import SegmentedControl from '../../../ui/SegmentedControl.jsx';
import {englishLabel} from '../../english/v6/englishRuntime.js';
import {localizedPortrait} from '../../english/imageCredits.js';
import {translatedEquivalent} from '../../english/routes.js';

const bioOptions = en => ['resumen','familia','coronas','historias','fuentes'].map((value,index)=>({value,label:(en?['Summary','Family','Crowns','Stories','Sources']:['Resumen','Familia','Coronas','Historias','Fuentes'])[index],controls:`bio-section-${value}`}));

const EvidencePanel = React.lazy(() => import('../../../components/EvidencePanel.jsx'));
const AtlasCrowns = React.lazy(() => import('../AtlasCrowns.jsx'));

function BioSection({ title, open, onToggle, children }) {
  return (
    <section className={`bio-collapsible${open ? " is-open" : " is-collapsed"}`}>
      <button type="button" className="bio-collapsible-toggle" onClick={onToggle} aria-expanded={open}>
        <span>{title}</span>
        {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
      </button>
      {open && <div className="bio-collapsible-content">{children}</div>}
    </section>
  );
}

let doges = null;
const dogesInOrder = () => doges ||= PERSONAS.flatMap(persona => gobiernosDe(persona)
  .filter(gobierno => gobierno.territorio === 'Venecia' && gobierno.titulo === 'Dogo' && gobierno.condicion === 'efectivo')
  .map(gobierno => ({ persona, gobierno })))
  .sort((a, b) => a.gobierno.desde - b.gobierno.desde || a.gobierno.hasta - b.gobierno.hasta);

function VenetianOfficeSequence({ persona, onSelect, locale='es' }) {
  const en=locale==='en';
  const DOGES_IN_ORDER = dogesInOrder();
  const index = DOGES_IN_ORDER.findIndex(item => item.persona.id === persona.id);
  if (index < 0) return null;
  const current = DOGES_IN_ORDER[index];
  return (
    <div className="bio-office-sequence" aria-label={en?'Documented succession of the Venetian doges':'Sucesión documentada del dogado veneciano'}>
      <strong>{en?'Doge of Venice':'Dogado de Venecia'}</strong>
      <p>{en?'An elective office of the Republic; it was not inherited and did not turn its territories into family property.':'Magistratura electiva de la República; el cargo no se heredaba ni convertía sus territorios en patrimonio familiar.'}</p>
      <div className="bio-office-sequence-links">
        {index > 0 && <button type="button" onClick={() => onSelect(DOGES_IN_ORDER[index - 1].persona.id)}>← {DOGES_IN_ORDER[index - 1].persona.nombre}</button>}
        <span>{current.gobierno.desde}–{current.gobierno.hasta}</span>
        {index < DOGES_IN_ORDER.length - 1 && <button type="button" onClick={() => onSelect(DOGES_IN_ORDER[index + 1].persona.id)}>{DOGES_IN_ORDER[index + 1].persona.nombre} →</button>}
      </div>
    </div>
  );
}

// Inspector biográfico de la persona seleccionada.
export default function AtlasBiographyPanel({vm, sheet = 'peek', setSheet, bioScrollRef, bioSection, personaAnteriorId, personaSiguienteId, scrollToBioSection, updateBioSectionOnScroll, mobile = false}) {
  const {actualizarAnioDesdeRango, anioGlobal, fechaMes} = vm.date;
  const {alternarSeccionBio, bioSectionsOpen, setInfoProyecto} = vm.surface;
  const {alternarFavorito, favoritosSet} = vm.favorites;
  const {cerrarSeleccion, navegarHistorialPersona, personHistory, personaBio, seleccion, seleccionarPersonaPorId} = vm.selection;
  const {historiaActiva, iniciarHistoria} = vm.story;
  const {setFocoAlcance, setFocoId, setMode} = vm.tree;
  const {locale} = vm;
  // 7.0.6: with a month of 1789–1815 chosen, the profile answers by its last day.
  const mesFicha = parseMonth(fechaMes) && Number(fechaMes.slice(0, 4)) === anioGlobal ? fechaMes : null;
  const diaFicha = mesFicha ? civilRange(mesFicha)?.last ?? null : null;
  const en=locale==='en',tr=(es,english)=>en?english:es,term=value=>en?englishLabel(value):value;
  const open=sheet!=='peek';
  // The record of the person brings their claims and sources, which come last: it is asked for once the reader goes
  // past the summary or opens the credit of the portrait. In English it also brings the summary.
  const [creditOpen,setCreditOpen]=React.useState(false);
  const {record,failed}=usePersonRecord(personaBio,locale,en||creditOpen||((open||!mobile)&&bioSection!=='resumen'));
  // The English notes of their crowns and dates are in the record too.
  const noted=React.useMemo(()=>en&&record?.englishNotes?{...personaBio,englishNotes:record.englishNotes}:personaBio,[en,personaBio,record]);
  const picture=personaBio&&IMAGENES_PERSONAS[personaBio.id],credited=picture&&{...picture,...record?.retrato};
  const portrait=picture ? (en ? localizedPortrait(personaBio.id,credited,record?.portrait?{[personaBio.id]:record.portrait}:{}) : credited) : null;
  const portraitPosition=portrait?.encuadre||portrait?.posicion||'50% 20%';
  const biographySummary=personaBio ? (en ? record?.summary || (failed ? resumenCortoPersona(personaBio) : '') : resumenCortoPersona(personaBio)) : '';
  const sheetRef=React.useRef(null),headRef=React.useRef(null);
  const dragged=useProfileSheet(sheetRef,headRef,sheet,setSheet,mobile&&Boolean(personaBio));
  const dates=personaBio&&(Number.isFinite(personaBio.nac)||Number.isFinite(personaBio.muer))?formatoFechas(personaBio).replace(/ [–-] /g,'–'):'';
  return (
    <aside ref={sheetRef} className={`workspace-inspector${personaBio ? ' has-person' : ''}${mobile ? ` is-sheet is-${sheet}` : ''}`}>
          <section id="atlas-biography-panel" className="panel workspace-fixed-panel workspace-bio-panel">
            {personaBio && <header ref={headRef} className="bio-head">
              {portrait && <span className="bio-portrait-frame" key={personaBio.id}><img
                className="bio-portrait-image"
                {...responsiveImage(portrait.archivo, "120px")}
                alt={portrait.alt || `${tr('Retrato de','Portrait of')} ${personaBio.nombre}`}
                decoding="async"
                draggable="false"
                style={{objectPosition: portraitPosition, transform: `scale(${Number.isFinite(portrait.zoom) && portrait.zoom > 0 ? portrait.zoom : 1})`, transformOrigin: portraitPosition}}
              /></span>}
              <div className="bio-head-text">
                <h3 className="bio-nombre sk" style={{"--sk-index":2}}>{nombrePrincipal(personaBio)}</h3>
                {sobrenombreDePersona(personaBio) && <div className="bio-sobrenombre">«{sobrenombreDePersona(personaBio)}»</div>}
                <p className="bio-head-facts">{term(personaBio.titulo)}{personaBio.titulo && dates && <i aria-hidden="true"> · </i>}{dates && <span>{dates}</span>}</p>
                {personaBio.dinastia && <span className="bio-house" style={{'--house': ACCENTS[personaBio.dinastia] || ACCENTS[getCategoriaDinastía(personaBio.dinastia)] || "#71717A"}}>{term(personaBio.dinastia)}</span>}
              </div>
              {mobile && <button type="button" className="bio-mobile-toggle" aria-expanded={open} aria-controls="atlas-biography-panel-body" onClick={() => { if (!dragged.current) setSheet(open ? 'peek' : 'half'); }}><span className="ui-sr-only">{open ? tr('Ocultar ficha','Hide profile') : `${tr('Ver ficha de','View profile of')} ${personaBio.nombre}`}</span></button>}
              <div className="bio-head-actions" data-sheet-action>
                {mobile && open && <button type="button" className="bio-sheet-size" aria-label={sheet==='full' ? tr('Reducir la ficha','Make the profile smaller') : tr('Ficha a pantalla completa','Full-screen profile')} onClick={() => setSheet(sheet==='full' ? 'half' : 'full')}>{sheet==='full' ? <Minimize2 size={16} aria-hidden="true"/> : <Maximize2 size={16} aria-hidden="true"/>}</button>}
                <FavoriteStar className="bio-favorite-btn" active={favoritosSet.has(personaBio.id)} onToggle={() => alternarFavorito(personaBio.id)} name={personaBio.nombre}/>
                {seleccion && <button type="button" className="close" aria-label={tr('Cerrar biografía','Close biography')} onClick={cerrarSeleccion}><X size={16} aria-hidden="true"/></button>}
              </div>
            </header>}
            {personaBio && <nav className="bio-tabs" aria-label={`${tr('Apartados de','Sections for')} ${personaBio.nombre}`}>
              <SegmentedControl current="location" label={tr('Apartados de la biografía','Biography sections')} options={bioOptions(en)} value={bioSection} onChange={scrollToBioSection}/>
            </nav>}
            <div id="atlas-biography-panel-body" className="panel-body workspace-panel-scroll workspace-bio-scroll" ref={bioScrollRef} onScroll={updateBioSectionOnScroll}>
              {personaBio ? (
                <div className="bio-panel">
                  {seleccion && personHistory.ids.length > 1 && (
                    <div className="bio-history-nav" aria-label={tr('Historial de personas consultadas','Viewed people history')}>
                      <button
                        type="button"
                        disabled={!personaAnteriorId}
                        onClick={() => navegarHistorialPersona(-1)}
                        title={personaAnteriorId ? `${tr('Volver a','Back to')} ${BY_ID[personaAnteriorId]?.nombre || tr('la persona anterior','the previous person')}` : tr('No hay una persona anterior','There is no previous person')}
                        aria-label={tr('Persona anterior','Previous person')}
                      >
                        <ArrowLeft size={14} />
                      </button>
                      <span className="bio-history-position">
                        {personHistory.index >= 0 ? `${personHistory.index + 1} / ${personHistory.ids.length}` : "—"}
                      </span>
                      <button
                        type="button"
                        disabled={!personaSiguienteId}
                        onClick={() => navegarHistorialPersona(1)}
                        title={personaSiguienteId ? `${tr('Avanzar a','Forward to')} ${BY_ID[personaSiguienteId]?.nombre || tr('la persona siguiente','the next person')}` : tr('No hay una persona siguiente','There is no next person')}
                        aria-label={tr('Persona siguiente','Next person')}
                      >
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  )}
                  <section id="bio-section-resumen" data-bio-section="resumen" className="bio-scroll-section" aria-labelledby="bio-heading-resumen" tabIndex={-1}>
                    <h4 id="bio-heading-resumen" className="bio-section-heading ui-sr-only">{tr('Resumen','Summary')}</h4>

                  {biographySummary && <p className="bio-texto">{biographySummary}</p>}
                  <a
                    className="bio-full-profile-link"
                    href={rutaEntidadLocalizada(locale, "persona", slugPersonaPorLocale(personaBio, locale))}
                    title={`${tr('Abrir la ficha pública completa de','Open the complete public profile of')} ${personaBio.nombre}`}
                  >
                    {tr('Leer ficha completa','Read full profile')} <ExternalLink size={14} />
                  </a>

                  {isNamedDynasty(personaBio.dinastia) && <a className="bio-full-profile-link" href={en?(translatedEquivalent(`/es/dinastia/${slugPublico(personaBio.dinastia)}`,'en')||`/es/dinastia/${slugPublico(personaBio.dinastia)}`):rutaEntidadLocalizada('es','dinastia',slugPublico(personaBio.dinastia))}>{tr('Explorar la casa de','Explore House')} {term(personaBio.dinastia)} <ExternalLink size={14}/></a>}
                  {portrait && <details className="bio-portrait-caption" onToggle={event=>setCreditOpen(event.currentTarget.open)}>
                    <summary>{tr('Sobre el retrato','About the portrait')}</summary>
                    <strong>{portrait.tipo}</strong>
                    <span>{portrait.obra}</span>
                    <span>{portrait.autor}{portrait.fecha ? ` · ${portrait.fecha}` : ""}</span>
                    {portrait.institucion && <span>{portrait.institucion}</span>}
                    <span className="bio-portrait-rights">
                      {portrait.derechos}
                      {portrait.fuenteUrl && <>{" · "}<a href={portrait.fuenteUrl} target="_blank" rel="noreferrer">{tr('Fuente','Source')}</a></>}
                      {portrait.derechosUrl && <>{" · "}<a href={portrait.derechosUrl} target="_blank" rel="noreferrer">{tr('Derechos','Rights')}</a></>}
                    </span>
                  </details>}
                  </section>

                  <section id="bio-section-familia" data-bio-section="familia" className="bio-scroll-section" aria-labelledby="bio-heading-familia" tabIndex={-1}>
                    <h4 id="bio-heading-familia" className="bio-section-heading">{tr('Familia','Family')}</h4>
                  {seleccion?.id === personaBio.id && !historiaActiva && (
                    <div className="bio-family-actions" aria-label={tr('Ampliar la familia en el árbol','Expand the family in the tree')}>
                      {vm.growth.ids !== null && (vm.growth.additions.family.length > 0 || vm.growth.additions.ancestors.length > 0 || vm.growth.additions.descendants.length > 0) && (
                        <>
                          <span>{tr('Ampliar ramas de','Expand branches of')} {personaBio.nombre}</span>
                          <div>
                            {vm.growth.additions.family.length > 0 && <button type="button" className="family-add-button" onClick={() => vm.growth.onExpand('family')}>{tr('Familia cercana','Close family')} <small>+{vm.growth.additions.family.length}</small></button>}
                            {vm.growth.additions.ancestors.length > 0 && <button type="button" onClick={() => vm.growth.onExpand('ancestors')}>{tr('Antepasados','Ancestors')} <small>+{vm.growth.additions.ancestors.length}</small></button>}
                            {vm.growth.additions.descendants.length > 0 && <button type="button" onClick={() => vm.growth.onExpand('descendants')}>{tr('Descendientes','Descendants')} <small>+{vm.growth.additions.descendants.length}</small></button>}
                          </div>
                        </>
                      )}
                      <button type="button" className="bio-focus-link" onClick={() => { setFocoId(personaBio.id); setFocoAlcance('cercana'); setMode('foco'); }}>{tr('Ver solo esta rama','Show only this branch')}</button>
                      <button type="button" className="bio-focus-link" onClick={vm.growth.onConnect}>{tr('Conectar con otra persona','Connect with someone else')}</button>
                      {vm.growth.inTree && vm.tree.mode === 'view' && <button type="button" className="bio-focus-link" onClick={() => vm.growth.onRemove(personaBio.id)}>{tr('Quitar del árbol','Remove from the tree')}</button>}
                    </div>
                  )}

                  <BioSection
                    title={tr('Relaciones documentadas','Documented relationships')}
                    open={bioSectionsOpen.relaciones}
                    onToggle={() => alternarSeccionBio("relaciones")}
                  >
                    <div className="bio-relations bio-relations-collapsible">
                      <BioRelations etiqueta={tr('Padre','Father')} ids={personaBio.padre ? [personaBio.padre] : []} byId={BY_ID} hrefForId={(id) => rutaEntidadLocalizada(locale, "persona", slugPersonaPorLocale(BY_ID[id], locale))} onSelect={seleccionarPersonaPorId} locale={locale} />
                      <BioRelations etiqueta={tr('Madre','Mother')} ids={personaBio.madre ? [personaBio.madre] : []} byId={BY_ID} hrefForId={(id) => rutaEntidadLocalizada(locale, "persona", slugPersonaPorLocale(BY_ID[id], locale))} onSelect={seleccionarPersonaPorId} locale={locale} />
                      <BioRelations etiqueta={listaConyuges(personaBio).length > 1 ? tr('Cónyuges','Spouses') : tr('Cónyuge','Spouse')} ids={listaConyuges(personaBio)} byId={BY_ID} hrefForId={(id) => rutaEntidadLocalizada(locale, "persona", slugPersonaPorLocale(BY_ID[id], locale))} onSelect={seleccionarPersonaPorId} locale={locale} />
                      <BioRelations etiqueta={listaAmantes(personaBio).length > 1 ? tr('Amantes','Lovers') : tr('Amante','Lover')} ids={listaAmantes(personaBio)} tipo="amantes" byId={BY_ID} hrefForId={(id) => rutaEntidadLocalizada(locale, "persona", slugPersonaPorLocale(BY_ID[id], locale))} onSelect={seleccionarPersonaPorId} locale={locale} />
                      <BioRelations etiqueta={tr('Hijos/as','Children')} ids={HIJOS_POR_ID[personaBio.id] || []} byId={BY_ID} hrefForId={(id) => rutaEntidadLocalizada(locale, "persona", slugPersonaPorLocale(BY_ID[id], locale))} onSelect={seleccionarPersonaPorId} locale={locale} />
                      {!personaBio.padre && !personaBio.madre && !listaConyuges(personaBio).length && !listaAmantes(personaBio).length && !(HIJOS_POR_ID[personaBio.id] || []).length && (
                        <div className="bio-relations-empty">{tr('No hay relaciones cargadas para esta persona.','No relationships are recorded for this person.')}</div>
                      )}
                    </div>
                  </BioSection>
                  </section>

                  <section id="bio-section-coronas" data-bio-section="coronas" className="bio-scroll-section" aria-labelledby="bio-heading-coronas" tabIndex={-1}>
                    <h4 id="bio-heading-coronas" className="bio-section-heading">{tr('Coronas','Crowns')}</h4>
                  <VenetianOfficeSequence persona={personaBio} onSelect={seleccionarPersonaPorId} locale={locale}/>
                  <React.Suspense fallback={null}><AtlasCrowns key={personaBio.id} persona={noted} anio={anioGlobal} dia={diaFicha} mes={mesFicha} onYearChange={actualizarAnioDesdeRango} locale={locale}/></React.Suspense>
                  <BioSection
                    title={tr('Datos y reinados','Data and reigns')}
                    open={bioSectionsOpen.datos}
                    onToggle={() => alternarSeccionBio("datos")}
                  >
                    <dl>
                      <dt>{tr('Territorio(s)','Territory or territories')}</dt><dd>{(governmentSummary(personaEnDia(personaBio, diaFicha), anioGlobal).length ? governmentSummary(personaEnDia(personaBio, diaFicha), anioGlobal) : territoriosDe(personaBio)).map(term).join(", ") || tr('No indicado','Not specified')}</dd>
                      {sobrenombreDePersona(personaBio) && <><dt>{tr('Sobrenombre','Nickname')}</dt><dd>{sobrenombreDePersona(personaBio)}</dd></>}
                      {!!personaBio.aliases?.length && <><dt>{tr('Otros nombres','Other names')}</dt><dd>{personaBio.aliases.join(", ")}</dd></>}
                      <dt>{tr('Título','Title')}</dt><dd>{term(personaBio.titulo)}</dd>
                      <dt>{tr('Fechas','Dates')}</dt>
                      <dd>
                        {formatoFechas(personaBio)}
                        {siglosDePersona(personaBio).length > 0 && ` (s. ${siglosDePersona(personaBio).map((valor) => nRomano[valor] || valor).join("–")})`}
                      </dd>
                      {listaReinados(personaBio).map((reinado, index) => {
                        const tipo = etiquetaTipoReinado(reinado.condicion);
                        return (
                          <React.Fragment key={`${reinado.territorio}-${reinado.desde}-${reinado.hasta}-${index}`}>
                            <dt>{term(reinado.titulo)} · {term(reinado.territorio)} · {term(etiquetaClaseGobierno(personaBio, reinado))}</dt>
                            <dd>{governmentDateRange(reinado,locale)}{governmentCalendarLabel(reinado,locale) && <small> · {governmentCalendarLabel(reinado,locale)}</small>}{tipo ? ` (${term(tipo)})` : ""}</dd>
                          </React.Fragment>
                        );
                      })}
                    </dl>
                  </BioSection>
                  </section>

                  <section id="bio-section-historias" data-bio-section="historias" className="bio-scroll-section" aria-labelledby="bio-heading-historias" tabIndex={-1}>
                    <h4 id="bio-heading-historias" className="bio-section-heading">{tr('Historias','Stories')}</h4>
                    <BioDiscovery
                      persona={personaBio}
                      personas={PERSONAS}
                      hijosPorId={HIJOS_POR_ID}
                      historias={HISTORIAS}
                      getSpouses={listaConyuges}
                      getLovers={listaAmantes}
                      getReigns={listaReinados}
                      normalizeText={normalizaTexto}
                      hrefPersona={(persona) => rutaEntidadLocalizada(locale, "persona", slugPersonaPorLocale(persona, locale))}
                      hrefHistoria={(historia) => en?(translatedEquivalent(`/es/historia/${slugPublico(historia.titulo)}`,'en')||`/es/historia/${slugPublico(historia.titulo)}`):rutaEntidadLocalizada('es', "historia", slugPublico(historia.titulo))}
                      onSelect={seleccionarPersonaPorId}
                      onStartHistoria={iniciarHistoria}
                      locale={locale}
                    />
                    <a className="bio-full-profile-link" href={en?'/en/stories':'/es/historias'}>{tr('Ver todas las historias','View all stories')} <ExternalLink size={14}/></a>
                  </section>

                  <section id="bio-section-fuentes" data-bio-section="fuentes" className="bio-scroll-section bio-source-tab" aria-labelledby="bio-heading-fuentes" tabIndex={-1}>
                    <h4 id="bio-heading-fuentes" className="bio-section-heading">{tr('Fuentes','Sources')}</h4>
                    <DocumentationNotes persona={noted} locale={locale}/>
                    {record ? <React.Suspense fallback={<p className="project-muted" role="status">{tr('Cargando las fuentes…','Loading the sources…')}</p>}><EvidencePanel person={personaBio} claims={en&&record.localizedClaims||record.claims} contextual={record.fuentes} personNameById={id=>BY_ID[id]?.nombre} compact locale={locale}/></React.Suspense>
                      : <p className="project-muted" role="status">{failed ? tr('No se han podido cargar las fuentes. Están en la ficha completa.','The sources could not be loaded. They are in the full profile.') : tr('Cargando las fuentes…','Loading the sources…')}</p>}
                    <p>{tr('Las fechas y relaciones incompletas se indican en la ficha. Consulta el método y la bibliografía general para interpretar los datos.','Incomplete dates and relationships are identified in the profile. Consult the methodology and general bibliography when interpreting the data.')}</p>
                    <a className="bio-full-profile-link" href={en?'/en/methodology':'/es/fuentes'}>{tr('Fuentes y metodología','Sources and methodology')} <ExternalLink size={14}/></a>
                    <button type="button" className="bio-correction-link" onClick={()=>setInfoProyecto('reportar')}>{tr('Sugerir una corrección documentada','Suggest a documented correction')}</button>
                  </section>

                </div>
              ) : (
                <div className="bio-empty">{tr('Elige a alguien en el árbol o búscalo por su nombre, y su biografía aparecerá aquí.','Choose someone in the tree or search for a name, and their biography will appear here.')}</div>
              )}
            </div>
          </section>
        </aside>
  );
}
