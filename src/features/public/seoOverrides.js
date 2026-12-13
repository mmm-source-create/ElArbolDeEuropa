// 8.4.2 · Titles and descriptions written by hand for pages with many impressions and few clicks in
// Search Console (28 days to 13 December 2026; list and starting figures in docs/v8/seguimiento-842.md).
// Each one says what the searcher was looking for (the query's own words: «dynasty», «family»), the
// role or title that identifies the person or house, and keeps every fact to what the page itself says.
// Keyed by the page path; entityMeta applies them over the generated text. Titles stay within 70 characters.
export const SEO_OVERRIDES = Object.freeze({
  '/en/dynasty/maccarthy': {title: 'MacCarthy dynasty: kings of Desmond, history and family tree'},
  '/en/dynasty/barberini': {title: 'Barberini family: Pope Urban VIII and the Barberini of Rome'},
  '/en/dynasty/frankopan': {title: 'Frankopan family: Croatian nobles, history and family tree'},
  '/en/dynasty/fitzgerald': {
    title: 'FitzGerald dynasty: earls of Kildare and Desmond, family tree',
    description: 'The FitzGerald earls of Kildare and Desmond in Ireland (1455–1585): family tree of Gerald FitzGerald, 8th and 9th Earls of Kildare, and 7 more members.',
  },
  '/es/dinastia/fitzgerald': {
    title: 'Casa FitzGerald: condes de Kildare y Desmond, árbol genealógico',
    description: 'Los FitzGerald, condes de Kildare y de Desmond en Irlanda (1455–1585): árbol de Gerald FitzGerald, VIII y IX condes de Kildare, y 7 miembros más.',
  },
  '/en/story/the-catalan-company': {
    title: 'The Catalan Company: Roger de Flor and the Almogavars in Byzantium',
    description: 'How Roger de Flor led the Almogavars from Sicily to Byzantium, the “Catalan vengeance” after his murder and the company’s conquest of the duchy of Athens.',
  },
  '/es/historia/la-compania-catalana': {
    title: 'La Compañía Catalana: Roger de Flor y los almogávares en Bizancio',
    description: 'Cómo Roger de Flor llevó a los almogávares de Sicilia a Bizancio, la «venganza catalana» tras su asesinato y la conquista del ducado de Atenas.',
  },
  '/en/dynasty/piast': {title: 'Piast dynasty: first rulers of Poland, history and family tree'},
  '/en/dynasty/aldobrandini': {title: 'Aldobrandini family: Pope Clement VIII, history and family tree'},
  '/es/dinastia/jagellon': {title: 'Casa de Jagellón: reyes de Polonia, Lituania, Bohemia y Hungría'},
  '/es/dinastia/nazari': {title: 'Dinastía nazarí: reyes de Granada, historia y árbol genealógico'},
  '/en/territory/bosnia': {title: 'Bosnia: bans and kings, rulers and succession'},
  '/en/territory/burgundy': {title: 'Duchy of Burgundy: dukes, rulers and succession'},
  '/en/territory/bohemia': {title: 'Kingdom of Bohemia: kings, rulers and succession'},
  '/en/territory/austrian-empire': {title: 'Austrian Empire (1804): emperors, rulers and succession'},
  '/es/territorio/imperio-austriaco': {
    title: 'Imperio austríaco (1804): emperadores, gobernantes y sucesión',
    description: 'Título imperial hereditario que Francisco II adoptó en 1804 para el conjunto de los dominios de los Habsburgo. 1 gobernante registrado (1804–1835).',
  },
  '/en/territory/further-austria': {title: 'Further Austria (Vorderösterreich): rulers and succession'},
  '/es/territorio/prusia': {title: 'Prusia: duques y reyes, gobernantes y sucesión'},
  '/en/person/matej-ninoslav-of-bosnia': {title: 'Matej Ninoslav, Ban of Bosnia (ruled 1232–1250): family'},
  '/en/person/ludovico-sforza': {title: 'Ludovico il Moro Sforza (1452–1508), Duke of Milan: family tree'},
  '/en/person/francesco-i-sforza': {title: 'Francesco I Sforza (1401–1466), Duke of Milan: family tree'},
  '/en/person/girolamo-riario': {title: 'Girolamo Riario (1443–1488), Lord of Imola and Forlì: family tree'},
  '/es/persona/girolamo-riario': {title: 'Girolamo Riario (1443–1488), señor de Imola y Forlí: familia'},
  '/en/person/mehmed-i': {title: 'Mehmed I, Ottoman sultan (1413–1421): family and lineage'},
  '/en/person/gabriel-bethlen': {title: 'Gabriel Bethlen (1580–1629), Prince of Transylvania: family tree'},
  '/en/person/joseph-ferdinand-of-bavaria': {title: 'Joseph Ferdinand of Bavaria (1692–1699), electoral prince: family'},
  '/es/persona/baldassare-castiglione': {title: 'Baldassare Castiglione (1478–1529), autor de El cortesano: familia'},
  '/es/persona/federico-ii-hohenstaufen': {title: 'Federico II Hohenstaufen, Stupor Mundi (1194–1250): familia'},
  '/es/persona/cormac-laidir-og-maccarthy': {title: 'Cormac Láidir Óg MacCarthy († 1536), señor de Muskerry: familia'},
  '/es/persona/jacobo-v-de-escocia': {title: 'Jacobo V de Escocia (1512–1542): familia, reinado y linaje'},
  '/es/persona/gerald-fitzgerald': {title: 'Gerald FitzGerald (c. 1530–1583), conde de Desmond: familia'},
  '/es/persona/juan-iii-sobieski': {title: 'Juan III Sobieski (1629–1696), rey de Polonia: familia y linaje'},
});

export const withSeoOverride = meta => {
  const override = meta && SEO_OVERRIDES[meta.path];
  return override ? {...meta, ...override} : meta;
};
