// Civil dates retain their original calendar. No implicit JS Date conversion.
export const HISTORICAL_CALENDARS = ['juliano', 'gregoriano', 'no_determinado'];
export function validHistoricalDate(date) {
  if (!date || !HISTORICAL_CALENDARS.includes(date.calendario) || !['documentada','aproximada','discutida'].includes(date.certeza)) return false;
  if (typeof date.valor !== 'string' || !/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(date.valor)) return false;
  const [year,month,day] = date.valor.split('-').map(Number);
  if (year < 1 || (month !== undefined && (month < 1 || month > 12))) return false;
  if (date.precision !== (day !== undefined ? 'dia' : month !== undefined ? 'mes' : 'ano')) return false;
  if(date.intervaloIncertidumbre){const {desde,hasta}=date.intervaloIncertidumbre;if(!validHistoricalDate(desde)||!validHistoricalDate(hasta)||desde.valor>hasta.valor)return false;}
  if (date.alternativas && (!Array.isArray(date.alternativas)||!date.alternativas.every(validHistoricalDate))) return false;
  if(date.equivalencias&&(!Array.isArray(date.equivalencias)||date.equivalencias.some(d=>
    !validHistoricalDate(d)||d.equivalencias||d.precision!=='dia'||date.precision!=='dia'||
    d.calendario==='no_determinado'||date.calendario==='no_determinado'||
    historicalDay({...date,equivalencias:undefined})!==historicalDay(d))))return false;
  if (day === undefined) return true;
  if (date.calendario === 'no_determinado') return day >= 1 && day <= [31,29,31,30,31,30,31,31,30,31,30,31][month-1];
  const leap = year % 4 === 0 && (date.calendario === 'juliano' || year % 100 !== 0 || year % 400 === 0);
  return day >= 1 && day <= [31,leap?29:28,31,30,31,30,31,31,30,31,30,31][month-1];
}
export function historicalDate(value, calendar, certainty = 'documentada') {
  const date = {valor:value,calendario:calendar,precision:value.length===10?'dia':value.length===7?'mes':'ano',certeza:certainty};
  if (!validHistoricalDate(date)) throw new Error(`Invalid historical date: ${value} (${calendar})`);
  return date;
}
export function formatHistoricalDate(date, locale = 'es') {
  if (!validHistoricalDate(date)) return '?';
  const en=locale==='en', [year,month,day]=date.valor.split('-').map(Number);
  const months=en?['January','February','March','April','May','June','July','August','September','October','November','December']
    :['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const text=day ? en?`${day} ${months[month-1]} ${year}`:`${day} de ${months[month-1]} de ${year}`
    :month?en?`${months[month-1]} ${year}`:`${months[month-1]} de ${year}`:String(year);
  return `${date.certeza==='aproximada'?'c. ':''}${text}${date.certeza==='discutida'?' (?)':''}`;
}
export function calendarLabel(calendar, locale='es') {
  return (locale==='en'?{juliano:'Julian calendar',gregoriano:'Gregorian calendar',no_determinado:'Calendar undetermined'}
    :{juliano:'Calendario juliano',gregoriano:'Calendario gregoriano',no_determinado:'Calendario sin determinar'})[calendar] || '';
}
// Integer day number only for explicitly known calendars and full dates.
export function historicalDay(date) {
  if (!validHistoricalDate(date) || date.precision!=='dia' || date.calendario==='no_determinado') return null;
  const [year,month,day]=date.valor.split('-').map(Number),a=Math.floor((14-month)/12),y=year+4800-a,m=month+12*a-3;
  const base=day+Math.floor((153*m+2)/5)+365*y+Math.floor(y/4);
  return date.calendario==='juliano'?base-32083:base-Math.floor(y/100)+Math.floor(y/400)-32045;
}
export function validHistoricalEvent(event) {
  if(event?.hitos&&(!Array.isArray(event.hitos)||!event.hitos.every(h=>validHistoricalDate(h.fecha)&&h.titulo?.es&&h.titulo?.en&&Array.isArray(h.fuentes)&&h.fuentes.length&&h.fuentes.every(s=>s.url&&s.title&&s.locator&&s.locatorEn))))return false;
  if (['nacimiento','fallecimiento'].includes(event?.tipo)&&event.fin) return false;
  if(event?.notas&&(!event.notas.es||!event.notas.en))return false;
  if (!event?.id || !event.tipo || !event.titulo?.es || !event.titulo?.en || !validHistoricalDate(event.inicio)) return false;
  if (event.fin && !validHistoricalDate(event.fin)) return false;
  if (event.fin) {
    const a=historicalDay(event.inicio),b=historicalDay(event.fin);
    if(a!==null&&b!==null&&b<a)return false;
    if(event.inicio.valor.slice(0,4)>event.fin.valor.slice(0,4))return false;
  }
  return Array.isArray(event.personas)&&Array.isArray(event.fuentes)&&event.fuentes.length>0
    &&event.fuentes.every(s=>s.url&&s.title&&s.locator&&s.locatorEn);
}
