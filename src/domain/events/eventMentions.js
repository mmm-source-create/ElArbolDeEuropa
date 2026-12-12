// 8.2.0 · Mentions of an event in a text (a biography, a story chapter) that link to its page. Only the full
// name counts, with or without a capital first letter («batalla de Pavía», «Batalla de Pavía»), and the extra
// names the event file gives in `alias`: a bare place («Pavía») is a town as often as a battle. Pure.
const LETTER = '\\p{L}\\p{N}';
const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function eventNameForms(names = []) {
  const forms = new Set();
  for (const name of names) {
    if (typeof name !== 'string' || name.trim().split(/\s+/).length < 2) continue;
    forms.add(name);
    forms.add(name[0].toLowerCase() + name.slice(1));
    forms.add(name[0].toUpperCase() + name.slice(1));
  }
  return [...forms];
}

// events: [{id, path, names}]. Returns the first mention of each event as [{t, p, id}], in text order.
export function eventMentions(texts, events) {
  const byForm = new Map();
  for (const event of events) for (const form of eventNameForms(event.names)) if (!byForm.has(form)) byForm.set(form, event);
  if (!byForm.size) return [];
  const pattern = new RegExp(`(?<![${LETTER}])(?:${[...byForm.keys()].sort((a, b) => b.length - a.length).map(escape).join('|')})(?![${LETTER}])`, 'gu');
  const out = [], seen = new Set();
  for (const text of texts) {
    if (typeof text !== 'string') continue;
    for (const match of text.matchAll(pattern)) {
      const event = byForm.get(match[0]);
      if (seen.has(event.id)) continue;
      seen.add(event.id);
      out.push({t: match[0], p: event.path, id: event.id});
    }
  }
  return out;
}
