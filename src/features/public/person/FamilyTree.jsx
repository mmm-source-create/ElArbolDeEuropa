// 14.5.0 · The small family tree of a profile: grandparents, parents, partners and the children of each
// couple. Every person is a link to their profile; with JavaScript a tap opens a short card first, from
// which the tree can be centred on that person without leaving the page.
import {scrollBehavior} from '../../../ui/motion.js';
import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {ArrowRight, Crown, GitBranch, Undo2, X} from 'lucide-react';
import {EvidenceMark} from '../../../components/EvidencePanel.jsx';
import {loadJsonAsset} from '../../../utils/loadAsset.js';
import {translatedEquivalent} from '../../english/routes.js';
import {profileLabel} from '../../english/profilePresentation.js';
import {lifeYears} from './lifeYears.js';
import {rutaEntidad, BUILD_VERSION} from '../publicShared.jsx';

const CHILDREN_SHOWN = 6;
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const personPath = (p, locale) => p.path || (locale === 'en' && translatedEquivalent(rutaEntidad('persona', p.slug), 'en')) || rutaEntidad('persona', p.slug);
const recordUrl = path => {
  const [, locale, , slug] = path.split('/');
  return `${locale === 'en' ? `/english-meta/person-${slug}` : `/personas-meta/${slug}`}.json?v=${encodeURIComponent(BUILD_VERSION)}`;
};
// The reference to the profile's own person, in the shape of the people around them.
const ownReference = (record, locale) => ({
  id: record.id, nombre: record.nombre, slug: record.slug, nac: record.nac, muer: record.muer, nacAprox: record.nacAprox, muerAprox: record.muerAprox,
  documentacion: record.documentacion, path: locale === 'en' ? record.path : undefined,
  thumb: record.retrato?.responsive ? {...record.retrato.responsive, position: record.retrato.encuadre || record.retrato.posicion || '50% 20%'} : null,
});

function Face({person, size}) {
  const {thumb} = person;
  return <span className="kin-face" aria-hidden="true">{thumb
    ? <img src={thumb.src} srcSet={thumb.srcSet} sizes={size} alt="" loading="lazy" decoding="async" style={{objectPosition: thumb.position}}/>
    : <Crown size={16}/>}</span>;
}

// Children under the parent they share; those whose other parent is not recorded close the list.
export function familyBranches(record) {
  const children = [...(record.hijos || [])].sort((a, b) => (a.nac ?? 9999) - (b.nac ?? 9999));
  const branch = (partner, married) => ({partner, married, children: children.filter(child => child.con === partner.id)});
  const branches = [...(record.conyuges || []).map(p => branch(p, true)), ...(record.otrasParejas || []).map(p => branch(p, false))];
  const known = new Set(branches.map(b => b.partner.id));
  const rest = children.filter(child => !known.has(child.con));
  return rest.length ? [...branches, {partner: null, married: false, children: rest}] : branches;
}

export default function FamilyTree({persona, claims = [], locale = 'es'}) {
  const en = locale === 'en', t = (es, english) => en ? english : es;
  const [record, setRecord] = useState(persona);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const box = useRef(null), card = useRef(null), opener = useRef(null), centre = useRef(null);
  const own = record === persona;
  const branches = useMemo(() => familyBranches(record), [record]);
  const parents = record.padres || [], grandparents = record.abuelos || [];

  const close = () => { setSelected(null); opener.current?.focus({preventScroll: true}); };
  useEffect(() => {
    if (!selected) return undefined;
    const outside = event => { if (!card.current?.contains(event.target) && !event.target.closest?.('.kin')) setSelected(null); };
    const key = event => { if (event.key === 'Escape') close(); };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', key); };
  }, [selected]);
  // The card opens under the person, inside the edges of the tree.
  useBrowserLayoutEffect(() => {
    if (!selected || !card.current || !box.current) return;
    const frame = box.current.getBoundingClientRect(), node = opener.current.getBoundingClientRect(), width = card.current.offsetWidth;
    const zoom = frame.width / box.current.offsetWidth || 1;
    const left = (node.left - frame.left + node.width / 2) / zoom - width / 2;
    card.current.style.left = `${Math.max(0, Math.min(left, box.current.offsetWidth - width))}px`;
    card.current.style.top = `${(node.bottom - frame.top) / zoom + 8}px`;
    card.current.focus({preventScroll: true});
    card.current.scrollIntoView?.({block: 'nearest'});
  }, [selected]);

  const select = (event, person) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
    event.preventDefault();
    opener.current = event.currentTarget;
    setSelected(person);
  };
  const centreOn = async person => {
    const path = personPath(person, locale);
    setLoading(true);
    try {
      const next = person.id === persona.id ? persona : await loadJsonAsset(recordUrl(path));
      if (!next.hijos) throw new Error('family');
      setRecord(next);
      setSelected(null);
      requestAnimationFrame(() => { centre.current?.focus({preventScroll: true}); box.current?.scrollIntoView?.({block: 'start', behavior: scrollBehavior()}); });
    } catch {
      window.location.assign(path);
    } finally {
      setLoading(false);
    }
  };

  const claimFor = person => own && claims.find(c => c.value === person.id && ['Padre', 'Madre', 'Matrimonio o vínculo conyugal'].includes(c.field));
  // The mark is written out only when the link is open to question: a settled one needs no label here.
  const node = (person, {wide = false, size = '64px'} = {}) => {
    const path = personPath(person, locale), claim = claimFor(person);
    return <a className={`kin${wide ? ' is-wide' : ''}`} href={path} onClick={event => select(event, person)} aria-haspopup="dialog">
      <Face person={person} size={size}/>
      <span className="kin-text"><strong>{person.nombre}{en && path.startsWith('/es/') ? ' · ES' : ''}</strong>
        {(Number.isFinite(person.nac) || Number.isFinite(person.muer)) && <small>{lifeYears(person, locale)}</small>}
        {claim && claim.certainty !== 'documented' && <EvidenceMark claim={claim} locale={locale}/>}</span>
    </a>;
  };
  const children = list => {
    const row = child => <li key={child.id}>{node(child, {wide: true, size: '44px'})}</li>;
    const rest = list.slice(CHILDREN_SHOWN);
    return <><ul className="kin-children">{list.slice(0, CHILDREN_SHOWN).map(row)}</ul>
      {!!rest.length && <details className="kin-more"><summary>{t(`Ver ${rest.length} más`, `Show ${rest.length} more`)}</summary><ul className="kin-children">{rest.map(row)}</ul></details>}</>;
  };
  const childCount = n => en ? `${n} ${n === 1 ? 'child' : 'children'}` : `${n} ${n === 1 ? 'hijo/a' : 'hijos/as'}`;
  const branchTitle = branch => branch.married ? t('Matrimonio', 'Marriage') : branch.partner ? t('Otra relación', 'Other relationship') : t('Otro progenitor sin registrar', 'Other parent not recorded');

  if (!parents.length && !branches.length && own) return <p className="public-muted">{t('No hay relaciones directas cargadas para esta persona.', 'No direct relationships are recorded for this person.')}</p>;
  const selectedPath = selected && personPath(selected, locale);
  return <div className="family-tree" ref={box} aria-busy={loading}>
    {!own && <p className="family-tree-here" role="status"><span>{t('Estás viendo la familia de', 'You are viewing the family of')} <a href={personPath(record, locale)}>{record.nombre}</a></span>
      <button type="button" onClick={() => centreOn(persona)}><Undo2 size={16} aria-hidden="true"/>{t('Volver a', 'Back to')} {persona.nombre}</button></p>}
    {!!parents.length && <div className={`kin-parents${parents.length > 1 ? ' is-pair' : ''}`} role="group" aria-label={t('Padres y abuelos', 'Parents and grandparents')}>
      {parents.map(parent => {
        const pair = grandparents.filter(p => p.de === parent.id);
        return <div className="kin-line" key={parent.id}>
          {!!pair.length && <div className={`kin-pair${pair.length > 1 ? ' is-pair' : ''}`}>{pair.map(p => <React.Fragment key={p.id}>{node(p, {size: '56px'})}</React.Fragment>)}</div>}
          {node(parent, {size: '80px'})}
        </div>;
      })}
    </div>}
    <div className="kin-centre" ref={centre} tabIndex={-1}><Face person={ownReference(record, locale)} size="112px"/><span className="kin-text"><strong>{record.nombre}</strong><small>{lifeYears(record, locale)}</small></span></div>
    {!!branches.length && <div className={`kin-branches${branches.length > 1 && branches.length < 6 ? ' is-forked' : ''}`} style={{'--branches': Math.min(branches.length, 5)}}>
      {branches.map(branch => <section className="kin-branch" key={branch.partner?.id || 'other'}>
        <h3>{branchTitle(branch)}{!!branch.children.length && <small>{childCount(branch.children.length)}</small>}</h3>
        {branch.partner && node(branch.partner, {wide: true, size: '56px'})}
        {!!branch.children.length && children(branch.children)}
      </section>)}
    </div>}
    {selected && <div className="kin-card" ref={card} role="dialog" aria-label={selected.nombre} tabIndex={-1}>
      <button className="kin-card-close" type="button" onClick={close} aria-label={t('Cerrar', 'Close')}><X size={16} aria-hidden="true"/></button>
      <Face person={selected} size="72px"/>
      <div><strong>{selected.nombre}</strong><small>{[lifeYears(selected, locale), en ? selected.dynasty : profileLabel(record, selected.dinastia)].filter(Boolean).join(' · ')}</small></div>
      {selected.resumen && <p>{selected.resumen}</p>}
      <div className="kin-card-actions"><a className="public-primary" href={selectedPath}>{t('Abrir su ficha', 'Open profile')}<ArrowRight size={16} aria-hidden="true"/></a>
        {!(en && selectedPath.startsWith('/es/')) && <button className="public-secondary" type="button" disabled={loading} onClick={() => centreOn(selected)}><GitBranch size={16} aria-hidden="true"/>{t('Ver su familia', 'View family')}</button>}</div>
    </div>}
  </div>;
}
