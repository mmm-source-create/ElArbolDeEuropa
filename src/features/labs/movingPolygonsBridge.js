// 7.15.1 · Puente con el embed de Moving Polygons (protocolo propuesto).
// El embed actual solo acepta ?autoplay=0 y ?chapters=0. Este puente habla el
// protocolo que se ha propuesto a Moving Polygons y se activa solo cuando el
// mapa anuncia «mp:ready»; mientras no lo haga, los controles quedan inactivos.
//
// Página → mapa: {source:'tree-of-europe', type:'mp:play'|'mp:pause'|'mp:seek', date?:'AAAA-MM-DD'}
// Mapa → página: {source:'moving-polygons', type:'mp:ready'|'mp:state', playing?:bool, date?:'AAAA-MM-DD'}
// Y en la dirección: ?date=AAAA-MM-DD para abrir el mapa en ese instante.

export const MP_MESSAGE_ORIGINS = ['https://www.movingpolygons.com', 'https://movingpolygons.com'];
const DATE = /^\d{4}(?:-\d\d(?:-\d\d)?)?$/;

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

const fullDate = d => d.length === 4 ? `${d}-01-01` : d.length === 7 ? `${d}-01` : d;

// Índice del último capítulo que empieza en esa fecha o antes.
export function chapterIndexForDate(chapters, date) {
 if (!date || !DATE.test(date)) return -1;
 const target = fullDate(date);
 let index = -1;
 chapters.forEach((c, i) => { if (fullDate(c.date) <= target) index = i; });
 return index;
}
