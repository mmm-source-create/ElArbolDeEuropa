// V11 · Completitud de fichas.
// Para cada ficha pública (persona, casa, territorio, acontecimiento e historia)
// lista lo que le corresponde según su tipo y su caso, y si ya lo tiene. Un
// criterio que no aplica (cónyuge de quien no tiene hijos, fuente de gobierno de
// quien no gobernó, biografía extensa de una figura secundaria) no cuenta.
//
// Con eso se clasifican las fichas en «completa», «casi completa» (le faltan una
// o dos cosas), «a medias» y «esbozo», y se ordena el trabajo: primero las fichas
// importantes que están más cerca de estar completas. Funciones puras sobre los
// datos públicos ya generados (public/*-meta); las usa
// scripts/generate/generate-cobertura.mjs.

// Revisada con fuente: documentada, o aproximada o discutida con su fuente (la
// incertidumbre documentada también es un dato completo). «Pendiente» e
// «inferida» no cuentan.
const REVIEWED = new Set(['documented', 'approximate', 'disputed']);
export const reviewed = claim => REVIEWED.has(claim.certainty) && claim.sources?.length > 0;
const documented = (claims, field) => (claims || []).some(claim => claim.field === field && reviewed(claim));

// Peso del título en la importancia de una persona.
const TITLE_WEIGHT = {Emperador: 6, Emperatriz: 6, Zar: 5, Zarina: 5, Rey: 5, Papa: 5, Reina: 4, Sultán: 4, Califa: 4,
  Kan: 4, Gran_Duque: 3, Archiduque: 3, Archiduquesa: 3, Duque: 2, Duquesa: 2, Príncipe: 2, Princesa: 2, Elector: 3};

export const PERSON_CRITERIA = Object.freeze({
  resumen: 'Resumen propio (120 caracteres o más)',
  anios: 'Años de nacimiento y muerte',
  fechasFuente: 'Nacimiento y muerte revisados con fuente',
  padres: 'Padre y madre en el árbol',
  padresFuente: 'Filiación revisada con fuente',
  conyuge: 'Cónyuge (si tuvo hijos)',
  gobiernosFuente: 'Cada gobierno revisado con fuente (si gobernó)',
  retrato: 'Retrato',
  autoridad: 'Ficha de autoridad (Wikidata y afines)',
  ingles: 'Edición inglesa completa',
  enlaces: 'Enlaces en el texto',
  bioLarga: 'Biografía extensa (figuras capitales)',
});

export const DYNASTY_CRITERIA = Object.freeze({
  texto: 'Texto editorial (resumen)',
  historia: 'Origen, trayectoria y legado',
  escudo: 'Escudo o emblema',
  fuentes: 'Fuentes',
  ingles: 'Edición inglesa traducida',
  enlaces: 'Enlaces en el texto',
  retratos: 'Retrato de al menos la mitad de sus gobernantes',
});

export const TERRITORY_CRITERIA = Object.freeze({
  texto: 'Texto editorial (resumen)',
  historia: 'Origen, gobierno y desenlace',
  evolucion: 'Cronología explicada (cuatro hitos o más, en frases completas)',
  fuentes: 'Fuentes',
  gobernantes: 'Gobernantes registrados, o quién gobernaba en su lugar',
  dinastias: 'Casas reinantes enlazadas',
  ingles: 'Edición inglesa traducida',
  enlaces: 'Enlaces en el texto',
});

export const EVENT_CRITERIA = Object.freeze({
  secciones: 'Tres secciones de texto o más',
  fecha: 'Fecha con fuente',
  imagen: 'Imagen con créditos',
  fuentes: 'Fuentes',
  protagonistas: 'Protagonistas enlazados',
  ingles: 'Edición inglesa',
});

export const STORY_CRITERIA = Object.freeze({
  capitulos: 'Cinco capítulos o más',
  fuentes: 'Fuentes',
  protagonistas: 'Protagonistas enlazados',
  ingles: 'Edición inglesa',
  revisada: 'Sin revisión pendiente',
});

export const LABELS = {persona: PERSON_CRITERIA, dinastia: DYNASTY_CRITERIA, territorio: TERRITORY_CRITERIA,
  evento: EVENT_CRITERIA, historia: STORY_CRITERIA};

// Importancia de una persona: título, gobiernos, descendencia registrada,
// presencia en historias y acontecimientos y biografía extensa.
export function personImportance(person, {children = 0, longBio = false} = {}) {
  const governments = person.gobiernos?.length || 0;
  return (longBio ? 10 : 0) + (TITLE_WEIGHT[person.titulo] || 1) + Math.min(governments, 6) * 2
    + Math.min(children, 8) + (person.historias?.length ? 3 : 0) + Math.min(person.eventos?.length || 0, 4);
}

export const CAPITAL_IMPORTANCE = 20;

export function personChecks(person, {english = null, longBio = false, importance = 0} = {}) {
  const claims = person.claims || [];
  const checks = {
    resumen: (person.resumen || '').trim().length >= 120,
    anios: Number.isInteger(person.nac) && Number.isInteger(person.muer),
    fechasFuente: documented(claims, 'Nacimiento') && documented(claims, 'Fallecimiento'),
    padres: Boolean(person.padre && person.madre),
    padresFuente: (person.padre || person.madre) ? (!person.padre || documented(claims, 'Padre')) && (!person.madre || documented(claims, 'Madre')) : false,
    retrato: Boolean(person.retrato),
    autoridad: Boolean(person.identificadores?.wikidata),
    ingles: Boolean(english?.translationComplete),
    enlaces: (person.enlacesBio || []).length > 0,
  };
  if (person.hijos?.length) checks.conyuge = (person.conyugesIds || []).length > 0;
  const governments = claims.filter(claim => claim.field === 'Gobierno' && claim.subject?.id === person.id);
  if (person.gobiernos?.length) checks.gobiernosFuente = governments.length > 0
    && governments.every(reviewed);
  if (importance >= CAPITAL_IMPORTANCE) checks.bioLarga = longBio;
  return checks;
}

export function dynastyChecks(dynasty, {english = null, arms = false, portraitShare = 0} = {}) {
  return {
    texto: Boolean(dynasty.editorial && (dynasty.resumen || '').trim()),
    historia: Boolean(dynasty.origen && dynasty.trayectoria && dynasty.legado),
    escudo: Boolean(arms),
    fuentes: (dynasty.fuentes || []).length > 0,
    ingles: Boolean(english?.resumen && english.resumen !== dynasty.resumen),
    enlaces: (dynasty.enlaces || []).length > 0,
    ...((dynasty.gobiernos || []).length ? {retratos: portraitShare >= 0.5} : {}),
  };
}

// A milestone of two or three words («Carta Magna») names a fact without telling it.
const explainedTimeline = (steps = []) => steps.length >= 4
  && steps.reduce((sum, step) => sum + step.texto.length, 0) / steps.length >= 60;

export function territoryChecks(territory, {english = null} = {}) {
  const governed = (territory.gobiernos || []).length > 0;
  return {
    texto: Boolean(territory.editorial && (territory.resumen || '').trim()),
    historia: Boolean(territory.historia?.origen && territory.historia.gobierno && territory.historia.desenlace),
    evolucion: explainedTimeline(territory.evolucion),
    fuentes: (territory.fuentes || []).length > 0,
    // V13: a council, a league or a larger state can be the whole answer.
    gobernantes: governed || Boolean(territory.sinPersona),
    ...(governed ? {dinastias: (territory.dinastias || []).length > 0} : {}),
    ingles: Boolean(english?.resumen && english.resumen !== territory.resumen),
    enlaces: (territory.enlaces || []).length > 0,
  };
}

export function eventChecks(event, {english = null} = {}) {
  return {
    secciones: (event.secciones || []).length >= 3,
    fecha: Boolean(event.fecha && event.fechaFuente),
    imagen: Boolean(event.imagen),
    fuentes: (event.fuentes || []).length > 0,
    protagonistas: (event.personas || []).length > 0,
    ingles: Boolean(english),
  };
}

export function storyChecks(story, {english = null} = {}) {
  return {
    capitulos: (story.pasos || []).length >= 5,
    fuentes: (story.fuentes || []).length > 0,
    protagonistas: (story.protagonists || story.protagonistas || []).length > 0,
    ingles: Boolean(english?.translated),
    revisada: !story.revisionPendiente,
  };
}

// «completa»: todo lo que le corresponde. «casi»: le faltan una o dos cosas.
// «media»: cumple al menos la mitad. «esbozo»: menos de la mitad.
export function grade(checks) {
  const entries = Object.entries(checks);
  const missing = entries.filter(([, ok]) => !ok).map(([key]) => key);
  const total = entries.length;
  const done = total - missing.length;
  const nivel = !missing.length ? 'completa' : missing.length <= 2 ? 'casi' : done * 2 >= total ? 'media' : 'esbozo';
  return {nivel, faltan: missing, cumplidos: done, total, pct: total ? Math.round(100 * done / total) : 100};
}

const LEVEL_ORDER = {completa: 0, casi: 1, media: 2, esbozo: 3};

// Orden de trabajo: primero las que están más cerca de estar completas, y dentro
// de cada escalón, las más importantes. Las completas quedan fuera de la cola.
export function workQueue(rows) {
  return rows.filter(row => row.nivel !== 'completa')
    .sort((a, b) => LEVEL_ORDER[a.nivel] - LEVEL_ORDER[b.nivel] || a.faltan.length - b.faltan.length
      || b.importancia - a.importancia || a.nombre.localeCompare(b.nombre, 'es'));
}

export function summarize(rows, labels) {
  const niveles = {completa: 0, casi: 0, media: 0, esbozo: 0};
  const faltas = Object.fromEntries(Object.keys(labels).map(key => [key, 0]));
  for (const row of rows) {
    niveles[row.nivel]++;
    for (const key of row.faltan) faltas[key] = (faltas[key] || 0) + 1;
  }
  return {total: rows.length, niveles, faltas};
}
