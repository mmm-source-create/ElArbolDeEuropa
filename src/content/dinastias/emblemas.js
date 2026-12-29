// Labels for historical signs that are displayed alongside heraldic arms.
const EMBLEM_LABELS = {tughra:['Tuğra','Tuğra'],signo:['Signo principesco','Princely sign'],emblema:['Emblema dinástico','Dynastic emblem'],estandarte:['Estandarte','Banner']};
export const nombreEmblema = (escudo, locale = 'es') => EMBLEM_LABELS[escudo?.tipo]?.[locale === 'en' ? 1 : 0] || (locale === 'en' ? 'Arms' : 'Escudo');
export const esEmblemaNoHeraldico = escudo => Boolean(EMBLEM_LABELS[escudo?.tipo]);
