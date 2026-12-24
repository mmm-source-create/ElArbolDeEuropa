// V13 · Texts of a house page in reading order. The generators compute the links with this list and the page
// places them with the same one. A full profile takes the place of the three short texts; a profile with only
// branches comes after them.
const PARTS = ['capitulos', 'cronologia', 'ramas', 'matrimonios', 'armas'];
const opening = data => data?.ficha?.capitulos ? [data.resumen || '', data.ficha.fundador.texto]
  : [data?.resumen || '', data?.origen, data?.trayectoria, data?.legado];

// A house without a profile may still have a gallery of arms (`armas`), after its short texts.
export const dynastyTexts = data => [...opening(data), ...PARTS.flatMap(part => (data?.ficha?.[part] || []).map(item => item.texto)), ...(data?.armas || []).map(item => item.texto)];

export function splitProfileParts(parts, ficha) {
  if (!ficha) return {armas: parts.slice(4)};
  let next = ficha.capitulos ? 2 : 4;
  const out = {fundador: ficha.capitulos ? parts[1] : null};
  for (const part of PARTS) { const start = next; next += (ficha[part] || []).length; out[part] = parts.slice(start, next); }
  return out;
}
