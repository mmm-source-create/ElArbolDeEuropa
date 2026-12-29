(() => {
  const root = document.documentElement;
  const defaults = { theme: 'system', textSize: 'normal', motion: 'system', treeView: 'visual' };
  let preferences = defaults;
  try {
    const stored = JSON.parse(localStorage.getItem('eade.preferences.v1'));
    if (stored && typeof stored === 'object') preferences = { ...defaults, ...stored };
  } catch { /* Private browsing or malformed local settings use system defaults. */ }
  if (!['system', 'light', 'dark'].includes(preferences.theme)) preferences.theme = 'system';
  if (!['system', 'reduce'].includes(preferences.motion)) preferences.motion = 'system';
  const systemDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  const systemReduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  root.dataset.eadeTheme = preferences.theme === 'dark' || preferences.theme === 'system' && systemDark ? 'dark' : 'light';
  root.dataset.eadeTextSize = ['normal', 'large', 'larger'].includes(preferences.textSize) ? preferences.textSize : 'normal';
  root.dataset.eadeMotion = preferences.motion === 'reduce' || preferences.motion === 'system' && systemReduce ? 'reduce' : 'normal';
  root.dataset.eadeTreeView = preferences.treeView === 'list' ? 'list' : 'visual';
  // 7.9.0: a link that opens the Atlas (?atlas=1, or a panel of the home page)
  // is served the static page of its path. Hide that page until the application
  // replaces it, so the home page or a profile no longer flashes for an instant.
  // Out of the layout, its images are not downloaded either.
  try {
    const params = new URLSearchParams(location.search);
    // The indexes open in the reader's last view, as a list or a gallery, from the first paint.
    if ((params.get('vista') || localStorage.getItem('eade.catalog.view')) === 'list') root.dataset.eadeCatalog = 'list';
    // The stories open with the one being read, or with the filters of the address. The static page knows neither:
    // it keeps their place empty until the application fills it, instead of showing other stories first.
    if (/^\/(es\/historias|en\/stories)\/?$/.test(location.pathname)) {
      let progress = null;
      try { progress = JSON.parse(localStorage.getItem('eade.storyProgress.v1')); } catch { /* Nothing under way. */ }
      const reading = Object.values(progress || {}).some(story => Array.isArray(story?.read) && story.read.length);
      const filtered = ['coleccion', 'q', 'siglo', 'lectura', 'orden'].some(key => params.has(key));
      if (reading || filtered) {
        root.dataset.eadeStories = filtered ? 'filtered' : 'reading';
        // Never leave them hidden if the application fails to start.
        setTimeout(() => { delete root.dataset.eadeStories; }, 8000);
      }
    }
    // The statistics left the Atlas for a page of their own.
    if (['estadisticas', 'cobertura'].includes(params.get('panel'))) location.replace(/^\/en(\/|$)/.test(location.pathname) ? '/en/statistics' : '/es/estadisticas');
    const homePanel = /^\/(es|en)?\/?$/.test(location.pathname) && (params.has('panel') || params.has('persona'));
    if (params.get('atlas') === '1' || homePanel) {
      root.dataset.eadeBoot = 'atlas';
      const style = document.createElement('style');
      style.textContent = 'html[data-eade-boot="atlas"] #root{display:none}';
      document.head.appendChild(style);
      // Never leave the page hidden if the application fails to start.
      setTimeout(() => { delete root.dataset.eadeBoot; }, 8000);
    }
  } catch { /* An unreadable address keeps the page visible. */ }
})();
