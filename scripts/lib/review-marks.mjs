// AGENTS.md: readers never see who or which tool reviewed a claim, when, or its review status.
const MARKS = [
  /Revisión (?:parcial|pendiente|integral|histórica pendiente)/i,
  /pendientes? de revisión/i,
  /revisad[oa]s? (?:el \d|por (?:El Árbol de Europa|Codex|Claude|ChatGPT))/i,
  /última revisión el/i,
  /(?:partial|pending|needs|historical) review\b/i,
  /review (?:is )?(?:still )?(?:pending|partial)\b/i,
  /pending (?:documentary|historical|editorial) review/i,
  /reviewed (?:on \d|by (?:The Tree of Europe|El Árbol de Europa|Codex|Claude|ChatGPT))/i,
  /latest review/i,
  /· (?:Codex|Claude|ChatGPT)(?: ·|$)/m,
  /"editor":\s*"(?:Codex|Claude|ChatGPT)/,
];
// Returns the marks found. Markup is dropped, with the `<!-- -->` that React leaves between texts;
// scripts stay, because the page data travels in one.
export function reviewMarks(html) {
  const text = String(html).replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '');
  return MARKS.map(mark => text.match(mark)?.[0]).filter(Boolean);
}
