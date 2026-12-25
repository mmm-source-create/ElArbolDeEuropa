// 14.5.0 · The opening of a profile: whole sentences of the summary, up to a length that reads at a
// glance. What does not fit is returned as `rest` and opens the biography, so no text is lost.
export const LEAD_LENGTH = 270;

// A sentence ends after a word of four letters or a figure, so «S. Pedro», «d. C.» or «Fr. Luis» do not cut it.
const SENTENCE = /(?<=[\p{L}\d]{4}[»”")]?[.!?][»”")]?)\s+(?=[«“¿¡"(]?\p{Lu})/u;

export function profileLead(text, limit = LEAD_LENGTH) {
  const whole = String(text || '').trim();
  if (whole.length <= limit) return {lead: whole, rest: ''};
  const sentences = whole.split(SENTENCE);
  let lead = sentences[0], used = 1;
  // An opening of a few words takes the next sentence with it, up to half as long again.
  const room = () => lead.length < limit * .4 ? limit * 1.5 : limit;
  while (used < sentences.length && lead.length + 1 + sentences[used].length <= room()) lead += ` ${sentences[used++]}`;
  const rest = sentences.slice(used).join(' ');
  // A few words on their own would not make a section.
  return rest.length < 90 ? {lead: whole, rest: ''} : {lead, rest};
}
