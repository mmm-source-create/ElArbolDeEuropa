// V17 · «Compartir»: a preview of the card in three shapes, to share, save or copy its link. The drawing code and the
// portraits are only fetched when the reader opens it.
import React, {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {Download, Link as LinkIcon, Share2, X} from 'lucide-react';
import SegmentedControl from '../../ui/SegmentedControl.jsx';
import './shareCard.css';

// `card` is the card, or a function that makes it when the window opens.
export default function ShareCard({card, url, locale = 'es', className = 'share-card-open', label}) {
  const en = locale === 'en', tr = (es, english) => en ? english : es;
  const dialog = useRef(null), canvas = useRef(null);
  const [open, setOpen] = useState(false), [format, setFormat] = useState('post'), [status, setStatus] = useState(''), [ready, setReady] = useState(false), [shown, setShown] = useState(typeof card === 'function' ? null : card);
  useEffect(() => { if (open && !dialog.current.open) dialog.current.showModal(); }, [open]);
  useEffect(() => {
    if (!open) return;
    let current = true;
    setReady(false); setStatus('');
    // Drawn apart and copied, so that a slow portrait never paints over a newer card.
    import('./connectionCard.js').then(async ({drawConnectionCard}) => {
      const ready = typeof card === 'function' ? await card() : card;
      if (current) setShown(ready);
      return drawConnectionCard(document.createElement('canvas'), {...ready, locale}, format);
    }).then(drawn => {
      if (!current || !canvas.current) return;
      canvas.current.width = drawn.width; canvas.current.height = drawn.height;
      canvas.current.getContext('2d').drawImage(drawn, 0, 0); setReady(true);
    }).catch(() => current && setStatus(tr('No se pudo preparar la imagen.', 'The image could not be prepared.')));
    return () => { current = false; };
  }, [open, format, card, locale]);
  const link = () => new URL(url, window.location.origin).href;
  const file = async () => new File([await new Promise((resolve, reject) => canvas.current.toBlob(blob => blob ? resolve(blob) : reject(new Error('png')), 'image/png'))], `${shown?.archivo || 'arbol-de-europa'}.png`, {type: 'image/png'});
  const save = async () => {
    const image = await file(), href = URL.createObjectURL(image), a = document.createElement('a');
    a.href = href; a.download = image.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(href), 1000);
    setStatus(tr('Imagen guardada', 'Image saved'));
  };
  const share = async () => {
    try {
      const image = await file();
      if (navigator.canShare?.({files: [image]})) await navigator.share({files: [image], text: `${shown.title} ${link()}`});
      else await save();
    } catch (error) { if (error?.name !== 'AbortError') setStatus(tr('No se pudo compartir. Puedes guardar la imagen.', 'It could not be shared. You can save the image.')); }
  };
  const copy = async () => { try { await navigator.clipboard.writeText(link()); setStatus(tr('Enlace copiado', 'Link copied')); } catch { setStatus(link()); } };
  const formats = [['post', tr('Publicación', 'Post')], ['story', tr('Historia', 'Story')], ['wide', tr('Horizontal', 'Landscape')]].map(([value, text]) => ({value, label: text}));
  return <>
    <button type="button" className={className} onClick={() => setOpen(true)}><Share2 size={16} aria-hidden="true"/>{label || tr('Compartir', 'Share')}</button>
    {open && createPortal(<dialog className="share-card" ref={dialog} aria-label={tr('Compartir como imagen', 'Share as an image')} onClose={() => setOpen(false)} onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div>
        <header><h2>{tr('Compartir como imagen', 'Share as an image')}</h2><button type="button" aria-label={tr('Cerrar', 'Close')} onClick={() => dialog.current.close()}><X size={20} aria-hidden="true"/></button></header>
        <SegmentedControl options={formats} value={format} onChange={setFormat} label={tr('Formato de la imagen', 'Image format')}/>
        <div className="share-card-preview" data-format={format} aria-busy={!ready}><canvas ref={canvas} role="img" aria-label={shown ? `${shown.title} ${shown.answer}` : undefined}/></div>
        <footer>
          <button type="button" className="is-main" disabled={!ready} onClick={share}><Share2 size={16} aria-hidden="true"/>{tr('Compartir', 'Share')}</button>
          <button type="button" disabled={!ready} onClick={save}><Download size={16} aria-hidden="true"/>{tr('Guardar', 'Save')}</button>
          <button type="button" onClick={copy}><LinkIcon size={16} aria-hidden="true"/>{tr('Copiar enlace', 'Copy link')}</button>
          <p role="status">{status}</p>
        </footer>
      </div>
    </dialog>, document.body)}
  </>;
}
