// 6.5.5 · Portraits of the new rulers, where an identified likeness exists.
// Identified likenesses only; dates refer to the artwork, never the upload or photograph.
import fs from 'node:fs';
const research=JSON.parse(fs.readFileSync('scripts/research/release655/image-research.json'));
const PD=['Dominio público','https://creativecommons.org/publicdomain/mark/1.0/'];
// id: [encuadre, tipo es, tipo en, obra es, obra en, autor es, autor en, fecha es, fecha en]
const R={
 GOTTHARDKETTLER:['50% 20%','Pintura contemporánea','Contemporary painting','Retrato de Gotthard Kettler, duque de Curlandia','Portrait of Gotthard Kettler, Duke of Courland','Autor no identificado','Unidentified artist','1584','1584'],
 JAKOBKETTLER:['50% 25%','Pintura','Painting','Retrato de Jacobo Kettler, duque de Curlandia, Nationalmuseum de Estocolmo','Portrait of Jacob Kettler, Duke of Courland, Nationalmuseum, Stockholm','Autor no identificado','Unidentified artist','Fecha no precisada','Date not specified'],
 ERNSTJOHANNBIRON:['50% 18%','Pintura contemporánea','Contemporary painting','Retrato de Ernesto Juan de Biron','Portrait of Ernst Johann von Biron','Pintor no identificado','Unidentified painter','Hacia 1730','c. 1730'],
 PETERBIRON:['50% 18%','Pintura contemporánea','Contemporary painting','Retrato de Pedro de Biron, duque de Curlandia','Portrait of Peter von Biron, Duke of Courland','Friedrich Hartmann Barisien','Friedrich Hartmann Barisien','1782','1782'],
 WILHELM2HESSE:['50% 30%','Escultura funeraria','Funerary sculpture','Sepulcro de Guillermo II de Hesse (detalle)','Tomb of William II of Hesse (detail)','Autor no identificado; fotografía: Schuber2','Unidentified sculptor; photograph: Schuber2','Fecha no precisada','Date not specified'],
 ALFONSOJORDAN:['50% 30%','Miniatura de manuscrito posterior','Later manuscript miniature','Alfonso Jordán en una inicial historiada del primer cartulario de la ciudad de Tolosa','Alfonso Jordan in a historiated initial of the first cartulary of the city of Toulouse','Artista anónimo del siglo XIII','Anonymous thirteenth-century artist','1205','1205'],
 ALKAMIL:['50% 20%','Pintura posterior','Later painting','Al-Kamil en las Escenas de la vida de san Francisco (detalle), Montefalco','Al-Kamil in the Scenes from the Life of Saint Francis (detail), Montefalco','Benozzo Gozzoli','Benozzo Gozzoli','1452','1452'],
};
const es={},en={};
for(const [id,[encuadre,tipo,tipoEn,obra,obraEn,autor,autorEn,fecha,fechaEn]] of Object.entries(R)){
 const info=research[id]?.info;if(!info)throw Error('No image '+id);
 if(!fs.existsSync(`.cache/portraits655/${id}_655.webp`))throw Error('Not downloaded '+id);
 const m=info.extmetadata||{};const license=(m.LicenseShortName?.value||'').trim();
 const [derechos,derechosUrl]=license==='Public domain'?PD:[license,m.LicenseUrl?.value];
 if(!derechos||!derechosUrl)throw Error('Unlicensed '+id);
 es[id]={archivo:`/personas-img/${id}_655.webp`,encuadre,tipo,obra,autor,fecha,alt:obra,fuente:'Wikimedia Commons',fuenteUrl:info.descriptionurl,derechos,derechosUrl};
 en[id]={tipo:tipoEn,obra:obraEn,autor:autorEn,fecha:fechaEn,alt:obraEn};
}
fs.writeFileSync('src/data/imagenesPersonas655.js','// 6.5.5 · Portraits of the most relevant people without one, with artwork dates and licences.\nexport const PORTRAITS_655='+JSON.stringify(es,null,1)+';\n');
fs.writeFileSync('src/features/english/portraits655.js','// 6.5.5 · English artwork credits.\nexport const PORTRAITS_655_EN='+JSON.stringify(en,null,1)+';\n');
console.log(Object.keys(es).length,'portraits');
