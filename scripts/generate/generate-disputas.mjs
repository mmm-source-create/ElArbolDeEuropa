// V17 · The page of disputed parentages, in public/catalogos (genealogias-discutidas.json, disputed-genealogies.json),
// and the link to it from the profile of each person. Runs after generate-preguntas. The parent marked `atlas` must be the
// one that the base records; a case without one must be about a person without parents.
import '../../src/features/public/tables/all.js';
import fs from 'node:fs/promises';
import {PERSONAS} from '../../src/data/personas.js';
import {TRANSLATED_PEOPLE} from '../../src/features/english/translatedRoutes.js';
import {buildBiographyLinkIndex, biographyLinks} from '../../src/domain/people/biographyLinks.js';
import {documentaryLife} from '../../src/domain/time/documentaryDates.js';
import {personThumbnail} from '../../src/features/public/personThumbnail.js';
import {DISPUTAS, DISPUTAS_TEXTO} from '../../src/content/disputas/disputas.js';
import {DISPUTES_PATH, DISPUTES_SLUG} from '../../src/content/disputas/rutas.js';

const readJson = async file => JSON.parse(await fs.readFile(file, 'utf8'));
const byId = Object.fromEntries(PERSONAS.map(person => [person.id, person]));
const slugs = await readJson('public/personas-meta/index.json');
const YEARS = /\b\d{1,2} (?:de )?\p{L}+ (?:de )?(?=\d{3,4})/gu;

for (const locale of ['es', 'en']) {
  const en = locale === 'en', files = new Map(), people = new Map();
  await Promise.all(en
    ? TRANSLATED_PEOPLE.map(async route => { const file = `public/english-meta/person-${route.en}.json`; files.set(route.id, file); people.set(route.id, await readJson(file)); })
    : Object.entries(slugs).map(async ([id, slug]) => { const file = `public/personas-meta/${slug}.json`; files.set(id, file); people.set(id, await readJson(file)); }));
  const pathOf = person => en ? person.path : `/es/persona/${person.slug}`;
  const index = buildBiographyLinkIndex([...people.values()].map(p => ({id: p.id, path: pathOf(p), names: [p.nombre, ...(p.aliases || [])], nac: p.nac, muer: p.muer})));
  const figure = id => {
    const person = people.get(id);
    if (!person) throw new Error(`Genealogías discutidas: ${id} no tiene ficha en ${locale}`);
    return {id, nombre: person.nombre, path: pathOf(person), fechas: documentaryLife(byId[id], locale).replace(YEARS, '').replace(/ [–-] /, '–'), retrato: personThumbnail(id)};
  };
  const casos = DISPUTAS.map(item => {
    const text = item[locale], person = byId[item.id], fail = message => { throw new Error(`Genealogías discutidas, ${item.id}: ${message}`); };
    if (!person) fail('no existe');
    if (item.campo ? !byId[person[item.campo]] : person.padre || person.madre) fail('la base no coincide con lo que dice la página');
    const hipotesis = text.hipotesis.map(({id, nombre, atlas, texto}) => {
      const known = atlas ? person[item.campo] : id;
      if (atlas && id && id !== known) fail(`el Atlas registra a ${known}`);
      return {texto, ...(atlas ? {atlas: true} : {}), ...(known ? figure(known) : {nombre})};
    });
    const texts = [text.contexto, ...hipotesis.map(option => option.texto), text.atlas];
    for (const id of item.enlazar) if (!byId[id]) fail(`no existe ${id}`);
    const enlaces = biographyLinks({id: item.id, nac: person.nac, muer: person.muer}, texts, index, [...item.enlazar, person.padre, person.madre].filter(Boolean)).map(({t, p}) => ({t, p}));
    return {ancla: item.ancla, pregunta: text.pregunta, persona: figure(item.id), contexto: text.contexto, hipotesis, atlas: text.atlas, enlaces,
      fuentes: item.fuentes.map(source => ({titulo: source.titulo, url: source.url, localizador: source[locale]}))};
  });
  const {nombre, resumen, criterios} = DISPUTAS_TEXTO[locale];
  await fs.writeFile(`public/catalogos/${DISPUTES_SLUG[locale]}.json`, JSON.stringify({nombre, slug: DISPUTES_SLUG[locale], path: DISPUTES_PATH[locale], resumen, criterios, casos}));
  for (const [id, person] of people) {
    const found = DISPUTAS.find(item => item.id === id);
    if (!found && !person.disputa) continue;
    if (found) person.disputa = {t: found[locale].pregunta, p: `${DISPUTES_PATH[locale]}#${found.ancla}`}; else delete person.disputa;
    await fs.writeFile(files.get(id), JSON.stringify(person));
  }
}
console.log(`Genealogías discutidas: ${DISPUTAS.length} casos en cada idioma.`);
