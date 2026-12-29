import {useMemo, useRef, useState} from 'react';
import {EVENTOS_HISTORICOS} from '../../../data/historias.js';
import {TIMELINE_SCALES} from '../atlasModel.js';
import {buildTimelineRows} from '../timelineLayout.js';
import {TL_MIN, TL_MAX, inicioEvento, nivelTimelineEvento} from '../timelineUtils.js';
import {useVirtualRows} from '../useVirtualRows.js';
import {restoreWith} from './restoreState.js';

const NO_ROWS = [];

// The timeline: its scale, its lanes of people and its events.
export function useAtlasTimeline({savedSession, people, open, onScreen}) {
  const tlScrollRef = useRef(null), timelineListRef = useRef(null);
  const [timelineScaleIndex, setTimelineScaleIndex] = useState(Math.min(TIMELINE_SCALES.length - 1, savedSession?.timelineScaleIndex ?? 1));
  const [timelineMode, setTimelineMode] = useState(savedSession?.timelineMode ?? 'ambos');
  const [eventoSeleccionadoId, setEventoSeleccionadoId] = useState(savedSession?.eventoSeleccionadoId ?? null);
  const timelinePxPerYear = TIMELINE_SCALES[timelineScaleIndex];

  const todos = useMemo(() => EVENTOS_HISTORICOS.slice().sort((a, b) => inicioEvento(a) - inicioEvento(b) || a.titulo.localeCompare(b.titulo, 'es')), []);
  // Los hitos puramente narrativos de una Historia no forman parte de la cronología
  // general. Reaparecen automáticamente cuando ese paso de Historia está activo.
  const eventosOrdenados = useMemo(() => todos.filter(evento => nivelTimelineEvento(evento) !== 'historia' || evento.id === eventoSeleccionadoId), [todos, eventoSeleccionadoId]);

  // The lanes are packed only while the timeline is on screen.
  const showRows = open && onScreen && timelineMode !== 'eventos';
  const rows = useMemo(() => showRows ? buildTimelineRows(people, timelinePxPerYear) : NO_ROWS, [showRows, people, timelinePxPerYear]);
  const timelineVirtual = useVirtualRows(rows, tlScrollRef, timelineListRef, open);
  return {
    tlScrollRef, timelineListRef, timelineVirtual, timelineScaleIndex, setTimelineScaleIndex, timelineMode, setTimelineMode, timelinePxPerYear,
    timelineTrackWidth: Math.max(1180, Math.round((TL_MAX - TL_MIN) * timelinePxPerYear)),
    eventosOrdenados, eventoSeleccionado: todos.find(evento => evento.id === eventoSeleccionadoId) || null, setEventoSeleccionadoId,
    session: {timelineScaleIndex, timelineMode, eventoSeleccionadoId},
    restore: restoreWith({timelineScaleIndex: setTimelineScaleIndex, timelineMode: setTimelineMode, eventoSeleccionadoId: setEventoSeleccionadoId}),
  };
}
