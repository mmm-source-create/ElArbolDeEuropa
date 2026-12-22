// Supplemental surfaces share the existing title's authority and evidence.
// Layer coverage decides when they paint; these aliases never extend dates.
export function referenceGapJurisdictions(names, territory) {
  if (territory === 'Sajonia') return [...new Set([...names, ...(names.includes('Sajonia albertina')
    ? ['Sajonia albertina · Langensalza'] : ['Sajonia · Langensalza hasta 1656', 'Sajonia · Langensalza desde 1746'])])];
  const supplement = territory === 'Noruega' ? 'Islandia bajo la Corona noruega'
    : territory === 'Austria' ? 'Istria bajo administración austríaca'
    : territory === 'Moldavia' ? 'Moldavia · comarcas meridionales'
    : territory === 'Nápoles' ? 'Nápoles · Salento en 1799'
    : territory === 'República Partenopea' ? 'República Partenopea · Salento en 1799'
    : ['Venecia', 'República de Venecia'].includes(territory) ? 'Istria veneciana' : null;
  return supplement ? [...new Set([...names, supplement])] : names;
}
