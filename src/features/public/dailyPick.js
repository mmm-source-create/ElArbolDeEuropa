// 6.0.10: the person of the day. The same date gives the same person in every
// browser; the date follows Madrid time, where the project is published.
export function todayKey(date = new Date()) {
  try { return date.toLocaleDateString('sv-SE', {timeZone: 'Europe/Madrid'}); }
  catch { return date.toISOString().slice(0, 10); }
}

// FNV-1a: a stable, evenly spread index for a date string.
export function dailyIndex(key, count) {
  if (!count) return -1;
  let hash = 2166136261;
  for (const char of String(key)) { hash ^= char.codePointAt(0); hash = Math.imul(hash, 16777619) >>> 0; }
  return hash % count;
}

// The people are kept in blocks of `size` (public/catalogos/recomendaciones/<block>.json): where the person of a day is.
export function pickOfTheDay({total, size} = {}, key = todayKey()) {
  if (!total) return null;
  const index = dailyIndex(key, total);
  return {block: Math.floor(index / size), index: index % size};
}

// The stories of the day: a run of `size` in a fixed shuffled order that moves on by a whole run each day,
// so two days in a row share no story and every story comes round in turn.
export function storiesOfTheDay(items, key = todayKey(), size = 12) {
  if (!items?.length) return [];
  const order = [...items].sort((a, b) => dailyIndex(a.id, 4294967296) - dailyIndex(b.id, 4294967296));
  const day = Math.floor(Date.parse(`${key}T00:00:00Z`) / 86400000), count = Math.min(size, order.length);
  return Array.from({length: count}, (_, i) => order[(day * count + i) % order.length]);
}
