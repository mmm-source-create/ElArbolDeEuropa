// Five neighbouring chapters, with the selected one in the middle except at the ends.
export function chapterWindow(chapters, selected) {
 const index = Math.max(0, Math.min(selected, chapters.length - 1));
 const start = Math.max(0, Math.min(index - 2, chapters.length - 5));
 return chapters.slice(start, start + 5).map((chapter, offset) => ({...chapter, i: start + offset}));
}

export function chapterIndexForKey(key, selected, count) {
 if (!count) return null;
 const index = {ArrowUp: selected - 1, ArrowDown: selected + 1, Home: 0, End: count - 1}[key];
 return index === undefined ? null : Math.max(0, Math.min(index, count - 1));
}

const normalized = text => String(text || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const battlePlace = name => name.replace(/^(?:Batalla de (?:la |las |los )?|Battle of (?:the )?)/i, '');

// A link must come from the published event catalogue and match the named event and its year.
// A chapter can mention an earlier event explicitly, e.g. «Tournai (1521) y Frisia» in 1524.
// Multiple matches remain plain text rather than choosing an unrelated destination.
export function chapterEventPage(chapter, locale, events = []) {
 const title = ` ${normalized(chapter[locale])} `;
 const year = Number(chapter.date.slice(0, 4));
 const prefix = locale === 'en' ? '/en/event/' : '/es/evento/';
 const matches = events.filter(event => {
  if (!event.path?.startsWith(prefix)) return false;
  if (Number(event.anio) !== year && !title.includes(` ${event.anio} `)) return false;
  const names = [event.nombre, ...(event.alias || [])].filter(name => typeof name === 'string');
  if (event.tipo === 'batalla') names.push(...names.map(battlePlace));
  return names.some(name => {
   const form = normalized(name);
   return form.length >= 4 && title.includes(` ${form} `);
  });
 });
 return matches.length === 1 ? matches[0] : null;
}
