import {STORIES_606_EN} from '../../data/historias606.js';
import {STORIES_607_EN} from '../../data/historias607.js';
import {STORIES_612_EN} from '../../data/historias612.js';
import {STORIES_613_EN} from '../../data/historias613.js';
import {STORIES_V10_EN} from '../../data/historiasV10.js';
import {STORIES_V17_EN} from '../../data/historiasV17.js';
import {STORIES_751_EN} from '../../data/historias751.js';
import {STORIES_605_EN} from '../../data/historias605.js';
import {STORY_LABELS_604} from '../../data/historias604.js';
import {STORIES_603_EN} from '../../data/historias603.js';
// Reviewed labels for related-story links; a label does not imply a translated narrative.
import {HERITAGE_ENGLISH} from './heritageStories.js';
export const ENGLISH_STORY_LABELS = {
    ...Object.fromEntries(Object.entries(HERITAGE_ENGLISH).map(([id,story])=>[id,[story.title,story.subtitle]])),
    'balduino-saladino':['Kingdom of Heaven','From Montgisard to Hattin: victories, truces and a fragile succession'],
    'sebastian-marruecos':['Sebastian of Portugal: the Moroccan campaign','Alcácer Quibir, the Battle of the Three Kings and the crisis of 1580'],
    'constantinopla-dos-conquistas':['Constantinople: two conquests, two worlds','1204 and 1453: from the Fourth Crusade to Mehmed II’s empire'],
    'ricardo-felipe-cruzada':['The Crusader Kings','Richard I, Philip II and Frederick Barbarossa in the Third Crusade'],
    'braveheart-detras-del-mito':['Braveheart: behind the myth','Wallace, Bruce and the wars for Scotland'],
    'dracula-detras-de-la-leyenda':['Dracula: behind the legend','Vlad III, Wallachia and the distance between a prince and a vampire'],
    'puertas-viena':['At the gates of Vienna','The alliance that turned an Ottoman siege into a European counteroffensive'],
    'reino-partido-dos':['The kingdom divided in two','Hohenstaufen, Anjou and Aragon contend for Sicily and Naples'],
    'favoritos-maquiavelo':['Machiavelli’s favourites','Models, counterexamples and lessons in power in The Prince'],
    'papales':['The papal families','Orsini, Colonna, Borgia, Della Rovere, Medici and the Rome of the cardinal-nephews'],
    'emperadores':['Emperors','From the Hohenstaufen to revolutionary Europe'],
    'borgona':['Burgundy: the kingdom that never was','Charles the Bold: a crown prepared, death at Nancy and a European inheritance'],
    'gioconda':['In search of the Mona Lisa','A journey through Leonardo’s life and the women behind the enigma'],
    'revolucion-protestante':['The Protestant Reformation','Humanism, the Reformation, imperial politics and the response of Trent'],
    'lepanto-alianza':['Lepanto: The Last Crusade','How Rome, Spain and Venice assembled a fleet against the Ottoman Empire'],
    'corona-dos-credos':['A crown between two creeds','Catherine de’ Medici, the Huguenots and the Catholic League'],
    'dos-rosas':['The Wars of the Roses','Lancaster, York and the rise of the Tudors'],
    'cien-anos':['The Hundred Years’ War','A dynastic dispute that transformed France and England'],
    'republica-nobles':['The Republic of Nobles','How Poland turned a hereditary monarchy into an elective crown'],
    'condotieros':['The condottieri','From mercenary companies to the Duchy of Milan'],
    ...STORY_LABELS_604,
    ...Object.fromEntries(Object.entries(STORIES_605_EN).map(([id,{content}])=>[id,[content.titulo,content.subtitulo]])),
    ...Object.fromEntries(Object.entries(STORIES_603_EN).map(([id,{content}])=>[id,[content.titulo,content.subtitulo]])),
      ...Object.fromEntries(Object.entries(STORIES_606_EN).map(([id,s])=>[id,[s.content.titulo,s.content.subtitulo]])),
      ...Object.fromEntries(Object.entries(STORIES_607_EN).map(([id,s])=>[id,[s.content.titulo,s.content.subtitulo]])),
      ...Object.fromEntries(Object.entries(STORIES_612_EN).map(([id,s])=>[id,[s.content.titulo,s.content.subtitulo]])),
      ...Object.fromEntries(Object.entries(STORIES_613_EN).map(([id,s])=>[id,[s.content.titulo,s.content.subtitulo]])),
      ...Object.fromEntries(Object.entries({...STORIES_751_EN,...STORIES_V10_EN,...STORIES_V17_EN}).map(([id,s])=>[id,[s.content.titulo,s.content.subtitulo]])),
};
