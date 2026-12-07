// 7.1.0 · Day arithmetic of «Hoy en la Historia», without the page (testable in Node).
export const LENGTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const MONTHS = {
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

// One day forward or back, on a leap-year calendar so that 29 February can be chosen.
export function stepDay({month, day}, delta) {
  let m = month, d = day + delta;
  if (d < 1) { m = m === 1 ? 12 : m - 1; d = LENGTH[m - 1]; }
  else if (d > LENGTH[m - 1]) { m = m === 12 ? 1 : m + 1; d = 1; }
  return {month: m, day: d};
}

export function formatDay({month, day}, locale) {
  return locale === 'en' ? `${day} ${MONTHS.en[month - 1]}` : `${day} de ${MONTHS.es[month - 1]}`;
}


// 7.1.1 · Labels of each kind of entry and the three groups the filters use.
export const KIND = {
  acontecimiento: ['Acontecimiento', 'Event'], papado: ['Pontificado', 'Pontificate'],
  nacimiento: ['Nacimiento', 'Birth'], fallecimiento: ['Muerte', 'Death'],
  inicio: ['Comienza un gobierno', 'A reign begins'], fin: ['Termina un gobierno', 'A reign ends'],
  sucesion: ['Sucesión', 'Succession'], cambio: ['Cambio de gobierno', 'Change of rule'],
};
export const GROUPS = ['acontecimientos', 'vidas', 'gobiernos'];
export const groupOf = kind => kind === 'acontecimiento' || kind === 'papado' ? 'acontecimientos'
  : kind === 'nacimiento' || kind === 'fallecimiento' ? 'vidas' : 'gobiernos';
