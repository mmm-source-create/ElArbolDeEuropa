// 6.4.0 · Precomputes what the common map paints in every cell, 1200–1800.
// The atlas loads it instead of recomputing the panorama for each year.
import {currentCommonMapTimeline} from '../lib/common-map.mjs';

const force = process.argv.includes('--force');
const started = Date.now();
const {timeline, reused} = await currentCommonMapTimeline({force,
  onYear: year => { if (year % 100 === 0) console.log(`Mapa común: ${year}`); }});
const runs = Object.values(timeline.cells).reduce((sum, cell) => sum + cell.length, 0);
console.log(`Mapa común ${reused ? 'reutilizado' : `calculado en ${Math.round((Date.now() - started) / 1000)} s`}: `
  + `${Object.keys(timeline.cells).length} celdas, ${runs} tramos, ${timeline.signatures.length} aspectos distintos.`);
