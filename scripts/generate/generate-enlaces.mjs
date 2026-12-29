// 8.6.0 · More links inside the texts of the site, after the person, story, house, territory, event and year
// generators, whose output it reads and completes:
//   · houses and territories named in biographies, story chapters, event and year pages and in the texts of
//     houses and territories (src/domain/links/entityLinks.js);
//   · people named in story chapters, with the rules of the biographies (src/domain/people/biographyLinks.js):
//     the chapter's protagonists settle shared names and its year stands for the subject's lifetime.
// Every link carries the place it goes to (`n`, the match of its text it falls on, when not the first one), so a
// name rejected in one place («Margarita de Austria») does not take the link meant for a later one («Austria»).
// The links it adds are recomputed on every run, so running it again leaves the files as one run would.
import '../../src/features/public/tables/all.js';
import fs from 'node:fs/promises';
import {TRANSLATED_PEOPLE,TRANSLATED_STORIES} from '../../src/features/english/translatedRoutes.js';
import {englishRoute} from '../../src/features/english/routes.js';
import {buildBiographyLinkIndex, biographyLinks, linkTextMatches} from '../../src/domain/people/biographyLinks.js';
import {buildEntityLinkIndex, entityMentions} from '../../src/domain/links/entityLinks.js';
import {dynastyTexts} from '../../src/domain/genealogy/dynastyTexts.js';
import {isThinTerritory} from '../../src/features/public/thinPages.js';
import {EVENTOS} from '../../src/content/eventos/index.js';

const readJson = async file => JSON.parse(await fs.readFile(file, 'utf8'));
const exists = file => fs.access(file).then(() => true, () => false);
const writeJson = (file, value) => fs.writeFile(file, JSON.stringify(value));
const list = async dir => (await fs.readdir(dir)).filter(f => f.endsWith('.json'));

const ENTITY_PATH = /^\/(?:es\/(?:territorio|dinastia)|en\/(?:territory|dynasty))\//;
const PERSON_PATH = /^\/(?:es\/persona|en\/person)\//;
const lived = p => Number.isFinite(p?.nac) || Number.isFinite(p?.muer)
  ? [Number.isFinite(p.nac) ? p.nac : p.muer - 60, Number.isFinite(p.muer) ? p.muer : p.nac + 60] : null;
const span = years => { const ok = years.filter(Number.isFinite); return ok.length ? [Math.min(...ok), Math.max(...ok)] : null; };

// People: the same indexes as the biographies.
const slugs = await readJson('public/personas-meta/index.json');
const peopleEs = new Map(), peopleEn = new Map(), personFiles = {es: new Map(), en: new Map()};
for (const [id, slug] of Object.entries(slugs)) { peopleEs.set(id, await readJson(`public/personas-meta/${slug}.json`)); personFiles.es.set(id, `public/personas-meta/${slug}.json`); }
for (const route of TRANSLATED_PEOPLE) {
  const file = `public/english-meta/person-${route.en}.json`;
  if (await exists(file)) { peopleEn.set(route.id, await readJson(file)); personFiles.en.set(route.id, file); }
}
const personIndex = {
  es: buildBiographyLinkIndex([...peopleEs.values()].map(p => ({id: p.id, path: `/es/persona/${p.slug}`, names: [p.nombre, ...(p.aliases || [])], nac: p.nac, muer: p.muer}))),
  en: buildBiographyLinkIndex([...peopleEn.values()].map(p => ({id: p.id, path: p.path, names: [p.nombre, ...(p.aliases || [])], nac: p.nac, muer: p.muer}))),
};

// Houses and territories: every page with something of its own, in each language.
const pages = {es: [], en: []};
for (const f of await list('public/dinastias-meta')) if (f !== 'index.json') pages.es.push({file: `public/dinastias-meta/${f}`, kind: 'dinastia', path: `/es/dinastia/${f.slice(0, -5)}`});
for (const f of await list('public/territorios-meta')) if (f !== 'index.json') pages.es.push({file: `public/territorios-meta/${f}`, kind: 'territorio', path: `/es/territorio/${f.slice(0, -5)}`});
for (const f of await list('public/english-meta')) {
  if (f.startsWith('dynasty-')) pages.en.push({file: `public/english-meta/${f}`, kind: 'dinastia'});
  else if (f.startsWith('territory-')) pages.en.push({file: `public/english-meta/${f}`, kind: 'territorio'});
}
const targets = {es: [], en: []};
for (const locale of ['es', 'en']) for (const page of pages[locale]) {
  const data = await readJson(page.file);
  page.data = data;
  page.path = data.path || page.path;
  if (!data?.nombre || !page.path?.startsWith(`/${locale}/`)) continue;
  if (page.kind === 'territorio' && (isThinTerritory(data) || data.naturaleza === 'agrupacion')) continue;
  page.span = page.kind === 'dinastia'
    ? span((data.miembros || []).flatMap(p => [p.nac, p.muer]))
    : span([...(data.gobiernos || []).flatMap(g => [g.desde, g.hasta]), ...(data.evolucion || []).map(e => Number(e.anio))]);
  targets[locale].push({kind: page.kind, path: page.path, names: [data.nombre, ...(page.kind === 'dinastia' ? data.aliases || [] : [])], span: page.span});
}
const blocked = locale => [...personIndex[locale].byForm.keys(), ...EVENTOS.flatMap(e => [e[locale].nombre, ...(e[locale].alias || [])])];
// A name that the texts of the site also use as an ordinary word, in lower case («como», «mark»; fifty times or more, so that adjectives such as «navarra» do not count), is a territory
// only after a title or a rank («lago de Como» stays without a link, «señor de Como» has one).
const corpus = {es: [], en: []};
for (const [locale, people] of [['es', peopleEs], ['en', peopleEn]]) for (const p of people.values()) corpus[locale].push(...(p.biografiaExtensa?.length ? p.biografiaExtensa.map(part => part.texto) : [p.biografia || p.resumen || p.summary]));
const commonWords = locale => {
  const words = new Map();
  for (const text of corpus[locale]) for (const word of String(text || '').match(/(?<![\p{L}])\p{Ll}[\p{L}'’-]*/gu) || []) words.set(word, (words.get(word) || 0) + 1);
  return targets[locale].filter(t => t.kind === 'territorio' && (words.get(t.names[0].toLowerCase()) || 0) >= 50).map(t => t.names[0]);
};
const rankOnly = {es: commonWords('es'), en: commonWords('en')};
console.log(`Territorios que también son palabras corrientes (solo tras un título): ${rankOnly.es.join(', ')} · ${rankOnly.en.join(', ')}`);
const entityIndex = {es: buildEntityLinkIndex(targets.es, 'es', blocked('es'), rankOnly.es), en: buildEntityLinkIndex(targets.en, 'en', blocked('en'), rankOnly.en)};

// Joins the links a text had with the new ones, each new one placed where it was found: a new link whose place
// is taken by a longer text, or that would move an old one, is left out. Old links keep their first match.
function place(texts, old, found) {
  const firstOf = matches => link => matches.get(link.t)?.[0];
  const oldMatches = linkTextMatches(texts, old);
  const want = new Map(old.map(link => [link, firstOf(oldMatches)(link)]));
  let fresh = found.filter((link, i) => !old.some(o => o.t === link.t || o.p === link.p) && found.findIndex(other => other.t === link.t) === i);
  for (;;) {
    const all = [...old, ...fresh], matches = linkTextMatches(texts, all);
    const at = (link, pos) => (matches.get(link.t) || []).findIndex(m => pos && m.para === pos.para && m.at === pos.at);
    const lostOld = old.find(link => want.get(link) && at(link, want.get(link)) < 0);
    if (lostOld) { const pos = want.get(lostOld); fresh = fresh.filter(link => !(link.para === pos.para && link.at <= pos.at && link.at + link.t.length > pos.at)); continue; }
    const lost = fresh.find(link => at(link, link) < 0);
    if (lost) { fresh = fresh.filter(link => link !== lost); continue; }
    return [
      ...old.map(link => { const n = want.get(link) ? at(link, want.get(link)) : 0; return n > 0 ? {t: link.t, p: link.p, n} : {t: link.t, p: link.p}; }),
      ...fresh.map(link => { const n = at(link, link); return n > 0 ? {t: link.t, p: link.p, n} : {t: link.t, p: link.p}; }),
    ];
  }
}
const stripped = (links, drop) => (links || []).filter(link => !drop.test(link.p)).map(({t, p}) => ({t, p}));
const count = {};
const tally = (key, before, after) => { count[key] ||= [0, 0]; count[key][0] += after.length - before.length; if (after.length > before.length) count[key][1]++; };

// 1. Biographies.
for (const locale of ['es', 'en']) for (const [id, person] of locale === 'en' ? peopleEn : peopleEs) {
  const texts = person.biografiaExtensa?.length ? person.biografiaExtensa.map(part => part.texto) : [person.biografia || (locale === 'en' ? person.summary : person.resumen)];
  const old = stripped(person.enlacesBio, ENTITY_PATH);
  const links = place(texts, old, entityMentions(texts, entityIndex[locale], {life: lived(person)}));
  tally(`biografías ${locale}`, old, links);
  const before = JSON.stringify(person.enlacesBio || []);
  if (links.length) person.enlacesBio = links; else delete person.enlacesBio;
  if (JSON.stringify(person.enlacesBio || []) !== before) await writeJson(personFiles[locale].get(id), person);
}

// 2. Houses and territories.
const entityTexts = (data, kind) => kind === 'dinastia' ? dynastyTexts(data) : [data.resumen, data.historia?.origen, data.historia?.gobierno, data.historia?.desenlace, ...(data.evolucion || []).map(item => item.texto), ...(data.instituciones || []).map(item => item.texto)];
for (const locale of ['es', 'en']) for (const page of pages[locale]) {
  const data = page.data;
  if (!data?.nombre) continue;
  const texts = entityTexts(data, page.kind), old = stripped(data.enlaces, ENTITY_PATH);
  // V12: `sinEnlace` also covers places (the «León» in «Enrique el León» is not the kingdom).
  const links = place(texts, old, entityMentions(texts, entityIndex[locale], {life: page.span, skip: [page.path]})).filter(({t}) => !data.sinEnlace?.includes(t));
  tally(`${page.kind === 'dinastia' ? 'casas' : 'territorios'} ${locale}`, old, links);
  const before = JSON.stringify(data.enlaces || []);
  if (links.length) data.enlaces = links; else delete data.enlaces;
  if (JSON.stringify(data.enlaces || []) !== before) await writeJson(page.file, data);
}

// 3. Event and year pages.
for (const f of await list('public/catalogos')) {
  if (!/^(evento|event|anio|year)-/.test(f)) continue;
  const file = `public/catalogos/${f}`, data = await readJson(file), locale = /^(event|year)-/.test(f) ? 'en' : 'es';
  if (!Array.isArray(data.secciones)) continue;
  const texts = [data.resumen, ...data.secciones.map(part => part.texto)], old = stripped(data.enlaces, ENTITY_PATH);
  const year = Number(data.anio);
  const links = place(texts, old, entityMentions(texts, entityIndex[locale], {life: Number.isFinite(year) ? [year - 50, year + 10] : null}));
  tally(`${/^(evento|event)-/.test(f) ? 'acontecimientos' : 'años'} ${locale}`, old, links);
  if (JSON.stringify(links) !== JSON.stringify(data.enlaces || [])) { if (links.length) data.enlaces = links; else delete data.enlaces; await writeJson(file, data); }
}

// 4. Story chapters: people, houses and territories, after the events of generate-eventos. A story is written
// whole in its own file and again in one file per chapter; all of them get the same links.
async function storyFiles(base) {
  const files = [`${base}.json`];
  const dir = `${base}/capitulo`;
  if (await exists(dir)) for (const f of await list(dir)) files.push(`${dir}/${f}`);
  return files;
}
const stories = [];
for (const f of await list('public/historias-meta')) if (f !== 'index.json') stories.push({locale: 'es', base: `public/historias-meta/${f.slice(0, -5)}`});
for (const route of TRANSLATED_STORIES) {
  const page = englishRoute(`/en/story/${route.en}`);
  if (page && await exists(`public/english-meta/${page.slug}.json`)) stories.push({locale: 'en', base: `public/english-meta/${page.slug}`, esSlug: route.es});
}
const yearsEs = new Map();
for (const story of stories.filter(s => s.locale === 'es')) yearsEs.set(story.base.split('/').pop(), (await readJson(`${story.base}.json`)).pasos?.map(step => Number(step.anio)) || []);
for (const story of stories) {
  const main = await readJson(`${story.base}.json`);
  if (!Array.isArray(main.pasos)) continue;
  const cast = [...new Set(main.pasos.flatMap(step => step.personas || [step.persona]).filter(Boolean))];
  const computed = main.pasos.map((step, i) => {
    const year = Number(step.anio ?? (story.esSlug ? yearsEs.get(story.esSlug)?.[i] : NaN));
    const life = Number.isFinite(year) ? [year - 50, year + 10] : null;
    const texts = [step.texto];
    const old = (step.enlaces || []).filter(link => !ENTITY_PATH.test(link.p) && !PERSON_PATH.test(link.p)).map(({t, p}) => ({t, p}));
    const related = [...new Set([...(step.personas || [step.persona]), ...cast].filter(Boolean))];
    const people = life ? biographyLinks({id: `historia:${story.base}:${i}`, nac: life[0], muer: life[1]}, texts, personIndex[story.locale], related).map(({t, p}) => ({t, p, para: 0, at: step.texto.search(new RegExp(`(?<![\\p{L}\\p{N}])${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'u'))})) : [];
    const places = entityMentions(texts, entityIndex[story.locale], {life});
    const links = place(texts, old, [...people, ...places].sort((a, b) => a.at - b.at));
    tally(`capítulos ${story.locale}`, old, links);
    return links;
  });
  for (const file of await storyFiles(story.base)) {
    const data = file === `${story.base}.json` ? main : await readJson(file);
    if (!Array.isArray(data.pasos) || data.pasos.length !== computed.length) continue;
    const before = JSON.stringify(data.pasos);
    data.pasos.forEach((step, i) => { if (computed[i].length) step.enlaces = computed[i]; else delete step.enlaces; });
    if (JSON.stringify(data.pasos) !== before) await writeJson(file, data);
  }
}
console.log(`Enlaces nuevos (8.6.0): ${Object.entries(count).map(([key, [links, pages]]) => `${key} +${links} en ${pages}`).join(' · ')}`);
