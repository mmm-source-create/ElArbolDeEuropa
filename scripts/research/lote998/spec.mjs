// 11.x · Gaps left on the common map of Bohemia and Poland after batches 986–991: Greater Poland under the sons
// of Henry III of Głogów (1309–1314), Mestwin II's first years in Pomerelia (1266–1270) and Moravia under Henry
// of Carinthia (1307–1310). Sources: MedLands (Silesia, Pomerania) and the NDB article on Henry of Carinthia.
//   node scripts/research/aplicar-lote.mjs scripts/research/lote998/spec.mjs
import {PERSONAS} from '../../../src/data/personas.js';
const SI = ['Foundation for Medieval Genealogy · MedLands, Silesia', 'https://fmg.ac/Projects/MedLands/SILESIA.htm'];
const PM = ['Foundation for Medieval Genealogy · MedLands, Pomerania', 'https://fmg.ac/Projects/MedLands/POMERANIA.htm'];
const HK = ['Josef Riedmann · Heinrich VI., Herzog von Kärnten, König von Böhmen · NDB 8 (1969)', 'https://www.deutsche-biographie.de/sfz57121.html#ndbcontent'];
const cite = ([title, url], label) => (...quotes) => ({title, url, locator: `${label}: ` + quotes.map(q => `«${q}»`).join(' … '),
  locatorEn: `${label}: ` + quotes.map(q => `“${q}”`).join(' … ')});
const si = cite(SI, 'MedLands'), pm = cite(PM, 'MedLands'), hk = cite(HK, 'NDB');
const GP = 'Ducado de Gran Polonia', PO = 'Pomerelia';
const key = g => `government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`;

export const LOTE = {carpeta: '998-bohemia-polonia-huecos', titulo: 'Gran Polonia, Pomerelia y Moravia sin gobernante (1266–1314)',
  grupoFuentes: 'Coronas de Bohemia y Polonia', revisado: '2026-12-22'};

const GLOGOW_SONS = si('Secundus Heinricus, Johannes et Primko...duces Silesie domini Poznanie et Sagani agreed the division of their paternal succession with fratribus nostris Conrado et Bolkone, the latter receiving Gnezna, Kalis et Olesnicz..., by charter dated 1312',
  'In the succeeding years, Heinrich gained control over Greater Poland, although there was local opposition to his rule and after his death his sons were unable to maintain their position there');
const gpSon = (condicion, nota) => ({territorio: GP, desde: 1309, hasta: 1314, titulo: 'Duque', clase: 'ducado', condicion, nota});
const NEW = {
  ENRIQUE4ZAGAN: [gpSon('efectivo', 'A la muerte de su padre, Enrique III de Głogów (diciembre de 1309), hereda Gran Polonia con sus cuatro hermanos; él, Juan y Premislao se titulan «señores de Poznań». La nobleza se pasa a Ladislao el Breve, que ocupa el ducado en 1314.')],
  JUANSCINAWA: [gpSon('corregente', 'Comparte con sus hermanos la herencia de Gran Polonia (1309–1314); en el reparto de 1312 figura entre los «señores de Poznań».')],
  PREMISLAOGLOGOW: [gpSon('corregente', 'Comparte con sus hermanos la herencia de Gran Polonia (1309–1314); en el reparto de 1312 figura entre los «señores de Poznań».')],
  CONRADO1OLESNICA: [gpSon('corregente', 'Comparte con sus hermanos la herencia de Gran Polonia (1309–1314); en el reparto de 1312 recibe con Boleslao Gniezno y Kalisz, además de Oleśnica.')],
  BOLKOOLESNICA: [gpSon('corregente', 'Comparte con sus hermanos la herencia de Gran Polonia (1309–1314); en el reparto de 1312 recibe con Conrado Gniezno y Kalisz, además de Oleśnica.')],
  MESTWIN2POM: [{territorio: PO, desde: 1266, hasta: 1270, titulo: 'Duque', clase: 'gobierno', condicion: 'efectivo',
    nota: 'Duque de Świecie en vida de su padre, le sucede en 1266 y se titula «duque de toda Pomerania», aunque disputa el país con su hermano Wartislao y con la Orden Teutónica hasta 1271.'}],
  ENRIQCAR: [{territorio: 'Moravia', desde: 1307, hasta: 1310, titulo: 'Margrave', clase: 'margraviato', condicion: 'efectivo',
    nota: 'Rey de Bohemia y Polonia y margrave de Moravia desde su elección en agosto de 1307 hasta que Juan de Luxemburgo lo expulsa de Praga en diciembre de 1310.'}],
};
const EN = {
  ENRIQUE4ZAGAN: ['On the death of his father, Henry III of Głogów (December 1309), he inherits Greater Poland with his four brothers; he, John and Przemko style themselves “lords of Poznań”. The nobles go over to Władysław the Short, who takes the duchy in 1314.'],
  JUANSCINAWA: ['Shares with his brothers the inheritance of Greater Poland (1309–1314); in the division of 1312 he is among the “lords of Poznań”.'],
  PREMISLAOGLOGOW: ['Shares with his brothers the inheritance of Greater Poland (1309–1314); in the division of 1312 he is among the “lords of Poznań”.'],
  CONRADO1OLESNICA: ['Shares with his brothers the inheritance of Greater Poland (1309–1314); in the division of 1312 he receives Gniezno and Kalisz with Bolesław, as well as Oleśnica.'],
  BOLKOOLESNICA: ['Shares with his brothers the inheritance of Greater Poland (1309–1314); in the division of 1312 he receives Gniezno and Kalisz with Konrad, as well as Oleśnica.'],
  MESTWIN2POM: ['Duke of Świecie in his father’s lifetime, he succeeds him in 1266 and styles himself “duke of all Pomerania”, though he contends for the land with his brother Wartislaw and the Teutonic Order until 1271.'],
  ENRIQCAR: ['King of Bohemia and Poland and Margrave of Moravia from his election in August 1307 until John of Luxembourg drives him out of Prague in December 1310.'],
};
const SRC = {
  ENRIQUE4ZAGAN: [[GLOGOW_SONS]], JUANSCINAWA: [[GLOGOW_SONS]], PREMISLAOGLOGOW: [[GLOGOW_SONS]], CONRADO1OLESNICA: [[GLOGOW_SONS]], BOLKOOLESNICA: [[GLOGOW_SONS]],
  MESTWIN2POM: [[pm('“Mistwinus dux Scwecensis” divided his expectations in land', 'He succeeded his father in 1266 as MESTWIN II Duke of Pommerellen [Pomorze]',
    '“Mysciwus dux tocius Pomoranie” granted property to “comitis Csyborii” by charter dated 1 Jun 1266')]],
  ENRIQCAR: [[hk('Heinrich VI. Herzog von Kärnten, Graf von Tirol, König von Böhmen und Polen (1307–10)', 'Heinrich, Mähren, Markgraf',
    'Johann dringt im Oktober 1310 in Böhmen ein und vermag bereits im Dezember H. in seiner Hauptstadt Prag zu überwältigen')]],
};
const REALMS = {ENRIQUE4ZAGAN: [GP], JUANSCINAWA: [GP], PREMISLAOGLOGOW: [GP], CONRADO1OLESNICA: [GP], BOLKOOLESNICA: [GP], ENRIQCAR: ['Moravia']};

const byId = new Map(PERSONAS.map(p => [p.id, p]));
export const PEOPLE = [];
export const LINKS = Object.entries(NEW).map(([id, added]) => {
  const p = byId.get(id), keys = new Set(added.map(key));
  const gobiernos = [...(p.gobiernos || []).filter(g => !keys.has(key(g))), ...added];
  const reinos = REALMS[id] ? [...new Set([...(p.reinos || []), ...REALMS[id]])] : undefined;
  return {id, set: {gobiernos, ...(reinos ? {reinos} : {})}, notesEn: Object.fromEntries(added.map((g, i) => [g.nota, EN[id][i]])),
    reviews: Object.fromEntries(added.map((g, i) => [key(g), SRC[id][i]]))};
});
