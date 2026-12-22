// V11 (segunda ronda) · Filiación y fechas con fuente: convierte filiacion2-spec.mjs en
// src/lotes/993-filiacion-y-fechas-2/revisiones.json (mismo método que
// gobiernos-build.mjs).
// Cada pasaje citado se comprueba, letra por letra, contra la copia de la
// fuente guardada en .cache/v11-gob (si existe) para no citar nada que la
// fuente no diga. Uso: node scripts/research/v11/filiacion2-build.mjs
import fs from 'node:fs';
import {FUENTES as BASE} from './gobiernos-spec.mjs';
const EXTRA = {SILESIA: 'Silesia', AUSTRIA: 'Austria', SAXONY: 'Saxony', DENMARK: 'Denmark', SCOTLAND: 'Scotland', SERBIA: 'Serbia'};
const FUENTES = {...BASE, ...Object.fromEntries(Object.entries(EXTRA).map(([page, name]) => [`fmg:${page}`, {
  titulo: `Foundation for Medieval Genealogy · MedLands, ${name}`, url: `https://fmg.ac/Projects/MedLands/${page}.htm`, cache: `fmg/${page}.txt`}]))};
import {REVISIONES} from './filiacion2-spec.mjs';

const CACHE = '.cache/v11-gob';
const norm = text => text.replace(/\u00ad/g, '').replace(/[|¶]/g, ' ').replace(/\s+/g, ' ').trim();
const PREFIX = {ndb: 'Deutsche Biographie', rah: 'RAH', fmg: 'MedLands', trec: 'Treccani', web: ''};

function sourceOf(ref) {
  const fuente = FUENTES[ref];
  if (!fuente) throw new Error(`Fuente desconocida: ${ref}`);
  return fuente;
}

const RESERVADAS = new Set();
const PREVIAS = {};

const out = {};
const missing = [];
for (const [key, review] of Object.entries(REVISIONES)) {
  if (!/^person:[A-Z0-9_]+:(father|mother|birth|death)$/.test(key)) throw new Error(`Clave rara: ${key}`);
  const sources = review.s.map(({f, q}) => {
    const fuente = sourceOf(f);
    const cache = `${CACHE}/${fuente.cache}`;
    if (fs.existsSync(cache)) {
      const text = norm(fs.readFileSync(cache, 'utf8'));
      for (const quote of q) if (!text.includes(norm(quote))) missing.push(`${key} · ${f}: «${quote.slice(0, 80)}»`);
    }
    const label = fuente.etiqueta || PREFIX[f.split(':')[0]];
    return {
      title: fuente.titulo,
      url: fuente.url,
      locator: `${label}: ${q.map(x => `«${x}»`).join(' … ')}${review.nota ? ` (${review.nota})` : ''}`,
      locatorEn: `${label}: ${q.map(x => `“${x}”`).join(' … ')}${review.notaEn ? ` (${review.notaEn})` : ''}`,
    };
  });
  if (RESERVADAS.has(key)) continue;
  const prev = PREVIAS[key];
  let certainty = review.c || 'documented';
  if (prev && certainty === 'documented') certainty = 'approximate';
  out[key] = {...(prev ? {amplia: true} : {}), reviewedAt: review.fecha || '2026-12-21', editor: 'El Árbol de Europa', certainty, sources};
}
const PEND = `${CACHE}/pendientes4.json`;
if (fs.existsSync(PEND)) {
  const known = new Set(JSON.parse(fs.readFileSync(PEND, 'utf8')).flatMap(o => o.pend.map(c => c.id)));
  for (const key of Object.keys(out)) if (!known.has(key)) missing.push(`${key}: no es una afirmación pendiente`);
}
if (missing.length) {
  console.error(`Pasajes que no aparecen en la fuente (${missing.length}):\n${missing.join('\n')}`);
  process.exit(1);
}
const dir = 'src/lotes/993-filiacion-y-fechas-2';
fs.mkdirSync(dir, {recursive: true});
fs.writeFileSync(`${dir}/revisiones.json`, `${JSON.stringify(out, null, 1)}\n`);
fs.writeFileSync(`${dir}/lote.json`, `${JSON.stringify({titulo: 'Filiación y fechas con fuente de las fichas importantes (V11, segunda ronda)', grupoFuentes: 'Filiación y fechas de fichas importantes'}, null, 1)}\n`);
console.log(`Revisiones de filiación y fechas: ${Object.keys(out).length}`);
