import {useEffect, useId, useLayoutEffect, useRef, useState} from 'react';
import {ArrowRight, Crown, Landmark, Shield, X} from 'lucide-react';
import {loadJsonAsset} from '../../utils/loadAsset.js';
import SITE_META from '../../generated/siteMeta.json' with {type: 'json'};
import {PREVIEW_DIR, previewFile} from './previewKey.js';
import './previews.css';

const cache = new Map();
export async function fetchPreview(path) {
  const clean = path.split(/[?#]/)[0], entries = await loadJsonAsset(`${PREVIEW_DIR}/${previewFile(clean)}.json?v=${encodeURIComponent(SITE_META.buildVersion)}`);
  cache.set(path, entries[clean] || null);
  return entries[clean] || null;
}
const ICONS = {person: Crown, dynasty: Shield, event: Landmark};
const OPEN = {person: ['Abrir su ficha', 'Open profile'], dynasty: ['Abrir la dinastía', 'Open the dynasty'], territory: ['Abrir el territorio', 'Open the territory'], event: ['Leer el acontecimiento', 'Read about the event']};

// The outline of a territory on the silhouette of Europe, as in the index of territories (TerritoryCatalog.jsx).
function Outline({map: [[x, y, width], path]}) {
  return <svg viewBox="0 0 120 90"><use href="/mapas/europa-silueta.svg#tierra" className="preview-land" transform={`scale(${(120 / width).toFixed(4)}) translate(${-x} ${-y})`}/><path d={path} className="preview-area" fillRule="evenodd"/></svg>;
}

function Content({item, kin, id}) {
  const Icon = ICONS[item.t], facts = [item.y, item.h].filter(Boolean).join(' · ');
  // The tie with the subject of the page comes first; without one, whose child they were.
  const family = kin || item.f;
  return <>
    {(Icon || item.m) && <span className={`preview-picture is-${item.t}${item.a ? ' is-arms' : ''}`} aria-hidden="true">{item.i ? <img src={item.i} alt="" decoding="async" style={{objectPosition: item.o || '50% 20%'}}/> : item.m ? <Outline map={item.m}/> : <Icon size={28} strokeWidth={1.4}/>}</span>}
    <span className="preview-text">
      <strong id={id}>{item.n}</strong>
      {facts && <span className="preview-facts">{facts}</span>}
      {item.r && <span className="preview-facts">{item.r}</span>}
      {family && <span className="preview-kin">{family}</span>}
    </span>
    {item.s && <span className="preview-summary">{item.s}</span>}
  </>;
}

export default function PreviewCard({link, mode, point, path, kin, text, locale, close}) {
  const [loaded, setLoaded] = useState(() => ({path, item: cache.get(path)}));
  const item = loaded.path === path ? loaded.item : cache.get(path);
  useEffect(() => {
    if (cache.has(path)) { setLoaded({path, item: cache.get(path)}); return undefined; }
    let cancelled = false;
    fetchPreview(path).then(found => { if (!cancelled) setLoaded({path, item: found}); }).catch(() => { if (!cancelled) setLoaded({path, item: null}); });
    return () => { cancelled = true; };
  }, [path]);
  // Without a short record, the finger does what it always did: open the page.
  useEffect(() => { if (mode === 'sheet' && item === null) { close(); window.location.assign(path); } }, [mode, item, path]); // eslint-disable-line react-hooks/exhaustive-deps
  if (mode === 'sheet') return item === null ? null : <Sheet {...{item, kin, path, text, locale, close, link}}/>;
  return item ? <Card {...{item, kin, path, link, point}}/> : null;
}

function Card({item, kin, path, link, point}) {
  const box = useRef(null), id = useId();
  useLayoutEffect(() => {
    // A name can break between two lines: the card goes with the piece under the pointer.
    const pieces = [...link.getClientRects()], card = box.current, gap = 8, edge = 12;
    const piece = point && pieces.find(r => point.y >= r.top - 2 && point.y <= r.bottom + 2 && point.x >= r.left - 2 && point.x <= r.right + 2) || pieces[0];
    if (!piece) return;
    const width = card.offsetWidth, height = card.offsetHeight, view = document.documentElement.clientWidth;
    const below = window.innerHeight - piece.bottom - gap - edge, above = piece.top - gap - edge;
    const up = below < height && above > below;
    card.dataset.side = up ? 'up' : 'down';
    card.style.left = `${Math.max(edge, Math.min(piece.left, view - width - edge)) + window.scrollX}px`;
    card.style.top = `${(up ? piece.top - gap - height : piece.bottom + gap) + window.scrollY}px`;
  }, [link, point, item]);
  useEffect(() => {
    const before = link.getAttribute('aria-describedby');
    link.setAttribute('aria-describedby', id);
    return () => { if (before) link.setAttribute('aria-describedby', before); else link.removeAttribute('aria-describedby'); };
  }, [link, id]);
  // The whole card opens the page, as the name does. The keyboard already has the name.
  return <div className="name-preview" ref={box} id={id} role="tooltip"><a href={path} tabIndex={-1}><Content item={item} kin={kin}/></a></div>;
}

function Sheet({item, kin, path, text, locale, close, link}) {
  const dialog = useRef(null), id = useId(), en = locale === 'en' ? 1 : 0;
  useEffect(() => {
    const box = dialog.current;
    if (!box.open) box.showModal();
    return () => { box.close(); link.focus?.({preventScroll: true}); };
  }, [link]);
  return <dialog className="name-sheet" ref={dialog} aria-labelledby={id} onClose={close} onCancel={event => { event.preventDefault(); close(); }} onClick={event => { if (event.target === dialog.current) close(); }}>
    <div className="name-sheet-box">
      <button type="button" className="name-sheet-close" aria-label={['Cerrar', 'Close'][en]} onClick={close}><X size={20} strokeWidth={1.65} aria-hidden="true"/></button>
      <div className="name-sheet-content" aria-busy={!item}>{item ? <Content item={item} kin={kin} id={id}/> : <><span className="preview-picture" aria-hidden="true"/><span className="preview-text"><strong id={id}>{text}</strong><span className="preview-facts" role="status">{['Cargando…', 'Loading…'][en]}</span></span></>}</div>
      <div className="name-sheet-actions"><a href={path}>{(OPEN[item?.t] || ['Abrir la página', 'Open the page'])[en]}<ArrowRight size={16} aria-hidden="true"/></a><button type="button" onClick={close}>{['Seguir leyendo', 'Keep reading'][en]}</button></div>
    </div>
  </dialog>;
}
