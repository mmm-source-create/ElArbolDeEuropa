// The keys are permanent event and person IDs. The source locator applies to the consequence.
export const conexiones = {
  'nancy-1477': {
    roles: {
      CAR1BORG: ['Duque de Borgoña, muerto en combate', 'Duke of Burgundy, killed in battle'],
      RENATO2LORENA: ['Duque de Lorena, vencedor en Nancy', 'Duke of Lorraine, victor at Nancy'],
      MARIABORG: ['Heredera de Carlos', 'Charles’s heir'],
    },
    efecto: ['La muerte de Carlos dejó la herencia borgoñona en manos de su hija María. Su matrimonio con Maximiliano vinculó esa herencia a los Habsburgo.',
      'Charles’s death left the Burgundian inheritance to his daughter Mary. Her marriage to Maximilian linked that inheritance to the Habsburgs.'],
    titulo: 'Die Welt der Habsburger · Maximilian and the Burgundian inheritance',
    url: 'https://www.habsburger.net/en/chapter/maximilian-and-burgundian-inheritance',
    pasaje: ['Muerte de Carlos en Nancy y matrimonio de María en 1477', 'Charles’s death at Nancy and Mary’s marriage in 1477'],
  },
  'bosworth-1485': {
    roles: {
      ENRIQ7ING: ['Pretendiente Tudor y vencedor', 'Victorious Tudor claimant'],
      RICARDO3ING: ['Rey de Inglaterra, muerto en combate', 'King of England, killed in battle'],
    },
    efecto: ['La victoria de Enrique Tudor y la muerte de Ricardo III pusieron fin al reinado de la casa de York en Inglaterra.',
      'Henry Tudor’s victory and Richard III’s death ended Yorkist rule in England.'],
    titulo: 'The Royal Family · Richard III (r. 1483–1485)',
    url: 'https://www.royal.uk/richard-iii',
    pasaje: ['Batalla del 22 de agosto y muerte de Ricardo', 'Battle of 22 August and Richard’s death'],
  },
  'mohacs-1526': {
    roles: {
      LUIS2HUN: ['Rey de Hungría y Bohemia', 'King of Hungary and Bohemia'],
      SULEIMAN1OSM: ['Sultán al frente del ejército otomano', 'Sultan commanding the Ottoman army'],
    },
    efecto: ['La muerte de Luis II abrió la sucesión en Hungría y Bohemia. Fernando de Habsburgo aspiró a las dos coronas.',
      'Louis II’s death opened the succession in Hungary and Bohemia. Ferdinand of Habsburg sought both crowns.'],
    titulo: 'Die Welt der Habsburger · The Battle of Mohács, 1526',
    url: 'https://www.habsburger.net/en/events/battle-mohacs-1526',
    pasaje: ['Párrafo sobre Luis II y Fernando I', 'Paragraph on Louis II and Ferdinand I'],
  },
};

export function eventConnections(event, locale) {
  const item = conexiones[event.id];
  if (!item) return {};
  const k = locale === 'en' ? 1 : 0;
  if (Object.keys(item.roles).length !== event.personas.length ||
      event.personas.some(id => !item.roles[id]?.[k]) || !item.efecto[k] || !item.pasaje[k] ||
      new URL(item.url).protocol !== 'https:') throw Error('Incomplete event: ' + event.id);
  return {
    roles: Object.fromEntries(event.personas.map(id => [id, item.roles[id][k]])),
    consecuencias: [{texto:item.efecto[k], titulo:item.titulo, url:item.url, localizador:item.pasaje[k]}],
  };
}
