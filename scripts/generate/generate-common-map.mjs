// 6.4.0 · Precomputes what the common map paints in every cell, 1200–1815.
// The atlas loads it instead of recomputing the panorama for each year.
import {currentCommonMapTimeline, currentCommonMapDays} from '../lib/common-map.mjs';

const force = process.argv.includes('--force');
const started = Date.now();
const {timeline, reused} = await currentCommonMapTimeline({force,
  onYear: year => { if (year % 100 === 0) console.log(`Mapa común: ${year}`); }});
const runs = Object.values(timeline.cells).reduce((sum, cell) => sum + cell.length, 0);
console.log(`Mapa común ${reused ? 'reutilizado' : `calculado en ${Math.round((Date.now() - started) / 1000)} s`}: `
  + `${Object.keys(timeline.cells).length} celdas, ${runs} tramos, ${timeline.signatures.length} aspectos distintos.`);

// 6.11.0 · 1789–1815 by change points (one map per day on which it can change).
const startedDays = Date.now();
const {days, reused: daysReused} = await currentCommonMapDays({force});
const dayRuns = Object.values(days.cells).reduce((sum, cell) => sum + cell.length, 0);
console.log(`Mapa por puntos de cambio ${daysReused ? 'reutilizado' : `calculado en ${Math.round((Date.now() - startedDays) / 1000)} s`}: `
  + `${days.points.length} puntos de ${days.range.from} a ${days.range.through}, ${dayRuns} tramos, ${days.imprecise.length} traspasos con días imprecisos.`);
