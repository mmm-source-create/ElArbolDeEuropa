import {SOURCE_TITLES_636} from './sourceTitles636.js';
import {SOURCE_TITLES_622} from './sourceTitles622.js';
import {SOURCE_TITLE_TRANSLATIONS} from './sourceTitleTranslations.js';
import {SOURCE_TITLES_616} from './sourceTitles616.js';
// V5.35 · Names, labels and notes required by ten further complete English
// profiles. Names follow English-language historiography; canonical IDs stay.
export const V535_NAMES = {
  MARIAMANUELA:'Maria Manuela of Portugal', ISABELVALOISESP:'Elisabeth of Valois', ANAAUSTESP:'Anna of Austria', ISABCLARAEUG:'Isabella Clara Eugenia', FEL3ESP:'Philip III of Spain', CATALINAMICAELAESP:'Catalina Micaela of Spain',
  JUANAHABS:'Joanna of Austria, Grand Duchess of Tuscany', FERN2TIROL:'Ferdinand II, Archduke of Austria', LEONORHABS:'Eleanor of Austria, Duchess of Mantua', CARLOS2ESTIRIA:'Charles II, Archduke of Inner Austria', ALB7AUST:'Albert VII, Archduke of Austria', MARGAUSTESTIRIA:'Margaret of Austria, Queen of Spain',
  MARCANTONIO2COL:'Marcantonio II Colonna', ALVAROBAZAN:'Álvaro de Bazán', JUANAENR:'Juana Enríquez', GERMANAFOIX:'Germaine of Foix', ALONSARAG:'Alonso de Aragón, Archbishop of Zaragoza', ALFONSOBISCEGLIE:'Alfonso of Aragon, Duke of Bisceglie', SANCHAARAG:'Sancha of Aragon', ALF5ARAG:'Alfonso V of Aragon', GRANCAPITAN:'Gonzalo Fernández de Córdoba',
  ISABELYORK:'Elizabeth of York', JUANASEYMOUR:'Jane Seymour', ANNECLEVES:'Anne of Cleves', EDMUNDTUDOR:'Edmund Tudor, Earl of Richmond', OWENTUDOR:'Owen Tudor', TAIRDELBACHDONN:'Turlough Donn O’Brien', CONOROBRIENTHOM:'Conor O’Brien, King of Thomond', JUANAGREY:'Lady Jane Grey', CONNBACACH:'Conn Bacach O’Neill',
  LUIS13FRA:'Louis XIII of France', ANAAUSTRIAFRA:'Anne of Austria', MARIATERESAESP:'Maria Theresa of Spain', LUISDELFIN1661:'Louis, Grand Dauphin', LUISBORGONAFRA:'Louis, Duke of Burgundy', ENRIQUETAMARIA:'Henrietta Maria of France', FEL5ESP:'Philip V of Spain', LUIS1ESP:'Louis I of Spain', CRISTINAFRA:'Christine of France', CESARVENDOME:'César, Duke of Vendôme', LUIS15FRA:'Louis XV of France', FEL4ESP:'Philip IV of Spain', CARLOS2ESP:'Charles II of Spain',
  MARIAOLTEAMOLD:'Maria Oltea', CALINICHIAWAL:'Kalinikia of Wallachia', PAPA_ADRIANO6:'Pope Adrian VI', TETZEL:'Johann Tetzel', SARATHEODORABUL:'Sarah-Theodora of Bulgaria',
  CARLOS6FRA:'Charles VI of France', CARLOS7FRA:'Charles VII of France', LUIS11FRA:'Louis XI of France', JUAN1BERRY:'John, Duke of Berry', ARTURO3BRET:'Arthur III, Duke of Brittany', CARLOS1ORLEANS:'Charles, Duke of Orléans',
  PIEROILGOTTOSO:'Piero di Cosimo de’ Medici', LUCREZIATORNABUONI:'Lucrezia Tornabuoni', CLARICEORSINI:'Clarice Orsini', PAPA_LEON10:'Pope Leo X', GIULIANOMEDICI:'Giuliano de’ Medici, Duke of Nemours', PIEROLORENZOMEDICI:'Piero di Lorenzo de’ Medici', LUCREZIAMEDICISALVIATI:'Lucrezia de’ Medici', GIULIANOMEDICI1453:'Giuliano di Piero de’ Medici',
  GIOVPOPOLANO:'Giovanni il Popolano', LORENZOPOPOLANO:'Lorenzo di Pierfrancesco de’ Medici', PIERFRANCESCOVECCHIO:'Pierfrancesco de’ Medici the Elder', LORENZO2MEDICI:'Lorenzo de’ Medici, Duke of Urbino', PAPA_CLEMENTE7:'Pope Clement VII', ALFONSINAORSINI:'Alfonsina Orsini', COSIMOILVECCHIO:'Cosimo de’ Medici', PIEROSODERINI:'Piero Soderini', JACOPOSALVIATI:'Jacopo Salviati',
  MURAD2OSM:'Murad II', ALEXIS1RUS:'Alexis of Russia', NATALYANARYSH:'Natalya Naryshkina', EUDOXIALOP:'Eudoxia Lopukhina', CATHERINE1RUS:'Catherine I of Russia', ALEXEIPETROVICH:'Alexei Petrovich, Tsarevich of Russia', ANNAPETROVNA:'Anna Petrovna of Russia', ELIZABETHPETROVNA:'Elizabeth of Russia', CATHERINEIVANOVNA:'Catherine Ivanovna of Russia',
  IVAN5RUS:'Ivan V of Russia', ANNAIVANOVNA:'Anna of Russia', PETER2RUS:'Peter II of Russia', FEODOR3RUS:'Feodor III of Russia', IVAN6RUS:'Ivan VI of Russia', ANNALEOPOLDOVNA:'Anna Leopoldovna', PETER3RUS:'Peter III of Russia', PAUL1RUS:'Paul I of Russia', ALEXANDER1RUS:'Alexander I of Russia',
  JOHANNAELISAHOLST:'Joanna Elisabeth of Holstein-Gottorp', CHARLESFREDHG:'Charles Frederick, Duke of Holstein-Gottorp', CHRISTIANANHALTZERBST:'Christian August, Prince of Anhalt-Zerbst', FRIEDRICHAUGUSTANHALT:'Frederick Augustus, Prince of Anhalt-Zerbst', LEOPOLD1ANHALT:'Leopold I, Prince of Anhalt-Dessau', HENRIETTEAMALIAANHALT:'Henriette Amalie of Anhalt-Dessau', JOHANNLUDWIG1ANHALT:'John Louis I, Prince of Anhalt-Dornburg', JOHANNGEORG2ANHALT:'John George II, Prince of Anhalt-Dessau', DOROTHEALAUDEN:'Dorothea of Saxe-Lauenburg', SOPHIADOROTHEAWURTT:'Sophie Dorothea of Württemberg',
  FREDWIL1PRU:'Frederick William I of Prussia', SOPHIADOROTHEAHAN:'Sophia Dorothea of Hanover', LUISAULRICAPRUSIA:'Louisa Ulrika of Prussia', AUGUSTWILPRU:'Prince Augustus William of Prussia', SOPHIEMAGDKULM:'Sophie Magdalene of Brandenburg-Kulmbach', FREDWIL2PRU:'Frederick William II of Prussia', WILHELMINAPRUORANGE:'Wilhelmina of Prussia, Princess of Orange', CAROLINEANSB:'Caroline of Ansbach', FRED1PRUSSIA:'Frederick I of Prussia', FREDWIL3PRU:'Frederick William III of Prussia',
  CARLOS6HRE:'Charles VI, Holy Roman Emperor', LEOP2HRE:'Leopold II, Holy Roman Emperor', MARIATERESAHAB:'Maria Theresa',
};

export const V535_LABELS = {
  'nombramiento':'Appointment', 'Portugal':'Portugal', 'Rusia':'Russia', 'Prusia':'Prussia', 'Brandeburgo':'Brandenburg', 'Cléveris':'Cleves',
  'Borbón':'Bourbon', 'Médici':'Medici', 'Romanov':'Romanov', 'Ascania':'Ascania', 'Hohenzollern':'Hohenzollern', 'Sin casa identificada':'No identified house',
  'Soberana / Gobernadora':'Sovereign / Governor', 'Archiduque / Soberano':'Archduke / Sovereign', 'Almirante / Virrey':'Admiral / Viceroy', 'Almirante / General / Marqués de Santa Cruz':'Admiral / General / Marquis of Santa Cruz',
  'Reina de Castilla y León · Reina consorte de Aragón':'Queen of Castile and León · Queen consort of Aragon', 'Arzobispo':'Archbishop', 'General / Virrey':'General / Viceroy', 'Regente':'Regent', 'Reina disputada':'Disputed queen', 'Señor / Conde':'Lord / Earl',
  'Príncipe / Delfín':'Prince / Dauphin', 'Papa':'Pope', 'Fraile / Predicador':'Friar / Preacher', 'Duque / Condestable':'Duke / Constable',
  'Noble / Mecenas':'Noble / Patron', 'Duque / Mecenas':'Duke / Patron', 'Noble / Condotiero':'Noble / Condottiere', 'Político / Mecenas':'Politician / Patron', 'Banquero / Noble':'Banker / Noble', 'Duque / Señor':'Duke / Lord', 'Noble / Regente':'Noble / Regent', 'Señor / Banquero / Mecenas':'Lord / Banker / Patron', 'Gobernante / Mecenas':'Ruler / Patron', 'Político / Banquero':'Politician / Banker',
  'Zar':'Tsar', 'Zarina / Regente':'Tsaritsa / Regent', 'Zarina':'Tsaritsa', 'Emperatriz':'Empress', 'Zarévich':'Tsarevich', 'Princesa / Regente':'Princess / Regent', 'Emperatriz consorte':'Empress consort', 'Princesa de Orange':'Princess of Orange',
  'Elector / Rey':'Elector / King', 'Elector':'Elector', 'Reina / Archiduquesa':'Queen / Archduchess', 'Electorado':'Electorate',
  // Classes of government shown beside each reign, also used by earlier profiles.
  'Archiducado':'Archduchy', 'Imperio':'Empire', 'Señorío':'Lordship', 'Margraviato':'Margraviate', 'Zarato':'Tsardom',
  // Groupings of governments, also used by earlier profiles.
  'Corona de Castilla':'Crown of Castile', 'Corona de Aragón':'Crown of Aragon', 'Estados borgoñones':'Burgundian State', 'Sacro Imperio (Alemania)':'Holy Roman Empire (Germany)', 'Países Bajos habsbúrgicos':'Habsburg Netherlands', 'Monarquía prusiana':'Prussian monarchy',
  // Scopes of individual governments, also used by earlier profiles.
  'Alta Navarra tras la conquista':'Upper Navarre after the conquest', 'Dinastía Albret-Borbón; Baja Navarra tras la conquista':'Albret-Bourbon dynasty; Lower Navarre after the conquest',
  'Ocupación imperial de los núcleos de Neuburg y Burglengenfeld':'Imperial occupation of the centres of Neuburg and Burglengenfeld',
  'Núcleos reales de Brno y Olomouc; autoridad regional del margraviato, distinta de toda la geografía del título bohemio':'Royal centres of Brno and Olomouc; regional authority over the margraviate, distinct from the full geography of the Bohemian title',
  'Soberanía superior de la Corona de Bohemia sobre los ducados silesianos; no propiedad ducal directa':'Overlordship of the Bohemian crown over the Silesian duchies; not direct ducal possession',
  'Olomouc; capitulación de diciembre de 1741 y ocupación de 1742':'Olomouc; capitulation of December 1741 and occupation in 1742',
  'Ocupación regional de la Baja Silesia en 1741; no anticipa toda la Alta Silesia ni Glatz':'Regional occupation of Lower Silesia in 1741; it does not anticipate all of Upper Silesia or Glatz',
  'Parte prusiana de Silesia y condado de Glatz; remanente austríaco excluido':'Prussian part of Silesia and the County of Glatz; Austrian remnant excluded',
};

// Source descriptions written for the Atlas in Spanish. Original titles of
// works (RAH, PARES, Treccani, Lombardia Beni Culturali…) stay unchanged.
export const V535_SOURCE_TITLES = {
  'The Royal Family · Richard III y el destino de los príncipes':'The Royal Family · Richard III and the fate of the princes',
  'English Heritage · Conisbrough y los duques de York':'English Heritage · Conisbrough and the dukes of York',
  'Dictionary of National Biography · John Beaufort, primer conde de Somerset':'Dictionary of National Biography · John Beaufort, first Earl of Somerset',
  'Ministerio de Cultura · PARES · Castilla, Juana de (1462–1530)':'Spanish Ministry of Culture · PARES · Joanna of Castile (1462–1530)',
  'Archivo de Brno · Brno v minulosti a dnes 4':'Brno City Archives · Brno v minulosti a dnes 4',
  'Archivo municipal de Olomouc · carta original de Jobst':'Olomouc Municipal Archives · original charter of Jobst',
  'Archiwa Państwowe · carta real original de 1469':'Archiwa Państwowe · original royal charter of 1469',
  'BnF, CCFr · Tratado de Senlis':'BnF, CCFr · Treaty of Senlis', 'BnF, CCFr · Tratado de Senlis de 1493':'BnF, CCFr · Treaty of Senlis, 1493',
  'Canon van Drenthe · El poder de Carlos V en 1536':'Canon van Drenthe · The power of Charles V in 1536',
  'Canon van Nederland · Carlos V y los Países Bajos':'Canon van Nederland · Charles V and the Low Countries',
  'Canon van Overijssel · El Oversticht en 1528':'Canon van Overijssel · The Oversticht in 1528',
  'Citadelle de Namur · El condado de Namur y Felipe el Bueno':'Citadelle de Namur · The County of Namur and Philip the Good',
  'DBNL · Acuerdo de Frisia con Carlos V en 1524':'DBNL · Friesland’s agreement with Charles V in 1524',
  'Die Welt der Habsburger · Cesión de las tierras austríacas a Fernando I':'Die Welt der Habsburger · Cession of the Austrian lands to Ferdinand I',
  'Enciclopèdia Catalana · Corona catalanoaragonesa y sus reinos':'Enciclopèdia Catalana · The Catalan-Aragonese Crown and its kingdoms',
  'Fundación del Mundo Helénico · List of rulers':'Foundation of the Hellenic World · List of rulers',
  'Geheimes Staatsarchiv Preußischer Kulturbesitz · documentos de homenaje de 1741':'Geheimes Staatsarchiv Preußischer Kulturbesitz · homage documents of 1741',
  'Het Utrechts Archief · Utrecht en Carlos V, 1528':'Het Utrechts Archief · Utrecht and Charles V, 1528',
  'Historisches Lexikon Bayerns · Pfalz-Neuburg: historia política':'Historisches Lexikon Bayerns · Pfalz-Neuburg: political history',
  'Lombardia Beni Culturali · Milano bajo la dominación española':'Lombardia Beni Culturali · Milan under Spanish rule',
  'Luxemburgo · El ducado en la herencia borgoñona':'Luxembourg · The duchy in the Burgundian inheritance',
  'Metropolitan Museum · Formación de los Países Bajos borgoñones':'Metropolitan Museum · The formation of the Burgundian Netherlands',
  'Municipio de Olomouc · historia de la ciudad':'City of Olomouc · history of the city', 'Municipio de Olomouc · historia de la fortaleza':'City of Olomouc · history of the fortress',
  'Municipio de Opava · Historia de la ciudad':'City of Opava · history of the city', 'Municipio de Opava · historia de la ciudad':'City of Opava · history of the city',
  'Municipio de Wrocław · historia':'City of Wrocław · history', 'Powiat Głogowski · historia institucional':'Głogów County · institutional history',
  'Rijksmuseum · Abdicación de Carlos V en Bruselas':'Rijksmuseum · Abdication of Charles V in Brussels',
  'Rijksmuseum · Alegoría de la abdicación de Carlos V':'Rijksmuseum · Allegory of the abdication of Charles V',
  'Rijksmuseum · Guerras de Güeldres y tratado de Venlo':'Rijksmuseum · Guelders Wars and the Treaty of Venlo',
  'Service public de Wallonie · Cronología de los tiempos modernos':'Service public de Wallonie · Chronology of modern times',
  'Service public de Wallonie · Tournai y Tournaisis':'Service public de Wallonie · Tournai and the Tournaisis',
};
// Exact translations first; then the shared wording of authority records, which may sit anywhere in the title.
export const englishSourceTitle = title => {
  if (!title) return title;
  const bare = title.replace(/ ↗$/, '');
  const exact = SOURCE_TITLES_636[bare] || SOURCE_TITLES_622[bare] || SOURCE_TITLE_TRANSLATIONS[bare] || V535_SOURCE_TITLES[bare] || SOURCE_TITLES_616[bare];
  return (exact || bare).replaceAll('Ficha de autoridad GND', 'GND authority record') + (bare === title ? '' : ' ↗');
};

export const V535_NOTES = {
  // Philip II of Spain
  'Toma de posesión al abdicar Carlos V; antes se había atribuido a Felipe el título ducal, con fuentes que discrepan entre 1540 y 1546 para su investidura.':'He took possession when Charles V abdicated; the ducal title had earlier been attributed to Philip, with sources disagreeing between 1540 and 1546 on the date of his investiture.',
  'Sucesión común de las provincias desde la Pragmática Sanción de 1549. Cada título conserva su identidad y solo su superficie bajo control en el año elegido. No incluye las provincias rebeldes por una pretensión del soberano.':'Joint succession of the provinces under the Pragmatic Sanction of 1549. Each title retains its identity, and only the area under control in the selected year is shown. Rebel provinces are not included merely because the sovereign claimed them.',
  'Su padre le entregó el reino en 1554, antes de la boda con María Tudor.':'His father handed the kingdom over to him in 1554, before his marriage to Mary Tudor.',
  'El reconocimiento fue disputado durante la revuelta; los Estados abjuraron de Felipe II en 1581.':'His recognition was disputed during the revolt; the States abjured Philip II in 1581.',
  'Amsterdam, la última ciudad fiel al rey, pasó a la revuelta en 1578; los Estados Generales lo depusieron en 1581.':'Amsterdam, the last city loyal to the king, went over to the revolt in 1578; the States General deposed him in 1581.',
  'Middelburg, el último bastión real en Zelanda, capituló en 1574; los Estados Generales lo depusieron en 1581.':'Middelburg, the last royal stronghold in Zeeland, capitulated in 1574; the States General deposed him in 1581.',
  'Investidura fechada en 1546 por Lombardia Beni Culturali; su cronología registra 1540. La posesión efectiva se sitúa en 1556; fecha inicial discutida.':'Lombardia Beni Culturali dates the investiture to 1546; its chronology records 1540. Effective possession is placed in 1556; the starting date is disputed.',
  'Título regio documentado; los límites anuales siguen el relevo general de la monarquía hispánica.':'A documented royal title; the annual limits follow the general transfer of the Spanish monarchy.',
  'Patrimonio de la herencia borgoñona de los Habsburgo, distinto del ducado bajo la Corona francesa.':'Part of the Habsburgs’ Burgundian inheritance, distinct from the duchy under the French crown.',
  'Continuidad de la herencia borgoñona en los Países Bajos meridionales.':'Continuity of the Burgundian inheritance in the southern Low Countries.',
  'Continuidad de la herencia borgoñona; distinto del ducado francés de Borgoña.':'Continuity of the Burgundian inheritance; distinct from the French Duchy of Burgundy.',
  'Sucesión de Carlos V; la extensión sigue la cronología provincial y las guarniciones documentadas, sin convertir 1581 en una pérdida uniforme de todos los Países Bajos.':'Succession from Charles V; the extent follows the provincial chronology and documented garrisons, without treating 1581 as a uniform loss of all the Low Countries.',
  'Título reivindicado después de la pérdida del control efectivo; visible como pretensión, sin relleno territorial.':'A title claimed after the loss of effective control; shown as a claim, without territorial fill.',
  'Las campañas de Mauricio de Nassau de 1597 tomaron las últimas plazas reales de la provincia.':'Maurice of Nassau’s campaigns of 1597 took the last royal strongholds in the province.',
  'Señorío de Tournai y Tournaisis. El tramo anual de disputa 1577–1581 es aproximado; la reconquista de 1581 está documentada. No reconstruye cada guarnición ni afirma control español continuo durante la revuelta.':'Lordship of Tournai and the Tournaisis. The disputed period of 1577–1581 is approximate; the reconquest of 1581 is documented. The record does not reconstruct each garrison or assert continuous Spanish control during the revolt.',
  'La narración histórica lombarda sitúa la toma de posesión de Felipe tras la abdicación de Carlos V en 1556.':'The Lombard historical narrative places Philip’s taking of possession after Charles V’s abdication in 1556.',
  'Carlos cedió a Felipe los territorios de los Países Bajos en 1555. La abdicación de las coronas hispánicas se produjo en 1556; no debe trasladarse esa fecha a Flandes.':'Charles ceded the territories of the Low Countries to Philip in 1555. The abdication of the Spanish crowns took place in 1556; that date should not be applied to Flanders.',
  'La muerte del cardenal Enrique abrió una disputa. Felipe alegó su descendencia de Manuel I por Isabel de Portugal y se impuso militarmente; las Cortes de Tomar lo reconocieron en 1581.':'The death of Cardinal Henry opened a dispute. Philip claimed descent from Manuel I through Isabella of Portugal and prevailed militarily; the Cortes of Tomar recognised him in 1581.',
  'La ficha histórica lombarda fecha la investidura de Felipe en 1546; otra cronología institucional sitúa el título en 1540. El control directo imperial continuó hasta 1556: este acceso representa una dignidad disputada en su fecha, no posesión efectiva.':'The Lombard historical record dates Philip’s investiture to 1546; another institutional chronology places the title in 1540. Direct imperial control continued until 1556: this accession represents a dignity whose date is disputed, not effective possession.',
  'Felipe recibió Artois en el relevo de los Países Bajos borgoñones. El tratado de Senlis documenta la restitución de 1493, no el día exacto del relevo de 1555.':'Philip received Artois in the transfer of the Burgundian Netherlands. The Treaty of Senlis documents the restitution of 1493, not the exact day of the 1555 transfer.',
  'Valladolid 1527 – El Escorial 1598; Nápoles en 1554; investido de Milán desde 1546; boda con María Tudor en 1554; los Países Bajos el 25 de octubre de 1555; Castilla y Aragón el 16 de enero de 1556; Portugal en 1580, jurado rey al año siguiente.':'Valladolid 1527 – El Escorial 1598; Naples in 1554; invested with Milan from 1546; marriage to Mary Tudor in 1554; the Low Countries on 25 October 1555; Castile and Aragon on 16 January 1556; Portugal in 1580, sworn in as king the following year.',
  'La narración sitúa la toma de posesión en 1556; el final sigue el fallecimiento de Felipe II.':'The narrative places the taking of possession in 1556; the end follows the death of Philip II.',
  'María I de Inglaterra, reina de 1553 a 1558.':'Mary I of England, queen from 1553 to 1558.',
  'Historical Atlas: provincias en poder del rey y de los Estados rebeldes.':'Historical Atlas: provinces held by the king and by the rebel States.',
  'La ficha histórica lombarda fecha la investidura en 1546; su cronología de duques la inicia en 1540. 1555 delimita la etapa anterior a la posesión de 1556, sin precisar día.':'The Lombard historical record dates the investiture to 1546; its chronology of dukes begins it in 1540. 1555 marks the end of the period before possession in 1556, without a specific day.',
  'Cronología de duques, entradas de Carlos V y Felipe II':'Chronology of dukes, entries for Charles V and Philip II',
  'Conde de Condado de Barcelona, 1556–1598, contrastado con la fuente.':'Count of Barcelona, 1556–1598, checked against the source.',
  'Historical Atlas (1923), p. 117: provincias, ciudades en posesión española y frontera de 1609/1648; comparación visual, no correspondencia del topónimo con una provincia moderna.':'Historical Atlas (1923), p. 117: provinces, towns in Spanish possession and the frontier of 1609/1648; a visual comparison, not a match between the place name and a modern province.',
  'Fondos institucionales: épocas borgoñona, española y austríaca hasta 1795, seguidas de la administración francesa; no se denomina Bélgica a un Estado soberano medieval.':'Institutional holdings: Burgundian, Spanish and Austrian periods until 1795, followed by French administration; no medieval sovereign state is called Belgium.',
  'Gobierno federal de la República en 1588–1795; siete provincias con instituciones propias. Las provincias rebeldes no equivalen a las diecisiete provincias de Carlos V.':'Federal government of the Republic in 1588–1795; seven provinces with their own institutions. The rebel provinces are not equivalent to Charles V’s Seventeen Provinces.',
  'Ordonnance 1656/12, 21 novembre 1656, pp. 23–24: titulature ducale, comtale et seigneuriale; ordonnance 1656/11, p. 23: bailli de Tournai et Tournaisis. Le titre ne prouve pas le contrôle de chaque place.':'Ordinance 1656/12, 21 November 1656, pp. 23–24: ducal, comital and seigneurial titles; ordinance 1656/11, p. 23: bailiff of Tournai and the Tournaisis. The title does not prove control of each town.',
  '1581: reconquista española de Tournai, centro de la Reforma. La fuente documenta la recuperación, no una fecha exacta de inicio de toda la disputa municipal.':'1581: Spanish reconquest of Tournai, a centre of the Reformation. The source documents the recovery, not an exact starting date for the whole municipal dispute.',
  // Ferdinand II of Aragon
  'Su padre Juan II lo nombró rey y corregente de Sicilia en junio de 1468.':'His father, John II, made him king and co-ruler of Sicily in June 1468.',
  'Los reinos y territorios de la Corona mantenían instituciones propias.':'The kingdoms and territories of the Crown retained their own institutions.',
  'Gobierno en nombre de Juana I.':'Government on behalf of Joanna I.',
  'Gobernó junto a Isabel como su esposo, con atribuciones delimitadas por acuerdos políticos. El derecho hereditario castellano pertenecía a Isabel.':'He governed alongside Isabella as her husband, with powers defined by political agreements. The hereditary right to Castile belonged to Isabella.',
  'Sucedió a su padre Juan II. Su participación en el gobierno castellano procedía del matrimonio con Isabel y no convertía las dos coronas en un reino único.':'He succeeded his father, John II. His share in the government of Castile derived from his marriage to Isabella and did not turn the two crowns into a single kingdom.',
  'La RAH fecha el nacimiento el 10 de marzo de 1452; PARES indica el 10 de mayo. El año coincide, pero el día y el mes requieren cotejo.':'The Real Academia de la Historia dates his birth to 10 March 1452; PARES gives 10 May. The year agrees, but the day and month still need to be checked.',
  'Identificación → Fechas de existencia; Historia, párrafo 1':'Identification → Dates of existence; History, paragraph 1',
  'Biografía, párrafo 2':'Biography, paragraph 2',
  'Sos, 10.3.1452 – Madrigalejo, 23.1.1516; rey y corregente de Sicilia (1468); rey de Castilla con Isabel (reconocido en enero de 1475); rey de Cataluña-Aragón (1479); Nápoles (1504); Navarra (1512, incorporada en 1515); vuelve a gobernar Castilla en 1507; casado con Isabel (1469) y Germana de Foix (1505).':'Sos, 10.3.1452 – Madrigalejo, 23.1.1516; king and co-ruler of Sicily (1468); king of Castile with Isabella (recognised in January 1475); king of Catalonia-Aragon (1479); Naples (1504); Navarre (1512, incorporated in 1515); governed Castile again from 1507; married to Isabella (1469) and Germaine of Foix (1505).',
  'Historia → segunda regencia de Castilla':'History → second regency of Castile',
  'Conde de Condado de Barcelona, 1479–1516, contrastado con la fuente.':'Count of Barcelona, 1479–1516, checked against the source.',
  'Sos del Rey Católico, 10.III.1452 – Madrigalejo, 23.I.1516; hijo del segundo matrimonio de Juan II.':'Sos del Rey Católico, 10.III.1452 – Madrigalejo, 23.I.1516; son of John II’s second marriage.',
  // Alternatives recorded for disputed claims.
  '1540 · cronología de duques':'1540 · chronology of dukes', '1546 · ficha histórica':'1546 · historical record',
  '1452-03-10 · RAH':'1452-03-10 · RAH', '1452-05-10 · PARES':'1452-05-10 · PARES', '1370 (GND)':'1370 (GND)',
  // Catherine the Great
  'Datos biográficos: «1762-1796 Kaiserin von Russland»':'Biographical data: Empress of Russia, 1762–1796.',
  // Frederick the Great
  'Desde 1701 los electores de Brandeburgo son reyes en Prusia; sus tierras comparten soberano y administración, también la Silesia conquistada en 1742. Cada territorio conserva su título.':'From 1701 the electors of Brandenburg were kings in Prussia; their lands, including Silesia, conquered in 1742, shared a sovereign and an administration. Each territory retains its own title.',
  'Autoridad militar de ocupación. La historia municipal fecha la capitulación el 27 de diciembre de 1741 y la ocupación en 1741–1742. Es una ocupación temporal; la cesión silesiana de 1742 no hace de Olomouc un territorio prusiano permanente.':'Military occupation authority. The municipal history dates the capitulation to 27 December 1741 and the occupation to 1741–1742. It was a temporary occupation; the Silesian cession of 1742 did not make Olomouc a permanent Prussian territory.',
  'Control disputado durante la conquista. La cesión jurídica y la superficie prusiana se representan por separado desde 1742.':'Control was disputed during the conquest. The legal cession and the Prussian territory are shown separately from 1742.',
  'Soberanía prusiana después de la cesión de 1742. Teschen/Bielsko y las partes meridionales austríacas de Opava, Krnov y Nysa quedan fuera. Celdas de frontera aproximadas.':'Prussian sovereignty after the cession of 1742. Teschen/Bielsko and the southern Austrian parts of Opava, Krnov and Nysa are excluded. Frontier cells are approximate.',
  'Ducado de los Hohenzollern desde el reparto de 1614.':'A Hohenzollern duchy from the partition of 1614.',
  'Ocupación sueca de 1642–1650; declaración como fortaleza por Fernando III el 15 de septiembre de 1655; capitulación ante Prusia negociada el 27 de diciembre de 1741. La historia municipal fecha la ocupación en 1741–1742.':'Swedish occupation of 1642–1650; declared a fortress by Ferdinand III on 15 September 1655; capitulation to Prussia negotiated on 27 December 1741. The municipal history dates the occupation to 1741–1742.',
  'I. HA GR Rep. 46 B, Nr. 94–98: homenaje de Baja Silesia a Federico II en octubre y noviembre de 1741. Ocupación en 1741; cesión jurídica territorial en 1742.':'I. HA GR Rep. 46 B, Nr. 94–98: homage of Lower Silesia to Frederick II in October and November 1741. Occupation in 1741; legal territorial cession in 1742.',
  'Ducado de Wrocław incorporado a la Corona de Bohemia en 1335 tras la muerte de Enrique VI; Habsburgo en 1526; conquista prusiana en 1741.':'The Duchy of Wrocław (Breslau) was incorporated into the Crown of Bohemia in 1335 after the death of Henry VI; Habsburg from 1526; Prussian conquest in 1741.',
  'Feudo de la Corona desde 1329–1331; territorio hereditario de la Corona de facto en 1488 y formalmente en 1508; Habsburgo en 1526; Prusia desde 1742. Se inicia en 1508 para excluir los gobiernos principescos jagellones anteriores.':'A fief of the Crown from 1329–1331; a hereditary territory of the Crown de facto in 1488 and formally in 1508; Habsburg from 1526; Prussian from 1742. The record begins in 1508 to exclude the earlier Jagiellonian princely governments.',
  'Partición de 1742: Opava, capital de la Silesia austríaca. Los contornos de Opava, Krnov y Jeseník/Fryvaldov aproximan las partes meridionales conservadas, no la frontera fluvial exacta.':'Partition of 1742: Opava, capital of Austrian Silesia. The outlines of Opava, Krnov and Jeseník/Fryvaldov approximate the southern parts that Austria retained, not the exact river frontier.',
  'Superficies de las provincias hereditarias, Hungría y remanente austríaco de Silesia.':'Areas of the hereditary provinces, Hungary and the Austrian remnant of Silesia.',
  'Tratado de Wrocław de 11 de junio de 1742: división de Silesia entre Prusia y Austria. El río Opava separa jurisdicciones; no se atribuyen celdas enteras de Opava, Hlučín o Krnov al remanente austríaco.':'Treaty of Breslau (Wrocław), 11 June 1742: division of Silesia between Prussia and Austria. The River Opava separates the jurisdictions; whole cells of Opava, Hlučín or Krnov are not assigned to the Austrian remnant.',
  'Cléveris, de los Hohenzollern desde 1614, sigue en manos del rey de Prusia.':'Cleves, held by the Hohenzollerns since 1614, remained with the king of Prussia.',
  'El acuerdo de 1614 da Cléveris y Mark a Brandeburgo.':'The agreement of 1614 gave Cleves and Mark to Brandenburg.',
  'Ravensberg, Mark y Cléveris figuran entre los territorios de Brandeburgo-Prusia.':'Ravensberg, Mark and Cleves are listed among the territories of Brandenburg-Prussia.',
};

Object.assign(V535_SOURCE_TITLES,{
 'Archives de la Côte-d’Or · La corte de Felipe el Bueno':'Archives de la Côte-d’Or · The court of Philip the Good',
 'Metropolitan Museum · Formación de los Países Bajos borgoñones':'Metropolitan Museum · Formation of the Burgundian Netherlands',
 'Treccani · La familia Sforza':'Treccani · The Sforza family',
 'Royal Collection Trust · Holyroodhouse y la boda de 1503':'Royal Collection Trust · Holyroodhouse and the wedding of 1503',
 'Treccani · Juan I de Portugal':'Treccani · John I of Portugal'
});
