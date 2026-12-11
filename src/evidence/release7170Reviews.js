// 7.17.0: the Napoleonic rulers Dalberg (Prince-Primate, Grand Duke of Frankfurt), Berthier (Neuchâtel) and
// Talleyrand (Benevento). The sources are the ones the map of 1801–1815 already cites for these transfers.
const source = (title, url, locator, locatorEn) => ({title, url, locator, locatorEn});
const ADB = 'Karl Georg Bockenheimer · Dalberg, Karl Theodor Anton Maria von · Allgemeine Deutsche Biographie 4 (1876)';
const ADB_URL = 'https://www.deutsche-biographie.de/gnd118720961.html#adbcontent';
const rdh = source('Hauptschluss der außerordentlichen Reichsdeputation, 25 de febrero de 1803 (e-archiv.li)',
  'https://e-archiv.li/files/1803_02_25_reichsdeputationshauptschluss.pdf',
  '§ 25: la sede de Maguncia pasa a Ratisbona y el archicanciller recibe los principados de Aschaffenburg y Ratisbona y la ciudad de Wetzlar; fecha del Hauptschluss, 25 de febrero de 1803.',
  '§ 25: the see of Mainz moves to Regensburg and the arch-chancellor receives the principalities of Aschaffenburg and Regensburg and the city of Wetzlar; date of the Hauptschluss, 25 February 1803.');
const dalbergFrankfurt = source(ADB, ADB_URL,
  'Tras el viaje a París (10 de enero de 1810), Dalberg cede Ratisbona a Baviera y recibe Fulda y Hanau: «Großherzogthum Frankfurt»; la sucesión pasa a Eugenio «(1. März 1810)».',
  'After the journey to Paris (10 January 1810), Dalberg cedes Regensburg to Bavaria and receives Fulda and Hanau: “Großherzogthum Frankfurt”; the succession passes to Eugène “(1. März 1810)”.');
const dalbergEnd = source(ADB, ADB_URL,
  'Renuncia en favor del virrey de Italia, a lo que los aliados no atienden: «am 14. December 1813» devuelven a Fráncfort la inmediatez y ponen el resto del Estado primacial bajo una administración.',
  'He resigns in favour of the Viceroy of Italy, which the Allies ignore: “am 14. December 1813” they restore Frankfurt’s immediacy and place the rest of the primatial state under an administration.');
const berthier = source('Fondation Napoléon · Berthier, Louis-Alexandre, prince de Neufchâtel',
  'https://www.napoleon.org/histoire-des-2-empires/biographies/berthier-louis-alexandre-1753-1815-prince-de-neufchatel-prince-de-wagram-marechal/',
  'Carrera: «Prince de Neufchâtel, le 30 mars 1806 et Vallangin»; nacido en Versalles el 20 de noviembre de 1753, muerto en Bamberg el 1 de junio de 1815.',
  'Career: “Prince de Neufchâtel, le 30 mars 1806 et Vallangin”; born at Versailles on 20 November 1753, died at Bamberg on 1 June 1815.');
const berthierHls = source('Dominic Pedrazzini · Berthier, Louis-Alexandre · Historisches Lexikon der Schweiz',
  'https://hls-dhs-dss.ch/de/articles/021253/2004-09-22/',
  '«Nach dem Sturz Napoleons dankte B. am 3.6.1814 ab».', '“Nach dem Sturz Napoleons dankte B. am 3.6.1814 ab” (after Napoleon’s fall he abdicated on 3 June 1814).');
const talleyrand = source('Archontology · Talleyrand-Périgord, Charles-Maurice de',
  'https://archontology.org/nations/france/france_state1/talleyrand2.php',
  'Títulos: «prince souverain de Bénévent [sovereign prince of Benevento] (5 Jun 1806 - 4 Jun 1815); prince de Talleyrand (4 Jun 1815 - 31 Aug 1817)».',
  'Titles: “prince souverain de Bénévent [sovereign prince of Benevento] (5 Jun 1806 - 4 Jun 1815); prince de Talleyrand (4 Jun 1815 - 31 Aug 1817)”.');
const talleyrandFN = source('Fondation Napoléon · Talleyrand-Périgord, Charles-Maurice de, prince de Bénévent',
  'https://www.napoleon.org/histoire-des-2-empires/biographies/talleyrand-perigord-charles-maurice-de-1757-1838-prince-de-benevent-homme-detat/',
  '«Titré prince de Bénévent le 5 juin 1806».', '“Titré prince de Bénévent le 5 juin 1806” (made Prince of Benevento on 5 June 1806).');

const review = (sources, dateSources) => ({reviewedAt: '2026-12-11', editor: 'El Árbol de Europa', certainty: 'documented', sources, dateSources});

export const RELEASE_7170_REVIEWS = {
  'person:DALBERGKT:government:Estados del príncipe primado:1803:1810:Príncipe': review([rdh, dalbergFrankfurt],
    {desdeFecha: [rdh], hastaFecha: [dalbergFrankfurt]}),
  'person:DALBERGKT:government:Gran Ducado de Fráncfort:1810:1813:Gran duque': review([dalbergFrankfurt, dalbergEnd],
    {desdeFecha: [dalbergFrankfurt], hastaFecha: [dalbergEnd]}),
  'person:BERTHIERLA:government:Neuchâtel:1806:1814:Príncipe': review([berthier, berthierHls],
    {desdeFecha: [berthier], hastaFecha: [berthierHls]}),
  'person:TALLEYRAND:government:Principado de Benevento:1806:1815:Príncipe': review([talleyrand, talleyrandFN],
    {desdeFecha: [talleyrand, talleyrandFN], hastaFecha: [talleyrand]}),
};
