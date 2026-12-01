import {ARMS_IMAGES_602} from './escudos602.js';
// Reviewed arms from Wikimedia Commons, WappenWiki and the author’s Heraldicon exports:
// plain shields without
// background, helmets or crowns. The files in public/escudos keep their
// drawing; only editor metadata was removed and a viewBox added (Trastámara
// and Gorizia use the 500 px PNG Commons renders from a heavy SVG). Each credit
// names the author, the licence and the file page. The Přemyslid banner
// is adapted proportionally to a shield; its credit records that change.
const COMMONS = {
 Bentivoglio:{archivo:'/escudos/bentivoglio.svg',titulo:'Arms of the house of Bentivoglio.svg',autor:'MostEpic',fuente:'https://commons.wikimedia.org/wiki/File:Arms_of_the_house_of_Bentivoglio.svg',licencia:'CC BY-SA 4.0',licenciaUrl:'https://creativecommons.org/licenses/by-sa/4.0/',modificaciones:'SVG original; dibujo y proporciones conservados.',en:{autor:'MostEpic',modifications:'Original SVG; drawing and proportions retained.'}},
 Petrucci:{archivo:'/escudos/petrucci-siena.svg',titulo:'Coat of arms of the House of Petrucci.svg',autor:'F l a n k e r; revisión de Mess',fuente:'https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_the_House_of_Petrucci.svg',licencia:'Dominio público',licenciaUrl:'https://commons.wikimedia.org/wiki/Template:PD-user',modificaciones:'Añadido viewBox para el escalado responsivo; dibujo conservado.',en:{autor:'F l a n k e r; revised by Mess',modifications:'A viewBox was added for responsive scaling; the drawing is unchanged.'}},
 Bonaparte:{archivo:'/escudos/bonaparte-imperio.png',titulo:'Arms of the French Empire.svg',autor:'Sodacan',fuente:'https://commons.wikimedia.org/wiki/File:Arms_of_the_French_Empire.svg',licencia:'CC BY-SA 3.0',licenciaUrl:'https://creativecommons.org/licenses/by-sa/3.0/',modificaciones:'Conversión a PNG transparente y reducción a 800 px de ancho; dibujo y colores conservados.',en:{autor:'Sodacan',modifications:'Converted to a transparent PNG and reduced to 800 pixels wide; drawing and colours retained.'}},
"Aleramici":{"archivo":"/escudos/aleramici.svg","titulo":"Aleramici","autor":"Manuel Muriel Cagigal (mmc)","licencia":"Obra propia · uso autorizado en el Atlas","fuente":"https://heraldicon.org/arms/ZYOLg1/1","procedencia":"Aportación del autor","modificaciones":"SVG aportado por el autor; retirados metadatos y definiciones sin uso, conservando el dibujo."},
"Lorena-Guisa":{"archivo":"/escudos/lorena-guisa.svg","titulo":"Arms of the House of Guise.svg","autor":"Euryrel","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_House_of_Guise.svg","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","modificaciones":"Retirados metadatos del editor y optimizado el SVG; dibujo y proporciones conservados."},
"Ibelin":{"archivo":"/escudos/ibelin.svg","titulo":"Ibelin.svg","autor":"Finellach","fuente":"https://wappenwiki.org/index.php/File:Ibelin.svg","licencia":"CC BY-NC-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-nc-sa/3.0/","modificaciones":"Retirados metadatos del editor y optimizado el SVG; dibujo y proporciones conservados.","procedencia":"WappenWiki"},
"Asen":{"archivo":"/escudos/asen-wijnbergen.svg","titulo":"Wijnbergen 1307 Blaqe.svg · entrada n.º 1307","autor":"Finellach","fuente":"https://wappenwiki.org/index.php/File:Wijnbergen_1307_Blaqe.svg","licencia":"CC BY-NC-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-nc-sa/3.0/","modificaciones":"Retirados metadatos del editor y optimizado el SVG; dibujo y proporciones conservados.","procedencia":"WappenWiki"},
"Poitiers":{"archivo":"/escudos/leon-rojo-plata.svg","titulo":"Lion of Scotland.svg · adaptación sobre plata","autor":"Sodacan; extracción de Il vecchio principe; adaptación del Atlas","fuente":"https://commons.wikimedia.org/wiki/File:Lion_of_Scotland.svg","licencia":"CC BY 3.0","licenciaUrl":"https://creativecommons.org/licenses/by/3.0/","modificaciones":"León colocado sobre un escudo de plata; lengua y garras azules recoloreadas de rojo. Dibujo del león conservado."},
"Poitiers-Antioquía":{"archivo":"/escudos/poitiers-antioquia.svg","titulo":"Arms of the House of Baux-Berre (after 1440).svg · adaptación","autor":"Euryrel; adaptación del Atlas","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_House_of_Baux-Berre_(after_1440).svg","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","modificaciones":"Retiradas las estrellas de los cuarteles primero y cuarto, que quedan de gules; cuarteles segundo y tercero conservados. Retirados metadatos y optimizado el SVG."},
"Almohade":{"archivo":"/escudos/almohade-jaquelado.svg","titulo":"Flag of Almohad Dynasty (1147-1269).svg","autor":"Flad","fuente":"https://commons.wikimedia.org/wiki/File:Flag_of_Almohad_Dynasty_(1147-1269).svg","licencia":"Dominio público","licenciaUrl":"https://creativecommons.org/publicdomain/mark/1.0/","modificaciones":"Normalizado el SVG para su visualización en el Atlas; dibujo y colores conservados."},
"Armagnac":{"archivo":"/escudos/leon-rojo-plata.svg","titulo":"Lion of Scotland.svg · adaptación sobre plata","autor":"Sodacan; extracción de Il vecchio principe; adaptación del Atlas","fuente":"https://commons.wikimedia.org/wiki/File:Lion_of_Scotland.svg","licencia":"CC BY 3.0","licenciaUrl":"https://creativecommons.org/licenses/by/3.0/","modificaciones":"León colocado sobre un escudo de plata; lengua y garras azules recoloreadas de rojo. Dibujo del león conservado."},
"Šubić":{"archivo":"/escudos/subic.svg","titulo":"Subic Ancient.svg","autor":"Joakim Spuller (JSpuller)","licencia":"CC BY-NC-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-nc-sa/3.0/","fuente":"https://wappenwiki.org/index.php/File:Subic_Ancient.svg","procedencia":"WappenWiki","modificaciones":"Retirados metadatos y elementos del editor; dibujo y proporciones conservados."},
"Movilă":{"archivo":"/escudos/movila.svg","titulo":"Mohyla Ancient.svg","autor":"Joakim Spuller (JSpuller)","licencia":"CC BY-NC-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-nc-sa/3.0/","fuente":"https://wappenwiki.org/index.php/File:Mohyla_Ancient.svg","procedencia":"WappenWiki","modificaciones":"Retirados metadatos y elementos del editor; dibujo y proporciones conservados."},
"Aldobrandini":{"archivo":"/escudos/aldobrandini.svg","titulo":"Stemma Aldobrandini fam ITA.svg","autor":"Sanngreal","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Stemma_Aldobrandini_fam_ITA.svg","procedencia":"Wikimedia Commons","modificaciones":"Retirados metadatos y elementos del editor; dibujo y proporciones conservados."},
"Jülich":{"archivo":"/escudos/julich.svg","titulo":"Arms of the House of Jülich-Hengebach.svg","autor":"Euryrel","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_House_of_J%C3%BClich-Hengebach.svg","procedencia":"Wikimedia Commons","modificaciones":"Retirados metadatos y elementos del editor; dibujo y proporciones conservados."},
"Dampierre":{"archivo":"/escudos/julich.svg","titulo":"Arms of the House of Jülich-Hengebach.svg","autor":"Euryrel","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_House_of_J%C3%BClich-Hengebach.svg","procedencia":"Wikimedia Commons","modificaciones":"Dibujo de león negro sobre oro reutilizado para las armas simples de Flandes de los Dampierre; retirados metadatos del editor."},
  'Malatesta': {archivo:'/escudos/malatesta.svg',titulo:'Arms of the house of Malatesta.svg',autor:'MostEpic',licencia:'CC BY-SA 4.0',licenciaUrl:'https://creativecommons.org/licenses/by-sa/4.0/',fuente:'https://commons.wikimedia.org/wiki/File:Arms_of_the_house_of_Malatesta.svg',modificaciones:'Añadido viewBox para el escalado responsivo; dibujo conservado.'},
  'Moncada': {archivo:'/escudos/moncada.svg',titulo:'Arms of the house of Moncada.svg',autor:'MostEpic',licencia:'CC BY-SA 4.0',licenciaUrl:'https://creativecommons.org/licenses/by-sa/4.0/',fuente:'https://commons.wikimedia.org/wiki/File:Arms_of_the_house_of_Moncada.svg',modificaciones:'Añadido viewBox para el escalado responsivo; dibujo conservado.'},
  'Zähringen-Baden': {archivo:'/escudos/baden.svg',titulo:'Baden',autor:'Manuel Muriel Cagigal',licencia:'Obra propia · uso autorizado en el Atlas',fuente:'https://heraldicon.org/arms/1O0NKh/1',procedencia:'Aportación del autor',modificaciones:'SVG aportado por el autor y creado con Heraldicon; retirados metadatos del editor, dibujo conservado.'},
  'Gedimínida': {archivo:'/escudos/gediminida-columnas.svg',titulo:'COA of Gediminaičiai dynasty Lithuania.svg',autor:'Arz / Begoon; adaptación de El Árbol de Europa',licencia:'Dominio público',licenciaUrl:'https://commons.wikimedia.org/wiki/Template:PD-self',fuente:'https://commons.wikimedia.org/wiki/File:COA_of_Gediminai%C4%8Diai_dynasty_Lithuania.svg',modificaciones:'Columnas recoloreadas de plata a oro según la representación descrita por el Parlamento de Lituania; retiradas declaraciones del editor.'},
  "Frankopan": {"archivo": "/escudos/frankopan.svg", "titulo": "Old Frankopan CoA (until 1430).svg", "autor": "SirFranzPaul", "licencia": "CC BY-SA 4.0", "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Old_Frankopan_CoA_(until_1430).svg", "modificaciones": "Retirados metadatos de edición y añadido viewBox; dibujo conservado."},
  "Rákóczi": {"archivo": "/escudos/rakoczi.svg", "titulo": "Rákóczi.svg", "autor": "Colaboradores de WappenWiki; autor individual no identificado", "licencia": "CC BY-NC-SA 3.0", "licenciaUrl": "https://creativecommons.org/licenses/by-nc-sa/3.0/", "fuente": "https://wappenwiki.org/index.php/File:R%C3%A1k%C3%B3czi.svg", "procedencia": "WappenWiki", "modificaciones": "Archivo aportado por Manuel Muriel Cagigal; retirados metadatos, datos de Illustrator y elemento foreignObject vacío. Dibujo conservado."},
  "Kotromanić": {"archivo": "/escudos/kotromanic.svg", "titulo": "Kotromanić", "autor": "Manuel Muriel Cagigal", "licencia": "Obra propia · uso autorizado en el Atlas", "fuente": "https://heraldicon.org/arms/Fg5OHH/2", "procedencia": "Aportación del autor", "modificaciones": "Archivo SVG aportado por el autor; dibujo conservado."},
  "Nemanjić": {"archivo": "/escudos/nemanjic.svg", "titulo": "Nemanjici.svg", "autor": "Joakim Spuller (JSpuller)", "licencia": "CC BY-NC-SA 3.0", "licenciaUrl": "https://creativecommons.org/licenses/by-nc-sa/3.0/", "fuente": "https://wappenwiki.org/index.php/File:Nemanjici.svg", "procedencia": "WappenWiki", "modificaciones": "Retirados metadatos, datos de Illustrator y elemento foreignObject vacío. Dibujo conservado."},
  "Branković": {"archivo": "/escudos/brankovic-shield.svg", "titulo": "Royal banner of Branković family.svg · adaptación a escudo", "autor": "Samhanin; adaptación del Atlas", "licencia": "CC0 1.0", "licenciaUrl": "https://creativecommons.org/publicdomain/zero/1.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Royal_banner_of_Brankovi%C4%87_family.svg", "modificaciones": "Figuras del estandarte escaladas uniformemente sobre un escudo de plata; dibujo y proporciones conservados."},
  "Gran Comneno": {"archivo": "/escudos/trebizond-banner.svg", "titulo": "Banner of the Empire of Trebizond.svg", "autor": "Samhanin; optimización de FDRMRZUSA", "licencia": "Dominio público", "licenciaUrl": "https://creativecommons.org/publicdomain/mark/1.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Banner_of_the_Empire_of_Trebizond.svg", "modificaciones": "Dibujo y formato de estandarte conservados."},
  "Paleólogo": {"archivo": "/escudos/palaiologos-device.svg", "titulo": "Device of the Palaiologos Dynasty.svg", "autor": "Tom Lemmens (Tom-L), basado en Diafora", "licencia": "CC BY-SA 3.0", "licenciaUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Device_of_the_Palaiologos_Dynasty.svg", "modificaciones": "Retirados metadatos de edición; dibujo y viewBox conservados."},

  "Basarab": {"archivo": "/escudos/basarab.svg", "titulo": "Basarab", "autor": "Manuel Muriel Cagigal", "licencia": "Obra propia · uso autorizado en el Atlas", "fuente": "https://heraldicon.org/arms/F0YrZX/1", "procedencia": "Aportación del autor", "modificaciones": "Archivo SVG aportado por el autor; retirados metadatos de edición, dibujo conservado."},
  "Bagrationi": {"archivo": "/escudos/bagrationi.svg", "titulo": "Coat of Arms of the Bagrationi of Mukhrani.svg", "autor": "Ssolbergj y colaboradores de Wikimedia Commons", "licencia": "CC BY-SA 3.0", "licenciaUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Coat_of_Arms_of_the_Bagrationi_of_Mukhrani.svg", "modificaciones": "Extraído el escudo del original vectorial del que deriva el PNG aportado; retirados corona, leones tenantes y divisa. Figuras interiores conservadas."},
  "Bogdan-Mușat": {"archivo": "/escudos/stephen-iii-moldavia.svg", "titulo": "Stephen III of Moldavia.svg", "autor": "Colaboradores de WappenWiki; autor individual no identificado", "licencia": "CC BY-NC-SA 3.0", "licenciaUrl": "https://creativecommons.org/licenses/by-nc-sa/3.0/", "fuente": "https://wappenwiki.org/index.php/File:Stephen_III_of_Moldavia.svg", "procedencia": "WappenWiki", "modificaciones": "Archivo aportado por Manuel Muriel Cagigal; retirados metadatos y namespaces de edición. Dibujo conservado."},
  "Rurikida": {"archivo": "/escudos/sviatoslav-seal.svg", "titulo": "Seal of Sviatoslav I of Kiev (obverse).svg", "autor": "Vladímir Lobachev (Лобачев Владимир)", "licencia": "CC BY-SA 4.0", "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Seal_of_Sviatoslav_I_of_Kiev_(obverse).svg", "modificaciones": "Retirados metadatos de edición; dibujo y viewBox conservados."},

  "Báthory": {"archivo": "/escudos/bathory.svg", "titulo": "Bathory.svg", "autor": "Colaboradores de WappenWiki; autor individual no identificado", "licencia": "CC BY-NC-SA 3.0", "licenciaUrl": "https://creativecommons.org/licenses/by-nc-sa/3.0/", "fuente": "https://wappenwiki.org/index.php/File:Bathory.svg", "procedencia": "WappenWiki", "modificaciones": "Archivo aportado por Manuel Muriel Cagigal; retirados metadatos y namespaces de edición. Dibujo conservado."},
  "Osmanlí": {"archivo": "/escudos/orhan-tughra.svg", "titulo": "Tughra of Orhan.svg", "autor": "SAİT71", "licencia": "CC BY-SA 4.0", "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Tughra_of_Orhan.svg", "modificaciones": "Retirados metadatos de edición y añadido viewBox; dibujo conservado."},

  'Barcelona-Urgel': {archivo:'/escudos/arms-peter-ii-urgell.svg',titulo:'Arms of Peter II, Count of Urgell.svg',autor:'Heralder',licencia:'CC BY-SA 3.0',licenciaUrl:'https://creativecommons.org/licenses/by-sa/3.0/',fuente:'https://commons.wikimedia.org/wiki/File:Arms_of_Peter_II,_Count_of_Urgell.svg',modificaciones:'Metadatos de edición retirados y viewBox añadido; dibujo conservado.'},
  'Della Scala': {archivo:'/escudos/stemma-della-scala.svg',titulo:'Stemma della Scala.svg',autor:'Xander; revisión de MostEpic',licencia:'Dominio público',licenciaUrl:'https://creativecommons.org/publicdomain/mark/1.0/',fuente:'https://commons.wikimedia.org/wiki/File:Stemma_della_Scala.svg',modificaciones:'Metadatos de edición retirados.'},
  "Zúñiga": {"archivo": "/escudos/zuniga-sin-corona.svg", "titulo": "Ducado de Béjar (Casa de Zúñiga).svg", "autor": "Erlenmeyer", "licencia": "CC BY-SA 4.0", "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Ducado_de_Béjar_(Casa_de_Zúñiga).svg", "modificaciones": "Se retira el grupo completo de la corona exterior y se encuadra el escudo; se conservan la banda y la cadena."},
  "Bohun": {"archivo": "/escudos/bohun.svg", "titulo": "Arms of the House of de Bohun.svg", "autor": "Sodacan", "licencia": "CC BY-SA 3.0", "licenciaUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Arms_of_the_House_of_de_Bohun.svg"},
  "Anjou-Gâtinais": {"archivo": "/escudos/anjou-gatinais.svg", "titulo": "Arms of Geoffrey of Anjou.svg", "autor": "Sodacan", "licencia": "CC BY-SA 3.0", "licenciaUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Arms_of_Geoffrey_of_Anjou.svg"},
  "Borbón": {"archivo": "/escudos/borbon-antiguo.svg", "titulo": "Arms of Robert de Clermont.svg", "autor": "Carlodangio; elementos de Sodacan", "licencia": "CC BY-SA 4.0", "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Arms_of_Robert_de_Clermont.svg"},
  "Valois-Alençon": {"archivo": "/escudos/valois-alencon.svg", "titulo": "Arms of Pierre dAlencon.svg", "autor": "Carlodangio; elementos de Sodacan", "licencia": "CC BY-SA 4.0", "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Arms_of_Pierre_dAlencon.svg"},
  "Anjou-Hungría": {"modificaciones":"Se añade viewBox para el escalado responsivo; el dibujo se conserva sin cambios.","archivo": "/escudos/anjou-hungria.svg", "titulo": "Arms of Charles Robert of Hungary.svg", "autor": "Carlodangio; elementos de Sodacan", "licencia": "CC BY-SA 4.0", "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Arms_of_Charles_Robert_of_Hungary.svg"},
  "Borbón-Condé": {"archivo": "/escudos/borbon-conde.svg", "titulo": "Arms of France (France Moderne).svg", "autor": "Sodacan; adaptación del Atlas", "licencia": "CC BY-SA 4.0", "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Arms_of_France_(France_Moderne).svg", "modificaciones": "Se añade un bastón de gules recortado en banda, diferencia de la casa de Condé.", "fuentesAdicionales": [{"titulo": "Patrimoine · armas de Condé", "fuente": "https://pop.culture.gouv.fr/notice/palissy/IM02002118"}]},
  "Borbón-Parma": {"archivo": "/escudos/borbon-parma.svg", "titulo": "Arms of France (France Moderne).svg", "autor": "Sodacan; adaptación del Atlas", "licencia": "CC BY-SA 4.0", "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Arms_of_France_(France_Moderne).svg", "modificaciones": "Se añade la bordura de gules de Borbón-Anjou; se muestra el escudo familiar, sin las grandes armas compuestas posteriores."},
  "Valois-Anjou": {"archivo": "/escudos/valois-anjou.svg", "titulo": "Arms of the Kings of France (France Ancien).svg", "autor": "Saltspan, elementos de Sodacan; adaptación del Atlas", "licencia": "CC BY-SA 4.0", "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Arms_of_the_Kings_of_France_(France_Ancien).svg", "modificaciones": "Se añade la bordura de gules de Valois-Anjou. Modelo antiguo sembrado, anterior a la reducción a tres flores de lis."},
  "Valois-Orleans": {"archivo": "/escudos/arms-of-the-dukes-of-orleans.svg", "titulo": "Arms of the Dukes of Orléans.svg", "autor": "Éduarel", "licencia": "CC BY-SA 3.0", "licenciaUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Arms_of_the_Dukes_of_Orl%C3%A9ans.svg"},
  "Borbón-Orleans-Gastón": {"archivo": "/escudos/arms-of-the-dukes-of-orleans.svg", "titulo": "Arms of the Dukes of Orléans.svg", "autor": "Éduarel", "licencia": "CC BY-SA 3.0", "licenciaUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Arms_of_the_Dukes_of_Orl%C3%A9ans.svg"},

  'Toulouse': {archivo:'/escudos/toulouse.svg',titulo:'Arms of Languedoc.svg',autor:'Heralder',licencia:'CC BY-SA 3.0',licenciaUrl:'https://creativecommons.org/licenses/by-sa/3.0/',fuente:'https://commons.wikimedia.org/wiki/File:Arms_of_Languedoc.svg'},
  'Butler': {archivo:'/escudos/butler.svg',titulo:'Arms of Butler.svg',autor:'Sodacan',licencia:'CC BY-SA 4.0',licenciaUrl:'https://creativecommons.org/licenses/by-sa/4.0/',fuente:'https://commons.wikimedia.org/wiki/File:Arms_of_Butler.svg'},
  "Piast": {"archivo":"/escudos/piast-sin-corona-exterior.png","titulo":"COA Kingdom of Poland.svg","autor":"Wereszczyński","licencia":"CC BY-SA 4.0","fuente":"https://commons.wikimedia.org/wiki/File:COA_Kingdom_of_Poland.svg","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","formato":"PNG de 500 px renderizado desde el SVG adaptado.","modificaciones":"Se retira la corona exterior y se ajusta el encuadre al escudo; se conserva la corona del águila."},
  "Nassau": {"archivo":"/escudos/nassau-coronado.svg","titulo":"Wapen Nassauw.svg","autor":"Katepanomegas y MostEpic; adaptación del Atlas","licencia":"CC BY-SA 4.0","fuente":"https://commons.wikimedia.org/wiki/File:Wapen_Nassauw.svg","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","modificaciones":"Se añade al león de Wapen Nassauw (CC BY-SA 3.0) la corona del modelo de Nassau-Saarbrücken (CC BY-SA 4.0).","fuentesAdicionales":[{"titulo":"Corona · Arms of the house of Nassau-Saarbrücken.svg","autor":"MostEpic","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_house_of_Nassau-Saarbr%C3%BCcken.svg"}]},
  "Brabante": {"archivo":"/escudos/brabante-leon-solo.svg","titulo":"Coat of arms Brabant - Limbourg 02.svg","autor":"Brookford","licencia":"CC BY-SA 4.0","fuente":"https://commons.wikimedia.org/wiki/File:Coat_of_arms_Brabant_-_Limbourg_02.svg","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","modificaciones":"Se aísla el león del primer cuartel del modelo Brabant–Limbourg, sobre sable, y se encuadra en un escudo simple."},
  "Barberini": {"archivo":"/escudos/barberini.png","titulo":"Coat of arms of the House of Barberini.svg","autor":"F l a n k e r","licencia":"Dominio público","fuente":"https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_the_House_of_Barberini.svg","formato":"PNG de 500 px de la versión vectorial, sin cambios en el dibujo."},
  "Loyola": {"archivo":"/escudos/loyola.png","titulo":"Escudo de Armas de la casa de Loyola.png","autor":"Casadeemparan","licencia":"CC BY-SA 4.0","fuente":"https://commons.wikimedia.org/wiki/File:Escudo_de_Armas_de_la_casa_de_Loyola.png","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  "Borgoña": {"archivo":"/escudos/borgona.png","titulo":"Old Arms of the Dukes of Burgundy.svg","autor":"Heralder","licencia":"CC BY-SA 3.0","fuente":"https://commons.wikimedia.org/wiki/File:Old_Arms_of_the_Dukes_of_Burgundy.svg","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","formato":"PNG de 500 px de la versión vectorial, sin cambios en el dibujo."},
  "Artois": {"archivo":"/escudos/artois.svg","titulo":"Arms of Robert dArtois.svg","autor":"Carlodangio","licencia":"CC BY-SA 4.0","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_Robert_dArtois.svg","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  "Bjälbo": {"archivo":"/escudos/bjalbo.svg","titulo":"Blason Birger jarl.svg","autor":"Jacques63","licencia":"CC BY-SA 4.0","fuente":"https://commons.wikimedia.org/wiki/File:Blason_Birger_jarl.svg","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  "Châtillon": {"archivo":"/escudos/chatillon.svg","titulo":"Arms of the house of Châtillon.svg","autor":"MostEpic","licencia":"CC BY-SA 4.0","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_house_of_Ch%C3%A2tillon.svg","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  "Grailly": {"archivo":"/escudos/grailly.svg","titulo":"Arms of John III of Grailly.svg","autor":"Heralder","licencia":"CC BY-SA 3.0","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_John_III_of_Grailly.svg","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  "Piccolomini": {"archivo":"/escudos/piccolomini.svg","titulo":"Arms of the house of Piccolomini.svg","autor":"MostEpic","licencia":"CC BY-SA 4.0","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_house_of_Piccolomini.svg","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  "Colleoni": {"archivo":"/escudos/colleoni.svg","titulo":"Arms of the house of Colleoni.svg","autor":"MostEpic","licencia":"CC BY-SA 4.0","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_house_of_Colleoni.svg","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  "Borgoña-Portugal": {"archivo":"/escudos/borgona-portugal.svg","titulo":"Brasão de armas do reino de Portugal (1247).svg","autor":"Bragancihno","licencia":"CC BY-SA 4.0","fuente":"https://commons.wikimedia.org/wiki/File:Bras%C3%A3o_de_armas_do_reino_de_Portugal_(1247).svg","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  "Saluzzo": {"archivo":"/escudos/saluzzo.svg","titulo":"Saluzzo","autor":"Manuel Muriel Cagigal","licencia":"Obra propia · uso autorizado en el Atlas","fuente":"https://heraldicon.org/arms/wuaiUp/1","procedencia":"Aportación del autor"},
  "Kosača": {"archivo":"/escudos/kosaca.svg","titulo":"Kosača","autor":"Manuel Muriel Cagigal","licencia":"Obra propia · uso autorizado en el Atlas","fuente":"https://heraldicon.org/arms/XkFJfE/1","procedencia":"Aportación del autor"},
  "Carafa": {"archivo":"/escudos/carafa.svg","titulo":"Carafa","autor":"Manuel Muriel Cagigal","licencia":"Obra propia · uso autorizado en el Atlas","fuente":"https://heraldicon.org/arms/RMcWVN/1","procedencia":"Aportación del autor"},
  "Babenberg": {"archivo":"/escudos/babenberg.svg","titulo":"Babenberg","autor":"Manuel Muriel Cagigal","licencia":"Obra propia · uso autorizado en el Atlas","fuente":"https://heraldicon.org/arms/8jhuOu/1","procedencia":"Aportación del autor"},
  "Zrinski": {"archivo":"/escudos/zrinski.svg","titulo":"Zrinski.svg","autor":"Joakim Spuller (JSpuller)","licencia":"CC BY-NC-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-nc-sa/3.0/","fuente":"https://wappenwiki.org/index.php/File:Zrinski.svg","procedencia":"WappenWiki"},
  "Montfort-Bretaña": {"archivo":"/escudos/montfort-bretana.svg","titulo":"Arms of Jean III de Bretagne.svg","autor":"Carlodangio; elementos de Sodacan","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_Jean_III_de_Bretagne.svg","formato":"SVG original; dibujo sin cambios."},

  "Saboya-Carignano": {"archivo":"/escudos/savoy-carignano.png","titulo":"Savoy-Carignano.png","autor":"Alexanderturnerrrrr","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Savoy-Carignano.png"},
  "Pallars": {"archivo":"/escudos/pallars-sin-corona.svg","titulo":"Escut dels comtes de Pallars.svg","autor":"Xavi Garcia","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Escut_dels_comtes_de_Pallars.svg","modificaciones":"Se retira la corona exterior y se ajusta el encuadre; se conserva el dibujo del escudo."},
  "Baux": {"archivo":"/escudos/arms-of-the-lords-of-baux.svg","titulo":"Arms of the Lords of Baux.svg","autor":"Euryrel","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_Lords_of_Baux.svg"},
  "FitzGerald": {"archivo":"/escudos/duke-of-leinster.png","titulo":"Duke of Leinster.svg","autor":"Tech King465","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Duke_of_Leinster.svg","formato":"PNG de 500 px renderizado a partir del SVG, sin cambios en el dibujo."},
  "Bruce": {"archivo":"/escudos/arms-of-bruce.svg","titulo":"Arms of Bruce.svg","autor":"Sodacan","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_Bruce.svg"},
  "Ascania": {"archivo":"/escudos/arms-of-ascania-ancient.svg","titulo":"Arms of the house of Ascania (ancient).svg","autor":"MostEpic","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_house_of_Ascania_(ancient).svg"},
  "Avesnes": {"archivo":"/escudos/avesnes.svg","titulo":"Avesnes","autor":"Manuel Muriel Cagigal","licencia":"Obra propia · uso autorizado en el Atlas","fuente":"https://heraldicon.org/arms/Z5dNEC/1","procedencia":"Aportación del autor"},

  "Capeto": {"archivo":"/escudos/arms-of-the-kings-of-france-france-ancien-.svg","titulo":"Arms of the Kings of France (France Ancien).svg","autor":"Saltspan, con elementos de Sodacan","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_Kings_of_France_(France_Ancien).svg"},
  "Valois": {"archivo":"/escudos/arms-of-france-france-moderne-.svg","titulo":"Arms of France (France Moderne).svg","autor":"Sodacan","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_France_(France_Moderne).svg"},
  "Valois-Angulema": {"archivo":"/escudos/arms-of-france-france-moderne-.svg","titulo":"Arms of France (France Moderne).svg","autor":"Sodacan","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_France_(France_Moderne).svg"},
  "Anjou": {"archivo":"/escudos/arms-of-jean-danjou.svg","titulo":"Arms of Jean dAnjou.svg","autor":"Carlodangio","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_Jean_dAnjou.svg"},
  "Dreux": {"archivo":"/escudos/arms-of-robert-de-dreux.svg","titulo":"Arms of Robert de Dreux.svg","autor":"Carlodangio","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_Robert_de_Dreux.svg"},
  "Plantagenet": {"archivo":"/escudos/royal-arms-of-england.svg","titulo":"Royal arms of England.svg","autor":"Sodacan","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Royal_arms_of_England.svg"},
  "Barcelona": {"archivo":"/escudos/royal-arms-of-aragon.svg","titulo":"Royal arms of Aragon.svg","autor":"Heralder","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Royal_arms_of_Aragon.svg"},
  "Foix": {"archivo":"/escudos/arms-of-the-counts-of-foix.svg","titulo":"Arms of the Counts of Foix.svg","autor":"Heralder","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_Counts_of_Foix.svg"},
  "Avís": {"archivo":"/escudos/brasao-de-armas-do-reino-de-portugal-1385-.svg","titulo":"Brasão de armas do reino de Portugal (1385).svg","autor":"Bragancihno","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Bras%C3%A3o_de_armas_do_reino_de_Portugal_(1385).svg"},
  "Habsburgo": {"archivo":"/escudos/arms-of-counts-of-habsbourg.svg","titulo":"Arms of Counts of Habsbourg.svg","autor":"Heralder","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_Counts_of_Habsbourg.svg"},
  "Luxemburgo": {"archivo":"/escudos/arms-of-the-counts-of-luxembourg.svg","titulo":"Arms of the Counts of Luxembourg.svg","autor":"Katepanomegas","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_Counts_of_Luxembourg.svg"},
  "Wittelsbach": {"archivo":"/escudos/armoiries-baviere.svg","titulo":"Armoiries Bavière.svg","autor":"Odejea y Zyxrq (revisión de 2024)","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Armoiries_Bavi%C3%A8re.svg","revision":"2024-01-29"},
  "Hohenstaufen": {"archivo":"/escudos/or-three-leopards-sable.svg","titulo":"Or three leopards sable.svg","autor":"Ssolbergj","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Or_three_leopards_sable.svg"},
  "Welf": {"archivo":"/escudos/coat-of-arms-of-brunswick-luneburg.svg","titulo":"Coat of Arms of Brunswick-Lüneburg.svg","autor":"Kaiser Torikka, con elementos de Sodacan","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Coat_of_Arms_of_Brunswick-L%C3%BCneburg.svg"},
  "Hesse": {"archivo":"/escudos/arms-of-the-house-of-hesse-1200-1450-.svg","titulo":"Arms of the house of Hesse (1200-1450).svg","autor":"MostEpic","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_house_of_Hesse_(1200-1450).svg"},
  "La Marck": {"archivo":"/escudos/arms-of-the-house-of-la-marck.svg","titulo":"Arms of the House of La Marck.svg","autor":"Euryrel","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_House_of_La_Marck.svg"},
  "Médici": {"archivo":"/escudos/augmented-arms-of-medici.svg","titulo":"Augmented Arms of Medici.svg","autor":"Heralder","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Augmented_Arms_of_Medici.svg"},
  "Árpád": {"archivo":"/escudos/arms-of-hungary-ancient-.svg","titulo":"Arms of Hungary (ancient).svg","autor":"The White Lion, a partir de Carlodangio","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_Hungary_(ancient).svg"},
  "Lusignan": {"archivo":"/escudos/arms-of-the-lords-of-lusignan.svg","titulo":"Arms of the Lords of Lusignan.svg","autor":"James2813","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_Lords_of_Lusignan.svg"},
  "Oldemburgo": {"archivo":"/escudos/arms-of-the-county-of-oldenburg.svg","titulo":"Arms of the County of Oldenburg.svg","autor":"Éduarel","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_County_of_Oldenburg.svg"},
  "Estridsen": {"archivo":"/escudos/coat-of-arms-of-danish-shield-14c-.svg","titulo":"Coat of arms of Danish shield (14c).svg","autor":"Samhanin, Nancystodd y 痛","licencia":"CC BY 3.0","licenciaUrl":"https://creativecommons.org/licenses/by/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Danish_shield_(14c).svg"},
  "Plantagenet-Lancaster": {"archivo":"/escudos/royal-arms-of-england-1399-1603-.svg","titulo":"Royal Arms of England (1399-1603).svg","autor":"Sodacan","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Royal_Arms_of_England_(1399-1603).svg"},
  "Plantagenet-York": {"archivo":"/escudos/royal-arms-of-england-1399-1603-.svg","titulo":"Royal Arms of England (1399-1603).svg","autor":"Sodacan","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Royal_Arms_of_England_(1399-1603).svg"},
  "Estuardo": {"archivo":"/escudos/royal-arms-of-the-kingdom-of-scotland.svg","titulo":"Royal Arms of the Kingdom of Scotland.svg","autor":"Sodacan","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Royal_Arms_of_the_Kingdom_of_Scotland.svg"},
  "Valois-Borgoña": {"archivo":"/escudos/arms-of-the-duke-of-burgundy-since-1430.svg","titulo":"Arms of the Duke of Burgundy since 1430.svg","autor":"Heralder","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_Duke_of_Burgundy_since_1430.svg"},
  "Ivrea-Borgoña": {"archivo":"/escudos/royal-coat-of-arms-of-the-crown-of-castile-1284-1390-.svg","titulo":"Royal Coat of Arms of the Crown of Castile (1284-1390).svg","autor":"Heralder","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Royal_Coat_of_Arms_of_the_Crown_of_Castile_(1284-1390).svg"},
  "Trastámara": {"archivo":"/escudos/arms-of-the-catholic-monarchs-1474-1492-.png","titulo":"Arms of the Catholic Monarchs (1474-1492).svg","autor":"Heralder","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_Catholic_Monarchs_(1474-1492).svg","formato":"PNG de 500 px generado por Commons a partir del SVG"},
  "Braganza": {"archivo":"/escudos/coat-of-arms-of-the-house-of-braganza.svg","titulo":"Coat of arms of the House of Braganza.svg","autor":"Cantabrucu","licencia":"CC0","licenciaUrl":"https://creativecommons.org/publicdomain/zero/1.0/","fuente":"https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_the_House_of_Braganza.svg"},
  "Hohenzollern": {"archivo":"/escudos/wappen-hohenzollern-2.svg","titulo":"Wappen Hohenzollern 2.svg","autor":"Намѣсникъ","licencia":"CC BY 3.0","licenciaUrl":"https://creativecommons.org/licenses/by/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Wappen_Hohenzollern_2.svg"},
  "Wettin": {"archivo":"/escudos/armoiries-saxe2.svg","titulo":"Armoiries Saxe2.svg","autor":"Намѣсникъ, FDRMRZUSA y MostEpic, a partir de Sodacan","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Armoiries_Saxe2.svg"},
  "Saboya": {"archivo":"/escudos/arms-of-the-house-of-savoy.svg","titulo":"Arms of the House of Savoy.svg","autor":"Katepanomegas; obra derivada de Fry1989","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_House_of_Savoy.svg"},
  "Este": {"archivo":"/escudos/arms-of-the-house-of-este-1-.svg","titulo":"Arms of the house of Este (1).svg","autor":"MostEpic","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_house_of_Este_(1).svg"},
  "Přemysl": {"archivo":"/escudos/banner-premyslid-shield.svg","titulo":"Banner Premyslid.svg","autor":"Nesporim, basado en Wereszczyński","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Banner_Premyslid.svg","modificaciones":"Metadatos de edición retirados y águila encuadrada en un escudo, conservando sus proporciones."},
  "Visconti": {"archivo":"/escudos/arms-of-the-house-of-visconti-1277-.svg","titulo":"Arms of the House of Visconti (1277).svg","autor":"Heralder y Tom-L","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_House_of_Visconti_(1277).svg"},
  "Álvarez de Toledo": {"archivo":"/escudos/arms-of-the-house-of-alvarez-de-toledo-template-.svg","titulo":"Arms of the House of Álvarez de Toledo (Template).svg","autor":"Heralder","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_House_of_%C3%81lvarez_de_Toledo_(Template).svg"},
  "Borbón-Orleans": {"archivo":"/escudos/arms-of-the-dukes-of-orleans.svg","titulo":"Arms of the Dukes of Orléans.svg","autor":"Éduarel","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_Dukes_of_Orl%C3%A9ans.svg"},
  "Évreux": {"archivo":"/escudos/arms-of-louis-devereux.svg","titulo":"Arms of Louis dEvereux.svg","autor":"Carlodangio","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_Louis_dEvereux.svg"},
  "Anjou-Tarento": {"archivo":"/escudos/arms-of-philippe-de-tarente.svg","titulo":"Arms of Philippe de Tarente.svg","autor":"Carlodangio","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_Philippe_de_Tarente.svg"},
  "Courtenay": {"archivo":"/escudos/arms-of-the-house-of-courtenay-undifferencied-arms-.svg","titulo":"Arms of the House of Courtenay (undifferencied arms).svg","autor":"TheDukeOfExeter","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_House_of_Courtenay_(undifferencied_arms).svg"},
  "Champaña": {"archivo":"/escudos/blason-champagne-primitif.svg","titulo":"Blason Champagne primitif.svg","autor":"Heralder","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Blason_Champagne_primitif.svg"},
  "Albret": {"archivo":"/escudos/coat-of-arms-of-charles-dalbret.svg","titulo":"Coat of arms of Charles dAlbret.svg","autor":"Carlodangio","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Charles_dAlbret.svg"},
  "Tudor": {"archivo":"/escudos/royal-arms-of-england-1399-1603-.svg","titulo":"Royal Arms of England (1399-1603).svg","autor":"Sodacan","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Royal_Arms_of_England_(1399-1603).svg"},
  "Jimena": {"archivo":"/escudos/armas-de-la-dinastia-jimena-de-navarra.svg","titulo":"Armas de la Dinastia Jimena de Navarra.svg","autor":"Miguillen","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Armas_de_la_Dinastia_Jimena_de_Navarra.svg"},
  "Casa de Aragón": {"archivo":"/escudos/royal-coat-and-shield-of-majorca-c.1276-14th-century.svg","titulo":"Royal Coat and Shield of Majorca c.1276-14th Century.svg","autor":"Heralder","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Royal_Coat_and_Shield_of_Majorca_c.1276-14th_Century.svg"},
  "Barcelona-Sicilia": {"archivo":"/escudos/arms-of-the-aragonese-kings-of-sicily-shape-variant-.svg","titulo":"Arms of the Aragonese Kings of Sicily (Shape Variant).svg","autor":"Heralder","licencia":"Dominio público","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_Aragonese_Kings_of_Sicily_(Shape_Variant).svg"},
  "Habsburgo-Lorena": {"archivo":"/escudos/genealogical-arms-house-of-habsburg-lorraine-1806.svg","titulo":"Genealogical arms House of Habsburg-Lorraine 1806.svg","autor":"Pelicanegg","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Genealogical_arms_House_of_Habsburg-Lorraine_1806.svg"},
  "Lorena": {"archivo":"/escudos/arms-of-lorraine.svg","titulo":"Arms of Lorraine.svg","autor":"MostEpic","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_Lorraine.svg"},
  "Württemberg": {"archivo":"/escudos/wuerttemberg-arms.svg","titulo":"Wuerttemberg Arms.svg","autor":"Ipankonin","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Wuerttemberg_Arms.svg"},
  "Mecklemburgo": {"archivo":"/escudos/wappen-mecklenburg-2.svg","titulo":"Wappen Mecklenburg 2.svg","autor":"OwenBlacker; obra derivada de Намѣсникъ","licencia":"Dominio público","fuente":"https://commons.wikimedia.org/wiki/File:Wappen_Mecklenburg_2.svg"},
  "Hannover": {"archivo":"/escudos/royal-hanover-inescutcheon.svg","titulo":"Royal Hanover Inescutcheon.svg","autor":"Sodacan","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Royal_Hanover_Inescutcheon.svg"},
  "Romanov": {"archivo":"/escudos/house-of-romanoff.svg","titulo":"House of Romanoff.svg","autor":"Taubiy y Tom99argie (versión de 2020, restaurada en 2025)","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:House_of_Romanoff.svg","revision":"2025-09-27"},
  "Paleólogo-Monferrato": {"archivo":"/escudos/arms-of-the-house-of-palaiologos-montferrat-1-.svg","titulo":"Arms of the house of Palaiologos-Montferrat (1).svg","autor":"MostEpic","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_house_of_Palaiologos-Montferrat_(1).svg"},
  "Sforza": {"archivo":"/escudos/coa-sforza.svg","titulo":"CoA Sforza.svg","autor":"Katepanomegas","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:CoA_Sforza.svg"},
  "Gonzaga": {"archivo":"/escudos/arms-of-the-house-of-gonzaga-ancient-.svg","titulo":"Arms of the house of Gonzaga (ancient).svg","autor":"MostEpic","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_house_of_Gonzaga_(ancient).svg"},
  "Farnesio": {"archivo":"/escudos/arms-of-the-house-of-farnese.svg","titulo":"Arms of the House of Farnese.svg","autor":"Sodacan","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_House_of_Farnese.svg"},
  "Della Rovere": {"archivo":"/escudos/stemma-della-famiglia-della-rovere.svg","titulo":"Stemma della famiglia Della Rovere.svg","autor":"ZuppaDiCarlo","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Stemma_della_famiglia_Della_Rovere.svg"},
  "Orsini": {"archivo":"/escudos/coat-of-arms-of-the-house-of-orsini-2-.svg","titulo":"Coat of arms of the house of Orsini (2).svg","autor":"MostEpic","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_the_house_of_Orsini_(2).svg"},
  "Colonna": {"archivo":"/escudos/stemma-della-famiglia-colonna.svg","titulo":"Stemma della famiglia Colonna.svg","autor":"ZuppaDiCarlo y Heralder","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Stemma_della_famiglia_Colonna.svg"},
  "Borghese": {"archivo":"/escudos/arms-of-the-house-of-borghese.svg","titulo":"Arms of the house of Borghese.svg","autor":"MostEpic","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_house_of_Borghese.svg"},
  "Borja": {"archivo":"/escudos/arms-of-the-house-of-borgia-1-.svg","titulo":"Arms of the house of Borgia (1).svg","autor":"MostEpic","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_house_of_Borgia_(1).svg"},
  "Gorizia": {"archivo":"/escudos/arms-of-the-house-of-gorizia.png","titulo":"Arms of the house of Gorizia.svg","autor":"MostEpic","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_house_of_Gorizia.svg","formato":"PNG de 500 px generado por Commons a partir del SVG"},
  "Ludovingios": {"archivo":"/escudos/arms-of-the-house-of-hesse-1200-1450-.svg","titulo":"Arms of the house of Hesse (1200-1450).svg","autor":"MostEpic","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_the_house_of_Hesse_(1200-1450).svg"},
  "Anjou-Durazzo": {"archivo":"/escudos/arms-of-jean-de-durazzo.svg","titulo":"Arms of Jean de Durazzo.svg","autor":"Carlodangio","licencia":"CC BY-SA 4.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/4.0/","fuente":"https://commons.wikimedia.org/wiki/File:Arms_of_Jean_de_Durazzo.svg"},
  "Jagellón": {"archivo":"/escudos/coa-family-pl-jagiellon.svg","titulo":"COA family pl Jagiellon.svg","autor":"Christer Sundin","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:COA_family_pl_Jagiellon.svg"},
  "Holstein-Gottorp": {"archivo":"/escudos/blason-dynastie-holstein-gottorp.svg","titulo":"Blason Dynastie Holstein-Gottorp.svg","autor":"A.T-2014 (F5JMH), con elementos de Sodacan","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Blason_Dynastie_Holstein-Gottorp.svg"},
  "Vasa": {"archivo":"/escudos/armoiries-famille-vasa.svg","titulo":"Armoiries famille Vasa.svg","autor":"Odejea","licencia":"CC BY-SA 3.0","licenciaUrl":"https://creativecommons.org/licenses/by-sa/3.0/","fuente":"https://commons.wikimedia.org/wiki/File:Armoiries_famille_Vasa.svg"},
  "Grifo": {"archivo":"/escudos/pol-wojewodztwo-zachodniopomorskie-coa.svg","titulo":"POL województwo zachodniopomorskie COA.svg","autor":"Jerzy Bąk; vectorización de Bastianow","licencia":"CC BY-SA 2.5","licenciaUrl":"https://creativecommons.org/licenses/by-sa/2.5/","fuente":"https://commons.wikimedia.org/wiki/File:POL_województwo_zachodniopomorskie_COA.svg"},
};

export const ESCUDOS_COMMONS = Object.freeze({

  "Tarnowski": {
    "archivo": "/escudos/tanda200-tarnowski.svg",
    "titulo": "POL COA Leliwa.svg",
    "autor": "Tadeusz Gajl; Bastianow; WarX; Avalokitesvara",
    "licencia": "CC BY-SA 3.0",
    "licenciaUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "fuente": "https://commons.wikimedia.org/wiki/File:POL_COA_Leliwa.svg",
    "modificaciones": "Se retiran metadatos de edición y se añade viewBox; dibujo conservado.",
    "en": {
      "autor": "Tadeusz Gajl; Bastianow; WarX; Avalokitesvara",
      "modifications": "Editing metadata removed and a viewBox added; drawing preserved."
    }
  },
  "Sanguszko": {
    "archivo": "/escudos/tanda200-sanguszko.svg",
    "titulo": "POL COA Sanguszko.svg",
    "autor": "Bastianowa (Bastiana)",
    "licencia": "CC BY 3.0",
    "licenciaUrl": "https://creativecommons.org/licenses/by/3.0/",
    "fuente": "https://commons.wikimedia.org/wiki/File:POL_COA_Sanguszko.svg",
    "modificaciones": "Se retiran metadatos de edición y se añade viewBox; dibujo conservado.",
    "en": {
      "autor": "Bastianowa (Bastiana)",
      "modifications": "Editing metadata removed and a viewBox added; drawing preserved."
    }
  },
  "Czartoryski": {
    "archivo": "/escudos/tanda200-czartoryski.svg",
    "titulo": "POL COA Czartoryski.svg",
    "autor": "Bastianowa (Bastiana)",
    "licencia": "CC BY 3.0",
    "licenciaUrl": "https://creativecommons.org/licenses/by/3.0/",
    "fuente": "https://commons.wikimedia.org/wiki/File:POL_COA_Czartoryski.svg",
    "modificaciones": "Se retiran metadatos de edición y se añade viewBox; dibujo conservado.",
    "en": {
      "autor": "Bastianowa (Bastiana)",
      "modifications": "Editing metadata removed and a viewBox added; drawing preserved."
    }
  },
  "Chigi": {
    "archivo": "/escudos/tanda200-chigi.svg",
    "titulo": "Arms of the House of Chigi (1).svg",
    "autor": "MostEpic",
    "licencia": "CC BY-SA 4.0",
    "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "fuente": "https://commons.wikimedia.org/wiki/File:Arms_of_the_House_of_Chigi_(1).svg",
    "modificaciones": "Se retiran metadatos de edición y se añade viewBox; dibujo conservado.",
    "en": {
      "autor": "MostEpic",
      "modifications": "Editing metadata removed and a viewBox added; drawing preserved."
    }
  },
  "Savelli": {
    "archivo": "/escudos/tanda200-savelli.svg",
    "titulo": "Coat of arms of the House of Savelli.svg",
    "autor": "FDRMRZUSA",
    "licencia": "CC BY-SA 4.0",
    "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "fuente": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_the_House_of_Savelli.svg",
    "modificaciones": "Se retiran metadatos de edición y se añade viewBox; dibujo conservado.",
    "en": {
      "autor": "FDRMRZUSA",
      "modifications": "Editing metadata removed and a viewBox added; drawing preserved."
    }
  }
,

  "Beaufort": {
    "archivo": "/escudos/octubre-beaufort.svg",
    "titulo": "Arms of John Beaufort, 1st Earl of Somerset.svg",
    "autor": "Sodacan",
    "licencia": "CC BY-SA 3.0",
    "licenciaUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "fuente": "https://commons.wikimedia.org/wiki/File:Arms_of_John_Beaufort,_1st_Earl_of_Somerset.svg",
    "modificaciones": "Se retiran metadatos de edición; se conserva el dibujo y se asegura el viewBox para el escalado.",
    "en": {
      "autor": "Sodacan",
      "modifications": "Editing metadata removed; drawing preserved and a viewBox ensured for responsive scaling."
    }
  },
  "Neville": {
    "archivo": "/escudos/octubre-neville.svg",
    "titulo": "Coat of Arms - Neville, Earls of Westmorland, and Barons Neville of Raby.svg",
    "autor": "Immanuelle; basado en Rs-nourse",
    "licencia": "CC BY-SA 4.0",
    "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "fuente": "https://commons.wikimedia.org/wiki/File:Coat_of_Arms_-_Neville,_Earls_of_Westmorland,_and_Barons_Neville_of_Raby.svg",
    "modificaciones": "Se retiran metadatos de edición; se conserva el dibujo y se asegura el viewBox para el escalado.",
    "en": {
      "autor": "Immanuelle; based on Rs-nourse",
      "modifications": "Editing metadata removed; drawing preserved and a viewBox ensured for responsive scaling."
    }
  },
  "O’Neill": {
    "archivo": "/escudos/octubre-oneill.png",
    "titulo": "O'Neill Coat of arms.svg",
    "autor": "Cookieman1.1.1",
    "licencia": "CC BY-SA 4.0",
    "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "fuente": "https://commons.wikimedia.org/wiki/File:O%27Neill_Coat_of_arms.svg",
    "modificaciones": "Convertido a PNG; dibujo conservado.",
    "en": {
      "autor": "Cookieman1.1.1",
      "modifications": "Converted to PNG; drawing preserved."
    }
  },
  "Castro": {
    "archivo": "/escudos/octubre-castro.svg",
    "titulo": "Coats of arms of families of Castro.svg",
    "autor": "Manuelfb55",
    "licencia": "CC BY-SA 4.0",
    "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "fuente": "https://commons.wikimedia.org/wiki/File:Coats_of_arms_of_families_of_Castro.svg",
    "modificaciones": "Se retiran metadatos de edición; se conserva el dibujo y se asegura el viewBox para el escalado.",
    "en": {
      "autor": "Manuelfb55",
      "modifications": "Editing metadata removed; drawing preserved and a viewBox ensured for responsive scaling."
    }
  },
  "Shishman": {
    "archivo": "/escudos/octubre-shishman.svg",
    "titulo": "Coat of arms of the Second Bulgarian Empire.svg",
    "autor": "Пакко",
    "licencia": "CC BY-SA 3.0",
    "licenciaUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "fuente": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_the_Second_Bulgarian_Empire.svg",
    "modificaciones": "Se retiran metadatos de edición; se conserva el dibujo y se asegura el viewBox para el escalado.",
    "en": {
      "autor": "Пакко",
      "modifications": "Editing metadata removed; drawing preserved and a viewBox ensured for responsive scaling."
    }
  }
,
  "Nazarí": {"modificaciones":"Se añade viewBox para el escalado responsivo; el dibujo se conserva sin cambios.","archivo": "/escudos/nazari.svg", "titulo": "Arms of the Emirate of Granada (1013-1492).svg", "autor": "Heralder", "licencia": "CC BY-SA 3.0", "licenciaUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "fuente": "https://commons.wikimedia.org/wiki/File:Arms_of_the_Emirate_of_Granada_(1013-1492).svg"},...COMMONS,
 ...ARMS_IMAGES_602,
  "Hetúmida": COMMONS.Habsburgo,
  "Dunkeld": COMMONS.Estuardo,
});
