import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {IMPERIAL_FRAME_RANGE} from '../../cartography/imperialFrame.js';
import {SATELLITE_CLASSES, SATELLITE_OVERLORD} from '../../cartography/napoleonic/satellites1815.js';
import {SPHERES, SPHERE_CLASSES} from '../../cartography/sphereRelations.js';
import {MAP_READING_GUIDE} from '../../content/mapReadingGuide.js';
import {formatMonth} from '../../domain/time/atlasDate.js';
import {useEnglishNotes} from '../english/v6/useEnglishNotes.js';
import {englishLabel,englishNote} from '../english/v6/englishRuntime.js';

// What each sign means, with the kinds of authority that are drawn with it.
const SIGNS = [
  ['solid', ['sovereign'], 'Gobierno propio', 'Direct government'],
  ['delegated', ['delegated'], 'Gobierno delegado', 'Delegated government'],
  ['disputed', ['disputed'], 'Disputa u ocupación', 'Dispute or occupation'],
  ['apanage', ['dependency', 'apanage', 'feudal', 'vassal', 'fief'], 'Feudo o vasallo, con gobierno propio', 'Fief or vassal, with its own government'],
  ['tributary', ['tributary'], 'Estado tributario, con gobierno propio', 'Tributary state, with its own government'],
  ['mixed', ['mixed'], 'Varias situaciones a la vez', 'Several situations at once'],
];
const NAMES_SHOWN = 4;
const wide = () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(min-width: 1001px)').matches);

// 15.3.0 · The key of the map: first the colours and signs that are on it, then how it was made.
export default function MapLegend({side, inert, panorama, locale, seleccion, anioGlobal, month, lands, showEmpire, mosaicCounts, activeGroups, showDependencies, setShowDependencies, imperialReferenceActive, hasImperialOffice}) {
  const en=locale==='en',tr=(es,english)=>en?english:es,term=value=>en?englishLabel(value):value,note=value=>en?englishNote(value):value;
  const [open, setOpen] = useState(() => !panorama && wide());
  const [details, setDetails] = useState(false);
  useEnglishNotes(en&&details);
  const kinds = new Set(lands.flatMap(land => land.kinds));
  const signs = SIGNS.filter(([id, used]) => panorama ? !['delegated', 'mixed'].includes(id) : id !== 'solid' && used.some(kind => kinds.has(kind)));
  return <details className={`mapa-color-legend is-${side}`} inert={inert} open={open} onToggle={event => { if (event.target === event.currentTarget) setOpen(event.currentTarget.open); }}>
    <summary>{tr('Leyenda','Key')}<ChevronDown size={14} aria-hidden="true"/></summary>
    {!panorama && (lands.length ? <ul className="mapa-legend-lands">{lands.map(({color, names}) => <li key={color}>
      <span className="mapa-color-swatch" style={{backgroundColor: color}} aria-hidden="true"/>
      <span title={names.length > NAMES_SHOWN ? names.map(term).join(', ') : undefined}>{names.slice(0, NAMES_SHOWN).map(term).join(', ')}{names.length > NAMES_SHOWN && ` ${tr('y','and')} ${names.length - NAMES_SHOWN} ${tr('más','more')}`}</span>
    </li>)}</ul> : !inert && <p>{Number.isInteger(anioGlobal) ? tr('Esta persona no gobernaba ningún territorio del mapa en ese año.','This person governed no territory on the map in that year.') : tr('Esta persona no tiene territorios en el mapa.','This person has no territories on the map.')}</p>)}
    {(signs.length > 0 || imperialReferenceActive) && <div className="mapa-authority-key">
      {signs.map(([id, , es, english]) => <span key={id}><i className={`mapa-key-${id}`} aria-hidden="true"/>{tr(es, english)}</span>)}
      {imperialReferenceActive && <span><i className="mapa-key-empire" aria-hidden="true"/>{tr('Sacro Imperio, sin gobierno directo','Holy Roman Empire, not ruled directly')}</span>}
      {panorama && <span><i className="mapa-key-several" aria-hidden="true"/>{tr('Varios gobiernos en una misma zona','Several governments in one area')}</span>}
      {month && <span><i className="mapa-key-imprecise" aria-hidden="true"/>{tr('Cambió ese año, sin mes conocido','Changed that year, month unknown')}</span>}
    </div>}
    {!panorama && <>
        {showDependencies && seleccion.id === SATELLITE_OVERLORD && <div className="mapa-authority-key">
          {Object.entries(SATELLITE_CLASSES).map(([id, item]) => <span key={id}><i className="mapa-key-satellite" style={{backgroundColor: item.color}} aria-hidden="true"/>{tr(item.label, item.labelEn)}</span>)}
          <p>{tr('Estos Estados no fueron dominios suyos: los azules claros muestran hasta dónde llegaba su poder entre 1801 y 1814. El sombreado cruzado indica guerra u ocupación. Al elegir un año se ve la situación del 31 de diciembre.','These states were not his own dominions: the light blues show how far his power reached between 1801 and 1814. Cross-hatching marks war or occupation. A chosen year shows the situation on 31 December.')}</p>
        </div>}
        {showDependencies && SPHERES[seleccion.id] && <div className="mapa-authority-key">
          {Object.entries(SPHERE_CLASSES).filter(([id]) => SPHERES[seleccion.id].relations.some(relation => relation.cls === id)).map(([id, item]) => <span key={id}><i className={`mapa-key-sphere mapa-key-sphere-${item.kind}`} style={{backgroundColor: SPHERES[seleccion.id][id]}} aria-hidden="true"/>{tr(item.label, item.labelEn)}</span>)}
          <p>{tr('Estas tierras no eran dominios suyos: los tonos claros muestran dónde llegaban sus ejércitos, su tutela y sus alianzas. Elige un año y una región para ver las fechas, el tipo de vínculo y las fuentes.','These lands were not dominions of this ruler: the light tints show how far their armies, tutelage and alliances reached. Choose a year and a region to see the dates, the type of link and the sources.')}</p>
        </div>}
        <label className="mapa-dependency-toggle"><input type="checkbox" checked={showDependencies} onChange={event => setShowDependencies(event.target.checked)}/> {tr('Mostrar dependencias','Show dependencies')}</label>
    </>}
    <details className="mapa-legend-more" onToggle={event => setDetails(event.currentTarget.open)}>
      <summary>{tr('Cómo se ha hecho este mapa','How this map was made')}<ChevronDown size={14} aria-hidden="true"/></summary>
      {panorama ? <>
        {showEmpire && <p>{tr('Superposición gris: ámbito jurídico aproximado, reconstruido para','Grey overlay: approximate legal extent, reconstructed for')} {IMPERIAL_FRAME_RANGE.from}–{IMPERIAL_FRAME_RANGE.through}. {tr('Los gobiernos territoriales siguen debajo y se pueden consultar.','Territorial governments remain underneath and can still be inspected.')} <a href="https://www.ieg-maps.uni-mainz.de/mapsp/mapp792d.htm" target="_blank" rel="noreferrer">{tr('Fuente del Sacro Imperio','Holy Roman Empire source')}</a></p>}
        {en ? <>
          <p>This map is a historical reconstruction. Its regions approximate changing jurisdictions and do not by themselves prove exact borders.</p>
          <p>Colours identify documented authorities for the selected year. They do not imply that every territory formed a single centralised state.</p>
        </> : <>{MAP_READING_GUIDE.paragraphs.map(text=><p key={text}>{text}</p>)}</>}
        {month && <p>{tr(`El mapa muestra la situación al final de ${formatMonth(month,'es')}. Un cambio conocido solo por su año se dibuja el 31 de diciembre; durante los meses anteriores de ese año su celda lleva un rayado claro.`,`The map shows the situation at the end of ${formatMonth(month,'en')}. A change known only by its year is drawn on 31 December; in the earlier months of that year its cell carries light hatching.`)}</p>}
        <p>{tr('El rayado cruzado oscuro indica disputa u ocupación. Las bandas de varios colores señalan atribuciones diferentes en una misma celda; si una de ellas es una disputa o una dependencia, su signo se conserva encima. Pulsa una región para consultar autoridades y fuentes.','Dark cross-hatching indicates dispute or occupation. Bands of several colours show different attributions within one cell; when one of them is a dispute or a dependency, its sign stays on top. Select a region to inspect authorities and sources.')}</p>
        <p>{tr('Las líneas verticales indican feudos, apanages y dependencias con gobierno propio. El fondo sigue el color del conjunto político; la información de cada región identifica su autoridad superior. Schleswig indica su dependencia danesa; la pertenencia de Holstein al Imperio se consulta en la capa del Sacro Imperio. Los puntos indican Estados tributarios con gobierno propio, como Valaquia bajo el Imperio otomano o Kyiv bajo la Horda. Los vínculos cambian según el año.','Vertical lines indicate fiefs, appanages and dependencies with their own government. The background follows the political grouping’s colour; each region’s information identifies its overlord. Schleswig shows its Danish dependency; Holstein’s imperial membership is shown in the Holy Roman Empire layer. Dots indicate tributary states with their own government, such as Wallachia under the Ottoman Empire or Kyiv under the Horde. Relationships change with the year.')}</p>
        <p>{mosaicCounts[0]} {tr('jurisdicciones revisadas','reviewed jurisdictions')} · {mosaicCounts[1]} {tr('equivalencias aproximadas. El gris indica que falta una atribución para este año.','approximate matches. Grey indicates that no attribution is available for this year.')}</p>
      </> : <>
        <p>{en?'Colours identify the selected person’s documented governments. These historical regions approximate changing jurisdictions and do not prove exact borders.':MAP_READING_GUIDE.paragraphs[1]}</p>
        <p>{tr('Las líneas verticales muestran feudos, apanages y dependencias con gobierno propio. La información de la región identifica el tipo de vínculo y su autoridad superior.','Vertical lines show fiefs, appanages and dependencies with their own government. The region’s information identifies the type of relationship and its higher authority.')}</p>
        <p>{tr('Los puntos relacionan un Estado tributario con el soberano seleccionado. Conserva su título y gobierno; las superficies de administración directa tienen color sólido.','Dots link a tributary state to the selected sovereign. The state retains its title and government; directly administered areas use a solid colour.')}</p>
        <p>{tr('Los títulos sin control acreditado se consultan en el inspector y no colorean dominios.','Titles without documented control appear in the inspector and do not colour territories.')}</p>
        <p>{tr('El mapa detallado destaca los gobiernos de la persona seleccionada. El gris no significa ausencia de gobierno: indica que esa región no tiene una atribución revisada para la persona y el año elegidos. Las regiones de esta cartografía aproximan territorios históricos y no prueban por sí solas una frontera.','The detailed map highlights the selected person’s governments. Grey does not mean an absence of government: it indicates that the region has no reviewed attribution for this person and year. These map regions approximate historical territories and do not by themselves prove a border.')}</p>
        {imperialReferenceActive && <p>{tr('El gris medio señala una aproximación al ámbito jurídico del Sacro Imperio, no tierras gobernadas directamente por el emperador ni todos los círculos imperiales.','Medium grey approximates the legal extent of the Holy Roman Empire, not lands directly governed by the emperor or every imperial circle.')} <a href="https://germanhistorydocs.org/en/from-the-reformations-to-the-thirty-years-war-1500-1648/ghdi:map-2809" target="_blank" rel="noreferrer">{tr('Fuente cartográfica','Map source')}</a>.</p>}
        {hasImperialOffice && !imperialReferenceActive && <p>{tr('El marco imperial no está reconstruido para este año. Solo se colorean los gobiernos territoriales documentados de la persona.','The imperial framework has not been reconstructed for this year. Only the person’s documented territorial governments are coloured.')}</p>}
        {Number.isFinite(anioGlobal) ? (
          activeGroups.length ? activeGroups.map(grupo => <div className="mapa-color-legend-item" key={grupo.id}>
            <span className="mapa-color-swatch" style={{ backgroundColor: grupo.color }} aria-hidden="true" />
            <div><strong>{term(grupo.nombre)}</strong><p>{note(grupo.nota)} {grupo.fuente && <a href={grupo.fuente} target="_blank" rel="noreferrer">{tr('Fuente','Source')}</a>}</p></div>
          </div>) : <p>{tr('Los colores corresponden a los territorios gobernados por esta persona en','Colours correspond to the territories governed by this person in')} {anioGlobal}; {tr('no indican que todos formasen un único Estado.','they do not indicate that all of them formed a single state.')}</p>
        ) : <p>{tr('Elige un año para distinguir los conjuntos políticos de cada etapa. Sin año, el mapa reúne las superficies de distintas etapas de esta vida, que no coexistieron necesariamente. El color sigue el último conjunto político registrado de cada título.','Choose a year to distinguish the political groupings of each period. Without a year, the map combines areas from different stages of this life that did not necessarily coexist. The colour follows the latest recorded political grouping for each title.')}</p>}
        <p><a href={en?'/en?atlas=1&escena=europa&anio=1500':'/es/mapa-completo'} target="_blank" rel="noopener noreferrer">{tr('Probar el mapa conjunto','Open the complete map')} · 1106–1815</a></p>
      </>}
        <p><a href={en?'/en/about':'/es/proyecto#como-leer-el-mapa'}>{tr('Criterios y fuentes del mapa','Map criteria and sources')}</a></p>
    </details>
  </details>;
}
