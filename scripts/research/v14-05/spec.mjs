// Lote v14-05 · Padres que faltaban en fichas importantes (V14): las madres de los condes y príncipes de Nassau de la
// línea de Walram (Weilburg, Saarbrücken y Usingen). Cada dato cita el pasaje literal de MedLands (fmg.ac).
//   node scripts/research/aplicar-lote.mjs scripts/research/v14-05/spec.mjs
const MED = 'https://fmg.ac/Projects/MedLands/';
export const PAGE = {NAS: ['NASSAU', 'NASSAU.htm', 'Nassau']};
export const LOTE = {carpeta: 'v14-05-padres-fichas-importantes', titulo: 'V14 · Madres que faltaban en fichas importantes: Nassau-Weilburg, Saarbrücken y Usingen', grupoFuentes: 'Madres de los condes y príncipes de Nassau', revisado: '2026-12-26'};

// Pasajes de MedLands (tests/lote-v14-05.test.mjs los comprueba contra la copia de .cache/v11-gob/fmg).
export const Q = {
  AMHK: ['NAS', 'm (Kassel 8 Jun 1589) ANNA MARIE Landgräfin von Hessen-Cassel , daughter of WILHELM IV Landgraf von Hessen-Kassel & his wife Sophie Sabine Herzogin von Württemberg (Kassel 27 Jan 1567-Neunkirchen 21 Nov 1626, bur St Arnoul). 1. WILHELM LUDWIG (Ottweiler 18 Dec 1590-Metz 22 Aug 1640)', 'reuniting once more all the territories of the Walramian line'],
  WLUD: ['NAS', 'WILHELM LUDWIG Graf von Nassau-Saarbrücken , son of LUDWIG II Graf von Nassau-Saarbrücken & his wife Anna Maria Landgräfin von Hessen-Kassel (Ottweiler 18 Dec 1590-Metz 22 Aug 1640)', 'He divided the territories with his brothers in 1629, retaining Saarbrücken himself. He was exiled in 1635'],
  JIDS: ['NAS', 'm (Kassel 8 Jun 1589) ANNA MARIE Landgräfin von Hessen-Cassel', '11. JOHANN (Saarbrücken 24 Nov 1603-Idstein 23 May/2 Jun 1677)', 'He and his brothers divided the territories in 1629, Johann taking Idstein'],
  EKAS: ['NAS', 'LUDWIG II Graf von Nassau-Weilburg & his wife Anna Maria Landgräfin von Hessen-Cassel (Saarbrücken 15 Nov 1607-Weilburg 16/26 Apr 1655)', 'He and his brothers divided the territories in 1629, Ernst Kasimir taking Weilburg'],
  AABD: ['NAS', 'm (Saarbrücken 25 Nov 1615) ANNA AMALIE Markgräfin von Baden-Durlach , daughter of GEORG FRIEDRICH Markgraf von Baden-Durlach & his wife Juliane Ursula Wild- und Rheingräfin von Salm zu Neufville (9 Jul 1595-Saarbrücken 18 Nov 1651). Wilhelm Ludwig & his wife had twelve children'],
  JLOT: ['NAS', 'Wilhelm Ludwig & his wife had twelve children', '6. JOHANN LUDWIG Graf von Nassau-Saarbrücken (Saarbrücken 24 May 1625-Reichelsheim 9 Feb 1690'],
  GADF: ['NAS', 'Wilhelm Ludwig & his wife had twelve children', '10. GUSTAV ADOLF Graf von Nassau-Saarbrücken (Saarbrücken 27 Mar 1632-Strasbourg after an engagement on Kochersberg 9 Oct 1677)'],
  WALR: ['NAS', 'Wilhelm Ludwig & his wife had twelve children', '12. WALRAD (Metz 24 Feb 1635-killed in battle Hellenrod, near Ruremonde 17 Oct 1702)', 'In 1659, he agreed a further partition with his brothers'],
  CROY: ['NAS', 'm firstly (Mechelen 16/26 Jun 1678) CATHERINE FRANÇOISE Ctss de Croÿ , daugher of EUSTACHE de Croÿ Comte de Roeulx & his wife Theodora Freiin von Kettler und Laghen (-Frankfurt am Main 20/30 May 1686). m secondly (Binderen, near Helmond 18/28 Jun 1688)', 'Walrad & his first wife had five children'],
  WHUS: ['NAS', "WILHELM HEINRICH Erbgraf von Nassau-Saarbrücken-Usingen , son of WALRAD Graf von Nassau-Saarbrücken [later Fürst zu Nassau-Usingen] and his first wife Catherine Françoise Ctss de Croÿ ('s-Hertogenbosch 2/12 May 1684-Usingen 14 Feb 1718)"],
  CHAM: ['NAS', 'm (Dillenburg Apr 1706) CHARLOTTE AMALIE Gräfin von Nassau-Dillenburg , daughter of HEINRICH Fürst von Nassau-Dillenburg & his wife Dorothea Elisabeth Herzogin von Liegnitz (13/23 Jun 1680-Schloß Biebrich 11 Oct 1738, bur Usingen). William Heinrich & his wife had ten children'],
  KUSI: ['NAS', 'KARL Erbprinz von Nassau-Usingen , son of WILHELM HEINRICH Fürst von Nassau-Usingen & his wife Charlotte Amalie Gräfin von Nassau-Dillenburg (Usingen 1 Jan 1712-Biebrich 21 Jun 1775)', 'He succeeded his father in 1718 as KARL Joint Fürst zu Nassau-Usingen , jointly with his brother, minor until 1733'],
  WHSA: ['NAS', 'William Heinrich & his wife had ten children', 'WILHELM HEINRICH Prinz von Nassau-Usingen (Usingen 6 Mar 1718-Saarbrücken 24 Jul 1768)'],
  CWEI: ['NAS', 'm firstly (Eisenach 26 Dec 1734) CHRISTIANE WILHELMINE Herzogin von Sachsen-Eisenach , daughter of JOHANN WILHELM Herzog von Sachsen-Eisenach & his third wife Magdalene Sibylle Herzogin von Sachsen-Weissenfels (Altenkirchen 3 Sep 1711-Idstein 27 Nov 1740, bur Usingen)', 'Karl & his first wife had four children: 1. KARL WILHELM Erbprinz von Nassau-Usingen (Usingen 9 Nov 1735-Biebrich 17 May 1803)'],
  FAUS: ['NAS', 'Karl & his first wife had four children', 'FRIEDRICH AUGUST Prinz von Nassau-Usingen (Usingen 23 Apr 1738-Biebrich 24 Mar 1816) . He succeeded his brother in 1803 as FRIEDRICH AUGUST Fürst von Nassau-Usingen', 'Friedrich August assumed the title sovereign Herzog von Nassau'],
  CESW: ['NAS', 'm (Homburg 26 May/5 Jun 1663) CHRISTIANE ELISABETH Gräfin von Sayn-Wittgenstein-Homburg , daughter of ERNST Graf von Sayn-Wittgenstein in Homburg & his wife Christiane Gräfin von Waldeck (Schloß Wittgenstein 27 Aug/6 Sep 1646-Homburg 19/29 Apr 1678). Friedrich & his wife had three children: a) JOHANN ERNST Erbgraf von Nassau-Weilburg (Weilburg 13/23 Jun 1664-Heidelberg 27 Feb 1719) . He succeeded his father in 1675 as JOHANN ERNST Graf von Nassau-Saarbrücken in Weilburg . From 4 Aug 1688, Fürst zu Nassau-Weilburg'],
  MPLE: ['NAS', 'm (Homburg Apr 1683) MARIE POLYXENA Gräfin von Leiningen-Dagsburg-Hartenburg , daughter of FRIEDRICH Emich Graf von Leiningen-Dagsburg in Hartenburg & his wife Sibylle Gräfin von Waldeck (Hardenberg 7/17 Feb 1662-Kirchheim 22 Apr 1725). Johann Ernst & his wife had nine children: 1. FRIEDRICH LUDWIG Erbprinz von Nassau-Weilburg (Weilburg 28 Dec 1683-killed in battle Speierbach 15 Nov 1703)', 'He succeeded his father in 1719 as KARL AUGUST Fürst zu Nassau-Weilburg'],
  KAUG: ['NAS', 'KARL AUGUST Fürst von Nassau-Weilburg , son of JOHANN ERNST Fürst von Nassau-Weilburg & his wife Marie Polyxena Gräfin von Leiningen-Dagsburg-Hartenburg (Weilburg 17 Sep 1685-Weilburg 9 Nov 1753)'],
  AFNS: ['NAS', 'm (Wiesbaden 17 Aug 1723) AUGUSTE FRIEDERIKE Pss von Nassau-Saarbrücken , daughter of GEORG AUGUST Samuel Fürst zu Nassau-Saarbrücken (Idstein 17/27 Aug 1699-Kirchheim 8 Jun 1750). Karl August & his wife had seven children'],
  KCHR: ['NAS', 'KARL CHRISTIAN Erbgraf von Nassau-Saarbrücken-Weilburg , son of KARL AUGUST Fürst zu Nassau-Weilburg & his wife Auguste Friederike Pss von Nassau-Saarbrücken (Weilburg 16 Jan 1735-Münster-Dreissen near Kirchheim 28 Nov 1788', 'He succeeded his father in 1753', 'Governor of Maastricht from 5 Jan 1773 to 1784'],
};
const S = (...keys) => {
  const byPage = new Map();
  for (const k of keys) { const [pg, ...qs] = Q[k]; byPage.set(pg, [...(byPage.get(pg) || []), ...qs]); }
  return [...byPage].map(([pg, qs]) => ({title: `Foundation for Medieval Genealogy · MedLands, ${PAGE[pg][2]}`, url: MED + PAGE[pg][1],
    locator: `MedLands: ${qs.map(q => `«${q}»`).join(' … ')}`, locatorEn: `MedLands: ${qs.map(q => `“${q}”`).join(' … ')}`}));
};



const W = (nombre, extra) => ({titulo: 'Consorte', reinos: ['Nassau'], gobiernos: [], ...extra, nombre});
const one = (titulo, tituloEn, es, en) => [[titulo, tituloEn, es, en]];
// [id, persona, en, reviews, resumen, summary, parts]
const raw = [
 ['ANNAMARIAHESSEN', W('Ana María de Hesse-Kassel', {dinastia: 'Hesse', nac: 1567, muer: 1626, nacFecha: '1567-01-27', muerFecha: '1626-11-21', padre: 'WILLIAM4HESSE', conyuges: ['LUDWIG2WEILBURG'], aliases: ['Anna Maria of Hesse-Kassel', 'Anna Marie von Hessen-Kassel']}),
  {name: 'Anna Maria of Hesse-Kassel', role: 'Countess consort of Nassau-Weilburg'}, {birth: S('AMHK'), death: S('AMHK'), father: S('AMHK'), 'spouse:LUDWIG2WEILBURG': S('AMHK')},
  'Hija de Guillermo IV de Hesse-Kassel y esposa de Luis II de Nassau-Weilburg, fue la madre de los tres condes entre los que se repartió Nassau en 1629.',
  'The daughter of William IV of Hesse-Kassel and wife of Louis II of Nassau-Weilburg, she was the mother of the three counts who shared out Nassau in 1629.',
  one('La madre de tres ramas de Nassau', 'The mother of three branches of Nassau',
   'Nació en Kassel el 27 de enero de 1567, hija de Guillermo IV de Hesse-Kassel y de Sofía Sabina de Württemberg. Se casó en Kassel el 8 de junio de 1589 con Luis II de Nassau-Weilburg, que llegaría a reunir todas las tierras de la línea de Walram. Tuvieron catorce hijos. Tres de ellos se repartieron el condado en 1629: Guillermo Luis de Nassau-Saarbrücken se quedó con Saarbrücken, Juan de Nassau-Idstein con Idstein y Ernesto Casimiro de Nassau-Weilburg con Weilburg. Murió en Neunkirchen el 21 de noviembre de 1626, un año antes que su marido.',
   'She was born in Kassel on 27 January 1567, the daughter of William IV of Hesse-Kassel and Sophie Sabine of Württemberg. She married Louis II of Nassau-Weilburg in Kassel on 8 June 1589; he would go on to reunite all the lands of the Walramian line. They had fourteen children. Three of them shared out the county in 1629: William Louis of Nassau-Saarbrücken took Saarbrücken, John of Nassau-Idstein took Idstein and Ernest Casimir of Nassau-Weilburg took Weilburg. She died at Neunkirchen on 21 November 1626, a year before her husband.')],
 ['ANNAAMALIEBADEN', W('Ana Amalia de Baden-Durlach', {dinastia: 'Zähringen-Baden', nac: 1595, muer: 1651, nacFecha: '1595-07-09', muerFecha: '1651-11-18', padre: 'GEORGEFREDBADEN', conyuges: ['WILHELMLUDWIGSAARBR'], aliases: ['Anna Amalia of Baden-Durlach', 'Anna Amalie von Baden-Durlach']}),
  {name: 'Anna Amalia of Baden-Durlach', role: 'Countess consort of Nassau-Saarbrücken'}, {birth: S('AABD'), death: S('AABD'), father: S('AABD'), 'spouse:WILHELMLUDWIGSAARBR': S('AABD')},
  'Hija de Jorge Federico de Baden-Durlach y esposa de Guillermo Luis de Nassau-Saarbrücken, fue la madre de los tres hermanos que se repartieron Saarbrücken.',
  'The daughter of George Frederick of Baden-Durlach and wife of William Louis of Nassau-Saarbrücken, she was the mother of the three brothers who divided Saarbrücken.',
  one('La madre de Saarbrücken, Ottweiler y Usingen', 'The mother of Saarbrücken, Ottweiler and Usingen',
   'Nació el 9 de julio de 1595, hija de Jorge Federico de Baden-Durlach y de Juliana Úrsula de Salm. Se casó en Saarbrücken el 25 de noviembre de 1615 con Guillermo Luis de Nassau-Saarbrücken, con quien tuvo doce hijos. Su marido murió en el exilio, en Metz, en 1640. Tres de sus hijos heredaron juntos el condado y en 1659 lo repartieron: Juan Luis de Nassau-Ottweiler, Gustavo Adolfo de Nassau-Saarbrücken y Walrad de Nassau-Usingen. Murió en Saarbrücken el 18 de noviembre de 1651.',
   'She was born on 9 July 1595, the daughter of George Frederick of Baden-Durlach and Juliane Ursula of Salm. She married William Louis of Nassau-Saarbrücken at Saarbrücken on 25 November 1615, and they had twelve children. Her husband died in exile at Metz in 1640. Three of her sons inherited the county jointly and divided it in 1659: John Louis of Nassau-Ottweiler, Gustav Adolf of Nassau-Saarbrücken and Walrad of Nassau-Usingen. She died at Saarbrücken on 18 November 1651.')],
 ['CATHERINECROY', W('Catalina Francisca de Croÿ', {muer: 1686, conyuges: ['WALRADUSINGEN'], aliases: ['Catherine Françoise de Croÿ', 'Catherine Françoise de Croÿ-Roeulx']}),
  {name: 'Catherine Françoise de Croÿ', role: 'Countess consort of Nassau-Usingen'}, {death: S('CROY'), 'spouse:WALRADUSINGEN': S('CROY')},
  'Hija del conde de Roeulx y primera esposa de Walrad de Nassau-Usingen, fue la madre de Guillermo Enrique de Nassau-Usingen.',
  'The daughter of the count of Roeulx and first wife of Walrad of Nassau-Usingen, she was the mother of William Henry of Nassau-Usingen.',
  one('La primera esposa de Walrad', 'Walrad’s first wife',
   'Hija de Eustaquio de Croÿ, conde de Roeulx, y de Teodora von Kettler, se casó en Malinas en junio de 1678 con Walrad de Nassau-Usingen. Tuvieron cinco hijos, entre ellos Guillermo Enrique de Nassau-Usingen, nacido en Bolduque en 1684. Murió en Fráncfort en mayo de 1686, y dos años después Walrad se casó de nuevo.',
   'The daughter of Eustache de Croÿ, count of Roeulx, and Theodora von Kettler, she married Walrad of Nassau-Usingen at Mechelen in June 1678. They had five children, among them William Henry of Nassau-Usingen, born at ’s-Hertogenbosch in 1684. She died at Frankfurt in May 1686, and two years later Walrad married again.')],
 ['CHARLOTTEAMALIENASSAU', W('Carlota Amalia de Nassau-Dillenburg', {dinastia: 'Nassau', nac: 1680, muer: 1738, muerFecha: '1738-10-11', calendario: 'gregoriano', conyuges: ['WILHELMHEINRICHUSINGEN'], aliases: ['Charlotte Amalie of Nassau-Dillenburg', 'Charlotte Amalie von Nassau-Dillenburg']}),
  {name: 'Charlotte Amalie of Nassau-Dillenburg', role: 'Princess consort of Nassau-Usingen'}, {death: S('CHAM'), 'spouse:WILHELMHEINRICHUSINGEN': S('CHAM')},
  'Hija del príncipe Enrique de Nassau-Dillenburg y esposa de Guillermo Enrique de Nassau-Usingen, fue la madre de los dos hermanos que se repartieron Usingen y Saarbrücken.',
  'The daughter of Prince Henry of Nassau-Dillenburg and wife of William Henry of Nassau-Usingen, she was the mother of the two brothers who divided Usingen and Saarbrücken.',
  one('La madre de Usingen y Saarbrücken', 'The mother of Usingen and Saarbrücken',
   'Hija de Enrique, príncipe de Nassau-Dillenburg, y de Dorotea Isabel de Liegnitz, nació en junio de 1680 y se casó en Dillenburg en abril de 1706 con Guillermo Enrique de Nassau-Usingen. Tuvieron diez hijos. Su marido murió en 1718 y le sucedieron juntos dos niños: Carlos de Nassau-Usingen, nacido en 1712, y Guillermo Enrique de Nassau-Saarbrücken, nacido en marzo de 1718, unas semanas después de la muerte de su padre; ambos fueron menores hasta 1733. Murió en el palacio de Biebrich el 11 de octubre de 1738.',
   'The daughter of Henry, prince of Nassau-Dillenburg, and Dorothea Elisabeth of Legnica, she was born in June 1680 and married William Henry of Nassau-Usingen at Dillenburg in April 1706. They had ten children. Her husband died in 1718 and two boys succeeded him jointly: Charles of Nassau-Usingen, born in 1712, and William Henry of Nassau-Saarbrücken, born in March 1718, a few weeks after his father’s death; both were minors until 1733. She died at Biebrich Palace on 11 October 1738.')],
 ['CHRISTIANEWILHEIS', W('Cristiana Guillermina de Sajonia-Eisenach', {dinastia: 'Wettin', nac: 1711, muer: 1740, nacFecha: '1711-09-03', muerFecha: '1740-11-27', calendario: 'gregoriano', padre: 'JUANGUIEIS', conyuges: ['KARLUSINGEN'], aliases: ['Christiane Wilhelmine of Saxe-Eisenach', 'Christiane Wilhelmine von Sachsen-Eisenach']}),
  {name: 'Christiane Wilhelmine of Saxe-Eisenach', role: 'Princess consort of Nassau-Usingen'}, {birth: S('CWEI'), death: S('CWEI'), father: S('CWEI'), 'spouse:KARLUSINGEN': S('CWEI')},
  'Hija de Juan Guillermo de Sajonia-Eisenach y primera esposa de Carlos de Nassau-Usingen, fue la madre de los dos últimos príncipes de Nassau-Usingen.',
  'The daughter of John William of Saxe-Eisenach and first wife of Charles of Nassau-Usingen, she was the mother of the last two princes of Nassau-Usingen.',
  one('La madre del primer duque de Nassau', 'The mother of the first duke of Nassau',
   'Nació en Altenkirchen el 3 de septiembre de 1711, hija de Juan Guillermo de Sajonia-Eisenach y de su tercera esposa, nacida princesa de Sajonia-Weissenfels. Se casó en Eisenach el 26 de diciembre de 1734 con Carlos de Nassau-Usingen. Tuvieron cuatro hijos, entre ellos Carlos Guillermo de Nassau-Usingen y Federico Augusto de Nassau-Usingen, que sucedió a su hermano en 1803 y en 1806 tomó el título de duque de Nassau. Murió en Idstein el 27 de noviembre de 1740, con veintinueve años.',
   'She was born at Altenkirchen on 3 September 1711, the daughter of John William of Saxe-Eisenach and his third wife, born a princess of Saxe-Weissenfels. She married Charles of Nassau-Usingen at Eisenach on 26 December 1734. They had four children, among them Charles William of Nassau-Usingen and Frederick Augustus of Nassau-Usingen, who succeeded his brother in 1803 and in 1806 took the title of duke of Nassau. She died at Idstein on 27 November 1740, aged twenty-nine.')],
 ['CHRISTIANEELISABETHSAYN', W('Cristiana Isabel de Sayn-Wittgenstein', {nac: 1646, muer: 1678, conyuges: ['FRIEDRICHWEILBURG'], aliases: ['Christiane Elisabeth of Sayn-Wittgenstein-Homburg', 'Christiane Elisabeth von Sayn-Wittgenstein']}),
  {name: 'Christiane Elisabeth of Sayn-Wittgenstein', role: 'Countess consort of Nassau-Weilburg'}, {birth: S('CESW'), death: S('CESW'), 'spouse:FRIEDRICHWEILBURG': S('CESW')},
  'Hija del conde Ernesto de Sayn-Wittgenstein y esposa de Federico de Nassau-Weilburg, fue la madre de Juan Ernesto, primer príncipe de Nassau-Weilburg.',
  'The daughter of Count Ernest of Sayn-Wittgenstein and wife of Frederick of Nassau-Weilburg, she was the mother of John Ernest, the first prince of Nassau-Weilburg.',
  one('La madre del primer príncipe de Weilburg', 'The mother of the first prince of Weilburg',
   'Hija de Ernesto, conde de Sayn-Wittgenstein en Homburg, y de Cristiana de Waldeck, nació en el castillo de Wittgenstein en 1646. Se casó en Homburg en 1663 con Federico de Nassau-Weilburg, con quien tuvo tres hijos. El mayor, Juan Ernesto de Nassau-Weilburg, nacido en 1664, sucedió a su padre en 1675 y en 1688 fue elevado a príncipe. Murió en Homburg en abril de 1678.',
   'The daughter of Ernest, count of Sayn-Wittgenstein at Homburg, and Christiane of Waldeck, she was born at Wittgenstein Castle in 1646. She married Frederick of Nassau-Weilburg at Homburg in 1663, and they had three children. The eldest, John Ernest of Nassau-Weilburg, born in 1664, succeeded his father in 1675 and was raised to prince in 1688. She died at Homburg in April 1678.')],
 ['MARIEPOLYXENALEININGEN', W('María Polixena de Leiningen', {nac: 1662, muer: 1725, muerFecha: '1725-04-22', calendario: 'gregoriano', conyuges: ['JOHANNERNSTWEILBURG'], aliases: ['Marie Polyxena of Leiningen-Dagsburg-Hartenburg', 'Marie Polyxena von Leiningen']}),
  {name: 'Marie Polyxena of Leiningen', role: 'Princess consort of Nassau-Weilburg'}, {birth: S('MPLE'), death: S('MPLE'), 'spouse:JOHANNERNSTWEILBURG': S('MPLE')},
  'Hija del conde Federico Emich de Leiningen-Dagsburg y esposa de Juan Ernesto de Nassau-Weilburg, fue la madre de Carlos Augusto de Nassau-Weilburg.',
  'The daughter of Count Frederick Emich of Leiningen-Dagsburg and wife of John Ernest of Nassau-Weilburg, she was the mother of Charles August of Nassau-Weilburg.',
  one('La madre de Carlos Augusto', 'The mother of Charles August',
   'Hija de Federico Emich, conde de Leiningen-Dagsburg en Hartenburg, y de Sibila de Waldeck, nació en febrero de 1662. Se casó en Homburg en abril de 1683 con Juan Ernesto de Nassau-Weilburg, con quien tuvo nueve hijos. El primogénito murió en la batalla de Speyerbach en 1703, de modo que heredó el segundo, Carlos Augusto de Nassau-Weilburg, en 1719. Murió en Kirchheim el 22 de abril de 1725.',
   'The daughter of Frederick Emich, count of Leiningen-Dagsburg at Hartenburg, and Sibylle of Waldeck, she was born in February 1662. She married John Ernest of Nassau-Weilburg at Homburg in April 1683, and they had nine children. The eldest son was killed at the battle of Speyerbach in 1703, so the second, Charles August of Nassau-Weilburg, inherited in 1719. She died at Kirchheim on 22 April 1725.')],
 ['AUGUSTEFRIEDERIKENASSAU', W('Augusta Federica de Nassau-Idstein', {dinastia: 'Nassau', nac: 1699, muer: 1750, muerFecha: '1750-06-08', calendario: 'gregoriano', padre: 'GEORGAUGUSTIDSTEIN', conyuges: ['KARLAUGUSTWEILBURG'], aliases: ['Auguste Friederike of Nassau-Idstein', 'Auguste Friederike von Nassau-Saarbrücken']}),
  {name: 'Augusta Frederica of Nassau-Idstein', role: 'Princess consort of Nassau-Weilburg'}, {birth: S('AFNS'), death: S('AFNS'), father: S('AFNS'), 'spouse:KARLAUGUSTWEILBURG': S('AFNS')},
  'Hija de Jorge Augusto de Nassau-Idstein y esposa de Carlos Augusto de Nassau-Weilburg, fue la madre de Carlos Cristián de Nassau-Weilburg.',
  'The daughter of George Augustus of Nassau-Idstein and wife of Charles August of Nassau-Weilburg, she was the mother of Charles Christian of Nassau-Weilburg.',
  one('Una boda dentro de la casa', 'A marriage within the house',
   'Nació en Idstein en agosto de 1699, hija de Jorge Augusto de Nassau-Idstein. Se casó en Wiesbaden el 17 de agosto de 1723 con Carlos Augusto de Nassau-Weilburg, de otra rama de la misma casa. Tuvieron siete hijos; el heredero fue Carlos Cristián de Nassau-Weilburg, nacido en 1735, que sucedió a su padre en 1753 y fue gobernador de Maastricht entre 1773 y 1784. Murió en Kirchheim el 8 de junio de 1750.',
   'She was born at Idstein in August 1699, the daughter of George Augustus of Nassau-Idstein. She married Charles August of Nassau-Weilburg, of another branch of the same house, at Wiesbaden on 17 August 1723. They had seven children; the heir was Charles Christian of Nassau-Weilburg, born in 1735, who succeeded his father in 1753 and was governor of Maastricht from 1773 to 1784. She died at Kirchheim on 8 June 1750.')],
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
  husband('LUDWIG2WEILBURG', 'ANNAMARIAHESSEN', 'AMHK'), child('WILHELMLUDWIGSAARBR', {madre: 'ANNAMARIAHESSEN'}, 'WLUD'), child('JOHANN2IDSTEIN', {madre: 'ANNAMARIAHESSEN'}, 'JIDS'), child('ERNSTKASIMIRWEILBURG', {madre: 'ANNAMARIAHESSEN'}, 'EKAS'),
  husband('WILHELMLUDWIGSAARBR', 'ANNAAMALIEBADEN', 'AABD'), child('JOHANNLUDWIGOTTWEILER', {madre: 'ANNAAMALIEBADEN'}, 'JLOT'), child('GUSTAVADOLFSAARBR', {madre: 'ANNAAMALIEBADEN'}, 'GADF'), child('WALRADUSINGEN', {madre: 'ANNAAMALIEBADEN'}, 'WALR'),
  husband('WALRADUSINGEN', 'CATHERINECROY', 'CROY'), child('WILHELMHEINRICHUSINGEN', {madre: 'CATHERINECROY'}, 'WHUS'),
  husband('WILHELMHEINRICHUSINGEN', 'CHARLOTTEAMALIENASSAU', 'CHAM'), child('KARLUSINGEN', {madre: 'CHARLOTTEAMALIENASSAU'}, 'KUSI'), child('WILHELMHEINRICHSAARBR', {madre: 'CHARLOTTEAMALIENASSAU'}, 'WHSA'),
  husband('KARLUSINGEN', 'CHRISTIANEWILHEIS', 'CWEI'), child('KARLWILHELMUSINGEN', {madre: 'CHRISTIANEWILHEIS'}, 'CWEI'), child('FRIEDRICHAUGUSTUSINGEN', {madre: 'CHRISTIANEWILHEIS'}, 'FAUS'),
  husband('FRIEDRICHWEILBURG', 'CHRISTIANEELISABETHSAYN', 'CESW'), child('JOHANNERNSTWEILBURG', {madre: 'CHRISTIANEELISABETHSAYN'}, 'CESW'),
  husband('JOHANNERNSTWEILBURG', 'MARIEPOLYXENALEININGEN', 'MPLE'), child('KARLAUGUSTWEILBURG', {madre: 'MARIEPOLYXENALEININGEN'}, 'KAUG'),
  husband('KARLAUGUSTWEILBURG', 'AUGUSTEFRIEDERIKENASSAU', 'AFNS'), child('KARLCHRISTIANWEILBURG', {madre: 'AUGUSTEFRIEDERIKENASSAU'}, 'KCHR'),
]);
