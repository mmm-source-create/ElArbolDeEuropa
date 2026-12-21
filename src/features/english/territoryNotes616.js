import {MAP_NOTES_642} from './mapVocabulary642.js';
// 6.0.16 · English versions of the territory notes shared by many records (reviewed translations).
// Notes not listed here are not shown in English until they are translated by hand.
import duchies from '../../data/silesianDuchies.json' with {type:'json'};
import {KAZAKH_KHANATE_NOTE,KAZAKH_KHANATE_NOTE_EN} from '../../content/territorios/kanatoKazajo.js';
export const ENGLISH_TERRITORY_NOTES = {
 ...Object.fromEntries(duchies.map(d=>[d.note,d.noteEn])),
 [KAZAKH_KHANATE_NOTE]:KAZAKH_KHANATE_NOTE_EN,
  ...MAP_NOTES_642,
  'Jurisdicción con fases fechadas y fuentes localizadas en la revisión de Iberia e Italia. Un cambio de gobernante, dependencia u ocupación no cambia por sí solo su identidad.':
    'A jurisdiction with dated phases and located sources in the Iberia and Italy review. A change of ruler, dependency or occupation does not by itself change its identity.',
  'Jurisdicción territorial de identidad estable; la sucesión de titulares, una ocupación o la integración dinástica no crea otra entidad. Las superficies completas y sus fechas se documentan en la revisión de Francia y Países Bajos.':
    'A territorial jurisdiction with a stable identity: a succession of holders, an occupation or dynastic integration does not create another entity. Its full extent and dates are documented in the France and Low Countries review.',
  'Identidad regional documentada en la revisión oriental V5.26. Cada superficie, dependencia y transferencia se fecha por separado; la capa no presupone un soberano personal común.':
    'A regional identity documented in the V5.26 eastern review. Each area, dependency and transfer is dated separately; the layer does not assume a common personal sovereign.',
  'Jurisdicción regional con fases fechadas y evidencia localizada en la revisión balcánica. Los cambios de señor, tributo u ocupación no crean por sí solos otra identidad; una celda puede incluir varias jurisdicciones.':
    'A regional jurisdiction with dated phases and located evidence in the Balkan review. Changes of lord, tribute or occupation do not by themselves create another identity; one map cell may include several jurisdictions.',
  'Entidad regional con sus fases, relaciones de superioridad y fuentes localizadas en la revisión cartográfica. La dependencia tributaria no equivale a administración provincial directa; una ocupación no cambia por sí sola su identidad.':
    'A regional entity with its phases, relations of overlordship and located sources in the cartographic review. Tributary dependence is not direct provincial administration, and an occupation does not by itself change its identity.',
  'Agrupación cartográfica de jurisdicciones interiores documentadas; no constituye un solo Estado ni justifica atribuir toda la celda a un príncipe. Los componentes, cambios y limitaciones se consultan en las fases locales.':
    'A cartographic grouping of documented internal jurisdictions. It is not a single state and does not justify assigning the whole cell to one prince; its components, changes and limits are given in the local phases.',
  'Agrupación de comunidades y jurisdicciones en una celda cartográfica compuesta. No se afirma un gobierno único; las fuentes regionales y los cortes temporales se consultan en el inspector.':
    'A grouping of communities and jurisdictions in a composite map cell. No single government is implied; regional sources and dated phases are given in the inspector.',
  'Agrupación cartográfica de jurisdicciones, comunidades o fases de transición; no acredita un gobierno único. Comunidades bálticas autóctonas con jefaturas locales; el nombre regional no representa un reino centralizado ni fronteras tribales exactas.':
    'A cartographic grouping of jurisdictions, communities or transitional phases; it does not establish a single government. Indigenous Baltic communities with local chiefdoms: the regional name does not represent a centralised kingdom or exact tribal borders.',
  'Jurisdicción de un bey con fases y fuentes localizadas en el inspector. Tributo, restauración y administración provincial se distinguen.':
    'A beylik jurisdiction with phases and located sources in the inspector. Tribute, restoration and provincial administration are kept distinct.',
  'Agrupación cartográfica de jurisdicciones, comunidades o fases de transición; no acredita un gobierno único. Síntesis de la familia de principados antes de su incorporación gradual a la Corona bohemia; las particiones locales no se convierten en una monarquía silesiana unitaria.':
    'A cartographic grouping of jurisdictions, communities or transitional phases; it does not establish a single government. It summarises the family of principalities before their gradual incorporation into the Bohemian Crown; the local partitions do not become a unitary Silesian monarchy.',
  'Jurisdicción ernestina, con particiones y extinciones documentadas; no un nuevo nombre para todo el territorio de Turingia.':
    'An Ernestine jurisdiction with documented partitions and extinctions, not a new name for the whole of Thuringia.',
  'Jurisdicción provincial diferenciada, con superficie regional aproximada y mandatos personales documentados por separado.':
    'A distinct provincial jurisdiction with an approximate regional extent; personal mandates are documented separately.',
};
