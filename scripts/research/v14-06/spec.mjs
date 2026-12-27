// Lote v14-06 · Padres que faltaban en fichas importantes (V14): los condes de Auvernia y Boulogne de Roberto V a
// Juana I: un padre (Guillermo X) y cinco madres. Cada dato cita el pasaje literal de MedLands (fmg.ac).
//   node scripts/research/aplicar-lote.mjs scripts/research/v14-06/spec.mjs
const MED = 'https://fmg.ac/Projects/MedLands/';
export const PAGE = {AUV: ['AUVERGNE', 'AUVERGNE.htm', 'Auvergne']};
export const LOTE = {carpeta: 'v14-06-padres-fichas-importantes', titulo: 'V14 · Padres que faltaban en fichas importantes: condes de Auvernia y Boulogne', grupoFuentes: 'Padres y madres de los condes de Auvernia', revisado: '2026-12-27'};

// Pasajes de MedLands (tests/lote-v14-06.test.mjs los comprueba contra la copia de .cache/v11-gob/fmg).
export const Q = {
  G10: ['AUV', "GUILLAUME [X] d’Auvergne , son of GUY [II] Comte d'Auvergne & his wife Petronille de Chambon (-1246, bur Le Bouchet)", "Comte d'Auvergne . Henry III King of England recorded a treaty", 'appoints " Robertum filium nostrum…sub custodia…Hugonis…episcopi Claromontensis consanguinei nostri " as his heir', 'Betrothed ([1210]) to [ ELEONORE ] de Forez', 'No record has been found which indicates that this betrothal was ever finalised into a marriage', 'Philippe II King of France had dispossessed Guy [II] of his county in 1210 in reprisal for his persecution of his brother Robert Bishop of Clermont'],
  ALEI: ['AUV', 'm (before 3 Feb 1225) as her second husband, ALEIDIS de Brabant , widow of ARNOLD [III] Graf van Looz en Rieneck , daughter of HENRI I Duke of Brabant & his first wife Mathilde de Flandre (-[5 Feb 1261/1267])', 'refers to the third of the four daughters of " Henricus dux " as the wife of " comes de Alvernia " and mother of " Robertum comitem Bolonie et Alvernie et fratres eius et sorores "'],
  R5: ['AUV', 'ROBERT [V] Comte d’Auvergne , son of GUILLAUME [X] Comte d’Auvergne & his wife Aleidis de Brabant (-11 Jan 1277)'],
  ELEO: ['AUV', 'm ([1245]) ELEONORE de Baffie , daughter of GUILLAUME [II] Seigneur de Baffie & his wife S--- de Forez (-12 Jan, 1285 or after)', 'grants " castrum meum de Castronovo " to " Elionoræ uxori meæ "', 'Dame d’Ambert et de Livradois. The testament of " Alionora comitissa Boloniæ et Alverniæ domina Baffiæ ", dated Jan 1285, names " Robertum filium meum Boloniæ et Alverniæ comitem…Godefridum filium meum…Guidonem filium meum'],
  R6: ['AUV', 'ROBERT [VI] d’Auvergne , son of ROBERT [V] Comte d’Auvergne & his wife Eléonore de Baffie (-1317)'],
  BEAT: ['AUV', 'm (contract 14 Jul 1276 & Jul 1278, confirmed 14 Jun 1279) BEATRIX de Montgascon , daughter of FAUCON [III] Seigneur de Montgascon & his wife Isabelle de Ventadour (-after 1314)', 'appoints " Beatrici...uxori meæ " as his heir', 'Dame de Montgascon et d’Espine', 'and " dominæ Isabellis relictæ…Falconis domini quondam de Montegasconio…inpubescentes filias " is dated Jul 1274'],
  R7: ['AUV', 'ROBERT [VII] "le Grand" (-St Geraldus 13 Oct 1325, bur Le Bouchet) . The undated testament of " Beatrix comitissa Boloniæ et Arverniæ uxor...Rotberti comitis Boloniæ et Arverniæ " appoints " dominum Rotbertum de Bolonia militem filium meum procreatum de domino meo...prædicto " as her heir'],
  BLAN: ['AUV', 'm firstly (contract Paris 25 Jun 1303) BLANCHE de Clermont , daughter of ROBERT de France Comte de Clermont Seigneur de Bourbon & his wife Béatrix dame de Bourbon (1281-1304, bur Boulogne-sur-Mer, église de Notre-Dame)', 'had two children " Ludovicus et Blanchiam "'],
  G11: ['AUV', 'names " Guillaume aisné fil dudit Robert que il eut de Blanche sa premiere femme "'],
  MARG: ['AUV', 'm (1325) MARGUERITE d’Evreux , daughter of LOUIS de France Comte d’Evreux & his wife Marguerite d’Artois (1307-1350, bur Notre-Dame de Boulogne-sur-Mer )', '" Domina Marguerita Ebroicensi Arverniæ et Boloniæ comitissa tutrice...Johannæ filiæ suæ et quondam...Guillelmi...comitis " is named in a charter dated 1334'],
  JUAN: ['AUV', 'Guillaume [XI] & his wife had [two] children', 'b) JEANNE (8 May 1326-Château d’Arzilly de Vadans 29 Sep 1360)'],
};
const S = (...keys) => {
  const byPage = new Map();
  for (const k of keys) { const [pg, ...qs] = Q[k]; byPage.set(pg, [...(byPage.get(pg) || []), ...qs]); }
  return [...byPage].map(([pg, qs]) => ({title: `Foundation for Medieval Genealogy · MedLands, ${PAGE[pg][2]}`, url: MED + PAGE[pg][1],
    locator: `MedLands: ${qs.map(q => `«${q}»`).join(' … ')}`, locatorEn: `MedLands: ${qs.map(q => `“${q}”`).join(' … ')}`}));
};



const W = (nombre, extra) => ({titulo: 'Consorte', reinos: ['Auvernia', 'Boulogne'], gobiernos: [], ...extra, nombre});
const one = (titulo, tituloEn, es, en) => [[titulo, tituloEn, es, en]];
// [id, persona, en, reviews, resumen, summary, parts]
const raw = [
 ['GUILLAUME10AUVERNIA', W('Guillermo X de Auvernia', {titulo: 'Conde', reinos: ['Auvernia'], dinastia: 'Auvernia', muer: 1246, padre: 'GUY2AUVERNIA', conyuges: ['ALEIDISBRABANTE'], aliases: ['Guillaume X d’Auvergne', 'William X of Auvergne']}),
  {name: 'William X of Auvergne', role: 'Count of Auvergne'}, {death: S('G10'), father: S('G10'), 'spouse:ALEIDISBRABANTE': S('ALEI')},
  'Hijo de Guido II de Auvernia, fue conde de Auvernia y el padre de Roberto V, que unió Auvernia y Boulogne.',
  'The son of Guy II of Auvergne, he was count of Auvergne and the father of Robert V, who joined Auvergne and Boulogne.',
  one('El conde entre dos guerras', 'The count between two wars',
   'Primogénito de Guido II de Auvernia y de Petronila de Chambon, hacia 1210 se pactó su boda con una hija del conde de Forez, de la que no consta que se celebrara. Su padre perdió el condado en 1210, cuando el rey de Francia lo despojó por su enfrentamiento con su hermano, el obispo de Clermont. Antes de febrero de 1225 se casó con Aleidis de Brabante, viuda de Arnoldo III de Looz. En su testamento, de febrero de 1245, dejó como heredero a su hijo Roberto V de Auvernia bajo la tutela de su pariente Hugo, obispo de Clermont. Murió en 1246 y fue enterrado en la abadía de Le Bouchet, junto a su padre.',
   'The eldest son of Guy II of Auvergne and Petronille de Chambon, around 1210 he was betrothed to a daughter of the count of Forez, a marriage that is not known to have taken place. His father lost the county in 1210, when the king of France dispossessed him over his quarrel with his brother, the bishop of Clermont. Before February 1225 he married Aleidis of Brabant, widow of Arnold III of Loon. In his will of February 1245 he left his son Robert V of Auvergne as his heir, in the care of his kinsman Hugh, bishop of Clermont. He died in 1246 and was buried in Le Bouchet abbey, beside his father.')],
 ['ALEIDISBRABANTE', W('Aleidis de Brabante', {dinastia: 'Brabante', reinos: ['Auvernia'], muer: 1267, muerAprox: true, padre: 'ENRIQ1BR', madre: 'MATILDEBOUL', conyuges: ['GUILLAUME10AUVERNIA'], aliases: ['Aleidis of Brabant', 'Adelaida de Brabante', 'Alix de Brabant']}),
  {name: 'Aleidis of Brabant', role: 'Countess consort of Auvergne'}, {death: S('ALEI'), father: S('ALEI'), mother: S('ALEI'), 'spouse:GUILLAUME10AUVERNIA': S('ALEI')},
  'Hija de Enrique I de Brabante y Matilde de Boulogne, se casó en segundas nupcias con Guillermo X de Auvernia y fue la madre de Roberto V.',
  'The daughter of Henry I of Brabant and Matilda of Boulogne, she married William X of Auvergne as her second husband and was the mother of Robert V.',
  one('Una hija del duque de Brabante', 'A daughter of the duke of Brabant',
   'Era hija de Enrique I de Brabante y de su primera esposa, Matilde de Boulogne. Viuda de Arnoldo III, conde de Looz, se casó antes de febrero de 1225 con Guillermo X de Auvernia. Una genealogía de los duques de Brabante la recuerda como la tercera de las cuatro hijas del duque, esposa del conde de Auvernia y madre de Roberto V de Auvernia, conde de Boulogne y de Auvernia, y de sus hermanos. Murió entre 1261 y 1267.',
   'She was the daughter of Henry I of Brabant and his first wife, Matilda of Boulogne. The widow of Arnold III, count of Loon, she married William X of Auvergne before February 1225. A genealogy of the dukes of Brabant remembers her as the third of the duke’s four daughters, wife of the count of Auvergne and mother of Robert V of Auvergne, count of Boulogne and Auvergne, and of his brothers and sisters. She died between 1261 and 1267.')],
 ['ELEONOREBAFFIE', W('Leonor de Baffie', {muer: 1285, muerAprox: true, conyuges: ['ROBERTO5AUVERNIA'], aliases: ['Éléonore de Baffie', 'Eleanor of Baffie']}),
  {name: 'Eleanor of Baffie', role: 'Countess consort of Auvergne and Boulogne'}, {death: S('ELEO'), 'spouse:ROBERTO5AUVERNIA': S('ELEO')},
  'Heredera de Baffie y esposa de Roberto V de Auvernia, fue la madre de Roberto VI de Auvernia.',
  'The heiress of Baffie and wife of Robert V of Auvergne, she was the mother of Robert VI of Auvergne.',
  one('La señora de Baffie', 'The lady of Baffie',
   'Hija de Guillermo II, señor de Baffie, se casó hacia 1245 con Roberto V de Auvernia. Fue señora de Ambert y de Livradois. En su testamento de 1276 su marido le dejó el castillo de Châteauneuf. Ella testó en enero de 1285 y nombró a sus hijos Roberto, ya conde de Boulogne y de Auvernia, que fue Roberto VI de Auvernia, Godofredo y Guido. Murió un 12 de enero, en 1285 o después.',
   'The daughter of William II, lord of Baffie, she married Robert V of Auvergne around 1245. She was lady of Ambert and Livradois. In his will of 1276 her husband left her the castle of Châteauneuf. She made her own will in January 1285, naming her sons Robert, already count of Boulogne and Auvergne, who was Robert VI of Auvergne, Godfrey and Guy. She died on a 12 January, in 1285 or later.')],
 ['BEATRIXMONTGASCON', W('Beatriz de Montgascon', {muer: 1314, muerAprox: true, conyuges: ['ROBERTO6AUVERNIA'], aliases: ['Béatrix de Montgascon', 'Beatrice of Montgascon']}),
  {name: 'Beatrice of Montgascon', role: 'Countess consort of Auvergne and Boulogne'}, {death: S('BEAT'), 'spouse:ROBERTO6AUVERNIA': S('BEAT')},
  'Heredera de Montgascon y esposa de Roberto VI de Auvernia, fue la madre de Roberto VII de Auvernia.',
  'The heiress of Montgascon and wife of Robert VI of Auvergne, she was the mother of Robert VII of Auvergne.',
  one('La heredera de Montgascon', 'The heiress of Montgascon',
   'Hija de Falcón III, señor de Montgascon, y de Isabel de Ventadour, quedó huérfana de padre de niña: en 1274 su madre ya era viuda. Su boda con Roberto VI de Auvernia se pactó en 1276 y 1278 y se confirmó el 14 de junio de 1279. Fue señora de Montgascon y de Espine. En su testamento nombró heredero a su hijo Roberto, que fue Roberto VII de Auvernia. Su marido, en el suyo de 1314, la dejó a ella como heredera; vivía aún entonces.',
   'The daughter of Faucon III, lord of Montgascon, and Isabelle de Ventadour, she lost her father as a child: by 1274 her mother was a widow. Her marriage to Robert VI of Auvergne was agreed in 1276 and 1278 and confirmed on 14 June 1279. She was lady of Montgascon and Espine. In her will she named her son Robert, who was Robert VII of Auvergne, as her heir. Her husband, in his own will of 1314, left her as his heir; she was still alive then.')],
 ['BLANCHECLERMONT', W('Blanca de Clermont', {dinastia: 'Borbón', nac: 1281, muer: 1304, padre: 'ROB1CLER', madre: 'BEATBORG', conyuges: ['ROBERTO7AUVERNIA'], aliases: ['Blanche de Clermont', 'Blanche of Clermont', 'Blanca de Borbón']}),
  {name: 'Blanche of Clermont', role: 'Countess consort of Auvergne and Boulogne'}, {birth: S('BLAN'), death: S('BLAN'), father: S('BLAN'), mother: S('BLAN'), 'spouse:ROBERTO7AUVERNIA': S('BLAN')},
  'Hija de Roberto de Clermont y nieta de san Luis, fue la primera esposa de Roberto VII de Auvernia y la madre de Guillermo XI.',
  'The daughter of Robert, Count of Clermont, and a granddaughter of Saint Louis, she was the first wife of Robert VII of Auvergne and the mother of William XI.',
  one('Una nieta de san Luis', 'A granddaughter of Saint Louis',
   'Nació en 1281, hija de Roberto de Clermont, el hijo menor de san Luis, y de Beatriz de Borgoña, señora de Borbón; era hermana de Luis I de Borbón. Su contrato de boda con Roberto VII de Auvernia se firmó en París el 25 de junio de 1303. Murió al año siguiente, en 1304, y fue enterrada en Notre-Dame de Boulogne-sur-Mer. Dejó un hijo, Guillermo XI de Auvernia, al que un contrato de 1312 llama primogénito de Roberto y de Blanca, su primera esposa.',
   'She was born in 1281, the daughter of Robert, Count of Clermont, the youngest son of Saint Louis, and Beatrice of Burgundy, lady of Bourbon; she was the sister of Louis I of Bourbon. Her marriage contract with Robert VII of Auvergne was signed in Paris on 25 June 1303. She died the following year, in 1304, and was buried in Notre-Dame of Boulogne-sur-Mer. She left a son, William XI of Auvergne, whom a contract of 1312 calls the eldest son of Robert and of Blanche, his first wife.')],
 ['MARGUERITEEVREUX', W('Margarita de Évreux', {dinastia: 'Évreux', nac: 1307, muer: 1350, padre: 'LUISEVREUX', madre: 'MARGARTOIS', conyuges: ['GUILLERMO11AUVERNIA'], aliases: ['Marguerite d’Évreux', 'Margaret of Évreux']}),
  {name: 'Margaret of Évreux', role: 'Countess consort of Auvergne and Boulogne'}, {birth: S('MARG'), death: S('MARG'), father: S('MARG'), mother: S('MARG'), 'spouse:GUILLERMO11AUVERNIA': S('MARG')},
  'Hija de Luis de Évreux y esposa de Guillermo XI de Auvernia, fue la madre y tutora de Juana I de Auvernia.',
  'The daughter of Louis of Évreux and wife of William XI of Auvergne, she was the mother and guardian of Joan I of Auvergne.',
  one('Tutora de la heredera', 'Guardian of the heiress',
   'Nació en 1307, hija de Luis de Évreux, hijo de Felipe III de Francia, y de Margarita de Artois. En 1325 se casó con Guillermo XI de Auvernia, que murió en agosto de 1332 dejando como heredera a su hija Juana I de Auvernia, nacida el 8 de mayo de 1326. En 1334 Margarita aparece como tutora de la niña, que con los años sería reina de Francia por su boda con Juan II de Francia. Murió en 1350 y fue enterrada en Notre-Dame de Boulogne-sur-Mer.',
   'She was born in 1307, the daughter of Louis of Évreux, son of Philip III of France, and Margaret of Artois. In 1325 she married William XI of Auvergne, who died in August 1332 leaving as heiress their daughter Joan I of Auvergne, born on 8 May 1326. In 1334 Margaret appears as the child’s guardian; Joan would later become queen of France through her marriage to John II of France. She died in 1350 and was buried in Notre-Dame of Boulogne-sur-Mer.')],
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
  child('ROBERTO5AUVERNIA', {padre: 'GUILLAUME10AUVERNIA', madre: 'ALEIDISBRABANTE'}, 'R5'),
  husband('ROBERTO5AUVERNIA', 'ELEONOREBAFFIE', 'ELEO'), child('ROBERTO6AUVERNIA', {madre: 'ELEONOREBAFFIE'}, 'R6'),
  husband('ROBERTO6AUVERNIA', 'BEATRIXMONTGASCON', 'BEAT'), child('ROBERTO7AUVERNIA', {madre: 'BEATRIXMONTGASCON'}, 'R7'),
  husband('ROBERTO7AUVERNIA', 'BLANCHECLERMONT', 'BLAN'), child('GUILLERMO11AUVERNIA', {madre: 'BLANCHECLERMONT'}, 'G11'),
  husband('GUILLERMO11AUVERNIA', 'MARGUERITEEVREUX', 'MARG'), child('JUANAAUVERNIA', {madre: 'MARGUERITEEVREUX'}, 'JUAN'),
]);
