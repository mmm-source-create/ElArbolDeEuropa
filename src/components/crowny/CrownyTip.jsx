import {useEffect, useState} from 'react';
import {X} from 'lucide-react';
import Crowny from './Crowny.jsx';
import {browserStorage, closeTip, isTipClosed} from './closedTips.js';

// One-off help with Crowny. Once closed it does not come back in this browser.
export default function CrownyTip({id, pose, title, children, locale = 'es'}) {
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(!isTipClosed(browserStorage(), id)); }, [id]);
  if (!open) return null;
  return <aside className="crowny-tip" aria-label={title}>
    <Crowny pose={pose} size={72}/>
    <div><strong>{title}</strong><p>{children}</p></div>
    <button type="button" aria-label={locale === 'en' ? 'Close this tip' : 'Cerrar esta ayuda'} onClick={() => { closeTip(browserStorage(), id); setOpen(false); }}><X size={16} aria-hidden="true"/></button>
  </aside>;
}
