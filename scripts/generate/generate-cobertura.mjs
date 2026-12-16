// 9.4 · Panel de cobertura.
// Mide en cada build qué le falta a la base: fichas sin padres, sin retrato o
// sin ninguna fecha documentada con fuente, por casa y por siglo, y territorios
// que el mapa pinta durante muchos años con cero, uno o dos gobernantes. Sirve
// para elegir los siguientes lotes de contenido con datos y no a ojo.
//
// Escribe public/interno/cobertura.json y public/interno/cobertura/index.html
// (/interno/cobertura/: página interna, noindex, fuera de los sitemaps). Va al final de `npm run generate`:
// necesita src/generated/commonMapTimeline.json y public/territorios-meta/.
import fs from 'node:fs/promises';
import path from 'node:path';
import {PERSONAS} from '../../src/data/personas.js';
import {TERRITORIOS, componentesDe} from '../../src/data/territorios.js';
import {regionResolver} from '../../src/domain/filters/filterRegions.js';
import {IMAGENES_PERSONAS} from '../../src/data/imagenesPersonas.js';
import {gobiernosDe} from '../../src/domain/genealogy/personAccessors.js';
import {slugPublico} from '../../src/domain/people/personPresentation.js';
import {personClaims} from '../../src/evidence/claims.js';
import {isThinTerritory} from '../../src/features/public/thinPages.js';

const root = path.resolve(import.meta.dirname, '../..');
const OUT = path.join(root, 'public/interno');
const pct = (n, total) => total ? Math.round(1000 * n / total) / 10 : 0;

export function medirPersonas(people) {
  return people.map(person => {
    const claims = personClaims(person);
    const fecha = claims.some(claim => ['Nacimiento', 'Fallecimiento'].includes(claim.field)
      && claim.certainty === 'documented' && claim.sources.length > 0);
    // A day-precise date with its source passage in the historical date model.
    const precisa = ['nac', 'muer'].some(key => person.documentacion?.fechas?.[key]?.tipo === 'precisa');
    return {id: person.id, nombre: person.nombre, dinastia: person.dinastia || 'Sin casa',
      siglo: Number.isInteger(person.nac) ? Math.floor((person.nac - 1) / 100) + 1 : null,
      padres: Boolean(person.padre || person.madre), retrato: Boolean(IMAGENES_PERSONAS[person.id]),
      fecha, precisa, gobierna: gobiernosDe(person).length > 0};
  });
}

function agrupar(filas, clave) {
  const grupos = new Map();
  for (const fila of filas) {
    const key = clave(fila);
    const g = grupos.get(key) || {clave: key, personas: 0, padres: 0, retrato: 0, fecha: 0, precisa: 0};
    g.personas++; g.padres += fila.padres; g.retrato += fila.retrato; g.fecha += fila.fecha; g.precisa += fila.precisa;
    grupos.set(key, g);
  }
  return [...grupos.values()].map(g => ({...g, pctPadres: pct(g.padres, g.personas),
    pctRetrato: pct(g.retrato, g.personas), pctFecha: pct(g.fecha, g.personas), pctPrecisa: pct(g.precisa, g.personas)}));
}

// Cell-years painted per territory in the common map, against the number of
// people who govern it. A large painted area with 0–2 rulers is a territory
// whose map runs ahead of its people. Only single territories count: unions and
// groupings («Monarquía Hispánica», «Corona de Aragón») take their rulers from
// their parts.
export function territoriosPocoPoblados(timeline, people, territories) {
  const names = timeline.signatures.map(signature => signature.split('\t')[2]);
  const anosCelda = new Map(), primero = new Map(), ultimo = new Map();
  for (const spans of Object.values(timeline.cells)) for (const [from, to, index] of spans) {
    const name = names[index];
    if (!name) continue;
    anosCelda.set(name, (anosCelda.get(name) || 0) + to - from + 1);
    primero.set(name, Math.min(primero.get(name) ?? from, from));
    ultimo.set(name, Math.max(ultimo.get(name) ?? to, to));
  }
  const gobernantes = new Map();
  for (const person of people) for (const g of gobiernosDe(person)) {
    if (!gobernantes.has(g.territorio)) gobernantes.set(g.territorio, new Set());
    gobernantes.get(g.territorio).add(person.id);
  }
  const {regionOf} = regionResolver(componentesDe);
  return [...anosCelda].filter(([nombre]) => territories[nombre]?.naturaleza === 'entidad')
    .map(([nombre, anos]) => ({nombre, region: regionOf(nombre) || 'Otros', anosCelda: anos, desde: primero.get(nombre), hasta: ultimo.get(nombre),
      gobernantes: gobernantes.get(nombre)?.size || 0}))
    .filter(t => t.gobernantes <= 2)
    .sort((a, b) => b.anosCelda - a.anosCelda || a.nombre.localeCompare(b.nombre, 'es'));
}

async function territoriosVacios() {
  let vacios = 0, leidos = 0;
  for (const nombre of Object.keys(TERRITORIOS)) {
    try {
      const data = JSON.parse(await fs.readFile(path.join(root, 'public/territorios-meta', `${slugPublico(nombre)}.json`), 'utf8'));
      leidos++; if (isThinTerritory(data)) vacios++;
    } catch { /* without its page data the territory is not counted */ }
  }
  return {vacios, leidos};
}

const esc = value => String(value ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const tabla = (cabeceras, filas) => `<table><thead><tr>${cabeceras.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${
  filas.map(f => `<tr>${f.map((v, i) => `<td${i ? ' class="n"' : ''}>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

export function paginaCobertura(r) {
  const g = r.global;
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Cobertura · El Árbol de Europa</title>
<style>body{font:15px/1.5 system-ui,sans-serif;max-width:1100px;margin:2rem auto;padding:0 1rem;color:#2b2622;background:#fbf8f2}
h1{font-size:1.6rem}h2{margin-top:2.2rem;font-size:1.2rem}table{border-collapse:collapse;width:100%;font-size:.9rem}
th,td{border-bottom:1px solid #ddd3c2;padding:.3rem .5rem;text-align:left}td.n{text-align:right;font-variant-numeric:tabular-nums}
.kpis{display:flex;flex-wrap:wrap;gap:1rem}.kpi{background:#fff;border:1px solid #ddd3c2;border-radius:6px;padding:.6rem .9rem;min-width:9rem}
.kpi b{display:block;font-size:1.4rem}small{color:#6c6255}</style></head><body>
<h1>Cobertura de la base</h1><p><small>Generado en cada build (${esc(r.generado)}). Página interna: no está en los sitemaps ni en el menú.</small></p>
<div class="kpis">
<div class="kpi"><b>${g.personas}</b>personas</div>
<div class="kpi"><b>${g.pctPadres} %</b>con padre o madre</div>
<div class="kpi"><b>${g.pctRetrato} %</b>con retrato</div>
<div class="kpi"><b>${g.pctFecha} %</b>con nacimiento o muerte revisados con fuente</div>
<div class="kpi"><b>${g.pctPrecisa} %</b>con fecha al día y pasaje</div>
<div class="kpi"><b>${r.territorios.vacios}</b>territorios vacíos (de ${r.territorios.total})</div>
<div class="kpi"><b>${r.territoriosPocoPoblados.length}</b>territorios pintados con 0–2 gobernantes</div></div>
<h2>Territorios pintados con 0–2 gobernantes</h2><p>Años·celda: celdas del mapa común multiplicadas por los años en que el mapa las pinta con ese territorio (1200–1815). Arriba, los candidatos a lote. Solo territorios simples; las uniones toman sus gobernantes de sus partes.</p>
${tabla(['Territorio', 'Región', 'Años·celda', 'Desde', 'Hasta', 'Gobernantes'], r.territoriosPocoPoblados.slice(0, 100).map(t => [t.nombre, t.region, t.anosCelda, t.desde, t.hasta, t.gobernantes]))}
<h2>Por siglo de nacimiento</h2>
${tabla(['Siglo', 'Personas', '% padres', '% retrato', '% fecha con fuente', '% fecha al día'], r.porSiglo.map(s => [s.clave ?? 'Sin año', s.personas, s.pctPadres, s.pctRetrato, s.pctFecha, s.pctPrecisa]))}
<h2>Por casa (las 80 con más personas)</h2>
${tabla(['Casa', 'Personas', '% padres', '% retrato', '% fecha con fuente', '% fecha al día'], r.porCasa.slice(0, 80).map(s => [s.clave, s.personas, s.pctPadres, s.pctRetrato, s.pctFecha, s.pctPrecisa]))}
</body></html>
`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const filas = medirPersonas(PERSONAS);
  const timeline = JSON.parse(await fs.readFile(path.join(root, 'src/generated/commonMapTimeline.json'), 'utf8'));
  const {vacios, leidos} = await territoriosVacios();
  const [global] = agrupar(filas, () => 'todas');
  const informe = {
    generado: new Date().toISOString().slice(0, 10),
    global,
    territorios: {total: Object.keys(TERRITORIOS).length, conDatos: leidos, vacios},
    territoriosPocoPoblados: territoriosPocoPoblados(timeline, PERSONAS, TERRITORIOS),
    porSiglo: agrupar(filas, f => f.siglo).sort((a, b) => (a.clave ?? 99) - (b.clave ?? 99)),
    porCasa: agrupar(filas, f => f.dinastia).sort((a, b) => b.personas - a.personas || a.clave.localeCompare(b.clave, 'es')),
  };
  await fs.mkdir(OUT, {recursive: true});
  await fs.writeFile(path.join(OUT, 'cobertura.json'), JSON.stringify(informe));
  await fs.mkdir(path.join(OUT, 'cobertura'), {recursive: true});
  await fs.writeFile(path.join(OUT, 'cobertura/index.html'), paginaCobertura(informe));
  console.log(`Cobertura: ${global.personas} personas · padres ${global.pctPadres} % · retrato ${global.pctRetrato} % · fecha con fuente ${global.pctFecha} % · al día ${global.pctPrecisa} % · ${vacios} territorios vacíos · ${informe.territoriosPocoPoblados.length} pintados con 0–2 gobernantes`);
}
