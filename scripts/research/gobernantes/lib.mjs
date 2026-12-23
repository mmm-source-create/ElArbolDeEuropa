// Compact builder for the rulers of the painted territories (V13, phase 13.5), on top of casas/lib.mjs.
// A person is written as: id, line(s) of the source page, names, data, governments, short summary and text.
// The quotes are cut from the cached page (.cache/casas/<page>.txt, one paragraph per line, footnote marks removed)
// and kept in pasajes.json, so the spec can be rebuilt without the cache.
import fs from 'node:fs';
import {casa} from '../casas/lib.mjs';
import {TERRITORIOS, TITULOS_POR_CLASE} from '../../../src/data/territorios.js';
const MONTHS = {Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12};
/** Class of a government: the territory's own class when the title belongs to it, or 'gobierno' with a title the territory allows. */
export function claseDeGobierno(territorio, desde, titulo) {
  const t = TERRITORIOS[territorio];
  if (!t) throw new Error(`Territorio desconocido: ${territorio}`);
  const clase = t.etapas?.find(e => (e.desde ?? -Infinity) <= desde && desde < (e.hasta ?? Infinity))?.clase || t.clase;
  if (TITULOS_POR_CLASE[clase]?.includes(titulo)) return clase;
  if (t.titulosDeGobierno?.includes(titulo)) return 'gobierno';
  throw new Error(`${territorio} (${clase}) no admite el título ${titulo}: añádelo a titulosDeGobierno`);
}
const escape = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** '24 Jul 1231' → '1231-07-24'; '[1295/1303]' → [1295]; 'after 1261' → undefined. */
export function sourceDate(text) {
  const t = String(text).replace(/,? bur .*$/, '').trim();
  if (/after|before|---/.test(t) && !/^\S* ?after .*killed/.test(t)) return undefined;
  const day = t.match(/(?:^|[^\d/])(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4})(?!\/)$/);
  if (day && !/\[/.test(t)) return `${day[3]}-${String(MONTHS[day[2]]).padStart(2, '0')}-${day[1].padStart(2, '0')}`;
  const year = t.match(/(\d{4})/);
  return year ? (/\[|\/|circa|ca\. /.test(t) ? [+year[1]] : +year[1]) : undefined;
}
/** Birth and death from the parenthesis that follows the name in a MedLands entry. */
export function sourceLife(line) {
  const m = line.match(/\(((?:\[[^\]]*\]|[^()[\]])*?)-((?:\[[^\]]*\]|[^()[\]])*)\)/);
  return m ? {n: sourceDate(m[1]), m: sourceDate(m[2])} : {};
}

/**
 * `paginas` {KEY: page}, `pasajes` path of the stored quotes, `dinastia` default house, `parte` [title, titleEn].
 * Returns {p, articulo, hijo, ampliar, usar, resultado}.
 */
export function gobernantes({paginas, pasajes, pagina, parte, titulo: tituloBase = 'Príncipe'}) {
  const cache = new Map();
  const lines = page => {
    if (!cache.has(page)) { const f = new URL(`../../../.cache/casas/${page}.txt`, import.meta.url); cache.set(page, fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n') : null); }
    return cache.get(page);
  };
  const stored = fs.existsSync(pasajes) ? JSON.parse(fs.readFileSync(pasajes, 'utf8')) : {};
  const Q = {}, todo = [], sinFrase = [];
  let current = pagina;
  const sentences = l => l.replace(/ m (?:(?:first|second|third|fourth)ly )?(?:\(.*?\) )?(?:as (?:his|her) .*? )?(?:---|[A-Z[]).*$/, '').split(/(?<=[.\]])\s+(?=[A-Z("[])/).filter(s => s.length > 3 && !/^Baumgarten|^The name of/.test(s));
  /** Quotes of a person: the entry's first sentence, and the sentences on the government that match `re`. */
  const quote = (key, lineNos, re) => {
    const text = lines(current);
    if (!text) { if (!stored[key]) throw new Error(`Sin copia de la página ni pasaje guardado: ${key}`); Q[key] = stored[key]; return; }
    const life = [], gov = [];
    for (const n of [lineNos].flat()) {
      const s = sentences(text[n - 1].trim());
      const cut = s.findIndex(x => /\)[.,]?$/.test(x) || /\(.*-.*\)/.test(x));
      life.push(s.slice(0, Math.max(cut, 0) + 1).join(' ').slice(0, 420));
      const rest = s.slice(Math.max(cut, 0) + 1).filter(x => re ? re.test(x) : /succe|Prince|install|appoint|King|Count|Comte|Graf|Seigneur|Vicomte|Khan|reign|rule/i.test(x));
      gov.push(...rest.slice(0, re ? 6 : 3));
    }
    Q[`${key}.v`] = [current, ...life];
    Q[`${key}.g`] = [current, ...(gov.length ? gov : life)];
  };
  /** Filiation: the entry's own «son of», or the father's «X & his wife had N children:» and the start of the entry. */
  const filiation = (key, lineNo, father, inline = false) => {
    const text = lines(current);
    if (!text) { Q[key] = stored[key]; return; }
    const own = text[lineNo - 1].trim();
    // A marriage entry that names the person as somebody's child: «m … DMITRY Konstantinovich of Suzdal, son of KONSTANTIN …».
    const spouse = inline && own.match(new RegExp(`(?<= )[A-ZË]{3,} [^,;.]*, (?:son|daughter) of ${father.toUpperCase()}.*?(?= \\()`));
    if (spouse) { Q[key] = [current, spouse[0]]; return; }
    if (/^[^(]*?, (?:son|daughter) of /.test(own.replace(/\[[^\]]*\]/g, ''))) { Q[key] = [current, sentences(own)[0].slice(0, 420)]; return; }
    const head = new RegExp(`(?:King |Prince |Count )?${escape(father)}(?: [IVX]+)?(?: of \\w+)? & his (?:[\\w[\\]/]+ )*?(?:wife|wives|mistress)(?: \\([a-z]\\))? had .*?(?:children|child):?`);
    for (let i = lineNo - 2; i >= 0; i--) { const m = text[i].match(head); if (m) { Q[key] = [current, m[0], own.match(/^(?:\(\w+\) |\w+[.)] )?\[?[^(.]*/)[0].trim()]; return; } }
    sinFrase.push(`${key} (${father})`);
  };
  /** New person. datos: {dinastia, titulo, fn (father's first name in the source), padre, n, m, sob, sobEn, alias, rol, conyuges}. */
  const p = (id, linea, nombre, name, datos, govs, [resumen, summary], [es, en], extra = {}) => {
    const {fn, re, rol, sobEn, n, m, alias, titulo = tituloBase, dinastia, sob, padre, madre, lineaPadre, ...rest} = datos;
    quote(id, linea, re);
    if (padre || madre && fn) filiation(`${id}.f`, lineaPadre || [linea].flat()[0], fn, !!lineaPadre);
    const text = lines(current), life = text ? [linea].flat().map(x => sourceLife(text[x - 1])).reduce((a, b) => ({n: a.n ?? b.n, m: a.m ?? b.m}), {}) : stored[`${id}.d`];
    Q[`${id}.d`] = {n: n === undefined ? life.n : n || undefined, m: m === undefined ? life.m : m || undefined};
    todo.push({id, nombre, name, datos: {titulo, dinastia, sobrenombre: sob, aliases: alias, padre, madre, ...rest}, rol, sobEn, govs, resumen, summary, es, en, vida: Q[`${id}.d`], ...extra});
  };
  /**
   * New person from an article of their own (NDB/ADB): `pagina` is a key of `paginas` and `frases` gives the literal
   * passages as regular expressions, {v: life, g: government, f: filiation}, each one or several.
   */
  const articulo = (id, pagina, frases, nombre, name, datos, govs, resumenes, textos, extra = {}) => {
    const {rol, sobEn, n, m, alias, titulo = tituloBase, sob, ...rest} = datos;
    const page = lines(pagina), text = page?.join(' ').normalize('NFC').replace(/\u00ad/g, '').replace(/\s+/g, ' ');
    for (const [k, list] of Object.entries(frases)) {
      const key = `${id}.${k}`;
      if (!text) { if (!stored[key]) throw new Error(`Sin copia de la página ni pasaje guardado: ${key}`); Q[key] = stored[key]; continue; }
      Q[key] = [pagina, ...[list].flat().map(re => { const found = text.match(re); if (!found) throw new Error(`${key}: ${re} no aparece en ${pagina}`); return found[0]; })];
    }
    Q[`${id}.d`] = {n, m};
    todo.push({id, nombre, name, datos: {titulo, sobrenombre: sob, aliases: alias, ...rest}, rol, sobEn, govs, resumen: resumenes[0], summary: resumenes[1], es: textos[0], en: textos[1], vida: {n, m}, ...extra});
  };
  /** Existing child of a new person; `frase` is the passage of the entry that names the father when the page has no line of children. */
  const hijo = (id, linea, fn, como, padre, frase) => {
    const text = frase && lines(current);
    if (frase) Q[`${id}.f`] = text ? [current, text[linea - 1].match(frase)[0]] : stored[`${id}.f`]; else filiation(`${id}.f`, linea, fn);
    todo.push({hijo: id, como, padre});
  };
  /** Governments added to a person who is already in the tree. */
  const ampliar = (id, linea, govs, re) => { quote(id, linea, re); todo.push({ampliar: id, govs}); };
  const usar = page => { current = page; };
  const resultado = base => {
    if (sinFrase.length) throw new Error(`Falta la frase de los hijos: ${sinFrase.join(', ')}`);
    const dates = Object.fromEntries(Object.entries(Q).filter(([k]) => k.endsWith('.d')));
    const quotes = Object.fromEntries(Object.entries(Q).filter(([k]) => !k.endsWith('.d')));
    if (current ? lines(current) : lines(Object.keys(paginas)[0])) fs.writeFileSync(pasajes, JSON.stringify(Q, null, 1) + '\n');
    const c = casa({PAGES: paginas, Q: quotes});
    const make = ([territorio, desde, hasta, o = {}]) => c.gov(territorio, desde, hasta, o.t || tituloBase, o.c || claseDeGobierno(territorio, desde, o.t || tituloBase), o.es, o.en, {...(o.cond ? {condicion: o.cond} : {}), ...(o.ambito ? {ambito: o.ambito} : {}), ...(o.d ? {desdeFecha: o.d} : {}), ...(o.h ? {hastaFecha: o.h} : {}), ...(o.d || o.h ? {calendarioFechas: (o.d || o.h) >= '1700-03' ? 'gregoriano' : 'juliano'} : {})});
    for (const r of todo) {
      if (r.hijo) { c.change(r.hijo, {[r.como]: r.padre}, {[r.como === 'padre' ? 'father' : 'mother']: `${r.hijo}.f`}); continue; }
      if (r.ampliar) { const g = r.govs.map(make); c.change(r.ampliar, {reinos: [...new Set([...(base.get(r.ampliar).reinos || []), ...g.map(x => x.territorio)])], gobiernos: [...(base.get(r.ampliar).gobiernos || []).filter(x => !g.some(y => y.territorio === x.territorio && y.desde === x.desde)), ...g]}, {}); c.anotar(r.ampliar, g, `${r.ampliar}.g`); continue; }
      const {n, m} = r.vida, day = (v, k) => typeof v === 'string' ? {[k]: +v.slice(0, 4), [`${k}Fecha`]: v} : Array.isArray(v) ? {[k]: v[0], [`${k}Aprox`]: true} : v ? {[k]: v} : {};
      const datos = Object.fromEntries(Object.entries(r.datos).filter(([, v]) => v !== undefined));
      const rev = {...(n ? {birth: `${r.id}.v`} : {}), ...(m ? {death: `${r.id}.v`} : {}), gov: `${r.id}.g`, ...(datos.padre ? {father: `${r.id}.f`} : {}), ...(datos.madre ? {mother: `${r.id}.f`} : {}), ...(r.rev || {})};
      c.person(r.id, {nombre: r.nombre, reinos: [...new Set(r.govs.map(g => g[0]))], ...datos, ...day(n, 'nac'), ...day(m, 'muer'), gobiernos: r.govs.map(make)},
        [r.name, r.rol, r.sobEn], rev, r.resumen, r.summary, [[...(r.parte || parte), r.es, r.en]]);
    }
    return {...c.result(), Q: quotes, dates};
  };
  return {p, articulo, hijo, ampliar, usar, resultado};
}
