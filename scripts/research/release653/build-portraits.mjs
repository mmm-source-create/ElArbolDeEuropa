// 6.5.3 · Twenty-two portraits for the most relevant people who had none.
// Identified likenesses only; dates refer to the artwork, never the upload or photograph.
import fs from 'node:fs';
const research=JSON.parse(fs.readFileSync('scripts/research/release653/image-research.json'));
const PD=['Dominio público','https://creativecommons.org/publicdomain/mark/1.0/'];
// id: [encuadre, tipo es, tipo en, obra es, obra en, autor es, autor en, fecha es, fecha en]
const R={
 ENRIQUE6HOH:['50% 18%','Miniatura de manuscrito','Manuscript miniature','Enrique VI en el Liber ad honorem Augusti','Henry VI in the Liber ad honorem Augusti','Pedro de Éboli','Peter of Eboli','Hacia 1196','c. 1196'],
 CONSTANZA1SIC:['50% 15%','Miniatura de manuscrito','Manuscript miniature','Constanza regresa a Alemania tras su cautiverio en Palermo, Liber ad honorem Augusti','Constance returns to Germany after her captivity in Palermo, Liber ad honorem Augusti','Pedro de Éboli; reproducción: e-codices','Peter of Eboli; reproduction: e-codices','Hacia 1196','c. 1196'],
 TAMARGEO:['50% 18%','Pintura mural contemporánea','Contemporary wall painting','La reina Tamar en el monasterio de Betania','Queen Tamar in the Betania Monastery','Pintor georgiano anónimo','Anonymous Georgian painter','Principios del siglo XIII','Early thirteenth century'],
 VAKHTANG6KARTLI:['50% 20%','Miniatura de manuscrito','Manuscript miniature','Vajtang VI de Kartli','Vakhtang VI of Kartli','Autor no identificado','Unidentified artist','Siglo XVIII','Eighteenth century'],
 GIORGI12GEO:['50% 22%','Pintura','Painting','Retrato de Jorge XII de Kartli-Kajetia','Portrait of George XII of Kartli-Kakheti','Joseph Goetting','Joseph Goetting','Hacia 1800','c. 1800'],
 CARLOS1ANJ:['50% 30%','Escultura contemporánea','Contemporary sculpture','Estatua de Carlos I de Anjou (detalle), Museos Capitolinos','Statue of Charles I of Anjou (detail), Capitoline Museums','Arnolfo di Cambio; fotografía: Son of Groucho','Arnolfo di Cambio; photograph: Son of Groucho','Hacia 1277','c. 1277'],
 FEDERICO2SIC:['50% 30%','Mosaico','Mosaic','Federico III, rey de Sicilia, en el ábside de la catedral de Mesina','Frederick III, King of Sicily, in the apse of Messina Cathedral','Autor no identificado','Unidentified artist','Siglo XIV','Fourteenth century'],
 FULK5JER:['50% 22%','Miniatura de manuscrito posterior','Later manuscript miniature','Coronación de Fulco y Melisenda como reyes de Jerusalén','Coronation of Fulk and Melisende as king and queen of Jerusalem','Autor no identificado','Unidentified artist','Siglo XIII','Thirteenth century'],
 PHILIPWILHELMPAL:['50% 18%','Pintura','Painting','Retrato de Felipe Guillermo, elector palatino','Portrait of Philip William, Elector Palatine','Autor no identificado','Unidentified artist','1680–1690','1680–1690'],
 LUIS2ANJOU:['50% 25%','Pintura contemporánea','Contemporary painting','Retrato de Luis II de Anjou','Portrait of Louis II of Anjou','Atribuido a Barthélemy d’Eyck','Attributed to Barthélemy d’Eyck','Hacia 1456–1465','c. 1456–1465'],
 FERN1NAP:['50% 30%','Escultura','Sculpture','Busto de Fernando I de Nápoles','Bust of Ferdinand I of Naples','Autor no identificado; fotografía de un usuario de Wikimedia Commons','Unidentified artist; photograph by a Wikimedia Commons user','Siglo XV','Fifteenth century'],
 LADISLAONAP:['50% 25%','Pintura posterior','Later painting','Ladislao de Nápoles, serie Gioviana de los Uffizi','Ladislaus of Naples, Giovio Series, Uffizi','Cristofano dell’Altissimo','Cristofano dell’Altissimo','1552','1552'],
 LUIS10FRA:['50% 20%','Miniatura de manuscrito','Manuscript miniature','Luis X en la Vida de san Luis','Louis X in the Life of Saint Louis','Autor no identificado','Unidentified artist','Hacia 1330–1340','c. 1330–1340'],
 CARLOS4FRA:['50% 18%','Miniatura de manuscrito','Manuscript miniature','Coronación de Carlos IV el Hermoso (detalle)','Coronation of Charles IV the Fair (detail)','Miniaturista francés anónimo','Anonymous French illuminator','Siglo XIV','Fourteenth century'],
 LUIS1ANJOU:['50% 30%','Copia posterior de un retrato medieval','Later copy of a medieval portrait','Luis I de Anjou de perfil, colección Gaignières','Louis I of Anjou in profile, Gaignières collection','Autor no identificado','Unidentified artist','Siglo XVII, copia de un original del siglo XIV','Seventeenth century, copy of a fourteenth-century original'],
 SANCHO6NAV:['50% 25%','Miniatura de manuscrito','Manuscript miniature','Sancho VI de Navarra en el Compendio de crónicas de reyes','Sancho VI of Navarre in the Compendium of Chronicles of Kings','Autor no identificado','Unidentified artist','Hacia 1312–1325','c. 1312–1325'],
 ENRIQ3ING:['50% 25%','Miniatura de manuscrito','Manuscript miniature','Coronación de Enrique III, Effigies ad regem Angliae','Coronation of Henry III, Effigies ad regem Angliae','Autor no identificado','Unidentified artist','Hacia 1280–1300','c. 1280–1300'],
 FRED1DEN:['50% 25%','Pintura posterior','Later painting','Retrato de Federico I de Dinamarca','Portrait of Frederick I of Denmark','Atribuido a Jacob Binck','Attributed to Jacob Binck','1539','1539'],
 GUIDOBALDO2ROVERE:['50% 18%','Pintura contemporánea','Contemporary painting','Retrato de Guidobaldo II della Rovere, duque de Urbino','Portrait of Guidobaldo II della Rovere, Duke of Urbino','Tiziano','Titian','1545','1545'],
 DAVID6GEO:['50% 20%','Pintura mural','Wall painting','El rey David Narin, monasterio de Gelati','King David Narin, Gelati Monastery','Pintor georgiano anónimo','Anonymous Georgian painter','Fecha no precisada','Date not specified'],
 DEMETRIO2GEO:['50% 18%','Pintura mural','Wall painting','Demetrio II de Georgia','Demetrius II of Georgia','Pintor georgiano anónimo; fotografía: r e z a r e z a','Anonymous Georgian painter; photograph: r e z a r e z a','Fecha no precisada','Date not specified'],
 BEATRIZ1BORGCONDE:['50% 30%','Miniatura de manuscrito posterior','Later manuscript miniature','Beatriz de Borgoña (detalle), MS. Laud Misc. 587','Beatrice of Burgundy (detail), MS. Laud Misc. 587','Autor no identificado','Unidentified artist','Siglo XIV','Fourteenth century'],
};
const es={},en={};
for(const [id,[encuadre,tipo,tipoEn,obra,obraEn,autor,autorEn,fecha,fechaEn]] of Object.entries(R)){
 const info=research[id]?.info;if(!info)throw Error('No image '+id);
 if(!fs.existsSync(`.cache/portraits653/${id}_653.webp`))throw Error('Not downloaded '+id);
 const m=info.extmetadata||{};const license=(m.LicenseShortName?.value||'').trim();
 const [derechos,derechosUrl]=license==='Public domain'?PD:[license,m.LicenseUrl?.value];
 if(!derechos||!derechosUrl)throw Error('Unlicensed '+id);
 es[id]={archivo:`/personas-img/${id}_653.webp`,encuadre,tipo,obra,autor,fecha,alt:obra,fuente:'Wikimedia Commons',fuenteUrl:info.descriptionurl,derechos,derechosUrl};
 en[id]={tipo:tipoEn,obra:obraEn,autor:autorEn,fecha:fechaEn,alt:obraEn};
}
fs.writeFileSync('src/data/imagenesPersonas653.js','// 6.5.3 · Portraits of the most relevant people without one, with artwork dates and licences.\nexport const PORTRAITS_653='+JSON.stringify(es,null,1)+';\n');
fs.writeFileSync('src/features/english/portraits653.js','// 6.5.3 · English artwork credits.\nexport const PORTRAITS_653_EN='+JSON.stringify(en,null,1)+';\n');
console.log(Object.keys(es).length,'portraits');
