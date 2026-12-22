// Lote 976 · The house of Oldenburg: the counts from the twelfth century to 1667, the Danish kings who inherited the
// county, the dukes and grand dukes of the Holstein-Gottorp line, the Sonderburg-Beck branch and the last queens of
// Denmark before 1863. Sources: MedLands and the German national biographies (NDB and ADB).
//   node scripts/research/aplicar-lote.mjs scripts/research/lote976/spec.mjs
import {casa, medlands, ndb} from '../casas/lib.mjs';
export const LOTE = {carpeta: '976-casa-oldemburgo', titulo: 'Casa de Oldemburgo: condes, duques y ramas', grupoFuentes: 'Casa de Oldemburgo: condes, duques y ramas', revisado: '2026-12-22'};
const NDB = n => `Neue Deutsche Biographie ${n}`, ADB = n => `Allgemeine Deutsche Biographie ${n}`;
export const PAGES = {OLDENBURG: medlands('OLDENBURG', 'Oldenburg'), DENMARK: medlands('DENMARK', 'Denmark'), 'SCHLESWIG-HOLSTEIN': medlands('SCHLESWIG-HOLSTEIN', 'Schleswig-Holstein'),
  'ndb-sfz69895': ndb('138742537', 'Gerhard VI. der Mutige', NDB('6 (1964)')), 'ndb-sfz70276': ndb('138779562', 'Johann XIV. (V.)', NDB('10 (1974)')), 'ndb-sfz69356': ndb('133161951', 'Anton I.', NDB('1 (1953)')),
  'ndb-sfz70277': ndb('138779600', 'Johann XVI. (VII.)', NDB('10 (1974)')), 'ndb-sfz69358': ndb('118736183', 'Anton Günther', NDB('1 (1953)')), 'ndb-sfz69836': ndb('138778981', 'Friedrich August', ADB('7 (1878)'), 'adbcontent'),
  'ndb-sfz74491': ndb('118593005', 'Peter Friedrich Ludwig', NDB('20 (2001)')), 'ndb-sfz69377': ndb('11775031X', 'August I.', NDB('1 (1953)')), 'ndb-sfz74492': ndb('121613801', 'Nikolaus Friedrich Peter', NDB('20 (2001)'))};
const O = 'OLDENBURG', D = 'DENMARK', H = 'SCHLESWIG-HOLSTEIN';
export const Q = {
  E2: [O, 'The Annales Stadenses name "Eilmarus iunior comes de Aldenburg" as son of "Eilmari et Rikencen"', '“Nobiles: Egilmarus comes, Gerbertus comes...” witnessed the charter dated 2 Sep 1142'], E2D: [O, 'ii) EGILMAR [II] (-before 1145).'], E1: [O, '"Eigilmarus comes in confinio Saxonie et Frisie…et…eius coniuge Richeza"', 'by charter dated 1108'], E1D: [O, 'a) EGILMAR [I] (-1108 or after).'],
  C1: [O, 'CHRISTIAN [I] [von Oldenburg], son of EGILMAR [II] Graf & his wife Eilika von Rietberg (-1167).', 'Graf von Oldenburg. In 1166, he joined the alliance of Saxon princes against Heinrich "der Löwe" Duke of Saxony'],
  M1: [O, '1. MORITZ [I] von Oldenburg (-before 1209, bur Rastede). The Annales Stadenses names "Mauricium et Christianum" as the sons of "Christianus [de Aldenburg]"'],
  C3: [O, 'CHRISTIAN [III] von Oldenburg, son of MORITZ [I] Graf von Oldenburg & his wife Salome von Wickrath (-1233 or after).'], C3G: [O, '“domina Salome comitissa de Oldenborg et filius eius Christianus...comitem Mauricium premortuum”'],
  O1: [O, 'c) OTTO [I] von Oldenburg (-before 10 Jul 1256, bur Hude). The Historia Monasterii Rastedensis states that "Otto comes de Aldenborgh" died without heirs', 'appointing fiduciaries on behalf of “Ottone domicello adhuc infantulo”, by charter dated 1209'], O1F: [O, 'with the consent of “uxore mea Salome et filiis...Christiano et Ottone...et filiabus meis Hathewige, Cunigunde, Salome et Oda”'], SW: [O, 'm SALOME von Wickrath'], SWD: [O, 'm SALOME von Wickrath', '(-after 1211, bur Rastede)'],
  J1: [O, '1. JOHANN [I] von Oldenburg (-1262 or after). The Historia Monasterii Rastedensis names "Iohannem comitem de Oldenborgh" as son of "Cristianum", brother of "Otto comes de Aldenborgh"'], RH: [O, 'm RICHZA von Hoya, daughter of HEINRICH [II] Graf von Hoya & his first wife --- (-before 1270).'],
  C4: [O, 'CHRISTIAN [IV] von Oldenburg, son of JOHANN [II] Graf von Oldenburg & his wife Richeza von Hoya (-Bremen [27 Nov 1285/3 Feb 1287], bur Hude).', 'Graf von Oldenburg in Oldenburg.'],
  J2: [O, '1. JOHANN [II] von Oldenburg (-[7 Sep 1314/4 Dec 1316). The Historia Monasterii Rastedensis names "comes Iohannes filius suus" when recording that he succeeded "comes Cristianus de Oldenburg"', 'Graf von Oldenburg. “Johannes et Cristianus...comites in Oldenborch” donated land at Dalsper to Bremen church'],
  K1: [O, 'KONRAD von Oldenburg, son of JOHANN [II] Graf von Oldenburg & his second wife Hedwig von Diepholz (-8 Jul 1350). Graf von Oldenburg in Oldenburg. “Johan, Conraidt unde Mauritius brodere...greven tho Oldenborch” granted property to “hern Tideriche van Elmendorpe...”, by charter dated 28 Sep 1331'],
  IH: [O, 'm INGEBORG von Holstein, daughter of GERHARD [IV] Graf von Holstein-Schauenburg in Plön & his wife Anastasia von Schwerin.', 'Konrad & his wife had three children:'],
  K2: [O, '1. KONRAD [II] von Oldenburg (-23 Aug 1401/15 Feb 1402]). Graf von Oldenburg in Oldenburg.', 'founded St Lambert\'s in Oldenburg'],
  K2C: [O, 'Konrad [II] & his wife had four children:'], M3: [O, 'b) MORITZ [III] von Oldenburg (-4 Sep 1420, bur Rastede).'], C11: [O, '3. CHRISTIAN [XI] von Oldenburg (-[10 Nov 1399/22 Apr 1403]). m (before 29 Aug 1377) AGNES von Honstein, daughter of DIETRICH [V] Graf von Honstein in Beringen & his wife --- (-after 1394).'], C11N: ['ndb-sfz69895', 'S d. Gf. Christian V. v. O. ( erw. 1342-99) u. d. Agnes Gfn. Honstein ( erw. 1377-94)'],
  DI: [O, 'DIETRICH von Oldenburg, son of CHRISTIAN [XI] Graf von Oldenburg & his wife Agnes von Honstein (-Delmenhorst 14 Feb 1440, bur Oldenburg St Lambert).'], CR: [O, 'He succeeded his father in 1440 as joint Graf von Oldenburg in Oldenburg und Delmenhorst. He was chosen to succeed as CHRISTIAN I King of Denmark and Norway'], CRN: ['ndb-sfz69895', 'seinen Anteil an den Grafschaften an seine Brüder ab, die sie seit etwa 1450 selbständig regierten'],
  G6: ['ndb-sfz69895', 'der Mutige Graf von Oldenburg, * 1430, † 22.2.1500', 'V Gf. Dietrich d. Glücklichen v. O. ( † 1440'], G6M: ['ndb-sfz69895', 'M Heilwig ( † um 1436), T d. Gf. Gerhard VI. v. Holstein, Hzg. v. Schleswig'], G6G: ['ndb-sfz69895', 'die sie seit etwa 1450 selbständig regierten und nach längeren Zerwürfnissen 1463 aufteilten, wobei G. Oldenburg erhielt'], G6E: ['ndb-sfz70276', 'Als Gerhard der Mutige wegen seiner unglücklichen Politik 1482 die Regierung niederlegen mußte'],
  AT: [O, 'ADELHEID von Tecklenburg, daughter of OTTO [VII] Graf von Tecklenburg [Schwerin] & his wife --- (-2 Mar 1477, bur Oldenburg St Lambert).'], ATN: ['ndb-sfz69895', '⚭ 1453 Adelheid ( † 1477), T d. Gf. Nikolaus II. v. Tecklenburg u. d. Anna Gfn. v. Mörs'],
  J5: ['ndb-sfz70276', 'Graf von Oldenburg und Delmenhorst (seit 1482), * 1460 (Oldenburg?), † 10.2.1526 Oldenburg.', 'V Gf. Gerhard VI. (Gerd) v. O. ( † 1500'], J5M: [O, 'JOHANN [V] von Oldenburg, son of GERHARD VI Graf von Oldenburg und Delmenhorst & his wife Adelheid von Tecklenburg (1460-Oldenburg 10 Feb 1526'],
  AA: [O, 'm (contract Gernrode 24 Jan 1498, Gandersheim 20 Jun 1498) ANNA von Anhalt, daughter of GEORG I Fürst von Anhalt Herr zu Zerbst und Dessau & his fourth wife Anna von Lindau-Ruppin (-10 Oct 1531, bur Oldenburg St Lambert).'],
  A1: ['ndb-sfz69356', 'Graf von Oldenburg (Regent seit 1529), * 1505, † 22.1.1573 Oldenburg.', 'V Graf Johann von Oldenburg: M Anna, T des Fürsten Georg I. von Anhalt'], A1G: ['ndb-sfz69356', 'Graf A. regierte erst (1526) mit seinen älteren Brüdern Johan XV. , Georg und Christoph gemeinschaftlich, erhielt aber dann (1529) die alleinige Regierung'],
  SL: [O, 'm (Oldenburg 1 Jan 1537) SOPHIE von Sachsen-Lauenburg, daughter of MAGNUS II Herzog von Sachsen-Lauenburg & his wife Katharina von Braunschweig-Wolfenbüttel (-Oevelgönne 13 May 1571).'], SLN: ['ndb-sfz69356', '1.1.1537 Sophie, T des Herzogs Magnus I. von Sachsen-Lauenburg und der Katharina von Braunschweig'],
  J7: ['ndb-sfz70277', 'Graf von Oldenburg und Delmenhorst (seit 1573), * 9.9.1540 (Oldenburg?), † 12.11.1603 Oldenburg.', 'V Gf. Anton I. v. O. ( † 1573'], J7M: [O, 'Anton I & his wife had six children:', '3. JOHANN (9 Sep 1540-Oldenburg 12 Nov 1603, bur Oldenburg St Lambert).'],
  ES: [O, 'ELISABETH Gräfin von Schwarzburg-Sondershausen, daughter of GÜNTHER XXII Graf von Schwarzburg-Sondershausen & his wife --- (Sondershausen 13 Apr 1541-Oldenburg 26 Dec 1612).'],
  AG: ['ndb-sfz69358', 'Graf von Oldenburg (seit 12.11.1603), * 31.10.1583 Oldenburg, † 19.6.1667 Rastede (Oldenburg).', 'V Johann Graf von Oldenburg; M Elisabeth von Schwarzburg'], SK: [H, '9. SOPHIE KATHARINA (28 Jun 1617-Neuenburg, Kr Friesland 22 Nov 1696, bur Oldenburg St Lambert). m (contract Oldenburg 28 May 1635, Oldenburg 30 May 1635) ANTON GÜNTHER Graf von Oldenburg'], SKF: [H, 'Alexander & his wife had eleven children:'],
  AL: [O, 'ANTON von Aldenburg und Kniphausen, illegitimate son of ANTON GÜNTHER Graf von Oldenburg & his mistress Elisabeth Margareta Ungnad Freiin von Sonnegg (1 Feb 1633-27 Oct 1680).'],
  DK: ['ndb-sfz69836', 'die Grafschaften Oldenburg und Delmenhorst, welche damals unter dänischer Botmäßigkeit standen'], DKA: ['ndb-sfz69358', 'übertrug er schon bei Lebzeiten die Grafschaften mit allen Lehns-Pertinenzien', 'am 1. Oct. 1664 an den königl. dänischen und herzogl. Gottorpischen Bevollmächtigten'], DKE: ['ndb-sfz69836', 'Die Ausführung des Tractats geschah am 10. Decbr. 1773 zu Oldenburg'],
  FA: [O, 'son of CHRISTIAN AUGUST Herzog von Schleswig-Holstein-Eutin, Bishop of Lübeck & his wife Albertine Friederike Markgräfin von Baden-Durlach (Gottorf 20 Sep 1711-Oldenburg 6 Jul 1785, bur Lübeck Cathedral)'], FAG: ['ndb-sfz69836', 'am 14. Decbr. 1773 dem angekommenen Fürstbischof die Grafschaften feierlich übertrug und als Landesherrn huldigen ließ', 'Durch ein kaiserl. Diplom vom 29. Decbr. 1774 wurden die Grafschaften zu einem Herzogthume unter dem Namen Oldenburg erhoben', 'Nach dem am 6. Juli 1785 erfolgten Tode Friedrich Augusts'],
  UF: [O, 'm (Kassel 21 Nov 1752) ULRICA FRIEDERICA WILHELMINA Landgräfin von Hessen-Kassel, daughter of MAXIMILIAN Landgraf von Hessen-Kassel & his wife Friederike Charlotte Landgräfin von Hessen-Darmstadt (Kassel 31 Oct 1722-Eutin 28 Feb 1787, bur Lübeck Cathedral).'],
  WI: [O, 'a) WILHELM Herzog von Holstein-Gottorp (Eutin 3 Jan 1754-Schloß Plön 2 Jul 1823).', 'He succeeded his father in 1785 as Herzog von Oldenburg, but was placed under the regency of his uncle Peter Friedrich Ludwig due to his mental disability.'], WIF: ['ndb-sfz69836', 'aus dieser Ehe einen Sohn, Peter Friedrich Wilhelm (geb. den 3. Jan. 1754, † den 2. Juli 1823 zu Plön)'],
  HE: [O, 'c) HEDWIG SOPHIE CHARLOTTE Pss von Holstein-Gottorp (Eutin 22 Mar 1759-Stockholm 20 Jun 1818). m (by proxy Wismar 22 Jun 1774 in person Stockholm 7 Jul 1774) CARL Prince of Sweden'],
  AU: ['ndb-sfz69377', 'Großherzog von Oldenburg (seit 28.5.1829), * 13.7.1783 Schloß Rastede (Oldenburg), † 27.2.1853 Oldenburg.', 'V Peter Friedrich Ludwig, Fürstbischof von Lübeck und Administrator, seit 1823 Herzog von Oldenburg'], AUM: ['ndb-sfz69377', 'M Friedrike Elisabeth Amalie, T Herzog Friedrich Eugens von Württemberg'],
  ID: [O, 'm secondly (Schaumburg 24 Jun 1825) the sister of his first wife, IDA Pss von Anhalt-Bernburg-Schaumburg-Hoym, daughter of VICTOR II KARL FRIEDRICH Fürst von Anhalt-Bernburg-Schaumburg-Hoym & his wife Amalie Pss von Nassau-Weilburg (Schaumburg 10 Mar 1804-Oldenburg 31 Mar 1828, bur Oldenburg Gertrudenfriedhof).'],
  AD: [O, 'm firstly (Schaumburg 24 Jul 1817) ADELHEID Pss von Anhalt-Bernburg-Schaumburg-Hoym, daughter of VICTOR II KARL FRIEDRICH Fürst von Anhalt-Bernburg-Schaumburg-Hoym & his wife Amalie Pss von Nassau-Weilburg (Hoym 23 Feb 1800-Oldenburg 13 Sep 1820, bur Oldenburg Gertrudenfriedhof).'],
  CS: [O, 'm thirdly (Vienna 5 May 1831) CECILIA Pss of Sweden, daughter of GUSTAF IV ADOLF ex-King of Sweden & his wife Friederike Pss von Baden (Stockholm 22 Jun 1807-Oldenburg 27 Jan 1844).'],
  AM: [O, 'August & his first wife had two children:', '1. AMALIE Herzogin von Holstein-Gottorp (Oldenburg 21 Dec 1818-Bamberg 20 May 1875, bur Munich Theatinerkirche).', 'm (Oldenburg 22 Nov 1836) OTTO King of Greece'],
  P2: ['ndb-sfz74492', 'Großherzog von Oldenburg, * 8.7.1827 Oldenburg, † 13.6.1900 Rastede (Oldenburg).', 'V August Ghzg. v. O. , (1783-1853)', 'M Ida (1804–28)'], P2G: [O, 'He succeeded his father in 1853 as PETER II Großherzog von Oldenburg.'],
  EA: [O, 'm (Altenburg 10 Feb 1852) ELISABETH Pss von Sachsen-Altenburg, daughter of JOSEPH Herzog von Sachsen-Altenburg & his wife Amalie Herzogin von Württemberg (Hildburghausen 26 Mar 1826-Oldenburg 2 Feb 1896).'],
  JS: [H, 'JOHAN of Denmark, son of CHRISTIAN III King of Denmark, King of Norway & his wife Dorothea von Sachsen-Lauenburg (Koldinghus 25 Mar 1545-Glücksburg 9 Oct 1622, bur Sonderburg Schloßkapelle).'],
  EG: [H, 'm firstly (Kolding 19 Sep 1568) ELISABETH Herzogin von Braunschweig-Grubenhagen, daughter of ERNST V Herzog von Braunschweig-Grubenhagen & his wife Margareta von Pommern (Salzderhelden 20 Mar 1550-Osterholm auf Alsen 11 Feb 1586, bur Sonderburg Schloßkapelle).'],
  DS: [H, 'm (Oldenburg 26 Nov 1605) DOROTHEA Gräfin von Schwarzburg-Sondershausen, daughter of JOHANN GÜNTHER I Graf von Schwarzburg in Arnstadt, Sondershausen und Käfernburg & his wife --- (Sondershausen 23 Aug 1579-Gammelgaard 5 Jul 1639, bur Sonderburg).'],
  AGS: [H, 'ALEXANDER von Schleswig-Holstein-Sonderburg, son of JOHAN of Denmark Herzog von Schleswig-Holstein-Sonderburg & his first wife Elisabeth Herzogin von Braunschweig-Grubenhagen (Sonderburg 20 Feb 1573-Sonderburg 13 May 1627, bur Sonderburg Schloßkapelle).', 'Alexander & his wife had eleven children:'],
  A2: [O, '6. ANTON von Oldenburg (8 Sep 1550-25 Oct 1619, bur Delmenhorst).'], SI: [O, 'h) SIDONIE (10 Jun 1611-Beck 1 Jan 1650).', 'm (Jun 1649) as his second wife, AUGUST PHILIPP Herzog von Schleswig-Holstein-Sonderburg-Beck'], AP2: [H, 'm secondly (Jun 1649) SIDONIE Gräfin von Oldenburg, daughter of ANTON II Graf von Oldenburg in Delmenhorst & his wife Sibylle Elisabeth von Braunschweig-Dannenberg (10 Jun 1611-Beck 1 Jan 1650).'],
  AP: [H, 'AUGUST PHILIPP Herzog von Schleswig-Holstein-Sonderburg, son of ALEXANDER Herzog von Schleswig-Holstein zu Sonderburg & his wife Dorothea Gräfin von Schwarzburg-Sondershausen (11 or 15 Nov 1612-Beck 1 Jan or 6 May 1675).'],
  FL: [H, '3. FRIEDRICH LUDWIG Herzog von Schleswig-Holstein-Sonderburg-Beck (Beck 6 Apr 1653-Königsberg 7 Mar 1728, bur Königsberg Cathedral). General Field Marshal in the Prussian army.'], FLF: [H, 'm thirdly (Beck 1651) MARIE SIBYLLE Gräfin von Nassau-Saarbrücken', '3. FRIEDRICH LUDWIG Herzog von Schleswig-Holstein-Sonderburg-Beck'],
  FW: [H, 'Friedrich Ludwig & his wife had thirteen children:', 'b) FRIEDRICH WILHELM Herzog von Schleswig-Holstein-Sonderburg-Beck (Potsdam 18 Jun 1687-Königsberg 11 Nov 1749).', 'General Field Marshal in the Prussian army.'],
  UD: [H, 'm secondly (Schlodien 5 Nov 1721) URSULA ANNA Burggräfin und Gräfin zu Dohna-Schlodien, daughter of CHRISTOPH Burggraf und Graf zu Dohna & his wife --- (Carwinden 31 Dec 1700-Königsberg 17 Mar 1761). Friedrich Wilhelm & his second wife had two children:', 'i) SOPHIE CHARLOTTE (Schlodien 31 Dec 1722-Hamburg 7 Aug 1763).'],
  MH: [D, 'm (Gottorf 31 Jul 1790) his first cousin, MARIE SOPHIE FRIEDERIKE Landgräfin von Hessen-Kassel, daughter of KARL Landgraf von Hessen-Kassel & his wife Lovisa Pss of Denmark (Hanau 28 Oct 1767-Amalienborg Castle 21 Mar 1852, bur Roskilde Cathedral).'],
  CM: [D, 'm firstly (Ludwigslust 21 Jun 1806, divorced 31 Mar 1810) CHARLOTTE FRIEDERIKE Herzogin zu Mecklenburg-Schwerin, daughter of FRIEDRICH FRANZ I Herzog zu Mecklenburg-Schwerin [later Großherzog von Mecklenburg-Schwerin] & his wife Luise Herzogin von Sachsen-Gotha-Altenburg (Ludwigslust 4 Dec 1784-Rome 13 Jul 1840'],
  KA: [D, 'm secondly (Schloß Augustenburg 22 May 1815) KAROLINE AMALIE Pss von Schleswig-Holstein-Sonderburg-Augustenburg, daughter of FRIEDRICH CHRISTIAN II Herzog von Schleswig-Holstein-Sonderburg-Augustenburg & his wife Louise Augusta Pss of Denmark (Copenhagen 28 Jun 1796-Amalienborg Castle, Copenhagen 9 Mar 1881, bur Roskilde Cathedral).'],
  F7: [D, 'ii) FREDERIK Prince of Denmark (Amalienborg Castle, Copenhagen 6 Oct 1808-Schloß Glücksburg 15 Nov 1863, bur Roskilde Cathedral). He succeeded his father in 1848 as FREDERIK VII King of Denmark.'], F7P: [D, 'FREDERIK Prince of Denmark, son of CHRISTIAN VIII King of Denmark & his wife Charlotte Friederike Herzogin von Mecklenburg-Schwerin (Amalienborg 6 Oct 1808-Schloß Glücksburg 15 Nov 1863).'],
  WD: [D, 'viii) WILHELMINE Pss of Denmark (Kiel 18 Jan 1808-Glücksburg 30 May 1891, bur Glücksburg). m firstly (Copenhagen 1 Nov 1828, divorced 1834, rendered official 6 Sep 1837) as his first wife, FREDERIK Prince of Denmark'], WDP: [D, 'Frederik VI & his wife had eight children:'],
};
const {gov, person, change, result} = casa({PAGES, Q});
const TO = 'Oldemburgo', HG = 'Holstein-Gottorp';
const conde = (desde, hasta, es, en, extra) => gov(TO, desde, hasta, 'Conde', 'condado', es, en, extra);
const count = {titulo: 'Conde', dinastia: TO, reinos: [TO]};

person('EGILMAR1OLD', {nombre: 'Egilmar I de Oldemburgo', ...count, muer: 1108, muerAprox: true, aliases: ['Elimar I de Oldemburgo', 'Egilmar I. von Oldenburg'],
  gobiernos: [conde(1091, 1108, 'Años de su primera y su última mención; se titulaba conde «en el confín de Sajonia y Frisia».', 'Years of his first and last mention; he styled himself count “on the border of Saxony and Frisia”.')]},
  ['Egilmar I of Oldenburg', 'Count on the border of Saxony and Frisia'], {death: 'E1D', gov: 'E1'},
  'Primer antepasado conocido de la casa de Oldemburgo, la familia de los reyes de Dinamarca. Se llamaba a sí mismo conde en el confín de Sajonia y Frisia.',
  'The first known ancestor of the house of Oldenburg, the family of the kings of Denmark. He called himself count on the border of Saxony and Frisia.',
  [['En la frontera con los frisones', 'On the Frisian border',
   'Era sobrino del conde Huno, fundador de la iglesia de Rastede. Fue testigo de una donación del arzobispo de Bremen en 1091. En 1108 prometió regalos anuales al monasterio de Iburg junto con su esposa Riquilda, sus hijos Cristián y Egilmar II de Oldemburgo y su hija Gertrudis. Riquilda descendía de Ida de Elstorf, y por ella los Oldemburgo reclamaron parte de la herencia de los condes de Stade.',
   'He was a nephew of Count Huno, founder of the church of Rastede. He witnessed a donation of the Archbishop of Bremen in 1091. In 1108 he promised yearly gifts to the monastery of Iburg together with his wife Richenza, his sons Christian and Egilmar II of Oldenburg and his daughter Gertrude. Richenza descended from Ida of Elstorf, and through her the Oldenburgs claimed part of the inheritance of the counts of Stade.']]);

person('EGILMAR2OLD', {nombre: 'Egilmar II de Oldemburgo', ...count, muer: 1145, muerAprox: true, padre: 'EGILMAR1OLD', aliases: ['Elimar II de Oldemburgo', 'Egilmar II. von Oldenburg'],
  gobiernos: [conde(1108, 1145, 'Años aproximados: su padre vivía en 1108 y él aparece por última vez en 1142.', 'Approximate years: his father was alive in 1108, and he appears for the last time in 1142.')]},
  ['Egilmar II of Oldenburg', 'Count of Oldenburg'], {death: 'E2D', father: 'E2', gov: 'E2'},
  'Conde que los anales de Stade llaman ya «de Aldenburg». Sus hijos dividieron la familia en las líneas de Oldemburgo y de Wildeshausen.',
  'A count whom the annals of Stade already call “of Aldenburg”. His sons divided the family into the lines of Oldenburg and Wildeshausen.',
  [['La herencia de Stade', 'The Stade inheritance',
   'Hijo de Egilmar I de Oldemburgo, disputó al conde Udo de Stade la herencia de su abuela materna. Se casó con Eilika de Rietberg. Tuvieron a Enrique, primer conde de la línea de Wildeshausen, a Cristián I de Oldemburgo, a Otón, preboste de Bremen, y a Eilika, madre del conde Simón de Tecklenburg. En 1142 fue testigo de un reparto de bienes del arzobispo de Hamburgo.',
   'A son of Egilmar I of Oldenburg, he disputed his maternal grandmother’s inheritance with Count Udo of Stade. He married Eilika of Rietberg. They had Henry, first count of the Wildeshausen line, Christian I of Oldenburg, Otto, provost of Bremen, and Eilika, mother of Count Simon of Tecklenburg. In 1142 he witnessed a division of property by the Archbishop of Hamburg.']]);

person('CHRISTIAN1OLD', {nombre: 'Cristián I de Oldemburgo', ...count, muer: 1167, padre: 'EGILMAR2OLD', aliases: ['Christian I. von Oldenburg', 'Cristián el Belicoso'],
  gobiernos: [conde(1145, 1167, 'Año inicial aproximado; murió sitiado en Oldemburgo por Enrique el León.', 'The first year is approximate; he died besieged in Oldenburg by Henry the Lion.')]},
  ['Christian I of Oldenburg', 'Count of Oldenburg'], {'death father gov': 'C1'},
  'Conde de Oldemburgo que se unió a los príncipes sajones contra Enrique el León. Murió mientras el duque sitiaba su ciudad.',
  'A Count of Oldenburg who joined the Saxon princes against Henry the Lion. He died while the duke was besieging his town.',
  [['Contra Enrique el León', 'Against Henry the Lion',
   'Hijo de Egilmar II de Oldemburgo. En 1166 entró en la alianza contra Enrique el León. A principios de 1167 destruyó con ayuda de los frisones la fortaleza de Weyhe, en el bajo Weser, pero tuvo que refugiarse en Oldemburgo y allí murió durante el asedio. La ciudad se rindió y el duque la sumó a sus dominios. Con su esposa Cunegunda tuvo a Mauricio I de Oldemburgo y a Cristián, asesinado en 1192.',
   'A son of Egilmar II of Oldenburg. In 1166 he entered the alliance against Henry the Lion. Early in 1167, with Frisian help, he destroyed the fortress of Weyhe on the lower Weser, but he had to take refuge in Oldenburg and died there during the siege. The town surrendered and the duke added it to his domains. With his wife Kunigunde he had Maurice I of Oldenburg and Christian, who was murdered in 1192.']]);

person('MORITZ1OLD', {nombre: 'Mauricio I de Oldemburgo', ...count, muer: 1209, muerAprox: true, padre: 'CHRISTIAN1OLD', conyuges: ['SALOMEWICKRATH'], aliases: ['Moritz I. von Oldenburg'],
  gobiernos: [conde(1167, 1209, 'Años aproximados: en 1209 ya había muerto.', 'Approximate years: he was already dead in 1209.')]},
  ['Maurice I of Oldenburg', 'Count of Oldenburg'], {'death father gov': 'M1', 'spouse:SALOMEWICKRATH': 'SW O1F'},
  'Conde de Oldemburgo a finales del siglo XII. Recuperó el condado de su padre tras la guerra con Enrique el León y lo dejó a dos hijos.',
  'Count of Oldenburg at the end of the twelfth century. He recovered his father’s county after the war with Henry the Lion and left it to two sons.',
  [['La generación siguiente', 'The next generation',
   'Hijo de Cristián I de Oldemburgo, aparece en los documentos con su madre, la condesa Cunegunda. Se casó con Salomé de Wickrath. Cuando su hija pequeña Salomé entró en el convento de Bassum, vendió un bien al monasterio con el consentimiento de su esposa, de sus hijos Cristián III y Otón I de Oldemburgo y de sus cuatro hijas. Está enterrado en Rastede.',
   'A son of Christian I of Oldenburg, he appears in charters with his mother, Countess Kunigunde. He married Salome of Wickrath. When his little daughter Salome entered the convent of Bassum, he sold a property to the house with the consent of his wife, his sons Christian III and Otto I of Oldenburg and his four daughters. He is buried at Rastede.']]);

person('SALOMEWICKRATH', {nombre: 'Salomé de Wickrath', reinos: [TO], titulo: 'Condesa consorte', muer: 1211, muerAprox: true, conyuges: ['MORITZ1OLD'], aliases: ['Salome von Wickrath']},
  ['Salome of Wickrath', 'Countess consort of Oldenburg'], {death: 'SWD', 'spouse:MORITZ1OLD': 'SW O1F'},
  'Esposa de Mauricio I de Oldemburgo y madre de Cristián III y de Otón I. Actuó con su hijo mayor cuando enviudó.',
  'The wife of Maurice I of Oldenburg and the mother of Christian III and Otto I. She acted with her eldest son when she was widowed.',
  [['Viuda en 1209', 'A widow in 1209',
   'La crónica de Rastede la hace natural de Wickrath, en el Rin. En 1209 el obispo de Osnabrück confirmó sus donaciones al monasterio de Wildeshausen: «doña Salomé, condesa de Oldemburgo, y su hijo Cristián», después de la muerte del conde Mauricio I de Oldemburgo. El menor, Otón I de Oldemburgo, era todavía un niño pequeño. Vivía aún en 1211 y está enterrada en Rastede.',
   'The chronicle of Rastede says that she came from Wickrath, on the Rhine. In 1209 the Bishop of Osnabrück confirmed her donations to the monastery of Wildeshausen: “Lady Salome, Countess of Oldenburg, and her son Christian”, after the death of Count Maurice I of Oldenburg. The younger son, Otto I of Oldenburg, was still a small child. She was alive in 1211 and is buried at Rastede.']]);

person('CHRISTIAN3OLD', {nombre: 'Cristián III de Oldemburgo', ...count, muer: 1233, muerAprox: true, padre: 'MORITZ1OLD', madre: 'SALOMEWICKRATH', aliases: ['Christian III. von Oldenburg', 'Cristián II de Oldemburgo'],
  gobiernos: [conde(1209, 1233, 'Año final de su última mención. Otros autores lo numeran como Cristián II.', 'The final year is that of his last mention. Other authors number him Christian II.')]},
  ['Christian III of Oldenburg', 'Count of Oldenburg'], {'death father': 'C3', mother: 'C3 C3G', gov: 'C3 C3G'},
  'Hijo mayor de Mauricio I de Oldemburgo. Continuó la línea de los condes por su hijo Juan I.',
  'The eldest son of Maurice I of Oldenburg. He continued the line of the counts through his son John I.',
  [['Heredero en 1209', 'Heir in 1209',
   'Aparece con su madre, Salomé de Wickrath, en la confirmación de 1209 para el monasterio de Wildeshausen. Se casó con Inés, a la que la crónica de Rastede llama «de Isenberg». Tuvieron a Juan I de Oldemburgo y, según las genealogías, a Otón, abad de Rastede. Su hermano Otón I de Oldemburgo le sobrevivió más de veinte años y gobernó junto a su sobrino.',
   'He appears with his mother, Salome of Wickrath, in the confirmation of 1209 for the monastery of Wildeshausen. He married Agnes, whom the chronicle of Rastede calls “of Isenberg”. They had John I of Oldenburg and, according to the genealogies, Otto, abbot of Rastede. His brother Otto I of Oldenburg outlived him by more than twenty years and ruled beside his nephew.']]);

person('OTTO1OLD', {nombre: 'Otón I de Oldemburgo', ...count, muer: 1256, muerAprox: true, padre: 'MORITZ1OLD', madre: 'SALOMEWICKRATH', aliases: ['Otto I. von Oldenburg'],
  gobiernos: [conde(1233, 1256, 'Años aproximados; compartió el condado con su hermano y después con su sobrino Juan I.', 'Approximate years; he shared the county with his brother and later with his nephew John I.')]},
  ['Otto I of Oldenburg', 'Count of Oldenburg'], {'death gov': 'O1', 'father mother': 'O1F'},
  'Hijo menor de Mauricio I de Oldemburgo. Compró las tierras del río Delme donde su sobrino levantó el castillo de Delmenhorst.',
  'The younger son of Maurice I of Oldenburg. He bought the land on the river Delme where his nephew built the castle of Delmenhorst.',
  [['El origen de Delmenhorst', 'The origin of Delmenhorst',
   'Era un niño pequeño en 1209, cuando se nombraron fiduciarios que actuaran por él. Hacia 1234 compró un lugar junto al Delme; la fortaleza se menciona en 1254. Donó bienes al monasterio de Mariensee junto con su sobrino Juan I de Oldemburgo. La crónica de Rastede dice que murió sin herederos y que fue enterrado en Hude; tuvo al menos una hija, Salomé, esposa del conde Gerberto de Stotel.',
   'He was a small child in 1209, when trustees were appointed to act for him. About 1234 he bought a site beside the Delme; the fortress is mentioned in 1254. He gave property to the monastery of Mariensee together with his nephew John I of Oldenburg. The chronicle of Rastede says that he died without heirs and was buried at Hude; he had at least one daughter, Salome, wife of Count Gerbert of Stotel.']]);

person('JOHANN1OLD', {nombre: 'Juan I de Oldemburgo', ...count, muer: 1262, muerAprox: true, padre: 'CHRISTIAN3OLD', conyuges: ['RICHZAHOYA'], aliases: ['Johann I. von Oldenburg'],
  gobiernos: [conde(1256, 1262, 'Gobernó antes con su tío Otón I. El año final es el de su última mención.', 'He ruled earlier with his uncle Otto I. The final year is that of his last mention.')]},
  ['John I of Oldenburg', 'Count of Oldenburg'], {'death father gov': 'J1', 'spouse:RICHZAHOYA': 'RH'},
  'Conde de Oldemburgo que construyó el castillo de Delmenhorst. Sus hijos dividieron la familia entre las dos fortalezas.',
  'A Count of Oldenburg who built the castle of Delmenhorst. His sons divided the family between the two fortresses.',
  [['Dos castillos, dos ramas', 'Two castles, two branches',
   'Hijo de Cristián III de Oldemburgo, se casó con Riquilda de Hoya. La crónica de Rastede nombra a sus cuatro hijos: Cristián IV de Oldemburgo, que tuvo Oldemburgo; Otón, que tuvo Delmenhorst; Enrique, muerto joven, y Mauricio, canónigo de Bremen. La rama de Delmenhorst duró hasta 1436, cuando el conde Nicolás cedió la tierra a la rama mayor.',
   'A son of Christian III of Oldenburg, he married Richenza of Hoya. The chronicle of Rastede names their four sons: Christian IV of Oldenburg, who had Oldenburg; Otto, who had Delmenhorst; Henry, who died young; and Maurice, a canon of Bremen. The Delmenhorst branch lasted until 1436, when Count Nicholas gave up the land to the senior branch.']]);

person('RICHZAHOYA', {nombre: 'Riquilda de Hoya', reinos: [TO], titulo: 'Condesa consorte', muer: 1270, muerAprox: true, conyuges: ['JOHANN1OLD'], aliases: ['Richza de Hoya', 'Richeza von Hoya']},
  ['Richenza of Hoya', 'Countess consort of Oldenburg'], {'death spouse:JOHANN1OLD': 'RH'},
  'Hija del conde Enrique II de Hoya y esposa de Juan I de Oldemburgo. De ella descienden las ramas de Oldemburgo y de Delmenhorst.',
  'A daughter of Count Henry II of Hoya and the wife of John I of Oldenburg. The branches of Oldenburg and Delmenhorst both descend from her.',
  [['Un parentesco probado por sus hijos', 'A kinship proved by her sons',
   'Un documento de 1274 aclara su origen: sus hijos Cristián IV de Oldemburgo y Otón confirmaron un acuerdo hecho por «nuestro abuelo el conde de Hoya y su hijo Juan, nuestro tío materno». La crónica de Rastede la llama condesa y la nombra junto a Juan I de Oldemburgo como madre de los cuatro hijos. Murió antes de 1270.',
   'A charter of 1274 makes her origin clear: her sons Christian IV of Oldenburg and Otto confirmed an agreement made by “our grandfather the Count of Hoya and his son John, our maternal uncle”. The chronicle of Rastede calls her countess and names her beside John I of Oldenburg as the mother of the four sons. She died before 1270.']]);

person('CHRISTIAN4OLD', {nombre: 'Cristián IV de Oldemburgo', ...count, muer: 1286, muerAprox: true, padre: 'JOHANN1OLD', madre: 'RICHZAHOYA', aliases: ['Christian IV. von Oldenburg'],
  gobiernos: [conde(1262, 1286, 'Años aproximados; su hermano Otón gobernó Delmenhorst.', 'Approximate years; his brother Otto ruled Delmenhorst.')]},
  ['Christian IV of Oldenburg', 'Count of Oldenburg'], {'death father mother gov': 'C4'},
  'Conde de Oldemburgo e hijo mayor de Juan I. Murió en Bremen en la Navidad en que ardió la ciudad, según la crónica de Rastede.',
  'Count of Oldenburg and eldest son of John I. According to the chronicle of Rastede he died in Bremen at the Christmas of the year in which the city burned.',
  [['Dos hermanos condes', 'Two brothers as counts',
   'Hijo de Juan I de Oldemburgo y de Riquilda de Hoya. Con su hermano Otón vendió en 1272 un bien al monasterio de Rastede, con el consentimiento de sus otros hermanos, de su segunda esposa, Jutta, y de su hijo Juan II de Oldemburgo. Su primera esposa, Eduvigis, era de la rama de Wildeshausen. Murió entre finales de 1285 y principios de 1287 y está enterrado en Hude.',
   'A son of John I of Oldenburg and Richenza of Hoya. In 1272 he and his brother Otto sold a property to the monastery of Rastede with the consent of their other brothers, of his second wife, Jutta, and of his son John II of Oldenburg. His first wife, Hedwig, belonged to the Wildeshausen branch. He died between the end of 1285 and the beginning of 1287 and is buried at Hude.']]);

person('JOHANN2OLD', {nombre: 'Juan II de Oldemburgo', ...count, muer: 1315, muerAprox: true, padre: 'CHRISTIAN4OLD', aliases: ['Johann II. von Oldenburg'],
  gobiernos: [conde(1286, 1315, 'Años aproximados: murió entre septiembre de 1314 y diciembre de 1316.', 'Approximate years: he died between September 1314 and December 1316.')]},
  ['John II of Oldenburg', 'Count of Oldenburg'], {'death father gov': 'J2'},
  'Hijo y sucesor de Cristián IV de Oldemburgo. Se casó dos veces, y de su segundo matrimonio nació la línea que llegó al trono danés.',
  'The son and successor of Christian IV of Oldenburg. He married twice, and the line that reached the Danish throne came from his second marriage.',
  [['Dos matrimonios', 'Two marriages',
   'En 1303 donó tierras a la iglesia de Bremen junto con su hermano Cristián, en recuerdo de «Cristián, nuestro padre». Antes de 1294 se había casado con Isabel de Brunswick-Luneburgo; en 1298 firmó el contrato de su segunda boda, con Eduvigis de Diepholz. Hijos del segundo matrimonio fueron Conrado I de Oldemburgo y Mauricio, administrador del obispado de Bremen, muerto en combate en 1368.',
   'In 1303 he gave land to the church of Bremen together with his brother Christian, in memory of “Christian, our father”. Before 1294 he had married Elisabeth of Brunswick-Lüneburg; in 1298 he signed the contract of his second marriage, to Hedwig of Diepholz. The sons of the second marriage were Conrad I of Oldenburg and Maurice, administrator of the bishopric of Bremen, who died in battle in 1368.']]);

person('KONRAD1OLD', {nombre: 'Conrado I de Oldemburgo', ...count, muer: 1350, muerFecha: '1350-07-08', padre: 'JOHANN2OLD', conyuges: ['INGEBORGHOLSOLD'], aliases: ['Konrad I. von Oldenburg'],
  gobiernos: [conde(1331, 1350, 'Desde su primera mención como conde, junto con sus hermanos Juan y Mauricio.', 'From his first mention as count, together with his brothers John and Maurice.')]},
  ['Conrad I of Oldenburg', 'Count of Oldenburg'], {'death father gov': 'K1', 'spouse:INGEBORGHOLSOLD': 'IH'},
  'Conde de Oldemburgo a mediados del siglo XIV. Es el abuelo de Dietrich el Afortunado, padre del primer rey danés de la casa.',
  'Count of Oldenburg in the middle of the fourteenth century. He was the grandfather of Dietrich the Fortunate, father of the first Danish king of the house.',
  [['Tres hermanos en el condado', 'Three brothers in the county',
   'Hijo de Juan II de Oldemburgo. En septiembre de 1331 los hermanos Juan, Conrado y Mauricio, «condes de Oldemburgo», cedieron un bien a Dietrich de Elmendorp. Se casó con Ingeborg de Holstein. Murió el 8 de julio de 1350 y dejó tres hijos: Conrado II de Oldemburgo, Gerardo, muerto en combate contra los frisones en 1368, y Cristián V de Oldemburgo.',
   'A son of John II of Oldenburg. In September 1331 the brothers John, Conrad and Maurice, “counts of Oldenburg”, granted a property to Dietrich of Elmendorp. He married Ingeborg of Holstein. He died on 8 July 1350 and left three sons: Conrad II of Oldenburg, Gerard, killed in battle against the Frisians in 1368, and Christian V of Oldenburg.']]);

person('INGEBORGHOLSOLD', {nombre: 'Ingeborg de Holstein', reinos: [TO], titulo: 'Condesa consorte', conyuges: ['KONRAD1OLD'], aliases: ['Ingeborg von Holstein-Plön']},
  ['Ingeborg of Holstein', 'Countess consort of Oldenburg'], {'spouse:KONRAD1OLD': 'IH'},
  'Hija del conde Gerardo IV de Holstein-Plön y esposa de Conrado I de Oldemburgo. Las fuentes no conservan sus fechas.',
  'A daughter of Count Gerard IV of Holstein-Plön and the wife of Conrad I of Oldenburg. The sources do not preserve her dates.',
  [['Un vínculo con Holstein', 'A link with Holstein',
   'Era hija de Gerardo IV de Holstein-Plön y de Anastasia de Schwerin. Con Conrado I de Oldemburgo tuvo a Conrado II de Oldemburgo, a Gerardo y a Cristián V de Oldemburgo. Fue la primera de dos bodas de los condes con la casa de Holstein: su nieto Dietrich de Oldemburgo se casó con Helvig de Schauenburg, y de ese enlace vino la elección de los Oldemburgo en Schleswig y Holstein.',
   'She was a daughter of Gerard IV of Holstein-Plön and Anastasia of Schwerin. With Conrad I of Oldenburg she had Conrad II of Oldenburg, Gerard and Christian V of Oldenburg. Hers was the first of two marriages of the counts with the house of Holstein: her grandson Dietrich of Oldenburg married Helvig of Schauenburg, and that match led to the election of the Oldenburgs in Schleswig and Holstein.']]);

person('KONRAD2OLD', {nombre: 'Conrado II de Oldemburgo', ...count, muer: 1401, muerAprox: true, padre: 'KONRAD1OLD', madre: 'INGEBORGHOLSOLD', aliases: ['Konrad II. von Oldenburg'],
  gobiernos: [conde(1350, 1401, 'Año final aproximado; compartió el condado con su hermano Cristián V.', 'The final year is approximate; he shared the county with his brother Christian V.')]},
  ['Conrad II of Oldenburg', 'Count of Oldenburg'], {'death father gov': 'K2', mother: 'IH K2'},
  'Conde de Oldemburgo durante medio siglo. Fundó en 1377 la colegiata de San Lamberto, donde se enterraron después los condes.',
  'Count of Oldenburg for half a century. In 1377 he founded the collegiate church of St Lambert, where the counts were later buried.',
  [['San Lamberto', 'St Lambert’s',
   'Hijo mayor de Conrado I de Oldemburgo y de Ingeborg de Holstein. En 1368 perdió a un hermano, un tío y un primo en la batalla de Koldewärf contra los frisones. En 1377 fundó el capítulo de San Lamberto en la ciudad. Con su esposa Cunegunda tuvo a Mauricio III de Oldemburgo, que le sucedió, y a Jutta, abadesa de Wunstorf. Murió entre agosto de 1401 y febrero de 1402.',
   'The eldest son of Conrad I of Oldenburg and Ingeborg of Holstein. In 1368 he lost a brother, an uncle and a cousin at the battle of Koldewärf against the Frisians. In 1377 he founded the chapter of St Lambert in the town. With his wife Kunigunde he had Maurice III of Oldenburg, who succeeded him, and Jutta, abbess of Wunstorf. He died between August 1401 and February 1402.']]);

person('MORITZ3OLD', {nombre: 'Mauricio III de Oldemburgo', ...count, muer: 1420, muerFecha: '1420-09-04', padre: 'KONRAD2OLD', aliases: ['Moritz III. von Oldenburg', 'Mauricio II de Oldemburgo'],
  gobiernos: [conde(1401, 1420, 'Con sus primos Cristián y Dietrich, que heredaron su parte.', 'With his cousins Christian and Dietrich, who inherited his share.')]},
  ['Maurice III of Oldenburg', 'Count of Oldenburg'], {death: 'M3', father: 'K2C M3', gov: 'M3 K2C'},
  'Último conde de la línea mayor. La peste se lo llevó a él y a su esposa con un mes de diferencia, y el condado pasó a su primo Dietrich.',
  'The last count of the senior line. The plague carried off his wife a month after his own death, and the county passed to his cousin Dietrich.',
  [['El final de la línea mayor', 'The end of the senior line',
   'Hijo de Conrado II de Oldemburgo, se casó antes de marzo de 1399 con Isabel de Brunswick-Luneburgo. Sus dos hijos varones no llegaron a heredar. Murió el 4 de septiembre de 1420 y ella el 2 de octubre, de peste; los dos están enterrados en Rastede. De sus hijas, Ana se casó con el conde Otón III de Waldeck e Ingeborg con Ocko tom Brok, señor en Frisia Oriental. Le heredó Dietrich de Oldemburgo.',
   'A son of Conrad II of Oldenburg, he married Elisabeth of Brunswick-Lüneburg before March 1399. Their two sons did not live to inherit. He died on 4 September 1420 and she on 2 October, of the plague; both are buried at Rastede. Of their daughters, Anna married Count Otto III of Waldeck, and Ingeborg married Ocko tom Brok, a lord in East Frisia. Dietrich of Oldenburg inherited from him.']]);

person('CHRISTIAN5OLD', {nombre: 'Cristián V de Oldemburgo', ...count, muer: 1401, muerAprox: true, padre: 'KONRAD1OLD', madre: 'INGEBORGHOLSOLD', conyuges: ['INESHONSTEIN'], aliases: ['Christian V. von Oldenburg', 'Cristián XI de Oldemburgo'],
  gobiernos: [conde(1350, 1399, 'Conde con su hermano Conrado II. Medieval Lands lo numera como Cristián XI.', 'Count with his brother Conrad II. Medieval Lands numbers him Christian XI.', {condicion: 'corregente'})]},
  ['Christian V of Oldenburg', 'Count of Oldenburg'], {death: 'C11', father: 'C11 IH', mother: 'IH C11', gov: 'C11N', 'spouse:INESHONSTEIN': 'C11 C11N'},
  'Conde de Oldemburgo con su hermano Conrado II. Fue el padre de Dietrich el Afortunado y el abuelo de Cristián I de Dinamarca.',
  'Count of Oldenburg with his brother Conrad II. He was the father of Dietrich the Fortunate and the grandfather of Christian I of Denmark.',
  [['El abuelo de un rey', 'The grandfather of a king',
   'Hijo menor de Conrado I de Oldemburgo, aparece en los documentos entre 1342 y 1399. Antes de agosto de 1377 se casó con Inés de Honstein. Tuvieron a Cristián, canónigo en Colonia, y a Dietrich de Oldemburgo, que reunió las tierras de todas las ramas. Medieval Lands sitúa su muerte entre noviembre de 1399 y abril de 1403.',
   'A younger son of Conrad I of Oldenburg, he appears in charters between 1342 and 1399. Before August 1377 he married Agnes of Honstein. They had Christian, a canon in Cologne, and Dietrich of Oldenburg, who reunited the lands of all the branches. Medieval Lands places his death between November 1399 and April 1403.']],
  {como: 'padre', hijos: {DIETRICHOLD: 'DI'}});

person('INESHONSTEIN', {nombre: 'Inés de Honstein', reinos: [TO], titulo: 'Condesa consorte', muer: 1394, muerAprox: true, conyuges: ['CHRISTIAN5OLD'], aliases: ['Agnes von Honstein', 'Agnes von Hohnstein']},
  ['Agnes of Honstein', 'Countess consort of Oldenburg'], {'death spouse:CHRISTIAN5OLD': 'C11'},
  'Hija del conde Dietrich V de Honstein, en el Harz, y esposa de Cristián V de Oldemburgo. Fue la abuela paterna de Cristián I de Dinamarca.',
  'A daughter of Count Dietrich V of Honstein, in the Harz, and the wife of Christian V of Oldenburg. She was the paternal grandmother of Christian I of Denmark.',
  [['El nombre de Dietrich', 'The name Dietrich',
   'Los documentos la mencionan entre 1377 y 1394. Su hijo Dietrich de Oldemburgo llevó un nombre que no se usaba entre los Oldemburgo y que era el de su abuelo materno, el conde de Honstein. Con Cristián V de Oldemburgo tuvo también a Cristián, canónigo de San Gereón en Colonia.',
   'Charters mention her between 1377 and 1394. Her son Dietrich of Oldenburg bore a name that was not used among the Oldenburgs and was that of his maternal grandfather, the Count of Honstein. With Christian V of Oldenburg she also had Christian, a canon of St Gereon in Cologne.']],
  {como: 'madre', hijos: {DIETRICHOLD: 'DI'}});

person('GERHARD6OLD', {nombre: 'Gerardo VI de Oldemburgo', sobrenombre: 'el Valiente', ...count, nac: 1430, muer: 1500, muerFecha: '1500-02-22', padre: 'DIETRICHOLD', madre: 'HELVIGSCHAU', conyuges: ['ADELAIDATECKLEN'], aliases: ['Gerardo el Valiente', 'Gerd der Mutige', 'Gerhard VI. von Oldenburg'],
  gobiernos: [conde(1450, 1482, 'Con su hermano Mauricio hasta el reparto de 1463; tuvo que renunciar en 1482.', 'With his brother Maurice until the division of 1463; he had to resign in 1482.')]},
  ['Gerhard VI of Oldenburg', 'Count of Oldenburg', 'the Brave'], {'birth death father': 'G6', mother: 'G6M', gov: 'G6G G6E', 'spouse:ADELAIDATECKLEN': 'AT ATN'},
  'Hermano menor de Cristián I de Dinamarca y conde de Oldemburgo. Vivió de la guerra y del saqueo hasta que sus enemigos lo obligaron a dejar el gobierno.',
  'The younger brother of Christian I of Denmark and Count of Oldenburg. He lived by war and plunder until his enemies forced him to give up the government.',
  [['El hermano del rey', 'The king’s brother',
   'Hijo de Dietrich de Oldemburgo y de Helvig de Schauenburg, se crió en la corte de su tío, el duque Adolfo de Schleswig. Cristián I de Dinamarca le cedió su parte del condado. Quiso después quitarle Holstein aliándose con los campesinos contra la nobleza: el rey lo hizo prisionero en 1470 y lo venció de nuevo en 1472.',
   'A son of Dietrich of Oldenburg and Helvig of Schauenburg, he grew up at the court of his uncle, Duke Adolf of Schleswig. Christian I of Denmark gave up to him his share of the county. He later tried to take Holstein from him in alliance with the peasants against the nobility: the king took him prisoner in 1470 and defeated him again in 1472.'],
  ['Pirata y peregrino', 'Pirate and pilgrim',
   'Desde Delmenhorst atacó los caminos y los barcos de Bremen, Hamburgo y Lübeck. En 1474 firmó un contrato de servicio con Carlos el Temerario. En 1482 el obispo de Münster tomó Delmenhorst y Gerardo dejó el gobierno a sus hijos, entre ellos Juan V de Oldemburgo. Volvió a la piratería y murió el 22 de febrero de 1500, de regreso de una peregrinación a Santiago de Compostela.',
   'From Delmenhorst he attacked the roads and ships of Bremen, Hamburg and Lübeck. In 1474 he signed a contract of service with Charles the Bold. In 1482 the Bishop of Münster took Delmenhorst and Gerhard left the government to his sons, among them John V of Oldenburg. He went back to piracy and died on 22 February 1500 on his way home from a pilgrimage to Santiago de Compostela.']]);

person('ADELAIDATECKLEN', {nombre: 'Adelaida de Tecklenburg', reinos: [TO], titulo: 'Condesa consorte', muer: 1477, muerFecha: '1477-03-02', conyuges: ['GERHARD6OLD'], aliases: ['Adelheid von Tecklenburg']},
  ['Adelaide of Tecklenburg', 'Countess consort of Oldenburg'], {'death spouse:GERHARD6OLD': 'AT'},
  'Esposa de Gerardo VI de Oldemburgo y madre de sus once hijos. Las genealogías no coinciden en el nombre de su padre.',
  'The wife of Gerhard VI of Oldenburg and the mother of his eleven children. Genealogies disagree on her father’s name.',
  [['Once hijos', 'Eleven children',
   'Se casó con Gerardo VI de Oldemburgo a principios de 1453. Medieval Lands la hace hija del conde Otón de Tecklenburg y la Neue Deutsche Biographie, del conde Nicolás II y de Ana de Moers. Entre sus hijos estuvieron Juan V de Oldemburgo, Adolfo y Otón, muertos los dos en 1500 en la batalla de Hemmingstedt, y Eduvigis, madre de María de Jever. Murió el 2 de marzo de 1477.',
   'She married Gerhard VI of Oldenburg early in 1453. Medieval Lands makes her a daughter of Count Otto of Tecklenburg, and the Neue Deutsche Biographie a daughter of Count Nicholas II and Anna of Moers. Among her children were John V of Oldenburg, Adolf and Otto, both killed in 1500 at the battle of Hemmingstedt, and Hedwig, mother of Maria of Jever. She died on 2 March 1477.']]);

person('JOHANN5OLD', {nombre: 'Juan V de Oldemburgo', ...count, nac: 1460, muer: 1526, muerFecha: '1526-02-10', padre: 'GERHARD6OLD', madre: 'ADELAIDATECKLEN', conyuges: ['ANAANHALTOLD'], aliases: ['Johann V. von Oldenburg', 'Johann XIV. von Oldenburg', 'Juan XIV de Oldemburgo'],
  gobiernos: [conde(1482, 1526, 'Al principio con sus hermanos; tomó pronto la dirección.', 'At first with his brothers; he soon took the lead.')]},
  ['John V of Oldenburg', 'Count of Oldenburg'], {'birth death father gov': 'J5', mother: 'J5M', 'spouse:ANAANHALTOLD': 'AA'},
  'Conde de Oldemburgo que rehízo el condado después de la caída de su padre. Conquistó tierras a los frisones y ganó otras al mar.',
  'The Count of Oldenburg who rebuilt the county after his father’s fall. He conquered land from the Frisians and won more from the sea.',
  [['Las marismas del Weser', 'The Weser marshes',
   'Hijo de Gerardo VI de Oldemburgo y de Adelaida de Tecklenburg. Luchó con el conde Edzardo de Frisia Oriental por Stadland y Butjadingen y venció varias veces a sus campesinos libres. Construyó diques y compró fincas. No pudo recobrar Delmenhorst del obispo de Münster.',
   'A son of Gerhard VI of Oldenburg and Adelaide of Tecklenburg. He fought Count Edzard of East Frisia for Stadland and Butjadingen and defeated their free peasants several times. He built dykes and bought estates. He could not recover Delmenhorst from the Bishop of Münster.'],
  ['Fiel al emperador', 'Loyal to the emperor',
   'Estuvo un tiempo bajo la proscripción imperial por no pagar una contribución. Después buscó la amistad de Carlos V y no permitió la Reforma en su condado. En 1498 se casó con Ana de Anhalt; sus cuatro hijos se disputaron la herencia hasta que Antonio I de Oldemburgo se quedó solo en 1529.',
   'He was for a time under the imperial ban for not paying a contribution. Later he sought the friendship of Charles V and did not allow the Reformation in his county. In 1498 he married Anna of Anhalt; their four sons quarrelled over the inheritance until Anton I of Oldenburg was left alone in 1529.']]);

person('ANAANHALTOLD', {nombre: 'Ana de Anhalt, condesa de Oldemburgo', reinos: [TO], titulo: 'Condesa consorte', muer: 1531, muerFecha: '1531-10-10', conyuges: ['JOHANN5OLD'], aliases: ['Ana de Anhalt-Zerbst', 'Anna von Anhalt']},
  ['Anna of Anhalt, Countess of Oldenburg', 'Countess consort of Oldenburg'], {'death spouse:JOHANN5OLD': 'AA'},
  'Hija del príncipe Jorge I de Anhalt y esposa de Juan V de Oldemburgo. Fue la madre de cinco hijos que tomaron caminos opuestos.',
  'A daughter of Prince George I of Anhalt and the wife of John V of Oldenburg. She was the mother of five children who took opposite paths.',
  [['Cuatro hijos y una hija', 'Four sons and a daughter',
   'Se casó con Juan V de Oldemburgo en junio de 1498. Sus hijos fueron Juan, Jorge, Cristóbal, que dirigió la guerra de Lübeck contra Dinamarca llamada Guerra del Conde, y Antonio I de Oldemburgo, que acabó gobernando solo. Su hija Ana se casó en 1530 con el conde Enno II de Frisia Oriental. Murió el 10 de octubre de 1531 y está enterrada en San Lamberto.',
   'She married John V of Oldenburg in June 1498. Her sons were John, George, Christopher, who led Lübeck’s war against Denmark known as the Count’s Feud, and Anton I of Oldenburg, who ended up ruling alone. Her daughter Anna married Count Enno II of East Frisia in 1530. She died on 10 October 1531 and is buried in St Lambert’s.']]);

person('ANTON1OLD', {nombre: 'Antonio I de Oldemburgo', ...count, nac: 1505, muer: 1573, muerFecha: '1573-01-22', padre: 'JOHANN5OLD', madre: 'ANAANHALTOLD', conyuges: ['SOFIASAJLAUOLD'], aliases: ['Anton I. von Oldenburg'],
  gobiernos: [conde(1526, 1573, 'Con sus hermanos Juan, Jorge y Cristóbal hasta mayo de 1529; después, solo.', 'With his brothers John, George and Christopher until May 1529; then alone.')]},
  ['Anton I of Oldenburg', 'Count of Oldenburg and Delmenhorst'], {'birth death father mother': 'A1', gov: 'A1 A1G', 'spouse:SOFIASAJLAUOLD': 'SL SLN'},
  'Conde de Oldemburgo que apartó a sus hermanos, introdujo la Reforma y recobró Delmenhorst. Sus campesinos lo recordaron como «un señor duro».',
  'The Count of Oldenburg who pushed aside his brothers, introduced the Reformation and recovered Delmenhorst. His peasants remembered him as “a hard lord”.',
  [['El menor se queda con todo', 'The youngest takes all',
   'Hijo menor de Juan V de Oldemburgo y de Ana de Anhalt, gobernó solo desde 1529. En 1531 recibió de Carlos V la investidura del condado y de las tierras frisonas. En 1547, durante la guerra de Esmalcalda, tomó por sorpresa Delmenhorst, perdida en 1482.',
   'The youngest son of John V of Oldenburg and Anna of Anhalt, he ruled alone from 1529. In 1531 he received from Charles V the investiture of the county and of the Frisian lands. In 1547, during the Schmalkaldic War, he took by surprise Delmenhorst, lost in 1482.'],
  ['Diques y fortalezas', 'Dykes and fortresses',
   'Pagó sus fortalezas y su artillería con los bienes de la Iglesia. Obligó a los campesinos a trabajar en los diques y puso en las tierras ganadas granjas propias. En 1559 ayudó a sus parientes daneses a someter Dithmarschen. Con Sofía de Sajonia-Lauenburgo tuvo a Juan VII de Oldemburgo y a Antonio II de Delmenhorst, que se repartieron la herencia.',
   'He paid for his fortresses and artillery with Church property. He forced the peasants to work on the dykes and set up his own farms on the reclaimed land. In 1559 he helped his Danish relatives to subdue Dithmarschen. With Sophie of Saxe-Lauenburg he had John VII of Oldenburg and Anton II of Delmenhorst, who divided the inheritance.']]);

person('SOFIASAJLAUOLD', {nombre: 'Sofía de Sajonia-Lauenburgo', dinastia: 'Ascania', reinos: [TO], titulo: 'Condesa consorte', muer: 1571, muerFecha: '1571-05-13', padre: 'MAGNUS1SAJLAU', conyuges: ['ANTON1OLD'], aliases: ['Sophie von Sachsen-Lauenburg']},
  ['Sophie of Saxe-Lauenburg', 'Countess consort of Oldenburg'], {death: 'SL', 'father spouse:ANTON1OLD': 'SLN SL'},
  'Hija del duque Magnus de Sajonia-Lauenburgo y hermana de dos reinas. Se casó con Antonio I de Oldemburgo el día de Año Nuevo de 1537.',
  'A daughter of Duke Magnus of Saxe-Lauenburg and the sister of two queens. She married Anton I of Oldenburg on New Year’s Day 1537.',
  [['La hermana de dos reinas', 'The sister of two queens',
   'Hija de Magnus I de Sajonia-Lauenburgo, era hermana de Dorotea de Sajonia-Lauenburgo, reina de Dinamarca, y de Catalina de Sajonia-Lauenburgo, reina de Suecia. Con Antonio I de Oldemburgo tuvo seis hijos, entre ellos Juan VII de Oldemburgo. Murió en Ovelgönne el 13 de mayo de 1571.',
   'A daughter of Magnus I of Saxe-Lauenburg, she was the sister of Dorothea of Saxe-Lauenburg, Queen of Denmark, and of Catherine of Saxe-Lauenburg, Queen of Sweden. With Anton I of Oldenburg she had six children, among them John VII of Oldenburg. She died at Ovelgönne on 13 May 1571.']]);

person('JOHANN7OLD', {nombre: 'Juan VII de Oldemburgo', ...count, nac: 1540, nacFecha: '1540-09-09', muer: 1603, muerFecha: '1603-11-12', padre: 'ANTON1OLD', madre: 'SOFIASAJLAUOLD', conyuges: ['ISABELSCHWARZOLD'], aliases: ['Johann VII. von Oldenburg', 'Johann XVI. von Oldenburg', 'Juan XVI de Oldemburgo'],
  gobiernos: [conde(1573, 1603, 'Delmenhorst pasó a su hermano Antonio II por los repartos de 1577 y 1597.', 'Delmenhorst passed to his brother Anton II under the divisions of 1577 and 1597.')]},
  ['John VII of Oldenburg', 'Count of Oldenburg'], {'birth death father gov': 'J7', mother: 'SL J7M', 'spouse:ISABELSCHWARZOLD': 'ES J7'},
  'Conde de Oldemburgo que heredó Jever y empujó los diques hacia el mar más que ninguno de sus antecesores.',
  'The Count of Oldenburg who inherited Jever and pushed the dykes seawards further than any of his predecessors.',
  [['Jever y los diques', 'Jever and the dykes',
   'Hijo de Antonio I de Oldemburgo. En 1575 heredó Jever de la señora María, pese a las protestas de los condes de Frisia Oriental. Para unirla por tierra con Oldemburgo quiso cerrar con un dique la bahía llamada Schwarzes Brack, desde 1596, y tuvo que dejarlo por la presión del conde Edzardo II.',
   'A son of Anton I of Oldenburg. In 1575 he inherited Jever from its lady, Maria, despite the protests of the counts of East Frisia. To join it by land to Oldenburg he tried from 1596 to close the bay called Schwarzes Brack with a dyke, and had to stop under pressure from Count Edzard II.'],
  ['Iglesia y bueyes', 'Church and oxen',
   'Con el superintendente Hamelmann dio una sola confesión luterana a su Iglesia. Tuvo parte en una sociedad que comerciaba con Islandia y vendió bueyes cebados en Colonia y Groninga. De su matrimonio con Isabel de Schwarzburgo nació Antonio Günther de Oldemburgo, último conde.',
   'With the superintendent Hamelmann he gave his Church a single Lutheran confession. He had a share in a company that traded with Iceland and sold fattened oxen in Cologne and Groningen. Anton Günther of Oldenburg, the last count, was born of his marriage to Elisabeth of Schwarzburg.']]);

person('ISABELSCHWARZOLD', {nombre: 'Isabel de Schwarzburgo', reinos: [TO], titulo: 'Condesa consorte', nac: 1541, nacFecha: '1541-04-13', muer: 1612, muerFecha: '1612-12-26', conyuges: ['JOHANN7OLD'], aliases: ['Elisabeth von Schwarzburg']},
  ['Elisabeth of Schwarzburg', 'Countess consort of Oldenburg'], {'birth death spouse:JOHANN7OLD': 'ES'},
  'Hija de un conde de Schwarzburgo y esposa de Juan VII de Oldemburgo. Fue la madre del último conde.',
  'A daughter of a Count of Schwarzburg and the wife of John VII of Oldenburg. She was the mother of the last count.',
  [['Una boda en Delmenhorst', 'A wedding in Delmenhorst',
   'Nació en Sondershausen. Se casó con Juan VII de Oldemburgo en Delmenhorst en julio de 1576, a los treinta y cinco años. Tuvieron dos hijos y cinco hijas; el mayor murió a los veintidós meses y el segundo fue Antonio Günther de Oldemburgo. Su hija Magdalena, casada con el príncipe Rodolfo de Anhalt-Zerbst, llevó a esa casa los derechos sobre Jever. Murió en Oldemburgo el 26 de diciembre de 1612.',
   'She was born in Sondershausen. She married John VII of Oldenburg in Delmenhorst in July 1576, at the age of thirty-five. They had two sons and five daughters; the elder son died at twenty-two months and the second was Anton Günther of Oldenburg. Her daughter Magdalena, who married Prince Rudolf of Anhalt-Zerbst, brought that house the rights to Jever. She died in Oldenburg on 26 December 1612.']]);

person('ANTONGUNTHEROLD', {nombre: 'Antonio Günther de Oldemburgo', ...count, nac: 1583, nacFecha: '1583-10-31', muer: 1667, muerFecha: '1667-06-19', padre: 'JOHANN7OLD', madre: 'ISABELSCHWARZOLD', conyuges: ['SOFIACATSOND'], aliases: ['Anton Günther von Oldenburg'],
  gobiernos: [conde(1603, 1667, 'Último conde de la línea; heredó Delmenhorst en 1647.', 'The last count of the line; he inherited Delmenhorst in 1647.')]},
  ['Anton Günther of Oldenburg', 'Count of Oldenburg'], {'birth death father mother gov': 'AG', 'spouse:SOFIACATSOND': 'SK'},
  'Último conde de Oldemburgo. Mantuvo su tierra fuera de la guerra de los Treinta Años regalando caballos a todos los ejércitos.',
  'The last Count of Oldenburg. He kept his land out of the Thirty Years’ War by giving horses to every army.',
  [['Caballos y peajes', 'Horses and tolls',
   'Hijo de Juan VII de Oldemburgo, heredó con veinte años y viajó por Alemania, Francia e Italia. En 1623 consiguió del emperador un peaje sobre los barcos del Weser, que la Paz de Westfalia confirmó. Con neutralidad, cartas de protección y caballos de sus propias yeguadas evitó que la guerra entrara en el condado. La cría de caballos de Oldemburgo viene de su tiempo.',
   'A son of John VII of Oldenburg, he inherited at twenty and travelled through Germany, France and Italy. In 1623 he obtained from the emperor a toll on ships on the Weser, which the Peace of Westphalia confirmed. With neutrality, letters of protection and horses from his own studs he kept the war out of the county. Oldenburg horse breeding goes back to his time.'],
  ['Una herencia repartida', 'A divided inheritance',
   'Con Sofía Catalina de Sonderburg no tuvo hijos. Quiso favorecer a su hijo natural, Antonio de Aldenburg, y para eso pactó en vida con sus parientes: en 1664 entregó el condado a los apoderados de Dinamarca y de Holstein-Gottorp, reservándose el gobierno. Murió en Rastede en junio de 1667 y Oldemburgo pasó a Federico III de Dinamarca.',
   'He had no children with Sophie Catherine of Sonderburg. He wanted to favour his natural son, Anton of Aldenburg, and to that end he settled matters with his relatives in his lifetime: in 1664 he handed the county to the agents of Denmark and Holstein-Gottorp, keeping the government for himself. He died at Rastede in June 1667 and Oldenburg passed to Frederick III of Denmark.']]);

person('SOFIACATSOND', {nombre: 'Sofía Catalina de Sonderburg', dinastia: TO, reinos: [TO], titulo: 'Condesa consorte', nac: 1617, nacFecha: '1617-06-28', muer: 1696, muerFecha: '1696-11-22', padre: 'ALEJANDROSOND', madre: 'DOROTEASCHWARZ', conyuges: ['ANTONGUNTHEROLD'], aliases: ['Sofía Catalina de Schleswig-Holstein-Sonderburg', 'Sophie Katharina']},
  ['Sophie Catherine of Sonderburg', 'Countess consort of Oldenburg'], {'birth death spouse:ANTONGUNTHEROLD': 'SK', 'father mother': 'SKF AGS'},
  'Última condesa de Oldemburgo. Se casó a los diecisiete años con Antonio Günther, que tenía cincuenta y uno, y le sobrevivió casi treinta.',
  'The last Countess of Oldenburg. At seventeen she married Anton Günther, who was fifty-one, and outlived him by almost thirty years.',
  [['La última condesa', 'The last countess',
   'Hija de Alejandro de Sonderburg y de Dorotea de Schwarzburgo, era por su madre parienta de su marido. Se casó con Antonio Günther de Oldemburgo el 30 de mayo de 1635. No tuvieron hijos, y con el conde se acabó la línea que gobernaba desde el siglo XII. Murió en Neuenburg el 22 de noviembre de 1696 y fue enterrada en San Lamberto de Oldemburgo.',
   'A daughter of Alexander of Sonderburg and Dorothea of Schwarzburg, she was related to her husband through her mother. She married Anton Günther of Oldenburg on 30 May 1635. They had no children, and the line that had ruled since the twelfth century ended with the count. She died at Neuenburg on 22 November 1696 and was buried in St Lambert’s in Oldenburg.']]);

person('ANTONALDENBURG', {nombre: 'Antonio de Aldenburg', dinastia: TO, reinos: [TO], titulo: 'Conde', nac: 1633, nacFecha: '1633-02-01', muer: 1680, muerFecha: '1680-10-27', padre: 'ANTONGUNTHEROLD', aliases: ['Anton I. von Aldenburg', 'Señor de Varel y Kniphausen']},
  ['Anton of Aldenburg', 'Count of Aldenburg, lord of Varel and Kniphausen'], {'birth death father': 'AL'},
  'Hijo natural de Antonio Günther de Oldemburgo. Su padre repartió el condado con sus parientes para asegurarle Varel y Kniphausen.',
  'The natural son of Anton Günther of Oldenburg. His father divided the county with his relatives in order to secure Varel and Kniphausen for him.',
  [['De hijo natural a conde del Imperio', 'From natural son to count of the Empire',
   'Su madre era Isabel de Ungnad, una noble austriaca. El emperador lo legitimó en 1646, lo hizo barón en 1651 y conde de Aldenburg en 1653. Al morir Antonio Günther de Oldemburgo, en 1667, gobernó Oldemburgo y Delmenhorst en nombre de los herederos daneses y fue diplomático a su servicio. Sus derechos dieron pleitos que duraron hasta el siglo XIX.',
   'His mother was Elisabeth of Ungnad, an Austrian noblewoman. The emperor legitimated him in 1646 and made him a baron in 1651 and Count of Aldenburg in 1653. When Anton Günther of Oldenburg died in 1667 he governed Oldenburg and Delmenhorst for the Danish heirs and served them as a diplomat. His rights gave rise to lawsuits that lasted into the nineteenth century.']]);

person('FEDERICOAUGOLD', {nombre: 'Federico Augusto I de Oldemburgo', dinastia: HG, reinos: [TO], titulo: 'Duque', nac: 1711, nacFecha: '1711-09-20', muer: 1785, muerFecha: '1785-07-06', padre: 'CHRISTIANAUGUSTEUTIN', madre: 'ALBERTINABADEN', conyuges: ['FEDERICAHESSEOLD'], aliases: ['Friedrich August I. von Oldenburg', 'Federico Augusto de Holstein-Gottorp'],
  gobiernos: [gov(TO, 1773, 1785, 'Duque', 'ducado', 'Conde desde el 14 de diciembre de 1773; el emperador elevó Oldemburgo a ducado un año después.', 'Count from 14 December 1773; the emperor raised Oldenburg to a duchy a year later.')]},
  ['Frederick Augustus I of Oldenburg', 'Duke of Oldenburg, prince-bishop of Lübeck'], {'birth death father mother': 'FA', gov: 'FAG', 'spouse:FEDERICAHESSEOLD': 'UF'},
  'Primer duque de Oldemburgo. Recibió el condado por un intercambio entre Dinamarca y Rusia que se decidió sin él.',
  'The first Duke of Oldenburg. He received the county through an exchange between Denmark and Russia that was decided without him.',
  [['Un trueque de tierras', 'An exchange of lands',
   'Hijo de Cristián Augusto de Holstein-Gottorp-Eutin y hermano de Adolfo Federico de Suecia, fue príncipe-obispo de Lübeck desde 1750. En 1773 el futuro Pablo I de Rusia cambió a Cristián VII de Dinamarca su parte de Holstein por Oldemburgo y Delmenhorst, y las cedió enseguida a Federico Augusto. En diciembre de 1774 el emperador las convirtió en ducado.',
   'A son of Christian Augustus of Holstein-Gottorp-Eutin and a brother of Adolf Frederick of Sweden, he was prince-bishop of Lübeck from 1750. In 1773 the future Paul I of Russia exchanged his share of Holstein with Christian VII of Denmark for Oldenburg and Delmenhorst, and at once ceded them to Frederick Augustus. In December 1774 the emperor made them a duchy.'],
  ['Un gobierno tranquilo', 'A quiet government',
   'Vivió casi siempre en Eutin y dejó los asuntos al conde Holmer. De su tiempo son una caja de viudas y huérfanos, de 1779, y la primera medición trigonométrica del ducado, de 1782. Como su hijo, Guillermo de Oldemburgo, estaba enfermo, encargó en su testamento el gobierno a su sobrino Pedro Federico Luis de Oldemburgo.',
   'He lived mostly at Eutin and left affairs to Count Holmer. A fund for widows and orphans, of 1779, and the first trigonometrical survey of the duchy, of 1782, date from his time. As his son, William of Oldenburg, was ill, his will entrusted the government to his nephew Peter Frederick Louis of Oldenburg.']]);

person('FEDERICAHESSEOLD', {nombre: 'Ulrica Federica de Hesse-Kassel', dinastia: 'Hesse', reinos: [TO], titulo: 'Duquesa consorte', nac: 1722, nacFecha: '1722-10-31', muer: 1787, muerFecha: '1787-02-28', conyuges: ['FEDERICOAUGOLD'], aliases: ['Ulrike Friederike Wilhelmine von Hessen-Kassel']},
  ['Ulrika Friederike of Hesse-Kassel', 'Duchess consort of Oldenburg'], {'birth death spouse:FEDERICOAUGOLD': 'UF'},
  'Primera duquesa de Oldemburgo, por su matrimonio con Federico Augusto I. Una hija suya fue reina de Suecia.',
  'The first Duchess of Oldenburg, through her marriage to Frederick Augustus I. One of her daughters was Queen of Sweden.',
  [['Madre de una reina', 'Mother of a queen',
   'Hija del landgrave Maximiliano de Hesse-Kassel, se casó en Kassel el 21 de noviembre de 1752 con Federico Augusto I de Oldemburgo, entonces príncipe-obispo de Lübeck. Tuvieron a Guillermo de Oldemburgo, a Luisa, muerta a los dos años, y a Eduvigis Isabel Carlota de Holstein-Gottorp, reina de Suecia. Murió en Eutin en febrero de 1787.',
   'A daughter of Landgrave Maximilian of Hesse-Kassel, she married Frederick Augustus I of Oldenburg, then prince-bishop of Lübeck, in Kassel on 21 November 1752. They had William of Oldenburg, Louise, who died at two, and Hedwig Elisabeth Charlotte of Holstein-Gottorp, Queen of Sweden. She died at Eutin in February 1787.']]);

person('GUILLERMOOLD', {nombre: 'Guillermo de Oldemburgo', dinastia: HG, reinos: [TO], titulo: 'Duque', nac: 1754, nacFecha: '1754-01-03', muer: 1823, muerFecha: '1823-07-02', padre: 'FEDERICOAUGOLD', madre: 'FEDERICAHESSEOLD', aliases: ['Pedro Federico Guillermo de Oldemburgo', 'Peter Friedrich Wilhelm von Oldenburg'],
  gobiernos: [gov(TO, 1785, 1823, 'Duque', 'ducado', 'Duque de nombre: por su enfermedad gobernó su primo Pedro Federico Luis.', 'Duke in name: because of his illness his cousin Peter Frederick Louis governed.', {condicion: 'titular'})]},
  ['William of Oldenburg', 'Titular Duke of Oldenburg'], {'birth death': 'WI', father: 'WI WIF', mother: 'WIF UF', gov: 'WI'},
  'Duque de Oldemburgo durante treinta y ocho años sin haber gobernado un solo día. Una enfermedad mental lo mantuvo bajo tutela.',
  'Duke of Oldenburg for thirty-eight years without ruling for a single day. A mental illness kept him under guardianship.',
  [['Un duque bajo tutela', 'A duke under guardianship',
   'Hijo de Federico Augusto I de Oldemburgo, fue elegido coadjutor de Lübeck en 1773 y dejó el cargo tres años después. En 1777 su padre dispuso una tutela a cargo del rey de Dinamarca y de Pedro Federico Luis de Oldemburgo. Heredó el título en 1785 y vivió en el castillo de Plön, donde murió el 2 de julio de 1823. Entonces su primo pasó de administrador a duque.',
   'A son of Frederick Augustus I of Oldenburg, he was elected coadjutor of Lübeck in 1773 and gave up the office three years later. In 1777 his father arranged a guardianship under the King of Denmark and Peter Frederick Louis of Oldenburg. He inherited the title in 1785 and lived in Plön castle, where he died on 2 July 1823. His cousin then went from administrator to duke.']]);

person('EDUVIGISCARLOTA', {nombre: 'Eduvigis Isabel Carlota de Holstein-Gottorp', dinastia: HG, reinos: ['Suecia', 'Noruega'], titulo: 'Reina consorte', nac: 1759, nacFecha: '1759-03-22', muer: 1818, muerFecha: '1818-06-20', padre: 'FEDERICOAUGOLD', madre: 'FEDERICAHESSEOLD', aliases: ['Carlota de Suecia', 'Hedvig Elisabet Charlotta']},
  ['Hedwig Elisabeth Charlotte of Holstein-Gottorp', 'Queen consort of Sweden and Norway'], {'birth death': 'HE', 'father mother': 'UF HE'},
  'Princesa de Oldemburgo casada a los quince años con el futuro Carlos XIII de Suecia. Fue reina de Suecia desde 1809 y de Noruega desde 1814.',
  'A princess of Oldenburg married at fifteen to the future Charles XIII of Sweden. She was Queen of Sweden from 1809 and of Norway from 1814.',
  [['La prima casada con el primo', 'Cousin married to cousin',
   'Hija de Federico Augusto I de Oldemburgo, se casó en Estocolmo el 7 de julio de 1774 con su primo Carlos XIII de Suecia, entonces duque de Södermanland y hermano de Gustavo III de Suecia. Fue reina cuando un golpe apartó a Gustavo IV Adolfo de Suecia, en 1809. No dejaron hijos y la corona pasó a Bernadotte. Murió cuatro meses después que su marido.',
   'A daughter of Frederick Augustus I of Oldenburg, she married her cousin Charles XIII of Sweden, then Duke of Södermanland and a brother of Gustav III of Sweden, in Stockholm on 7 July 1774. She became queen when a coup removed Gustav IV Adolf of Sweden in 1809. They left no children and the crown passed to Bernadotte. She died four months after her husband.']],
  {esposos: {CARLOS13SUE: 'HE'}});

person('AUGUSTOOLD', {nombre: 'Augusto I de Oldemburgo', dinastia: HG, reinos: [TO], titulo: 'Gran duque', nac: 1783, nacFecha: '1783-07-13', muer: 1853, muerFecha: '1853-02-27', padre: 'PETERFRLOLD', madre: 'FRIEDERIKEWURTTOLD', conyuges: ['ADELAIDAANHOLD', 'IDAANHOLD', 'CECILIASUEOLD'], aliases: ['Pablo Federico Augusto de Oldemburgo', 'Paul Friedrich August von Oldenburg'],
  gobiernos: [gov(TO, 1829, 1853, 'Gran duque', 'gran_ducado', 'Primero en usar el título de gran duque, concedido en 1815.', 'The first to use the title of grand duke, granted in 1815.')]},
  ['Augustus I of Oldenburg', 'Grand Duke of Oldenburg'], {'birth death father gov': 'AU', mother: 'AUM', 'spouse:ADELAIDAANHOLD': 'AD', 'spouse:IDAANHOLD': 'ID', 'spouse:CECILIASUEOLD': 'CS'},
  'Primer gran duque de Oldemburgo. En el exilio gobernó Estonia para el zar y preparó allí la liberación de los campesinos.',
  'The first Grand Duke of Oldenburg. In exile he governed Estonia for the tsar and prepared the emancipation of its peasants.',
  [['Gobernador de Estonia', 'Governor of Estonia',
   'Hijo de Pedro Federico Luis de Oldemburgo y de Federica de Württemberg, siguió a su padre a San Petersburgo cuando Napoleón anexionó el ducado en 1811. Alejandro I de Rusia lo nombró gobernador de Estonia. Su plan para liberar a los siervos fue aprobado en 1816 y sirvió de modelo en Livonia y Curlandia.',
   'A son of Peter Frederick Louis of Oldenburg and Frederica of Württemberg, he followed his father to St Petersburg when Napoleon annexed the duchy in 1811. Alexander I of Russia appointed him governor of Estonia. His plan to free the serfs was approved in 1816 and served as a model in Livonia and Courland.'],
  ['Tres matrimonios', 'Three marriages',
   'Quiso hacer de Oldemburgo un estado modelo, con atención a la agricultura, los caminos y las artes. Enviudó tres veces: de Adelaida de Anhalt-Bernburg, madre de Amalia de Oldemburgo, reina de Grecia; de su hermana Ida de Anhalt-Bernburg, madre de Pedro II de Oldemburgo, y de Cecilia de Suecia.',
   'He wanted to make Oldenburg a model state, with care for farming, roads and the arts. He was widowed three times: by Adelaide of Anhalt-Bernburg, mother of Amalia of Oldenburg, Queen of Greece; by her sister Ida of Anhalt-Bernburg, mother of Peter II of Oldenburg; and by Cecilia of Sweden.']]);

person('ADELAIDAANHOLD', {nombre: 'Adelaida de Anhalt-Bernburg', dinastia: 'Ascania', reinos: [TO], titulo: 'Princesa', nac: 1800, nacFecha: '1800-02-23', muer: 1820, muerFecha: '1820-09-13', conyuges: ['AUGUSTOOLD'], aliases: ['Adelheid von Anhalt-Bernburg-Schaumburg-Hoym']},
  ['Adelaide of Anhalt-Bernburg', 'Hereditary princess of Oldenburg'], {'birth death spouse:AUGUSTOOLD': 'AD'},
  'Primera esposa de Augusto I de Oldemburgo, entonces príncipe heredero. Murió a los veinte años, tres meses después de su segunda hija.',
  'The first wife of Augustus I of Oldenburg, then hereditary prince. She died at twenty, three months after the birth of her second daughter.',
  [['Tres años de matrimonio', 'Three years of marriage',
   'Hija del príncipe Víctor II de Anhalt-Bernburg-Schaumburg-Hoym y de Amalia de Nassau-Weilburg. Se casó en Schaumburg el 24 de julio de 1817 con el futuro Augusto I de Oldemburgo. Tuvo a Amalia de Oldemburgo, reina de Grecia, y a Federica. Murió en Oldemburgo el 13 de septiembre de 1820. Cinco años después el viudo se casó con su hermana, Ida de Anhalt-Bernburg.',
   'A daughter of Prince Victor II of Anhalt-Bernburg-Schaumburg-Hoym and Amalie of Nassau-Weilburg. She married the future Augustus I of Oldenburg in Schaumburg on 24 July 1817. She had Amalia of Oldenburg, Queen of Greece, and Friederike. She died in Oldenburg on 13 September 1820. Five years later her widower married her sister, Ida of Anhalt-Bernburg.']]);

person('IDAANHOLD', {nombre: 'Ida de Anhalt-Bernburg', dinastia: 'Ascania', reinos: [TO], titulo: 'Princesa', nac: 1804, nacFecha: '1804-03-10', muer: 1828, muerFecha: '1828-03-31', conyuges: ['AUGUSTOOLD'], aliases: ['Ida von Anhalt-Bernburg-Schaumburg-Hoym']},
  ['Ida of Anhalt-Bernburg', 'Hereditary princess of Oldenburg'], {'birth death spouse:AUGUSTOOLD': 'ID'},
  'Segunda esposa de Augusto I de Oldemburgo y hermana de la primera. Fue la madre de Pedro II, el heredero.',
  'The second wife of Augustus I of Oldenburg and the sister of the first. She was the mother of Peter II, the heir.',
  [['La segunda hermana', 'The second sister',
   'Se casó en Schaumburg el 24 de junio de 1825 con el viudo de su hermana Adelaida de Anhalt-Bernburg, el futuro Augusto I de Oldemburgo. En julio de 1827 nació su único hijo, Pedro II de Oldemburgo. Murió en Oldemburgo el 31 de marzo de 1828, a los veinticuatro años, un año antes de que su marido heredara el gobierno.',
   'She married the widower of her sister Adelaide of Anhalt-Bernburg, the future Augustus I of Oldenburg, in Schaumburg on 24 June 1825. Her only child, Peter II of Oldenburg, was born in July 1827. She died in Oldenburg on 31 March 1828, at twenty-four, a year before her husband inherited the government.']]);

person('CECILIASUEOLD', {nombre: 'Cecilia de Suecia', dinastia: HG, reinos: [TO, 'Suecia'], titulo: 'Gran duquesa', nac: 1807, nacFecha: '1807-06-22', muer: 1844, muerFecha: '1844-01-27', padre: 'GUSTAV4ADOLF', conyuges: ['AUGUSTOOLD'], aliases: ['Cäcilie von Schweden', 'Cecilia de Holstein-Gottorp']},
  ['Cecilia of Sweden', 'Grand duchess consort of Oldenburg'], {'birth death father spouse:AUGUSTOOLD': 'CS'},
  'Hija del destronado Gustavo IV Adolfo de Suecia y tercera esposa de Augusto I. Fue la única de las tres que llegó a gran duquesa.',
  'A daughter of the deposed Gustav IV Adolf of Sweden and the third wife of Augustus I. She was the only one of the three to become grand duchess.',
  [['La hija de un rey destronado', 'The daughter of a deposed king',
   'Tenía un año y nueve meses cuando un golpe quitó la corona a su padre, Gustavo IV Adolfo de Suecia. Se casó en Viena el 5 de mayo de 1831 con Augusto I de Oldemburgo. Dos de sus tres hijos murieron de niños. Murió el 27 de enero de 1844, cuatro días después de nacer el tercero, Elimar.',
   'She was a year and nine months old when a coup took the crown from her father, Gustav IV Adolf of Sweden. She married Augustus I of Oldenburg in Vienna on 5 May 1831. Two of her three sons died as children. She died on 27 January 1844, four days after the birth of the third, Elimar.']]);

person('AMALIAGRECIA', {nombre: 'Amalia de Oldemburgo', dinastia: HG, reinos: [TO], titulo: 'Reina consorte', nac: 1818, nacFecha: '1818-12-21', muer: 1875, muerFecha: '1875-05-20', padre: 'AUGUSTOOLD', madre: 'ADELAIDAANHOLD', aliases: ['Amalia de Grecia', 'Amalie von Oldenburg']},
  ['Amalia of Oldenburg', 'Queen consort of Greece'], {'birth death': 'AM', father: 'AM', mother: 'AM AD'},
  'Primera reina de la Grecia moderna, por su matrimonio con Otón de Baviera. Perdió el trono con su marido en 1862.',
  'The first queen of modern Greece, through her marriage to Otto of Bavaria. She lost the throne with her husband in 1862.',
  [['Reina en Atenas', 'Queen in Athens',
   'Hija de Augusto I de Oldemburgo y de Adelaida de Anhalt-Bernburg, quedó huérfana de madre antes de cumplir dos años. Se casó en Oldemburgo el 22 de noviembre de 1836 con el rey Otón de Grecia, hijo de Luis I de Baviera. No tuvieron hijos. Una revuelta los expulsó en 1862 y vivieron en Bamberg, donde ella murió el 20 de mayo de 1875.',
   'A daughter of Augustus I of Oldenburg and Adelaide of Anhalt-Bernburg, she lost her mother before she was two. She married King Otto of Greece, a son of Ludwig I of Bavaria, in Oldenburg on 22 November 1836. They had no children. A revolt drove them out in 1862 and they lived in Bamberg, where she died on 20 May 1875.']]);

person('PEDRO2OLD', {nombre: 'Pedro II de Oldemburgo', dinastia: HG, reinos: [TO], titulo: 'Gran duque', nac: 1827, nacFecha: '1827-07-08', muer: 1900, muerFecha: '1900-06-13', padre: 'AUGUSTOOLD', madre: 'IDAANHOLD', conyuges: ['ISABELALTENBOLD'], aliases: ['Nicolás Federico Pedro de Oldemburgo', 'Nikolaus Friedrich Peter von Oldenburg'],
  gobiernos: [gov(TO, 1853, 1900, 'Gran duque', 'gran_ducado', 'Oldemburgo entró en la Confederación de Alemania del Norte y, en 1871, en el Imperio alemán.', 'Oldenburg joined the North German Confederation and, in 1871, the German Empire.')]},
  ['Peter II of Oldenburg', 'Grand Duke of Oldenburg'], {'birth death father mother': 'P2', gov: 'P2 P2G', 'spouse:ISABELALTENBOLD': 'EA'},
  'Gran duque de Oldemburgo durante cuarenta y siete años. Salvó su estado aliándose con Prusia en 1866 y fracasó al reclamar Schleswig y Holstein.',
  'Grand Duke of Oldenburg for forty-seven years. He saved his state by allying with Prussia in 1866 and failed in his claim to Schleswig and Holstein.',
  [['Entre Prusia y los ducados', 'Between Prussia and the duchies',
   'Hijo de Augusto I de Oldemburgo y de Ida de Anhalt-Bernburg, heredó en 1853. Cedió a Prusia el lugar donde se construyó Wilhelmshaven. Cuando estalló la cuestión de Schleswig y Holstein presentó sus propios derechos de familia, sin apoyo de nadie. En 1866 se puso del lado de Prusia y su estado sobrevivió.',
   'A son of Augustus I of Oldenburg and Ida of Anhalt-Bernburg, he inherited in 1853. He ceded to Prussia the place where Wilhelmshaven was built. When the question of Schleswig and Holstein broke out he put forward his own family claims, with nobody’s support. In 1866 he sided with Prussia and his state survived.'],
  ['Un príncipe conservador', 'A conservative prince',
   'La revolución de 1848 lo hizo desconfiar del sistema constitucional, aunque lo respetó. Propuso sin éxito una cámara de príncipes para el Imperio. En su largo gobierno se modernizaron la administración, los caminos y el comercio. Murió en Rastede el 13 de junio de 1900 y le sucedió su hijo Federico Augusto, último gran duque.',
   'The revolution of 1848 made him distrust the constitutional system, although he respected it. He proposed without success a chamber of princes for the Empire. During his long government the administration, roads and trade were modernised. He died at Rastede on 13 June 1900 and was succeeded by his son Frederick Augustus, the last grand duke.']]);

person('ISABELALTENBOLD', {nombre: 'Isabel de Sajonia-Altenburgo', dinastia: 'Wettin', reinos: [TO], titulo: 'Gran duquesa', nac: 1826, nacFecha: '1826-03-26', muer: 1896, muerFecha: '1896-02-02', conyuges: ['PEDRO2OLD'], aliases: ['Elisabeth von Sachsen-Altenburg']},
  ['Elisabeth of Saxe-Altenburg', 'Grand duchess consort of Oldenburg'], {'birth death spouse:PEDRO2OLD': 'EA'},
  'Hija del duque José de Sajonia-Altenburgo y gran duquesa de Oldemburgo durante más de cuarenta años.',
  'A daughter of Duke Joseph of Saxe-Altenburg and Grand Duchess of Oldenburg for more than forty years.',
  [['Una princesa de Altenburgo', 'A princess of Altenburg',
   'Nació en Hildburghausen y se casó en Altenburgo el 10 de febrero de 1852 con Pedro II de Oldemburgo, un año antes de que él heredara. Tuvieron dos hijos: Federico Augusto, último gran duque, y Jorge Luis. Era hermana de Alejandra, casada con el gran duque Constantino de Rusia. Murió en Oldemburgo el 2 de febrero de 1896.',
   'She was born in Hildburghausen and married Peter II of Oldenburg in Altenburg on 10 February 1852, a year before he inherited. They had two sons: Frederick Augustus, the last grand duke, and George Louis. She was a sister of Alexandra, who married Grand Duke Constantine of Russia. She died in Oldenburg on 2 February 1896.']]);

person('JUANSOND', {nombre: 'Juan de Sonderburg', sobrenombre: 'el Joven', dinastia: TO, reinos: ['Schleswig', 'Holstein'], titulo: 'Duque', nac: 1545, nacFecha: '1545-03-25', muer: 1622, muerFecha: '1622-10-09', padre: 'CHRISTIAN3DEN', madre: 'DOROTHEALAUDEN', conyuges: ['ISABELGRUBSOND'], aliases: ['Juan el Joven de Schleswig-Holstein-Sonderburg', 'Hans den Yngre', 'Johann der Jüngere']},
  ['John of Sonderburg', 'Duke of Schleswig-Holstein-Sonderburg', 'the Younger'], {'birth death father mother': 'JS', 'spouse:ISABELGRUBSOND': 'EG'},
  'Hijo menor de Cristián III de Dinamarca y fundador de la rama de Sonderburg. De él descienden los reyes de Dinamarca desde 1863.',
  'A younger son of Christian III of Denmark and the founder of the Sonderburg branch. The kings of Denmark since 1863 descend from him.',
  [['Un duque sin estados', 'A duke without an estate vote',
   'Hijo de Cristián III de Dinamarca y de Dorotea de Sajonia-Lauenburgo. En 1564 su hermano Federico II de Dinamarca le dio la isla de Als, Sonderburg, Plön y otras tierras. Fue señor de ellas, pero los estados de los ducados no lo reconocieron como soberano. Construyó el castillo de Glücksburg.',
   'A son of Christian III of Denmark and Dorothea of Saxe-Lauenburg. In 1564 his brother Frederick II of Denmark gave him the island of Als, Sonderburg, Plön and other lands. He was their lord, but the estates of the duchies did not recognise him as a sovereign. He built Glücksburg castle.'],
  ['Una familia enorme', 'A huge family',
   'Tuvo más de veinte hijos de dos matrimonios, con Isabel de Brunswick-Grubenhagen y con Inés Eduvigis de Anhalt, viuda del elector Augusto de Sajonia. Repartió sus tierras entre los varones, y de ahí salieron muchas ramas pequeñas. De Alejandro de Sonderburg vienen las de Augustenburg, Beck y la moderna Glücksburg.',
   'He had more than twenty children from two marriages, to Elisabeth of Brunswick-Grubenhagen and to Agnes Hedwig of Anhalt, widow of Elector Augustus of Saxony. He divided his lands among his sons, and many small branches came from this. Those of Augustenburg, Beck and the modern Glücksburg come from Alexander of Sonderburg.']]);

person('ISABELGRUBSOND', {nombre: 'Isabel de Brunswick-Grubenhagen', dinastia: 'Welf', reinos: ['Schleswig'], titulo: 'Duquesa consorte', nac: 1550, nacFecha: '1550-03-20', muer: 1586, muerFecha: '1586-02-11', conyuges: ['JUANSOND'], aliases: ['Elisabeth von Braunschweig-Grubenhagen']},
  ['Elisabeth of Brunswick-Grubenhagen', 'Duchess consort of Sonderburg'], {'birth death spouse:JUANSOND': 'EG'},
  'Primera esposa de Juan de Sonderburg y antepasada de todas sus ramas duraderas.',
  'The first wife of John of Sonderburg and the ancestress of all his lasting branches.',
  [['Una boda en Kolding', 'A wedding in Kolding',
   'Hija del duque Ernesto V de Brunswick-Grubenhagen y de Margarita de Pomerania. Se casó en Kolding el 19 de septiembre de 1568 con Juan de Sonderburg, hermano del rey de Dinamarca. Murió en Osterholm, en la isla de Als, el 11 de febrero de 1586. Alejandro de Sonderburg, su hijo, continuó la línea principal.',
   'A daughter of Duke Ernest V of Brunswick-Grubenhagen and Margaret of Pomerania. She married John of Sonderburg, a brother of the King of Denmark, in Kolding on 19 September 1568. She died at Osterholm, on the island of Als, on 11 February 1586. Alexander of Sonderburg, her son, continued the main line.']]);

person('ALEJANDROSOND', {nombre: 'Alejandro de Sonderburg', dinastia: TO, reinos: ['Schleswig'], titulo: 'Duque', nac: 1573, nacFecha: '1573-02-20', muer: 1627, muerFecha: '1627-05-13', padre: 'JUANSOND', madre: 'ISABELGRUBSOND', conyuges: ['DOROTEASCHWARZ'], aliases: ['Alejandro de Schleswig-Holstein-Sonderburg', 'Alexander von Sonderburg']},
  ['Alexander of Sonderburg', 'Duke of Schleswig-Holstein-Sonderburg'], {'birth death father mother': 'AGS', 'spouse:DOROTEASCHWARZ': 'DS'},
  'Hijo de Juan de Sonderburg y antepasado común de las casas de Augustenburg, Beck y Glücksburg.',
  'A son of John of Sonderburg and the common ancestor of the houses of Augustenburg, Beck and Glücksburg.',
  [['Cinco años de duque', 'Duke for five years',
   'Vivió desde 1605 en Beck, cerca de Minden, y heredó Sonderburg en 1622. Se casó en Oldemburgo el 26 de noviembre de 1605 con Dorotea de Schwarzburgo, con la que tuvo once hijos. Sofía Catalina de Sonderburg fue la última condesa de Oldemburgo; Augusto Felipe de Beck fundó la rama de la que salió la casa real danesa.',
   'From 1605 he lived at Beck, near Minden, and he inherited Sonderburg in 1622. He married Dorothea of Schwarzburg in Oldenburg on 26 November 1605 and had eleven children with her. Sophie Catherine of Sonderburg was the last Countess of Oldenburg; Augustus Philip of Beck founded the branch from which the Danish royal house came.']]);

person('DOROTEASCHWARZ', {nombre: 'Dorotea de Schwarzburgo', reinos: ['Schleswig'], titulo: 'Duquesa consorte', nac: 1579, nacFecha: '1579-08-23', muer: 1639, muerFecha: '1639-07-05', conyuges: ['ALEJANDROSOND'], aliases: ['Dorothea von Schwarzburg-Sondershausen']},
  ['Dorothea of Schwarzburg', 'Duchess consort of Sonderburg'], {'birth death spouse:ALEJANDROSOND': 'DS'},
  'Esposa de Alejandro de Sonderburg y madre de once hijos. Por su madre era nieta de Antonio I de Oldemburgo.',
  'The wife of Alexander of Sonderburg and the mother of eleven children. Through her mother she was a granddaughter of Anton I of Oldenburg.',
  [['Entre Sondershausen y Als', 'Between Sondershausen and Als',
   'Era hija del conde Juan Günther I de Schwarzburgo-Sondershausen, casado en 1566 con Ana, hija de Antonio I de Oldemburgo. Se casó en Oldemburgo en 1605 con Alejandro de Sonderburg. Viuda en 1627, vio a su hija Sofía Catalina de Sonderburg casarse con el conde Antonio Günther. Murió en Gammelgaard, en la isla de Als, el 5 de julio de 1639.',
   'She was a daughter of Count John Günther I of Schwarzburg-Sondershausen, who had married Anna, daughter of Anton I of Oldenburg, in 1566. She married Alexander of Sonderburg in Oldenburg in 1605. Widowed in 1627, she saw her daughter Sophie Catherine of Sonderburg marry Count Anton Günther. She died at Gammelgaard, on the island of Als, on 5 July 1639.']]);

person('ANTON2DELMEN', {nombre: 'Antonio II de Delmenhorst', dinastia: TO, reinos: [TO], titulo: 'Conde', nac: 1550, nacFecha: '1550-09-08', muer: 1619, muerFecha: '1619-10-25', padre: 'ANTON1OLD', madre: 'SOFIASAJLAUOLD', aliases: ['Antonio II de Oldemburgo-Delmenhorst', 'Anton II. von Delmenhorst']},
  ['Anton II of Delmenhorst', 'Count of Oldenburg-Delmenhorst'], {'birth death': 'A2', 'father mother': 'SL A2'},
  'Hijo menor de Antonio I de Oldemburgo. Obligó a su hermano a dividir la herencia y tuvo su corte en Delmenhorst.',
  'A younger son of Anton I of Oldenburg. He forced his brother to divide the inheritance and held his court at Delmenhorst.',
  [['El pleito entre hermanos', 'The brothers’ lawsuit',
   'En 1577 obtuvo por diez años las rentas de Delmenhorst, Harpstedt y Varel. Veinte años después una sentencia del Consejo Áulico confirmó el reparto completo con Juan VII de Oldemburgo. Se casó en 1600 con Sibila Isabel de Brunswick-Dannenberg y tuvo once hijos. Con la muerte del último varón, Cristián, en 1647, Delmenhorst volvió a Antonio Günther de Oldemburgo.',
   'In 1577 he obtained the revenues of Delmenhorst, Harpstedt and Varel for ten years. Twenty years later a judgment of the Aulic Council confirmed the full division with John VII of Oldenburg. In 1600 he married Sibylle Elisabeth of Brunswick-Dannenberg and had eleven children. With the death of the last son, Christian, in 1647, Delmenhorst returned to Anton Günther of Oldenburg.']]);

person('SIDONIAOLD', {nombre: 'Sidonia de Oldemburgo-Delmenhorst', dinastia: TO, reinos: [TO], titulo: 'Duquesa consorte', nac: 1611, nacFecha: '1611-06-10', muer: 1650, muerFecha: '1650-01-01', padre: 'ANTON2DELMEN', conyuges: ['AUGUSTOFELIPEBECK'], aliases: ['Sidonie von Oldenburg', 'Abadesa de Herford']},
  ['Sidonia of Oldenburg-Delmenhorst', 'Duchess consort of Sonderburg-Beck'], {birth: 'SI', 'death spouse:AUGUSTOFELIPEBECK': 'SI', father: 'SI AP2'},
  'Abadesa de Herford que dejó el convento en 1649 para casarse con el viudo de su hermana. Murió medio año después.',
  'The abbess of Herford who left her abbey in 1649 to marry her sister’s widower. She died half a year later.',
  [['De abadesa a duquesa', 'From abbess to duchess',
   'Hija de Antonio II de Delmenhorst, fue canonesa en Quedlinburg y abadesa de Herford desde 1640. Su hermana Clara, casada con Augusto Felipe de Beck, había muerto en enero de 1647. Sidonia renunció a la abadía y se casó con él en junio de 1649. Murió en Beck el 1 de enero de 1650.',
   'A daughter of Anton II of Delmenhorst, she was a canoness at Quedlinburg and abbess of Herford from 1640. Her sister Clara, who had married Augustus Philip of Beck, had died in January 1647. Sidonia resigned the abbey and married him in June 1649. She died at Beck on 1 January 1650.']]);

person('AUGUSTOFELIPEBECK', {nombre: 'Augusto Felipe de Beck', dinastia: TO, reinos: ['Schleswig'], titulo: 'Duque', nac: 1612, muer: 1675, padre: 'ALEJANDROSOND', madre: 'DOROTEASCHWARZ', conyuges: ['SIDONIAOLD'], aliases: ['Augusto Felipe de Schleswig-Holstein-Sonderburg-Beck', 'August Philipp von Beck']},
  ['Augustus Philip of Beck', 'Duke of Schleswig-Holstein-Sonderburg-Beck'], {'birth death father mother': 'AP', 'spouse:SIDONIAOLD': 'AP2'},
  'Fundador de la rama de Beck, llamada así por una finca de Westfalia. De ella desciende la casa real de Dinamarca.',
  'The founder of the Beck branch, named after an estate in Westphalia. The royal house of Denmark descends from it.',
  [['Un duque con una finca', 'A duke with an estate',
   'Hijo de Alejandro de Sonderburg y de Dorotea de Schwarzburgo, recibió la finca de Beck, cerca de Minden. Se casó tres veces: con Clara de Oldemburgo-Delmenhorst, con su hermana Sidonia de Oldemburgo-Delmenhorst y con María Sibila de Nassau-Saarbrücken, madre de Federico Luis de Beck. Los duques de esta rama no gobernaban y vivieron de las armas al servicio de otros príncipes.',
   'A son of Alexander of Sonderburg and Dorothea of Schwarzburg, he received the estate of Beck, near Minden. He married three times: Clara of Oldenburg-Delmenhorst, her sister Sidonia of Oldenburg-Delmenhorst, and Marie Sibylle of Nassau-Saarbrücken, mother of Frederick Louis of Beck. The dukes of this branch did not rule and lived by soldiering for other princes.']]);

person('FEDERICOLUISBECK', {nombre: 'Federico Luis de Beck', dinastia: TO, reinos: ['Prusia'], titulo: 'Duque', nac: 1653, nacFecha: '1653-04-06', muer: 1728, muerFecha: '1728-03-07', padre: 'AUGUSTOFELIPEBECK', aliases: ['Federico Luis de Schleswig-Holstein-Sonderburg-Beck', 'Friedrich Ludwig von Beck']},
  ['Frederick Louis of Beck', 'Duke of Sonderburg-Beck, Prussian field marshal'], {'birth death': 'FL', father: 'FLF'},
  'Duque de Beck y mariscal del ejército prusiano. Fue gobernador general en Königsberg.',
  'Duke of Beck and a field marshal in the Prussian army. He was governor general in Königsberg.',
  [['Al servicio de Prusia', 'In Prussian service',
   'Hijo de Augusto Felipe de Beck, llegó a mariscal de campo y a gobernador general de la Prusia ducal. Se casó en Augustenburg el 1 de enero de 1685 con Luisa Carlota de Augustenburg y tuvo trece hijos. Uno de ellos, Federico Guillermo de Beck, fue también mariscal prusiano; otro, Pedro Augusto, mandó tropas rusas y continuó la línea. Murió en Königsberg el 7 de marzo de 1728.',
   'A son of Augustus Philip of Beck, he rose to field marshal and governor general in ducal Prussia. He married Louise Charlotte of Augustenburg in Augustenburg on 1 January 1685 and had thirteen children. One of them, Frederick William of Beck, was also a Prussian field marshal; another, Peter Augustus, commanded Russian troops and continued the line. He died in Königsberg on 7 March 1728.']]);

person('FEDGUILLERMOBECK', {nombre: 'Federico Guillermo de Beck', dinastia: TO, reinos: ['Prusia'], titulo: 'Duque', nac: 1687, nacFecha: '1687-06-18', muer: 1749, muerFecha: '1749-11-11', padre: 'FEDERICOLUISBECK', conyuges: ['URSULADOHNA'], aliases: ['Federico Guillermo II de Schleswig-Holstein-Sonderburg-Beck', 'Friedrich Wilhelm von Beck']},
  ['Frederick William of Beck', 'Duke of Sonderburg-Beck, Prussian field marshal'], {'birth death father': 'FW', 'spouse:URSULADOHNA': 'UD'},
  'Duque de Beck y mariscal prusiano, como su padre. Es el abuelo de Pedro Federico Luis, duque de Oldemburgo.',
  'Duke of Beck and a Prussian field marshal, like his father. He was the grandfather of Peter Frederick Louis, Duke of Oldenburg.',
  [['Mariscal en Königsberg', 'Marshal in Königsberg',
   'Hijo de Federico Luis de Beck. Se casó primero con la condesa polaca Luisa Felicitas Los, viuda dos veces, y en 1721 con Úrsula Ana de Dohna. De este matrimonio nacieron Sofía Carlota de Holstein-Sonderburg-Beck, esposa de Jorge Luis de Holstein-Gottorp, y Federico Guillermo, muerto en la batalla de Praga de 1757. Murió en Königsberg el 11 de noviembre de 1749.',
   'A son of Frederick Louis of Beck. He married first the Polish countess Louise Felicitas Los, twice a widow, and in 1721 Ursula Anna of Dohna. The children of this marriage were Sophie Charlotte of Holstein-Sonderburg-Beck, wife of George Louis of Holstein-Gottorp, and Frederick William, killed at the battle of Prague in 1757. He died in Königsberg on 11 November 1749.']],
  {como: 'padre', hijos: {SOFIACHARBECK: 'UD'}});

person('URSULADOHNA', {nombre: 'Úrsula Ana de Dohna', reinos: ['Prusia'], titulo: 'Duquesa consorte', nac: 1700, nacFecha: '1700-12-31', muer: 1761, muerFecha: '1761-03-17', conyuges: ['FEDGUILLERMOBECK'], aliases: ['Ursula Anna zu Dohna-Schlodien']},
  ['Ursula Anna of Dohna', 'Duchess consort of Sonderburg-Beck'], {'birth death spouse:FEDGUILLERMOBECK': 'UD'},
  'Noble prusiana de la familia Dohna y duquesa de Beck. Su hija Sofía Carlota fue la abuela del primer gran duque de Oldemburgo.',
  'A Prussian noblewoman of the Dohna family and Duchess of Beck. Her daughter Sophie Charlotte was the grandmother of the first Grand Duke of Oldenburg.',
  [['Una familia de Prusia Oriental', 'An East Prussian family',
   'Hija del burgrave Cristóbal de Dohna, nació en Carwinden el último día de 1700. Se casó en Schlodien el 5 de noviembre de 1721 con Federico Guillermo de Beck. Su hija Sofía Carlota de Holstein-Sonderburg-Beck se casó primero con otro Dohna y después con Jorge Luis de Holstein-Gottorp. Murió en Königsberg el 17 de marzo de 1761.',
   'A daughter of Burgrave Christopher of Dohna, she was born at Carwinden on the last day of 1700. She married Frederick William of Beck at Schlodien on 5 November 1721. Her daughter Sophie Charlotte of Holstein-Sonderburg-Beck married first another Dohna and then George Louis of Holstein-Gottorp. She died in Königsberg on 17 March 1761.']],
  {como: 'madre', hijos: {SOFIACHARBECK: 'UD'}});

person('MARIAHESSEDIN', {nombre: 'María Sofía de Hesse-Kassel', dinastia: 'Hesse', reinos: ['Dinamarca', 'Noruega'], titulo: 'Reina consorte', nac: 1767, nacFecha: '1767-10-28', muer: 1852, muerFecha: '1852-03-21', aliases: ['María de Hesse-Kassel, reina de Dinamarca', 'Marie Sophie Frederikke']},
  ['Marie Sophie of Hesse-Kassel', 'Queen consort of Denmark and Norway'], {'birth death': 'MH'},
  'Esposa de Federico VI de Dinamarca y última reina de Dinamarca y Noruega juntas. De sus ocho hijos solo dos hijas llegaron a adultas.',
  'The wife of Frederick VI of Denmark and the last queen of Denmark and Norway together. Of her eight children only two daughters reached adulthood.',
  [['Dos coronas y luego una', 'Two crowns and then one',
   'Hija del landgrave Carlos de Hesse-Kassel y de Luisa de Dinamarca, se casó en Gottorp el 31 de julio de 1790 con su primo Federico VI de Dinamarca, que gobernaba por su padre enfermo. Fue reina desde 1808; Noruega se perdió en 1814. Su hija Carolina se casó con el príncipe Fernando y Guillermina de Dinamarca, con Federico VII de Dinamarca. Murió el 21 de marzo de 1852.',
   'A daughter of Landgrave Charles of Hesse-Kassel and Louise of Denmark, she married her cousin Frederick VI of Denmark, who was governing for his sick father, at Gottorp on 31 July 1790. She was queen from 1808; Norway was lost in 1814. Her daughter Caroline married Prince Ferdinand, and Wilhelmina of Denmark married Frederick VII of Denmark. She died on 21 March 1852.']],
  {esposos: {FRED6DEN: 'MH'}});

person('CARLOTAMECKDIN', {nombre: 'Carlota Federica de Mecklemburgo-Schwerin', dinastia: 'Mecklemburgo', reinos: ['Dinamarca'], titulo: 'Princesa', nac: 1784, nacFecha: '1784-12-04', muer: 1840, muerFecha: '1840-07-13', padre: 'FREDFRANZ1MECK', aliases: ['Charlotte Friederike von Mecklenburg-Schwerin']},
  ['Charlotte Frederica of Mecklenburg-Schwerin', 'Princess of Denmark'], {'birth death father': 'CM'},
  'Primera esposa del futuro Cristián VIII de Dinamarca y madre de Federico VII. El matrimonio se disolvió en 1810 y no volvió a ver a su hijo.',
  'The first wife of the future Christian VIII of Denmark and the mother of Frederick VII. The marriage was dissolved in 1810 and she never saw her son again.',
  [['Del divorcio a Roma', 'From divorce to Rome',
   'Hija de Federico Francisco I de Mecklemburgo-Schwerin, se casó en Ludwigslust el 21 de junio de 1806 con su primo, el futuro Cristián VIII de Dinamarca. En 1808 nació Federico VII de Dinamarca. Tras el divorcio, el 31 de marzo de 1810, dejó Copenhague. Pasó sus últimos años en Italia y murió en Roma el 13 de julio de 1840; está enterrada en el Camposanto Teutónico.',
   'A daughter of Frederick Francis I of Mecklenburg-Schwerin, she married her cousin, the future Christian VIII of Denmark, in Ludwigslust on 21 June 1806. Frederick VII of Denmark was born in 1808. After the divorce, on 31 March 1810, she left Copenhagen. She spent her last years in Italy and died in Rome on 13 July 1840; she is buried in the Campo Santo Teutonico.']],
  {esposos: {CHRISTIAN8DEN: 'CM'}});

person('CAROLINAAUGDIN', {nombre: 'Carolina Amalia de Augustenburg', dinastia: TO, reinos: ['Dinamarca'], titulo: 'Reina consorte', nac: 1796, nacFecha: '1796-06-28', muer: 1881, muerFecha: '1881-03-09', aliases: ['Carolina Amalia de Dinamarca', 'Caroline Amalie af Augustenborg']},
  ['Caroline Amalie of Augustenburg', 'Queen consort of Denmark'], {'birth death': 'KA'},
  'Segunda esposa de Cristián VIII de Dinamarca y reina desde 1839. Por su madre era nieta de Cristián VII.',
  'The second wife of Christian VIII of Denmark and queen from 1839. Through her mother she was a granddaughter of Christian VII.',
  [['Entre Dinamarca y los ducados', 'Between Denmark and the duchies',
   'Hija del duque Federico Cristián II de Augustenburg y de Luisa Augusta de Dinamarca. Se casó en Augustenburg el 22 de mayo de 1815 con Cristián VIII de Dinamarca, y no tuvieron hijos. Su hermano, el duque de Augustenburg, reclamó Schleswig y Holstein contra la corona danesa. Vivió treinta y tres años de viudedad y murió en Copenhague el 9 de marzo de 1881.',
   'A daughter of Duke Frederick Christian II of Augustenburg and Louise Augusta of Denmark. She married Christian VIII of Denmark in Augustenburg on 22 May 1815, and they had no children. Her brother, the Duke of Augustenburg, claimed Schleswig and Holstein against the Danish crown. She was a widow for thirty-three years and died in Copenhagen on 9 March 1881.']],
  {esposos: {CHRISTIAN8DEN: 'KA'}});

person('FRED7DEN', {nombre: 'Federico VII de Dinamarca', dinastia: TO, reinos: ['Dinamarca'], titulo: 'Rey', nac: 1808, nacFecha: '1808-10-06', muer: 1863, muerFecha: '1863-11-15', padre: 'CHRISTIAN8DEN', madre: 'CARLOTAMECKDIN', conyuges: ['GUILLERMINADIN'], aliases: ['Frederik VII'],
  gobiernos: [gov('Dinamarca', 1848, 1863, 'Rey', 'reinado', 'Último rey de la línea principal de Oldemburgo; aceptó la constitución de 1849.', 'The last king of the main Oldenburg line; he accepted the constitution of 1849.')]},
  ['Frederick VII of Denmark', 'King of Denmark'], {'birth death gov': 'F7', 'father mother': 'F7P', 'spouse:GUILLERMINADIN': 'WD'},
  'Último rey de Dinamarca de la línea que empezó con Cristián I en 1448. Puso fin al absolutismo y murió sin hijos.',
  'The last King of Denmark of the line that began with Christian I in 1448. He ended absolutism and died without children.',
  [['El fin del absolutismo', 'The end of absolutism',
   'Hijo de Cristián VIII de Dinamarca y de Carlota Federica de Mecklemburgo-Schwerin, heredó en enero de 1848. En marzo cedió ante las manifestaciones de Copenhague y en junio de 1849 firmó la constitución. Los ducados de Schleswig y Holstein se levantaron el mismo año de su subida al trono, y la guerra duró hasta 1851.',
   'A son of Christian VIII of Denmark and Charlotte Frederica of Mecklenburg-Schwerin, he inherited in January 1848. In March he gave way to demonstrations in Copenhagen, and in June 1849 he signed the constitution. The duchies of Schleswig and Holstein rose in the year of his accession, and the war lasted until 1851.'],
  ['Una corona sin herederos', 'A crown without heirs',
   'Se casó con Guillermina de Dinamarca, con Carolina de Mecklemburgo-Strelitz y, en 1850, con la antigua bailarina Louise Rasmussen, condesa Danner. No tuvo hijos. Murió en el castillo de Glücksburg el 15 de noviembre de 1863 y le sucedió Cristián IX, de la rama de Glücksburg, que descendía de Juan de Sonderburg.',
   'He married Wilhelmina of Denmark, Caroline of Mecklenburg-Strelitz and, in 1850, the former dancer Louise Rasmussen, Countess Danner. He had no children. He died in Glücksburg castle on 15 November 1863 and was succeeded by Christian IX, of the Glücksburg branch, who descended from John of Sonderburg.']]);

person('GUILLERMINADIN', {nombre: 'Guillermina de Dinamarca', dinastia: TO, reinos: ['Dinamarca'], titulo: 'Princesa', nac: 1808, nacFecha: '1808-01-18', muer: 1891, muerFecha: '1891-05-30', padre: 'FRED6DEN', madre: 'MARIAHESSEDIN', conyuges: ['FRED7DEN'], aliases: ['Vilhelmine de Dinamarca', 'Vilhelmine Marie']},
  ['Wilhelmina of Denmark', 'Princess of Denmark, duchess of Glücksburg'], {'birth death spouse:FRED7DEN': 'WD', 'father mother': 'MH WDP WD'},
  'Hija menor de Federico VI de Dinamarca. Su boda con el futuro Federico VII debía unir las dos ramas de la familia y acabó en divorcio.',
  'The youngest daughter of Frederick VI of Denmark. Her marriage to the future Frederick VII was meant to unite the two branches of the family and ended in divorce.',
  [['Dos matrimonios', 'Two marriages',
   'Hija de Federico VI de Dinamarca y de María Sofía de Hesse-Kassel, que no tenían hijos varones vivos. Se casó en Copenhague el 1 de noviembre de 1828 con su primo segundo Federico VII de Dinamarca; se separaron en 1834 y se divorciaron en 1837. Al año siguiente se casó con el duque Carlos de Glücksburg, hermano mayor del futuro Cristián IX. Murió en Glücksburg el 30 de mayo de 1891.',
   'A daughter of Frederick VI of Denmark and Marie Sophie of Hesse-Kassel, who had no surviving sons. She married her second cousin Frederick VII of Denmark in Copenhagen on 1 November 1828; they separated in 1834 and divorced in 1837. The following year she married Duke Charles of Glücksburg, elder brother of the future Christian IX. She died in Glücksburg on 30 May 1891.']]);

// Danish kings who ruled the county between the last count and the exchange of 1773; their other governments stay as they were.
const reino = (territorio, desde, hasta, extra = {}) => ({territorio, desde, hasta, titulo: 'Rey', clase: 'reinado', condicion: 'efectivo', ...extra});
const SCH = 'Gobierno de la Corona sobre el ducado reunido jurídicamente en 1721. Conserva leyes e instituciones ducales; no se retrotrae a las partes de Gottorp anteriores a la incorporación.';
const ducado = (territorio, desde, hasta, nota, extra = {}) => ({territorio, desde, hasta, titulo: 'Duque', clase: 'ducado', condicion: 'efectivo', nota, ...extra});
const danes = (desde, hasta) => conde(desde, hasta, ...(desde === 1667 ? ['Heredó el condado con el acuerdo de Antonio Günther; lo compartía en derecho con Holstein-Gottorp.', 'He inherited the county under Anton Günther’s settlement; in law he shared it with Holstein-Gottorp.']
  : hasta === 1773 ? ['Entregó el condado en diciembre de 1773 a cambio de la parte de Holstein de los Gottorp.', 'He handed over the county in December 1773 in exchange for the Gottorp share of Holstein.'] : ['El condado, heredado en 1667, se gobernaba desde Copenhague.', 'The county, inherited in 1667, was governed from Copenhagen.']));
const danish = (id, desde, hasta, gobiernos, keys = 'DK DKA') => change(id, {reinos: [...new Set(gobiernos.map(g => g.territorio)), 'Oldemburgo'], gobiernos: [...gobiernos, danes(desde, hasta)]}, {[`gov:${gobiernos.length}`]: keys});
change('CRISTIAN1NORD', {reinos: ['Dinamarca', 'Noruega', 'Suecia', 'Oldemburgo'], gobiernos: [reino('Dinamarca', 1448, 1481), reino('Noruega', 1450, 1481), reino('Suecia', 1457, 1464),
  conde(1440, 1450, 'Con sus hermanos; al ser elegido rey les fue cediendo su parte.', 'With his brothers; once elected king he gave up his share to them.')]}, {'gov:3': 'CR CRN'});
danish('FRED3DEN', 1667, 1670, [reino('Dinamarca', 1648, 1670), reino('Noruega', 1648, 1670)]);
danish('CHRISTIAN5DEN', 1670, 1699, [reino('Dinamarca', 1670, 1699), reino('Noruega', 1670, 1699)]);
danish('FRED4DEN', 1699, 1730, [reino('Dinamarca', 1699, 1730), reino('Noruega', 1699, 1730), ducado('Schleswig', 1721, 1730, SCH)]);
danish('CHRISTIAN6DEN', 1730, 1746, [reino('Dinamarca', 1730, 1746), reino('Noruega', 1730, 1746), ducado('Schleswig', 1730, 1746, SCH)]);
danish('FRED5DEN', 1746, 1766, [reino('Dinamarca', 1746, 1766), reino('Noruega', 1746, 1766), ducado('Schleswig', 1746, 1766, SCH)]);
const C7 = {hastaFecha: '1808-03-13', calendarioFechas: 'gregoriano'};
danish('CHRISTIAN7DEN', 1766, 1773, [reino('Dinamarca', 1766, 1808, C7), reino('Noruega', 1766, 1808, C7),
  ducado('Holstein', 1773, 1808, 'Por el canje de 1773 (Mageskiftet) recibe de Pablo de Holstein-Gottorp la parte gottorpiana, entregada en Kiel el 16 de noviembre, y queda como duque de todo Holstein.', C7), ducado('Schleswig', 1766, 1808, SCH, C7)], 'DK DKE');
export const {PEOPLE, LINKS} = result();
