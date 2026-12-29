import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {PERSONAS} from '../../../data/personas.js';
import {estaVivaEn} from '../../../domain/genealogy/relations.js';
import {reinadosActivos} from '../../../domain/government/reigns.js';
import {parseMonth, monthYear, isMonthlyYear, stepAtlasDate, MONTHLY_FROM} from '../../../domain/time/atlasDate.js';
import {civilRange, personaEnDia} from '../../../domain/time/dayModel.js';
import {fueraDeVidaEnDia} from '../../../domain/time/monthChronology.js';
import {TL_MIN, ANIO_GLOBAL_MAX} from '../timelineUtils.js';

export function clampYear(value) {
  const year = Number(value);
  return Number.isFinite(year) ? Math.max(TL_MIN, Math.min(ANIO_GLOBAL_MAX, Math.round(year))) : null;
}

// 7.16.0: the player goes by years until 1788 and by months from January 1789 to December 1815,
// in the Atlas as in Europa.
export function nextPlayedDate({year, month}) {
  const base = Number.isFinite(year) ? year : TL_MIN;
  const next = isMonthlyYear(base) || base + 1 === MONTHLY_FROM
    ? stepAtlasDate({year: base, month: month || (isMonthlyYear(base) ? `${base}-01` : null)}, 1, {min: TL_MIN, max: ANIO_GLOBAL_MAX})
    : {year: Math.min(ANIO_GLOBAL_MAX, base + 1), month: null};
  return {...next, done: next.year >= ANIO_GLOBAL_MAX && (!isMonthlyYear(next.year) || next.month === `${ANIO_GLOBAL_MAX}-12`)};
}

function yearFromLocation(initialPanel) {
  const params = new URLSearchParams(window.location.search);
  // 7.0.0: a link with only `fecha` opens the year of that month.
  const value = params.get('anio') || parseMonth(params.get('fecha'))?.slice(0, 4);
  const year = value ? Number(value) : null;
  if (Number.isInteger(year) && year >= 0 && year <= 3000) return year;
  return initialPanel === 'europa' || params.get('escena') === 'europa' ? 1500 : null;
}

// The year (and, in 1789–1815, the month) of the whole Atlas: chosen, written or played, and who lived and ruled then.
export function useAtlasDate({savedSession, initialPanel}) {
  const [anioGlobal, setAnioGlobal] = useState(() => savedSession?.anioGlobal ?? yearFromLocation(initialPanel));
  const [anioInput, setAnioInput] = useState(anioGlobal != null ? String(anioGlobal) : '');
  // 7.0.0: the month of 1789–1815 shown by Europa (YYYY-MM); null shows December.
  const [fechaMes, setFechaMes] = useState(() => {
    const month = savedSession?.anioGlobal != null ? parseMonth(savedSession.fechaMes) : parseMonth(new URLSearchParams(window.location.search).get('fecha'));
    return month && monthYear(month) === anioGlobal ? month : null;
  });
  const [reproduciendoHistoria, setReproduciendoHistoria] = useState(false);
  // A month belongs to its year: choosing another year forgets it.
  useEffect(() => { if (fechaMes && monthYear(fechaMes) !== anioGlobal) setFechaMes(null); }, [anioGlobal, fechaMes]);

  const showYear = useCallback(year => {
    setAnioGlobal(year);
    setAnioInput(Number.isFinite(year) ? String(year) : '');
  }, []);
  const stopPlaying = useCallback(() => setReproduciendoHistoria(false), []);
  const cambiarFechaAtlas = useCallback(({year, month}) => {
    stopPlaying();
    showYear(year);
    setFechaMes(month && monthYear(month) === year ? month : null);
  }, [showYear, stopPlaying]);
  const actualizarAnioDesdeRango = useCallback(value => {
    const year = clampYear(value);
    if (!Number.isFinite(year)) return;
    stopPlaying();
    showYear(year);
  }, [showYear, stopPlaying]);
  const restablecerAnio = useCallback(() => { stopPlaying(); showYear(null); }, [showYear, stopPlaying]);
  const confirmarAnioEscrito = useCallback(() => {
    stopPlaying();
    const text = anioInput.trim(), year = text ? clampYear(text) : null;
    // What is not a year leaves the one there was.
    showYear(text && !Number.isFinite(year) ? anioGlobal : year);
  }, [anioGlobal, anioInput, showYear, stopPlaying]);
  const alternarReproduccionHistoria = useCallback(() => {
    if (!reproduciendoHistoria && (!Number.isFinite(anioGlobal) || anioGlobal >= ANIO_GLOBAL_MAX && (!fechaMes || fechaMes === `${ANIO_GLOBAL_MAX}-12`))) {
      showYear(TL_MIN);
      setFechaMes(null);
    }
    setReproduciendoHistoria(playing => !playing);
  }, [anioGlobal, fechaMes, reproduciendoHistoria, showYear]);

  const current = useRef({year: anioGlobal, month: fechaMes});
  useEffect(() => { current.current = {year: anioGlobal, month: fechaMes}; }, [anioGlobal, fechaMes]);
  useEffect(() => {
    if (!reproduciendoHistoria) return undefined;
    let timer = null;
    const tick = () => {
      const {done, ...next} = nextPlayedDate(current.current);
      current.current = next;
      showYear(next.year);
      setFechaMes(next.month);
      if (done) { setReproduciendoHistoria(false); return; }
      timer = window.setTimeout(tick, isMonthlyYear(next.year) ? 300 : 500);
    };
    timer = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timer);
  }, [reproduciendoHistoria, showYear]);

  // 7.16.0: inside 1789–1815 a chosen month decides who is alive and who rules (its last day).
  const day = useMemo(() => fechaMes && monthYear(fechaMes) === anioGlobal ? civilRange(fechaMes).last : null, [fechaMes, anioGlobal]);
  const personasVivasEnAnio = useMemo(() => Number.isFinite(anioGlobal)
    ? PERSONAS.filter(persona => estaVivaEn(persona, anioGlobal) && !fueraDeVidaEnDia(persona, day)) : [], [anioGlobal, day]);
  const gobernantesActivosEnAnio = useMemo(() => Number.isFinite(anioGlobal)
    ? PERSONAS.filter(persona => reinadosActivos(personaEnDia(persona, day), anioGlobal, {soloEfectivos: true}).length > 0) : [], [anioGlobal, day]);
  const vivasEnFechaSet = useMemo(() => new Set(personasVivasEnAnio.map(p => p.id)), [personasVivasEnAnio]);
  const gobernandoEnFechaSet = useMemo(() => new Set(gobernantesActivosEnAnio.map(p => p.id)), [gobernantesActivosEnAnio]);

  return {
    anioGlobal, anioInput, setAnioInput, fechaMes, setFechaMes, showYear, stopPlaying,
    reproduciendoHistoria, setReproduciendoHistoria, cambiarFechaAtlas, actualizarAnioDesdeRango, confirmarAnioEscrito, restablecerAnio, alternarReproduccionHistoria,
    personasVivasEnAnio, gobernantesActivosEnAnio, vivasEnFechaSet, gobernandoEnFechaSet,
    session: {anioGlobal, fechaMes},
    restore: session => {
      if (session.anioGlobal !== undefined) showYear(session.anioGlobal);
      if (session.fechaMes !== undefined) setFechaMes(session.fechaMes);
    },
  };
}
