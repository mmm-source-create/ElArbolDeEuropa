// The index of the search of the site (src/features/search) and of the box of the home page, in
// public/catalogos/search-<language>.json: names and addresses only, never the records. The family ties, for searches such
// as «abuelo de Carlos V», go apart in familia.json, which the browser asks for only then. The people whom the
// other biographies and stories mention most go first, and that order settles equal matches («Isabel»). Runs last among the pages, whose catalogues it reads.
import '../../src/features/public/tables/all.js';
import fs from 'node:fs/promises';
import {PERSONAS} from '../../src/data/personas.js';
import {dynastyAliasesFor} from '../../src/data/dynastyNames.js';
import {collectionLabels} from '../../src/features/stories/storyThemes.js';
import {shortLife} from '../../src/domain/time/shortLife.js';
import {smallPortrait} from '../../src/features/public/portraitEntry.js';
import {sexIndex} from '../../src/domain/genealogy/kinship.js';
import {listaConyuges} from '../../src/domain/genealogy/relations.js';
import {armsOf} from '../../src/components/armsOf.js';
import {armsImage} from '../../src/components/armsImage.js';
import {TERRITORY_CLASSES, territoryLabel} from '../../src/features/public/territoryCatalog.js';

const read = async file => JSON.parse(await fs.readFile(`public/${file}.json`, 'utf8'));
const byId = new Map(PERSONAS.map(person => [person.id, person]));
// Spanish names stay searchable in English, but a name never repeats itself as its own alias.
const entry = ({aliases = [], ...item}) => {
  const others = [...new Set(aliases.filter(alias => alias && alias !== item.name))];
  return Object.fromEntries(Object.entries({...item, aliases: others}).filter(([, value]) => Array.isArray(value) ? value.length : value));
};

const mentions = new Map();
for (const dir of ['personas-meta', 'historias-meta']) await Promise.all((await fs.readdir(`public/${dir}`)).filter(file => file.endsWith('.json') && file !== 'index.json').map(async file => {
  const record = await read(`${dir}/${file.slice(0, -5)}`);
  for (const {p} of [...(record.enlacesBio || []), ...(record.pasos || []).flatMap(step => step.enlaces || [])]) mentions.set(p, (mentions.get(p) || 0) + 1);
}));
const weights = new Map((await read('catalogos/personas')).items.map(p => [p.id, 2 * (mentions.get(`/es/persona/${p.slug}`) || 0) + (p.relevancia || 0) / 4]));

async function index(locale) {
  const en = locale === 'en', items = async (es, english) => (await read(`catalogos/${en ? english : es}`)).items;
  const people = await items('personas', 'people-en'), stories = en ? (await read('english-meta/stories')).stories : await items('historias');
  return [
    ...people.toSorted((a, b) => weights.get(b.id) - weights.get(a.id)).map(p => {
      const portrait = smallPortrait(p.id, 96), years = shortLife(byId.get(p.id), locale);
      return entry({name: p.nombre, path: p.path || `/es/persona/${p.slug}`, type: 'person', context: [en ? p.role : byId.get(p.id).dinastia, years].filter(Boolean).join(' · '),
        aliases: [...(p.aliases || []), ...dynastyAliasesFor(p.dinastia), ...(p.searchAliases || []), p.sobrenombre], image: portrait?.src, position: portrait?.position});
    }),
    ...(await items('dinastias', 'dynasties-en')).map(d => {
      const arms = armsOf(d.key || d.nombre)?.imagen?.archivo;
      return entry({name: d.nombre, path: d.path || `/es/dinastia/${d.slug}`, type: 'dynasty', context: en ? `${d.total} ${d.total === 1 ? 'person' : 'people'}` : `${d.total} ${d.total === 1 ? 'persona' : 'personas'}`, aliases: [...(d.aliases || []), ...(d.searchAliases || [])], image: arms && armsImage(arms, 40)});
    }),
    ...(await items('territorios', 'territories-en')).map(t => entry({name: t.nombre, path: t.path || `/es/territorio/${t.slug}`, type: 'territory', context: territoryLabel(TERRITORY_CLASSES, t.clase, locale), aliases: [...(t.aliases || []), ...(t.searchAliases || [])]})),
    ...(await items('eventos', 'events-en')).map(e => entry({name: e.nombre, path: e.path, type: 'event', year: e.anio, context: [e.anio, e.lugar].filter(Boolean).join(' · ')})),
    ...stories.filter(s => s.disponible !== false).map(s => { const collections = collectionLabels(s, locale); return entry({name: s.nombre || s.titulo, path: s.path || `/es/historia/${s.slug}`, type: 'story', aliases: s.searchAliases || [], collections, context: collections.join(' · ')}); }),
    ...(await items('preguntas', 'questions')).map(q => entry({name: q.nombre, path: q.path, type: 'question', context: q.corta})),
    ...(await items('europa-por-anos', 'europe-by-year')).map(y => entry({name: y.nombre, path: y.path, type: 'year', year: y.anio, context: en ? `${y.estados} states and lands on the map` : `${y.estados} Estados y tierras en el mapa`})),
  ];
}
// Father, mother, spouses (each couple once) and man or woman, by the place of each person in the index, the same in both
// languages. `dp` and `dm`: a father or a mother that is disputed (d) or only inferred (i).
async function family() {
  const slugs = new Map((await read('catalogos/personas')).items.map(p => [p.id, p.slug])), ids = [...slugs.keys()].toSorted((a, b) => weights.get(b) - weights.get(a));
  const place = new Map(ids.map((id, i) => [id, i])), sex = sexIndex(PERSONAS), other = {m: 'f', f: 'm'};
  const spouses = id => listaConyuges(byId.get(id)).filter(spouse => place.has(spouse));
  const parents = field => ids.map(id => place.get(byId.get(id)[field]) ?? -1), doubts = {Padre: {}, Madre: {}};
  for (const id of ids) for (const {field, certainty} of (await read(`personas-meta/${slugs.get(id)}`)).claims || []) if (doubts[field] && ['disputed', 'inferred'].includes(certainty)) doubts[field][place.get(id)] = certainty[0];
  // The husband of a queen is a man, even when nothing else says it.
  const sexOf = id => sex(id) || other[spouses(id).map(sex).find(Boolean)] || '-';
  return {ids, p: parents('padre'), m: parents('madre'), s: ids.map(sexOf).join(''), c: ids.map((id, i) => spouses(id).map(spouse => place.get(spouse)).filter(spouse => spouse > i)), dp: doubts.Padre, dm: doubts.Madre};
}
const {ids, ...ties} = await family();
await fs.writeFile('public/catalogos/familia.json', JSON.stringify(ties));
for (const locale of ['es', 'en']) {
  const list = await index(locale);
  // The ties go by place, so the order of the people has to be this one.
  const paths = new Map((await read(`catalogos/${locale === 'en' ? 'people-en' : 'personas'}`)).items.map(p => [p.id, p.path || `/es/persona/${p.slug}`]));
  ids.forEach((id, i) => { if (list[i].path !== paths.get(id)) throw Error(`Family ties out of order: ${id}`); });
  await fs.writeFile(`public/catalogos/search-${locale}.json`, JSON.stringify({items: list}));
  console.log(`Buscador ${locale}: ${list.length} entradas.`);
}
