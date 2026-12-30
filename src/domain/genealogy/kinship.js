// V17 · How two people were related, in words: «primos hermanos», «Carlos V era sobrino de Catalina de Aragón, esposa de
// Enrique VIII». It reads only recorded parents and marriages; the closest tie wins, and a distant common ancestor never
// hides a close marriage. The cards to share (src/features/kinship) and the question pages use it.
import {listaConyuges} from './relations.js';

const LIMIT = 12;

// Every recorded ancestor of a person with its distance and the child through whom it was reached.
export function ancestorSteps(byId, id) {
  const steps = new Map([[id, {distance: 0, child: null}]]), queue = [id];
  for (const current of queue) {
    const {distance} = steps.get(current);
    if (distance >= LIMIT) continue;
    for (const parent of [byId[current]?.padre, byId[current]?.madre]) if (parent && byId[parent] && !steps.has(parent)) {
      steps.set(parent, {distance: distance + 1, child: current});
      queue.push(parent);
    }
  }
  return steps;
}
// From the person up to the ancestor, both included.
const lineTo = (steps, ancestor) => {
  const line = [ancestor];
  for (let child = steps.get(ancestor).child; child; child = steps.get(child).child) line.unshift(child);
  return line;
};

// The closest common ancestor, or the couple they were, or null.
export function bloodTie(byId, a, b) {
  if (!byId[a] || !byId[b] || a === b) return null;
  const up = ancestorSteps(byId, a), other = ancestorSteps(byId, b);
  const common = [...up.keys()].filter(id => other.has(id)).map(id => ({id, da: up.get(id).distance, db: other.get(id).distance}))
    .sort((x, y) => x.da + x.db - y.da - y.db || Math.abs(x.da - x.db) - Math.abs(y.da - y.db) || x.id.localeCompare(y.id));
  if (!common.length) return null;
  const {da, db} = common[0];
  const nearest = common.filter(item => item.da === da && item.db === db);
  const lineOf = id => ({lineA: lineTo(up, id), lineB: lineTo(other, id)});
  let first = nearest[0].id, couple = null;
  if (da && db) for (const {id} of nearest) {
    const {lineA, lineB} = lineOf(id), childA = byId[lineA.at(-2)], childB = byId[lineB.at(-2)];
    const partner = childA.padre === id ? childA.madre : childA.padre;
    if (partner && byId[partner] && partner === (childB.padre === id ? childB.madre : childB.padre)) {
      // The father goes first.
      [first, couple] = childA.padre === id ? [id, partner] : [partner, id];
      break;
    }
  }
  const {lineA, lineB} = lineOf(first);
  if (couple) return {da, db, ancestors: [first, couple], lineA, lineB, half: false};
  // Brothers and sisters of one parent only when both other parents are recorded and are not the same.
  const others = da && db ? [byId[lineA.at(-2)], byId[lineB.at(-2)]].map(child => child.padre === first ? child.madre : child.padre) : [];
  return {da, db, ancestors: [first], lineA, lineB, half: others.length === 2 && others.every(Boolean) && others[0] !== others[1]};
}

// The tie to tell: {kind: 'pareja' | 'sangre' | 'afinidad' | 'concuñados', …} or null when no close one is recorded.
export function kinshipBetween(byId, a, b) {
  if (!byId[a] || !byId[b] || a === b) return null;
  const blood = bloodTie(byId, a, b);
  const partners = id => listaConyuges(byId[id]).filter(other => byId[other]);
  if (partners(a).includes(b)) return {kind: 'pareja', a, b, blood};
  const ties = [];
  for (const spouse of partners(a)) if (spouse !== b) { const tie = bloodTie(byId, spouse, b); if (tie) ties.push({kind: 'afinidad', a, b, married: a, spouse, relative: b, tie}); }
  for (const spouse of partners(b)) if (spouse !== a) { const tie = bloodTie(byId, spouse, a); if (tie) ties.push({kind: 'afinidad', a, b, married: b, spouse, relative: a, tie}); }
  for (const one of partners(a)) for (const two of partners(b)) if (one !== two) { const tie = bloodTie(byId, one, two); if (tie?.da === 1 && tie.db === 1) ties.push({kind: 'concuñados', a, b, spouses: [one, two], tie}); }
  const size = ({tie, kind}) => tie.da + tie.db + (kind === 'concuñados' ? 2 : 1);
  const near = ties.filter(item => item.tie.da + item.tie.db <= 5).sort((x, y) => size(x) - size(y))[0] || null;
  const bloodSize = blood ? blood.da + blood.db : Infinity;
  if (blood && (!near || bloodSize <= Math.max(6, size(near)))) return {kind: 'sangre', a, b, tie: blood};
  if (near) return {...near, blood};
  return blood ? {kind: 'sangre', a, b, tie: blood} : null;
}

// Man or woman, from what the base records: whose father or mother they are, their marriages, their title and, last, the
// first name of people already known. Returns 'm', 'f' or null; an unknown one gets a neutral wording.
const FEMALE = /\b(reina|emperatriz|zarina|archiduquesa|duquesa|condesa|princesa|marquesa|infanta|señora|margravina|landgravina|baronesa|abadesa|queen|empress|tsarina|archduchess|duchess|countess|princess|marchioness|lady|electress|abbess)\b/i;
const MALE = /\b(rey|emperador|zar|archiduque|duque|conde|príncipe|marqués|infante|señor|papa|cardenal|obispo|arzobispo|elector|margrave|landgrave|sultán|dux|king|emperor|tsar|archduke|duke|count|earl|prince|marquis|lord|pope|cardinal|bishop|sultan|doge)\b/i;
export function sexIndex(people) {
  const known = new Map(), names = new Map();
  for (const person of people) { if (person.padre) known.set(person.padre, 'm'); if (person.madre) known.set(person.madre, 'f'); }
  for (const person of people) if (!known.has(person.id)) {
    const title = person.titulo || '', female = FEMALE.test(title), male = MALE.test(title);
    if (female !== male) known.set(person.id, female ? 'f' : 'm');
  }
  const firstName = person => String(person.nombre || '').split(/\s+/)[0];
  for (const person of people) if (known.has(person.id)) {
    const count = names.get(firstName(person)) || {m: 0, f: 0};
    count[known.get(person.id)]++; names.set(firstName(person), count);
  }
  return id => {
    if (known.has(id)) return known.get(id);
    const person = people.find(item => item.id === id), count = person && names.get(firstName(person));
    if (!count) return null;
    return count.f > 4 * count.m ? 'f' : count.m > 4 * count.f ? 'm' : null;
  };
}

const ES = {
  parent: [null, ['padre', 'madre'], ['abuelo', 'abuela'], ['bisabuelo', 'bisabuela'], ['tatarabuelo', 'tatarabuela']],
  uncle: [null, null, ['tío', 'tía'], ['tío abuelo', 'tía abuela'], ['tío bisabuelo', 'tía bisabuela']],
  cousin: [null, null, ['primo hermano', 'prima hermana'], ['primo segundo', 'prima segunda'], ['primo tercero', 'prima tercera'], ['primo cuarto', 'prima cuarta']],
};
const EN = {
  parent: [null, ['father', 'mother'], ['grandfather', 'grandmother'], ['great-grandfather', 'great-grandmother'], ['great-great-grandfather', 'great-great-grandmother']],
  uncle: [null, null, ['uncle', 'aunt'], ['great-uncle', 'great-aunt'], ['great-great-uncle', 'great-great-aunt']],
  cousin: [null, null, 'first cousin', 'second cousin', 'third cousin', 'fourth cousin'],
};
const joinEs = ([one, two]) => two ? `${one} ${/^h?[ií](?![aeo])/i.test(two) ? 'e' : 'y'} ${two}` : one;
const joinEn = ([one, two]) => two ? `${one} and ${two}` : one;
export const joinNames = (names, locale) => (locale === 'en' ? joinEn : joinEs)(names);

// The words of a tie. `name` and `sex` take an identifier. Returns {short, text}: the answer in one line, and the
// sentence that explains it.
export function kinshipWords(kin, {name, sex, locale = 'es'}) {
  if (!kin) return null;
  const en = locale === 'en', words = en ? EN : ES;
  const gender = (pair, id) => typeof pair === 'string' ? pair : pair[sex(id) === 'f' ? 1 : 0];
  const parentWord = (id, distance) => words.parent[distance] ? gender(words.parent[distance], id) : null;
  const of = (word, id) => en ? `${name(id)}’s ${word}` : `${word} de ${name(id)}`;
  // «A was … of B», with A the closer to the common ancestor.
  const relation = (tie, one, two) => {
    let {da, db, lineB} = tie;
    if (da > db) return relation({...tie, da: db, db: da, lineA: tie.lineB, lineB: tie.lineA}, two, one);
    if (!da) return {who: one, word: parentWord(one, db), of: two, far: db};
    if (da === 1 && db === 1) return {who: one, of: two, word: en ? `${tie.half ? 'half-' : ''}${gender(['brother', 'sister'], one)}` : `${tie.half ? gender(['medio ', 'media '], one) : ''}${gender(['hermano', 'hermana'], one)}`, sibling: true};
    if (da === 1) return {who: one, of: two, word: words.uncle[db] && gender(words.uncle[db], one)};
    if (!words.cousin[da]) return {who: one, of: two, word: null};
    const word = gender(words.cousin[da], one);
    if (da === db) return {who: one, of: two, word, cousins: true};
    // A cousin of an ancestor of the other: said with that ancestor's name.
    const through = lineB[db - da];
    return {who: one, of: two, word, through, throughWord: parentWord(through, db - da), far: db - da};
  };
  const shared = tie => (en ? joinEn : joinEs)(tie.ancestors.map(name));
  const plural = (tie, one, two) => {
    const women = sex(one) === 'f' && sex(two) === 'f';
    if (tie.da === 1) return en ? `${tie.half ? 'half-' : ''}${women ? 'sisters' : sex(one) === 'm' && sex(two) === 'm' ? 'brothers' : 'siblings'}` : `${tie.half ? (women ? 'medias ' : 'medios ') : ''}${women ? 'hermanas' : 'hermanos'}`;
    if (en) return `${words.cousin[tie.da]}s`;
    return {2: ['primos hermanos', 'primas hermanas'], 3: ['primos segundos', 'primas segundas'], 4: ['primos terceros', 'primas terceras'], 5: ['primos cuartos', 'primas cuartas']}[tie.da][women ? 1 : 0];
  };
  // «Enrique VII e Isabel de York eran bisabuelos de María y abuelos de Isabel».
  const ancestorsWord = (tie, distance) => {
    if (tie.ancestors.length < 2) return parentWord(tie.ancestors[0], distance);
    return (en ? [null, 'parents', 'grandparents', 'great-grandparents', 'great-great-grandparents'] : [null, 'padres', 'abuelos', 'bisabuelos', 'tatarabuelos'])[distance];
  };
  const distant = (tie, one, two) => {
    const many = tie.ancestors.length > 1, wordOne = ancestorsWord(tie, tie.da), wordTwo = ancestorsWord(tie, tie.db);
    if (wordOne && tie.da === tie.db) return en ? `${shared(tie)} ${many ? 'were' : 'was a'} ${wordOne} of both.` : `${shared(tie)} ${many ? 'eran' : 'era'} ${wordOne} de los dos.`;
    if (wordOne && wordTwo) return en
      ? `${shared(tie)} ${many ? 'were' : 'was'} ${of(wordOne, one)} and ${of(wordTwo, two)}.`
      : `${shared(tie)} ${many ? 'eran' : 'era'} ${of(wordOne, one)} y ${of(wordTwo, two)}.`;
    return tie.da === tie.db
      ? (en ? `Both descended from ${shared(tie)}, ${tie.da} generations back.` : `Los dos descendían de ${shared(tie)}, ${tie.da} generaciones atrás.`)
      : (en ? `Both descended from ${shared(tie)}: ${tie.da} generations back for ${name(one)} and ${tie.db} for ${name(two)}.` : `Los dos descendían de ${shared(tie)}: ${tie.da} generaciones atrás en el caso de ${name(one)} y ${tie.db} en el de ${name(two)}.`);
  };
  const blood = (tie, one, two) => {
    const r = relation(tie, one, two);
    if (r.sibling || r.cousins) {
      const together = plural(tie, one, two);
      const kinOf = tie.da === 1 ? (en ? `Both were children of ${shared(tie)}.` : `${sex(one) === 'f' && sex(two) === 'f' ? 'Las dos eran hijas' : 'Los dos eran hijos'} de ${shared(tie)}.`)
        : tie.da === 2 ? (en ? `Both were grandchildren of ${shared(tie)}.` : `${sex(one) === 'f' && sex(two) === 'f' ? 'Las dos eran nietas' : 'Los dos eran nietos'} de ${shared(tie)}.`) : distant(tie, one, two);
      return {short: en ? `They were ${together}` : `Eran ${together}`, text: kinOf};
    }
    if (r.word && r.through) return {
      short: en ? `${name(r.who)} was a ${r.word} of ${name(r.through)}, ${r.throughWord ? of(r.throughWord, r.of) : `an ancestor of ${name(r.of)}`}` : `${name(r.who)} era ${r.word} de ${name(r.through)}, ${r.throughWord ? of(r.throughWord, r.of) : `antepasad${sex(r.through) === 'f' ? 'a' : 'o'} de ${name(r.of)}`}`,
      text: distant(tie, one, two)};
    if (r.word) return {short: en ? `${name(r.who)} was ${of(r.word, r.of)}` : `${name(r.who)} era ${of(r.word, r.of)}`, text: tie.da && tie.db ? distant(tie, one, two) : ''};
    if (!tie.da || !tie.db) return {short: en ? `${name(r.of)} descended from ${name(r.who)}` : `${name(r.of)} descendía de ${name(r.who)}`, text: en ? `There are ${r.far} generations between them.` : `Los separan ${r.far} generaciones.`};
    return {short: en ? 'They were distant relatives' : 'Eran parientes lejanos', text: distant(tie, one, two)};
  };
  if (kin.kind === 'sangre') return blood(kin.tie, kin.a, kin.b);
  if (kin.kind === 'pareja') {
    const also = kin.blood && kin.blood.da + kin.blood.db <= 8 ? blood(kin.blood, kin.a, kin.b) : null;
    return {short: en ? 'They were married' : 'Estuvieron casados', text: also ? `${en ? also.short.replace(/^They were/, 'They were also') : also.short.replace(/^Eran/, 'Además eran')}. ${also.text}`.trim() : ''};
  }
  if (kin.kind === 'concuñados') {
    const [one, two] = kin.spouses, sisters = sex(one) === 'f' && sex(two) === 'f', brothers = sex(one) === 'm' && sex(two) === 'm';
    const half = kin.tie.half;
    return {short: en ? `They married two ${half ? 'half-' : ''}${sisters ? 'sisters' : brothers ? 'brothers' : 'siblings'}` : `Se casaron con dos ${half ? (sisters ? 'medias ' : 'medios ') : ''}${sisters ? 'hermanas' : 'hermanos'}`,
      text: en ? `${name(kin.a)} married ${name(one)}, and ${name(kin.b)} married ${name(two)}.` : `${name(kin.a)} se casó con ${name(one)}, y ${name(kin.b)}, con ${name(two)}.`};
  }
  // By marriage: what the spouse was to the other.
  const {married, spouse, relative, tie} = kin;
  const r = relation(tie, spouse, relative), wed = en ? 'married' : 'se casó con';
  const phrase = r.who === spouse
    ? r.word && !r.through ? (en ? of(r.word, relative) : of(r.word, relative)) : null
    : r.word && !r.through ? inverse(r, tie) : null;
  function inverse(r, tie) {
    const down = Math.max(tie.da, tie.db);
    const female = sex(spouse) === 'f';
    const list = tie.da === 0 || tie.db === 0
      ? (en ? [null, ['son', 'daughter'], ['grandson', 'granddaughter'], ['great-grandson', 'great-granddaughter'], ['great-great-grandson', 'great-great-granddaughter']] : [null, ['hijo', 'hija'], ['nieto', 'nieta'], ['bisnieto', 'bisnieta'], ['tataranieto', 'tataranieta']])
      : (en ? [null, null, ['nephew', 'niece'], ['great-nephew', 'great-niece'], ['great-great-nephew', 'great-great-niece']] : [null, null, ['sobrino', 'sobrina'], ['sobrino nieto', 'sobrina nieta'], ['sobrino bisnieto', 'sobrina bisnieta']]);
    return list[down] ? of(list[down][female ? 1 : 0], relative) : null;
  }
  const cousin = r.through ? (en ? `a relative of ${name(relative)}` : `pariente de ${name(relative)}`) : null;
  return {short: `${name(married)} ${wed} ${name(spouse)}, ${phrase || cousin || (en ? `a relative of ${name(relative)}` : `pariente de ${name(relative)}`)}`,
    text: en ? 'They were related by marriage, not by blood.' : 'Era un parentesco por matrimonio, no de sangre.',
    distant: kin.blood ? distant(kin.blood, kin.a, kin.b) : ''};
}

// What `a` was to `b`, in two or three words: «Tía de Carlos V», «Suegro de Enrique VIII». Only ties that a reader
// recognises at once; null for the rest, and when it is not recorded whether `a` was a man or a woman.
const CHILD = {
  es: [null, ['hijo', 'hija'], ['nieto', 'nieta'], ['bisnieto', 'bisnieta'], ['tataranieto', 'tataranieta']],
  en: [null, ['son', 'daughter'], ['grandson', 'granddaughter'], ['great-grandson', 'great-granddaughter'], ['great-great-grandson', 'great-great-granddaughter']],
};
const NEPHEW = {
  es: [null, null, ['sobrino', 'sobrina'], ['sobrino nieto', 'sobrina nieta'], ['sobrino bisnieto', 'sobrina bisnieta']],
  en: [null, null, ['nephew', 'niece'], ['great-nephew', 'great-niece'], ['great-great-nephew', 'great-great-niece']],
};
const IN_LAW = {
  es: {spouse: ['esposo', 'esposa'], sibling: ['cuñado', 'cuñada'], parent: ['suegro', 'suegra'], child: ['yerno', 'nuera'], stepparent: ['padrastro', 'madrastra'], stepchild: ['hijastro', 'hijastra']},
  en: {spouse: ['husband', 'wife'], sibling: ['brother-in-law', 'sister-in-law'], parent: ['father-in-law', 'mother-in-law'], child: ['son-in-law', 'daughter-in-law'], stepparent: ['stepfather', 'stepmother'], stepchild: ['stepson', 'stepdaughter']},
};
export function kinLabel(byId, a, b, {name, sex, locale = 'es'}) {
  if (!byId[a] || !byId[b] || a === b || !sex(a)) return null;
  const en = locale === 'en', words = en ? EN : ES, own = CHILD[locale], law = IN_LAW[locale];
  const say = pair => {
    if (!pair) return null;
    const word = typeof pair === 'string' ? pair : pair[sex(a) === 'f' ? 1 : 0];
    return `${word[0].toUpperCase()}${word.slice(1)} ${en ? 'of' : 'de'} ${name(b)}`;
  };
  const partners = id => listaConyuges(byId[id]).filter(other => byId[other]);
  if (partners(a).includes(b)) return say(law.spouse);
  const tie = bloodTie(byId, a, b), {da, db} = tie || {};
  const blood = !tie ? null : !da ? words.parent[db] : !db ? own[da]
    : da === 1 && db === 1 ? (tie.half ? (en ? ['half-brother', 'half-sister'] : ['medio hermano', 'media hermana']) : en ? ['brother', 'sister'] : ['hermano', 'hermana'])
    : da === 1 ? words.uncle[db] : db === 1 ? NEPHEW[locale][da] : da === db && da <= 3 ? words.cousin[da] : null;
  if (blood && da + db <= 3) return say(blood);
  // Through a marriage, before a remote cousin.
  const between = (one, two) => { const found = bloodTie(byId, one, two); return found && found.da + found.db <= 2 ? `${found.da}-${found.db}` : ''; };
  const ties = [...partners(a).map(spouse => ({'0-1': 'stepparent', '1-0': 'child', '1-1': 'sibling'})[between(spouse, b)]),
    ...partners(b).map(spouse => ({'0-1': 'parent', '1-0': 'stepchild', '1-1': 'sibling'})[between(a, spouse)])].filter(Boolean);
  const near = ['parent', 'child', 'stepparent', 'stepchild', 'sibling'].find(kind => ties.includes(kind));
  return say(near ? law[near] : blood);
}
