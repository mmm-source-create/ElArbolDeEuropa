// 8.5.0 · «Europa por años»: the written context of each year page, in both languages. Every section names its
// sources by id: `fechas` are records of the historical-dates model (src/data/datedEvents*.json), whose source
// and passage give each date; `eventos` are event pages (src/content/eventos), whose sources the page also
// lists. scripts/generate/generate-anios.mjs checks every id. The map, the rulers and the figures of each page
// are computed from the data for that year, never written here.
export const ANIOS = Object.freeze([
  {
    anio: 1250,
    es: {
      resumen: 'Europa en 1250: la muerte del emperador Federico II, la Castilla y León de Fernando III, la derrota de la cruzada de Luis IX en Mansura y las estepas en manos de los mongoles.',
      secciones: [
        {titulo: 'El año de la muerte de Federico II', texto: 'El 13 de diciembre de 1250 murió Federico II Hohenstaufen, emperador y rey de Sicilia. Su hijo Conrado IV heredó el reino, pero el enfrentamiento con el papado siguió hasta la caída de la casa en Italia: Manfredo murió en la batalla de Benevento en 1266 y Conradino fue ejecutado tras la batalla de Tagliacozzo en 1268. Ese mismo año de 1250, el 8 de febrero, la cruzada de Luis IX de Francia fue derrotada en Mansura, en Egipto.', fechas: ['key643-muerte-fed2-sicilia-1250', 'key721-mansura-1250'], eventos: ['benevento-1266', 'tagliacozzo-1268']},
        {titulo: 'Reinos y estepas', texto: 'En la península ibérica, Fernando III reunía desde 1230 las coronas de Castilla y León y murió en Sevilla el 30 de mayo de 1252. En el mapa de ese año, las estepas del este pertenecen a la Horda de Oro y al Imperio mongol, mientras en el oeste los reinos cristianos se reparten el continente con el Imperio de Federico II y el mosaico de señoríos de Italia.', fechas: ['key645-death-fern3']},
      ],
    },
    en: {
      resumen: 'Europe in 1250: the death of Emperor Frederick II, the Castile and León of Ferdinand III, the defeat of Louis IX’s crusade at Mansurah and the steppes in Mongol hands.',
      secciones: [
        {titulo: 'The year Frederick II died', texto: 'On 13 December 1250 Frederick II Hohenstaufen, emperor and king of Sicily, died. His son Conrad IV inherited the kingdom, but the struggle with the papacy went on until the fall of the house in Italy: Manfred died at the Battle of Benevento in 1266 and Conradin was executed after the Battle of Tagliacozzo in 1268. In the same year 1250, on 8 February, the crusade of Louis IX of France was defeated at Mansurah, in Egypt.', fechas: ['key643-muerte-fed2-sicilia-1250', 'key721-mansura-1250'], eventos: ['benevento-1266', 'tagliacozzo-1268']},
        {titulo: 'Kingdoms and steppes', texto: 'In the Iberian Peninsula, Ferdinand III had held the crowns of Castile and León together since 1230; he died in Seville on 30 May 1252. On the map of that year the eastern steppes belong to the Golden Horde and the Mongol Empire, while in the west the Christian kingdoms share the continent with Frederick II’s Empire and the patchwork of Italian lordships.', fechas: ['key645-death-fern3']},
      ],
    },
  },
  {
    anio: 1350,
    es: {
      resumen: 'Europa en 1350: Inglaterra y Francia en la guerra de los Cien Años, de Crécy a Poitiers; Carlos IV y la Bula de Oro en el Imperio, y el papado en Aviñón.',
      secciones: [
        {titulo: 'La guerra de los Cien Años', texto: 'Hacia 1350 Inglaterra y Francia estaban en plena guerra de los Cien Años. Eduardo III había vencido en la batalla de Crécy el 26 de agosto de 1346, y diez años después, el 19 de septiembre de 1356, su hijo Eduardo, el Príncipe Negro, derrotó y capturó a Juan II de Francia en la batalla de Poitiers. En octubre de 1346 los escoceses, aliados de Francia, habían sido vencidos en Neville’s Cross.', fechas: ['key643-crecy-1346', 'key643-poitiers-1356', 'key721-nevilles-cross-1346'], eventos: ['crecy-1346', 'poitiers-1356']},
        {titulo: 'El Imperio y el papado', texto: 'En el Imperio, Luis IV de Baviera murió el 11 de octubre de 1347 y Carlos IV de Luxemburgo quedó como único rey de romanos; en 1356 promulgó la Bula de Oro, que fijó la elección del rey por siete príncipes electores. El papado residía en Aviñón: Clemente VI compró la ciudad el 9 de junio de 1348.', fechas: ['key721-death-luis4', 'key643-bula-oro', 'avignon-purchase']},
      ],
    },
    en: {
      resumen: 'Europe in 1350: England and France in the Hundred Years’ War, from Crécy to Poitiers; Charles IV and the Golden Bull in the Empire, and the papacy at Avignon.',
      secciones: [
        {titulo: 'The Hundred Years’ War', texto: 'Around 1350 England and France were in the middle of the Hundred Years’ War. Edward III had won the Battle of Crécy on 26 August 1346, and ten years later, on 19 September 1356, his son Edward, the Black Prince, defeated and captured John II of France at the Battle of Poitiers. In October 1346 the Scots, allies of France, had been beaten at Neville’s Cross.', fechas: ['key643-crecy-1346', 'key643-poitiers-1356', 'key721-nevilles-cross-1346'], eventos: ['crecy-1346', 'poitiers-1356']},
        {titulo: 'The Empire and the papacy', texto: 'In the Empire, Louis IV of Bavaria died on 11 October 1347, leaving Charles IV of Luxembourg as sole King of the Romans; in 1356 he issued the Golden Bull, which settled the election of the king by seven prince-electors. The papacy resided at Avignon: Clement VI bought the city on 9 June 1348.', fechas: ['key721-death-luis4', 'key643-bula-oro', 'avignon-purchase']},
      ],
    },
  },
  {
    anio: 1453,
    es: {
      resumen: 'Europa en 1453: la conquista otomana de Constantinopla, la batalla de Castillon que cierra la guerra de los Cien Años y la Paz de Lodi en Italia.',
      secciones: [
        {titulo: 'La caída de Constantinopla', texto: 'El 29 de mayo de 1453 el ejército otomano de Mehmed II tomó Constantinopla; el último emperador bizantino, Constantino XI Paleólogo, murió en la defensa de la ciudad. Con ella desapareció el Imperio bizantino, y la pérdida de la ciudad dejó libre la expansión otomana hacia Europa oriental.', fechas: ['key643-constantinopla-1453'], eventos: ['constantinopla-1453']},
        {titulo: 'El final de la guerra de los Cien Años', texto: 'En Francia, la victoria de Formigny, el 15 de abril de 1450, devolvió Normandía a Carlos VII, y la de Castillon, el 17 de julio de 1453, acabó con la Guyena inglesa: fue la última batalla de la guerra de los Cien Años. En Italia, la Paz de Lodi, acordada el 9 de abril de 1454 entre Milán y Venecia, abrió un largo equilibrio entre los Estados italianos. Federico III de Habsburgo había sido coronado emperador en Roma el 19 de marzo de 1452.', fechas: ['key643-formigny-1450', 'key643-castillon-1453', 'key643-lodi-1454', 'key643-habsburgo-1452'], eventos: ['castillon-1453']},
      ],
    },
    en: {
      resumen: 'Europe in 1453: the Ottoman conquest of Constantinople, the Battle of Castillon that closed the Hundred Years’ War and the Peace of Lodi in Italy.',
      secciones: [
        {titulo: 'The fall of Constantinople', texto: 'On 29 May 1453 the Ottoman army of Mehmed II took Constantinople; the last Byzantine emperor, Constantine XI Palaiologos, died defending the city. The Byzantine Empire ended with it, and the loss of the city opened the way for Ottoman expansion into eastern Europe.', fechas: ['key643-constantinopla-1453'], eventos: ['constantinopla-1453']},
        {titulo: 'The end of the Hundred Years’ War', texto: 'In France, the victory of Formigny on 15 April 1450 gave Normandy back to Charles VII, and that of Castillon on 17 July 1453 ended English Guyenne: it was the last battle of the Hundred Years’ War. In Italy, the Peace of Lodi, agreed between Milan and Venice on 9 April 1454, opened a long balance among the Italian states. Frederick III of Habsburg had been crowned emperor in Rome on 19 March 1452.', fechas: ['key643-formigny-1450', 'key643-castillon-1453', 'key643-lodi-1454', 'key643-habsburgo-1452'], eventos: ['castillon-1453']},
      ],
    },
  },
  {
    anio: 1500,
    es: {
      resumen: 'Europa en 1500: los Reyes Católicos tras Granada y Tordesillas, el nacimiento de Carlos V, las guerras de Italia y la Paz Pública Perpetua del Imperio.',
      secciones: [
        {titulo: 'Las monarquías de 1500', texto: 'En 1500 los Reyes Católicos gobernaban Castilla y Aragón. El 2 de enero de 1492 habían recibido la Alhambra, último reducto del reino nazarí de Granada, y el 7 de junio de 1494 firmaron con Juan II de Portugal el Tratado de Tordesillas. El 24 de febrero de 1500 nació en Gante su nieto Carlos, el futuro Carlos V. Isabel I murió el 26 de noviembre de 1504.', fechas: ['key643-granada-1492', 'key645-tordesillas-1494', 'key721-birth-carlos5', 'key721-death-isab1cast'], eventos: ['granada-1492']},
        {titulo: 'Las guerras de Italia', texto: 'Italia era el campo de batalla de Francia y sus rivales: Fornovo, el 6 de julio de 1495; Ceriñola, el 28 de abril de 1503, y el Garellano, el 28 de diciembre de 1503, dejaron Nápoles en manos de Fernando el Católico. En el Imperio, la dieta de Worms proclamó el 7 de agosto de 1495 la Paz Pública Perpetua.', fechas: ['key721-fornovo-1495', 'key643-cerignola-1503', 'key643-garigliano-1503', 'key643-reforma-imperial-1495'], eventos: ['cerinola-1503']},
      ],
    },
    en: {
      resumen: 'Europe in 1500: the Catholic Monarchs after Granada and Tordesillas, the birth of Charles V, the Italian Wars and the Perpetual Public Peace of the Empire.',
      secciones: [
        {titulo: 'The monarchies of 1500', texto: 'In 1500 the Catholic Monarchs ruled Castile and Aragon. On 2 January 1492 they had received the Alhambra, the last stronghold of the Nasrid kingdom of Granada, and on 7 June 1494 they signed the Treaty of Tordesillas with John II of Portugal. On 24 February 1500 their grandson Charles, the future Charles V, was born in Ghent. Isabella I died on 26 November 1504.', fechas: ['key643-granada-1492', 'key645-tordesillas-1494', 'key721-birth-carlos5', 'key721-death-isab1cast'], eventos: ['granada-1492']},
        {titulo: 'The Italian Wars', texto: 'Italy was the battlefield of France and its rivals: Fornovo on 6 July 1495, Cerignola on 28 April 1503 and the Garigliano on 28 December 1503 left Naples in the hands of Ferdinand the Catholic. In the Empire, the Diet of Worms proclaimed the Perpetual Public Peace on 7 August 1495.', fechas: ['key721-fornovo-1495', 'key643-cerignola-1503', 'key643-garigliano-1503', 'key643-reforma-imperial-1495'], eventos: ['cerinola-1503']},
      ],
    },
  },
  {
    anio: 1556,
    es: {
      resumen: 'Europa en 1556: la abdicación de Carlos V y el reparto de su herencia, la Paz de Augsburgo, San Quintín y los tratados de Cateau-Cambrésis.',
      secciones: [
        {titulo: 'La abdicación de Carlos V', texto: 'El 25 de octubre de 1555, en Bruselas, Carlos V abdicó ante los Estados Generales de los Países Bajos; en los meses siguientes cedió las coronas españolas a su hijo Felipe II y dejó el Imperio a su hermano Fernando. Se retiró al monasterio de Yuste, donde murió el 21 de septiembre de 1558.', fechas: ['key643-abdicacion-carlos', 'key721-death-carlos5']},
        {titulo: 'Religión y guerra', texto: 'Unas semanas antes, el 25 de septiembre de 1555, la Paz de Augsburgo había permitido a cada príncipe del Imperio elegir entre la confesión católica y la luterana. Felipe II, casado desde el 25 de julio de 1554 con María I de Inglaterra, venció a Francia en la batalla de San Quintín el 10 de agosto de 1557, y los tratados de Cateau-Cambrésis, de abril de 1559, cerraron las guerras de Italia.', fechas: ['key643-augsburgo-1555', 'key645-winchester-1554', 'key645-san-quintin-1557', 'key643-cateau-cambresis-1559'], eventos: ['augsburgo-1555', 'san-quintin-1557']},
      ],
    },
    en: {
      resumen: 'Europe in 1556: the abdication of Charles V and the division of his inheritance, the Peace of Augsburg, Saint-Quentin and the treaties of Cateau-Cambrésis.',
      secciones: [
        {titulo: 'The abdication of Charles V', texto: 'On 25 October 1555, in Brussels, Charles V abdicated before the States General of the Netherlands; in the following months he handed the Spanish crowns to his son Philip II and left the Empire to his brother Ferdinand. He withdrew to the monastery of Yuste, where he died on 21 September 1558.', fechas: ['key643-abdicacion-carlos', 'key721-death-carlos5']},
        {titulo: 'Religion and war', texto: 'A few weeks earlier, on 25 September 1555, the Peace of Augsburg had allowed each prince of the Empire to choose between the Catholic and the Lutheran confession. Philip II, married since 25 July 1554 to Mary I of England, defeated France at the Battle of Saint-Quentin on 10 August 1557, and the treaties of Cateau-Cambrésis, in April 1559, closed the Italian Wars.', fechas: ['key643-augsburgo-1555', 'key645-winchester-1554', 'key645-san-quintin-1557', 'key643-cateau-cambresis-1559'], eventos: ['augsburgo-1555', 'san-quintin-1557']},
      ],
    },
  },
  {
    anio: 1648,
    es: {
      resumen: 'Europa en 1648: las paces de Münster y Osnabrück, que cierran la guerra de los Treinta Años, e Inglaterra en guerra civil, de Naseby a la ejecución de Carlos I.',
      secciones: [
        {titulo: 'Las paces de Westfalia', texto: 'El 24 de octubre de 1648 se firmaron en Münster y Osnabrück los tratados que pusieron fin a la guerra de los Treinta Años. La guerra había empezado en Bohemia y la marcaron batallas como la de la Montaña Blanca, en 1620, la de Breitenfeld, en 1631, y la de Lützen, en 1632, donde murió Gustavo II Adolfo de Suecia.', fechas: ['key643-westfalia', 'key643-montana-blanca-1620', 'key721-breitenfeld-1631'], eventos: ['montana-blanca-1620', 'breitenfeld-1631', 'lutzen-1632']},
        {titulo: 'Inglaterra en guerra civil', texto: 'Inglaterra vivía su guerra civil: el ejército del Parlamento venció en Naseby el 14 de junio de 1645, y el rey Carlos I fue ejecutado ante la Banqueting House de Londres el 30 de enero de 1649.', fechas: ['key721-naseby-1645', 'key643-carlos1-ejecucion-1649']},
      ],
    },
    en: {
      resumen: 'Europe in 1648: the treaties of Münster and Osnabrück that closed the Thirty Years’ War, and England in civil war, from Naseby to the execution of Charles I.',
      secciones: [
        {titulo: 'The Peace of Westphalia', texto: 'On 24 October 1648 the treaties that ended the Thirty Years’ War were signed at Münster and Osnabrück. The war had begun in Bohemia and was marked by battles such as the White Mountain in 1620, Breitenfeld in 1631 and Lützen in 1632, where Gustavus Adolphus of Sweden was killed.', fechas: ['key643-westfalia', 'key643-montana-blanca-1620', 'key721-breitenfeld-1631'], eventos: ['montana-blanca-1620', 'breitenfeld-1631', 'lutzen-1632']},
        {titulo: 'England in civil war', texto: 'England was in civil war: the Parliamentarian army won at Naseby on 14 June 1645, and King Charles I was executed outside the Banqueting House in London on 30 January 1649.', fechas: ['key721-naseby-1645', 'key643-carlos1-ejecucion-1649']},
      ],
    },
  },
  {
    anio: 1714,
    es: {
      resumen: 'Europa en 1714: el final de la guerra de Sucesión española, de Almansa a Utrecht, la Pragmática Sanción de Carlos VI y la Gran Guerra del Norte tras Poltava.',
      secciones: [
        {titulo: 'Después de la sucesión española', texto: 'La guerra de Sucesión española enfrentó a Felipe V de Borbón con el archiduque Carlos de Austria. La batalla de Almansa, el 25 de abril de 1707, dio a los borbónicos el reino de Valencia, y la paz se negoció en Utrecht, donde el 11 de abril de 1713 se firmaron los primeros tratados. Carlos, ya emperador como Carlos VI, promulgó el 19 de abril de 1713 la Pragmática Sanción, que regulaba la herencia indivisa de sus dominios, también por línea femenina.', fechas: ['key645-almansa-1707', 'key643-utrecht-1713', 'key643-pragmatica-1713'], eventos: ['almansa-1707', 'utrecht-1713']},
        {titulo: 'El norte y el final de Luis XIV', texto: 'En el norte, Pedro I de Rusia había vencido a Carlos XII de Suecia en la batalla de Poltava, el 27 de junio de 1709 según el calendario juliano (8 de julio en el gregoriano), durante la Gran Guerra del Norte. Luis XIV de Francia murió en Versalles el 1 de septiembre de 1715.', fechas: ['key643-poltava-1709', 'key645-death-luis14fra'], eventos: ['poltava-1709']},
      ],
    },
    en: {
      resumen: 'Europe in 1714: the end of the War of the Spanish Succession, from Almansa to Utrecht, Charles VI’s Pragmatic Sanction and the Great Northern War after Poltava.',
      secciones: [
        {titulo: 'After the Spanish succession', texto: 'The War of the Spanish Succession set Philip V of Bourbon against Archduke Charles of Austria. The Battle of Almansa, on 25 April 1707, gave the Bourbon side the kingdom of Valencia, and peace was negotiated at Utrecht, where the first treaties were signed on 11 April 1713. Charles, by then Emperor Charles VI, issued the Pragmatic Sanction on 19 April 1713, which governed the undivided inheritance of his lands, through the female line as well.', fechas: ['key645-almansa-1707', 'key643-utrecht-1713', 'key643-pragmatica-1713'], eventos: ['almansa-1707', 'utrecht-1713']},
        {titulo: 'The north and the end of Louis XIV', texto: 'In the north, Peter I of Russia had defeated Charles XII of Sweden at the Battle of Poltava, on 27 June 1709 in the Julian calendar (8 July in the Gregorian), during the Great Northern War. Louis XIV of France died at Versailles on 1 September 1715.', fechas: ['key643-poltava-1709', 'key645-death-luis14fra'], eventos: ['poltava-1709']},
      ],
    },
  },
  {
    anio: 1789,
    es: {
      resumen: 'Europa en 1789: la toma de la Bastilla y la Revolución francesa, Carlos IV en España, José II en el Imperio y la Polonia-Lituania de la Constitución de 1791.',
      secciones: [
        {titulo: 'La Revolución francesa', texto: 'El 14 de julio de 1789 el pueblo de París tomó la Bastilla, el episodio que simboliza el comienzo de la Revolución francesa bajo Luis XVI. Tres años después, el 20 de septiembre de 1792, el ejército revolucionario detuvo a los prusianos en la batalla de Valmy.', fechas: ['key643-revolucion-francesa-1789', 'key706-valmy-1792'], eventos: ['bastilla-1789', 'valmy-1792']},
        {titulo: 'Cambios de reinado y el fin de Polonia-Lituania', texto: 'En España, Carlos III había muerto el 14 de diciembre de 1788 y le sucedió su hijo Carlos IV; en el Imperio, José II murió el 20 de febrero de 1790. La República de las Dos Naciones aprobó su constitución el 3 de mayo de 1791, pero los repartos entre Rusia, Prusia y Austria la hicieron desaparecer: el acuerdo del tercer reparto se firmó el 24 de octubre de 1795.', fechas: ['key645-death-carlos3esp', 'key645-death-jose2hre', 'key643-constitucion-1791', 'key643-fin-polonia-1795']},
      ],
    },
    en: {
      resumen: 'Europe in 1789: the storming of the Bastille and the French Revolution, Charles IV in Spain, Joseph II in the Empire and the Poland-Lithuania of the 1791 Constitution.',
      secciones: [
        {titulo: 'The French Revolution', texto: 'On 14 July 1789 the people of Paris stormed the Bastille, the episode that stands for the beginning of the French Revolution under Louis XVI. Three years later, on 20 September 1792, the revolutionary army halted the Prussians at the Battle of Valmy.', fechas: ['key643-revolucion-francesa-1789', 'key706-valmy-1792'], eventos: ['bastilla-1789', 'valmy-1792']},
        {titulo: 'New reigns and the end of Poland-Lithuania', texto: 'In Spain, Charles III had died on 14 December 1788 and was succeeded by his son Charles IV; in the Empire, Joseph II died on 20 February 1790. The Commonwealth of Both Nations adopted its constitution on 3 May 1791, but the partitions among Russia, Prussia and Austria wiped it out: the agreement on the third partition was signed on 24 October 1795.', fechas: ['key645-death-carlos3esp', 'key645-death-jose2hre', 'key643-constitucion-1791', 'key643-fin-polonia-1795']},
      ],
    },
  },
]);
