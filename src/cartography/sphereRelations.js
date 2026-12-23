// Lands a ruler occupied, held under tutelage or counted as allies, without being their sovereign (V13).
// They only appear on that ruler’s personal map, each class with its own tint, and never as governments.
// Napoleon’s dependent states have their own cells and days: see napoleonic/satellites1815.js.
import {FINLAND_1808} from './napoleonic/transfers1815.js';

// Three classes. An ally keeps a plain tint: it was an independent state.
export const SPHERE_CLASSES = Object.freeze({
  ocupacion: {kind: 'disputed', label: 'Tierras ocupadas por sus tropas', labelEn: 'Lands occupied by their troops',
    link: 'Ocupación militar · sin soberanía reconocida', linkEn: 'Military occupation · no recognised sovereignty', prefix: 'Ocupado por: ', prefixEn: 'Occupied by: '},
  tutela: {kind: 'dependency', label: 'Estados bajo su tutela', labelEn: 'States under their tutelage',
    link: 'Estado bajo tutela · gobierno propio', linkEn: 'State under tutelage · own government', prefix: 'Bajo la tutela de: ', prefixEn: 'Under the tutelage of: '},
  aliado: {kind: 'allied', label: 'Estados aliados, independientes', labelEn: 'Allied, independent states',
    link: 'Estado aliado · independiente', linkEn: 'Allied state · independent', prefix: 'En alianza con: ', prefixEn: 'In alliance with: '},
});
const FRANCE = {territory: 'Francia', ocupacion: '#4A7AA8', tutela: '#8FB0CF', aliado: '#BCD0E3'};
const RUSSIA = {territory: 'Rusia', ocupacion: '#7F9A63', tutela: '#A9BC92', aliado: '#CCD8BE'};

const src = (title, url, locator, locatorEn = locator) => ({title, url, ...(locator ? {locator, locatorEn} : {})});
const treccani = (slug, name, locator, locatorEn) => src(`Enciclopedia Italiana · Treccani · ${name}`, `https://www.treccani.it/enciclopedia/${slug}_(Enciclopedia-Italiana)/`, locator, locatorEn);
const dbi = (slug, name, locator, locatorEn) => src(`Dizionario Biografico degli Italiani · Treccani · ${name}`, `https://www.treccani.it/enciclopedia/${slug}_(Dizionario-Biografico)/`, locator, locatorEn);
const german = (id, name, locator, locatorEn) => src(`Deutsche Biographie · ${name}`, `https://www.deutsche-biographie.de/sfz${id}.html`, locator, locatorEn);
const RYSWICK = src('Treccani · Rijswijk', 'https://www.treccani.it/enciclopedia/rijswijk/', '«rinunciò a tutte le conquiste in Lorena» (1697)', '“rinunciò a tutte le conquiste in Lorena” (1697)');
const MANTUA = dbi('ferdinando-carlo-gonzaga-nevers-duca-di-mantova-e-del-monferrato', 'Ferdinando Carlo Gonzaga Nevers');
const VICTOR = dbi('vittorio-amedeo-ii-di-savoia', 'Vittorio Amedeo II di Savoia');
const SAVOY = treccani('savoia', 'Savoia');
const NICE = treccani('nizza', 'Nizza', '«occupata dal Catinat nel 1691 […] e dal duca de La Feuillade nel 1706»', '“occupata dal Catinat nel 1691 […] e dal duca de La Feuillade nel 1706”');
const SUCCESSION = treccani('guerre-di-successione', 'Guerre di successione');
const PHILIP = treccani('filippo-v-re-di-spagna', 'Filippo V re di Spagna', '«gl’inizî del suo regno, del tutto sottomesso alla Francia»', '“gl’inizî del suo regno, del tutto sottomesso alla Francia”');
const RUSSIAN = treccani('russia', 'Russia');
const POLISH = treccani('polonia', 'Polonia');
const AUGUSTUS = treccani('augusto-ii-re-di-polonia', 'Augusto II re di Polonia');
const COURLAND = treccani('curlandia', 'Curlandia');
const at = (source, locator, locatorEn) => ({...source, locator, locatorEn});

// `labels` are states of the map; `ids`, cells. A date may be a day or only a year. `own` marks cells that
// the map of his governments would otherwise paint as his: an occupation is not sovereignty.
const S = (cls, name, select, [from, through], note, noteEn, sources, extra = {}) => ({cls, ...name, ...select, from, through, note, noteEn, sources, ...extra});
const n = (label, labelEn) => ({label, labelEn});
const DUCHY_OF_SAVOY = ['Annecy', 'Chambery', 'Evian', 'Faucigny', 'La_Roche_Sur_Foron', 'Sallanches', 'Moutiers', 'Saint_Jean_de_Maurienne', 'Graian_Alps1'];
const POLAND_LITHUANIA = ['Polonia', 'Lituania', 'Prusia Real', 'Livonia polaca'];

export const SPHERES = Object.freeze({
  LUIS14FRA: {...FRANCE, relations: [
    S('ocupacion', n('Lorena y Bar bajo ocupación francesa', 'Lorraine and Bar under French occupation'), {labels: ['Lorena', 'Bar']}, ['1670', '1697'],
      'Las tropas francesas ocuparon el ducado en 1670. El duque lo recuperó con la paz de Ryswick, en 1697. Clermont, cedido en 1661, no entra aquí.',
      'French troops occupied the duchy in 1670. The duke recovered it by the Peace of Ryswick in 1697. Clermont, ceded in 1661, is not included here.',
      [treccani('lorena', 'Lorena'), RYSWICK], {own: true, except: ['Clermont_En_Argonne']}),
    S('ocupacion', n('Utrecht bajo ocupación francesa', 'Utrecht under French occupation'), {labels: ['Utrecht']}, ['1672', '1673'],
      'Los franceses tomaron la ciudad en 1672, durante la guerra contra las Provincias Unidas, y la dejaron en 1673.',
      'The French took the city in 1672, during the war against the United Provinces, and left it in 1673.',
      [treccani('utrecht', 'Utrecht')], {own: true}),
    S('aliado', n('Electorado de Colonia', 'Electorate of Cologne'), {labels: ['Electorado de Colonia']}, ['1671-07-11', '1674-05-11'],
      'El elector Maximiliano Enrique firmó tratados con Luis XIV el 11 de julio de 1671 y el 4 de enero de 1672, y combatió a su lado contra los holandeses. Hizo la paz el 11 de mayo de 1674.',
      'Elector Maximilian Henry signed treaties with Louis XIV on 11 July 1671 and 4 January 1672, and fought beside him against the Dutch. He made peace on 11 May 1674.',
      [german('59377', 'Maximilian Heinrich von Köln')]),
    S('aliado', n('Principado episcopal de Münster', 'Prince-Bishopric of Münster'), {labels: ['Principado episcopal de Münster']}, ['1672', '1674'],
      'El obispo Christoph Bernhard von Galen hizo la guerra a los holandeses de 1672 a 1674 con subsidios franceses.',
      'Bishop Christoph Bernhard von Galen made war on the Dutch from 1672 to 1674 with French subsidies.',
      [german('23149', 'Christoph Bernhard von Galen')]),
    S('ocupacion', n('Casale con guarnición francesa', 'Casale with a French garrison'), {ids: ['Casale']}, ['1681-07-08', '1695-07-01'],
      'El duque de Mantua admitió tropas francesas en la ciudadela de Casale, capital del Monferrato, por el tratado del 8 de julio de 1681. Capitularon el 1 de julio de 1695. El duque siguió siendo el soberano.',
      'The Duke of Mantua admitted French troops into the citadel of Casale, capital of Montferrat, by the treaty of 8 July 1681. They capitulated on 1 July 1695. The duke remained its sovereign.',
      [MANTUA, treccani('monferrato', 'Monferrato')]),
    S('ocupacion', n('Saboya bajo ocupación francesa', 'Savoy under French occupation'), {ids: DUCHY_OF_SAVOY}, ['1690', '1696-08-26'],
      'Tras la batalla de Staffarda, el 17 de agosto de 1690, los franceses ocuparon toda Saboya salvo Montmélian, que cayó el 22 de diciembre de 1691. La devolvieron por el tratado de Turín de 1696.',
      'After the battle of Staffarda on 17 August 1690, the French occupied all of Savoy except Montmélian, which fell on 22 December 1691. They returned it by the Treaty of Turin of 1696.',
      [at(SAVOY, '«tutta la Savoia, salvo Montmélian fino al 22 dicembre 1691, cadde in potere dei Francesi»', '“tutta la Savoia, salvo Montmélian fino al 22 dicembre 1691, cadde in potere dei Francesi”'), VICTOR]),
    S('ocupacion', n('Niza bajo ocupación francesa', 'Nice under French occupation'), {ids: ['Nice', 'Puget_Theniers']}, ['1691', '1696-08-26'],
      'Catinat tomó Niza en 1691. Volvió al duque de Saboya por el tratado de Turín de 1696.',
      'Catinat took Nice in 1691. It returned to the Duke of Savoy by the Treaty of Turin of 1696.', [NICE, VICTOR]),
    S('aliado', n('Saboya y Piamonte', 'Savoy and Piedmont'), {labels: ['Saboya', 'Piamonte']}, ['1696-08-26', '1703-09-29'],
      'Víctor Amadeo II pactó con Luis XIV en Turín el 26 de agosto de 1696 y en 1701 mandó las tropas francesas y piamontesas de Italia. Cambió de bando en octubre de 1703, después de que los franceses desarmaran a sus soldados el 29 de septiembre.',
      'Victor Amadeus II made a treaty with Louis XIV at Turin on 26 August 1696 and commanded the French and Piedmontese troops in Italy in 1701. He changed sides in October 1703, after the French disarmed his soldiers on 29 September.',
      [VICTOR, at(SAVOY, '«il 29 settembre 1703 il Vendôme nel campo di S. Benedetto disarmò i 5000 Piemontesi»', '“il 29 settembre 1703 il Vendôme nel campo di S. Benedetto disarmò i 5000 Piemontesi”')]),
    S('ocupacion', n('Niza bajo ocupación francesa', 'Nice under French occupation'), {ids: ['Nice', 'Puget_Theniers']}, ['1706', '1713'],
      'El duque de La Feuillade ocupó Niza en 1706. La paz de Utrecht la devolvió a la casa de Saboya en 1713.',
      'The Duke of La Feuillade occupied Nice in 1706. The Peace of Utrecht returned it to the House of Savoy in 1713.', [NICE]),
    S('aliado', n('Monarquía de Felipe V', 'Monarchy of Philip V'), {labels: ['Castilla', 'León', 'Navarra', 'Trinacria']}, ['1701', '1713'],
      'Felipe V era nieto de Luis XIV y reinó desde Madrid con ministros franceses a su lado. Los dos reinos lucharon juntos en la guerra de Sucesión, pero no se unieron: España conservó su corona y sus leyes.',
      'Philip V was a grandson of Louis XIV and reigned from Madrid with French ministers at his side. The two kingdoms fought together in the War of the Spanish Succession, but did not merge: Spain kept its crown and its laws.',
      [PHILIP, SUCCESSION]),
    S('aliado', n('Corona de Aragón de Felipe V', 'Crown of Aragon of Philip V'), {labels: ['Aragón', 'Condado de Barcelona', 'Valencia', 'Mallorca']}, ['1701', '1704'],
      'Felipe V fue reconocido también en la Corona de Aragón. El mapa deja de marcarla en 1705 porque el archiduque Carlos llevó allí la guerra y las fuentes no permiten fechar cada territorio.',
      'Philip V was also recognised in the Crown of Aragon. The map stops marking it in 1705 because Archduke Charles carried the war there and the sources do not date each territory.',
      [PHILIP, SUCCESSION]),
    S('aliado', n('Milán de Felipe V', 'Milan of Philip V'), {labels: ['Milán']}, ['1701', '1706'],
      'El Milanesado obedecía a Felipe V, aliado de Luis XIV, hasta que lo perdió en 1706.', 'The Duchy of Milan obeyed Philip V, an ally of Louis XIV, until he lost it in 1706.', [PHILIP, SUCCESSION]),
    S('aliado', n('Nápoles de Felipe V', 'Naples of Philip V'), {labels: ['Nápoles']}, ['1701', '1707'],
      'Nápoles obedecía a Felipe V, aliado de Luis XIV, hasta 1707.', 'Naples obeyed Philip V, an ally of Louis XIV, until 1707.', [PHILIP, SUCCESSION]),
    S('aliado', n('Cerdeña de Felipe V', 'Sardinia of Philip V'), {labels: ['Cerdeña']}, ['1701', '1708'],
      'Cerdeña obedecía a Felipe V, aliado de Luis XIV, hasta 1708.', 'Sardinia obeyed Philip V, an ally of Louis XIV, until 1708.', [PHILIP, SUCCESSION]),
    S('aliado', n('Países Bajos de Felipe V', 'Low Countries of Philip V'), {labels: ['Brabante', 'Limburgo', 'Luxemburgo', 'Flandes', 'Henao', 'Namur', 'Señorío de Malinas']}, ['1701', '1706-05-23'],
      'Los Países Bajos meridionales obedecían a Felipe V, aliado de Luis XIV. La derrota de Ramillies, el 23 de mayo de 1706, los puso en manos de sus enemigos.',
      'The southern Low Countries obeyed Philip V, an ally of Louis XIV. The defeat at Ramillies on 23 May 1706 put them in the hands of his enemies.',
      [PHILIP, at(SUCCESSION, '«perduti i Paesi Bassi Spagnoli, con la disfatta di Ramillies (23 maggio 1706)»', '“perduti i Paesi Bassi Spagnoli, con la disfatta di Ramillies (23 maggio 1706)”')]),
    S('aliado', n('Baviera', 'Bavaria'), {labels: ['Baviera']}, ['1701-03-09', '1704-08-13'],
      'El elector Maximiliano II Manuel pactó con Francia el 9 de marzo de 1701 y entró en la guerra a su lado. Perdió su país tras la derrota de Höchstädt, en agosto de 1704.',
      'Elector Maximilian II Emanuel made a treaty with France on 9 March 1701 and entered the war at its side. He lost his country after the defeat at Höchstädt in August 1704.',
      [german('59368', 'Maximilian II. Emanuel von Bayern'), treccani('baviera', 'Baviera')]),
    S('aliado', n('Electorado de Colonia', 'Electorate of Cologne'), {labels: ['Electorado de Colonia']}, ['1701', '1702'],
      'El elector José Clemente, hermano del de Baviera, se alió con Luis XIV en 1701 y tuvo que abandonar sus tierras en 1702.',
      'Elector Joseph Clemens, brother of the Elector of Bavaria, allied himself with Louis XIV in 1701 and had to leave his lands in 1702.',
      [german('57278', 'Joseph Clemens von Köln')]),
    S('aliado', n('Mantua y Monferrato', 'Mantua and Montferrat'), {labels: ['Mantua', 'Monferrato']}, ['1701-04-05', '1707-01-21'],
      'El duque Fernando Carlos abrió Mantua a las tropas francesas y españolas el 5 de abril de 1701. Huyó el 21 de enero de 1707 y perdió sus Estados.',
      'Duke Ferdinando Carlo opened Mantua to French and Spanish troops on 5 April 1701. He fled on 21 January 1707 and lost his states.', [MANTUA]),
  ]},
  PETER1RUS: {...RUSSIA, relations: [
    S('aliado', n('Dinamarca y Noruega', 'Denmark and Norway'), {labels: ['Dinamarca', 'Noruega']}, ['1699-08-24', '1700'],
      'El rey de Dinamarca se alió con Pedro I contra Suecia el 24 de agosto de 1699. Carlos XII lo obligó a firmar la paz en 1700.',
      'The King of Denmark allied himself with Peter I against Sweden on 24 August 1699. Charles XII forced him to make peace in 1700.',
      [at(RUSSIAN, '«preceduto a sua volta, il 24 agosto, da un’alleanza Russia-Danimarca»', '“preceduto a sua volta, il 24 agosto, da un’alleanza Russia-Danimarca”')]),
    S('aliado', n('Dinamarca y Noruega', 'Denmark and Norway'), {labels: ['Dinamarca', 'Noruega']}, ['1709', '1720'],
      'Dinamarca volvió a la guerra contra Suecia después de la batalla de Poltava, en 1709, y firmó la paz de Frederiksborg en 1720.',
      'Denmark returned to the war against Sweden after the battle of Poltava in 1709 and signed the Peace of Frederiksborg in 1720.',
      [treccani('danimarca', 'Danimarca', '«Nella guerra, combattuta dal 1709 al 1720»', '“Nella guerra, combattuta dal 1709 al 1720”'), RUSSIAN]),
    S('aliado', n('Polonia-Lituania de Augusto II', 'Poland-Lithuania of Augustus II'), {labels: POLAND_LITHUANIA}, ['1699-11-11', '1706'],
      'El rey Augusto II se alió con Pedro I contra Suecia el 11 de noviembre de 1699. Era un proyecto suyo, no de la república polaca, y desde 1704 hubo un segundo rey apoyado por los suecos. Augusto renunció en Altranstädt en 1706.',
      'King Augustus II allied himself with Peter I against Sweden on 11 November 1699. It was his own project, not that of the Polish commonwealth, and from 1704 there was a second king backed by the Swedes. Augustus gave up the crown at Altranstädt in 1706.',
      [at(RUSSIAN, '«l’11 novembre 1699, seguiva il trattato d’alleanza fra Russia e Polonia»', '“l’11 novembre 1699, seguiva il trattato d’alleanza fra Russia e Polonia”'), AUGUSTUS]),
    S('aliado', n('Polonia-Lituania de Augusto II', 'Poland-Lithuania of Augustus II'), {labels: POLAND_LITHUANIA}, ['1709', '1715'],
      'La victoria rusa de Poltava, en 1709, devolvió el trono polaco a Augusto II, que renovó la guerra contra Suecia junto a Pedro I.',
      'The Russian victory at Poltava in 1709 returned the Polish throne to Augustus II, who resumed the war against Sweden beside Peter I.', [AUGUSTUS, RUSSIAN]),
    S('tutela', n('Polonia-Lituania bajo la mediación rusa', 'Poland-Lithuania under Russian mediation'), {labels: POLAND_LITHUANIA}, ['1716', '1725-02-08'],
      'Pedro I se impuso como árbitro entre Augusto II y los confederados polacos por el tratado de Varsovia de 1716. La dieta que lo aprobó en 1717 se llamó «muda» porque nadie pudo discutirlo.',
      'Peter I imposed himself as arbiter between Augustus II and the Polish confederates by the Treaty of Warsaw of 1716. The diet that approved it in 1717 was called “silent” because nobody was allowed to debate it.',
      [at(AUGUSTUS, '«entrò di nuovo in scena Pietro il Grande come mediatore ed impose il trattato di Varsavia (1716)»', '“entrò di nuovo in scena Pietro il Grande come mediatore ed impose il trattato di Varsavia (1716)”'), POLISH]),
    S('tutela', n('Curlandia', 'Courland'), {labels: ['Curlandia', 'Distrito de Piltene']}, ['1710', '1725-02-08'],
      'La influencia rusa entró en el ducado con el matrimonio del duque Federico Guillermo y Ana Ivánovna, sobrina de Pedro I. El ducado seguía siendo un feudo de Polonia.',
      'Russian influence entered the duchy with the marriage of Duke Frederick William and Anna Ivanovna, niece of Peter I. The duchy remained a fief of Poland.', [COURLAND]),
    S('ocupacion', n('Finlandia bajo ocupación rusa', 'Finland under Russian occupation'), {labels: ['Suecia'], only: FINLAND_1808}, ['1713', '1721-09-10'],
      'Los rusos conquistaron Finlandia entre 1713 y 1715 y la devolvieron a Suecia por la paz de Nystad, el 10 de septiembre de 1721, salvo la Carelia de Víborg.',
      'The Russians conquered Finland between 1713 and 1715 and returned it to Sweden by the Peace of Nystad on 10 September 1721, except for Vyborg Karelia.',
      [at(RUSSIAN, '«la conquista della Finlandia, che veniva effettuata nel 1713-1715»', '“la conquista della Finlandia, che veniva effettuata nel 1713-1715”'), treccani('finlandia', 'Finlandia'), treccani('nystad', 'Nystad')]),
    S('ocupacion', n('Mecklemburgo con tropas rusas', 'Mecklenburg with Russian troops'), {labels: ['Mecklemburgo-Schwerin']}, ['1716-04-19', '1719'],
      'El duque Carlos Leopoldo se casó con Catalina Ivánovna, sobrina de Pedro I, el 19 de abril de 1716 y dio entrada a tropas rusas en su lucha contra la nobleza. En 1719 las sustituyó una comisión imperial.',
      'Duke Charles Leopold married Catherine Ivanovna, niece of Peter I, on 19 April 1716 and let in Russian troops for his struggle against the nobility. An imperial commission replaced them in 1719.',
      [german('57311', 'Karl Leopold von Mecklenburg')]),
  ]},
  CATHERINE2RUS: {...RUSSIA, relations: [
    S('tutela', n('Curlandia', 'Courland'), {labels: ['Curlandia', 'Distrito de Piltene']}, ['1763-01-24', '1795'],
      'Catalina II repuso como duque a Ernst Johann von Biron, que entró en Mitau el 24 de enero de 1763 con tropas rusas. El ducado fue anexionado a Rusia en 1795.',
      'Catherine II restored Ernst Johann von Biron as duke; he entered Mitau on 24 January 1763 with Russian troops. The duchy was annexed to Russia in 1795.',
      [german('11371', 'Ernst Johann Biron'), COURLAND]),
    S('tutela', n('Polonia-Lituania', 'Poland-Lithuania'), {labels: POLAND_LITHUANIA}, ['1764', '1788'],
      'Estanislao Poniatowski fue elegido rey en 1764 como candidato de San Petersburgo. El embajador Repnin intervenía en el gobierno y Rusia se hizo garante de las leyes fundamentales, lo que le permitía vetar las reformas. La dieta de 1788 rompió esa tutela.',
      'Stanisław Poniatowski was elected king in 1764 as the candidate of Saint Petersburg. Ambassador Repnin intervened in government and Russia became guarantor of the fundamental laws, which let it veto reforms. The diet of 1788 broke that tutelage.',
      [at(POLISH, '«l’ambasciatore russo Repnin, vero luogotenente di Caterina II in Polonia»', '“l’ambasciatore russo Repnin, vero luogotenente di Caterina II in Polonia”'), at(RUSSIAN, '«candidato voluto da Pietroburgo, Stanislao Poniatowski»', '“candidato voluto da Pietroburgo, Stanislao Poniatowski”')]),
    S('tutela', n('Polonia-Lituania tras la invasión de 1792', 'Poland-Lithuania after the invasion of 1792'), {labels: POLAND_LITHUANIA}, ['1792', '1795'],
      'El ejército ruso invadió Polonia en 1792 en apoyo de la confederación de Targowica, y el rey tuvo que unirse a ella. Siguieron los repartos de 1793 y 1795.',
      'The Russian army invaded Poland in 1792 in support of the Targowica Confederation, and the king had to join it. The partitions of 1793 and 1795 followed.',
      [at(POLISH, '«diede a Caterina II il pretesto per invadere la Polonia»', '“diede a Caterina II il pretesto per invadere la Polonia”')]),
    S('ocupacion', n('Moldavia y Valaquia bajo ocupación rusa', 'Moldavia and Wallachia under Russian occupation'), {labels: ['Principado de Moldavia', 'Principado de Valaquia']}, ['1770', '1774'],
      'Las tropas rusas dominaban los dos principados en 1770, durante la guerra contra el Imperio otomano. La paz de 1774 los devolvió a la soberanía del sultán.',
      'Russian troops controlled both principalities in 1770, during the war against the Ottoman Empire. The peace of 1774 returned them to the sovereignty of the sultan.',
      [at(RUSSIAN, '«nel 1770 erano padrone della Moldavia e della Valacchia»', '“nel 1770 erano padrone della Moldavia e della Valacchia”')]),
    S('tutela', n('Kanato de Crimea', 'Crimean Khanate'), {labels: ['Kanato de Crimea']}, ['1776', '1783'],
      'La paz de 1774 separó al kanato del Imperio otomano y lo declaró independiente. En 1776 quedó bajo la autoridad rusa y en 1783 Catalina II lo anexionó.',
      'The peace of 1774 separated the khanate from the Ottoman Empire and declared it independent. In 1776 it came under Russian authority, and in 1783 Catherine II annexed it.',
      [treccani('crimea', 'Crimea', '«il Khānato crimeano divenne indipendente dalla Turchia; e nel 1783 la Crimea fu annessa alla Russia»', '“il Khānato crimeano divenne indipendente dalla Turchia; e nel 1783 la Crimea fu annessa alla Russia”'),
        treccani('tatari', 'Tatari', '«Nel 1776 anche i “Tatari” della Crimea passarono sotto la sovranità russa»', '“Nel 1776 anche i ‘Tatari’ della Crimea passarono sotto la sovranità russa”')]),
  ]},
});
