// Lote v14-04 · Padres que faltaban en fichas importantes (V14): las madres de los príncipes Rurikidas de Vladímir,
// Tver y Rostov. Cada dato cita el pasaje literal de MedLands (fmg.ac).
//   node scripts/research/aplicar-lote.mjs scripts/research/v14-04/spec.mjs
const MED = 'https://fmg.ac/Projects/MedLands/';
export const PAGE = {RUS: ['RUSSIA_Rurik', 'RUSSIA,%20Rurik.htm', 'Russia, Rurik']};
export const LOTE = {carpeta: 'v14-04-padres-fichas-importantes', titulo: 'V14 · Madres que faltaban en fichas importantes: Vladímir, Tver y Rostov', grupoFuentes: 'Madres de los príncipes de Vladímir, Tver y Rostov', revisado: '2026-12-26'};

// Pasajes de MedLands (tests/lote-v14-04.test.mjs los comprueba contra la copia de .cache/v11-gob/fmg).
export const Q = {
  KVSE: ['RUS', 'KONSTANTIN Vsevolodich Grand Prince of Vladimir , son of VSEVOLOD Iurievich "Balshoe Gniezdo/Big Nest" Prince of Vladimir & his first wife Maria of Ossetia (-2 Feb 1218)'],
  IURI: ['RUS', 'IURII Vsevolodich Prince of Vladimir , son of VSEVOLOD Iurievich "Balshoe Gniezdo/Big Nest" Prince of Vladimir & his first wife Maria of Ossetia (1188-1238)'],
  MOSS: ['RUS', 'MARIA of Ossetia , daughter of --- (-19 Mar 1206).', 'Vsevolod & his first wife had twelve children'],
  IAR2: ['RUS', 'Vsevolod & his first wife had twelve children', '8. IAROSLAV FEDOR Vsevolodich (8 Feb 1191-30 Sep 1246)'],
  SVI3: ['RUS', 'Vsevolod & his first wife had twelve children', '11. SVIATOSLAV GABRIEL Vsevolodich (27 Mar 1196-3 Feb 1252)'],
  VASK: ['RUS', 'Mikhail & his wife had five children', 'e) VASILY Mikhailovich (-1368)'],
  XENI: ['RUS', 'm secondly (1263) XENIA Iurievna , daughter of IURII Mikhailovich, a boyar in Novgorod (-after 1286'],
  MIKH: ['RUS', 'MIKHAIL Iaroslavich Grand Prince of Tver , son of IAROSLAV III Iaroslavich Prince of Tver, Grand Prince of Vladimir & his second wife Xenia Iurievna (-murdered 22 Nov 1318)'],
  ANNA: ['RUS', 'm (8 Nov 1294) ANNA Dmitrievna of Rostov , daughter of DMITRY Borisovich Prince of Rostov & his wife --- (-3 Oct 1368). She became a nun as SOFIA . She was canonised as St Anne of Kashin 21 Jul 1650, although her cult was prohibited from 1677 until 7 Nov 1908', 'Mikhail & his wife had five children: a) DMITRY Mikhailovich "Groznye Otchi/Menacing Ees" (15 Oct 1299-executed [Sarai] 15 Sep 1325)'],
  ALEK: ['RUS', 'ALEKSANDR Mikhailovich of Tver , son of MIKHAIL Iaroslavich Grand Prince of Vladimir & his wife Anna Dmitrievna of Rostov (7 Oct 1301-executed 22 Oct 1339)'],
  KTVR: ['RUS', 'KONSTANTIN Mikhailovich of Tver , son of MIKHAIL Iaroslavich Grand Prince of Vladimir & his wife Anna Dmitrievna of Rostov ([1304]-1345)'],
  MCHE: ['RUS', 'm (10 Feb 1227) MARIA Mikhailovna of Chernigov , daughter of MIKHAIL Vsevolodich Grand Prince of Kiev & his wife Maria Romanovna of Galich (-7 or 9 Dec 1271). Vasilko & his wife had two children: 1. BORIS Vasilkovich (24 Jul 1231-16 Sep 1277)'],
  GLEB: ['RUS', 'GLEB Vasilkovich , son of VASILKO Konstantinovich Prince of Rostov & his wife Maria Mikhailovna of Chernigov (1237-13 Dec 1278)'],
  MMUR: ['RUS', 'm (1248) MARIA Iaroslavna of Murom , daughter of IAROSLAV Iurievich Prince of Murom & his wife --- (-1297). Boris & his wife had three children: a) DMITRY Borisovich (11 Sep 1253-[1293/94]).', 'Strongly anti-Mongol, he clashed with his brother Konstantin, who sought support from the Mongols, the dispute lasting fourteen years'],
  KBOR: ['RUS', 'KONSTANTIN Borisovich , son of BORIS Vasilkovich Prince of Rostov & his wife Maria Iaroslavna of Murom (30 Jul 1255-1307)'],
};
const S = (...keys) => {
  const byPage = new Map();
  for (const k of keys) { const [pg, ...qs] = Q[k]; byPage.set(pg, [...(byPage.get(pg) || []), ...qs]); }
  return [...byPage].map(([pg, qs]) => ({title: `Foundation for Medieval Genealogy · MedLands, ${PAGE[pg][2]}`, url: MED + PAGE[pg][1],
    locator: `MedLands: ${qs.map(q => `«${q}»`).join(' … ')}`, locatorEn: `MedLands: ${qs.map(q => `“${q}”`).join(' … ')}`}));
};


const W = (nombre, extra) => ({titulo: 'Consorte', dinastia: 'Rurikida', gobiernos: [], ...extra, nombre});
// [id, persona, en, reviews, resumen, summary, parts]
const raw = [
 ['MARIAOSETIA', W('María de Osetia', {reinos: ['Principado de Vladímir-Súzdal'], dinastia: undefined, muer: 1206, muerFecha: '1206-03-19', conyuges: ['VSEVOLOD3VLAD'], aliases: ['Maria of Ossetia', 'María Shvarnovna']}),
  {name: 'Maria of Ossetia', role: 'Grand Princess consort of Vladimir'}, {death: S('MOSS'), 'spouse:VSEVOLOD3VLAD': S('MOSS')},
  'Primera esposa de Vsévolod III de Vladímir, fue la madre de doce hijos, entre ellos cuatro grandes príncipes de Vladímir.',
  'The first wife of Vsevolod III of Vladimir, she was the mother of twelve children, among them four grand princes of Vladimir.',
  [['La madre de los Vsevolódovich', 'The mother of the Vsevolodovichi',
   'Procedía de Osetia, en el Cáucaso; MedLands no conoce el nombre de su padre. Fue la primera esposa de Vsévolod III de Vladímir, el «Gran Nido», y le dio doce hijos. Entre ellos estaban Konstantín Vsévolodovich, Yuri II de Vladímir, que murió luchando contra los mongoles en el río Sit en 1238, Yaroslav II de Vladímir y Sviatoslav III de Vladímir; los cuatro fueron grandes príncipes de Vladímir. Murió el 19 de marzo de 1206, y en 1209 Vsévolod se casó de nuevo.',
   'She came from Ossetia, in the Caucasus; MedLands does not know her father’s name. She was the first wife of Vsevolod III of Vladimir, the “Big Nest”, and bore him twelve children. Among them were Konstantin Vsevolodovich, Yuri II of Vladimir, who died fighting the Mongols on the Sit River in 1238, Yaroslav II of Vladimir and Sviatoslav III of Vladimir; all four were grand princes of Vladimir. She died on 19 March 1206, and in 1209 Vsevolod married again.']]],
 ['XENIATVER', W('Xenia de Tver', {reinos: ['Principado de Tver'], dinastia: undefined, muer: 1286, muerAprox: true, conyuges: ['YAROSLAV3VLAD'], aliases: ['Xenia Iurievna', 'Ksenia Yúrievna', 'Xenia of Tver']}),
  {name: 'Xenia of Tver', role: 'Princess consort of Tver'}, {death: S('XENI'), 'spouse:YAROSLAV3VLAD': S('XENI')},
  'Hija de un boyardo de Nóvgorod, fue la segunda esposa de Yaroslav III de Vladímir y la madre de Mijaíl de Tver.',
  'The daughter of a Novgorod boyar, she was the second wife of Yaroslav III of Vladimir and the mother of Mikhail of Tver.',
  [['La madre de Mijaíl de Tver', 'The mother of Mikhail of Tver',
   'Hija de Yuri Mijáilovich, un boyardo de Nóvgorod, se casó en 1263 con Yaroslav III de Vladímir, príncipe de Tver, como su segunda esposa. Tuvieron cuatro hijos; uno de ellos fue Mijaíl de Tver, nacido en 1271, el año en que murió su padre, que llegó a gran príncipe de Vladímir. Vivía aún en 1286.',
   'The daughter of Yuri Mikhailovich, a Novgorod boyar, she married Yaroslav III of Vladimir, prince of Tver, in 1263 as his second wife. They had four children; one of them was Mikhail of Tver, born in 1271, the year his father died, who became grand prince of Vladimir. She was still alive in 1286.']]],
 ['ANNAKASHIN', W('Ana de Kashin', {reinos: ['Principado de Tver'], muer: 1368, muerFecha: '1368-10-03', padre: 'DMITRIROSTOV', conyuges: ['MIJAILTVER'], aliases: ['Anna Dmitrievna of Rostov', 'Ana Dmítrievna de Rostov', 'Anna of Kashin', 'Santa Ana de Kashin']}),
  {name: 'Anna of Kashin', role: 'Grand Princess consort of Vladimir and Tver'}, {death: S('ANNA'), father: S('ANNA'), 'spouse:MIJAILTVER': S('ANNA')},
  'Hija de Dmitri de Rostov y esposa de Mijaíl de Tver, fue madre de tres príncipes de Tver y es venerada como santa Ana de Kashin.',
  'The daughter of Dmitry of Rostov and wife of Mikhail of Tver, she was the mother of three princes of Tver and is venerated as Saint Anna of Kashin.',
  [['Santa Ana de Kashin', 'Saint Anna of Kashin',
   'Hija de Dmitri de Rostov, se casó con Mijaíl de Tver el 8 de noviembre de 1294. Tuvieron cinco hijos, entre ellos los príncipes de Tver Dmitri de Tver, Aleksandr de Tver y Konstantín de Tver; su marido fue ejecutado en la Horda de Oro en 1318, y dos de sus hijos corrieron la misma suerte. Tomó el velo con el nombre de Sofía y murió el 3 de octubre de 1368. Fue canonizada el 21 de julio de 1650; su culto estuvo prohibido de 1677 a 1908.',
   'The daughter of Dmitry of Rostov, she married Mikhail of Tver on 8 November 1294. They had five children, among them the princes of Tver Dmitry of Tver, Alexander of Tver and Konstantin of Tver; her husband was executed at the Golden Horde in 1318, and two of her sons met the same fate. She took the veil as Sofia and died on 3 October 1368. She was canonised on 21 July 1650; her cult was banned from 1677 to 1908.']]],
 ['MARIACHERNIGOV', W('María de Chernígov', {reinos: ['Principado de Rostov'], muer: 1271, padre: 'MIJAILCHERNIGOV', conyuges: ['VASILKOROSTOV'], aliases: ['Maria Mikhailovna of Chernigov', 'María Mijáilovna', 'Maria of Chernihiv']}),
  {name: 'Maria of Chernihiv', role: 'Princess consort of Rostov'}, {death: S('MCHE'), father: S('MCHE'), 'spouse:VASILKOROSTOV': S('MCHE')},
  'Hija de Mijaíl de Chernígov y esposa de Vasilko de Rostov, fue la madre de Borís de Rostov y de Gleb de Beloózero.',
  'The daughter of Mikhail of Chernihiv and wife of Vasilko of Rostov, she was the mother of Boris of Rostov and Gleb of Beloozero.',
  [['La princesa viuda de Rostov', 'The widowed princess of Rostov',
   'Hija de Mijaíl de Chernígov y de María Románovna de Gálich, se casó con Vasilko de Rostov el 10 de febrero de 1227. Tuvieron dos hijos, Borís de Rostov, nacido en 1231, y Gleb de Beloózero, nacido en 1237. Su marido murió en marzo de 1238, y al año siguiente Borís, todavía niño, le sucedió en Rostov. Murió en diciembre de 1271.',
   'The daughter of Mikhail of Chernihiv and Maria Romanovna of Halych, she married Vasilko of Rostov on 10 February 1227. They had two sons, Boris of Rostov, born in 1231, and Gleb of Beloozero, born in 1237. Her husband died in March 1238, and the following year Boris, still a child, succeeded him in Rostov. She died in December 1271.']]],
 ['MARIAMUROM', W('María de Múrom', {reinos: ['Principado de Rostov'], muer: 1297, conyuges: ['BORISROSTOV'], aliases: ['Maria Iaroslavna of Murom', 'María Yaroslavna', 'Maria of Murom']}),
  {name: 'Maria of Murom', role: 'Princess consort of Rostov'}, {death: S('MMUR'), 'spouse:BORISROSTOV': S('MMUR')},
  'Hija del príncipe Yaroslav de Múrom y esposa de Borís de Rostov, fue la madre de Dmitri y Konstantín de Rostov.',
  'The daughter of Prince Yaroslav of Murom and wife of Boris of Rostov, she was the mother of Dmitry and Konstantin of Rostov.',
  [['La madre de dos príncipes rivales', 'The mother of two rival princes',
   'Hija de Yaroslav Yúrievich, príncipe de Múrom, se casó en 1248 con Borís de Rostov, con quien tuvo tres hijos. Dos de ellos, Dmitri de Rostov, nacido en 1253, y Konstantín de Rostov, nacido en 1255, se disputaron Rostov durante catorce años; Dmitri se oponía a los mongoles y Konstantín buscó su apoyo. Murió en 1297.',
   'The daughter of Yaroslav Yurievich, prince of Murom, she married Boris of Rostov in 1248, with whom she had three children. Two of them, Dmitry of Rostov, born in 1253, and Konstantin of Rostov, born in 1255, disputed Rostov for fourteen years; Dmitry opposed the Mongols and Konstantin sought their support. She died in 1297.']]],
];

export const PEOPLE = raw.map(([id, persona, en, reviews, resumen, summary, parts]) => {
  const refs = [...new Map(Object.values(reviews).flat().map(s => [s.url, {titulo: s.title, url: s.url}])).values()];
  return {id, persona: {reinos: [], ...persona}, en, notesEn: {}, refs, resumen, summary, parts, reviews};
});

const husband = (id, wife, ...keys) => ({id, add: {conyuges: [wife]}, reviews: {[`spouse:${wife}`]: S(...keys)}});
const child = (id, set, ...keys) => ({id, set, reviews: Object.fromEntries(Object.keys(set).map(k => [k === 'padre' ? 'father' : 'mother', S(...keys)]))});
const merge = list => [...list.reduce((m, l) => { const o = m.get(l.id) || {id: l.id};
  m.set(l.id, {...o, ...(l.set || o.set ? {set: {...o.set, ...l.set}} : {}), ...(l.add || o.add ? {add: Object.fromEntries([...new Set([...Object.keys(o.add || {}), ...Object.keys(l.add || {})])].map(k => [k, [...(o.add?.[k] || []), ...(l.add?.[k] || [])]]))} : {}), reviews: {...o.reviews, ...l.reviews}}); return m; }, new Map()).values()];
export const LINKS = merge([
  husband('VSEVOLOD3VLAD', 'MARIAOSETIA', 'MOSS'), child('KONSTANTINROSTOV', {madre: 'MARIAOSETIA'}, 'KVSE'), child('YURI2VLAD', {madre: 'MARIAOSETIA'}, 'IURI'),
  child('YAROSLAV2VLAD', {madre: 'MARIAOSETIA'}, 'IAR2'), child('SVIATOSLAV3VLAD', {madre: 'MARIAOSETIA'}, 'SVI3'),
  husband('YAROSLAV3VLAD', 'XENIATVER', 'XENI'), child('MIJAILTVER', {madre: 'XENIATVER'}, 'MIKH'),
  husband('MIJAILTVER', 'ANNAKASHIN', 'ANNA'), child('DMITRITVER', {madre: 'ANNAKASHIN'}, 'ANNA'), child('ALEKSANDRTVER', {madre: 'ANNAKASHIN'}, 'ALEK'), child('KONSTANTINTVER', {madre: 'ANNAKASHIN'}, 'KTVR'), child('VASILIKASHIN', {madre: 'ANNAKASHIN'}, 'VASK'),
  husband('VASILKOROSTOV', 'MARIACHERNIGOV', 'MCHE'), child('BORISROSTOV', {madre: 'MARIACHERNIGOV'}, 'MCHE'), child('GLEBBELOOZERO', {madre: 'MARIACHERNIGOV'}, 'GLEB'),
  husband('BORISROSTOV', 'MARIAMUROM', 'MMUR'), child('DMITRIROSTOV', {madre: 'MARIAMUROM'}, 'MMUR'), child('KONSTANTINBORISOVICH', {madre: 'MARIAMUROM'}, 'KBOR'),
]);
