// Relatives in the search: «abuelo de Carlos V», «Henry VIII's wives». Pure functions, without the records of the
// people: the ties come from public/catalogos/familia.json (scripts/generate/generate-home-search.mjs), which is asked for only
// when what is written names a relative. A person is its place among the people of the index.
import {normalizarBusquedaPublica as plain} from '../../domain/people/personLabels.js';
import {rankedMatches, romanNumeral} from './rankedMatches.js';

// Each kind of relative, for a man and for a woman.
const LABELS = {
  es: {
    parent: ['padre', 'madre'], grandparent: ['abuelo', 'abuela'], greatGrandparent: ['bisabuelo', 'bisabuela'], greatGreatGrandparent: ['tatarabuelo', 'tatarabuela'],
    child: ['hijo', 'hija'], grandchild: ['nieto', 'nieta'], greatGrandchild: ['bisnieto', 'bisnieta'], greatGreatGrandchild: ['tataranieto', 'tataranieta'],
    sibling: ['hermano', 'hermana'], halfSibling: ['medio hermano', 'media hermana'], uncle: ['tío', 'tía'], greatUncle: ['tío abuelo', 'tía abuela'],
    nephew: ['sobrino', 'sobrina'], greatNephew: ['sobrino nieto', 'sobrina nieta'], cousin: ['primo hermano', 'prima hermana'], secondCousin: ['primo segundo', 'prima segunda'],
    spouse: ['esposo', 'esposa'], parentInLaw: ['suegro', 'suegra'], siblingInLaw: ['cuñado', 'cuñada'], childInLaw: ['yerno', 'nuera'], stepparent: ['padrastro', 'madrastra'], stepchild: ['hijastro', 'hijastra'],
  },
  en: {
    parent: ['father', 'mother'], grandparent: ['grandfather', 'grandmother'], greatGrandparent: ['great-grandfather', 'great-grandmother'], greatGreatGrandparent: ['great-great-grandfather', 'great-great-grandmother'],
    child: ['son', 'daughter'], grandchild: ['grandson', 'granddaughter'], greatGrandchild: ['great-grandson', 'great-granddaughter'], greatGreatGrandchild: ['great-great-grandson', 'great-great-granddaughter'],
    sibling: ['brother', 'sister'], halfSibling: ['half-brother', 'half-sister'], uncle: ['uncle', 'aunt'], greatUncle: ['great-uncle', 'great-aunt'],
    nephew: ['nephew', 'niece'], greatNephew: ['great-nephew', 'great-niece'], cousin: ['first cousin', 'first cousin'], secondCousin: ['second cousin', 'second cousin'],
    spouse: ['husband', 'wife'], parentInLaw: ['father-in-law', 'mother-in-law'], siblingInLaw: ['brother-in-law', 'sister-in-law'], childInLaw: ['son-in-law', 'daughter-in-law'], stepparent: ['stepfather', 'stepmother'], stepchild: ['stepson', 'stepdaughter'],
  },
};
// Words of the search → {kind, sex, title}. A Spanish masculine plural takes in the women: «hijos», «tíos abuelos».
const WORDS = {es: new Map(), en: new Map()};
const learn = (locale, word, kind, sex, title = word) => WORDS[locale].set(plain(word), {kind, sex, title});
const pluralEs = word => word.replace(/([aeo])(?= |$)/g, '$1s');
const pluralEn = word => /wife$/.test(word) ? 'wives' : /-in-law$/.test(word) ? word.replace('-in-law', 's-in-law') : `${word}s`;
for (const [kind, [man, woman]] of Object.entries(LABELS.es)) {
  learn('es', man, kind, 'm'); learn('es', woman, kind, 'f');
  learn('es', pluralEs(man), kind, kind === 'childInLaw' ? 'm' : null); learn('es', pluralEs(woman), kind, 'f');
}
for (const [kind, [man, woman]] of Object.entries(LABELS.en)) {
  learn('en', man, kind, man === woman ? null : 'm'); learn('en', pluralEn(man), kind, man === woman ? null : 'm');
  if (man !== woman) { learn('en', woman, kind, 'f'); learn('en', pluralEn(woman), kind, 'f'); }
}
for (const [word, kind, sex, title] of [
  ['primo', 'cousin', 'm', 'primo hermano'], ['prima', 'cousin', 'f', 'prima hermana'], ['primos', 'cousin', null, 'primos hermanos'], ['primas', 'cousin', 'f', 'primas hermanas'],
  ['marido', 'spouse', 'm'], ['maridos', 'spouse', 'm'], ['mujer', 'spouse', 'f', 'esposa'], ['mujeres', 'spouse', 'f', 'esposas'], ['cónyuge', 'spouse', null], ['cónyuges', 'spouse', null], ['consorte', 'spouse', null, 'cónyuge'],
  ['biznieto', 'greatGrandchild', 'm', 'bisnieto'], ['biznieta', 'greatGrandchild', 'f', 'bisnieta'], ['biznietos', 'greatGrandchild', null, 'bisnietos'], ['biznietas', 'greatGrandchild', 'f', 'bisnietas'],
  ['hermanastro', 'halfSibling', 'm', 'medio hermano'], ['hermanastra', 'halfSibling', 'f', 'media hermana'], ['hermanastros', 'halfSibling', null, 'medios hermanos'], ['hermanastras', 'halfSibling', 'f', 'medias hermanas'],
]) learn('es', word, kind, sex, title);
for (const [one, many, kind] of [['parent', 'parents', 'parent'], ['grandparent', 'grandparents', 'grandparent'], ['great-grandparent', 'great-grandparents', 'greatGrandparent'], ['great-great-grandparent', 'great-great-grandparents', 'greatGreatGrandparent'],
  ['child', 'children', 'child'], ['grandchild', 'grandchildren', 'grandchild'], ['great-grandchild', 'great-grandchildren', 'greatGrandchild'], ['great-great-grandchild', 'great-great-grandchildren', 'greatGreatGrandchild'],
  ['sibling', 'siblings', 'sibling'], ['half-sibling', 'half-siblings', 'halfSibling'], ['spouse', 'spouses', 'spouse'], ['stepparent', 'stepparents', 'stepparent'], ['stepchild', 'stepchildren', 'stepchild']]) { learn('en', one, kind, null); learn('en', many, kind, null); }
for (const [word, kind, title] of [['cousin', 'cousin', 'first cousin'], ['cousins', 'cousin', 'first cousins'], ['consort', 'spouse', 'spouse'], ['parents in law', 'parentInLaw', 'parents-in-law']]) learn('en', word, kind, null, title);

const PATTERNS = Object.fromEntries(['es', 'en'].map(locale => {
  const words = [...WORDS[locale].keys()].sort((a, b) => b.length - a.length).join('|');
  return [locale, locale === 'es'
    ? [new RegExp(`^(?:quien(?:es)? (?:fue|fueron|era|eran|es|son) )?(?:el |la |los |las )?(?<word>${words})(?: (?<side>[mp]atern)[oa]s?)? (?:de|del) (?<name>.+)$`)]
    : [new RegExp(`^(?:who (?:was|were|is|are) )?(?:the )?(?:(?<side>[mp]atern)al )?(?<word>${words}) of (?<name>.+)$`),
      new RegExp(`^(?:who (?:was|were|is|are) )?(?<name>.+?) (?:(?<side>[mp]atern)al )?(?<word>${words})$`)]];
}));
const SIDED = new Set(['grandparent', 'greatGrandparent', 'greatGreatGrandparent', 'uncle', 'greatUncle', 'cousin', 'secondCousin']);

// What the search asks for, or null when it does not name a relative of someone. Both languages work on both sites.
export function readKin(query, locale = 'es') {
  // «Henry VIII’s wives», «James' sons».
  const text = plain(String(query).replace(/['’‘ʼ]s?(?=\s)/gi, ''));
  for (const language of locale === 'en' ? ['en', 'es'] : ['es', 'en']) for (const pattern of PATTERNS[language]) {
    const found = pattern.exec(text)?.groups;
    if (!found || found.name.length < 2 || (found.side && !SIDED.has(WORDS[language].get(found.word).kind))) continue;
    const {kind, sex, title} = WORDS[language].get(found.word);
    return {kind, sex, title, language, side: found.side ? found.side[0] : null, name: found.name};
  }
  return null;
}

const graphs = new WeakMap();
function graphOf(family) {
  if (!graphs.has(family)) {
    const children = family.p.map(() => []), partners = family.p.map(() => []);
    for (const list of [family.p, family.m]) list.forEach((parent, child) => { if (parent >= 0) children[parent].push(child); });
    family.c.forEach((others, one) => others.forEach(other => { partners[one].push(other); partners[other].push(one); }));
    graphs.set(family, {children, partners});
  }
  return graphs.get(family);
}

// The relatives of one kind: [{person, half, sides, through, doubt}]. `through` is the relative who makes the tie clear.
export function relativesOf(family, person, kind) {
  const {children, partners} = graphOf(family);
  const worst = (...list) => list.includes('d') ? 'd' : list.includes('i') ? 'i' : '';
  const doubt = (child, parent) => family.p[child] === parent ? family.dp[child] || '' : family.dm[child] || '';
  const start = [{person, sides: '', doubt: ''}];
  // One entry for each person; a tie without doubts goes before another with them.
  const unique = list => {
    const seen = new Map();
    for (const item of list) {
      const before = seen.get(item.person);
      if (!before) seen.set(item.person, {...item});
      else {
        if (before.doubt && !item.doubt) Object.assign(before, {through: item.through, doubt: ''});
        if (before.half && !item.half) before.half = false;
        for (const side of item.sides) if (!before.sides.includes(side)) before.sides += side;
      }
    }
    return [...seen.values()];
  };
  const up = list => unique(list.flatMap(item => [['p', family.p[item.person]], ['m', family.m[item.person]]].filter(([, parent]) => parent >= 0)
    .map(([side, parent]) => ({person: parent, through: item.person, sides: item.sides || side, doubt: worst(item.doubt, doubt(item.person, parent))}))));
  const down = list => unique(list.flatMap(item => children[item.person].map(child => ({person: child, through: item.person, sides: item.sides, doubt: worst(item.doubt, doubt(child, item.person))}))));
  const siblings = list => unique(list.flatMap(item => up([{...item, sides: ''}]).flatMap(parent => down([parent]).filter(other => other.person !== item.person).map(other => {
    const [mother, father] = [family.m, family.p].map(parents => [parents[item.person], parents[other.person]]);
    return {...other, through: item.person, sides: item.sides, half: [mother, father].some(([a, b]) => a !== b) && [mother, father].every(([a, b]) => a >= 0 && b >= 0)};
  }))));
  const wed = list => unique(list.flatMap(item => partners[item.person].map(other => ({person: other, through: item.person, sides: '', doubt: item.doubt}))));
  const own = new Set([person]), except = (list, others) => { const out = new Set([...others].map(item => item.person ?? item)); return list.filter(item => !out.has(item.person)); };
  const times = (step, count) => { let list = start; for (let i = 0; i < count; i++) list = step(list); return list; };
  const find = {
    parent: () => up(start), grandparent: () => times(up, 2), greatGrandparent: () => times(up, 3), greatGreatGrandparent: () => times(up, 4),
    child: () => down(start), grandchild: () => times(down, 2), greatGrandchild: () => times(down, 3), greatGreatGrandchild: () => times(down, 4),
    sibling: () => siblings(start), halfSibling: () => siblings(start).filter(item => item.half),
    uncle: () => except(siblings(up(start)), up(start)), greatUncle: () => except(siblings(times(up, 2)), times(up, 2)),
    nephew: () => except(down(siblings(start)), down(start)), greatNephew: () => except(times(down, 2) && down(down(siblings(start))), times(down, 2)),
    cousin: () => except(down(find.uncle()), siblings(start)), secondCousin: () => except(down(down(find.greatUncle())), [...siblings(start), ...find.cousin()]),
    spouse: () => wed(start), parentInLaw: () => up(wed(start)),
    siblingInLaw: () => unique([...siblings(wed(start)).map(item => ({...item, blood: true})), ...wed(siblings(start))]),
    childInLaw: () => wed(down(start)), stepparent: () => except(wed(up(start)), up(start)), stepchild: () => except(down(wed(start)), down(start)),
  };
  return except(find[kind](), own);
}

const COPY = {
  es: {of: ' de ', sides: {p: ['paterno', 'paterna'], m: ['materno', 'materna']}, childOf: ['hijo de', 'hija de'], parentOf: ['padre de', 'madre de'], siblingOf: ['hermano de', 'hermana de'], wedTo: ['casado con', 'casada con'], doubt: {d: 'parentesco discutido', i: 'parentesco deducido'}, none: 'sin datos en el Atlas'},
  en: {of: ' of ', sides: {p: 'paternal', m: 'maternal'}, childOf: ['son of', 'daughter of'], parentOf: ['father of', 'mother of'], siblingOf: ['brother of', 'sister of'], wedTo: ['married to', 'married to'], doubt: {d: 'disputed kinship', i: 'inferred kinship'}, none: 'not recorded in the Atlas'},
};
const THROUGH = {grandchild: 'childOf', greatGrandchild: 'childOf', greatGreatGrandchild: 'childOf', nephew: 'childOf', greatNephew: 'childOf', cousin: 'childOf', secondCousin: 'childOf', stepchild: 'childOf', parentInLaw: 'parentOf', childInLaw: 'wedTo', stepparent: 'wedTo'};
const capital = text => text && text[0].toUpperCase() + text.slice(1);
// The dates are the end of the line under each name: «Habsburgo · 1500–1558».
const yearsOf = item => { const last = (item.context || '').split(' · ').at(-1); return /\d/.test(last) ? last : ''; };
const birth = item => Number(/\d{3,4}/.exec(yearsOf(item))?.[0] || 9999);
const sided = (word, side, woman, language) => !side ? word : language === 'en' ? `${COPY.en.sides[side]} ${word}` : `${word} ${COPY.es.sides[side][woman ? 1 : 0]}`;
const many = title => /(s|children)$/.test(title);
// Written in the other language, it is said in the one of the page.
const inLocale = (asked, locale) => asked.language === locale ? asked
  : {...asked, language: locale, title: [...WORDS[locale].values()].find(word => word.kind === asked.kind && word.sex === asked.sex && many(word.title) === many(asked.title))?.title || LABELS[locale][asked.kind][asked.sex === 'f' ? 1 : 0]};
const sidedTitle = ({title, side, sex, language}) => side && language === 'es' && title.endsWith('s') ? `${sided(title, side, sex === 'f', 'es')}s` : sided(title, side, sex === 'f', language);

const RANK = /^(?:el |la |the )?(?:rey|reina|emperador|emperatriz|zar|zarina|papa|king|queen|emperor|empress|tsar|tsarina|pope) (?:de |of )?/;
// Whom the name may mean, the best known first: that very name; if nobody has it alone, those who begin with it («Enrique IV»
// de Francia, de Inglaterra, de Castilla) or are also called so; then the longer other names.
export function namedPeople(people, name, limit = 3) {
  const text = romanNumeral(plain(name)), names = people.map(item => [item.name, ...(item.aliases || [])].map(plain));
  for (const test of [([own]) => own === text, ([own, ...others]) => own.startsWith(`${text} `) || others.includes(text), list => list.some(other => other.startsWith(`${text} `))]) {
    const found = names.flatMap((list, place) => test(list) ? [place] : []);
    if (found.length) return found.slice(0, limit);
  }
  if (RANK.test(text)) return namedPeople(people, text.replace(RANK, ''), limit);
  const best = rankedMatches(people, name)[0];
  return best && best.score < 4 ? [people.indexOf(best.item)] : [];
}

const lists = new WeakMap();
const peopleOf = items => { if (!lists.has(items)) lists.set(items, items.filter(item => item.type === 'person')); return lists.get(items); };

// The answer: a group for each person whom the name may mean, with the relatives as rows of the search.
export function kinGroups(items, family, asked, locale = 'es') {
  const people = peopleOf(items);
  if (!asked || !family || family.p.length !== people.length) return [];
  const {kind, sex, side} = asked, copy = COPY[locale], labels = LABELS[locale], word = capital(sidedTitle(inLocale(asked, locale)));
  const groups = namedPeople(people, asked.name).map(subject => {
    const found = relativesOf(family, subject, kind).filter(item => (!sex || family.s[item.person] === sex) && (!side || item.sides.includes(side)));
    if (!/arent$/.test(kind)) found.sort((a, b) => birth(people[a.person]) - birth(people[b.person]));
    const title = `${word}${copy.of}${people[subject].name}`;
    if (!found.length) return {type: `kin-${subject}`, kin: true, title: `${title}: ${copy.none}`, total: 0, items: [people[subject]]};
    return {type: `kin-${subject}`, kin: true, title, total: found.length, items: found.map(item => {
      const person = people[item.person], gender = {m: 0, f: 1}[family.s[item.person]], through = people[item.through]?.name;
      const own = item.half && kind === 'sibling' ? 'halfSibling' : kind, one = SIDED.has(kind) && !/ousin$/.test(kind) && item.sides.length === 1 ? item.sides : '';
      const label = gender === undefined ? '' : capital(sided(labels[own][gender], one, gender === 1, locale));
      const link = kind === 'siblingInLaw' ? (item.blood ? 'siblingOf' : 'wedTo') : THROUGH[kind];
      return {...person, context: [label, link && gender !== undefined && `${copy[link][gender]} ${through}`, item.doubt && copy.doubt[item.doubt], yearsOf(person)].filter(Boolean).join(' · ')};
    })};
  });
  // Someone without that relative is worth saying only when nobody else has one.
  const full = groups.filter(group => group.total);
  return full.length ? full : groups.slice(0, 1);
}
