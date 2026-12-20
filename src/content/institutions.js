// One record per constitutional phase. Only an explicit exercise of power sets governor.
const polish=['ZPE · Początki rządów Władysława Łokietka','https://zpe.gov.pl/a/przeczytaj/Dc5f68Xoa','Coronación de 1300 y entrada de Wacław III','Coronation in 1300 and entry for Wacław III'];
const henry=['BnF · Henri de Valois','https://heritage.bnf.fr/france-pologne/henri-valois-1551-1589','Elección, coronación y huida de Cracovia','Election, coronation and flight from Kraków'];
const college=['Nobleza reunida en la dieta electoral','Nobility assembled at the election diet'];
const realm=['Polonia-Lituania','Polonia','Lituania'];
export const institutions=[
 {kind:'union',years:[1300,1305],places:['Polonia','Bohemia'],holder:'WEN2',governor:'WEN2',source:polish,
 text:['La coronación polaca de Wenceslao II en 1300 puso las coronas de Bohemia y Polonia en manos de un solo rey. Cada reino conservó su propia sucesión.',
 'The Polish coronation of Wenceslaus II in 1300 brought the crowns of Bohemia and Poland to one king. Each kingdom retained its own succession.']},
 {kind:'succession',years:[1305,1306],places:['Polonia','Bohemia'],holder:'WEN3',source:polish,
 text:['Wenceslao III sucedió a su padre en 1305. Murió sin recibir la coronación polaca y con él terminó la unión en 1306.',
 'Wenceslaus III succeeded his father in 1305. He died without a Polish coronation and the union ended with him in 1306.']},
 {kind:'constitution',years:[1356],places:['Sacro Imperio','Bohemia'],holder:'CARLOS4',electors:['Colegio de los siete electores','College of seven electors'],
 source:['Deutsches Historisches Museum · Rheingold','https://www.dhm.de/archiv/ausstellungen/burg-und-herrschaft/rheingold.html','Párrafo sobre la Bula de Oro','Paragraph on the Golden Bull'],
 text:['La Bula de Oro fijó la composición del colegio que elegía al rey de romanos. Los arzobispos de Maguncia, Colonia y Tréveris votaban junto con el conde palatino del Rin, el duque de Sajonia, el margrave de Brandeburgo y el rey de Bohemia.',
 'The Golden Bull fixed the membership of the college electing the king of the Romans. The archbishops of Mainz, Cologne and Trier voted alongside the Count Palatine of the Rhine, the Duke of Saxony, the Margrave of Brandenburg and the King of Bohemia.']},
 {kind:'election',years:[1573],places:realm,holder:'ENRIQ3FRA',electors:college,source:henry,
 text:['El 11 de mayo de 1573 la nobleza eligió a Enrique de Valois rey de Polonia y gran duque de Lituania. La elección estaba abierta a candidatos extranjeros.',
 'On 11 May 1573 the nobility elected Henry of Valois king of Poland and grand duke of Lithuania. Foreign candidates could compete in the election.']},
 {kind:'coronation',years:[1574],places:realm,holder:'ENRIQ3FRA',governor:'ENRIQ3FRA',source:henry,
 text:['La coronación se celebró en Wawel el 21 de febrero. Enrique abandonó Cracovia la noche del 18 al 19 de junio. Su gobierno efectivo terminó con la partida.',
 'The coronation took place at Wawel on 21 February. Henry left Kraków on the night of 18–19 June. His effective rule ended with his departure.']},
 {kind:'claim',years:[1575,1589],places:realm,claimant:'ENRIQ3FRA',source:henry,
 text:['La dieta para una nueva elección se abrió en 1575. Enrique siguió reclamando el título polaco hasta su muerte en 1589.',
 'A new election diet opened in 1575. Henry continued to claim the Polish title until his death in 1589.']},
 {kind:'regency',years:[1610,1614],places:['Francia'],holder:'LUIS13FRA',governor:'MARIADEMEDICI',
 source:['BnF · Marie de Médicis','https://catalogue.bnf.fr/ark%3A/12148/cb12545791d','Nota biográfica, regencia de 1610 a 1614','Biographical note, regency from 1610 to 1614'],
 text:['María de Médici, viuda de Enrique IV, ejerció la regencia durante la minoría de su hijo Luis XIII.',
 'Marie de Medici, widow of Henry IV, exercised the regency during the minority of her son Louis XIII.']},
 {kind:'regency',years:[1643,1651],places:['Francia'],holder:'LUIS14FRA',governor:'ANAAUSTRIAFRA',
 source:['Château de Versailles · Anne d’Autriche','https://www.chateauversailles.fr/sites/default/files/ressources-pedagogiques/IMG/pdf/portrait_anne_d_autriche.pdf#page=2','P. 2, regencia e influencia posterior','P. 2, regency and subsequent influence'],
 endSource:['Larousse · Louis XIV','https://www.larousse.fr/encyclopedie/personnage/wd/130427','Mayoría del 7 de septiembre de 1651','Majority on 7 September 1651'],
 text:['Ana de Austria asumió la regencia al morir Luis XIII el 14 de mayo de 1643. La mayoría de Luis XIV se proclamó el 7 de septiembre de 1651. Ana conservó influencia en la corte junto a Mazarino.',
 'Anne of Austria took up the regency when Louis XIII died on 14 May 1643. Louis XIV came of age on 7 September 1651. Anne retained influence at court alongside Mazarin.']},
];
