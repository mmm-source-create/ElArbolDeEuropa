// V13 · Texts of a house page in reading order. The generators compute the links with this list and the page
// places them with the same one. A full profile takes the place of the three short texts.
export const dynastyTexts = data => data?.ficha
  ? [data.resumen || '', data.ficha.fundador.texto, ...['capitulos', 'ramas', 'matrimonios', 'cronologia'].flatMap(part => data.ficha[part].map(item => item.texto))]
  : [data?.resumen || '', data?.origen, data?.trayectoria, data?.legado];

export function splitProfileParts(parts, ficha) {
  let next = 2;
  const take = part => { const start = next; next += ficha[part].length; return parts.slice(start, next); };
  return {fundador: parts[1], capitulos: take('capitulos'), ramas: take('ramas'), matrimonios: take('matrimonios'), cronologia: take('cronologia')};
}
