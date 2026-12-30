// V17 · The question pages and their two indexes, in public/catalogos (pregunta-<slug>.json, question-<slug>.json,
// preguntas.json, questions.json). Runs after generate-eventos and generate-historias, whose pages it links to. The
// charts are made here from the recorded parents and marriages, and a line that the Atlas does not hold stops the run.
import '../../src/features/public/tables/all.js';
import fs from 'node:fs/promises';
import {PERSONAS} from '../../src/data/personas.js';
import {TERRITORIOS} from '../../src/data/territorios.js';
import {profileEntityPath} from '../../src/features/english/profilePresentation.js';
import {PREGUNTAS} from '../../src/content/preguntas/preguntas.js';
import {QUESTION_THEMES} from '../../src/content/preguntas/temas.js';
import {QUESTION_ROUTES, QUESTION_INDEX, QUESTION_INDEX_SLUG, questionPath, questionCatalogSlug} from '../../src/content/preguntas/rutas.js';
import {EVENTOS} from '../../src/content/eventos/index.js';
import {eventRouteById, eventPath} from '../../src/content/eventos/rutas.js';
import {TRANSLATED_PEOPLE} from '../../src/features/english/translatedRoutes.js';
import {translatedEquivalent} from '../../src/features/english/routes.js';
import {buildBiographyLinkIndex, biographyLinks} from '../../src/domain/people/biographyLinks.js';
import {eventMentions} from '../../src/domain/events/eventMentions.js';
import {listaConyuges} from '../../src/domain/genealogy/relations.js';
import {kinshipBetween, bloodTie, ancestorSteps} from '../../src/domain/genealogy/kinship.js';
import {kinPath, sceneFromPath} from '../../src/features/kinship/kinScene.js';
import {personThumbnail} from '../../src/features/public/personThumbnail.js';
import {documentaryLife} from '../../src/domain/time/documentaryDates.js';

const readJson = async file => JSON.parse(await fs.readFile(file, 'utf8'));
const exists = file => fs.access(file).then(() => true, () => false);
const writeJson = (file, value) => fs.writeFile(file, JSON.stringify(value));
const byId = Object.fromEntries(PERSONAS.map(person => [person.id, person]));

const slugs = await readJson('public/personas-meta/index.json');
const people = {es: new Map(), en: new Map()};
await Promise.all(Object.entries(slugs).map(async ([id, slug]) => people.es.set(id, await readJson(`public/personas-meta/${slug}.json`))));
await Promise.all(TRANSLATED_PEOPLE.map(async route => { const file = `public/english-meta/person-${route.en}.json`; if (await exists(file)) people.en.set(route.id, await readJson(file)); }));
const personRef = (id, locale) => {
  const p = people[locale].get(id);
  if (!p) throw new Error(`Preguntas: ${id} no tiene ficha en ${locale}`);
  return locale === 'en'
    ? {id, nombre: p.nombre, path: p.path, role: p.role || '', dynasty: p.dynasty || '', nac: p.nac, muer: p.muer}
    : {id, nombre: p.nombre, slug: p.slug, path: `/es/persona/${p.slug}`, titulo: p.titulo || '', dinastia: p.dinastia || '', nac: p.nac, muer: p.muer};
};
const linkIndex = {};
for (const locale of ['es', 'en']) linkIndex[locale] = buildBiographyLinkIndex([...people[locale].values()].map(p => ({id: p.id, path: locale === 'en' ? p.path : `/es/persona/${p.slug}`, names: [p.nombre, ...(p.aliases || [])], nac: p.nac, muer: p.muer})));
const mentionTargets = locale => EVENTOS.map(event => ({id: event.id, path: eventPath(eventRouteById(event.id), locale), names: [event[locale].nombre, ...(event[locale].alias || [])]}));
const MENTIONS = {es: mentionTargets('es'), en: mentionTargets('en')};
const datesOf = (id, locale) => documentaryLife(byId[id], locale).replace(/\b\d{1,2} (?:de )?\p{L}+ (?:de )?(?=\d{3,4})/gu, '').replace(/ [–-] /, '–');
// The widest copy of a portrait: the picture to share is larger than the page.
const largest = picture => picture && (picture.srcSet ? picture.srcSet.split(',').map(item => item.trim().split(/\s+/)).sort((a, b) => Number.parseInt(b[1], 10) - Number.parseInt(a[1], 10))[0][0] : picture.src);

// The charts that are not one tree. Each one is checked against the recorded people too.
const RELATIONS = {'2-2': ['Primos hermanos', 'First cousins'], '1-2': ['Tío y sobrina', 'Uncle and niece'], '2-1': ['Tía y sobrino', 'Aunt and nephew'], '3-3': ['Primos segundos', 'Second cousins']};
function chartOf(question, locale) {
  const en = locale === 'en', fail = text => { throw new Error(`Pregunta ${question.id}: ${text}`); };
  if (question.monarcas) {
    const {anio, desde, ids} = question.monarcas;
    return {tipo: 'monarcas', filas: ids.map(id => {
      const steps = ancestorSteps(byId, id).get(desde), rule = (byId[id].gobiernos || []).find(g => g.desde <= anio && g.hasta >= anio);
      if (!steps) fail(`${id} no desciende de ${desde}`);
      if (!rule) fail(`${id} no reinaba en ${anio}`);
      return {ids: [id], texto: en ? `${steps.distance} generations` : `${steps.distance} generaciones`};
    })};
  }
  if (question.bodas) return {tipo: 'bodas', filas: question.bodas.map(([a, b, anio]) => {
    if (!byId[a] || !byId[b]) fail(`no existe ${byId[a] ? b : a}`);
    if (!listaConyuges(byId[a]).includes(b)) fail(`${a} y ${b} no constan como matrimonio`);
    const tie = bloodTie(byId, a, b), words = tie && RELATIONS[`${tie.da}-${tie.db}`];
    if (!words) fail(`${a} y ${b}: parentesco sin nombre`);
    return {ids: [a, b], anio, texto: words[en ? 1 : 0]};
  })};
  if (question.reparto) return {tipo: 'reparto', filas: question.reparto.map(({id, tierras}) => ({ids: [id], tierras: tierras.map(pair => ({nombre: pair[en ? 1 : 0].replace(/^the /, ''), ...(TERRITORIOS[pair[0]] ? {path: profileEntityPath('territorio', pair[0], locale)} : {})}))}))};
  return null;
}
function sceneOf(question) {
  if (question.kin) return sceneFromPath(byId, kinPath(kinshipBetween(byId, ...question.kin)));
  const {scene} = question, nodes = scene.filas.flatMap((row, y) => row.map(([id, x]) => ({id, x, y})));
  const fail = text => { throw new Error(`Pregunta ${question.id}: ${text}`); };
  for (const {id} of nodes) if (!byId[id]) fail(`no existe ${id}`);
  const placed = new Set(nodes.map(node => node.id)), links = [];
  for (const [a, b] of scene.parejas || []) {
    if (!placed.has(a) || !placed.has(b) || !listaConyuges(byId[a]).includes(b)) fail(`${a} y ${b} no constan como matrimonio`);
    links.push({couple: [a, b]});
  }
  const isCouple = (a, b) => (scene.parejas || []).some(pair => pair.includes(a) && pair.includes(b));
  for (const {id} of nodes) {
    const parents = [byId[id].padre, byId[id].madre].filter(parent => placed.has(parent));
    if (parents.length === 2 && !isCouple(...parents)) fail(`${parents.join(' y ')} son padres de ${id}: falta la pareja`);
    if (parents.length) links.push({from: parents, to: id});
  }
  return {nodes, links, ends: scene.destacadas, cols: Math.max(...nodes.map(node => node.x)) + 1, rows: scene.filas.length};
}

if (PREGUNTAS.length !== QUESTION_ROUTES.length && !process.env.PREGUNTAS_BORRADOR) throw new Error('src/content/preguntas no tiene las mismas preguntas que rutas.js');
const written = QUESTION_ROUTES.map(route => ({route, question: PREGUNTAS.find(item => item.id === route.id)})).filter(item => item.question);
for (const locale of ['es', 'en']) {
  const en = locale === 'en';
  const cards = written.map(({route, question}) => ({
    id: question.id, tema: question.tema, nombre: question[locale].pregunta, corta: question[locale].corta, path: questionPath(route, locale),
    caras: question.cartel.map(id => ({id, nombre: personRef(id, locale).nombre, retrato: personThumbnail(id)})),
  }));
  for (const {route, question} of written) {
    if (process.env.PREGUNTAS_BORRADOR && !question[locale].secciones) continue;
    const t = question[locale], chart = chartOf(question, locale), scene = chart ? null : sceneOf(question), fail = text => { throw new Error(`Pregunta ${question.id} (${locale}): ${text}`); };
    const figure = id => {
      const ref = personRef(id, locale), retrato = personThumbnail(id), corto = t.cortos?.[id], nota = t.notas?.[id];
      return {id, nombre: ref.nombre, ...(corto ? {corto} : {}), ...(nota ? {nota} : {}), path: ref.path, fechas: datesOf(id, locale), retrato};
    };
    const shown = chart ? [...new Set(chart.filas.flatMap(row => row.ids))] : scene.nodes.map(node => node.id), figures = shown.map(figure);
    const forCard = person => ({id: person.id, nombre: person.nombre, ...(person.corto ? {corto: person.corto} : {}), fechas: person.fechas, imagen: largest(person.retrato), posicion: person.retrato?.position});
    for (const part of t.secciones) for (const n of part.fuentes) if (!question.fuentes[n]) fail(`no hay fuente ${n}`);
    if (!question.fuentes.length) fail('faltan las fuentes');
    const texts = [t.respuesta, ...t.secciones.map(part => part.texto)];
    const born = question.personas.map(id => byId[id].nac).filter(Number.isFinite), died = question.personas.map(id => byId[id].muer).filter(Number.isFinite);
    const persons = biographyLinks({id: `pregunta:${question.id}`, nac: Math.min(...born), muer: Math.max(...died)}, texts, linkIndex[locale], [...question.personas, ...(question.enlazar || []), ...shown]).map(({t: text, p}) => ({t: text, p}));
    const alias = Object.entries(t.alias || {}).map(([text, id]) => { if (!texts.some(part => part.includes(text))) fail(`el alias ${text} no aparece`); return {t: text, p: personRef(id, locale).path}; });
    const events = eventMentions(texts, MENTIONS[locale]).map(({t: text, p}) => ({t: text, p}));
    const readOn = [
      ...(question.eventos || []).map(id => { const event = EVENTOS.find(item => item.id === id); if (!event) fail(`no existe el acontecimiento ${id}`); return {nombre: event[locale].nombre, path: eventPath(eventRouteById(id), locale)}; }),
      ...await Promise.all((question.historias || []).map(async slug => { const es = `/es/historia/${slug}`, path = en ? translatedEquivalent(es, 'en') : es, file = en ? `public/english-meta/story-${path?.split('/').at(-1)}.json` : `public/historias-meta/${slug}.json`; if (!path || !await exists(file)) fail(`no existe la historia ${slug}`); return {nombre: (await readJson(file)).nombre, path}; })),
    ];
    const at = written.findIndex(item => item.question === question), rest = [...cards.slice(at + 1), ...cards.slice(0, at)];
    const others = [...rest.filter(card => card.tema === question.tema), ...rest.filter(card => card.tema !== question.tema)].slice(0, 4);
    await writeJson(`public/catalogos/${questionCatalogSlug(route, locale)}.json`, {
      id: question.id, slug: questionCatalogSlug(route, locale), path: questionPath(route, locale), nombre: t.pregunta, corta: t.corta, resumen: t.respuesta,
      grafico: chart || {tipo: 'arbol', ...scene}, figuras: figures, pie: t.pie,
      arbol: chart ? null : question.kin ? `/${locale}?atlas=1&vista=arbol&${question.kin.map(id => `conectar=${id}`).join('&')}` : `/${locale}?atlas=1&vista=arbol&${scene.nodes.map(node => `seleccion=${node.id}`).join('&')}`,
      tarjeta: {title: t.pregunta, answer: t.corta, detail: t.pie, archivo: route[locale], scene, people: figures.map(forCard), ends: question.cartel.map(id => forCard({...figure(id), ...(chart ? {corto: undefined} : {})}))},
      secciones: t.secciones, fuentes: question.fuentes.map(({titulo, url, es, en: english}) => ({titulo, url, localizador: en ? english : es})),
      enlaces: [...alias, ...persons.filter(person => !alias.some(item => item.p === person.p || item.t === person.t)), ...events.filter(event => !persons.some(person => person.t === event.t))],
      personas: question.personas.map(id => ({...personRef(id, locale), thumb: personThumbnail(id)})), seguir: readOn, otras: others,
    });
  }
  await writeJson(`public/catalogos/${QUESTION_INDEX_SLUG[locale]}.json`, {nombre: en ? 'Questions of history' : 'Preguntas de historia', slug: QUESTION_INDEX_SLUG[locale], path: QUESTION_INDEX[locale],
    temas: QUESTION_THEMES.filter(theme => cards.some(card => card.tema === theme.id)).map(theme => ({id: theme.id, nombre: theme[locale]})), items: cards});
}
// The profile of each person lists the questions about them (the ones in `personas`).
const about = new Map();
for (const {route, question} of written) for (const id of question.personas) about.set(id, [...(about.get(id) || []), {route, question}]);
for (const locale of ['es', 'en']) for (const [id, person] of people[locale]) {
  const list = (about.get(id) || []).map(({route, question}) => ({t: question[locale].pregunta, p: questionPath(route, locale), corta: question[locale].corta}));
  if (!list.length && !person.preguntas) continue;
  if (list.length) person.preguntas = list; else delete person.preguntas;
  await writeJson(locale === 'en' ? `public/english-meta/person-${TRANSLATED_PEOPLE.find(item => item.id === id).en}.json` : `public/personas-meta/${slugs[id]}.json`, person);
}
console.log(`Preguntas: ${written.length} páginas en cada idioma.`);
