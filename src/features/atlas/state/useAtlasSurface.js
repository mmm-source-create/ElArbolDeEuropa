import {useEffect, useState} from 'react';
import {BY_ID} from '../../../domain/genealogy/relations.js';
import {HISTORIAS} from '../../../data/historias.js';
import {viewsFromLocation} from '../atlasViews.js';
import {MOBILE_ATLAS_QUERY} from '../panelLayout.js';
import {useAtlasLayout} from '../useAtlasLayout.js';
import {restoreWith} from './restoreState.js';

const EUROPE_VIEW = {eventCategory: 'all', governmentQuery: '', governmentRegion: 'all', peopleLimit: 8};

function onEscape(action) {
  const listen = event => { if (event.key === 'Escape') action(); };
  document.addEventListener('keydown', listen);
  return () => document.removeEventListener('keydown', listen);
}

// What is on screen: Atlas or Europe, tree and map, side panels, full screen and the project window.
export function useAtlasSurface({savedSession, restorePanels, initialPanel}) {
  const [atlasScene, setAtlasScene] = useState(() => new URLSearchParams(window.location.search).get('escena') === 'europa' || initialPanel === 'europa' ? 'europa' : savedSession?.atlasScene || 'atlas');
  const [vistasActivas, setVistasActivas] = useState(() => savedSession?.vistasActivas
    ?? viewsFromLocation(window.location, {byId: BY_ID, stories: HISTORIAS, phone: window.matchMedia(MOBILE_ATLAS_QUERY).matches}));
  const {restoreAtlasLayout, ...layout} = useAtlasLayout(savedSession, restorePanels);
  const [europeView, setEuropeView] = useState(savedSession?.europeView || EUROPE_VIEW);
  const [modoTrabajo, setModoTrabajo] = useState(false);
  const [infoProyecto, setInfoProyecto] = useState(initialPanel === 'europa' ? null : initialPanel);

  useEffect(() => {
    if (!modoTrabajo) return undefined;
    document.body.classList.add('atlas-work-mode-active');
    const stop = onEscape(() => { if (!infoProyecto) setModoTrabajo(false); });
    return () => { document.body.classList.remove('atlas-work-mode-active'); stop(); };
  }, [modoTrabajo, infoProyecto]);
  useEffect(() => {
    if (!infoProyecto) return undefined;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const stop = onEscape(() => setInfoProyecto(null));
    return () => { document.body.style.overflow = anterior; stop(); };
  }, [infoProyecto]);

  const {arbol: mostrarArbol, mapa: mostrarMapa} = vistasActivas, {panelesVisibles} = layout;
  return {
    ...layout, atlasScene, setAtlasScene, vistasActivas, setVistasActivas, mostrarArbol, mostrarMapa,
    vistaPrincipal: mostrarArbol && mostrarMapa ? 'ambos' : mostrarArbol ? 'arbol' : 'mapa',
    mostrarFiltros: panelesVisibles.filtros, mostrarBiografia: panelesVisibles.biografia, mostrarCronologia: panelesVisibles.cronologia,
    europeView, updateEuropeView: patch => setEuropeView(value => ({...value, ...patch})),
    modoTrabajo, setModoTrabajo, infoProyecto, setInfoProyecto,
    session: {atlasScene, vistasActivas, panelesVisibles, europeView},
    restore: restoreWith({atlasScene: setAtlasScene, vistasActivas: setVistasActivas, panelesVisibles: restoreAtlasLayout, europeView: setEuropeView}),
  };
}
