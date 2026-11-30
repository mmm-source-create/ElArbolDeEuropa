import fs from 'node:fs';
import {PERSONAS} from '../../../src/data/personas.js';
const names=new Map(PERSONAS.map(p=>[p.id,p.nombre]));
const dir='scripts/research/release641';
const research=JSON.parse(fs.readFileSync(`${dir}/image-research.json`));
const people=JSON.parse(fs.readFileSync('src/content/v641/people.json'));
const strip=value=>(value||'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
const unknown=['Autor no identificado','Unidentified artist'];
// Dates refer to the artwork, never the upload or photograph date.
const overrides={
 PIETRO_ZIANI_DOGE:['Domenico Tintoretto','Domenico Tintoretto','Finales del siglo XVI','Late sixteenth century'],
 JACOPO_TIEPOLO_DOGE:['Domenico Tintoretto','Domenico Tintoretto','Finales del siglo XVI','Late sixteenth century'],
 MARINO_MOROSINI_DOGE:['Palma el Joven','Palma il Giovane','1593','1593'],
 RANIERI_ZENO_DOGE:['Domenico Tintoretto','Domenico Tintoretto','Finales del siglo XVI','Late sixteenth century'],
 LORENZO_TIEPOLO_DOGE:['Domenico Tintoretto','Domenico Tintoretto','Finales del siglo XVI','Late sixteenth century'],
 JACOPO_CONTARINI_DOGE:['Antonio Nani','Antonio Nani','1867','1867'],
 GIOVANNI_DANDOLO_DOGE:['Domenico Tintoretto','Domenico Tintoretto','Finales del siglo XVI','Late sixteenth century'],
 MARINO_ZORZI_DOGE:['Antonio Nani','Antonio Nani','1840','1840'],
 GIOVANNI_SORANZO_DOGE:[...unknown,'Fecha no precisada','Date not specified'],
 FRANCESCO_DANDOLO_DOGE:[...unknown,'Fecha no precisada','Date not specified'],
 BARTOLOMEO_GRADENIGO_DOGE:['Domenico Tintoretto','Domenico Tintoretto','Finales del siglo XVI','Late sixteenth century'],
 ANDREA_DANDOLO_DOGE:['Antonio Nani','Antonio Nani','1867','1867'],
 MARINO_FALIER_DOGE:['Francisco Pradilla y Ortiz','Francisco Pradilla y Ortiz','1883','1883'],
 GIOVANNI_GRADENIGO_DOGE:['Domenico Tintoretto','Domenico Tintoretto','Finales del siglo XVI','Late sixteenth century'],
 GIOVANNI_DOLFIN_DOGE:['Antonio Nani','Antonio Nani','Siglo XIX','Nineteenth century'],
 LORENZO_CELSI_DOGE:['Domenico Tintoretto','Domenico Tintoretto','Finales del siglo XVI','Late sixteenth century'],
 MARCO_CORNER_DOGE:[...unknown,'Fecha no precisada','Date not specified'],
 ANDREA_CONTARINI_DOGE:['Antonio Nani','Antonio Nani','Siglo XIX','Nineteenth century'],
 MICHELE_MOROSINI_DOGE:['Domenico Tintoretto','Domenico Tintoretto','Finales del siglo XVI','Late sixteenth century'],
 ANTONIO_VENIER_DOGE:[...unknown,'Anterior a 1917','Before 1917'],
 LEONARDO_DONA_DOGE:[...unknown,'Siglo XVII','Seventeenth century'],
 MARCANTONIO_MEMMO_DOGE:['Leandro Bassano','Leandro Bassano','1612–1615','1612–1615'],
 GIOVANNI_BEMBO_DOGE:['Domenico Tintoretto','Domenico Tintoretto','1616','1616'],
 NICOLO_DONA_DOGE:['Anónimo; atribuido a Odoardo Fialetti','Anonymous; attributed to Odoardo Fialetti','Hacia 1600–1625','c. 1600–1625'],
 ANTONIO_PRIULI_DOGE:['Anónimo; atribuido a Odoardo Fialetti','Anonymous; attributed to Odoardo Fialetti','Hacia 1600–1625','c. 1600–1625'],
 FRANCESCO_CONTARINI_DOGE:[...unknown,'Hacia 1624','c. 1624'],
 GIOVANNI_CORNER_I_DOGE:['Sebastiano Ricci','Sebastiano Ricci','Principios del siglo XVIII','Early eighteenth century'],
 NICOLO_CONTARINI_DOGE:[...unknown,'Fecha no precisada','Date not specified'],
 FRANCESCO_ERIZZO_DOGE:['Bernardo Strozzi','Bernardo Strozzi','Siglo XVII','Seventeenth century'],
 FRANCESCO_MOLIN_DOGE:['Justus de Corte','Justus de Corte','Siglo XVII','Seventeenth century'],
 CARLO_CONTARINI_DOGE:[...unknown,'Fecha no precisada','Date not specified'],
 FRANCESCO_CORNER_DOGE:['Pietro Liberi','Pietro Liberi','Siglo XVII','Seventeenth century'],
 BERTUCCIO_VALIER_DOGE:['Pietro Liberi','Pietro Liberi','1656–1658','1656–1658'],
 GIOVANNI_PESARO_DOGE:[...unknown,'Siglo XVII','Seventeenth century'],
 DOMENICO_CONTARINI_DOGE:['Atribuido a Nicolas Régnier o Tiberio Tinelli','Attributed to Nicolas Régnier or Tiberio Tinelli','Siglo XVII','Seventeenth century'],
 NICOLO_SAGREDO_DOGE:['Girolamo Forabosco','Girolamo Forabosco','Siglo XVII','Seventeenth century'],
 ALVISE_CONTARINI_DOGE:[...unknown,'Siglo XVII','Seventeenth century'],
 MARCANTONIO_GIUSTINIAN_DOGE:['Sebastiano Bombelli','Sebastiano Bombelli','Siglo XVII','Seventeenth century'],
 FRANCESCO_MOROSINI_DOGE:['Bartolomeo Nazari','Bartolomeo Nazari','1720','1720'],
 SILVESTRO_VALIER_DOGE:['Nicolò Cassana','Nicolò Cassana','1694','1694'],
 ALVISE_MOCENIGO_II_DOGE:[...unknown,'Hacia 1700','c. 1700'],
 GIOVANNI_CORNER_II_DOGE:['Giovanni Agostino Cassana','Giovanni Agostino Cassana','Siglo XVIII','Eighteenth century'],
 ALVISE_MOCENIGO_III_DOGE:[...unknown,'Siglo XVIII','Eighteenth century'],
 CARLO_RUZZINI_DOGE:['Gregorio Lazzarini','Gregorio Lazzarini','1706','1706'],
 ALVISE_PISANI_DOGE:['Pietro Uberti','Pietro Uberti','1735','1735'],
 PIETRO_GRIMANI_DOGE:['Según Bartolomeo Nazari','After Bartolomeo Nazari','Siglo XVIII','Eighteenth century'],
 FRANCESCO_LOREDAN_DOGE:['Fortunato Pasquetti','Fortunato Pasquetti','Siglo XVIII','Eighteenth century'],
 MARCO_FOSCARINI_DOGE:['Autoría no confirmada','Unconfirmed authorship','Siglo XVIII','Eighteenth century'],
 ALVISE_MOCENIGO_IV_DOGE:['Francesco Pavona','Francesco Pavona','1763','1763'],
 PAOLO_RENIER_DOGE:['Lodovico Gallina','Lodovico Gallina','1779','1779'],
 LODOVICO_MANIN_DOGE:['Bernardino Castelli','Bernardino Castelli','Finales del siglo XVIII','Late eighteenth century'],
 OTTO2BRAND:['Gustav Adelbert Seyler','Gustav Adelbert Seyler','1894','1894'],
 ALB2BRAND:['Johannes Boese','Johannes Boese','1898','1898'],
 JUAN1BRAND:['Max Baumbach','Max Baumbach','1900','1900'],
 OTTO3BRAND:['Max Baumbach','Max Baumbach','1900','1900'],
 JUAN2BRAND:[...unknown,'Hacia 1280–1290','c. 1280–1290'],
 OTTO4BRAND:['Maestro del Codex Manesse (pintor adicional I)','Master of the Codex Manesse (Additional Painter I)','Hacia 1305–1340','c. 1305–1340'],
 HERMANNBRAND:['Antoni Boys','Antoni Boys','Finales del siglo XVI','Late sixteenth century'],
 WALDEMARBRAND:['Max Unger','Max Unger','1894–1895','1894–1895'],
 ENRIQUE2BRAND:['August Kraus','August Kraus','1900','1900'],
};
const prints=new Set(['JACOPO_CONTARINI_DOGE','MARINO_ZORZI_DOGE','ANDREA_DANDOLO_DOGE','GIOVANNI_DOLFIN_DOGE','ANDREA_CONTARINI_DOGE','GIOVANNI_SORANZO_DOGE','FRANCESCO_DANDOLO_DOGE','MARCO_CORNER_DOGE','ANTONIO_VENIER_DOGE','NICOLO_CONTARINI_DOGE']);
const statues=new Set(['ALB2BRAND','JUAN1BRAND','OTTO3BRAND','WALDEMARBRAND','ENRIQUE2BRAND']);
const laterPaintings=new Set(['PIETRO_ZIANI_DOGE','JACOPO_TIEPOLO_DOGE','MARINO_MOROSINI_DOGE','RANIERI_ZENO_DOGE','LORENZO_TIEPOLO_DOGE','GIOVANNI_DANDOLO_DOGE','BARTOLOMEO_GRADENIGO_DOGE','GIOVANNI_GRADENIGO_DOGE','LORENZO_CELSI_DOGE','MICHELE_MOROSINI_DOGE','GIOVANNI_CORNER_I_DOGE','FRANCESCO_MOROSINI_DOGE','HERMANNBRAND']);
const es={},en={},choices={},pending={};
for(const [id,r] of Object.entries(research)){
 if(!r.imageInfo){pending[id]={name:people[id].name,reason:'No identified likeness found in the consulted sources.'};continue;}
 const m=r.imageInfo.extmetadata||{};
 if(!overrides[id])throw Error('Missing artwork credit '+id);
 const [artist,artistEn,date,dateEn]=overrides[id];
 let kind=prints.has(id)?['Grabado','Print']:statues.has(id)?['Escultura conmemorativa posterior','Later commemorative sculpture']:['Pintura','Painting'];
 if(prints.has(id)&&id!=='FRANCESCO_MOLIN_DOGE')kind=['Grabado posterior','Later print'];
 if(laterPaintings.has(id))kind=['Pintura posterior','Later painting'];
 let work=`Retrato de ${names.get(id)}`,workEn=`Portrait of ${people[id].name}`;
 if(id==='ALVISE_MOCENIGO_III_DOGE')kind=['Ilustración histórica','Historical illustration'];
 if(id==='OTTO2BRAND'){kind=['Reproducción de un sello medieval','Reproduction of a medieval seal'];work='Sello de Otón II de Brandeburgo';workEn='Seal of Otto II of Brandenburg';}
 if(id==='JUAN2BRAND'){kind=['Efigie medieval','Medieval effigy'];work='Patena de Chorin con Juan II de Brandeburgo y su esposa Eduviges';workEn='Chorin paten with John II of Brandenburg and his wife Hedwig';}
 if(id==='FRANCESCO_MOLIN_DOGE'){kind=['Busto escultórico','Sculpted bust'];work='Busto de Francesco Molin';workEn='Bust of Francesco Molin';}
 if(id==='OTTO4BRAND')kind=['Miniatura de manuscrito','Manuscript miniature'];
 if(['JUAN1BRAND','OTTO3BRAND'].includes(id)){work='Monumento conjunto a Juan I y Otón III de Brandeburgo';workEn='Joint monument to John I and Otto III of Brandenburg';}
 if(id==='MARINO_FALIER_DOGE'){kind=['Acuarela posterior','Later watercolour'];work='Marino Faliero, Dux LV (detalle)';workEn='Marino Faliero, Dux LV (detail)';}
 
 const license=strip(m.LicenseShortName?.value);if(!license)throw Error('Unlicensed image '+id);
 const licenseUrl=m.LicenseUrl?.value||'https://creativecommons.org/publicdomain/mark/1.0/';
 const reproduction=/CC BY/.test(license)?strip(m.Artist?.value):'';
 const credit=reproduction&&reproduction!==artist?`${artist}; reproducción: ${reproduction}`:artist;
 const creditEn=reproduction&&reproduction!==artistEn?`${artistEn}; reproduction: ${reproduction}`:artistEn;
 const right=license==='Public domain'?'Dominio público':license;
 es[id]={archivo:`/personas-img/${id}_641.webp`,encuadre:'50% 20%',tipo:kind[0],obra:work,autor:credit,fecha:date,alt:work,fuente:'Wikimedia Commons',fuenteUrl:r.imageInfo.descriptionurl,derechos:right,derechosUrl:licenseUrl};
 en[id]={tipo:kind[1],obra:workEn,autor:creditEn,fecha:dateEn,alt:workEn};
 choices[id]={file:r.image,source:r.imageInfo.descriptionurl,license,artworkDate:dateEn,artist:artistEn,kind:kind[1]};
}
fs.writeFileSync(`${dir}/portrait-choices.json`,JSON.stringify(choices,null,1)+'\n');
fs.writeFileSync(`${dir}/portraits-pending.json`,JSON.stringify(pending,null,1)+'\n');
fs.writeFileSync('src/data/imagenesPersonas641.js','// 6.4.1 · Selected identified likenesses with artwork dates and reproduction licences.\nexport const PORTRAITS_641='+JSON.stringify(es,null,1)+';\n');
fs.writeFileSync('src/features/english/portraits641.js','// 6.4.1 · English artwork credits.\nexport const PORTRAITS_641_EN='+JSON.stringify(en,null,1)+';\n');
console.log(`${Object.keys(es).length} images, ${Object.keys(pending).length} pending.`);
