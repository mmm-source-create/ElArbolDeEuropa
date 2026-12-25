import {uniqueSources} from '../../content/uniqueSources.js';
import Institutions from '../../components/Institutions.jsx';
// 6.3.2: la ficha de una persona vive en su propio módulo. Al hidratar una
// ficha estática solo se carga este código: las afirmaciones, el retrato y las
// etapas de gobierno llegan calculados en los datos de la página.
import {isNamedDynasty} from '../../data/dynastyNames.js';
import {profileLabel,profileClaims,profileEntityPath} from '../english/profilePresentation.js';
import {displayedNickname} from '../../domain/people/personNaming.js';
import {territoriosDe} from '../../domain/genealogy/personAccessors.js';
import {entityMeta} from './publicMeta.js';
import {lifeYears} from './person/lifeYears.js';
import FamilyTree from './person/FamilyTree.jsx';
import ReignChart from './person/ReignChart.jsx';
import {profileLead} from '../../domain/people/profileLead.js';
import CrownTimelineView, {staticCrownModel} from '../../components/CrownTimelineView.jsx';
import DocumentationNotes from '../../components/DocumentationNotes.jsx';
import EvidencePanel, {EvidenceMark} from '../../components/EvidencePanel.jsx';
import {formatClaimDate} from '../../evidence/claimFormat.js';
import {authorityLinks, reviewDate} from './authorityLinks.js';
import React, {useState, useEffect, useRef} from 'react';
import {SourceList} from './ProfileLists.jsx';
import {Shield, ExternalLink, Users, ArrowRight, Info, X} from 'lucide-react';
import {usePublicMeta, PublicLayout, Breadcrumbs, PersonaMiniCard, rutaEntidad, BUILD_VERSION} from './publicShared.jsx';
import ReadingSkeleton from '../stories/ReadingSkeleton.jsx';
import {loadJsonAsset} from '../../utils/loadAsset.js';
import {gnonaiProfileUrl} from '../../content/gnonaiProfiles.js';
import LinkedText, {linkedParts} from './LinkedText.jsx';
import '../../styles/theme.css';
import './person/person.css';
const GnonaiMark=()=><svg className="public-gnonai-mark" viewBox="0 0 64 64" width="30" height="30" aria-hidden="true"><defs><pattern id="gnonai-grid" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M8 0H0V8" fill="none" stroke="currentColor" strokeWidth=".6" opacity=".22"/></pattern></defs><rect x=".75" y=".75" width="62.5" height="62.5" rx="12" className="public-gnonai-tile"/><rect x=".75" y=".75" width="62.5" height="62.5" rx="12" fill="url(#gnonai-grid)"/><g transform="translate(6 6) scale(.8125)"><polyline points="47.6,16.4 21,12.9 10,32 21,51.1 47.6,47.6 54,34 36,34" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round"/><g className="public-gnonai-dots" stroke="currentColor" strokeWidth="3.2"><circle cx="21" cy="12.9" r="4.6"/><circle cx="10" cy="32" r="4.6"/><circle cx="21" cy="51.1" r="4.6"/><circle cx="47.6" cy="47.6" r="4.6"/><circle cx="54" cy="34" r="4.6"/></g><circle cx="47.6" cy="16.4" r="5.2" fill="currentColor"/><circle cx="36" cy="34" r="5.6" fill="#ffe55c" stroke="currentColor" strokeWidth="3.2"/></g></svg>;

// 14.5.0 · The portrait opens the profile. Its short
// credit runs up its side, as in a printed book; «Sobre la obra» shows the whole picture with the complete record of the work.
function Portrait({ persona, locale = 'es' }) {
  const dialog = useRef(null);
  const en = locale === 'en', t = (es, english) => en ? english : es;
  // 6.3.2: the record brings its portrait with its responsive variants.
  const image = en && persona.portrait || persona.retrato;
  if (!image?.archivo) return persona.escudo ? <HouseArms persona={persona} locale={locale}/> : null;
  const responsive = persona.retrato?.archivo === image.archivo && persona.retrato.responsive || {src: image.archivo};
  const objectPosition = image.encuadre || image.posicion || "50% 20%";
  const zoom = Number.isFinite(image.zoom) && image.zoom > 0 ? image.zoom : 1;
  const alt = en ? `Portrait of ${persona.nombre}` : image.alt || `Retrato de ${persona.nombre}`;
  const credit = work => <><strong>{work.obra}</strong><span>{[work.tipo, work.autor, work.fecha].filter(Boolean).join(' · ')}</span>{work.institucion && <span>{work.institucion}</span>}<small>{work.derechos}{work.fuenteUrl && <> · <a href={work.fuenteUrl} target="_blank" rel="noreferrer">{t('Fuente', 'Source')} <ExternalLink size={12} aria-hidden="true"/></a></>}</small></>;
  // A small file is shown at most a fifth larger than it is, so the picture stays clean.
  const width = responsive.width ? {'--portrait-width': `${Math.round(Math.max(260, responsive.width * 1.2))}px`} : undefined;
  return (
    <figure className="public-portrait" style={width}>
      <div className="public-portrait-crop"><img {...responsive} alt={alt} decoding="async" fetchPriority="high" style={{ objectPosition, transform: `scale(${zoom})`, transformOrigin: objectPosition }} /></div>
      <figcaption lang={en ? persona.translationComplete ? 'en' : 'es' : undefined}><span>{[image.autor, image.fecha].filter(Boolean).join(', ')}</span>
        <button type="button" aria-haspopup="dialog" aria-label={t('Sobre la obra', 'About the artwork')} title={t('Sobre la obra', 'About the artwork')} onClick={() => dialog.current.showModal()}><Info size={20} aria-hidden="true"/></button></figcaption>
      <dialog ref={dialog} className="portrait-dialog" aria-label={t('Sobre la obra', 'About the artwork')} onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <form method="dialog"><button aria-label={t('Cerrar', 'Close')}><X size={20} aria-hidden="true"/></button></form>
        <div className="portrait-work"><img {...responsive} sizes="(max-width: 700px) 90vw, 520px" alt={alt} loading="lazy" decoding="async"/><div>{credit(image)}</div></div>
        {image.alternativas?.map(work => <div className="portrait-work" key={work.archivo}><img src={work.archivo} alt={work.alt} loading="lazy" decoding="async"/><div><em>{t('Otro retrato', 'Another portrait')}</em>{credit(work)}</div></div>)}
      </dialog>
    </figure>
  );
}
// Without a portrait, the arms of the house take its place, and the caption says what they are.
function HouseArms({persona, locale}) {
  const en = locale === 'en', arms = persona.escudo, work = en && arms.en ? {...arms, ...arms.en} : arms;
  const house = profileLabel(persona, persona.dinastia), licence = en && arms.licencia === 'Dominio público' ? 'Public domain' : arms.licencia;
  return <figure className="public-portrait is-arms">
    <div className="public-portrait-crop"><img src={arms.archivo} alt={en ? `${arms.emblemaEn} of the house of ${house}` : `${arms.emblema} de la casa ${house}`} decoding="async"/></div>
    <figcaption><span>{en ? `No portrait recorded. ${arms.emblemaEn} of the house: ${house}.` : `Sin retrato registrado. ${arms.emblema} de la casa: ${house}.`}</span>
      <small>{work.autor} · {arms.licenciaUrl ? <a href={arms.licenciaUrl} target="_blank" rel="noreferrer">{licence}</a> : licence} · <a href={arms.fuente} target="_blank" rel="noreferrer">{en ? 'Source' : 'Fuente'}</a></small></figcaption>
  </figure>;
}

export function PersonPage({ slug, legacyId, onExplore, initialData = null }) {
  const [resolvedSlug, setResolvedSlug] = useState(slug || null);
  const [state, setState] = useState(() => ({ loading: !initialData, persona: initialData, error: false }));

  useEffect(() => {
    if (initialData) return;
    let cancelled = false;
    setState({loading:true,persona:null,error:false});
    async function load() {
      try {
        let finalSlug = slug;
        if (!finalSlug && legacyId) {
          const index = await loadJsonAsset(`/personas-meta/index.json?v=${encodeURIComponent(BUILD_VERSION)}`);
          finalSlug = index[legacyId] || null;
        }
        if (!finalSlug) throw new Error("slug");
        setResolvedSlug(finalSlug);
        // 6.2.0: on Cloudflare the record is read from its static page.
        const persona = await loadJsonAsset(`/personas-meta/${encodeURIComponent(finalSlug)}.json?v=${encodeURIComponent(BUILD_VERSION)}`);
        if (!cancelled) setState({ loading: false, persona, error: false });
      } catch {
        if (!cancelled) setState({ loading: false, persona: null, error: true });
      }
    }
    load();
    return () => { cancelled = true; };
  }, [slug, legacyId, initialData]);

  const persona = initialData || state.persona;
  const metadata=entityMeta('persona',persona,resolvedSlug||slug);
  usePublicMeta(metadata);

  if (state.loading) return <PublicLayout pathname={metadata.path} prerendered={Boolean(initialData)}><main className="public-main"><ReadingSkeleton kind="person"/></main></PublicLayout>;
  if (state.error || !persona) return <PublicLayout pathname={metadata.path} prerendered={Boolean(initialData)}><main className="public-main"><Breadcrumbs items={[{ label: "Inicio", href: "/es" }, { label: "Personas", href: "/es/personas" }, { label: "Ficha" }]} /><div className="public-error" role="alert"><h1>Ficha no disponible</h1><p>No se ha podido cargar esta ficha. El atlas completo sigue disponible.</p><button className="public-primary" onClick={() => window.location.reload()}>Reintentar</button> <a className="public-secondary" href="/es?atlas=1">Abrir atlas <ArrowRight size={15} /></a></div></main></PublicLayout>;

  return <PublicLayout pathname={metadata.path} prerendered={Boolean(initialData)}><PersonContent persona={persona} path={metadata.path} onExplore={initialData?undefined:onExplore}/></PublicLayout>;
}


// 8.7.0: `mapSlot` lets the lab place a map under the profile's header (lab2, Carlos V).
export function PersonContent({ persona, locale = 'es', path, onExplore, mapSlot = null }) {
  const en = locale === 'en';
  const label = (es, english) => en ? english : es;
  const profilePath = path || rutaEntidad('persona', persona.slug);
  // 8.3.5: the Atlas opens on the profile's own address, whose HTML already
  // declares that canonical; /en?atlas=1&… served the home page and its canonical.
  const atlasPath = en ? `${profilePath}?atlas=1&familia=${encodeURIComponent(persona.id)}` : `${profilePath}?atlas=1`;
  const peoplePath = en ? '/en/people' : '/es/personas';
  const sourcePath = en ? '/en/methodology' : '/es/fuentes';
  const summary=(en?persona.summary||persona.resumen:persona.resumen)||'';
  const extended=persona.biografiaExtensa?.length?persona.biografiaExtensa:null;
  // 14.5.0: a short profile reads straight on from its opening, so its text appears once; a long one keeps
  // its chapters, and the sentences of the summary that do not fit in the opening introduce them.
  const text=((!extended&&(!en||persona.translationComplete)&&persona.biografia)||summary||label('La documentación biográfica disponible es limitada.','The available biographical record is limited.')).trim();
  const {lead,rest}=profileLead(text);
  const biography=extended||(rest?[{texto:rest}]:null);
  const biographyParts=linkedParts([...(extended?[]:[lead]),...(biography||[]).map(part=>part.texto)],persona.enlacesBio);
  const chapterParts=extended?biographyParts:biographyParts.slice(1);
  const claims=profileClaims(persona);
  const translated=!en||persona.translationComplete;
  const dynastyPath=isNamedDynasty(persona.dinastia)&&profileEntityPath('dinastia',persona.dinastia,locale);
  const dynasty=dynastyPath&&<a href={dynastyPath}>{profileLabel(persona,persona.dinastia)}{en&&dynastyPath.startsWith('/es/')?' · ES':''}</a>;
  const role=en?persona.role:persona.titulo;
  const nickname=translated&&displayedNickname(persona);
  const hasFamily=[persona.padres,persona.conyuges,persona.otrasParejas,persona.hijos].some(list=>list?.length);
  const governs=!!(persona.lineaGobiernos?.length||persona.crownTimeline);
  const sections=[biography&&['biografia',label('Biografía','Biography')],hasFamily&&['familia',label('Familia','Family')],governs&&['gobiernos',label('Gobiernos','Governments')],persona.eventos?.length&&['acontecimientos',label('Acontecimientos','Events')],persona.historias?.length&&['historias',label('Historias','Stories')],['fuentes',label('Fuentes','Sources')]].filter(Boolean);
  const reigns=<><ReignChart persona={persona} claims={claims} locale={translated?locale:'es'}/>
    {persona.crownTimeline&&<details className="person-more"><summary>{label('Ver los títulos etapa por etapa','See the titles period by period')}</summary><CrownTimelineView key={persona.id} persona={persona} model={staticCrownModel(persona.crownTimeline)} fuentes={persona.fuentes} locale={translated?locale:'es'}/></details>}</>;
  return <main className="public-main public-person-page">
    <Breadcrumbs locale={locale} items={[{label:label('Inicio','Home'),href:en?'/en':'/es'},{label:label('Personas','People'),href:peoplePath},{label:persona.nombre}]}/>
    <article>
      <header className={`public-person-hero${persona.retrato||persona.portrait||persona.escudo?'':' is-plain'}`}>
        <div className="public-person-hero-copy">
          {dynasty&&<div className="person-house">{dynasty}</div>}
          <h1>{persona.nombre}</h1>
          {nickname && <div className="public-person-nickname">{nickname}</div>}
          <div className="person-dates">{lifeYears(persona,locale)&&<strong>{lifeYears(persona,locale)}</strong>}{role&&<span>{role}</span>}</div>
          <p className="person-lead">{extended?lead:<LinkedText parts={biographyParts[0]}/>}</p>
          <div className="public-person-actions"><a className="public-primary" href={atlasPath} onClick={onExplore?e=>{e.preventDefault();onExplore();}:undefined}>{label('Abrir en el Atlas','Open in the Atlas')}<ArrowRight size={15}/></a>{hasFamily&&<a className="public-secondary" href="#familia">{label('Ver familia','View family')}</a>}{gnonaiProfileUrl(persona.id)&&<a className="public-gnonai" href={gnonaiProfileUrl(persona.id)} target="_blank" rel="noopener" title={label('Abre su página en Gnonai, el atlas de ideas','Opens their page in Gnonai, the atlas of ideas')}><GnonaiMark/>{label('Perfil de pensamiento en Gnonai','Thought profile in Gnonai')}<ExternalLink size={14}/></a>}</div>
        </div>
        <Portrait persona={persona} locale={locale}/>
      </header>
      <SectionIndex sections={sections} en={en}/>
      {mapSlot}
      <div className={`person-body${biography?'':' is-short'}`}>
        {biography&&<section id="biografia" className="public-long-bio" aria-labelledby="public-long-bio-title"><h2 id="public-long-bio-title">{label('Vida de','Life of')} {persona.nombre}</h2>{rest&&extended&&<p className="person-bio-opening">{rest}</p>}{biography.map((part,index)=><section key={part.titulo||index}>{part.titulo&&<h3>{part.titulo}</h3>}<p><LinkedText parts={chapterParts[index]}/></p>{!!part.fuentes?.length&&<p className="public-long-bio-refs">{label('Referencias:','References:')} {uniqueSources(part.fuentes).map((f,i)=><React.Fragment key={f.url}>{i>0&&' · '}<a href={f.url} target="_blank" rel="noreferrer">{f.titulo}</a></React.Fragment>)}</p>}</section>)}</section>}
        <KeyDetails persona={persona} claims={claims} locale={locale} dynasty={dynasty}/>
      </div>
      <section id="familia" className="person-section"><h2>{label('Familia','Family')}</h2>{hasFamily&&<p className="person-note">{label('Toca a una persona para ver quién es, abrir su ficha o seguir el árbol desde ella.','Choose a person to see who they are, open their profile or follow the tree from them.')}</p>}<FamilyTree key={persona.id} persona={persona} claims={claims} locale={locale}/></section>
      {governs&&<section id="gobiernos" className="person-section"><h2>{label('Gobiernos y títulos','Governments and titles')}</h2><p className="person-note">{label('Años en que estuvo en vigor cada gobierno. Abre una fila para ver sus títulos, fechas y evidencia.','Years in which each government was in force. Open a row for its titles, dates and evidence.')}</p>
        {translated?reigns:<details className="public-original-content"><summary>Governments and titles · Spanish original</summary><div lang="es">{reigns}</div><p className="public-translation-note"><a href={persona.esPath}>Read the complete Spanish record →</a></p></details>}
      </section>}
      {persona.id==='FED2HOH'&&<section className="public-content-card">
        <h2>{label('Los títulos de Federico II en 1225','Frederick II’s titles in 1225')}</h2>
        <p>{label(
          'Federico era rey de Sicilia, rey de Romanos y emperador. En 1225, su matrimonio con Isabel de Brienne le dio un derecho a la corona de Jerusalén. La cronología del Atlas distingue ese derecho por matrimonio de sus otros títulos y registra los mandatos por año.',
          'Frederick was king of Sicily, king of the Romans and emperor. In 1225, his marriage to Isabella of Brienne gave him a claim to the crown of Jerusalem. The Atlas timeline distinguishes that claim by marriage from his other titles and records each term by year.'
        )}</p>
        <p><a href={`/${locale}?atlas=1&escena=europa&anio=1225&persona=FED2HOH`}>{label('Ver el mapa de 1225 con Federico II','See the map of 1225 with Frederick II')}</a> · <a href="https://www.deutsche-biographie.de/pnd118535765.html" target="_blank" rel="noreferrer">{label('Fuente sobre los títulos y el matrimonio','Source for the titles and marriage')}</a></p>
      </section>}
      <Institutions person={persona.id} en={en}/>
      {!!persona.eventos?.length&&<section id="acontecimientos" className="person-section"><h2>{label('Acontecimientos relacionados','Related events')}</h2><div className="person-events">{persona.eventos.map(item=><a key={item.p} href={item.p}>{item.imagen?<img src={item.imagen.src} width={item.imagen.width} height={item.imagen.height} alt="" loading="lazy" decoding="async"/>:<span className="person-event-blank" aria-hidden="true"/>}<small>{item.anio}</small><strong>{item.t}</strong></a>)}</div></section>}
      {!!persona.historias?.length&&<section id="historias" className="person-section"><h2>{label('Aparece en estos recorridos','Follow this person through history')}</h2><div className="public-story-grid">{persona.historias.map(h=><a key={h.id} className="public-story-card" href={h.path||rutaEntidad('historia',h.slug)}><span>{en&&!h.path?'Story · Spanish original':label('Historia','Story')}</span><h3>{h.titulo}</h3>{h.revisionPendiente&&<strong className="story-review-note">{en?'Needs review':'Pendiente de revisión'}</strong>}<p>{h.subtitulo}</p><b>{label('Comenzar','Start reading')}<ArrowRight size={13}/></b></a>)}</div></section>}
      <ProfileSources fuentes={persona.fuentes} persona={persona} claims={claims} sourcePath={sourcePath} locale={locale}/>
      <section className="person-section"><h2>{en?`More paths from ${persona.nombre}`:`Más caminos desde ${persona.nombre}`}</h2><div className="public-follow-grid">
        {/* 7.5.2 · A column without people is left out instead of showing an empty card. */}
        {[[Shield,label('Misma dinastía','Same dynasty'),persona.relacionadosDinastia||[]],[Users,label('En su época','In their lifetime'),persona.contemporaneos||[]]].filter(([,,people])=>people.length).map(([Icon,title,people])=><div key={title}><h3><Icon size={16}/>{title}</h3>{people.map(p=><PersonaMiniCard key={p.id} persona={p} compact locale={locale}/>)}</div>)}
      </div></section>
    </article>
  </main>;
}

// 14.5.0 · The facts of a life beside the biography, as a list with its sources and no card around it.
const TERRITORIES_SHOWN=6;
function KeyDetails({persona,claims,locale,dynasty}) {
  const en=locale==='en',label=(es,english)=>en?english:es;
  const birth=claims.find(c=>c.field==='Nacimiento'),death=claims.find(c=>c.field==='Fallecimiento');
  const date=claim=><>{formatClaimDate(claim,locale)} <EvidenceMark claim={claim} locale={locale}/><FactSource claim={claim} locale={locale}/></>;
  const territories=territoriosDe(persona),links=list=>list.map((r,i)=>{const path=profileEntityPath('territorio',r,locale);return <React.Fragment key={r}>{i>0&&' · '}<a href={path}>{profileLabel(persona,r)}{en&&path.startsWith('/es/')?' (ES)':''}</a></React.Fragment>;});
  const more=territories.length>TERRITORIES_SHOWN+2?territories.slice(TERRITORIES_SHOWN):[];
  const rows=[
    birth&&[label('Nacimiento','Birth'),date(birth)],
    death&&[label('Fallecimiento','Death'),date(death)],
    // The house and the title already open the profile.
    persona.dinastia&&!dynasty&&[label('Dinastía','Dynasty'),en?'No identified house':persona.dinastia],
    territories.length&&[label('Territorios','Territories'),more.length?<>{links(territories.slice(0,TERRITORIES_SHOWN))}<details><summary>{label(`Ver ${more.length} más`,`Show ${more.length} more`)}</summary>{links(more)}</details></>:links(territories)],
    persona.aliases?.length&&[label('Otros nombres','Other recorded names'),persona.aliases.join(' · ')],
  ].filter(Boolean);
  if(!rows.length)return null;
  return <section id="datos" className="person-facts" aria-label={label('Datos principales','Key details')}><dl>{rows.map(([term,value])=><div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl></section>;
}
// 14.2.0 · The sections of a long profile, one tap away, as dynasties and territories already have.
function SectionIndex({sections,en}) {
  return <nav className="public-person-nav" aria-label={en?'Profile sections':'Secciones de la ficha'}>{sections.map(([id,text])=><a key={id} href={`#${id}`}>{text}</a>)}</nav>;
}
// 8.5.1 · The source and passage behind a key date, written out beside it.
function FactSource({claim,locale='es'}) {
  const source=claim?.sources?.[0];
  if(!source?.url)return null;
  return <small className="public-fact-source">{locale==='en'?'Source':'Fuente'}: <a href={source.url} target="_blank" rel="noreferrer">{source.title}</a>{source.locator?` · ${source.locator}`:''}</small>;
}
// 8.5.1 · Verified identifiers in authority files and Wikidata (the same links as `sameAs`).
function AuthorityIds({persona,locale='es'}) {
  const links=authorityLinks(persona.identificadores);
  if(!links.length)return null;
  return <p className="public-authority-ids"><strong>{locale==='en'?'Authority records:':'Registros de autoridad:'}</strong> {links.map((link,i)=><React.Fragment key={link.key}>{i>0&&' · '}<a href={link.url} target="_blank" rel="noreferrer">{link.label} {link.id}</a></React.Fragment>)}</p>;
}
// 8.5.1 · Who reviewed the documented data of this profile, and when (the newest review of its claims).
function ReviewNote({persona,locale='es'}) {
  const date=reviewDate(persona.revision?.fecha,locale);
  if(!date)return null;
  const n=persona.revision.afirmaciones;
  return <p className="public-review-note">{locale==='en'?`Documented data reviewed by ${persona.revision.editor==='El Árbol de Europa'?'The Tree of Europe':persona.revision.editor}; latest review ${date} (${n} recorded ${n===1?'claim':'claims'}).`:`Datos documentados revisados por ${persona.revision.editor}; última revisión el ${date} (${n} ${n===1?'afirmación registrada':'afirmaciones registradas'}).`}</p>;
}
// V10 · One section for the sources of a profile: every reference once (context works and the ones
// cited for a precise claim), then the claims one by one with their passage and review.
// 14.5.0 · Each part opens on request, and every link stays in the HTML.
function ProfileSources({fuentes,persona,claims=[],sourcePath,locale='es'}) {
  const en=locale==='en',label=(es,english)=>en?english:es;
  const all=uniqueSources([...(fuentes||[]),...claims.flatMap(claim=>claim.sources.map(source=>({titulo:source.title,url:source.url})))]);
  const sourced=claims.filter(claim=>claim.sources.length).length;
  return <section id="fuentes" className="person-section person-sources"><h2>{label('Fuentes y evidencia','Sources and evidence')}</h2>
    <p className="person-note">{label(`${sourced} de ${claims.length} datos registrados tienen una fuente precisa.`,`${sourced} of ${claims.length} recorded claims have a precise source.`)} <a href={sourcePath}>{label('Consultar metodología y bibliografía completa','Sources and methodology')}</a>.</p>
    {!!all.length&&<details className="person-doc"><summary>{label('Obras y archivos consultados','Works and archives consulted')}<small>{all.length}</small></summary><SourceList fuentes={all}/></details>}
    <details className="person-doc" suppressHydrationWarning><summary>{label('Evidencia de cada dato','Evidence for each claim')}<small>{claims.length}</small></summary><EvidencePanel person={persona} locale={locale} embedded/></details>
    <div lang={en&&!persona.translationComplete?'es':undefined}><DocumentationNotes persona={persona} locale={en&&!persona.translationComplete?'es':locale}/></div>
    <AuthorityIds persona={persona} locale={locale}/>
    <ReviewNote persona={persona} locale={locale}/>
  </section>;
}
