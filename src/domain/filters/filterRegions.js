import SILESIAN_DUCHIES from '../../data/silesianDuchies.json' with {type:'json'};
import completion from '../../../data/cartography/germany-completion-review.json' with {type:'json'};
import review from '../../../data/cartography/german-swiss-expansion-review.json' with {type:'json'};
// Shared geographic regions for filters and public indexes. Plain module (no
// JSX imports) so the build generators can use it too.
export const FILTER_REGIONS=['Península ibérica','Francia y Países Bajos','Islas Británicas','Sacro Imperio y Europa central','Italia y Mediterráneo','Escandinavia y Báltico','Europa oriental','Balcanes y Bizancio','Fuera de Europa','Otros'];
export const TERRITORY_REGION={
 ...Object.fromEntries(SILESIAN_DUCHIES.map(d=>[d.name,3])),
 'Rodez':1,'Charolais':1,'Principado episcopal de Cambrai':1,'Austria Anterior':3,'Tirol y Austria Anterior':3,
 'Lucca':4,'Confederación Suiza':3,
 // 8.8.0: the prince-bishops of Utrecht (Low Countries) and Strasbourg (Alsace, in the Empire).
 'Principado episcopal de Utrecht':1,'Principado de Lieja':1,'Obispado de Estrasburgo':3,
 // 9.6: Thessaly, ruled by Symeon Uroš (1359–1370).
 'Tesalia':7,
 // 9.4: the electorates and archbishopric of the Rhine and Salzburg, painted since 1200 without a region.
 'Electorado de Colonia':3,'Electorado de Tréveris':3,'Arzobispado de Salzburgo':3,
 'República francesa':1, // 6.1.3: Napoleon’s consulate
 // 6.8.0: the kingdoms of 1801–1815.
 'Reino Unido':2,'Imperio austríaco':3,'Reino de Westfalia':3,'Reino de Italia':4,'República Cisalpina':4,'Reino de Holanda':1,
 // 6.9.0: Etruria, Warsaw, Elba, Salzburg and Würzburg.
 'Reino de Etruria':4,'Principado de Elba':4,'Ducado de Varsovia':6,'Electorado de Salzburgo':3,'Gran Ducado de Würzburg':3,
 // 7.17.0
 'Estados del príncipe primado':3,'Gran Ducado de Fráncfort':3,'Principado de Benevento':4,
 // 7.0.1: the Grand Duchy of Finland.
 'Gran Ducado de Finlandia':5,
 ...Object.fromEntries(Object.keys(review.entities).map(name => [name,3])),
 ...Object.fromEntries(Object.entries(completion.entities).map(([name,entity]) => [name,entity.sourceKeys.includes('eastPrussia')?5:3])),
 "Arzobispado de Riga":5,
 "Bulgaria del Volga":6,
 "Ciudad libre de Riga":5,
 "Colonias italianas de Tana":6,
 "Comunidades cosacas del Don":6,
 "Comunidades finesas":5,
 "Confederaciones cumanas":6,
 "Distrito de Piltene":5,
 "Ejército Zaporogo":6,
 "Ejército cosaco del Don":6,
 "Ejército cosaco del Yaik":6,
 "Estonia danesa":5,
 "Gran Horda":6,
 "Hermanos de la Espada":5,
 "Horda de Nogái":6,
 "Imperio bizantino":6,
 "Kanato calmuco":6,
 "Kanato de Astracán":6,
 "Kanato de Crimea":6,
 "Kanato de Kazán":6,
 "Kanato kazajo":8,
 "Kanato de Siberia":6,
 "Livonia polaca":5,
 "Nueva Zembla":6,
 "Obispado de Curlandia":5,
 "Obispado de Dorpat":5,
 "Obispado de Ösel-Wiek":5,
 "Orden de Livonia":5,
 "Principado de Chernígov":6,
 "Principado de Dmitrov":6,
 "Principado de Gran Perm":6,
 "Principado de Gálich-Merski":6,
 "Principado de Kursk":6,
 "Principado de Múrom":6,
 "Principado de Nizhni Nóvgorod-Súzdal":6,
 "Principado de Pereyáslavl":6,
 "Principado de Pereyáslavl-Zalesski":6,
 "Principado de Riazán":6,
 "Principado de Rostov":6,
 "Principado de Smolensk":6,
 "Principado de Teodoro":6,
 "Principado de Torópets":6,
 "Principado de Trakai":6,
 "Principado de Tver":6,
 "Principado de Vladímir-Súzdal":6,
 "Principado de Yaroslavl":6,
 "Principado de Úglich":6,
 "Principados circasianos":8,
 "Principados de Latgalia":5,
 "Principados de Severia":6,
 "Principados de la cuenca alta del Volga":6,
 "Principados del alto Oká":6,
 "Principados y comunidades circasianas":6,
 "Prusia de la Orden":6,
 "Regimientos de Ucrania Slobidska":6,
 "Reino de Livonia":5,
 "República de Nóvgorod":6,
 "República de Pskov":6,
 "Señorío de Gothia":6,
 "Señorío de Matrega":8,
 "Señoríos costeros de Crimea":6,
 "Tierra de Viatka":6,
 "Tierras bashkirias":6,
 "Tierras de Perm":6,
 "Tierras de Samogitia":6,
 "Tierras de curonios y semigalianos":5,
 "Tierras de livonios y letones":5,
 "Tierras de los curonios":5,
 "Tierras de los janty y mansi":6,
 "Tierras de los livonios":5,
 "Tierras de los nenets y janty":6,
 "Tierras de los semigalianos":6,
 "Tierras del Kama y los Urales":6,
 "Tierras estonias":5,
 "Tierras komi y del Pechora":6,
 "Tierras mordvinas":6,

 'España':0,'Portugal':0,'Pallars Sobirà':0,'al-Ándalus':0,'Califato almohade':0,'Emirato de al-Ándalus':0,'Emirato de Menorca':0,
 'Francia':1,'Borgoña y Países Bajos':1,'Las dos Borgoñas':1,'Condado de Bigorra':1,'Montpellier':1,'Vizcondado de Carcasona':1,'Países Bajos':1,'Países Bajos y Flandes':1,'Nevers':1,'Rethel':1,'Provincias Unidas':1,'Señorío de Malinas':1,'Tournai':1,
 'Inglaterra':2,'Escocia':2,'Irlanda':2,'Gran Bretaña':2,
 'Sacro Imperio':3,'Austria':3,'Hungría':3,'Prusia':3,'Brzeg':3,'Glaž':3,'Sajonia-Coburgo':3,'Sajonia-Coburgo-Eisenach':3,'Sajonia-Eisenach':3,'Sajonia-Gotha':3,'Sajonia-Weimar':3,
 'Comuna de Arezzo':4,'Estados Italianos':4,'Cerdeña':4,'Sicilia':4,'Nápoles':4,'Trinacria':4,'Verona':4,'Córcega':4,'Judicado de Arborea':4,'Judicado de Cagliari':4,'Judicado de Torres':4,'Marquesado de Oristano':4,
 'Escandinavia':5,
 'Podolia':6,'Galicia-Volinia':6,'Pólotsk':6,'Beloózero':6,'Polonia-Lituania':6,'Rusia':6,'Reino de Galicia y Lodomeria':6,
 // 9.4: Masovia gains its Piast dukes (src/lotes/970-duques-mazovia).
 'Mazovia':6,
 // 9.7: the Polish duchies of the fragmentation, painted 1200–1320, gain their Piast and Bohemian rulers.
 'Ducado de Cracovia':6,'Ducado de Sandomierz':6,'Ducado de Gran Polonia':6,'Ducados de Sieradz y Łęczyca':6,'Ducado de Cuyavia':6,
 'Balcanes':7,'Bizancio y Oriente latino':7,'Atenas':7,'Ducado de Neopatria':7,'Condado de Salona':7,'Condado palatino de Cefalonia y Zacinto':7,'Despotado de Ioannina':7,'Despotado de Serres':7,'Donji Kraji':7,'Epiro de los Tocco':7,'Hum':7,'Norte de Serbia habsbúrgico':7,'Oltenia habsbúrgica':7,'Señorío de Dejanović':7,
 'Egipto':8,'Siria':8,'Georgia y Cáucaso':8,
 // V13: counties and lordships that gain their rulers (src/lotes/v13-03…, v13-04…).
 'Vizcondado de Limoges':1,'Vizcondado de Turena':1,'Ventadour':1,'Auvernia':1,'Boulogne':1,'Delfinado de Auvernia':1,'Blois':1,'Chartres':1,'Vizcondado de Narbona':1,'Angulema':1,'Périgord':1,'Dreux':1,'Coucy':1,'Marle':1,'Soissons':1,'Delfinado':1,'Forez':1,'Tonnerre':1,'Joigny':1,'Perche':1,'Vizcondado de Thouars':1,
 'Gales':2,'Horda de Oro':6,'Montbéliard':3,'Looz':1,'Sarrebruck':3,'Veldenz':3,'Deux-Ponts':3,'Deux-Ponts-Bitche':3,'Habsburgo':3,'Kyburg':3,
 'Señorío de los da Romano':4,'Rímini':4,'Cesena':4,'Pesaro':4,'Ducado del Archipiélago':7,'Señorío de Lesbos':7,'Señorío de Quíos':7,'Señorío de Tinos y Mykonos':7,'Marquesado de Bodonitsa':7,
 // 7.9.1
 'Palatinado-Zweibrücken':3,
 // Lote 990: the Nassau princes of Orange (1544–1650).
 'Orange':1,
 // 6.3.11: the newly represented Italian lordships and Lorraine’s duchies.
 'Bar':1,'Lorena':1,
 'República de Pisa':4,'Siena':4,'Estado de los Presidios':4,'Florencia':4,'Bolonia':4,'Padua':4,'Vicenza':4,'Patriarcado de Aquileia':4,'Gorizia':4,'Guastalla':4,'Marquesado de Massa':4,'Massa y Carrara':4,'Piombino':4,'Mirandola':4,'Camerino':4,'Faenza':4,'Rávena':4,'República Corsa':4,'Marquesado de Finale':4,'Marquesado de Fosdinovo':4,'Bardi y Compiano':4,'Malta':4,'Judicado de Gallura':4,
};

// Priority when a component belongs to several roots: Italy and Iberia before the Empire.
const ROOT_PRIORITY=['Estados Italianos','España','Portugal','Francia','Borgoña y Países Bajos','Gran Bretaña','Inglaterra','Escocia','Irlanda','Escandinavia','Polonia-Lituania','Rusia','Balcanes','Bizancio y Oriente latino','Hungría','Austria','Prusia','Sacro Imperio'];
// Region of a person's linked territories: the most frequent one wins.
export function regionResolver(componentesDe){
 const map=new Map(Object.entries(TERRITORY_REGION).map(([name,index])=>[name,FILTER_REGIONS[index]]));
 const roots=[...ROOT_PRIORITY,...Object.keys(TERRITORY_REGION).filter(n=>!ROOT_PRIORITY.includes(n))];
 for(const root of roots){const region=map.get(root);if(!region)continue;for(const child of componentesDe(root))if(!map.has(child))map.set(child,region);}
 const regionOf=name=>map.get(name)||null;
 return {regionOf,personRegion:territories=>{
  const tally=new Map();for(const t of territories){const r=regionOf(t);if(r)tally.set(r,(tally.get(r)||0)+1);}
  return [...tally].sort((a,b)=>b[1]-a[1]||FILTER_REGIONS.indexOf(a[0])-FILTER_REGIONS.indexOf(b[0]))[0]?.[0]||'Otros';
 }};
}
