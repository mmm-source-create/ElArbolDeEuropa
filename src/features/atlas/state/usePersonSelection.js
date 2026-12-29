import {useState} from 'react';
import {BY_ID} from '../../../domain/genealogy/relations.js';
import {rutaEntidadLocalizada, slugPersonaPorLocale} from '../atlasRoutes.js';
import {writeAtlasIds} from '../progressiveAtlas.js';
import {restoreWith} from './restoreState.js';

const HISTORY_LIMIT = 60;
export function withVisited(history, id) {
  if (history.ids[history.index] === id) return history;
  const ids = [...history.ids.slice(0, history.index + 1), id].slice(-HISTORY_LIMIT);
  return {ids, index: ids.length - 1};
}
const NO_HISTORY = {ids: [], index: -1};

// The chosen person, the one under the pointer and the people read before.
export function usePersonSelection({savedSession}) {
  const [seleccion, setSeleccion] = useState(() => BY_ID[savedSession?.selectedId]
    || BY_ID[new URLSearchParams(window.location.search).get('persona')] || null);
  const [hovered, setHovered] = useState(null);
  const [personHistory, setPersonHistory] = useState(savedSession?.personHistory ?? NO_HISTORY);
  const show = id => { setHovered(null); setSeleccion(BY_ID[id] || null); };
  return {
    seleccion, setSeleccion, hovered, setHovered, personHistory, setPersonHistory, show,
    // The profile stays on the chosen person: a pointer crossing the tree only lights up the family lines.
    personaBio: seleccion || (hovered ? BY_ID[hovered] : null),
    focusId: hovered || seleccion?.id || null,
    session: {selectedId: seleccion?.id || null, personHistory},
    restore: restoreWith({selectedId: show, personHistory: setPersonHistory}),
  };
}

// Choosing people: the profile, the address, the history of the reader and the place of the tree and the timeline.
export function usePersonNavigation({selection, scope, surface, date, viewport, historiaActiva, locale, setFeedback, historyPopRef}) {
  const {seleccion, personHistory, setHovered, setSeleccion, setPersonHistory} = selection;

  const writePersonUrl = (persona, {reemplazar, quitarPanorama}) => {
    if (historyPopRef.current) return;
    const slug = slugPersonaPorLocale(persona, locale);
    if (!slug) return;
    const url = new URL(window.location.href);
    if (historiaActiva) url.searchParams.set('persona', persona.id);
    else { url.pathname = rutaEntidadLocalizada(locale, 'persona', slug); url.searchParams.delete('persona'); }
    if (quitarPanorama) { url.searchParams.delete('escena'); if (url.searchParams.get('panel') === 'europa') url.searchParams.delete('panel'); }
    url.searchParams.set('atlas', '1');
    if (Number.isInteger(date.anioGlobal)) url.searchParams.set('anio', String(date.anioGlobal)); else url.searchParams.delete('anio');
    writeAtlasIds(url, scope.atlasIds);
    const destino = `${url.pathname}${url.search}${url.hash}`;
    if (destino === `${window.location.pathname}${window.location.search}${window.location.hash}`) return;
    window.history[reemplazar ? 'replaceState' : 'pushState']({eade: 'persona', id: persona.id}, '', destino);
  };

  const seleccionarPersonaPorId = (id, {registrar = true, reemplazarUrl = false, centrar = true, abrirAtlas = false} = {}) => {
    const persona = BY_ID[id];
    if (!persona) return;
    selection.show(id);
    setFeedback(null);
    if (abrirAtlas) {
      surface.setAtlasScene('atlas');
      date.stopPlaying();
      requestAnimationFrame(() => {
        window.scrollTo({top: 0, behavior: 'instant'});
        document.querySelector('.atlas-scene-switch button[aria-pressed="true"]')?.focus({preventScroll: true});
      });
    }
    if (registrar) setPersonHistory(history => withVisited(history, id));
    writePersonUrl(persona, {reemplazar: reemplazarUrl, quitarPanorama: abrirAtlas});
    if (centrar) { viewport.centerOn(id); viewport.centerOnTimeline(id); }
  };

  const navegarHistorialPersona = delta => {
    const index = Math.max(0, Math.min(personHistory.ids.length - 1, personHistory.index + delta)), id = personHistory.ids[index];
    if (index === personHistory.index || !BY_ID[id]) return;
    setPersonHistory(history => ({...history, index}));
    seleccionarPersonaPorId(id, {registrar: false, reemplazarUrl: true});
  };
  const centrarSeleccion = () => {
    if (!seleccion?.id) return;
    setHovered(null);
    viewport.centerOn(seleccion.id);
    viewport.centerOnTimeline(seleccion.id);
  };
  const cerrarSeleccion = () => {
    setHovered(null);
    setSeleccion(null);
    const url = new URL(window.location.href);
    url.pathname = locale === 'en' ? '/en/' : '/es/';
    url.searchParams.delete('persona');
    writeAtlasIds(url, scope.atlasIds);
    window.history.pushState({eade: 'atlas'}, '', `${url.pathname}${url.search}${url.hash}`);
  };
  return {seleccionarPersonaPorId, navegarHistorialPersona, centrarSeleccion, cerrarSeleccion};
}
