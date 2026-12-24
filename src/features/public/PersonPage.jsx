import {uniqueSources} from '../../content/uniqueSources.js';
import Institutions from '../../components/Institutions.jsx';
// 6.3.2: la ficha de una persona vive en su propio módulo. Al hidratar una
// ficha estática solo se carga este código: las afirmaciones, el retrato y las
// etapas de gobierno llegan calculados en los datos de la página.
import {CLAIM_TEXTS_621} from '../english/claimTexts621.js';
import {governmentDateRange, governmentCalendarLabel} from '../../domain/time/governmentDates.js';
import {isNamedDynasty} from '../../data/dynastyNames.js';
import {profileLabel,profileNote,profileClaims,profileEntityPath} from '../english/profilePresentation.js';
import {displayedNickname} from '../../domain/people/personNaming.js';
import {territoriosDe, gobiernosDe} from '../../domain/genealogy/personAccessors.js';
import {entityMeta} from './publicMeta.js';
import CrownTimelineView, {staticCrownModel} from '../../components/CrownTimelineView.jsx';
import DocumentationNotes from '../../components/DocumentationNotes.jsx';
import EvidencePanel, {EvidenceMark} from '../../components/EvidencePanel.jsx';
import {formatClaimDate} from '../../evidence/claimFormat.js';
import {authorityLinks, reviewDate} from './authorityLinks.js';
import React, {useState, useEffect} from 'react';
import {SourcesCard, ReignsCarousel, REIGNS_CAROUSEL_FROM} from './ProfileLists.jsx';
import {Crown, Shield, ExternalLink, Users, ArrowRight} from 'lucide-react';
import {usePublicMeta, PublicLayout, Breadcrumbs, PersonaMiniCard, rutaEntidad, personaDates, BUILD_VERSION} from './publicShared.jsx';
import {etiquetaClaseGobierno} from '../../domain/people/personLabels.js';
import ReadingSkeleton from '../stories/ReadingSkeleton.jsx';
import {translatedEquivalent} from '../english/routes.js';
import {loadJsonAsset} from '../../utils/loadAsset.js';
import {gnonaiProfileUrl} from '../../content/gnonaiProfiles.js';
import LinkedText, {linkedParts} from './LinkedText.jsx';
import '../../styles/theme.css';
const GnonaiMark=()=><svg className="public-gnonai-mark" viewBox="0 0 64 64" width="30" height="30" aria-hidden="true"><defs><pattern id="gnonai-grid" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M8 0H0V8" fill="none" stroke="currentColor" strokeWidth=".6" opacity=".22"/></pattern></defs><rect x=".75" y=".75" width="62.5" height="62.5" rx="12" className="public-gnonai-tile"/><rect x=".75" y=".75" width="62.5" height="62.5" rx="12" fill="url(#gnonai-grid)"/><g transform="translate(6 6) scale(.8125)"><polyline points="47.6,16.4 21,12.9 10,32 21,51.1 47.6,47.6 54,34 36,34" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round"/><g className="public-gnonai-dots" stroke="currentColor" strokeWidth="3.2"><circle cx="21" cy="12.9" r="4.6"/><circle cx="10" cy="32" r="4.6"/><circle cx="21" cy="51.1" r="4.6"/><circle cx="47.6" cy="47.6" r="4.6"/><circle cx="54" cy="34" r="4.6"/></g><circle cx="47.6" cy="16.4" r="5.2" fill="currentColor"/><circle cx="36" cy="34" r="5.6" fill="#ffe55c" stroke="currentColor" strokeWidth="3.2"/></g></svg>;

function Portrait({ persona, locale = 'es' }) {
  // 6.3.2: the record brings its portrait with its responsive variants.
  const image = locale === 'en' && persona.portrait || persona.retrato;
  if (!image?.archivo) return null;
  const responsive = persona.retrato?.archivo === image.archivo && persona.retrato.responsive || {src: image.archivo};
  const objectPosition = image.encuadre || image.posicion || "50% 20%";
  const zoom = Number.isFinite(image.zoom) && image.zoom > 0 ? image.zoom : 1;
  return (
    <figure className="public-portrait">
      <div className="public-portrait-frame"><img {...responsive} alt={locale === 'en' ? `Portrait of ${persona.nombre}` : image.alt || `Retrato de ${persona.nombre}`} decoding="async" fetchPriority="high" style={{ objectPosition, transform: `scale(${zoom})`, transformOrigin: objectPosition }} /></div>
      <figcaption lang={locale === 'en' ? persona.translationComplete ? 'en' : 'es' : undefined}><strong>{image.tipo}</strong><span>{image.obra}</span><span>{image.autor}{image.fecha ? ` · ${image.fecha}` : ""}</span>{image.institucion && <span>{image.institucion}</span>}<small>{image.derechos}{image.fuenteUrl && <> · <a href={image.fuenteUrl} target="_blank" rel="noreferrer">{locale === 'en' ? 'Source' : 'Fuente'} <ExternalLink size={10} /></a></>}</small>{image.alternativas?.map(work=><details className="public-portrait-alternative" key={work.archivo}><summary>{locale==='en'?'Another portrait':'Otro retrato'}</summary><img src={work.archivo} alt={work.alt} loading="lazy" decoding="async"/><span>{work.obra}</span><span>{work.autor}{work.fecha?` · ${work.fecha}`:''}</span>{work.institucion&&<span>{work.institucion}</span>}<small>{work.derechos} · <a href={work.fuenteUrl} target="_blank" rel="noreferrer">{locale==='en'?'Source':'Fuente'} <ExternalLink size={10}/></a></small></details>)}</figcaption>
    </figure>
  );
}

const RELATIONS_SHOWN = 6;
function RelationList({ label, items, locale = 'es', claims = [], field }) {
  if (!items?.length) return null;
  const row = p => {
    const path = p.path || (locale === 'en' && translatedEquivalent(rutaEntidad('persona', p.slug), 'en')) || rutaEntidad('persona', p.slug);
    const claim = claims.find(c=>c.value===p.id && (field==='parents' ? ['Padre','Madre'].includes(c.field) : field==='partners' ? c.field==='Matrimonio o vínculo conyugal' : false));
    return <li key={p.id} className="public-relation-evidence"><a href={path}>
      <span className="public-relation-face" aria-hidden="true">{p.thumb ? <img src={p.thumb.src} srcSet={p.thumb.srcSet} sizes="40px" width="40" height="40" alt="" loading="lazy" decoding="async" style={{objectPosition:p.thumb.position}}/> : <Crown size={16}/>}</span>
      <span><strong>{p.nombre}{locale === 'en' && path.startsWith('/es/') ? ' · ES' : ''}</strong>{(Number.isFinite(p.nac) || Number.isFinite(p.muer)) && <small>{personaDates(p, locale)}</small>}</span>
    </a>{claim&&<EvidenceMark claim={claim} locale={locale}/>}</li>;
  };
  const rest = items.slice(RELATIONS_SHOWN);
  return <div className="public-relation-row"><h3>{label}{items.length>1&&<small> {items.length}</small>}</h3><ul>{items.slice(0, RELATIONS_SHOWN).map(row)}</ul>
    {!!rest.length && <details><summary>{locale === 'en' ? `Show ${rest.length} more` : `Ver ${rest.length} más`}</summary><ul>{rest.map(row)}</ul></details>}</div>;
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
  // 14.2.0: both editions open on the person's family, not on the 4,171 people of the whole tree.
  const atlasPath = `${profilePath}?atlas=1&familia=${encodeURIComponent(persona.id)}`;
  const peoplePath = en ? '/en/people' : '/es/personas';
  const sourcePath = en ? '/en/methodology' : '/es/fuentes';
  const biography=persona.biografiaExtensa?.length?persona.biografiaExtensa:[{titulo:label('Trayectoria','Life and career'),texto:(en?persona.biografia||persona.summary:persona.biografia||persona.resumen)||label('La documentación biográfica disponible es limitada.','The available biographical record is limited.')}];
  const biographyParts=linkedParts(biography.map(part=>part.texto),persona.enlacesBio);
  const claims=profileClaims(persona);
  const longBiography=biography.length>2;
  const sections=[['biografia',label('Biografía','Biography')],['datos',label('Datos','Key details')],['familia',label('Familia','Family')],['fuentes',label('Fuentes','Sources')],persona.eventos?.length&&['acontecimientos',label('Acontecimientos','Events')],persona.historias?.length&&['historias',label('Historias','Stories')]].filter(Boolean);
  const fact=field=>claims.find(claim=>claim.field===field);
  return <main className="public-main public-person-page">
    <Breadcrumbs locale={locale} items={[{label:label('Inicio','Home'),href:en?'/en':'/es'},{label:label('Personas','People'),href:peoplePath},{label:persona.nombre}]}/>
    <article>
      <header className="public-person-hero">
        <div className="public-person-hero-copy">
          <h1>{persona.nombre}</h1>
          {(!en || persona.translationComplete) && displayedNickname(persona) && <div className="public-person-nickname">«{displayedNickname(persona)}»</div>}
          <p>{en ? persona.summary||persona.resumen||'' : persona.resumen||persona.biografia||''}</p>
          <div className="public-person-badges"><span>{personaDates(persona,locale)}</span>{(en?persona.role:persona.titulo)&&<span>{en?persona.role:persona.titulo}</span>}{isNamedDynasty(persona.dinastia)&&<a href={profileEntityPath('dinastia',persona.dinastia,locale)}>{profileLabel(persona,persona.dinastia)}{en&&profileEntityPath('dinastia',persona.dinastia,locale).startsWith('/es/')?' · ES':''}</a>}</div>
          <div className="public-person-actions"><a className="public-primary" href={atlasPath} onClick={onExplore?e=>{e.preventDefault();onExplore();}:undefined}>{label('Abrir en el atlas interactivo','Explore this family in the Atlas')}<ArrowRight size={15}/></a>{gnonaiProfileUrl(persona.id)&&<a className="public-gnonai" href={gnonaiProfileUrl(persona.id)} target="_blank" rel="noopener" title={label('Abre su página en Gnonai, el atlas de ideas','Opens their page in Gnonai, the atlas of ideas')}><GnonaiMark/>{label('Perfil de pensamiento en Gnonai','Thought profile in Gnonai')}<ExternalLink size={14}/></a>}</div>
        </div>
        <Portrait persona={persona} locale={locale}/>
      </header>
      <SectionIndex sections={sections} en={en}/>
      {mapSlot}
      <div className={`public-person-body${longBiography?' has-side':''}`}>
      <section id="biografia" className="public-long-bio" aria-labelledby="public-long-bio-title"><h2 id="public-long-bio-title">{label('Vida de','Life of')} {persona.nombre}</h2>{biography.map((part,index)=><section key={part.titulo}><h3>{part.titulo}</h3><p><LinkedText parts={biographyParts[index]}/></p>{!!part.fuentes?.length&&<p className="public-long-bio-refs">{label('Referencias:','References:')} {uniqueSources(part.fuentes).map((f,i)=><React.Fragment key={f.url}>{i>0&&' · '}<a href={f.url} target="_blank" rel="noreferrer">{f.titulo}</a></React.Fragment>)}</p>}</section>)}</section>
      <div className="public-person-columns">
        <section id="datos" className="public-content-card"><h2>{label('Datos principales','Key details')}</h2>{fact('Nacimiento')&&<p><strong>{label('Nacimiento:','Birth:')}</strong> {formatClaimDate(fact('Nacimiento'),locale)} <EvidenceMark claim={fact('Nacimiento')} locale={locale}/><FactSource claim={fact('Nacimiento')} locale={locale}/></p>}{fact('Fallecimiento')&&<p><strong>{label('Fallecimiento:','Death:')}</strong> {formatClaimDate(fact('Fallecimiento'),locale)} <EvidenceMark claim={fact('Fallecimiento')} locale={locale}/><FactSource claim={fact('Fallecimiento')} locale={locale}/></p>}{(en?persona.role:persona.titulo)&&<p><strong>{label('Título:','Role:')}</strong> {en?persona.role:persona.titulo}</p>}{!!persona.aliases?.length&&<p><strong>{label('Otros nombres:','Other recorded names:')}</strong> {persona.aliases.join(' · ')}</p>}{persona.dinastia&&<p><strong>{label('Dinastía:','Dynasty:')}</strong> {isNamedDynasty(persona.dinastia)?<a href={profileEntityPath('dinastia',persona.dinastia,locale)}>{profileLabel(persona,persona.dinastia)}{en&&profileEntityPath('dinastia',persona.dinastia,locale).startsWith('/es/')?' · ES':''}</a>:<span>{en?'No identified house':persona.dinastia}</span>}</p>}{!!territoriosDe(persona).length&&<p><strong>{label('Territorios:','Territories:')}</strong> {territoriosDe(persona).map((r,i)=><React.Fragment key={r}>{i>0&&' · '}<a href={profileEntityPath('territorio',r,locale)}>{profileLabel(persona,r)}{en&&profileEntityPath('territorio',r,locale).startsWith('/es/')?' (ES)':''}</a></React.Fragment>)}</p>}<AuthorityIds persona={persona} locale={locale}/>{(!en||persona.translationComplete)&&<RecordedGovernments persona={persona} claims={claims} locale={locale}/>}</section>
        <section id="familia" className="public-content-card"><h2>{label('Familia','Family')}</h2><RelationList locale={locale} label={label('Padres','Parents')} items={persona.padres} claims={claims} field="parents"/><RelationList locale={locale} label={label(persona.conyuges?.length>1?'Cónyuges':'Cónyuge','Partners')} items={persona.conyuges} claims={claims} field="partners"/><RelationList locale={locale} label={label('Hijos/as','Children')} items={persona.hijos}/>{!persona.padres?.length&&!persona.conyuges?.length&&!persona.hijos?.length&&<p className="public-muted">{label('No hay relaciones directas cargadas para esta persona.','No direct relationships are recorded for this person.')}</p>}</section>
      </div>
      </div>
      {persona.id==='FED2HOH'&&<section className="public-content-card">
        <h2>{label('Los títulos de Federico II en 1225','Frederick II’s titles in 1225')}</h2>
        <p>{label(
          'Federico era rey de Sicilia, rey de Romanos y emperador. En 1225, su matrimonio con Isabel de Brienne le dio un derecho a la corona de Jerusalén. La cronología del Atlas distingue ese derecho por matrimonio de sus otros títulos y registra los mandatos por año.',
          'Frederick was king of Sicily, king of the Romans and emperor. In 1225, his marriage to Isabella of Brienne gave him a claim to the crown of Jerusalem. The Atlas timeline distinguishes that claim by marriage from his other titles and records each term by year.'
        )}</p>
        <p><a href={`/${locale}?atlas=1&escena=europa&anio=1225&persona=FED2HOH`}>{label('Ver el mapa de 1225 con Federico II','See the map of 1225 with Frederick II')}</a> · <a href="https://www.deutsche-biographie.de/pnd118535765.html" target="_blank" rel="noreferrer">{label('Fuente sobre los títulos y el matrimonio','Source for the titles and marriage')}</a></p>
      </section>}
      {en && !persona.translationComplete ? <details className="public-original-content"><summary>Governments and documentary notes · Spanish original</summary><div lang="es"><RecordedGovernments persona={persona}/><CrownTimelineView key={persona.id} persona={persona} model={staticCrownModel(persona.crownTimeline)} fuentes={persona.fuentes}/><DocumentationNotes persona={persona}/></div><p className="public-translation-note"><a href={persona.esPath}>Read the complete Spanish record →</a></p></details> : <><CrownTimelineView key={persona.id} persona={persona} model={staticCrownModel(persona.crownTimeline)} fuentes={persona.fuentes} locale={locale}/><DocumentationNotes persona={persona} locale={locale}/></>}
      <Institutions person={persona.id} en={en}/>
      <ProfileSources fuentes={persona.fuentes} claims={claims} sourcePath={sourcePath} locale={locale}>
        <EvidencePanel person={persona} locale={locale} embedded/>
        <ReviewNote persona={persona} locale={locale}/>
      </ProfileSources>
      {!!persona.eventos?.length&&<section id="acontecimientos" className="public-section public-person-section"><div className="public-section-heading"><div><h2>{label('Acontecimientos relacionados','Related events')}</h2></div></div><div className="public-event-list">{persona.eventos.map(item=><a key={item.p} className="public-event-chip" href={item.p}><small>{item.anio}</small>{item.t}<ArrowRight size={13}/></a>)}</div></section>}
      {!!persona.historias?.length&&<section id="historias" className="public-section public-person-section"><div className="public-section-heading"><div><h2>{label('Aparece en estos recorridos','Follow this person through history')}</h2></div></div><div className="public-story-grid">{persona.historias.map(h=><a key={h.id} className="public-story-card" href={h.path||rutaEntidad('historia',h.slug)}><span>{en&&!h.path?'Story · Spanish original':label('Historia','Story')}</span><h3>{h.titulo}</h3>{h.revisionPendiente&&<strong className="story-review-note">{en?'Needs review':'Pendiente de revisión'}</strong>}<p>{h.subtitulo}</p><b>{label('Comenzar','Start reading')}<ArrowRight size={13}/></b></a>)}</div></section>}
      <section className="public-section public-person-section"><div className="public-section-heading"><div><h2>{en?`More paths from ${persona.nombre}`:`Más caminos desde ${persona.nombre}`}</h2></div></div><div className="public-follow-grid">
        {/* 7.5.2 · A column without people is left out instead of showing an empty card. */}
        {[[Shield,label('Misma dinastía','Same dynasty'),persona.relacionadosDinastia||[]],[Users,label('En su época','In their lifetime'),persona.contemporaneos||[]]].filter(([,,people])=>people.length).map(([Icon,title,people])=><div key={title}><h3><Icon size={16}/>{title}</h3>{people.map(p=><PersonaMiniCard key={p.id} persona={p} compact locale={locale}/>)}</div>)}
      </div></section>
    </article>
  </main>;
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
function ProfileSources({fuentes,claims=[],sourcePath,locale='es',children}) {
  const en=locale==='en';
  const all=[...(fuentes||[]),...claims.flatMap(claim=>claim.sources.map(source=>({titulo:source.title,url:source.url})))];
  return <SourcesCard fuentes={all} id="fuentes" eyebrow={en?'Documentation':'Documentación'} title={en?'Sources and evidence':'Fuentes y evidencia'} note={en?'Each source appears once, in its original language. Below, every recorded claim with its precise source and review.':'Cada fuente aparece una vez, con su título original. Debajo, cada dato registrado con su fuente precisa y su revisión.'} linkHref={sourcePath} linkLabel={en?'Sources and methodology':'Consultar metodología y bibliografía completa'}>{children}</SourcesCard>;
}
function RecordedGovernments({persona,claims=[],locale='es'}) {
  const en=locale==='en';
  const gobiernos = gobiernosDe(persona);
  if(!gobiernos.length)return null;
  const title=en?'Recorded governments and reigns':'Gobiernos y reinados registrados';
  const rows=gobiernos.map((r,index)=>{const claim=claims.find(c=>c.field==='Gobierno'&&c.value.territorio===r.territorio&&c.interval.from===r.desde&&c.interval.to===r.hasta&&c.value.titulo===r.titulo);return <div key={`${r.territorio}-${r.desde}-${index}`}><span>{profileLabel(persona,r.titulo)} · {profileLabel(persona,r.territorio)|| (en?'Territory':'Territorio')} · {profileLabel(persona,etiquetaClaseGobierno(persona,r))} {claim&&<EvidenceMark claim={claim} locale={locale}/>}</span><b>{governmentDateRange(r,locale)}</b>{governmentCalendarLabel(r,locale)&&<small>{governmentCalendarLabel(r,locale)}</small>}{r.condicion&&<small>{profileLabel(persona,r.condicion)}</small>}{en&&r.nota&&<small>{(en&&CLAIM_TEXTS_621[r.nota])||profileNote(persona,r.nota)}</small>}</div>;});
  if(rows.length<=REIGNS_CAROUSEL_FROM)return <div className="public-reigns"><strong>{title}</strong>{rows}</div>;
  return <ReignsCarousel title={title} rows={rows} en={en}/>;
}
