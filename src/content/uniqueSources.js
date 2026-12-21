// V10 · One link, one entry. A list of sources on any page (person, house, territory, event, year,
// story) shows each address once: two entries that open the same page become one, and their
// passages ("localizador"/"locator") are kept side by side. The first title and position win.

// Same page: protocol, "www.", a trailing slash and the #fragment do not make a different source;
// the query string does (archives often name the record there).
export function sourceKey(url) {
  const raw = String(url || '').trim();
  if (!raw) return '';
  const match = raw.match(/^(?:https?:)?\/\/(?:www\.)?([^/?#]+)([^#]*)/i);
  if (!match) return raw.replace(/#.*$/, '').replace(/\/$/, '');
  const [, host, rest] = match;
  return host.toLowerCase() + rest.replace(/\/(?=\?|$)/, '');
}

const PASSAGE_FIELDS = ['localizador', 'locator'];

function mergePassages(kept, next) {
  for (const field of PASSAGE_FIELDS) {
    if (!next[field] || kept[field] === next[field]) continue;
    const seen = String(kept[field] || '').split(' · ');
    if (seen.includes(next[field])) continue;
    kept[field] = kept[field] ? `${kept[field]} · ${next[field]}` : next[field];
  }
}

// Entries without a URL (plain strings, bare titles) are kept as they are.
export function uniqueSources(list = [], urlOf = source => source?.url) {
  const out = [], byKey = new Map();
  for (const source of list || []) {
    if (!source) continue;
    const key = sourceKey(urlOf(source));
    if (!key || typeof source !== 'object') { out.push(source); continue; }
    const kept = byKey.get(key);
    if (kept) { mergePassages(kept, source); continue; }
    const copy = {...source};
    byKey.set(key, copy);
    out.push(copy);
  }
  return out;
}

// Pages that cite sources by position (event and year sections: `fuentes: [0, 2]`) point each
// duplicate at the first entry with the same address, so a section never lists one link twice.
export function canonicalSourceIndex(list = []) {
  const first = new Map();
  return (list || []).map((source, index) => {
    const key = sourceKey(source?.url);
    if (!key) return index;
    if (!first.has(key)) first.set(key, index);
    return first.get(key);
  });
}

export function uniqueIndexes(indexes = [], canonical = []) {
  return [...new Set((indexes || []).map(n => canonical[n] ?? n))];
}
