// 7.18.0: the rulers of Lippe and Schaumburg-Lippe in 1789–1815, from the Deutsche Biographie (ADB and NDB).
const source = (title, url, locator, locatorEn) => ({title, url, locator, locatorEn});
const simonAugust = source('Deutsche Biographie · Simon August, Graf zur Lippe (NDB 24, 2010)', 'https://www.deutsche-biographie.de/sfz51805.html',
  'Simón Augusto, «† 1. 5. 1782 Detmold»; su hermano Luis Enrique Adolfo fue «Regent f. Leopold I.»; la elevación de Lippe a principado «erfolgte 1789 nach S. s Tod»; Paulina, «1802 Regentin», gobernó «1802–20».',
  'Simon August, “† 1. 5. 1782 Detmold”; his brother Louis Henry Adolphus was “Regent f. Leopold I.”; Lippe’s elevation to a principality “erfolgte 1789 nach S. s Tod”; Pauline, “1802 Regentin”, ruled “1802–20”.');
const pauline = source('Rudolf Falkmann · Paulina, Fürstin zur Lippe · Allgemeine Deutsche Biographie 25 (1887)', 'https://www.deutsche-biographie.de/sfz51804.html',
  'Leopoldo murió «schon am 4. Februar 1802 mit Hinterlassung von zwei Söhnen»; a Paulina se le confió la tutela y la regencia, que ejerció «18 Jahre lang».',
  'Leopold died “schon am 4. Februar 1802 mit Hinterlassung von zwei Söhnen”; Pauline was entrusted with the guardianship and regency, which she exercised “18 Jahre lang”.');
const juliane = source('Horst-Rüdiger Jarck · Juliane, Gräfin zu Schaumburg-Lippe · Neue Deutsche Biographie 10 (1974)', 'https://www.deutsche-biographie.de/sfz37974.html',
  'Juliane, «† 9.11.1799 Bückeburg»; casada con Felipe Ernesto (1723–87), conde reinante desde 1777; a la muerte de este, en febrero de 1787, asumió la tutela de su hijo Jorge Guillermo.',
  'Juliane, “† 9.11.1799 Bückeburg”; married to Philip Ernest (1723–87), reigning count from 1777; on his death in February 1787 she took over the guardianship of her son George William.');
const family = source('Deutsche Biographie · Schaumburg-Lippe, Grafen und Fürsten (NDB 22, 2005), artículo de familia', 'https://www.deutsche-biographie.de/sfz111133.html',
  'Al morir Felipe Ernesto († 1787), Juliane tomó la tutela con Wallmoden-Gimborn; «Georg Wilhelm nahm 1807 aus eigenem Recht den Fürstentitel an und trat zusammen mit Lippe dem Rheinbund bei».',
  'On Philip Ernest’s death († 1787), Juliane took the guardianship with Wallmoden-Gimborn; “Georg Wilhelm nahm 1807 aus eigenem Recht den Fürstentitel an und trat zusammen mit Lippe dem Rheinbund bei”.');
const georgWilhelm = source('Preuß · Georg Wilhelm, Fürst zu Schaumburg-Lippe · Allgemeine Deutsche Biographie 8 (1878)', 'https://www.deutsche-biographie.de/sfz35704.html',
  '«Georg Wilhelm, regierender Fürst zu Schaumburg-Lippe, geb. am 20. Decbr. 1784, gest. am 21. Novbr. 1860»; huérfano de padre a los tres años.',
  '“Georg Wilhelm, regierender Fürst zu Schaumburg-Lippe, geb. am 20. Decbr. 1784, gest. am 21. Novbr. 1860”; fatherless at the age of three.');

const review = (sources, dateSources) => ({reviewedAt: '2026-12-11', editor: 'El Árbol de Europa', certainty: 'documented', sources, dateSources});

export const RELEASE_7180_REVIEWS = {
  'person:LEOP1LIPPE:government:Lippe:1782:1802:Príncipe': review([simonAugust, pauline], {desdeFecha: [simonAugust], hastaFecha: [pauline]}),
  'person:PAULINELIPPE:government:Lippe:1802:1820:Regente': review([pauline, simonAugust], {desdeFecha: [pauline]}),
  'person:JULIANESL:government:Schaumburg-Lippe:1787:1799:Regente': review([juliane, family], {hastaFecha: [juliane]}),
  'person:GEORGWILSL:government:Schaumburg-Lippe:1787:1860:Conde': review([georgWilhelm, family, juliane], {hastaFecha: [georgWilhelm]}),
};
