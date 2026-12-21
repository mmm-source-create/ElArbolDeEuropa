// V11.2 · Gobiernos con fuente: convierte gobiernos-spec.mjs en
// src/lotes/995-gobiernos-con-fuente/revisiones.json.
// Cada pasaje citado se comprueba, letra por letra, contra la copia de la
// fuente guardada en .cache/v11-gob (si existe) para no citar nada que la
// fuente no diga. Uso: node scripts/research/v11/gobiernos-build.mjs
import fs from 'node:fs';
import {FUENTES, REVISIONES} from './gobiernos-spec.mjs';

const CACHE = '.cache/v11-gob';
const norm = text => text.replace(/\u00ad/g, '').replace(/[|¶]/g, ' ').replace(/\s+/g, ' ').trim();
const PREFIX = {ndb: 'Deutsche Biographie', rah: 'RAH', fmg: 'MedLands', trec: 'Treccani', web: ''};

function sourceOf(ref) {
  const fuente = FUENTES[ref];
  if (!fuente) throw new Error(`Fuente desconocida: ${ref}`);
  return fuente;
}

// Afirmaciones cuya incertidumbre fijó a propósito una versión anterior (y la
// fijan sus tests): no se tocan aunque haya pasaje.
const RESERVADAS = new Set([
  'person:CARLOS5:government:Milán:1535:1555:Duque',
  'person:CARLOS5:government:Condado de Borgoña:1506:1555:Conde',
  'person:CARLOS5:government:Austria Anterior:1519:1522:Archiduque',
  'person:MAXIM1:government:Austria Anterior:1490:1519:Archiduque',
  'person:CARLOS1:government:Croacia:1308:1342:Rey',
]);
// Revisiones previas (inferidas) de estas afirmaciones, sacadas de main sin
// este lote: la revisión nueva lleva `amplia`, así que reviewRecords.js le
// suma la nota, las fuentes y las fuentes de fechas de la anterior; el pasaje
// nuevo no sube la certeza por encima de «approximate».
const PREVIAS = JSON.parse(fs.readFileSync(`${CACHE}/previas.json`, 'utf8'));

const out = {};
const missing = [];
for (const [key, review] of Object.entries(REVISIONES)) {
  if (!/^person:[A-Z0-9]+:government:/.test(key)) throw new Error(`Clave rara: ${key}`);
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
const PEND = `${CACHE}/pendientes.json`;
if (fs.existsSync(PEND)) {
  const known = new Set(JSON.parse(fs.readFileSync(PEND, 'utf8')).flatMap(o => o.pend.map(c => c.id)));
  for (const key of Object.keys(out)) if (!known.has(key)) missing.push(`${key}: no es una afirmación pendiente`);
}
if (missing.length) {
  console.error(`Pasajes que no aparecen en la fuente (${missing.length}):\n${missing.join('\n')}`);
  process.exit(1);
}
const dir = 'src/lotes/995-gobiernos-con-fuente';
fs.mkdirSync(dir, {recursive: true});
fs.writeFileSync(`${dir}/revisiones.json`, `${JSON.stringify(out, null, 1)}\n`);
fs.writeFileSync(`${dir}/lote.json`, `${JSON.stringify({titulo: 'Gobiernos con fuente de las fichas importantes (V11.2)', grupoFuentes: 'Gobiernos de fichas importantes'}, null, 1)}\n`);
console.log(`Revisiones de gobierno: ${Object.keys(out).length}`);
