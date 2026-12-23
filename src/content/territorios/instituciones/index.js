// V13 · Quién gobernaba los territorios sin un gobernante personal continuo.
// Los textos están en los JSON de esta carpeta, en español e inglés y con fuente:
// etapas.json (un territorio, etapas fechadas), modelos.json (una regla para una
// familia de territorios), parte-de.json (territorios que solo existieron dentro
// de otro) y series-completas.json (territorios con uno o dos gobernantes y ninguno más).
import ETAPAS from './etapas.json' with {type: 'json'};
import MODELOS from './modelos.json' with {type: 'json'};
import PARTE_DE from './parte-de.json' with {type: 'json'};
import SERIES_COMPLETAS from './series-completas.json' with {type: 'json'};

export {ETAPAS, MODELOS, PARTE_DE, SERIES_COMPLETAS};

const reglas = MODELOS.map(modelo => ({...modelo, regla: new RegExp(modelo.patron, 'u'), excepto: modelo.salvo && new RegExp(modelo.salvo, 'u')}));

// Etapas propias del territorio o, si no las tiene, la regla de su familia (sin fechas).
export function quienGobernaba(nombre) {
  if (ETAPAS[nombre]) return ETAPAS[nombre];
  const modelo = reglas.find(({regla, excepto}) => regla.test(nombre) && !excepto?.test(nombre));
  if (!modelo) return [];
  const {tipo, quien, who, texto, text, fuente} = modelo;
  return [{tipo, quien, who, texto, text, fuente}];
}

export const parteDe = nombre => PARTE_DE[nombre] || [];
export const incluye = nombre => Object.entries(PARTE_DE).flatMap(([parte, tramos]) => tramos.filter(t => t.territorio === nombre).map(t => ({...t, territorio: parte})))
  .sort((a, b) => a.desde - b.desde || a.territorio.localeCompare(b.territorio, 'es'));

// Un territorio no necesita gobernantes personales cuando un órgano, una comunidad,
// varios señores o un Estado mayor lo gobernaron durante casi todo su tramo.
const MINIMO = .8;
export function gobiernoSinPersona(nombre, desde, hasta) {
  if (SERIES_COMPLETAS[nombre]) return 'serie completa';
  const largo = hasta - desde + 1;
  const cubre = tramos => {
    const anios = new Set();
    for (const t of tramos) for (let y = Math.max(desde, t.desde ?? desde); y <= Math.min(hasta, t.hasta ?? hasta); y++) anios.add(y);
    return anios.size >= largo * MINIMO;
  };
  const partes = parteDe(nombre), colectivas = quienGobernaba(nombre).filter(e => e.tipo !== 'persona');
  if (partes.length && cubre(partes)) return 'parte de otro';
  return cubre([...partes, ...colectivas]) ? 'gobierno colectivo' : null;
}
