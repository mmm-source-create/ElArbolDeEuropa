// Whether a government was exercised, in general or in a year. Without the list of territories, so a page can use it alone.
export function gobiernoEfectivo(g, year = null) { return g.efectivo !== false && !["pretensión","titular","rival","disputado"].includes(g.condicion) && (!Number.isInteger(year) || !Number.isInteger(g.ejercicioHasta) || year <= g.ejercicioHasta); }
