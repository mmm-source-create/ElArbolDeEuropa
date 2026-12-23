import {useEffect, useState} from 'react';

// The site's theme (light or dark), followed while the page is open.
const read = () => (typeof document !== 'undefined' && document.documentElement.dataset.eadeTheme === 'dark' ? 'dark' : 'light');
export function useSiteTheme() {
  const [theme, setTheme] = useState('light');
  useEffect(() => {
    setTheme(read());
    if (typeof MutationObserver === 'undefined') return undefined;
    const observer = new MutationObserver(() => setTheme(read()));
    observer.observe(document.documentElement, {attributes: true, attributeFilter: ['data-eade-theme']});
    return () => observer.disconnect();
  }, []);
  return theme;
}
