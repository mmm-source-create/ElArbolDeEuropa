// 8.0.0 · Links inside biographies, in the manner of an encyclopaedia: the first mention of another person of the
// Atlas by name opens that person's page, in the language of the biography. Nothing is wired by ID: the names
// come from the people themselves (name, recorded aliases and the short regnal form, «Federico II» for
// «Federico II Hohenstaufen»), and a name shared by several people is linked only when the biography itself
// settles which one it is (a relative of the subject, or the only namesake alive in the subject's lifetime).
// Only a name is linked, never «el papa» or «the emperor», and only its first mention in the whole biography.
//
// Pure functions without data imports: the generators build the index (scripts/generate/generate-tree-base.mjs
// for Spanish, generate-english.mjs for English) and store the result in the page data as `enlacesBio`, a list
// of {t: text as written, p: path}; the page splits each paragraph with splitLinkedText.

const LETTER = '\\p{L}\\p{N}';
const NUMERAL = /^(?:[IVXL]+\.?|\d+\.?º?)$/u;
// «al-Násir», «el-Aziz»: the Arabic article keeps its lower case inside a name.
const CAPITAL = /^(?:(?:al|an|ar|as|at|az|ad|el)-)?\p{Lu}/u;
// Words that may follow a short regnal name without making it a different person («Felipe II y su hijo»).
const NEUTRAL_NEXT = new Set(['y', 'e', 'o', 'u', 'and', 'or', 'el', 'la', 'los', 'las', 'the', 'su', 'his', 'her', 'que', 'who', 'whose', 'en', 'in', 'a', 'al', 'to', 'con', 'with', 'por', 'by', 'se', 'lo', 'le', 'como', 'as', 'para', 'for', 'tras', 'after', 'había', 'fue', 'was', 'had', 'murió', 'died']);
// A year range used to settle namesakes: people without dates never settle anything.
const lived = person => Number.isFinite(person.nac) || Number.isFinite(person.muer)
  ? [Number.isFinite(person.nac) ? person.nac : person.muer - 60, Number.isFinite(person.muer) ? person.muer : person.nac + 60] : null;
const overlaps = (a, b, slack = 0) => a && b && a[0] - slack <= b[1] && b[0] - slack <= a[1];

const clean = name => String(name || '').replace(/\s+/g, ' ').trim();

// The forms under which a person may be named in running text. `full` forms are specific enough to stand alone;
// `short` forms (the regnal name without its territory or house) need the context checks of biographyLinks.
export function nameForms(name, principal = true) {
  const full = clean(name);
  const forms = {full: [], short: [], weak: []};
  if (!full || /[()«»“”"]/.test(full)) return forms;
  const words = full.split(' ');
  const numeral = words.findIndex((w, i) => i > 0 && NUMERAL.test(w));
  if (words.length === 1) {
    // A single word («Saladino», «Carlomagno») only as the principal name, never from an alias.
    if (principal && full.length >= 6 && CAPITAL.test(full)) forms.full.push(full);
    return forms;
  }
  if (words.filter(w => CAPITAL.test(w) || NUMERAL.test(w)).length >= 2) forms.full.push(full);
  // «Federico II» for «Federico II Hohenstaufen», «Felipe II» for «Felipe II de España».
  if (numeral > 0 && numeral < words.length - 1) forms.short.push(words.slice(0, numeral + 1).join(' ').replace(/,$/, ''));
  // «Juana I de Castilla» is also «Juana de Castilla» in running text: a weak form, linked only to a relative.
  if (numeral > 0 && numeral < words.length - 2) forms.weak.push([...words.slice(0, numeral), ...words.slice(numeral + 1)].join(' '));
  return forms;
}

// entries: [{id, path, names: [principal name, …aliases], nac, muer}]. The principal name is the first one.
export function buildBiographyLinkIndex(entries) {
  const byForm = new Map();
  const add = (form, entry, kind, principal) => {
    if (!form) return;
    const list = byForm.get(form) || [];
    if (!list.some(item => item.entry.id === entry.id && item.kind === kind)) list.push({entry, kind, principal});
    byForm.set(form, list);
  };
  for (const entry of entries) {
    if (!entry?.id || !entry.path) continue;
    (entry.names || []).forEach((name, i) => {
      const forms = nameForms(name, i === 0);
      for (const kind of ['full', 'short', 'weak']) forms[kind].forEach(form => add(form, entry, kind, i === 0));
    });
  }
  const escaped = [...byForm.keys()].sort((a, b) => b.length - a.length).map(form => form.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = escaped.length ? new RegExp(`(?<![${LETTER}])(?:${escaped.join('|')})(?![${LETTER}])`, 'gu') : null;
  return {byForm, pattern};
}

function resolve(form, after, candidates, subject, related) {
  if (candidates.some(item => item.entry.id === subject.id)) return null; // the subject's own name, or one they share
  const ids = [...new Set(candidates.map(item => item.entry.id))];
  const byId = id => candidates.find(item => item.entry.id === id).entry;
  const kindsOf = id => new Set(candidates.filter(item => item.entry.id === id).map(item => item.kind));
  // A name followed by «de …», «of …» or another capitalised word is a more specific name than the form.
  const next = after.match(/^\s+([\p{L}][\p{L}'’.-]*)/u)?.[1] || '';
  if (next && (CAPITAL.test(next) || /^(de|del|of|von|van|da|di)$/i.test(next)) && !NEUTRAL_NEXT.has(next.toLowerCase())) return null;
  // 1. A relative of the subject settles the name; among several, the one whose own name it is.
  let kin = ids.filter(id => related.has(id));
  if (kin.length > 1) kin = kin.filter(id => candidates.some(item => item.entry.id === id && item.principal));
  const subjectLife = lived(subject);
  if (kin.length === 1) {
    // A weak form («Felipe de Orleans») does not settle it if someone else of that name was alive too.
    const weakOnly = [...kindsOf(kin[0])].every(kind => kind === 'weak');
    const rivals = ids.filter(id => id !== kin[0] && overlaps(lived(byId(id)), subjectLife));
    return weakOnly && rivals.length ? null : byId(kin[0]);
  }
  if (kin.length > 1 || !subjectLife) return null;
  // 2. Otherwise, never a weak form; a full name of someone alive within forty years of the subject's lifetime, a short regnal name
  // only for a contemporary; and when several people bear the form, only the one alive in the subject's
  // lifetime, and only under a full name («Clemente VII», «Margarita de Austria»).
  if (ids.length === 1) {
    const kinds = kindsOf(ids[0]), life = lived(byId(ids[0]));
    if (kinds.has('weak') && kinds.size === 1) return null;
    return life && overlaps(life, subjectLife, kinds.has('full') ? 40 : 0) ? byId(ids[0]) : null;
  }
  const contemporaries = ids.filter(id => overlaps(lived(byId(id)), subjectLife));
  return contemporaries.length === 1 && kindsOf(contemporaries[0]).has('full') ? byId(contemporaries[0]) : null;
}

// The links of one biography: the first mention of each person, in reading order.
// subject: {id, nac, muer}; texts: the paragraphs, in order; related: ids of relatives (parents, partners,
// children, siblings) that settle a shared name.
export function biographyLinks(subject, texts, index, related = []) {
  if (!index?.pattern) return [];
  const relatedIds = new Set(related.filter(Boolean));
  const seen = new Set(), links = [];
  for (const text of texts) {
    if (typeof text !== 'string') continue;
    for (const match of text.matchAll(index.pattern)) {
      const form = match[0];
      const entry = resolve(form, text.slice(match.index + form.length, match.index + form.length + 40), index.byForm.get(form) || [], subject, relatedIds);
      if (!entry || seen.has(entry.id)) continue;
      seen.add(entry.id);
      // A form may name two people in two biographies, but never two people in one.
      if (links.some(link => link.t === form)) continue;
      links.push({t: form, p: entry.path, id: entry.id});
    }
  }
  return links;
}

// The pattern that finds the texts of a list of links, longest first, so that a longer link («Juan de Austria»)
// always takes its words before a shorter one inside it («Austria»).
export function linkTextPattern(links) {
  const forms = [...new Set((links || []).map(link => link.t))];
  return forms.length ? new RegExp(`(?<![${LETTER}])(?:${forms.map(form => form.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).sort((a, b) => b.length - a.length).join('|')})(?![${LETTER}])`, 'gu') : null;
}
const counters = new WeakMap();

// Splits a paragraph into strings and {t, p} links, linking each form once; `done` carries the forms already
// linked in earlier paragraphs of the same text. A link is placed on the first match of its text in reading
// order or, since 8.6.0, on match number `n` (counted from 0 across all the paragraphs) when the generator
// found the first ones unfit («Austria» inside an unlinked «Margarita de Austria»). Every link text stays in
// the pattern after it is placed, so the matches are counted the same way in every paragraph.
export function splitLinkedText(text, links, done = new Set()) {
  if (typeof text !== 'string' || !links?.length) return [text];
  if (links.every(link => done.has(link.t))) return [text];
  if (!counters.has(done)) counters.set(done, new Map());
  const counts = counters.get(done);
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(linkTextPattern(links))) {
    const form = match[0], seen = counts.get(form) || 0;
    counts.set(form, seen + 1);
    if (done.has(form)) continue;
    const link = links.find(item => item.t === form);
    if ((link.n || 0) !== seen) continue;
    done.add(form);
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(link.k ? {t: form, p: link.p, k: link.k} : {t: form, p: link.p});
    last = match.index + form.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

// Where the links of a text land: for each link text, the places of its matches in reading order
// ({para, at}), as splitLinkedText counts them. Used by the generators to set `n`.
export function linkTextMatches(texts, links) {
  const pattern = linkTextPattern(links), out = new Map();
  if (!pattern) return out;
  texts.forEach((text, para) => {
    if (typeof text !== 'string') return;
    for (const match of text.matchAll(pattern)) {
      if (!out.has(match[0])) out.set(match[0], []);
      out.get(match[0]).push({para, at: match.index});
    }
  });
  return out;
}

// The relatives that settle a shared name: parents, grandparents, siblings, partners and their parents,
// children, their partners and grandchildren. Accessors take an ID and return IDs.
export function biographyRelatives(id, {parents, children, partners}) {
  const list = new Set();
  const add = ids => ids.forEach(item => item && item !== id && list.add(item));
  const own = parents(id), kids = children(id), spouses = partners(id);
  add(own); own.forEach(p => { add(parents(p)); add(children(p)); });
  add(spouses); spouses.forEach(p => add(parents(p)));
  add(kids); kids.forEach(c => { add(children(c)); add(partners(c)); });
  return [...list];
}
