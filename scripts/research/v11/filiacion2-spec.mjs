// V11 (segunda ronda) · Filiación y fechas con fuente de las fichas importantes
// (importancia ≥ 10) casi completas. Mismo formato que filiacion-spec.mjs:
// f = clave de FUENTES, q = pasajes literales de la fuente, c = certeza.
// Se compila con: node scripts/research/v11/filiacion2-build.mjs
const k = (id, campo) => `person:${id}:${campo}`;
const one = (id, campo, f, q, extra = {}) => ({[k(id, campo)]: {s: [{f, q: [].concat(q)}], ...extra}});
const aprox = (id, campo, f, q) => one(id, campo, f, q, {c: 'approximate'});
const fechas = (id, f, q, nac = 'documented') => ({...one(id, 'birth', f, q, nac === 'documented' ? {} : {c: nac}), ...one(id, 'death', f, q)});

export const REVISIONES = {
  // Francia (MedLands CAPET y BOURBON)
  ...one('FEL3FRA', 'mother', 'fmg:CAPET', 'PHILIPPE de France, son of LOUIS IX King of France & his wife Marguerite de Provence'),
  ...one('CARLOS5FRA', 'mother', 'fmg:CAPET', 'CHARLES de France, son of JEAN de France Duc de Guyenne [later JEAN II "le Bon" King of France] & his first wife Jutta [Bonne] of Bohemia [Luxembourg]'),
  ...aprox('LUIS7FRA', 'birth', 'fmg:CAPET', 'LOUIS de France, son of LOUIS VI King of France & his wife Adélaïde de Maurienne [Savoie] (1120-Paris'),
  ...aprox('JUANAFRABORBON', 'birth', 'fmg:CAPET', '7. JEANNE de France ([1435]-Château de Moulins, Allier 4 May 1482'),
  ...one('JUANAFRABORBON', 'death', 'fmg:CAPET', '7. JEANNE de France ([1435]-Château de Moulins, Allier 4 May 1482'),
  ...fechas('SUSANABORBON', 'fmg:BOURBON', 'SUZANNE de Bourbon (10 May 1491-Château de Châtellerault 28 Apr 1521'),
  ...fechas('CARLOS3BORBON', 'fmg:BOURBON', 'CHARLES de Bourbon (17 Feb 1490-killed in battle Rome 6 May 1527'),
  ...fechas('CARLOSCARDBORBON', 'fmg:BOURBON', '5. CHARLES de Bourbon (Château de Moulins 1434-Lyon 13 Sep 1488'),
  ...fechas('LUISBORBLIEJA', 'fmg:BOURBON', '6. LOUIS de Bourbon (1437-murdered at Werz, near Liège 30 Aug 1482'),
  // Inglaterra (MedLands ENGLAND, Kings 1066-1603)
  ...one('RICARDOYORK', 'mother', 'fmg:ENGLAND,%20Kings%201066-1603', 'RICHARD of York, son of RICHARD "of Conisburgh" Earl of Cambridge & his first wife Anne Mortimer'),
  ...one('JUANGASTE', 'mother', 'fmg:ENGLAND,%20Kings%201066-1603', 'JOHN "of Gaunt", son of EDWARD III King of England & his wife Philippa de Hainaut'),
  ...one('ENRIQ5ING', 'father', 'fmg:ENGLAND,%20Kings%201066-1603', ['King Henry IV & his first wife had seven children', '2. HENRY "of Monmouth" (Monmouth Castle 9 Aug 1387']),
  ...one('ENRIQ5ING', 'mother', 'fmg:ENGLAND,%20Kings%201066-1603', ['MARY de Bohun, daughter of HUMPHREY de Bohun Earl of Hereford, Essex and Northampton & his wife Joan FitzAlan', 'King Henry IV & his first wife had seven children', '2. HENRY "of Monmouth" (Monmouth Castle 9 Aug 1387']),
  // Hungría, Bohemia y Polonia
  ...one('KINGAHUN', 'birth', 'fmg:POLAND', 'KINGA [Kunigunde] of Hungary, daughter of BÉLA IV King of Hungary & his wife Maria Laskarina of Nikaia (1224-Krakow 24 Jul 1292)'),
  ...aprox('ANDRESHAL', 'birth', 'fmg:HUNGARY', '5. ANDRÁS ([1210/12]-1234)'),
  ...one('COLOMANHAL', 'birth', 'fmg:HUNGARY', '4. KÁLMÁN (1208-killed in battle Sajó River 11 Apr 1241'),
  ...aprox('ANABOHSIL', 'birth', 'fmg:BOHEMIA', '7. ANNA ([1201/04]-23 Jun 1265'),
  ...aprox('ODONIC', 'birth', 'fmg:POLAND', 'a) WŁADYSŁAW ([1190]-5 Jun 1239)'),
  ...one('ODONIC', 'death', 'fmg:POLAND', 'a) WŁADYSŁAW ([1190]-5 Jun 1239)'),
  ...one('WLADYSLAW2EXILIO', 'birth', 'fmg:POLAND', '1. WŁADYSŁAW (1105-30 May 1159)'),
  ...aprox('WLADYSLAW3POL', 'birth', 'fmg:POLAND', '8. WŁADYSŁAW ([1161/67]-3 Nov 1231)'),
  ...aprox('SALOMEACRAC', 'birth', 'fmg:POLAND', 'a) SALOMEA ([1211/12]-10 Nov 1268)'),
  ...one('EUFEMIAOPAVAMAZ', 'mother', 'fmg:POLAND', 'EUPHEMIA von Troppau, daughter of NIKOLAUS II Herzog von Troppau und Ratibor [Přemyslid] & his first wife Anna von Ratibor [Piast]'),
  // Silesia (MedLands SILESIA)
  ...aprox('ENRIQUE1BARBUDO', 'birth', 'fmg:SILESIA', '7. HEINRICH ([1165/70]-Krosno 19 Mar 1238)'),
  ...aprox('ENRIQUE2SIL', 'birth', 'fmg:SILESIA', '4. HEINRICH ([1196]-killed in battle near Liegnitz 9 Apr 1241)'),
  ...aprox('ENRIQUE3BLANCO', 'birth', 'fmg:SILESIA', '5. HEINRICH ([1222/30]-3 Dec 1266'),
  ...aprox('ENRIQUE4PROBUS', 'birth', 'fmg:SILESIA', 'b) HEINRICH ([1257/58]-murdered 23 Jun 1290'),
  ...aprox('BERNARDOSWIDNICA', 'birth', 'fmg:SILESIA', '3. BERNHARD ([1288/91]-6 May 1326)'),
  ...one('BERNARDOSWIDNICA', 'death', 'fmg:SILESIA', '3. BERNHARD ([1288/91]-6 May 1326)'),
  ...aprox('JUANSCINAWA', 'birth', 'fmg:SILESIA', '5. JOHANN ([1296/1300]-[17 Oct 1361/1364])'),
  // Sacro Imperio, Escandinavia y Escocia
  ...one('ALB3AUST', 'mother', 'fmg:AUSTRIA', 'ALBRECHT von Habsburg , son of ALBRECHT II "Dem Weise" Duke of Austria & his wife Jeanne de Ferrette'),
  ...one('FRED2SAX', 'father', 'fmg:SAXONY', 'FRIEDRICH von Sachsen , son of FRIEDRICH I "der Streitbare" Elector of Saxony & his wife Katharina von Braunschweig'),
  ...one('ERNSTSAX', 'mother', 'fmg:SAXONY', 'ERNST von Sachsen , son of FRIEDRICH II "der Sanftmütige" Elector of Saxony & his wife Margareta of Austria'),
  ...one('FRED2DEN', 'mother', 'fmg:DENMARK', 'FREDERIK of Denmark , son of CHRISTIAN III King of Denmark, King of Norway & his wife Dorothea von Sachsen-Lauenburg'),
  ...Object.fromEntries(['father', 'mother'].map(campo => [k('ROBERT1BRUCE', campo), {s: [{f: 'fmg:SCOTLAND', q: ['ROBERT [VII] Bruce , son of ROBERT [VI] de Brus, Earl of Carrick, Lord of Annandale & his first wife Margaret Ctss of Carrick']}]}])),
  // Nápoles y Serbia
  ...one('ROB1NAP', 'mother', 'fmg:SICILY', 'ROBERT of Sicily, son of CHARLES II King of Sicily [Anjou-Capet] & his wife Maria of Hungary'),
  ...one('CARLOS3NAP', 'mother', 'fmg:SICILY', 'CHARLES di Durazzo, son of LOUIS di Durazzo Conte di Gravina & his wife Margherita Sanseverino'),
  ...Object.fromEntries(['father', 'mother'].map(campo => [k('LADISLAONAP', campo), {s: [{f: 'fmg:CYPRUS', q: ['LADISLAS King of Sicily, son of CHARLES III King of Sicily [Anjou-Capet] & his wife Marguerite di Durazzo [Anjou-Capet]']}]}])),
  ...one('MILUTINSER', 'father', 'fmg:SERBIA', 'STEFAN UROŠ MILUTIN , son of STEFAN UROŠ I "Veliki/the Great" or "Arapavi/the Holy" King of Serbia & his wife Jelena ---'),
  ...aprox('MILUTINSER', 'birth', 'fmg:SERBIA', 'STEFAN UROŠ MILUTIN , son of STEFAN UROŠ I "Veliki/the Great" or "Arapavi/the Holy" King of Serbia & his wife Jelena --- ([1253]-Castle Nerodimlja'),
};
