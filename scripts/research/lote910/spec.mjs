// 9.4 · Archbishop-electors of Cologne (1577–1801) and the other sees they held: Liège, Münster,
// Hildesheim, Paderborn and Osnabrück. Chosen with the coverage panel (/interno/cobertura/): the map
// painted the Electorate of Cologne from 1200 to 1802 with no ruler at all. Sources: the articles of the
// Neue Deutsche Biographie on deutsche-biographie.de, one per archbishop, quoted for every new claim.
//   node scripts/research/aplicar-lote.mjs scripts/research/lote910/spec.mjs
const DB = 'https://www.deutsche-biographie.de/';
const S = {
  gebhard: ['Neue Deutsche Biographie · Gebhard Truchseß von Waldburg', DB + 'sfz69885.html#ndbcontent'],
  ernst: ['Neue Deutsche Biographie · Ernst, Herzog von Bayern', DB + 'sfz49136.html#ndbcontent'],
  ferdinand: ['Neue Deutsche Biographie · Ferdinand, Herzog von Bayern', DB + 'sfz56892.html#ndbcontent'],
  maxheinrich: ['Neue Deutsche Biographie · Maximilian Heinrich, Herzog von Bayern', DB + 'sfz59377.html#ndbcontent'],
  joseph: ['Neue Deutsche Biographie · Joseph Clemens, Herzog von Bayern', DB + 'sfz57278.html#ndbcontent'],
  clemens: ['Neue Deutsche Biographie · Clemens August, Herzog von Bayern', DB + 'sfz56748.html#ndbcontent'],
  maxfriedrich: ['Neue Deutsche Biographie · Maximilian Friedrich Graf von Königsegg-Rothenfels', DB + 'pnd101008090.html'],
  maxfranz: ['Neue Deutsche Biographie · Maximilian Franz, Erzherzog von Österreich', DB + 'sfz59379.html#ndbcontent'],
};
const src = (key, locator, locatorEn) => ({title: S[key][0], url: S[key][1], locator, locatorEn});
const K = 'Electorado de Colonia', LI = 'Principado de Lieja', MU = 'Principado episcopal de Münster',
  HI = 'Principado episcopal de Hildesheim', PA = 'Principado episcopal de Paderborn', OS = 'Principado episcopal de Osnabrück';
const gov = (territorio, desde, hasta, nota, extra = {}) => ({territorio, desde, hasta, titulo: territorio === K ? 'Arzobispo-elector' : 'Príncipe-obispo',
  clase: 'gobierno', condicion: 'efectivo', nota, ...extra});
const key = g => `government:${g.territorio}:${g.desde}:${g.hasta}:${g.titulo}`;
const G = 'gregoriano', J = 'juliano';

export const LOTE = {carpeta: '910-electores-colonia', titulo: 'Arzobispos-electores de Colonia (1577–1801)', grupoFuentes: 'Arzobispos-electores de Colonia', revisado: '2026-12-16'};

// ── Gebhard Truchsess von Waldburg ──────────────────────────────────────────
const gGebhard = gov(K, 1577, 1583, 'Elegido el 5 de diciembre de 1577; Gregorio XIII lo excomulga y lo depone el 1 de abril de 1583, tras su conversión y su boda.', {desdeFecha: '1577-12-05', calendarioFechas: J});
// ── Ernst of Bavaria ────────────────────────────────────────────────────────
const gErnst = [
  gov(HI, 1573, 1612, 'Elevado a obispo de Hildesheim el 17 de marzo de 1573; muere el 17 de febrero de 1612.', {hastaFecha: '1612-02-17', calendarioFechas: G}),
  gov(LI, 1581, 1612, 'Elegido por unanimidad el 29 de enero de 1581; muere el 17 de febrero de 1612.', {hastaFecha: '1612-02-17', calendarioFechas: G}),
  gov(K, 1583, 1612, 'Elegido por el cabildo el 23 de mayo de 1583, tras la deposición de Gebhard Truchsess; desde 1595 deja el gobierno a su sobrino Fernando como coadjutor. Muere el 17 de febrero de 1612.', {hastaFecha: '1612-02-17', calendarioFechas: G}),
  gov(MU, 1585, 1612, 'Obispo de Münster desde 1585; muere el 17 de febrero de 1612.', {hastaFecha: '1612-02-17', calendarioFechas: G}),
];
// ── Ferdinand of Bavaria ────────────────────────────────────────────────────
const dF = {desdeFecha: '1612-02-17', hastaFecha: '1650-09-13', calendarioFechas: G};
const gFerdinand = [
  gov(K, 1612, 1650, 'Coadjutor desde 1595, sucede a su tío Ernesto a su muerte, el 17 de febrero de 1612; muere el 13 de septiembre de 1650.', dF),
  gov(LI, 1612, 1650, 'Coadjutor desde 1601, sucede a su tío Ernesto en 1612; muere el 13 de septiembre de 1650.', dF),
  gov(MU, 1612, 1650, 'Coadjutor desde 1611, sucede a su tío Ernesto en 1612; muere el 13 de septiembre de 1650.', dF),
  gov(HI, 1612, 1650, 'Coadjutor desde 1611, sucede a su tío Ernesto en 1612; muere el 13 de septiembre de 1650.', dF),
  gov(PA, 1618, 1650, 'Obispo de Paderborn desde 1618; muere el 13 de septiembre de 1650.', {hastaFecha: '1650-09-13', calendarioFechas: G}),
];
// ── Maximilian Henry of Bavaria ─────────────────────────────────────────────
const dMH = {desdeFecha: '1650-09-13', calendarioFechas: G};
const gMaxHeinrich = [
  gov(K, 1650, 1688, 'Coadjutor desde el 10 de diciembre de 1642, sucede a su tío Fernando el 13 de septiembre de 1650; muere en junio de 1688.', dMH),
  gov(HI, 1650, 1688, 'Coadjutor desde el 18 de enero de 1633, sucede a su tío Fernando el 13 de septiembre de 1650; muere en junio de 1688.', dMH),
  gov(LI, 1650, 1688, 'Coadjutor desde el 19 de octubre de 1649, sucede a su tío Fernando el 13 de septiembre de 1650; muere en junio de 1688.', dMH),
  gov(MU, 1683, 1688, 'Postulado el 1 de septiembre de 1683; sin la admisión papal, solo ejerce el gobierno temporal del principado. Muere en junio de 1688.', {desdeFecha: '1683-09-01', calendarioFechas: G}),
];
// ── Joseph Clemens of Bavaria ───────────────────────────────────────────────
const dJC = {hastaFecha: '1723-11-12', calendarioFechas: G};
const gJoseph = [
  gov(K, 1688, 1723, 'Elegido en 1688 por una minoría del cabildo frente a Guillermo Egon de Fürstenberg y confirmado por Inocencio XI. Exiliado de 1702 a 1715 por su alianza con Francia, recupera sus estados por las paces de 1714. Muere el 12 de noviembre de 1723.', dJC),
  gov(LI, 1694, 1723, 'Elegido en 1694 tras una disputada elección; exiliado durante la guerra de Sucesión española. Muere el 12 de noviembre de 1723.', dJC),
];
// ── Clemens August of Bavaria ───────────────────────────────────────────────
const dCA = {hastaFecha: '1761-02-06', calendarioFechas: G};
const gClemens = [
  gov(MU, 1719, 1761, 'Elevado en 1719 en lugar de su hermano Felipe, muerto de repente; muere el 6 de febrero de 1761.', dCA),
  gov(PA, 1719, 1761, 'Elevado en 1719 en lugar de su hermano Felipe, muerto de repente; muere el 6 de febrero de 1761.', dCA),
  gov(K, 1723, 1761, 'Coadjutor desde 1722, sucede a su tío José Clemente a su muerte, el 12 de noviembre de 1723; muere el 6 de febrero de 1761.', {desdeFecha: '1723-11-12', ...dCA}),
  gov(HI, 1724, 1761, 'Obispo de Hildesheim desde 1724; muere el 6 de febrero de 1761.', dCA),
  gov(OS, 1728, 1761, 'Obispo de Osnabrück desde 1728, en el turno católico de la sede; muere el 6 de febrero de 1761.', dCA),
];
// ── Maximilian Frederick of Königsegg-Rothenfels ────────────────────────────
const gMaxFriedrich = [
  gov(K, 1761, 1784, 'Elegido por unanimidad el 6 de abril de 1761; recibe el gobierno el 16 de agosto. Muere el 15 de abril de 1784.', {desdeFecha: '1761-04-06', hastaFecha: '1784-04-15', calendarioFechas: G}),
  gov(MU, 1762, 1784, 'Elegido el 16 de septiembre de 1762; muere el 15 de abril de 1784.', {desdeFecha: '1762-09-16', hastaFecha: '1784-04-15', calendarioFechas: G}),
];
// ── Maximilian Francis of Austria (already in the tree, without governments) ─
const dMF = {desdeFecha: '1784-04-15', hastaFecha: '1801-07-27', calendarioFechas: G};
const gMaxFranz = [
  gov(K, 1784, 1801, 'Coadjutor desde el 7 de agosto de 1780, sucede a Maximiliano Federico a su muerte, el 15 de abril de 1784. Deja Bonn ante los ejércitos franceses en 1794; muere el 27 de julio de 1801.', dMF),
  gov(MU, 1784, 1801, 'Coadjutor desde el 16 de agosto de 1780, sucede a Maximiliano Federico el 15 de abril de 1784; muere el 27 de julio de 1801.', dMF),
];

export const PEOPLE = [
  {
    id: 'GEBHARDCOLONIA',
    persona: {nombre: 'Gebhard Truchsess de Waldburg', reinos: [K], titulo: 'Arzobispo-elector', aliases: ['Gebhard Truchseß von Waldburg', 'Gebhard Truchsess von Waldburg', 'Gebhard de Waldburg'],
      nac: 1547, muer: 1601, nacFecha: '1547-11-10', calendario: J, gobiernos: [gGebhard]},
    en: {name: 'Gebhard Truchsess von Waldburg', role: 'Archbishop-Elector of Cologne'},
    notesEn: {[gGebhard.nota]: 'Elected on 5 December 1577; Gregory XIII excommunicates and deposes him on 1 April 1583, after his conversion and his marriage.'},
    resumen: 'Arzobispo-elector de Colonia de 1577 a 1583. Se pasó al protestantismo, se casó con Inés de Mansfeld y quiso conservar el electorado como principado secular. Depuesto por Gregorio XIII, su lucha contra Ernesto de Baviera desencadenó la guerra de Colonia (1583–1588).',
    summary: 'Archbishop-Elector of Cologne from 1577 to 1583. He turned Protestant, married Agnes of Mansfeld and tried to keep the electorate as a secular principality. Deposed by Gregory XIII, his struggle with Ernest of Bavaria set off the Cologne War (1583–1588).',
    part: ['El arzobispo que se casó', 'The archbishop who married',
      'Gebhard nació el 10 de noviembre de 1547 en Heiligenberg, en una familia de la nobleza suaba, los senescales hereditarios del Imperio de Waldburg. Estudió en Dillingen, Ingolstadt, Lovaina y Perugia y reunió canonjías en Augsburgo, Colonia y Estrasburgo. El 5 de diciembre de 1577 el cabildo de Colonia lo eligió arzobispo por doce votos contra diez, frente a Ernesto de Baviera, el candidato del emperador y de la curia. Gregorio XIII lo confirmó en 1580. Su relación con la canonesa protestante Inés de Mansfeld lo llevó a romper con la Iglesia el 19 de diciembre de 1582, a proclamar la igualdad de las dos confesiones y a casarse con ella en Bonn el 2 de febrero de 1583. Un elector protestante más habría dado la mayoría protestante al colegio electoral. El papa lo excomulgó y lo depuso el 1 de abril de 1583, y el cabildo eligió a Ernesto de Baviera. Siguió la guerra de Colonia, que asoló el arzobispado hasta 1588. Gebhard huyó a los Países Bajos, abandonó la lucha en 1589 y murió en Estrasburgo el 31 de mayo de 1601, como deán protestante de la catedral.',
      'Gebhard was born on 10 November 1547 at Heiligenberg, into a family of the Swabian nobility, the hereditary stewards of the Empire of Waldburg. He studied at Dillingen, Ingolstadt, Louvain and Perugia and gathered canonries at Augsburg, Cologne and Strasbourg. On 5 December 1577 the Cologne chapter elected him archbishop by twelve votes to ten, against Ernest of Bavaria, the candidate of the emperor and the Curia. Gregory XIII confirmed him in 1580. His affair with the Protestant canoness Agnes of Mansfeld led him to break with the Church on 19 December 1582, to proclaim the equality of the two confessions and to marry her at Bonn on 2 February 1583. One more Protestant elector would have given the Protestants a majority in the electoral college. The pope excommunicated and deposed him on 1 April 1583, and the chapter elected Ernest of Bavaria. The Cologne War followed and laid waste to the archbishopric until 1588. Gebhard fled to the Netherlands, gave up the fight in 1589 and died at Strasbourg on 31 May 1601, as Protestant dean of the cathedral.'],
    reviews: {
      [key(gGebhard)]: [src('gebhard', 'NDB: «Am 5.12.1577 wurde er in Köln mit 12:10 Stimmen gegen den von Kaiser und Kurie begünstigten Ernst von Bayern zum Erzbischof gewählt»; «G. wurde am 1.4.1583 von Gregor XIII. exkommuniziert und abgesetzt».', 'NDB: “On 5.12.1577 he was elected archbishop in Cologne by 12 votes to 10 against Ernest of Bavaria, favoured by emperor and Curia”; “G. was excommunicated and deposed by Gregory XIII on 1.4.1583”.')],
      birth: [src('gebhard', 'Encabezamiento NDB: «* 10.11.1547 Heiligenberg bei Pfullendorf (Baden)».', 'NDB heading: “* 10.11.1547 Heiligenberg bei Pfullendorf (Baden)”.')],
      death: [src('gebhard', 'Encabezamiento NDB: «† 31.5.1601 Straßburg».', 'NDB heading: “† 31.5.1601 Straßburg”.')],
    },
  },
  {
    id: 'ERNESTCOLONIA',
    persona: {nombre: 'Ernesto de Baviera, arzobispo de Colonia', dinastia: 'Wittelsbach', reinos: [K, LI, MU, HI], titulo: 'Arzobispo-elector', aliases: ['Ernesto de Baviera', 'Ernst von Bayern', 'Ernest of Bavaria'],
      nac: 1554, muer: 1612, nacFecha: '1554-12-17', muerFecha: '1612-02-17', calendarioNac: J, calendarioMuer: G, padre: 'ALB5BAV', madre: 'ANAAUSTRIABAV', gobiernos: gErnst},
    en: {name: 'Ernest of Bavaria, Archbishop of Cologne', role: 'Archbishop-Elector of Cologne'},
    notesEn: {
      [gErnst[0].nota]: 'Raised to Bishop of Hildesheim on 17 March 1573; dies on 17 February 1612.',
      [gErnst[1].nota]: 'Unanimously elected on 29 January 1581; dies on 17 February 1612.',
      [gErnst[2].nota]: 'Elected by the chapter on 23 May 1583, after the deposition of Gebhard Truchsess; from 1595 he leaves the government to his nephew Ferdinand as coadjutor. Dies on 17 February 1612.',
      [gErnst[3].nota]: 'Bishop of Münster from 1585; dies on 17 February 1612.',
    },
    resumen: 'Hijo de Alberto V de Baviera, fue el primero de los cinco Wittelsbach que ocuparon seguidos la sede electoral de Colonia (1583–1761). Ganó el arzobispado en la guerra de Colonia contra Gebhard Truchsess de Waldburg y reunió además Lieja, Münster y Hildesheim.',
    summary: 'A son of Albert V of Bavaria, he was the first of the five Wittelsbachs who held the electoral see of Cologne in succession (1583–1761). He won the archbishopric in the Cologne War against Gebhard Truchsess von Waldburg and also gathered Liège, Münster and Hildesheim.',
    part: ['El primero de los electores bávaros', 'The first of the Bavarian electors',
      'Ernesto nació en Múnich el 17 de diciembre de 1554, hijo de Alberto V de Baviera y de Ana de Austria, hija del emperador Fernando I de Habsburgo. Destinado desde niño a la Iglesia y educado por los jesuitas, fue obispo de Frisinga en 1566 y de Hildesheim en 1573. La curia, España y el partido católico vieron en él al hombre capaz de frenar el protestantismo en el noroeste del Imperio. Amigo de Alejandro Farnesio, fue elegido príncipe-obispo de Lieja el 29 de enero de 1581. Cuando Gebhard Truchsess de Waldburg se casó y fue depuesto, el cabildo de Colonia lo eligió el 23 de mayo de 1583, pero solo las tropas bávaras y españolas le dieron el arzobispado en la guerra de Colonia. En 1585 sumó Münster. Gobernó del lado del emperador y de España, pero su vida disoluta escandalizó a la curia, y desde 1595 dejó el gobierno de Colonia a su sobrino Fernando como coadjutor. Murió en Arnsberg el 17 de febrero de 1612. Los liejenses lo recordaron como un príncipe generoso.',
      'Ernest was born in Munich on 17 December 1554, the son of Albert V of Bavaria and Anna of Austria, daughter of Ferdinand I of the Holy Roman Empire. Destined for the Church from childhood and educated by the Jesuits, he became Bishop of Freising in 1566 and of Hildesheim in 1573. The Curia, Spain and the Catholic party saw him as the man to halt Protestantism in the north-west of the Empire. A friend of Alexander Farnese, he was elected Prince-Bishop of Liège on 29 January 1581. When Gebhard Truchsess von Waldburg married and was deposed, the Cologne chapter elected him on 23 May 1583, but only Bavarian and Spanish troops won him the archbishopric in the Cologne War. In 1585 he added Münster. He ruled on the side of the emperor and Spain, but his dissolute life scandalised the Curia, and from 1595 he left the government of Cologne to his nephew Ferdinand as coadjutor. He died at Arnsberg on 17 February 1612. The people of Liège remembered him as a generous prince.'],
    reviews: {
      [key(gErnst[0])]: [src('ernst', 'NDB: «schon am 18.10.1566 in Freising und am 17.3.1573 in Hildesheim zum Bischof erhoben»; encabezamiento: «† 17.2.1612 Arnsberg».', 'NDB: “raised to bishop already on 18.10.1566 at Freising and on 17.3.1573 at Hildesheim”; heading: “† 17.2.1612 Arnsberg”.')],
      [key(gErnst[1])]: [src('ernst', 'NDB: «zunächst einstimmig am 29.1.1581 zum Fürstbischof von Lüttich»; encabezamiento: «† 17.2.1612 Arnsberg».', 'NDB: “first unanimously on 29.1.1581 to Prince-Bishop of Liège”; heading: “† 17.2.1612 Arnsberg”.')],
      [key(gErnst[2])]: [src('ernst', 'NDB: «wählte das Kölner Domkapitel am 23.5.1583 den … bayerischen Prinzen zum Nachfolger»; «Bereits 1595 sah sich der … Fürst genötigt, für Kurköln seinen Neffen Ferdinand von Bayern als Koadjutor anzunehmen».', 'NDB: “the Cologne chapter elected the … Bavarian prince as successor on 23.5.1583”; “Already in 1595 the … prince was obliged to accept his nephew Ferdinand of Bavaria as coadjutor for Electoral Cologne”.')],
      [key(gErnst[3])]: [src('ernst', 'NDB: «Da E. 1585 auch noch das Fürstbistum Münster zugefallen war».', 'NDB: “As the prince-bishopric of Münster had also fallen to E. in 1585”.')],
      father: [src('ernst', 'NDB, genealogía: «V Hzg. Albrecht V. v. Bayern († 1579)».', 'NDB, genealogy: “F[ather] Duke Albert V of Bavaria († 1579)”.')],
      mother: [src('ernst', 'NDB, genealogía: «M Anna (1528–90), T des Kaisers Ferdinand I.».', 'NDB, genealogy: “M[other] Anna (1528–90), d[aughter] of Emperor Ferdinand I”.')],
      birth: [src('ernst', 'Encabezamiento NDB: «* 17.12.1554 München».', 'NDB heading: “* 17.12.1554 München”.')],
      death: [src('ernst', 'Encabezamiento NDB: «† 17.2.1612 Arnsberg».', 'NDB heading: “† 17.2.1612 Arnsberg”.')],
    },
  },
  {
    id: 'FERDCOLONIA',
    persona: {nombre: 'Fernando de Baviera, arzobispo de Colonia', dinastia: 'Wittelsbach', reinos: [K, LI, MU, HI, PA], titulo: 'Arzobispo-elector', aliases: ['Fernando de Baviera', 'Ferdinand von Bayern', 'Ferdinand of Bavaria'],
      nac: 1577, muer: 1650, nacFecha: '1577-10-07', muerFecha: '1650-09-13', calendarioNac: J, calendarioMuer: G, padre: 'GUILLERMO5BAV', madre: 'RENATALORENA', gobiernos: gFerdinand},
    en: {name: 'Ferdinand of Bavaria, Archbishop of Cologne', role: 'Archbishop-Elector of Cologne'},
    notesEn: {
      [gFerdinand[0].nota]: 'Coadjutor from 1595, he succeeds his uncle Ernest on his death, on 17 February 1612; dies on 13 September 1650.',
      [gFerdinand[1].nota]: 'Coadjutor from 1601, he succeeds his uncle Ernest in 1612; dies on 13 September 1650.',
      [gFerdinand[2].nota]: 'Coadjutor from 1611, he succeeds his uncle Ernest in 1612; dies on 13 September 1650.',
      [gFerdinand[4].nota]: 'Bishop of Paderborn from 1618; dies on 13 September 1650.',
    },
    resumen: 'Hijo de Guillermo V de Baviera y hermano de Maximiliano I de Baviera, fue arzobispo-elector de Colonia y obispo de Lieja, Münster y Hildesheim desde 1612, y de Paderborn desde 1618, hasta su muerte en 1650. Impulsó la reforma católica y apoyó a la Liga en la guerra de los Treinta Años.',
    summary: 'A son of William V of Bavaria and brother of Maximilian I of Bavaria, he was Archbishop-Elector of Cologne and Bishop of Liège, Münster and Hildesheim from 1612, and of Paderborn from 1618, until his death in 1650. He drove the Catholic Reform and backed the League in the Thirty Years’ War.',
    part: ['La secundogenitura bávara del noroeste', 'The Bavarian secundogeniture of the north-west',
      'Fernando nació en Múnich el 7 de octubre de 1577, hijo de Guillermo V de Baviera y de Renata de Lorena. Educado por los jesuitas para suceder en las sedes de su tío Ernesto de Baviera, fue su coadjutor en Colonia desde 1595, en Lieja desde 1601 y en Hildesheim y Münster desde 1611, y le sucedió en todas en 1612. En 1618 sumó Paderborn. Así nació la secundogenitura bávara del noroeste del Imperio, que duró hasta 1761. A diferencia de su tío, unió la política dinástica a una piedad sincera: celebró sínodos, fundó el seminario de Colonia en 1615 y llamó a jesuitas y capuchinos. En política siguió a su hermano Maximiliano I de Baviera en la Liga católica y en la guerra de los Treinta Años, que desde la llegada de los suecos asoló sus estados. Aseguró la sucesión con su sobrino Maximiliano Enrique de Baviera como coadjutor y murió en Arnsberg el 13 de septiembre de 1650.',
      'Ferdinand was born in Munich on 7 October 1577, the son of William V of Bavaria and Renata of Lorraine. Educated by the Jesuits to succeed to the sees of his uncle Ernest of Bavaria, he was his coadjutor at Cologne from 1595, at Liège from 1601 and at Hildesheim and Münster from 1611, and succeeded him in all of them in 1612. In 1618 he added Paderborn. Thus began the Bavarian secundogeniture in the north-west of the Empire, which lasted until 1761. Unlike his uncle, he joined dynastic policy with sincere piety: he held synods, founded the Cologne seminary in 1615 and called in Jesuits and Capuchins. In politics he followed his brother Maximilian I of Bavaria in the Catholic League and in the Thirty Years’ War, which ravaged his lands once the Swedes arrived. He secured the succession with his nephew Maximilian Henry of Bavaria as coadjutor and died at Arnsberg on 13 September 1650.'],
    reviews: {
      ...Object.fromEntries(gFerdinand.slice(0, 4).map(g => [key(g), [src('ferdinand', 'NDB: «So wurde F. 1595 Koadjutor in Köln, 1601 in Lüttich, 1611 in Hildesheim und Münster … und folgte dort 1612 seinem Oheim als Bischof nach»; encabezamiento: «† 13.9.1650 Arnsberg».', 'NDB: “So F. became coadjutor at Cologne in 1595, at Liège in 1601, at Hildesheim and Münster in 1611 … and succeeded his uncle there as bishop in 1612”; heading: “† 13.9.1650 Arnsberg”.'),
        src('ernst', 'Encabezamiento NDB de su tío Ernesto: «† 17.2.1612 Arnsberg».', 'NDB heading of his uncle Ernest: “† 17.2.1612 Arnsberg”.')]])),
      [key(gFerdinand[4])]: [src('ferdinand', 'NDB: «Dazu erhielt er 1618 noch Paderborn»; encabezamiento: «Paderborn (seit 1618) … † 13.9.1650 Arnsberg».', 'NDB: “In addition he received Paderborn in 1618”; heading: “Paderborn (since 1618) … † 13.9.1650 Arnsberg”.')],
      father: [src('ferdinand', 'NDB, genealogía: «V Hzg. Wilh. V. v. B. († 1626)».', 'NDB, genealogy: “F[ather] Duke William V of Bavaria († 1626)”.')],
      mother: [src('ferdinand', 'NDB, genealogía: «M Elis. Renate (1544–1602), T d. Hzg. Franz I. v. Lothringen».', 'NDB, genealogy: “M[other] Elisabeth Renata (1544–1602), d[aughter] of Duke Francis I of Lorraine”.')],
      birth: [src('ferdinand', 'Encabezamiento NDB: «* 7.10.1577 München».', 'NDB heading: “* 7.10.1577 München”.')],
      death: [src('ferdinand', 'Encabezamiento NDB: «† 13.9.1650 Arnsberg».', 'NDB heading: “† 13.9.1650 Arnsberg”.')],
    },
  },
  {
    id: 'MAXENRCOLONIA',
    persona: {nombre: 'Maximiliano Enrique de Baviera', dinastia: 'Wittelsbach', reinos: [K, LI, HI, MU], titulo: 'Arzobispo-elector', aliases: ['Maximilian Heinrich von Bayern', 'Maximilian Henry of Bavaria'],
      nac: 1621, muer: 1688, nacFecha: '1621-10-08', calendario: G, padre: 'ALB6BAV', madre: 'MECHTLEUCH', gobiernos: gMaxHeinrich},
    en: {name: 'Maximilian Henry of Bavaria', role: 'Archbishop-Elector of Cologne'},
    notesEn: {
      [gMaxHeinrich[0].nota]: 'Coadjutor from 10 December 1642, he succeeds his uncle Ferdinand on 13 September 1650; dies in June 1688.',
      [gMaxHeinrich[1].nota]: 'Coadjutor from 18 January 1633, he succeeds his uncle Ferdinand on 13 September 1650; dies in June 1688.',
      [gMaxHeinrich[2].nota]: 'Coadjutor from 19 October 1649, he succeeds his uncle Ferdinand on 13 September 1650; dies in June 1688.',
      [gMaxHeinrich[3].nota]: 'Postulated on 1 September 1683; without papal admission, he exercises only the temporal government of the principality. Dies in June 1688.',
    },
    resumen: 'Hijo de Alberto VI de Baviera-Leuchtenberg, sucedió en 1650 a su tío Fernando como arzobispo-elector de Colonia y obispo de Hildesheim y Lieja, y en 1683 gobernó también Münster. Fue el único de los cinco electores Wittelsbach con verdadera vocación sacerdotal.',
    summary: 'A son of Albert VI of Bavaria-Leuchtenberg, he succeeded his uncle Ferdinand in 1650 as Archbishop-Elector of Cologne and Bishop of Hildesheim and Liège, and from 1683 also ruled Münster. He was the only one of the five Wittelsbach electors with a true priestly vocation.',
    part: ['Un sacerdote en la sede electoral', 'A priest on the electoral throne',
      'Maximiliano Enrique nació en Múnich el 8 de octubre de 1621, hijo de Alberto VI de Baviera-Leuchtenberg y de Mechthild de Leuchtenberg. Destinado a la Iglesia desde niño, acumuló canonjías de Colonia a Salzburgo y en 1637 pasó al cuidado de su tío Fernando de Baviera en Colonia. Fue elegido coadjutor en Hildesheim en 1633, en Colonia en 1642 y en Lieja en 1649, y a la muerte de Fernando, el 13 de septiembre de 1650, quedó al frente de las tres sedes. En 1683 fue postulado obispo de Münster, aunque sin la admisión papal solo ejerció allí el gobierno temporal. Fue quizá el único de los cinco electores Wittelsbach con verdadera vocación: se ordenó sacerdote y obispo en 1651, la primera consagración de un elector de Colonia en más de un siglo. Sus sínodos de 1651 y 1662 marcaron la vida pastoral de Colonia durante siglos. Murió en Bonn en junio de 1688 y fue enterrado en la catedral de Colonia.',
      'Maximilian Henry was born in Munich on 8 October 1621, the son of Albert VI of Bavaria-Leuchtenberg and Mechthild of Leuchtenberg. Destined for the Church from childhood, he gathered canonries from Cologne to Salzburg and in 1637 came into the care of his uncle Ferdinand of Bavaria at Cologne. He was elected coadjutor at Hildesheim in 1633, at Cologne in 1642 and at Liège in 1649, and on Ferdinand’s death, on 13 September 1650, he took over all three sees. In 1683 he was postulated Bishop of Münster, though without papal admission he exercised only the temporal government there. He was perhaps the only one of the five Wittelsbach electors with a true vocation: he was ordained priest and bishop in 1651, the first consecration of an Elector of Cologne in more than a century. His synods of 1651 and 1662 shaped pastoral life in Cologne for centuries. He died at Bonn in June 1688 and was buried in Cologne Cathedral.'],
    reviews: {
      [key(gMaxHeinrich[0])]: [src('maxheinrich', 'NDB: «Die Wahl zum Koadjutor in Köln konnte am 10.12.1642 nur mit knapper Mehrheit realisiert werden»; «Mit dem Ableben seines Oheims am 13.9.1650 war M. Herr dreier Stifte: Kölns, Hildesheims und Lüttichs»; encabezamiento: «† 3. (4.?) 6.1688 Bonn».', 'NDB: “The election as coadjutor at Cologne on 10.12.1642 was carried only by a narrow majority”; “With the death of his uncle on 13.9.1650 M. was lord of three sees: Cologne, Hildesheim and Liège”; heading: “† 3 (4?) June 1688 Bonn”.')],
      [key(gMaxHeinrich[1])]: [src('maxheinrich', 'NDB: «in Hildesheim, wo er … am 18.1.1633 zum Koadjutor gewählt wurde»; «Mit dem Ableben seines Oheims am 13.9.1650 war M. Herr dreier Stifte».', 'NDB: “at Hildesheim, where he … was elected coadjutor on 18.1.1633”; “With the death of his uncle on 13.9.1650 M. was lord of three sees”.')],
      [key(gMaxHeinrich[2])]: [src('maxheinrich', 'NDB: «ähnlich jene in Lüttich am 19.10.1649»; «Mit dem Ableben seines Oheims am 13.9.1650 war M. Herr dreier Stifte».', 'NDB: “likewise that at Liège on 19.10.1649”; “With the death of his uncle on 13.9.1650 M. was lord of three sees”.')],
      [key(gMaxHeinrich[3])]: [src('maxheinrich', 'NDB: «erreichte M. am 1.9.1683 die Postulierung zum Bischof von Münster; da er aber die päpstl. Admission nicht erhielt, mußte er sich auf die weltliche Regierung des Hochstifts beschränken».', 'NDB: “M. obtained postulation as Bishop of Münster on 1.9.1683; but as he did not receive papal admission, he had to confine himself to the secular government of the prince-bishopric”.')],
      father: [src('maxheinrich', 'NDB, genealogía: «V Hzg. Albrecht VI. v. B. (1584–1666), S d. Hzg. Wilhelm V.».', 'NDB, genealogy: “F[ather] Duke Albert VI of Bavaria (1584–1666), s[on] of Duke William V”.')],
      mother: [src('maxheinrich', 'NDB, genealogía: «M Mathilde (1588–1634), T d. Landgf. Georg Ludwig v. Leuchtenberg».', 'NDB, genealogy: “M[other] Mathilde (1588–1634), d[aughter] of Landgrave George Louis of Leuchtenberg”.')],
      birth: [src('maxheinrich', 'Encabezamiento NDB: «* 8.10.1621 München».', 'NDB heading: “* 8.10.1621 München”.')],
      death: [src('maxheinrich', 'Encabezamiento NDB: «† 3. (4.?) 6.1688 Bonn, ⚰ Köln, Dom»: el día es dudoso.', 'NDB heading: “† 3 (4?) June 1688 Bonn, buried Cologne Cathedral”: the day is uncertain.')],
    },
  },
  {
    id: 'JOSECLEMCOLONIA',
    persona: {nombre: 'José Clemente de Baviera', dinastia: 'Wittelsbach', reinos: [K, LI], titulo: 'Arzobispo-elector', aliases: ['Joseph Clemens von Bayern', 'Joseph Clemens of Bavaria'],
      nac: 1671, muer: 1723, nacFecha: '1671-12-05', muerFecha: '1723-11-12', calendario: G, padre: 'FERDMARIABAV', madre: 'HENRIETASAB', gobiernos: gJoseph},
    en: {name: 'Joseph Clemens of Bavaria', role: 'Archbishop-Elector of Cologne'},
    notesEn: {
      [gJoseph[0].nota]: 'Elected in 1688 by a minority of the chapter against William Egon of Fürstenberg and confirmed by Innocent XI. In exile from 1702 to 1715 for his alliance with France, he recovers his lands by the peace treaties of 1714. Dies on 12 November 1723.',
      [gJoseph[1].nota]: 'Elected in 1694 after a disputed election; in exile during the War of the Spanish Succession. Dies on 12 November 1723.',
    },
    resumen: 'Hijo del elector Fernando María de Baviera, fue arzobispo-elector de Colonia desde 1688 y príncipe-obispo de Lieja desde 1694. Aliado de Luis XIV de Francia en la guerra de Sucesión española, vivió más de una década en el exilio y comenzó el palacio de Bonn.',
    summary: 'A son of Elector Ferdinand Maria of Bavaria, he was Archbishop-Elector of Cologne from 1688 and Prince-Bishop of Liège from 1694. An ally of Louis XIV of France in the War of the Spanish Succession, he spent more than a decade in exile and began the palace at Bonn.',
    part: ['Un elector en el exilio', 'An elector in exile',
      'José Clemente nació en Múnich el 5 de diciembre de 1671, hijo de Fernando María de Baviera y de Enriqueta Adelaida de Saboya. Su hermano Maximiliano II Emanuel de Baviera lo llevó a la Iglesia contra su voluntad para conservar Colonia para la casa de Baviera. En 1688 una minoría del cabildo lo eligió frente a Guillermo Egon de Fürstenberg, el candidato de Francia, e Inocencio XI lo confirmó, pero los enemigos de Francia tuvieron que conquistar el electorado para él. En 1694 ganó también Lieja tras una elección muy disputada. Al estallar la guerra de Sucesión española se alió en 1701 con Luis XIV de Francia, y en 1702 tuvo que huir ante las tropas alemanas y holandesas. Vivió más de diez años exiliado en los Países Bajos y en Francia, donde, influido por Fénelon, se ordenó sacerdote en 1706 y obispo en 1707. Las paces de 1714 le devolvieron sus estados y en 1715 volvió a Bonn, donde había empezado a reconstruir el palacio. Murió allí el 12 de noviembre de 1723; le sucedió su sobrino Clemente Augusto de Baviera.',
      'Joseph Clemens was born in Munich on 5 December 1671, the son of Ferdinand Maria of Bavaria and Henriette Adelaide of Savoy. His brother Maximilian II Emanuel of Bavaria pushed him into the Church against his will to keep Cologne for the house of Bavaria. In 1688 a minority of the chapter elected him against William Egon of Fürstenberg, France’s candidate, and Innocent XI confirmed him, but France’s enemies had to conquer the electorate for him. In 1694 he also won Liège after a hard-fought election. When the War of the Spanish Succession broke out he allied with Louis XIV of France in 1701, and in 1702 he had to flee before German and Dutch troops. He lived more than ten years in exile in the Low Countries and France, where, influenced by Fénelon, he was ordained priest in 1706 and bishop in 1707. The peace treaties of 1714 gave him back his lands and in 1715 he returned to Bonn, where he had begun to rebuild the palace. He died there on 12 November 1723; his nephew Clemens August of Bavaria succeeded him.'],
    reviews: {
      [key(gJoseph[0])]: [src('joseph', 'NDB: «1688 gegen den franz. Parteigänger Wilhelm Egon v. Fürstenberg von einer Minderheit des köln. Domkapitels gewählt, wurde er von Papst Innozenz XI. bestätigt»; «Bereits 1702 mußte J. vor deutschen und holländ. Truppen aus seinen Landen weichen»; «durch die Friedensschlüsse von 1714 in alle seine Würden und Länder wieder eingesetzt»; encabezamiento: «† 12.11.1723 Bonn».', 'NDB: “elected in 1688 by a minority of the Cologne chapter against the French partisan William Egon of Fürstenberg, he was confirmed by Pope Innocent XI”; “Already in 1702 J. had to leave his lands before German and Dutch troops”; “restored to all his dignities and lands by the peace treaties of 1714”; heading: “† 12.11.1723 Bonn”.')],
      [key(gJoseph[1])]: [src('joseph', 'NDB: «1694 auch zum Koadjutor in Hildesheim und, nach erbittertem Wahlkampf, zum Fürstbischof von Lüttich erhoben»; encabezamiento: «† 12.11.1723 Bonn».', 'NDB: “in 1694 also raised to coadjutor at Hildesheim and, after a bitter election contest, to Prince-Bishop of Liège”; heading: “† 12.11.1723 Bonn”.')],
      father: [src('joseph', 'NDB, genealogía: «V Kf. Ferdinand Maria v. Bayern († 1679)».', 'NDB, genealogy: “F[ather] Elector Ferdinand Maria of Bavaria († 1679)”.')],
      mother: [src('joseph', 'NDB, genealogía: «M Adelheid v. Savoyen († 1676)».', 'NDB, genealogy: “M[other] Adelaide of Savoy († 1676)”.')],
      birth: [src('joseph', 'Encabezamiento NDB: «* 5.12.1671 München».', 'NDB heading: “* 5.12.1671 München”.')],
      death: [src('joseph', 'Encabezamiento NDB: «† 12.11.1723 Bonn».', 'NDB heading: “† 12.11.1723 Bonn”.')],
    },
  },
  {
    id: 'CLEMAUGCOLONIA',
    persona: {nombre: 'Clemente Augusto de Baviera', dinastia: 'Wittelsbach', reinos: [K, MU, PA, HI, OS], titulo: 'Arzobispo-elector', aliases: ['Clemens August von Bayern', 'Clemens August of Bavaria', 'Monsieur de Cinq-Églises'],
      nac: 1700, muer: 1761, nacFecha: '1700-08-17', muerFecha: '1761-02-06', calendario: G, padre: 'MAX2EMANBAV', madre: 'TERESASOBBAV', gobiernos: gClemens},
    en: {name: 'Clemens August of Bavaria', role: 'Archbishop-Elector of Cologne'},
    notesEn: {
      [gClemens[0].nota]: 'Raised in 1719 in place of his brother Philip, who had died suddenly; dies on 6 February 1761.',
      [gClemens[2].nota]: 'Coadjutor from 1722, he succeeds his uncle Joseph Clemens on his death, on 12 November 1723; dies on 6 February 1761.',
      [gClemens[3].nota]: 'Bishop of Hildesheim from 1724; dies on 6 February 1761.',
      [gClemens[4].nota]: 'Bishop of Osnabrück from 1728, in the Catholic turn of the see; dies on 6 February 1761.',
    },
    resumen: 'Hijo de Maximiliano II Emanuel de Baviera y hermano del emperador Carlos VII del Sacro Imperio, fue arzobispo-elector de Colonia (1723–1761) y obispo de Münster, Paderborn, Hildesheim y Osnabrück: el «señor de las cinco iglesias». Fue un gran mecenas del rococó, constructor de Augustusburg en Brühl.',
    summary: 'A son of Maximilian II Emanuel of Bavaria and brother of Emperor Charles VII, he was Archbishop-Elector of Cologne (1723–1761) and Bishop of Münster, Paderborn, Hildesheim and Osnabrück: “Monsieur de Cinq-Églises”. He was a great patron of the Rococo and the builder of Augustusburg at Brühl.',
    part: ['El señor de las cinco iglesias', 'Monsieur de Cinq-Églises',
      'Clemente Augusto nació en Bruselas el 17 de agosto de 1700, hijo de Maximiliano II Emanuel de Baviera y de Teresa Cunegunda Sobieska, hija de Juan III Sobieski. Pasó buena parte de su juventud retenido por los austriacos durante la guerra de Sucesión española, y su familia lo destinó a la Iglesia contra su inclinación. En 1719 fue elevado a obispo de Münster y Paderborn en lugar de su hermano Felipe, muerto de repente, y en 1722 fue coadjutor de su tío José Clemente de Baviera, al que sucedió en Colonia en noviembre de 1723. En 1724 sumó Hildesheim, en 1728 Osnabrück y en 1732 el maestrazgo de la Orden Teutónica. Fue el quinto y último Wittelsbach en la sede de Colonia. Sin voluntad política firme, osciló entre el emperador, Francia y Baviera, donde reinaba su hermano Carlos VII del Sacro Imperio, hasta que en 1756 quedó del lado de Austria y Francia contra Federico II de Prusia. Con subsidios extranjeros sostuvo una corte deslumbrante y encargó a Schlaun, Cuvilliés y Balthasar Neumann los palacios de Bonn, Poppelsdorf, Augustusburg y Falkenlust en Brühl y Clemenswerth. Murió en Ehrenbreitstein el 6 de febrero de 1761.',
      'Clemens August was born in Brussels on 17 August 1700, the son of Maximilian II Emanuel of Bavaria and Teresa Kunigunde Sobieska, daughter of John III Sobieski. He spent much of his youth held by the Austrians during the War of the Spanish Succession, and his family destined him for the Church against his inclination. In 1719 he was raised to Bishop of Münster and Paderborn in place of his brother Philip, who had died suddenly, and in 1722 he became coadjutor to his uncle Joseph Clemens of Bavaria, whom he succeeded at Cologne in November 1723. In 1724 he added Hildesheim, in 1728 Osnabrück and in 1732 the grand mastership of the Teutonic Order. He was the fifth and last Wittelsbach on the see of Cologne. Lacking a firm political will, he wavered between the emperor, France and Bavaria, where his brother Charles VII reigned, until in 1756 he ended up on the side of Austria and France against Frederick II of Prussia. With foreign subsidies he kept a dazzling court and commissioned from Schlaun, Cuvilliés and Balthasar Neumann the palaces of Bonn, Poppelsdorf, Augustusburg and Falkenlust at Brühl, and Clemenswerth. He died at Ehrenbreitstein on 6 February 1761.'],
    reviews: {
      [key(gClemens[0])]: [src('clemens', 'NDB: «schon 1719 anstelle seines plötzlich verstorbenen älteren Bruders Philipp zum Fürstbischof von Münster und Paderborn erhoben»; encabezamiento: «† 6.2.1761 Ehrenbreitstein».', 'NDB: “already in 1719 raised to Prince-Bishop of Münster and Paderborn in place of his elder brother Philip, who had died suddenly”; heading: “† 6.2.1761 Ehrenbreitstein”.')],
      [key(gClemens[1])]: [src('clemens', 'NDB: «schon 1719 … zum Fürstbischof von Münster und Paderborn erhoben»; encabezamiento: «† 6.2.1761 Ehrenbreitstein».', 'NDB: “already in 1719 … raised to Prince-Bishop of Münster and Paderborn”; heading: “† 6.2.1761 Ehrenbreitstein”.')],
      [key(gClemens[2])]: [src('clemens', 'NDB: «wurde er 1722 Koadjutor seines Onkels Joseph Clemens und nach dessen Tode im November 1723 sein Nachfolger als Kurfürst-Erzbischof von Köln»; encabezamiento: «† 6.2.1761 Ehrenbreitstein».', 'NDB: “in 1722 he became coadjutor to his uncle Joseph Clemens and after his death in November 1723 his successor as Elector-Archbishop of Cologne”; heading: “† 6.2.1761 Ehrenbreitstein”.'),
        src('joseph', 'Encabezamiento NDB de José Clemente: «† 12.11.1723 Bonn».', 'NDB heading of Joseph Clemens: “† 12.11.1723 Bonn”.')],
      [key(gClemens[3])]: [src('clemens', 'NDB: «1724 fiel ihm auch noch Hildesheim, 1728 Osnabrück … zu»; encabezamiento: «† 6.2.1761 Ehrenbreitstein».', 'NDB: “in 1724 Hildesheim also fell to him, in 1728 Osnabrück …”; heading: “† 6.2.1761 Ehrenbreitstein”.')],
      [key(gClemens[4])]: [src('clemens', 'NDB: «1724 fiel ihm auch noch Hildesheim, 1728 Osnabrück … zu»; encabezamiento: «† 6.2.1761 Ehrenbreitstein».', 'NDB: “in 1724 Hildesheim also fell to him, in 1728 Osnabrück …”; heading: “† 6.2.1761 Ehrenbreitstein”.')],
      father: [src('clemens', 'NDB, genealogía: «V Kf. Max II. Emanuel v. Bayern (1662–1726)».', 'NDB, genealogy: “F[ather] Elector Max II Emanuel of Bavaria (1662–1726)”.')],
      mother: [src('clemens', 'NDB, genealogía: «M Therese Kunigunde Sobieska (1676–1730), T des Kg. Joh. III. v. Polen».', 'NDB, genealogy: “M[other] Therese Kunigunde Sobieska (1676–1730), d[aughter] of King John III of Poland”.')],
      birth: [src('clemens', 'Encabezamiento NDB: «* 17.8.1700 Brüssel».', 'NDB heading: “* 17.8.1700 Brüssel”.')],
      death: [src('clemens', 'Encabezamiento NDB: «† 6.2.1761 Ehrenbreitstein».', 'NDB heading: “† 6.2.1761 Ehrenbreitstein”.')],
    },
  },
  {
    id: 'MAXFEDCOLONIA',
    persona: {nombre: 'Maximiliano Federico de Königsegg-Rothenfels', reinos: [K, MU], titulo: 'Arzobispo-elector', aliases: ['Maximilian Friedrich von Königsegg-Rothenfels', 'Max Friedrich von Königsegg-Rothenfels', 'Maximilian Frederick of Königsegg-Rothenfels'],
      nac: 1708, muer: 1784, nacFecha: '1708-05-13', muerFecha: '1784-04-15', calendario: G, gobiernos: gMaxFriedrich},
    en: {name: 'Maximilian Frederick of Königsegg-Rothenfels', role: 'Archbishop-Elector of Cologne'},
    notesEn: {
      [gMaxFriedrich[0].nota]: 'Unanimously elected on 6 April 1761; takes over the government on 16 August. Dies on 15 April 1784.',
      [gMaxFriedrich[1].nota]: 'Elected on 16 September 1762; dies on 15 April 1784.',
    },
    resumen: 'Conde suabo y canónigo de Colonia, fue arzobispo-elector de Colonia desde 1761 y obispo de Münster desde 1762 hasta su muerte en 1784: el primero tras casi dos siglos de electores Wittelsbach. Gobernó con su ministro Belderbusch al estilo del absolutismo ilustrado y fundó la academia de Bonn.',
    summary: 'A Swabian count and canon of Cologne, he was Archbishop-Elector of Cologne from 1761 and Bishop of Münster from 1762 until his death in 1784: the first after almost two centuries of Wittelsbach electors. He ruled with his minister Belderbusch in the manner of enlightened absolutism and founded the academy at Bonn.',
    part: ['Un elector ilustrado', 'An enlightened elector',
      'Maximiliano Federico nació en Colonia el 13 de mayo de 1708, en una familia de condes suabos con asiento en el cabildo de Colonia desde el siglo XVII. Canónigo desde 1725 y deán desde 1756, fue elegido arzobispo por unanimidad el 6 de abril de 1761, tras la muerte de Clemente Augusto de Baviera, y el 16 de septiembre de 1762 obispo de Münster. Fue el primer elector de Colonia ajeno a la casa de Baviera desde 1583. Dejó el gobierno en manos de su ministro Kaspar Anton von Belderbusch, que saneó las finanzas, vendió las colecciones de Clemente Augusto y fomentó manufacturas, y en Münster en las de Franz von Fürstenberg. Su reinado trajo la asistencia a los pobres, la reforma sanitaria y, sobre todo, la academia de Bonn y la universidad de Münster, abierta en 1780. Ese año aceptó como coadjutor a Maximiliano Francisco de Austria, hijo de María Teresa de Austria. Murió en Bonn el 15 de abril de 1784 y fue enterrado en la catedral de Colonia.',
      'Maximilian Frederick was born in Cologne on 13 May 1708, into a family of Swabian counts who had sat in the Cologne chapter since the 17th century. A canon from 1725 and dean from 1756, he was unanimously elected archbishop on 6 April 1761, after the death of Clemens August of Bavaria, and Bishop of Münster on 16 September 1762. He was the first Elector of Cologne from outside the house of Bavaria since 1583. He left the government to his minister Kaspar Anton von Belderbusch, who restored the finances, sold the collections of Clemens August and promoted manufactures, and in Münster to Franz von Fürstenberg. His reign brought poor relief, health reform and above all the academy at Bonn and the university of Münster, opened in 1780. That year he accepted as coadjutor Maximilian Francis of Austria, son of Maria Theresa of Austria. He died at Bonn on 15 April 1784 and was buried in Cologne Cathedral.'],
    reviews: {
      [key(gMaxFriedrich[0])]: [src('maxfriedrich', 'NDB: «Am 6.4.1761 wurde M. einstimmig zum Erzbischof von Köln gewählt. Am 16. 8. … erfolgte die offizielle Übertragung der Landesregierung»; encabezamiento: «† 15.4.1784 Bonn».', 'NDB: “On 6.4.1761 M. was unanimously elected Archbishop of Cologne. On 16 Aug. … the government of the land was formally handed over”; heading: “† 15.4.1784 Bonn”.')],
      [key(gMaxFriedrich[1])]: [src('maxfriedrich', 'NDB: «Die Erwählung zum Bischof von Münster am 16.9.1762»; encabezamiento: «Bischof von Münster (seit 1762) … † 15.4.1784 Bonn».', 'NDB: “The election as Bishop of Münster on 16.9.1762”; heading: “Bishop of Münster (since 1762) … † 15.4.1784 Bonn”.')],
      birth: [src('maxfriedrich', 'Encabezamiento NDB: «* 13.5.1708 Köln».', 'NDB heading: “* 13.5.1708 Köln”.')],
      death: [src('maxfriedrich', 'Encabezamiento NDB: «† 15.4.1784 Bonn, ⚰ Köln, Dom».', 'NDB heading: “† 15.4.1784 Bonn, buried Cologne Cathedral”.')],
    },
  },
];

export const LINKS = [
  {id: 'MAXFRANCOLONIA', set: {reinos: ['Austria', 'Sacro Imperio', K, MU], gobiernos: gMaxFranz},
    notesEn: {
      [gMaxFranz[0].nota]: 'Coadjutor from 7 August 1780, he succeeds Maximilian Frederick on his death, on 15 April 1784. Leaves Bonn before the French armies in 1794; dies on 27 July 1801.',
      [gMaxFranz[1].nota]: 'Coadjutor from 16 August 1780, he succeeds Maximilian Frederick on 15 April 1784; dies on 27 July 1801.',
    },
    reviews: {
      [key(gMaxFranz[0])]: [src('maxfranz', 'NDB: «Koadjutorie für M. in Köln (7.8.1780) und Münster (16.8.1780)»; «1794 mußte er Bonn endgültig verlassen»; encabezamiento: «Kurfürst und Erzbischof von Köln (seit 1784) … † 27.7.1801 Hetzendorf bei Wien».', 'NDB: “coadjutorship for M. at Cologne (7.8.1780) and Münster (16.8.1780)”; “In 1794 he had to leave Bonn for good”; heading: “Elector and Archbishop of Cologne (since 1784) … † 27.7.1801 Hetzendorf near Vienna”.'),
        src('maxfriedrich', 'Encabezamiento NDB de su predecesor: «† 15.4.1784 Bonn».', 'NDB heading of his predecessor: “† 15.4.1784 Bonn”.')],
      [key(gMaxFranz[1])]: [src('maxfranz', 'NDB: «Koadjutorie für M. in Köln (7.8.1780) und Münster (16.8.1780)»; encabezamiento: «Bischof von Münster (seit 1784) … † 27.7.1801».', 'NDB: “coadjutorship for M. at Cologne (7.8.1780) and Münster (16.8.1780)”; heading: “Bishop of Münster (since 1784) … † 27.7.1801”.'),
        src('maxfriedrich', 'Encabezamiento NDB de su predecesor: «† 15.4.1784 Bonn».', 'NDB heading of his predecessor: “† 15.4.1784 Bonn”.')],
    }},
];
