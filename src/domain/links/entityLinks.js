// 8.6.0 · Links to houses and territories inside running text (biographies, story chapters, event and year
// pages, the texts of houses and territories), in the manner of an encyclopaedia: the first fit mention of the
// name of a house or a territory of the Atlas opens its page. As with people (src/domain/people/biographyLinks.js),
// nothing is wired by hand and a doubtful mention is left without a link:
//   · a territory by its own name, when the words around it do not make it part of another name («Margarita de
//     Austria», «Austria Interior», «Gran Bretaña», «la corona de Aragón»), and its years touch the text's;
//   · a house only in a dynastic phrase («la casa de Habsburgo», «los Médici», «the House of York», «the
//     Tudors», «Plantagenet dynasty»), never bare: many houses share their name with a town, a given name or a
//     person;
//   · a name that is both a house and a territory («Saboya», «Lorena», «Luxemburgo») goes to the house in a
//     dynastic phrase and to the territory only after a title or a rank («duque de Saboya», «ducado de Lorena»);
//   · a territory whose name is also a common word («Como») only after a title or a rank;
//   · a name shared by two houses or two territories, or also a name of a person or an event, is never linked.
// Pure functions without data imports: scripts/generate/generate-enlaces.mjs builds the index from the pages.

const LETTER = '\\p{L}\\p{N}';
const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const RANKS = {
  es: ['reino', 'ducado', 'gran ducado', 'archiducado', 'condado', 'vizcondado', 'marquesado', 'margraviato', 'landgraviato', 'principado', 'señorío', 'electorado', 'obispado', 'arzobispado', 'rey', 'reina', 'reyes', 'duque', 'duquesa', 'duques', 'archiduque', 'archiduquesa', 'conde', 'condesa', 'condes', 'vizconde', 'vizcondesa', 'marqués', 'marquesa', 'margrave', 'landgrave', 'príncipe', 'princesa', 'elector', 'electora', 'señor', 'señora', 'regente', 'virrey', 'gobernador', 'gobernadora', 'trono'],
  en: ['kingdom', 'duchy', 'grand duchy', 'archduchy', 'county', 'viscounty', 'marquisate', 'margraviate', 'landgraviate', 'principality', 'lordship', 'electorate', 'bishopric', 'archbishopric', 'king', 'queen', 'kings', 'duke', 'duchess', 'dukes', 'archduke', 'archduchess', 'count', 'countess', 'counts', 'viscount', 'viscountess', 'marquis', 'marquess', 'margrave', 'landgrave', 'prince', 'princess', 'elector', 'electress', 'lord', 'lady', 'regent', 'viceroy', 'governor', 'throne'],
};
// Capitalised words that may stand right before a name without being part of it (a sentence that opens with
// «En Castilla…»).
const FUNCTION_WORDS = new Set(['en', 'a', 'al', 'de', 'del', 'desde', 'hacia', 'hasta', 'para', 'por', 'con', 'contra', 'tras', 'bajo', 'sobre', 'entre', 'y', 'e', 'sin', 'según', 'durante', 'ante', 'in', 'at', 'from', 'to', 'of', 'for', 'with', 'by', 'after', 'before', 'under', 'over', 'into', 'between', 'against', 'across', 'and', 'during', 'towards', 'toward', 'through', 'within', 'without', 'throughout', 'on', 'upon', 'as', 'como', 'when', 'cuando']);
const NAME_LINKS = /(?:^|[^\p{L}])(\p{Lu}[\p{L}'’.]*)\s+(?:de|del|de la|de los|de las|da|di|do|dos|das|von|van|of|of the|du|des|d['’]\s?)\s*$/u;
const CAPITAL_BEFORE = /(?:^|[^\p{L}])(\p{Lu}[\p{L}'’.]*)\s+$/u;
const DYNASTY_BEFORE = {
  es: /(?:^|[^\p{L}])(?:[Cc]asa|[Dd]inastía|[Ll]inaje|[Ff]amilia|[Cc]asas|[Dd]inastías)\s+(?:de\s+)?(?:(?:los|las)\s+)?$|(?:^|[^\p{L}])(?:[Ll]os|[Ll]as)\s+$/u,
  en: /(?:^|[^\p{L}])(?:[Hh]ouse|[Hh]ouses|[Ff]amily|[Dd]ynasty)\s+of\s+(?:the\s+)?$|(?:^|[^\p{L}])[Tt]he\s+$/u,
};
const DYNASTY_AFTER = {es: /^$/u, en: /^\s+(?:dynasty|family|house|line|kings|dukes|era)\b/u};
const CROWN_BEFORE = /(?:^|[^\p{L}])(?:corona|Corona|crown|Crown|coronas|Coronas)\s+(?:de|of)\s+$/u;
const rankBefore = locale => new RegExp(`(?:^|[^\\p{L}])(?:${RANKS[locale].map(escape).join('|')})\\s+(?:${locale === 'en' ? 'of(?:\\s+the)?' : 'de|del|de la'})\\s+$`, 'iu');
const RANK_BEFORE = {es: rankBefore('es'), en: rankBefore('en')};
const RANK_WORDS = {es: new Set(RANKS.es), en: new Set(RANKS.en)};

const overlaps = (a, b, slack) => !a || !b || (a[0] - slack <= b[1] && b[0] - slack <= a[1]);

// targets: [{kind: 'territorio' | 'dinastia', path, names: [own name, …aliases], span: [from, to] | null}].
// blocked: names that are also people or events, never linked as a house or a territory. rankOnly: names that
// are also common words of the language («Como»), linked as a territory only after a title or a rank.
export function buildEntityLinkIndex(targets, locale = 'es', blocked = [], rankOnly = []) {
  const no = new Set(blocked), ranked = new Set(rankOnly);
  const byName = new Map(), clash = new Set();
  const add = (name, kind, target, plural = false) => {
    if (!name || name.length < 3 || no.has(name) || /[()«»“”"·]/.test(name)) return;
    const slot = byName.get(name) || {};
    if (slot[kind] && slot[kind].path !== target.path) clash.add(`${kind}:${name}`);
    slot[kind] = {...target, plural: plural || slot[kind]?.plural && slot[kind].path === target.path, rankOnly: ranked.has(name)};
    byName.set(name, slot);
  };
  for (const target of targets) {
    if (!target?.path) continue;
    const names = target.kind === 'territorio' ? target.names.slice(0, 1) : target.names;
    for (const name of names) {
      add(name, target.kind, target);
      // «the Tudors», «the Habsburgs»: an English house in the plural, only after «the».
      if (target.kind === 'dinastia' && locale === 'en' && !/s$/.test(name) && !name.includes(' ')) add(`${name}s`, 'dinastia', target, true);
    }
  }
  for (const key of clash) {
    const [kind, ...rest] = key.split(':'), name = rest.join(':');
    const slot = byName.get(name);
    delete slot[kind];
    if (!slot.territorio && !slot.dinastia) byName.delete(name);
  }
  const names = [...byName.keys()].sort((a, b) => b.length - a.length).map(escape);
  const pattern = names.length ? new RegExp(`(?<![${LETTER}\\-‐–])(?:${names.join('|')})(?![${LETTER}]|[-‐][\\p{L}])`, 'gu') : null;
  return {locale, byName, pattern};
}

function fitAsTerritory(before, after, locale) {
  if (CROWN_BEFORE.test(before)) return false;
  const named = before.match(NAME_LINKS);
  if (named && !RANK_WORDS[locale].has(named[1].toLowerCase())) return false;
  const capital = before.match(CAPITAL_BEFORE);
  if (capital && !FUNCTION_WORDS.has(capital[1].toLowerCase())) return false;
  const next = after.match(/^\s+([\p{L}][\p{L}'’.-]*)/u)?.[1] || '';
  if (next && (/^\p{Lu}/u.test(next) || /^(de|del|of|von|van|da|di|du)$/i.test(next))) return false;
  if (/^\s+(?:la|el|the|lo)\s+\p{Lu}/u.test(after)) return false;
  return true;
}

// The mentions of houses and territories in a text made of several paragraphs, each place a link may go to
// taken once, at its first fit mention: [{t, p, kind, para, at}]. life: the years of the text ([from, to]);
// skip: paths that must not be linked (the page itself, places the text already links to).
export function entityMentions(texts, index, {life = null, skip = []} = {}) {
  if (!index?.pattern) return [];
  const {locale, byName} = index, taken = new Set(skip), out = [];
  texts.forEach((text, para) => {
    if (typeof text !== 'string') return;
    for (const match of text.matchAll(index.pattern)) {
      const name = match[0], slot = byName.get(name);
      const before = text.slice(Math.max(0, match.index - 60), match.index), after = text.slice(match.index + name.length, match.index + name.length + 40);
      let target = null;
      const dynastic = DYNASTY_BEFORE[locale].test(before) || DYNASTY_AFTER[locale].test(after);
      if (slot.dinastia && dynastic && (!slot.dinastia.plural || /(?:^|[^\p{L}])[Tt]he\s+$/u.test(before))) target = slot.dinastia;
      else if (slot.territorio && !dynastic && (slot.dinastia || slot.territorio.rankOnly ? RANK_BEFORE[locale].test(before) : fitAsTerritory(before, after, locale))) target = slot.territorio;
      if (!target || taken.has(target.path) || !overlaps(target.span, life, 100)) continue;
      taken.add(target.path);
      out.push({t: name, p: target.path, kind: target.kind, para, at: match.index});
    }
  });
  return out;
}
