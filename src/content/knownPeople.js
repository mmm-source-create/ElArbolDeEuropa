// The six names offered first to someone who arrives without one in mind: on the home page, each with
// a line that leads to a relative or a house, and in the empty Atlas. All six belong to one family web:
// Isabella is the grandmother of Charles V and the mother-in-law of Henry VIII, and so on.
export const KNOWN_PEOPLE = Object.freeze([
  {id: 'ISAB1CAST', es: 'Su hija Catalina se casó con Enrique VIII y su nieto fue Carlos V.',
    en: 'Her daughter Catherine married Henry VIII, and her grandson was Charles V.'},
  {id: 'CARLOS5', es: 'Reunió la herencia de sus cuatro abuelos: Castilla, Aragón, Borgoña y Austria.',
    en: 'He united what his four grandparents left him: Castile, Aragon, Burgundy and Austria.'},
  {id: 'ENRIQ8ING', es: 'Rompió con Roma, y tres de sus hijos llegaron a reinar.',
    en: 'He broke with Rome, and three of his children came to rule.'},
  {id: 'ISABEL1ING', es: 'Hija de Enrique VIII y Ana Bolena. Con ella terminó la casa de Tudor.',
    en: 'Daughter of Henry VIII and Anne Boleyn. The house of Tudor ended with her.'},
  {id: 'LUIS14FRA', es: 'El Rey Sol era hijo de una infanta española y tataranieto de Carlos V.',
    en: 'The Sun King was the son of a Spanish infanta and a great-great-grandson of Charles V.'},
  {id: 'MARIAANTONIETA', es: 'Hija de María Teresa de Austria. Su boda con el futuro Luis XVI selló la alianza con Francia.',
    en: 'Daughter of Maria Theresa of Austria. Her marriage to the future Louis XVI sealed the alliance with France.'},
]);
export const KNOWN_IDS = Object.freeze(KNOWN_PEOPLE.map(person => person.id));
