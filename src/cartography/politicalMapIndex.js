import {institutionalPolityAt} from './institutionalPolities638.js';
import {dependencyLayersAt,relationCoversLocation,dependencyKind} from './tributaryRelations.js';
import {gobiernosDe} from '../domain/genealogy/personAccessors.js';
import {idsDeReinoEnAño} from './kingdomMaps.js';
import {imperialFrameIds} from './imperialFrame.js';
import {isNapoleonicYear,napoleonicRegionalEntries} from './napoleonic/napoleonicMap.js';
import {mapLocationsForGovernment, pilotImperialFrameFor, reviewedMapLayers, reviewedLayerLocations, reviewedLayerEvidence, reviewedLayerActive} from './locationMapPilot.js';
import {territorialIdentity} from './territorialIdentity.js';
import {mapAuthoritiesForPerson} from './mapAuthorities.js';
import {CHRONOLOGY_COLLECTIVE_AUTHORITIES} from './regions/atlasChronologyCollectives.js';

// Hay años en los que la autoridad no puede atribuirse honestamente a una
// sola persona. Estas entradas se muestran en el inspector, sin inventar un
// gobierno personal en la base genealógica.
export const COLLECTIVE_AUTHORITIES = Object.freeze([
  ...CHRONOLOGY_COLLECTIVE_AUTHORITIES,
  {
    territorio:'Bohemia',desde:1440,hasta:1452,
    nombre:'Interregno de Bohemia · dietas y landfrieds',cargo:'Gobiernos estamentales y regionales durante la vacancia',
    condicion:'colectiva',certeza:'documentado',
    nota:'Tras la muerte de Alberto en 1439, Bohemia no tiene un rey reinante hasta la coronación de Ladislao el Póstumo en 1453. Las ligas regionales o landfrieds ejercen el gobierno; Jorge de Poděbrady es elegido gobernador en 1452. No se atribuye todo el reino a un dirigente regional en 1447.',
    fuente:{title:'Česká numismatická společnost · Pražské groše Ladislava Pohrobka (1453–1457)',url:'https://www.cnspg.cz/article/s22-135-prazske-grose-ladislava-pohrobka-1453-1457?action=showFull',locator:'Reconocimiento del derecho sucesorio en 1444, administración por landfrieds y coronación el 28 de octubre de 1453.'},
  },
  {
    territorio:'Inglaterra',desde:1649,hasta:1660,
    nombre:'Commonwealth y Protectorado',cargo:'Parlamento, Consejo de Estado y lores protectores',
    condicion:'colectiva',certeza:'documentado',
    nota:'El Parlamento abolió la realeza el 17 de marzo de 1649, tras la ejecución de Carlos I. Desde diciembre de 1653 gobernaron como lores protectores Oliver Cromwell y, en 1658–1659, Richard Cromwell; la monarquía se restauró en mayo de 1660. No se inventa un rey para estos años.',
    fuente:{title:'British History Online · Acts and Ordinances of the Interregnum',url:'https://www.british-history.ac.uk/no-series/acts-ordinances-interregnum/pp18-20',locator:'Acto de 17 de marzo de 1649 que suprime la realeza en Inglaterra, Irlanda y sus dominios.'},
  },
  {
    territorio:'Irlanda',desde:1649,hasta:1660,
    nombre:'Gobierno del Commonwealth en Irlanda',cargo:'Parlamento inglés, lores diputados y comisionados',
    condicion:'colectiva',certeza:'documentado',
    nota:'El mismo acto de 1649 suprimió la realeza en Irlanda. La conquista parlamentaria de 1649–1653 se impuso a confederados y realistas; solo se señala el núcleo de gobierno inglés ya cartografiado, no todo el país desde 1649.',
    fuente:{title:'British History Online · Acts and Ordinances of the Interregnum',url:'https://www.british-history.ac.uk/no-series/acts-ordinances-interregnum/pp18-20',locator:'Acto de 17 de marzo de 1649 que suprime la realeza en Inglaterra, Irlanda y sus dominios.'},
  },
  {
    territorio:'Escocia',desde:1652,hasta:1660,
    nombre:'Escocia en el Commonwealth',cargo:'Gobierno militar y comisionados ingleses',
    condicion:'colectiva',certeza:'documentado',
    nota:'Tras la derrota de Carlos II en 1651, Escocia quedó ocupada y fue declarada parte de un único Commonwealth con Inglaterra; la ordenanza de 12 de abril de 1654 lo formalizó. La restauración de 1660 devolvió el reino a Carlos II.',
    fuente:{title:'British History Online · Acts and Ordinances of the Interregnum',url:'https://www.british-history.ac.uk/no-series/acts-ordinances-interregnum/pp871-875',locator:'Ordenanza de 12 de abril de 1654 para unir Escocia en un solo Commonwealth con Inglaterra.'},
  },
  {
    territorio:'Provincias Unidas', desde:1588, hasta:1794,
    nombre:'Estados Generales y Estados provinciales', cargo:'Gobierno confederal y provincial',
    condicion:'colectiva', certeza:'documentado',
    nota:'República confederal de siete provincias y territorios de la Generalidad. El cargo de estatúder no sustituye la soberanía de sus Estados ni convierte las provincias meridionales en su dominio.',
    fuente:{title:'Nationaal Archief · Resoluties Staten-Generaal',url:'https://www.nationaalarchief.nl/onderzoeken/zoekhulpen/resoluties-van-de-staten-generaal-1576-1796',locator:'República 1588–1795: gobierno de los Estados Generales y competencias de los Estados de las siete provincias.'},
  },
  {
    territorio:'República Bátava', desde:1795, hasta:1800,
    nombre:'Instituciones de la República Bátava', cargo:'Gobierno republicano',
    condicion:'colectiva', certeza:'documentado',
    nota:'Revolución de 1795; estructura provincial hasta 1797 y centralización constitucional desde 1798. No se inventa un rey ni se limita la República a Holanda.',
    fuente:{title:'Canon van Nederland · Van republiek naar eenheidsstaat',url:'https://www.canonvannederland.nl/nl/page/385528/van-republiek-naar-eenheidsstaat---fan-republyk-nei-ienheidssteat',locator:'Revolución de 1795 y transición a Estado unitario en 1798.'},
  },
  {
    territorio:'Estados Belgas Unidos', desde:1790, hasta:1790,
    nombre:'Congreso de los Estados Belgas Unidos', cargo:'Gobierno federal revolucionario',
    condicion:'colectiva', certeza:'documentado',
    nota:'Federación revolucionaria de 1790, con restauración austríaca dentro del mismo año. Luxemburgo queda excluido.',
    fuente:{title:'Service public de Wallonie · États belgiques unis',url:'https://connaitrelawallonie.wallonie.be/histoire-et-symboles/histoire/atlas-historique/la-republique-des-etats-belgiques-unis-1790',locator:'Mapa de las nueve provincias insurgentes y excepción de Luxemburgo; restauración de finales de 1790.'},
  },
  {
    territorio: 'Comuna de Mljet', desde: 1345, hasta: 1409,
    nombre: 'Comuna de Mljet', cargo: 'Gobierno comunal',
    condicion: 'colectiva', certeza: 'documentado',
    nota: 'Autonomía estatutaria desde 1345 bajo el señorío monástico. La influencia de Ragusa no fija por sí sola el comienzo de su administración definitiva, fechado en 1410 por la entrada insular.',
    fuente: {title: 'Hrvatska enciklopedija · Mljet', url: 'https://enciklopedija.hr/clanak/mljet', locator: 'Estatuto y redención de prestaciones en 1345; incorporación definitiva en 1410.'},
  },
  {
    territorio: 'República de Ragusa', desde: 1200, hasta: 1357,
    nombre: 'Conde y consejo de la comuna de Ragusa', cargo: 'Gobierno comunal',
    condicion: 'colectiva', certeza: 'documentado',
    nota: 'Comuna bajo superioridad bizantina hasta 1205 y veneciana desde 1205; el conde veneciano no es un rey hereditario.',
    fuente: {title: 'Hrvatska enciklopedija · Dubrovačka Republika', url: 'https://enciklopedija.hr/clanak/dubrovacka-republika', locator: 'Gobierno comunal; conde y consejos; superioridad veneciana 1205–1358.'},
  },
  {
    territorio: 'República de Ragusa', desde: 1358, hasta: 1800,
    nombre: 'Rector y consejos de la República de Ragusa', cargo: 'Gobierno republicano',
    condicion: 'colectiva', certeza: 'documentado',
    nota: 'El rector presidía los consejos con un mandato mensual. El tributo al sultán, desde 1458, no eliminó el gobierno republicano ni hizo de Ragusa una provincia otomana.',
    fuente: {title: 'Hrvatska enciklopedija · Dubrovačka Republika', url: 'https://enciklopedija.hr/clanak/dubrovacka-republika', locator: 'Rector mensual, consejos republicanos, superioridad húngara y tributo otomano desde 1458.'},
  },
  {
    territorio: 'Tirol', desde: 1595, hasta: 1601,
    nombre: 'Comunidad de herederos Habsburgo', cargo: 'Administración de la casa',
    condicion: 'colectiva', certeza: 'inferido',
    nota: 'Tras Fernando II, Tirol volvió a la casa de Habsburgo. La fuente fecha el comienzo del gobierno delegado de Maximiliano III en 1602, pero no identifica aquí a un soberano personal exclusivo para 1595–1601.',
    fuente: {title:'Die Welt der Habsburger · Partición de la herencia austríaca',url:'https://www.habsburger.net/en/chapter/tripartite-division-austrian-inheritance'},
  },
]);

const MAP_GEOMETRY_PRECISION = 'El mapa detallado usa celdas cartográficas como aproximaciones regionales; no reconstruye por sí solo la frontera exacta del feudo en este año.';

export const mapAuthoritySources=entry=>[...new Map((entry.claims||[entry.claim]).filter(Boolean)
  .flatMap(claim=>claim.sources||[]).map(source=>[source.url+'|'+(source.locator||''),source])).values()];

// One annual authority can have several reigns after an abdication or
// restoration. Keep every original mandate/claim without repeating the holder.
export function mergeMapAuthorityEntries(entries){
  const rows=new Map();
  for(const entry of entries){
    const relationship=entry.relationship,crown=entry.crownRelation;
    const key=JSON.stringify([entry.person?.id||entry.collective?.nombre||null,territorialIdentity(entry.territory),entry.kind,
      entry.government?.titulo||entry.collective?.cargo||null,entry.paint!==false,
      relationship?[relationship.id,relationship.type,relationship.subject,relationship.overlord]:null,
      crown?[crown.id,crown.type,crown.subject,crown.holder]:null]);
    const previous=rows.get(key);
    if(!previous){rows.set(key,entry);continue;}
    const governments=[...new Map([...(previous.governments||[previous.government]),...(entry.governments||[entry.government])]
      .filter(Boolean).map(g=>[JSON.stringify(g),g])).values()];
    const claims=[...new Map([...(previous.claims||[previous.claim]),...(entry.claims||[entry.claim])]
      .filter(Boolean).map(claim=>[claim.id,claim])).values()];
    rows.set(key,{...previous,governments,claims,
      ids:[...new Set([...(previous.ids||[]),...(entry.ids||[])])],
      mapScopes:[...new Set([...(previous.mapScopes||[]),...(entry.mapScopes||[])])],
      mapSources:[...new Map([...(previous.mapSources||[]),...(entry.mapSources||[])].map(source=>[source.url+'|'+(source.locator||''),source])).values()],
      mapNote:[...new Set([previous.mapNote,entry.mapNote].filter(Boolean))].join(' ')});
  }
  return [...rows.values()];
}

export function buildPoliticalMapIndex(personas, year, mapData = null, options = {}) {
  const regions = new Map();
  if (!Number.isInteger(year)) return regions;
  const push = (id, entry) => {
    if (!regions.has(id)) regions.set(id, []);
    regions.get(id).push(entry);
  };
  for (const person of personas) {
    if (!gobiernosDe(person).some(g => g.desde <= year && year <= g.hasta)) continue;
    for (const entry of mapAuthoritiesForPerson(person, year, mapData, options)) {
      for (const id of entry.ids) push(id, entry);
    }
  }
  for (const authority of COLLECTIVE_AUTHORITIES) {
    if (authority.desde > year || authority.hasta < year) continue;
    if (authority.periods && !authority.periods.some(period=>period.desde<=year&&year<=period.hasta)) continue;
    const legacyIds = idsDeReinoEnAño(authority.territorio, year);
    const ids = mapData
      ? mapLocationsForGovernment(mapData, authority, year, null, legacyIds, options.day)
      : legacyIds;
    for (const id of ids) {
      push(id, {person:null,government:null,claim:null,territory:authority.territorio,
        collective:authority,kind:authority.kind || 'collective',paint:true});
    }
  }
  // 6.10.0: in 1801–1815 every cell without a recorded ruler shows its dated
  // transfer or the continuity of 1800.
  if (mapData && isNapoleonicYear(year)) {
    for (const entry of napoleonicRegionalEntries(mapData, year, options.day)) {
      if ((regions.get(entry.id) || []).some(other => other.paint && !other.satellite)) continue;
      push(entry.id, {person:null,government:null,claim:null,territory:entry.territory,kind:entry.kind,
        paint:true,ids:[entry.id],mapNote:entry.mapNote,mapSources:entry.mapSources,regionalEvidence:true});
    }
    for(const [id,entries] of regions)regions.set(id,mergeMapAuthorityEntries(entries));
    return regions;
  }
  // Regional evidence can establish a jurisdiction before an individual
  // mandate has been researched. Keep that evidence visible without
  // inventing a bishop, judge or six-century collective government.
  const regionalLayers = new Set([mapData?.iberiaItalyReview,mapData?.franceLowCountriesReview,mapData?.polandLithuaniaMedievalReview,mapData?.polandLithuaniaReview,mapData?.polandLithuaniaFrontierReview,mapData?.earlyMedievalReview,mapData?.easternEuropeReview,mapData?.northAfricaLevantReview,mapData?.northAtlanticReview,mapData?.middleEastReview,mapData?.germanSwissReview,mapData?.germanyCompletionReview].filter(Boolean).flatMap(review=>review.layerNames));
  for (const layer of reviewedMapLayers(mapData).filter(layer => regionalLayers.has(layer.name)&&reviewedLayerActive(mapData,layer,year))) {
    const evidence = reviewedLayerEvidence(layer, year);
    for (const id of reviewedLayerLocations(mapData, layer, year)) {
      if ((regions.get(id) || []).some(entry => entry.paint && !entry.satellite && !['regional', 'physical', 'tributary'].includes(entry.kind))) continue;
      const identity = territorialIdentity(layer.name);
      if ((regions.get(id) || []).some(entry => entry.regionalEvidence && entry.territory === identity)) continue;
      push(id, {person:null,government:null,claim:null,territory:identity,
        kind: layer.authorityCondition === 'sin poblamiento documentado' ? 'physical' : 'regional',
        paint:true, ids:[id], mapNote:evidence.note, mapSources:evidence.sources,
        regionalEvidence:true});
    }
  }
  // A documented dependency does not require an invented personal mandate.
  for (const {layer,relations} of dependencyLayersAt(mapData,year)) {
    for (const relation of relations) {
      for (const id of reviewedLayerLocations(mapData,layer,year).filter(id=>relationCoversLocation(relation,id))) {
        if ((regions.get(id)||[]).some(entry=>entry.relationship?.id===relation.id)) continue;
        push(id,{person:null,government:null,claim:null,territory:territorialIdentity(layer.name),
          collective:{nombre:relation.overlordLabel||relation.overlord},
          relationship:{...relation,subjectLabel:relation.subjectLabel||relation.subject},
          kind:dependencyKind(relation),paint:true,ids:[id],
          mapSources:relation.sources,mapNote:relation.note});
      }
    }
  }
  for(const layer of reviewedMapLayers(mapData)) {
    const identity=territorialIdentity(layer.name);
    if(!['Condado de Lingen · dominio disputado','Austria Anterior','Malta','Trípoli de los caballeros de Malta','Orden de Livonia','Prusia de la Orden'].includes(identity)||!reviewedLayerActive(mapData,layer,year))continue;
    for(const id of reviewedLayerLocations(mapData,layer,year)) {
      const institution=institutionalPolityAt(identity,year,id);
      if(!institution||(regions.get(id)||[]).some(e=>e.institution?.id===institution.id))continue;
      push(id,{person:null,government:null,claim:null,territory:institution.label,
        collective:{nombre:institution.label},institution,kind:institution.id.startsWith('ocupacion-')?'disputed':'regional',paint:true,ids:[id],
        regionalEvidence:true,mapSources:[institution.source],mapNote:institution.note||''});
    }
  }
  for(const [id,entries] of regions)regions.set(id,mergeMapAuthorityEntries(entries));
  return regions;
}

export function inspectMapRegion(regionId, year, index, mapData = null, day = null) {
  if (!regionId || !Number.isInteger(year)) return null;
  const allEntries = (index.get(regionId) || []).map(entry => {
    const local = entry.mapScopes?.filter(scope => scope.ids.includes(regionId)) || [];
    if (!local.length) return entry;
    const sources = [...(entry.relationship?.sources || []),...(entry.crownRelation?entry.mapSources||[]:[]), ...local.flatMap(scope => scope.sources || [])];
    return {...entry, mapSources: [...new Map(sources.map(source => [source.url, source])).values()],
      mapNote: [...new Set([entry.institution?.note,entry.relationship?.note,entry.crownRelation?.note, ...local.map(scope => scope.note)].filter(Boolean))].join(' ')};
  }).sort((a,b) =>
    Number(Boolean(mapAuthoritySources(b).length)) - Number(Boolean(mapAuthoritySources(a).length)) ||
    a.territory.localeCompare(b.territory, 'es'));
  return {
    regionId, year, entries: allEntries.filter(e => e.paint !== false),
    claims: allEntries.filter(e => e.paint === false),
    imperialLegalFrame: (mapData
      ? pilotImperialFrameFor(mapData, year, day).includes(regionId)
      : imperialFrameIds(year).includes(regionId)),
    precision: MAP_GEOMETRY_PRECISION,
  };
}
