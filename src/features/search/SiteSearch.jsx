// V17 · The search of the whole site: a button in the header and ⌘K or Ctrl K on any page. The window and its index
// are downloaded the first time it opens, so a page weighs the same without it.
import {lazy, Suspense, useEffect, useState} from 'react';
import {createPortal} from 'react-dom';
import {Search} from 'lucide-react';

const load = () => import('./SearchDialog.jsx');
const SearchDialog = lazy(load);

export default function SiteSearch({locale = 'es', button = true}) {
  const en = locale === 'en', label = en ? 'Search' : 'Buscar';
  const [open, setOpen] = useState(false), [keys, setKeys] = useState('');
  useEffect(() => {
    if (window.matchMedia?.('(hover: hover)').matches) setKeys(/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K');
    const onKey = event => {
      if (event.key?.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey || event.isComposing) return;
      // The browser uses these keys for its own bar.
      event.preventDefault();
      setOpen(value => value || !document.querySelector('dialog[open]'));
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  return <>
    {button && <button type="button" className="site-search-button" aria-haspopup="dialog" aria-label={en ? 'Search the whole site' : 'Buscar en toda la web'} title={keys ? `${label} (${keys})` : label}
      aria-keyshortcuts="Meta+K Control+K" onPointerEnter={load} onFocus={load} onClick={() => setOpen(true)}>
      <Search size={20} strokeWidth={1.65} aria-hidden="true"/><span>{label}</span>{keys && <kbd>{keys}</kbd>}
    </button>}
    {/* Outside the header, whose blur would hold the window inside it. */}
    {open && createPortal(<Suspense fallback={null}><SearchDialog locale={locale} close={() => setOpen(false)}/></Suspense>, document.body)}
  </>;
}
