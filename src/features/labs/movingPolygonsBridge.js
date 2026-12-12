// 7.15.1 · Puente con el embed de Moving Polygons.
// 8.2.1: Moving Polygons implementó el protocolo tal cual (12 dic 2026). Sus
// mensajes llegan solo desde https://www.movingpolygons.com, mp:state.date es la
// fecha del paso actual y puede ser anterior a Cristo (-0480-09-20). El embed
// carga al hacer clic por defecto; como la página ya pide el clic, el iframe
// lleva autoload=true. Los controles se activan cuando el mapa anuncia «mp:ready».
//
// Página → mapa: {source:'tree-of-europe', type:'mp:play'|'mp:pause'|'mp:seek', date?:'AAAA-MM-DD'}
// Mapa → página: {source:'moving-polygons', type:'mp:ready'|'mp:state', playing?:bool, date?:'AAAA-MM-DD'}
// Y en la dirección: ?date=AAAA-MM-DD para abrir el mapa en ese instante.

export const MP_MESSAGE_ORIGINS = ['https://www.movingpolygons.com'];
// Año con signo opcional (fechas a. C. como -0480-09-20), mes y día opcionales.
const DATE = /^-?\d{4,}(?:-\d\d(?:-\d\d)?)?$/;

export function parseEmbedMessage(event) {
 if (!event || !MP_MESSAGE_ORIGINS.includes(event.origin)) return null;
 const d = event.data;
 if (!d || typeof d !== 'object' || d.source !== 'moving-polygons') return null;
 if (d.type === 'mp:ready') return {type: 'ready'};
 if (d.type === 'mp:state') return {type: 'state', playing: Boolean(d.playing), date: typeof d.date === 'string' && DATE.test(d.date) ? d.date : null};
 return null;
}

export function embedCommand(type, date) {
 if (!['play', 'pause', 'seek'].includes(type)) throw new Error(`Orden desconocida: ${type}`);
 if (type === 'seek' && !DATE.test(String(date))) throw new Error(`Fecha no válida: ${date}`);
 return {source: 'tree-of-europe', type: `mp:${type}`, ...(type === 'seek' ? {date} : {})};
}

// Clave numérica comparable: [año, mes, día]; el año puede ser negativo.
export function dateKey(date) {
 if (typeof date !== 'string' || !DATE.test(date)) return null;
 const m = date.match(/^(-?\d+)(?:-(\d\d))?(?:-(\d\d))?$/);
 return [Number(m[1]), Number(m[2] || 1), Number(m[3] || 1)];
}
const compare = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];

// Índice del último capítulo que empieza en esa fecha o antes.
export function chapterIndexForDate(chapters, date) {
 const target = dateKey(date);
 if (!target) return -1;
 let index = -1;
 chapters.forEach((c, i) => { const k = dateKey(c.date); if (k && compare(k, target) <= 0) index = i; });
 return index;
}
