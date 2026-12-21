// 8.1.0 · First batch of event pages (/es/evento/<slug>, /en/event/<slug>). Each event takes its date, calendar
// and dating source from the historical-dates model (`fecha`: the id of a record in src/data/datedEvents*.json),
// so no date is written here. The text follows the cited works; `fuentes` of a section are indexes into the
// event's `fuentes`. People are Atlas IDs; houses are derived from them; territories are Atlas names.
const BRITANNICA = 'Encyclopaedia Britannica';

export const EVENTOS_810 = [
  {
    "id": "navas-de-tolosa-1212",
    "fecha": "key643-las-navas-1212",
    "tipo": "batalla",
    "anioAtlas": 1212,
    "personas": [
      "ALF8CAST",
      "PEDRO2AR",
      "SANCHO7NAV",
      "ALNASIRALMOH",
      "PAPA_INOCENCIO3"
    ],
    "territorios": [
      "Castilla",
      "Aragón",
      "Navarra",
      "Portugal"
    ],
    "fuentes": [
      {
        "titulo": "Universidad de Navarra · Las Navas: el contexto histórico",
        "url": "https://www.unav.es/biblioteca/fondoantiguo/hufaexp24/02.html",
        "localizador": "Apartado «El contexto histórico», párrafos 1–3: tres reyes, apoyo de Inocencio III y huida del califa.",
        "localizadorEn": "“El contexto histórico”, paragraphs 1–3: the three kings, Innocent III’s support and the caliph’s flight."
      },
      {
        "titulo": "Universidad de Navarra · La organización de los ejércitos",
        "url": "https://www.unav.es/biblioteca/fondoantiguo/hufaexp24/04a.html",
        "localizador": "Párrafos 1–3: campamentos, fecha y distribución de los tres cuerpos cristianos.",
        "localizadorEn": "Paragraphs 1–3: camps, date and deployment of the three Christian divisions."
      },
      {
        "titulo": "Encyclopaedia Britannica · Battle of Las Navas de Tolosa",
        "url": "https://www.britannica.com/event/Battle-of-Las-Navas-de-Tolosa",
        "localizador": "Apartado final: descomposición almohade y conquistas posteriores en el siglo XIII.",
        "localizadorEn": "Final section: Almohad fragmentation and subsequent thirteenth-century conquests."
      }
    ],
    "es": {
      "slug": "batalla-de-las-navas-de-tolosa",
      "nombre": "Batalla de las Navas de Tolosa",
      "lugar": "Santa Elena, al norte de Jaén",
      "resumen": "Los ejércitos de Alfonso VIII de Castilla, Pedro II de Aragón y Sancho VII de Navarra derrotaron a los almohades en Sierra Morena.",
      "secciones": [
        {
          "titulo": "La coalición contra los almohades",
          "texto": "Alfonso VIII de Castilla reunió una coalición contra el poder almohade. Inocencio III apoyó la empresa cruzada y trató de apaciguar las disputas entre los reinos cristianos. Pedro II de Aragón y Sancho VII de Navarra participaron al frente de sus huestes.",
          "fuentes": [
            0
          ]
        },
        {
          "titulo": "Los tres cuerpos del ejército",
          "texto": "Los ejércitos acamparon frente a frente antes del combate. Las fuerzas cristianas se organizaron con Alfonso VIII en el centro, Pedro II a la izquierda y Sancho VII a la derecha. La derrota del ejército almohade y la huida del califa Muhammad al-Násir decidieron la jornada.",
          "fuentes": [
            0,
            1
          ]
        },
        {
          "titulo": "Consecuencias",
          "texto": "El alcance de la derrota se manifestó durante las décadas siguientes, cuando el poder almohade se fragmentó y los reinos cristianos ampliaron sus conquistas. La expansión castellana por el valle del Guadalquivir transformó la distribución del poder en la península durante el siglo XIII.",
          "fuentes": [
            0,
            2
          ]
        }
      ]
    },
    "en": {
      "slug": "battle-of-las-navas-de-tolosa",
      "nombre": "Battle of Las Navas de Tolosa",
      "lugar": "Santa Elena, north of Jaén",
      "resumen": "The armies of Alfonso VIII of Castile, Peter II of Aragon and Sancho VII of Navarre defeated the Almohads in the Sierra Morena.",
      "secciones": [
        {
          "titulo": "The coalition against the Almohads",
          "texto": "Alfonso VIII of Castile assembled a coalition against Almohad power. Innocent III supported the crusading enterprise and sought to settle disputes between the Christian kingdoms. Peter II of Aragon and Sancho VII of Navarre took part at the head of their forces.",
          "fuentes": [
            0
          ]
        },
        {
          "titulo": "The army’s three divisions",
          "texto": "The armies camped opposite one another before the fighting. The Christian forces deployed with Alfonso VIII in the centre, Peter II on the left and Sancho VII on the right. The defeat of the Almohad army and Caliph Muhammad al-Nasir’s flight decided the day.",
          "fuentes": [
            0,
            1
          ]
        },
        {
          "titulo": "Consequences",
          "texto": "The effects of defeat unfolded over the following decades as Almohad power fragmented and the Christian kingdoms extended their conquests. Castilian expansion into the Guadalquivir valley transformed the distribution of power in the peninsula during the thirteenth century.",
          "fuentes": [
            0,
            2
          ]
        }
      ]
    }
  },
  {
    id: 'bouvines-1214', fecha: 'key643-bouvines-1214', tipo: 'batalla', anioAtlas: 1214,
    personas: ['FEL2FRA', 'OTTO4HRE', 'JUANSINTIERRA', 'FED2HOH'],
    territorios: ['Francia', 'Inglaterra', 'Sacro Imperio', 'Flandes'],
    fuentes: [{titulo: `${BRITANNICA} · Battle of Bouvines`, url: 'https://www.britannica.com/event/Battle-of-Bouvines-1214', localizador: 'Artículo completo: coalición, La Roche-aux-Moines, desarrollo de la batalla, consecuencias y bajas.', localizadorEn: 'Whole article: coalition, La Roche-aux-Moines, course of the battle, consequences and losses.'}],
    es: {
      slug: 'batalla-de-bouvines', nombre: 'Batalla de Bouvines', lugar: 'Llanura entre Bouvines y Tournai, en Flandes',
      resumen: 'Felipe II de Francia derrotó a la coalición del emperador Otón IV, Juan de Inglaterra y los condes de Flandes y Boulogne. La victoria afianzó a la monarquía francesa dentro y fuera del reino.',
      secciones: [
        {titulo: 'La coalición contra Felipe II', texto: 'Juan de Inglaterra organizó la coalición, empezando por su sobrino, el emperador Otón IV, para recuperar las tierras que había perdido ante Felipe II una década antes. El plan preveía que Juan desembarcara en el oeste de Francia y marchara sobre París mientras los imperiales y los condes Fernando de Flandes y Renaud de Boulogne avanzaban desde el norte. Fracasó cuando Juan fue derrotado en La Roche-aux-Moines, cerca de Angers, el 2 de julio de 1214, y Felipe pudo pasar a la ofensiva en el norte.', fuentes: [0]},
        {titulo: 'La batalla', texto: 'Felipe se volvió contra la coalición en la llanura pantanosa entre Bouvines y Tournai. En el centro, la infantería imperial de los Países Bajos empujó con fuerza, pero la caballería francesa, mandada por el rey y por su consejero, el hospitalario Guérin, la hizo retroceder. Los franceses vencieron en sus dos alas, donde cayeron prisioneros Guillermo Longespée, conde de Salisbury, y el conde Fernando de Flandes. Cuando los coaligados rompieron un momento el centro y amenazaron al propio rey, las dos alas francesas se cerraron sobre ellos. Renaud de Boulogne fue capturado tras resistir hasta el final; Otón escapó.', fuentes: [0]},
        {titulo: 'Consecuencias', texto: 'Felipe quedó confirmado en la posesión de la mayor parte de las antiguas tierras inglesas en Francia. Juan, debilitado en sus finanzas y en su autoridad, tuvo que aceptar la Carta Magna al año siguiente, y en 1215 Federico II desplazó a Otón IV. Britannica estima unas mil bajas francesas de quince mil hombres, y mil muertos y nueve mil prisioneros entre los veinticinco mil de la coalición.', fuentes: [0]},
      ],
    },
    en: {
      slug: 'battle-of-bouvines', nombre: 'Battle of Bouvines', lugar: 'Plain between Bouvines and Tournai, in Flanders',
      resumen: 'Philip II of France defeated the coalition of Emperor Otto IV, John of England and the counts of Flanders and Boulogne. The victory strengthened the French monarchy within the kingdom and beyond.',
      secciones: [
        {titulo: 'The coalition against Philip II', texto: 'John of England organised the coalition, beginning with his nephew, Emperor Otto IV, to recover the lands he had lost to Philip II a decade earlier. The plan was for John to land in western France and march on Paris while the imperial army and the counts Ferdinand of Flanders and Renaud of Boulogne advanced from the north. It failed when John was defeated at La Roche-aux-Moines, near Angers, on 2 July 1214, and Philip could take the offensive in the north.', fuentes: [0]},
        {titulo: 'The battle', texto: 'Philip turned on the coalition in the marshy plain between Bouvines and Tournai. In the centre the imperial infantry from the Low Countries drove forward, but the French cavalry, led by the king and his counsellor, the Hospitaller Guérin, forced it back. The French won on both wings, where William Longsword, earl of Salisbury, and Count Ferdinand of Flanders were taken prisoner. When the allies briefly broke through in the centre and threatened the king himself, the two French wings closed in on them. Renaud of Boulogne was captured after a last stand; Otto escaped.', fuentes: [0]},
        {titulo: 'Consequences', texto: 'Philip was confirmed in possession of most of the former English lands in France. John, weakened in his finances and his authority, had to accept Magna Carta the following year, and in 1215 Frederick II displaced Otto IV. Britannica puts the losses at about 1,000 of 15,000 French, and 1,000 dead and 9,000 captured of 25,000 in the coalition.', fuentes: [0]},
      ],
    },
  },
  {
    id: 'crecy-1346', fecha: 'key643-crecy-1346', tipo: 'batalla', anioAtlas: 1346,
    personas: ['EDUARDO3ING', 'EDUNEGRO', 'FEL6FRA', 'JUAN1B'],
    territorios: ['Inglaterra', 'Francia', 'Bohemia'],
    fuentes: [
      {titulo: `${BRITANNICA} · Battle of Crécy`, url: 'https://www.britannica.com/event/Battle-of-Crecy', localizador: 'Ejércitos, posición defensiva en Crécy-en-Ponthieu, arqueros, bajas y caídos.', localizadorEn: 'Armies, defensive position at Crécy-en-Ponthieu, archers, losses and the fallen.'},
      {titulo: 'History of War · Battle of Crecy, 26 August 1346', url: 'https://www.historyofwar.org/articles/battles_crecy.html', localizador: 'El Príncipe Negro, con dieciséis años, y la toma de Calais como resultado principal de la campaña.', localizadorEn: 'The Black Prince, aged sixteen, and the capture of Calais as the campaign’s main result.'},
    ],
    es: {
      slug: 'batalla-de-crecy', nombre: 'Batalla de Crécy', lugar: 'Crécy-en-Ponthieu, en el norte de Francia',
      resumen: 'Primera gran victoria terrestre inglesa de la guerra de los Cien Años: un ejército pequeño y disciplinado, con miles de arqueros, deshizo a la caballería de Felipe VI de Francia.',
      secciones: [
        {titulo: 'Los ejércitos', texto: 'Eduardo III de Inglaterra desembarcó en Normandía con unos 4000 hombres de armas y 10 000 arqueros. Felipe VI de Francia avanzó contra él con unos 12 000 hombres de armas a caballo, otras tropas y ballesteros italianos a sueldo. Los ingleses esperaron en posición defensiva en Crécy-en-Ponthieu, con los hombres de armas desmontados en el centro y los arqueros en las dos alas.', fuentes: [0]},
        {titulo: 'La batalla', texto: 'Las cargas francesas se estrellaron una tras otra contra los arqueros ingleses y galeses, cuyos arcos largos disparaban más deprisa y con más precisión que las ballestas. En la lucha cuerpo a cuerpo combatió el hijo del rey, Eduardo de Woodstock, el Príncipe Negro, que tenía dieciséis años. Entre los muertos franceses estuvieron Carlos II de Alençon y el rey Juan I de Bohemia. Britannica cifra las pérdidas francesas en unas 14 000 y las inglesas en unas 200.', fuentes: [0, 1]},
        {titulo: 'Consecuencias', texto: 'La derrota desarboló el esfuerzo de guerra francés y alteró el equilibrio de poder en Europa occidental. Eduardo III y el Príncipe Negro quedaron consagrados como héroes en Inglaterra, y el rey pudo sitiar y tomar Calais, el resultado más importante de la campaña.', fuentes: [0, 1]},
      ],
    },
    en: {
      slug: 'battle-of-crecy', nombre: 'Battle of Crécy', lugar: 'Crécy-en-Ponthieu, northern France',
      resumen: 'The first great English land victory of the Hundred Years’ War: a small, disciplined army with thousands of archers broke the cavalry of Philip VI of France.',
      secciones: [
        {titulo: 'The armies', texto: 'Edward III of England landed in Normandy with about 4,000 men-at-arms and 10,000 archers. Philip VI of France advanced against him with some 12,000 mounted men-at-arms, other troops and hired Italian crossbowmen. The English waited in a defensive position at Crécy-en-Ponthieu, with dismounted men-at-arms in the centre and archers on both wings.', fuentes: [0]},
        {titulo: 'The battle', texto: 'Wave after wave of French cavalry broke against the English and Welsh archers, whose longbows shot faster and more accurately than crossbows. The king’s son, Edward of Woodstock, the Black Prince, aged sixteen, fought in the hand-to-hand combat. The French dead included Charles II of Alençon and King John I of Bohemia. Britannica puts the French losses at about 14,000 and the English at about 200.', fuentes: [0, 1]},
        {titulo: 'Consequences', texto: 'The defeat threw the French war effort into disarray and upset the balance of power in western Europe. Edward III and the Black Prince became heroes in England, and the king was able to besiege and take Calais, the campaign’s most important result.', fuentes: [0, 1]},
      ],
    },
  },
  {
    id: 'grunwald-1410', fecha: 'key645-grunwald-1410', tipo: 'batalla', anioAtlas: 1410,
    personas: ['LADI2', 'VYTAUTASLIT'],
    territorios: ['Polonia', 'Lituania', 'Prusia de la Orden'],
    fuentes: [{titulo: `${BRITANNICA} · Battle of Grunwald`, url: 'https://www.britannica.com/event/Battle-of-Grunwald-1410', localizador: 'Lugar entre Grunwald y Tannenberg (Stębark), declaración de guerra de 1409, ejércitos, muerte de Ulrich von Jungingen y consecuencias.', localizadorEn: 'Site between Grunwald and Tannenberg (Stębark), the declaration of war of 1409, the armies, the death of Ulrich von Jungingen and consequences.'}],
    es: {
      slug: 'batalla-de-grunwald', nombre: 'Batalla de Grunwald', lugar: 'Entre Grunwald y Tannenberg (hoy Stębark), en el noreste de Polonia',
      resumen: 'Polacos y lituanos derrotaron a la Orden Teutónica, que dejó de expandirse por la costa del Báltico. Polonia-Lituania se afirmó como gran potencia europea.',
      secciones: [
        {titulo: 'Antecedentes', texto: 'La Orden Teutónica gobernaba Prusia y hacía cruzadas contra sus vecinos paganos, entre ellos Lituania. En 1386 el soberano lituano se bautizó, se casó con la reina de Polonia y reinó como Ladislao II Jagellón. Los caballeros pusieron en duda la sinceridad de la conversión, y en 1409 el gran maestre Ulrich von Jungingen declaró la guerra a Polonia y Lituania.', fuentes: [0]},
        {titulo: 'La batalla', texto: 'En el verano de 1410, un ejército de 29 000 polacos y lituanos al mando de Ladislao II y del gran duque Vitautas avanzó hacia Marienburgo, la capital de la Orden. Los caballeros les salieron al paso entre Grunwald y Tannenberg. Al principio llevaron ventaja, pero la caballería lituana volvió y cargó contra su retaguardia; Ulrich von Jungingen murió y la mayoría de los caballeros cayeron con él.', fuentes: [0]},
        {titulo: 'Consecuencias', texto: 'Polonia-Lituania no llegó a tomar Marienburgo, pero la Orden nunca recuperó su dominio. La batalla puso fin a su expansión por la costa sudoriental del Báltico y es un episodio central en la memoria nacional de Polonia, Lituania y Bielorrusia.', fuentes: [0]},
      ],
    },
    en: {
      slug: 'battle-of-grunwald', nombre: 'Battle of Grunwald', lugar: 'Between Grunwald and Tannenberg (now Stębark), north-eastern Poland',
      resumen: 'Poles and Lithuanians defeated the Teutonic Order, which stopped expanding along the Baltic coast. Poland–Lithuania became a major European power.',
      secciones: [
        {titulo: 'Background', texto: 'The Teutonic Order ruled Prussia and waged crusades against its pagan neighbours, Lithuania among them. In 1386 the Lithuanian ruler was baptised, married the queen of Poland and reigned as Ladislaus II Jagiełło. The knights questioned the sincerity of his conversion, and in 1409 Grand Master Ulrich von Jungingen declared war on Poland and Lithuania.', fuentes: [0]},
        {titulo: 'The battle', texto: 'In the summer of 1410 an army of 29,000 Poles and Lithuanians under Ladislaus II and Grand Duke Vytautas advanced on Marienburg, the Order’s capital. The knights met them between Grunwald and Tannenberg. They had the better of the early fighting, but the Lithuanian cavalry returned and crashed into their rear; Ulrich von Jungingen was killed and most of the knights fell with him.', fuentes: [0]},
        {titulo: 'Consequences', texto: 'Poland–Lithuania failed to take Marienburg, but the Order never regained its dominance. The battle ended its expansion along the south-eastern Baltic coast and is a central episode in the national memory of Poland, Lithuania and Belarus.', fuentes: [0]},
      ],
    },
  },
  {
    id: 'azincourt-1415', fecha: 'key643-agincourt', tipo: 'batalla', anioAtlas: 1415,
    personas: ['ENRIQ5ING'],
    territorios: ['Inglaterra', 'Francia', 'Normandía'],
    fuentes: [
      {titulo: `${BRITANNICA} · Battle of Agincourt`, url: 'https://www.britannica.com/event/Battle-of-Agincourt', localizador: 'Campo, ejércitos (6000 ingleses, 20 000–30 000 franceses), estacas y arqueros, duración, bajas y tratado de Troyes.', localizadorEn: 'The field, the armies (6,000 English, 20,000–30,000 French), stakes and archers, duration, losses and the Treaty of Troyes.'},
      {titulo: 'History of War · Battle of Agincourt, 25 October 1415', url: 'https://www.historyofwar.org/articles/battles_agincourt.html', localizador: 'Ataque francés por terreno embarrado en un frente estrecho; prisioneros, entre ellos el mariscal Boucicaut.', localizadorEn: 'French attack across mud on a narrow front; prisoners, among them Marshal Boucicaut.'},
      {titulo: 'Treccani · Enciclopedia Italiana · Azincourt', url: 'https://www.treccani.it/enciclopedia/azincourt_(Enciclopedia-Italiana)/', localizador: 'Battaglia di Azincourt: retirada hacia Calais, mandos franceses y negociación rechazada.', localizadorEn: 'Battaglia di Azincourt: the retreat towards Calais, the French commanders and the rejected talks.'},
      {titulo: 'Treccani · Enciclopedia Italiana · Enrico V re d’Inghilterra', url: 'https://www.treccani.it/enciclopedia/enrico-v-re-d-inghilterra_(Enciclopedia-Italiana)/', localizador: 'Invasión de Normandía en agosto de 1415, toma de Harfleur y marcha hacia Calais.', localizadorEn: 'Invasion of Normandy in August 1415, capture of Harfleur and march towards Calais.'},
    ],
    es: {
      slug: 'batalla-de-azincourt', nombre: 'Batalla de Azincourt', lugar: 'Azincourt, en el norte de Francia',
      resumen: 'Enrique V de Inglaterra venció a un ejército francés tres o cuatro veces mayor. La victoria abrió el camino a la conquista de Normandía y al tratado de Troyes.',
      secciones: [
        {titulo: 'La marcha hacia Calais', texto: 'En agosto de 1415, tras renovar las pretensiones de los Plantagenet, Enrique V invadió Normandía con un ejército pequeño pero sólido. Después de tomar Harfleur marchó hacia Calais, su base. Un ejército francés mucho mayor, al mando del condestable Carlos de Albret, de Boucicaut y de Clignet de Brabante, le cerró el paso. El rey inglés intentó negociar, pero los franceses rechazaron sus propuestas.', fuentes: [2, 3]},
        {titulo: 'La batalla', texto: 'Enrique V dispuso a sus unos 6000 hombres, 5000 de ellos arqueros, en un campo recién arado y cerrado por bosques, que estrechaba el frente y anulaba buena parte de la ventaja numérica francesa, estimada entre 20 000 y 30 000 hombres. Los arqueros, en las alas, clavaron estacas afiladas para frenar la carga de la caballería. Los franceses atacaron por el barro, en un frente estrecho y sin emplear a sus propios arqueros y ballesteros. El combate empezó hacia las once de la mañana y no duró más de tres horas.', fuentes: [0, 1]},
        {titulo: 'Consecuencias', texto: 'Los franceses perdieron miles de hombres, entre ellos muchos de sus grandes nobles, y otros muchos cayeron prisioneros, como el mariscal Boucicaut; las bajas inglesas fueron muy pocas: unas cien según History of War y unas cuatrocientas según Britannica. La victoria reforzó la posición de Enrique V: en 1419 había sometido Normandía, y el tratado de Troyes de 1420 lo declaró heredero de la corona de Francia.', fuentes: [0, 1]},
      ],
    },
    en: {
      slug: 'battle-of-agincourt', nombre: 'Battle of Agincourt', lugar: 'Agincourt (Azincourt), northern France',
      resumen: 'Henry V of England defeated a French army three or four times larger. The victory opened the way to the conquest of Normandy and the Treaty of Troyes.',
      secciones: [
        {titulo: 'The march to Calais', texto: 'In August 1415, having renewed the Plantagenet claims, Henry V invaded Normandy with a small but solid army. After taking Harfleur he marched towards his base at Calais. A much larger French army, under the constable Charles d’Albret, Boucicaut and Clignet de Brabant, barred his way. The English king sought to negotiate, but the French rejected his proposals.', fuentes: [2, 3]},
        {titulo: 'The battle', texto: 'Henry V placed his some 6,000 men, 5,000 of them archers, on a recently ploughed field bounded by woods, which narrowed the front and cancelled much of the French numerical advantage, estimated at 20,000 to 30,000 men. The archers, on the flanks, drove sharpened stakes into the ground to stop the cavalry charge. The French attacked across the mud, on a narrow front and without using their own archers and crossbowmen. The fighting began at about eleven in the morning and lasted no more than three hours.', fuentes: [0, 1]},
        {titulo: 'Consequences', texto: 'The French lost thousands of men, among them many of their greatest nobles, and many more were taken prisoner, Marshal Boucicaut among them; the English losses were small: about 100 according to History of War and about 400 according to Britannica. The victory strengthened Henry V: by 1419 he had subdued Normandy, and the Treaty of Troyes of 1420 named him heir to the French crown.', fuentes: [0, 1]},
      ],
    },
  },
  {
    id: 'constantinopla-1453', fecha: 'key643-constantinopla-1453', tipo: 'conquista', anioAtlas: 1453,
    personas: ['MEHMED2OSM', 'CONSTANTINE11PALA'],
    territorios: ['Imperio bizantino', 'Imperio otomano'],
    fuentes: [{titulo: `${BRITANNICA} · Fall of Constantinople`, url: 'https://www.britannica.com/event/Fall-of-Constantinople-1453', localizador: 'Asedio de 55 días, población de la ciudad, artillería, muerte de Constantino XI, saqueo y consecuencias.', localizadorEn: 'The 55-day siege, the city’s population, artillery, the death of Constantine XI, the sack and consequences.'}],
    es: {
      slug: 'caida-de-constantinopla', nombre: 'Caída de Constantinopla', lugar: 'Constantinopla (hoy Estambul)',
      resumen: 'El sultán otomano Mehmed II tomó Constantinopla tras un asedio de 55 días. Con la ciudad cayó el Imperio bizantino, y los otomanos se abrieron paso hacia Europa oriental.',
      secciones: [
        {titulo: 'Una ciudad menguada', texto: 'Fundada por Constantino I en el año 330 sobre la antigua Bizancio, Constantinopla fue durante siglos la capital oriental del Imperio romano y un centro de poder, riqueza y cultura entre Europa y Asia Menor. En el siglo XII tenía unos 400 000 habitantes; hacia 1450, tras largas guerras con sus vecinos balcánicos y sus rivales católicos, quedaban entre 40 000 y 50 000.', fuentes: [0]},
        {titulo: 'El asedio', texto: 'Mehmed II bloqueó la ciudad por tierra y por mar con entre 60 000 y 80 000 soldados y 69 cañones, que batieron sin descanso las murallas para forzar la rendición antes de que llegara ayuda cristiana. Al cabo de 55 días los otomanos abrieron brecha en la muralla terrestre. El último emperador, Constantino XI Paleólogo, murió combatiendo. La ciudad fue saqueada durante tres días, hasta que Mehmed restableció el orden y la convirtió en su capital.', fuentes: [0]},
        {titulo: 'Consecuencias', texto: 'Los últimos focos bizantinos cayeron en menos de diez años: Atenas en 1456–1458 y Morea en 1460. El sultán dio al patriarca de Constantinopla autoridad temporal sobre los cristianos del imperio, y la fe ortodoxa siguió viva bajo dominio otomano. La pérdida de la ciudad dejó libre la expansión otomana hacia Europa oriental.', fuentes: [0]},
      ],
    },
    en: {
      slug: 'fall-of-constantinople', nombre: 'Fall of Constantinople', lugar: 'Constantinople (now Istanbul)',
      resumen: 'The Ottoman sultan Mehmed II took Constantinople after a 55-day siege. The Byzantine Empire fell with the city, and the Ottomans opened their way into eastern Europe.',
      secciones: [
        {titulo: 'A shrunken city', texto: 'Founded by Constantine I in 330 on the site of ancient Byzantium, Constantinople was for centuries the eastern capital of the Roman Empire and a centre of power, wealth and culture between Europe and Asia Minor. In the twelfth century it had some 400,000 inhabitants; by the 1450s, after long wars with its Balkan neighbours and Catholic rivals, between 40,000 and 50,000 remained.', fuentes: [0]},
        {titulo: 'The siege', texto: 'Mehmed II blockaded the city by land and sea with 60,000 to 80,000 soldiers and 69 cannon, which battered the walls without pause to force a surrender before Christian help could arrive. After 55 days the Ottomans breached the land wall. The last emperor, Constantine XI Palaiologos, died fighting. The city was sacked for three days, until Mehmed restored order and made it his capital.', fuentes: [0]},
        {titulo: 'Consequences', texto: 'The last Byzantine strongholds fell within a decade: Athens in 1456–58 and the Morea in 1460. The sultan gave the patriarch of Constantinople temporal authority over the empire’s Christians, and the Orthodox faith lived on under Ottoman rule. The loss of the city left the Ottoman advance into eastern Europe open.', fuentes: [0]},
      ],
    },
  },
  {
    id: 'pavia-1525', fecha: 'key643-pavia-1525', tipo: 'batalla', anioAtlas: 1525,
    personas: ['CARLOS5', 'FRAN1FRA'],
    territorios: ['Milán', 'Francia', 'España', 'Sacro Imperio'],
    fuentes: [{titulo: `${BRITANNICA} · Battle of Pavia`, url: 'https://www.britannica.com/event/Battle-of-Pavia', localizador: 'Asedio francés de Pavía, marcha nocturna de Pescara, desarrollo de la batalla, captura de Francisco I y consecuencias.', localizadorEn: 'The French siege of Pavia, Pescara’s night march, the course of the battle, the capture of Francis I and consequences.'}],
    es: {
      slug: 'batalla-de-pavia', nombre: 'Batalla de Pavía', lugar: 'Pavía, en Lombardía',
      resumen: 'El ejército imperial de Carlos V aniquiló al francés ante Pavía y capturó al rey Francisco I. Fue la batalla decisiva de las guerras de Italia entre los dos soberanos.',
      secciones: [
        {titulo: 'El asedio', texto: 'A finales de 1524 Francisco I de Francia entró en Lombardía, ocupó Milán y puso sitio a Pavía, en manos imperiales, unos 40 km al sur. Carlos V envió en su socorro un ejército al mando del marqués de Pescara, que se apostó frente a los franceses al otro lado de un arroyo. Siguieron tres semanas de escaramuzas.', fuentes: [0]},
        {titulo: 'La batalla', texto: 'Pescara hizo una marcha nocturna varios kilómetros al norte, vadeó el arroyo y al amanecer amenazaba el flanco izquierdo francés, descubierto. Con la niebla, los mandos franceses no acertaron a reordenar sus tropas. Francisco I cargó con su caballería pesada por delante de sus propios cañones, que ya no pudieron disparar. Los arcabuceros españoles causaron grandes bajas, y los lansquenetes imperiales de Georg von Frundsberg rodearon y aniquilaron a la Banda Negra que luchaba por Francia. El rey fue capturado en Mirabello, al norte de las murallas.', fuentes: [0]},
        {titulo: 'Consecuencias', texto: 'El ejército francés, de 28 000 hombres, quedó prácticamente destruido. Francisco I fue llevado a España y retenido más de un año en Madrid, donde firmó la paz y renunció a sus pretensiones sobre Italia. La victoria abrió una etapa de consolidación del poder de los Habsburgo en Europa.', fuentes: [0]},
      ],
    },
    en: {
      slug: 'battle-of-pavia', nombre: 'Battle of Pavia', lugar: 'Pavia, Lombardy',
      resumen: 'The imperial army of Charles V annihilated the French before Pavia and captured King Francis I. It was the decisive battle of the Italian wars between the two rulers.',
      secciones: [
        {titulo: 'The siege', texto: 'In late 1524 Francis I of France marched into Lombardy, occupied Milan and laid siege to imperial-held Pavia, some 40 km to the south. Charles V sent a relief army under the marquis of Pescara, which took up a position facing the French across a stream. Three weeks of skirmishing followed.', fuentes: [0]},
        {titulo: 'The battle', texto: 'Pescara made a night march several kilometres to the north, forded the stream and by daybreak threatened the open French left flank. In the fog the French commanders struggled to turn their forces. Francis I charged with his heavy cavalry in front of his own cannon, which could then no longer fire. Spanish arquebusiers took a heavy toll, and the imperial Landsknechts of Georg von Frundsberg surrounded and annihilated the Black Band fighting for France. The king was captured at Mirabello, just north of the walls.', fuentes: [0]},
        {titulo: 'Consequences', texto: 'The French army of 28,000 was virtually destroyed. Francis I was taken to Spain and held for more than a year in Madrid, where he made peace and gave up his claims to Italy. The victory began a period of consolidation of Habsburg power in Europe.', fuentes: [0]},
      ],
    },
  },
  {
    id: 'mohacs-1526', fecha: 'key643-mohacs-1526', tipo: 'batalla', anioAtlas: 1526,
    personas: ['LUIS2HUN', 'SULEIMAN1OSM'],
    territorios: ['Hungría', 'Imperio otomano', 'Transilvania'],
    fuentes: [{titulo: `${BRITANNICA} · Battle of Mohács`, url: 'https://www.britannica.com/event/Battle-of-Mohacs', localizador: 'Belgrado (1521), paso del Drava, ejércitos y artillería, desarrollo de la batalla, muerte de Luis II, Buda y consecuencias; bajas.', localizadorEn: 'Belgrade (1521), crossing of the Drava, armies and artillery, course of the battle, death of Louis II, Buda and consequences; losses.'}],
    es: {
      slug: 'batalla-de-mohacs', nombre: 'Batalla de Mohács', lugar: 'Llanura de Mohács, junto al Danubio',
      resumen: 'Solimán el Magnífico destruyó al ejército húngaro y el rey Luis II murió en la huida. Hungría dejó de existir como reino independiente y unido.',
      secciones: [
        {titulo: 'Antecedentes', texto: 'Para avanzar hacia el corazón de Europa, Solimán I tenía que conquistar Hungría; el primer paso fue la toma de Belgrado en 1521. Los húngaros sabían que llegaría el ataque, pero no obtuvieron ayuda de otras potencias cristianas, tenían poco apoyo en el campo tras sofocar una revuelta campesina y su nobleza estaba dividida: muchos no obedecían las órdenes del rey Luis II, de veinte años.', fuentes: [0]},
        {titulo: 'La batalla', texto: 'Solimán cruzó el Drava sin oposición por un puente de barcas. Luis II lo esperó en la llanura pantanosa de Mohács y, en vez de aguardar 15 000 hombres de refuerzo, ordenó atacar. La carga de los caballeros húngaros hizo daño a la vanguardia otomana, pero los jenízaros, armados con arcabuces, los rechazaron, y unos 300 cañones otomanos, frente a 50 húngaros, los diezmaron; la caballería ligera los envolvió. El ejército húngaro fue aniquilado. El rey murió al caer del caballo en la huida (otra versión dice que se ahogó al vadear el río Csele).', fuentes: [0]},
        {titulo: 'Consecuencias', texto: 'Solimán entró en Buda el 10 de septiembre y se retiró llevándose más de 100 000 cautivos. Una larga guerra civil (1526–1538) terminó con los dos tercios centrales y meridionales de Hungría incorporados al Imperio otomano (1547) y con Transilvania como principado autónomo bajo soberanía otomana. Britannica estima 2000 bajas otomanas de 60 000 hombres y 18 000 húngaras de 35 000.', fuentes: [0]},
      ],
    },
    en: {
      slug: 'battle-of-mohacs', nombre: 'Battle of Mohács', lugar: 'Plain of Mohács, by the Danube',
      resumen: 'Suleiman the Magnificent destroyed the Hungarian army and King Louis II died in the flight. Hungary ceased to exist as an independent, united kingdom.',
      secciones: [
        {titulo: 'Background', texto: 'To advance into the heart of Europe, Suleiman I had to conquer Hungary; the first step was the capture of Belgrade in 1521. The Hungarians knew the attack was coming but won no help from other Christian powers, had little support in the countryside after crushing a peasant revolt, and their nobility was divided: many refused to obey the twenty-year-old King Louis II.', fuentes: [0]},
        {titulo: 'The battle', texto: 'Suleiman crossed the Drava unopposed on a pontoon bridge. Louis II waited for him on the marshy plain of Mohács and, instead of waiting for 15,000 reinforcements, ordered an attack. The charge of the Hungarian knights hurt the Ottoman vanguard, but the Janissaries, armed with arquebuses, pushed them back, some 300 Ottoman cannon against 50 Hungarian ones tore them apart, and the light cavalry encircled them. The Hungarian army was annihilated. The king was thrown from his horse and killed in the flight (another version holds that he drowned fording the Csele).', fuentes: [0]},
        {titulo: 'Consequences', texto: 'Suleiman entered Buda on 10 September and withdrew with more than 100,000 captives. A long civil war (1526–38) ended with the central and southern two-thirds of Hungary incorporated into the Ottoman Empire (1547) and Transylvania an autonomous principality under Ottoman suzerainty. Britannica puts the losses at 2,000 of 60,000 Ottomans and 18,000 of 35,000 Hungarians.', fuentes: [0]},
      ],
    },
  },
  {
    id: 'lepanto-1571', fecha: 'key643-lepanto', tipo: 'batalla', anioAtlas: 1571,
    personas: ['DONJUANAUST', 'SELIM2OSM', 'PAPA_PIO5', 'FEL2ESP', 'AGOSTINOBARBARIGO', 'SEBASTIANOVENIER', 'CERVANTES'],
    territorios: ['Venecia', 'España', 'Estados Pontificios', 'Imperio otomano', 'Chipre'],
    fuentes: [{titulo: `${BRITANNICA} · Battle of Lepanto`, url: 'https://www.britannica.com/event/Battle-of-Lepanto', localizador: 'Guerra de Chipre, Liga Santa, flotas y escuadras, desarrollo del combate, bajas y botín.', localizadorEn: 'The war for Cyprus, the Holy League, fleets and squadrons, course of the fighting, losses and prizes.'}],
    es: {
      slug: 'batalla-de-lepanto', nombre: 'Batalla de Lepanto', lugar: 'Golfo de Patras, frente a Lepanto (Naupacto), en Grecia',
      resumen: 'La flota de la Liga Santa, mandada por Juan de Austria, derrotó a la otomana en la mayor batalla de galeras de la historia. Fue la primera gran victoria naval cristiana sobre los turcos.',
      secciones: [
        {titulo: 'La Liga Santa', texto: 'Selim II quería la isla veneciana de Chipre y la invadió en 1570, cuando Venecia se negó a cederla. Venecia pidió ayuda a Pío V, que buscaba desde 1566 una alianza de Estados católicos. Las negociaciones se alargaron: Venecia quería salvar Chipre, Felipe II quería Argel y Túnez, y todos discutían aportaciones y recompensas. Los turcos tomaron Nicosia el 9 de septiembre de 1570 y sitiaron Famagusta. Hasta el 25 de mayo de 1571 el papa no logró la alianza de España y Venecia, con Juan de Austria, hermanastro de Felipe II, como capitán general.', fuentes: [0]},
        {titulo: 'La batalla', texto: 'La flota aliada se reunió en Mesina y zarpó hacia Corfú, donde supo que Famagusta había caído y que la escuadra turca estaba en el golfo de Patras. Llevaba 6 galeazas venecianas y 207 galeras con 30 000 soldados. Juan de Austria mandaba el centro; Agostino Barbarigo, la izquierda; Giovanni Andrea Doria, la derecha, y Álvaro de Bazán, la reserva. La batalla se decidió en el centro y en la izquierda, con el apoyo de los venecianos de Sebastiano Venier: la capitana turca embistió a la Real de Juan de Austria y, tras horas de lucha, el centro otomano se hundió con la muerte de Alí Bajá. Barbarigo murió de un flechazo en el ojo. Uluch Alí abrió una brecha en el ala de Doria, pero la reserva de Santa Cruz evitó el desastre.', fuentes: [0]},
        {titulo: 'Consecuencias', texto: 'Hubo unos 8000 muertos en cada bando. Los aliados capturaron 117 galeras, hundieron o quemaron unas 50 y liberaron a unos 15 000 cautivos cristianos; perdieron 12 galeras y tuvieron unos 8000 heridos, entre ellos Miguel de Cervantes. Fue el último gran combate de barcos de remo.', fuentes: [0]},
      ],
    },
    en: {
      slug: 'battle-of-lepanto', nombre: 'Battle of Lepanto', lugar: 'Gulf of Patras, off Lepanto (Nafpaktos), Greece',
      resumen: 'The fleet of the Holy League, commanded by John of Austria, defeated the Ottoman fleet in the greatest galley battle in history. It was the first great Christian naval victory over the Turks.',
      secciones: [
        {titulo: 'The Holy League', texto: 'Selim II wanted the Venetian island of Cyprus and invaded it in 1570, when Venice refused to cede it. Venice appealed to Pius V, who since 1566 had sought an alliance of Catholic states. The negotiations dragged on: Venice wished to save Cyprus, Philip II wanted Algiers and Tunis, and all argued over contributions and rewards. The Turks took Nicosia on 9 September 1570 and besieged Famagusta. Not until 25 May 1571 did the pope bring Spain and Venice into alliance, with Philip II’s half-brother John of Austria as commander-in-chief.', fuentes: [0]},
        {titulo: 'The battle', texto: 'The allied fleet assembled at Messina and sailed for Corfu, where it learned that Famagusta had fallen and that the Turkish fleet lay in the Gulf of Patras. It had 6 Venetian galleasses and 207 galleys carrying 30,000 soldiers. John of Austria commanded the centre; Agostino Barbarigo the left; Giovanni Andrea Doria the right; and Álvaro de Bazán the reserve. The battle was decided in the centre and on the left, with the support of Sebastiano Venier’s Venetians: the Turkish flagship rammed John of Austria’s Real and, after hours of fighting, the Ottoman centre collapsed when Ali Pasha was killed. Barbarigo died of an arrow in the eye. Uluch Ali broke through a gap on Doria’s wing, but Santa Cruz’s reserve averted disaster.', fuentes: [0]},
        {titulo: 'Consequences', texto: 'About 8,000 men died on each side. The allies captured 117 galleys, sank or burned some 50 and freed about 15,000 enslaved Christians; they lost 12 galleys and had some 8,000 wounded, Miguel de Cervantes among them. It was the last great battle of oared ships.', fuentes: [0]},
      ],
    },
  },
  {
    id: 'montana-blanca-1620', fecha: 'key643-montana-blanca-1620', tipo: 'batalla', anioAtlas: 1620,
    personas: ['FERN2EMP', 'FED5PALBOH', 'PAPA_PAULO5', 'PAPA_GREGORIO15'],
    territorios: ['Bohemia', 'Palatinado', 'Sacro Imperio', 'Moravia'],
    fuentes: [{titulo: `${BRITANNICA} · Battle of White Mountain`, url: 'https://www.britannica.com/event/Battle-of-White-Mountain', localizador: 'Rebelión bohemia, Federico V, Tilly y Cristián de Anhalt, batalla, represión de Fernando II y celebraciones católicas.', localizadorEn: 'The Bohemian revolt, Frederick V, Tilly and Christian of Anhalt, the battle, Ferdinand II’s repression and Catholic celebrations.'}],
    es: {
      slug: 'batalla-de-la-montana-blanca', nombre: 'Batalla de la Montaña Blanca', lugar: 'Bílá hora, una meseta a 13 km al oeste de Praga',
      resumen: 'La primera gran victoria católica de la guerra de los Treinta Años acabó en una hora con la rebelión de Bohemia. Fernando II suprimió después el gobierno constitucional del reino.',
      secciones: [
        {titulo: 'La rebelión de Bohemia', texto: 'El ejército de los rebeldes bohemios logró éxitos al principio, sobre todo después de que Federico V, elector palatino, aceptara la corona de Bohemia que le ofrecían. En 1620, las fuerzas de la Liga Católica y del emperador Fernando II, al mando del conde de Tilly, los fueron empujando hacia Praga. Cristián de Anhalt, consejero y comandante de Federico, decidió resistir en la Montaña Blanca, confiando en que no se atreverían a atacar en invierno.', fuentes: [0]},
        {titulo: 'La batalla', texto: 'Se equivocó: en solo una hora las tropas de Tilly, entre las que servía el joven René Descartes, deshicieron a las de Anhalt. Praga cayó enseguida, y tras ella el resto de los territorios sublevados. Un enviado inglés escribió que las bajas no habían sido muy desiguales, pero que la pérdida de los cañones, el bagaje y la reputación daba a los imperiales Bohemia por conquista.', fuentes: [0]},
        {titulo: 'Consecuencias', texto: 'Fernando II hizo juzgar y ejecutar a los cabecillas, confiscó las tierras de sus partidarios, expulsó a los protestantes y abolió la constitución; la «constitución renovada» de 1627 creó un gobierno autoritario que duró hasta 1918. Impuso medidas parecidas en Austria, Moravia, Silesia y Lusacia. En Roma, Paulo V murió mientras encabezaba una procesión de acción de gracias, y su sucesor, Gregorio XV, dedicó a la victoria la iglesia de Santa María de la Victoria.', fuentes: [0]},
      ],
    },
    en: {
      slug: 'battle-of-white-mountain', nombre: 'Battle of White Mountain', lugar: 'Bílá hora, a plateau 13 km west of Prague',
      resumen: 'The first great Catholic victory of the Thirty Years’ War ended the Bohemian revolt in an hour. Ferdinand II then abolished constitutional rule in the kingdom.',
      secciones: [
        {titulo: 'The Bohemian revolt', texto: 'The army of the Bohemian rebels had early successes, above all after Frederick V, elector Palatine, accepted the Bohemian crown they offered him. In 1620 the forces of the Catholic League and of Emperor Ferdinand II, under Count Tilly, drove them back towards Prague. Christian of Anhalt, Frederick’s adviser and commander, decided to make a stand on White Mountain, trusting that his opponents would not dare to attack in winter.', fuentes: [0]},
        {titulo: 'The battle', texto: 'He was wrong: in just one hour Tilly’s troops, among whom served the young René Descartes, routed Anhalt’s men. Prague fell at once, followed by the rest of the lands in revolt. An English envoy wrote that the losses had not been very unequal, but that the loss of cannon, baggage and reputation gave the imperialists Bohemia by conquest.', fuentes: [0]},
        {titulo: 'Consequences', texto: 'Ferdinand II had the rebel leaders tried and executed, confiscated the lands of their supporters, expelled the Protestants and abolished the constitution; the “renewed constitution” of 1627 created an authoritarian government that lasted until 1918. He imposed similar measures on Austria, Moravia, Silesia and Lusatia. In Rome, Paul V died while leading a thanksgiving procession, and his successor, Gregory XV, dedicated the church of Santa Maria della Vittoria to the victory.', fuentes: [0]},
      ],
    },
  },
  {
    id: 'viena-1683', fecha: 'key643-viena-1683', tipo: 'batalla', anioAtlas: 1683,
    personas: ['JUAN3SOBIESKI', 'LEOP1HRE', 'CHARLES5LOR', 'KARAMUSTAFA', 'IMRETHOKOLY', 'PAPA_INOCENCIO11', 'LUIS14FRA'],
    territorios: ['Austria', 'Polonia-Lituania', 'Sacro Imperio', 'Imperio otomano', 'Hungría'],
    fuentes: [{titulo: `${BRITANNICA} · Siege of Vienna`, url: 'https://www.britannica.com/event/Siege-of-Vienna-1683', localizador: 'Asedio del 17 de julio al 12 de septiembre de 1683, Thököly y Kara Mustafa, ejército de socorro, batalla del 12 de septiembre y botín.', localizadorEn: 'Siege of 17 July–12 September 1683, Thököly and Kara Mustafa, the relief army, the battle of 12 September and the booty.'}],
    es: {
      slug: 'socorro-de-viena', nombre: 'Socorro de Viena', lugar: 'Viena y el Kahlenberg, en las colinas al norte de la ciudad',
      resumen: 'Un ejército cristiano mandado por Juan III Sobieski y Carlos de Lorena levantó el asedio otomano de Viena. Fue el principio del fin del dominio otomano en Europa oriental.',
      secciones: [
        {titulo: 'El asedio', texto: 'El jefe de los calvinistas húngaros, Imre Thököly, pidió al gran visir Kara Mustafá que atacara la capital de los Habsburgo. Con el apoyo tácito del ejército húngaro, 150 000 soldados otomanos sitiaron Viena desde el 17 de julio de 1683, tomaron las fortificaciones exteriores y empezaron a excavar minas bajo las murallas interiores. El emperador Leopoldo I huyó de la ciudad.', fuentes: [0]},
        {titulo: 'El ejército de socorro', texto: 'El papa Inocencio XI intentó en vano que Luis XIV ayudara a Leopoldo, y se volvió hacia Polonia con un gran subsidio. Sobieski, aliado del emperador desde ese mismo año, dudaba, hasta que el papa convenció a Carlos de Lorena de unir un ejército con los electores de Sajonia y Baviera y treinta príncipes alemanes. Los 80 000 hombres del ejército de socorro se desplegaron en lo alto de las colinas de Viena.', fuentes: [0]},
        {titulo: 'La batalla del 12 de septiembre', texto: 'Esa mañana atacaron las tropas de Lorena y de Sobieski. Los otomanos estaban más cerca de tomar Viena que en 1529, pero tras quince horas de lucha fueron expulsados de sus trincheras. La tienda roja del gran visir voló por los aires; él escapó, mientras miles de sus hombres morían o caían prisioneros. Según los informes, vencedores y vieneses tardaron una semana en recoger el botín del campamento otomano.', fuentes: [0]},
      ],
    },
    en: {
      slug: 'relief-of-vienna', nombre: 'Relief of Vienna', lugar: 'Vienna and the Kahlenberg, in the hills north of the city',
      resumen: 'A Christian army led by John III Sobieski and Charles of Lorraine raised the Ottoman siege of Vienna. It marked the beginning of the end of Ottoman dominance in eastern Europe.',
      secciones: [
        {titulo: 'The siege', texto: 'The leader of the Hungarian Calvinists, Imre Thököly, urged the grand vizier Kara Mustafa to attack the Habsburg capital. With the tacit support of the Hungarian army, 150,000 Ottoman troops besieged Vienna from 17 July 1683, took the outer fortifications and began to tunnel towards the inner walls. Emperor Leopold I fled the city.', fuentes: [0]},
        {titulo: 'The relief army', texto: 'Pope Innocent XI tried in vain to persuade Louis XIV to help Leopold, and turned to Poland with a large subsidy. Sobieski, the emperor’s ally since earlier that year, hesitated until the pope persuaded Charles of Lorraine to join an army with the electors of Saxony and Bavaria and thirty German princes. The 80,000 men of the relief army formed along the top of the Vienna hills.', fuentes: [0]},
        {titulo: 'The battle of 12 September', texto: 'That morning the forces of Lorraine and Sobieski attacked. The Ottomans had come closer to taking Vienna than in 1529, but after fifteen hours of fighting they were driven from their trenches. The grand vizier’s red tent was blown up; he escaped, while thousands of his men were killed or captured. Reports said that it took the victors and the Viennese a week to collect the booty from the Ottoman camp.', fuentes: [0]},
      ],
    },
  },
  {
    id: 'bastilla-1789', fecha: 'key643-revolucion-francesa-1789', tipo: 'revuelta', anioAtlas: 1789,
    personas: ['LUIS16FRA'],
    territorios: ['Francia'],
    fuentes: [{titulo: `${BRITANNICA} · Storming of the Bastille`, url: 'https://www.britannica.com/event/Storming-of-the-Bastille', localizador: 'Causas, estado de la fortaleza y sus siete presos, guarnición, asalto del 14 de julio, rendición y bajas.', localizadorEn: 'Causes, the state of the fortress and its seven prisoners, the garrison, the assault of 14 July, the surrender and casualties.'}],
    es: {
      slug: 'toma-de-la-bastilla', nombre: 'Toma de la Bastilla', lugar: 'La Bastilla, en el barrio parisino de Saint-Antoine',
      resumen: 'Una multitud de parisinos asaltó la vieja fortaleza-prisión de la Bastilla por miedo a que Luis XVI disolviera la Asamblea Nacional. Su aniversario es hoy la fiesta nacional de Francia.',
      secciones: [
        {titulo: 'Una prisión casi vacía', texto: 'La Bastilla, fortaleza usada como prisión de Estado desde 1659, era para muchos franceses el símbolo de la crueldad de la monarquía, aunque sus horrores estaban muy exagerados. El 14 de julio de 1789 solo tenía siete presos: cuatro falsificadores, dos enfermos mentales y un conde encerrado a petición de su familia. La guardaban 82 inválidos, veteranos ya no aptos para campaña, y 32 soldados suizos llegados como refuerzo; desde los disturbios del 12 de julio custodiaba también 250 barriles de pólvora.', fuentes: [0]},
        {titulo: 'El asalto', texto: 'Novecientos parisinos se reunieron aquella mañana ante la fortaleza para hacerse con la pólvora y los cañones. El gobernador, Bernard-René Jordan de Launay, se negó a rendirse sin órdenes, aunque retiró los cañones de las murallas. Poco después dos hombres treparon el muro exterior y cortaron las cadenas de un puente levadizo; cuando la multitud entró en el patio, los soldados dispararon y empezó el combate. Hacia las 15.30 se unieron compañías de la Guardia Francesa con dos cañones. De Launay pensó en volar la pólvora, pero sus oficiales lo disuadieron y bajó el segundo puente.', fuentes: [0]},
        {titulo: 'Consecuencias', texto: 'Los asaltantes liberaron a los siete presos, tomaron la pólvora y desarmaron a la guarnición. Se calcula que murieron 98 atacantes y un inválido; después fueron linchados tres inválidos y dos guardias suizos, y murieron los tres oficiales de De Launay, que fue llevado ante el Ayuntamiento. Como victoria del pueblo de París sobre un símbolo del poder coercitivo del rey, la toma se convirtió enseguida en emblema de la Revolución.', fuentes: [0]},
      ],
    },
    en: {
      slug: 'storming-of-the-bastille', nombre: 'Storming of the Bastille', lugar: 'The Bastille, in the Saint-Antoine quarter of Paris',
      resumen: 'A crowd of Parisians stormed the old fortress-prison of the Bastille, fearing that Louis XVI would dissolve the National Assembly. Its anniversary is now France’s national holiday.',
      secciones: [
        {titulo: 'A nearly empty prison', texto: 'The Bastille, a fortress used as a state prison since 1659, stood in many French minds for the cruelty of the monarchy, though its horrors were greatly exaggerated. On 14 July 1789 it held only seven prisoners: four counterfeiters, two mentally ill men and a count confined at his family’s request. It was guarded by 82 invalides, veterans no longer fit for the field, and 32 Swiss soldiers sent as reinforcements; since the riots of 12 July it also held 250 barrels of gunpowder.', fuentes: [0]},
        {titulo: 'The assault', texto: 'Nine hundred Parisians gathered before the fortress that morning to seize its gunpowder and cannon. The governor, Bernard-René Jordan de Launay, refused to surrender without orders, though he removed the cannon from the walls. Soon after, two men scaled the outer wall and cut the chains of a drawbridge; when the crowd surged into the yard, the soldiers fired and the fighting began. At about 3.30 pm companies of the French Guard joined with two cannon. De Launay thought of blowing up the powder, but his officers talked him out of it and he lowered the second bridge.', fuentes: [0]},
        {titulo: 'Consequences', texto: 'The attackers freed the seven prisoners, seized the gunpowder and disarmed the garrison. An estimated 98 attackers and one invalide died; three invalides and two Swiss guards were lynched afterwards, de Launay’s three officers were killed, and the governor was marched to the Hôtel de Ville. As a victory of the people of Paris over a symbol of the king’s coercive power, the storming soon became an emblem of the Revolution.', fuentes: [0]},
      ],
    },
  },
  {
    id: 'austerlitz-1805', fecha: 'key706-austerlitz-1805', tipo: 'batalla', anioAtlas: 1805,
    personas: ['NAPOLEON1', 'ALEXANDER1RUS', 'FRAN2HRE'],
    territorios: ['Francia', 'Austria', 'Rusia', 'Moravia'],
    fuentes: [{titulo: `${BRITANNICA} · Battle of Austerlitz`, url: 'https://www.britannica.com/event/Battle-of-Austerlitz', localizador: 'Tercera Coalición, Trafalgar, campaña de Ulm, plan aliado sobre los altos de Pratzen, ejércitos y tratado de Presburgo.', localizadorEn: 'The Third Coalition, Trafalgar, the Ulm campaign, the allied plan over the Pratzen Heights, the armies and the Treaty of Pressburg.'}],
    es: {
      slug: 'batalla-de-austerlitz', nombre: 'Batalla de Austerlitz', lugar: 'Austerlitz (hoy Slavkov u Brna), en Moravia',
      resumen: 'Napoleón derrotó a los ejércitos de Rusia y Austria en una de sus mayores victorias. Austria tuvo que firmar la paz de Presburgo y Prusia quedó por el momento fuera de la alianza contra Francia.',
      secciones: [
        {titulo: 'La Tercera Coalición', texto: 'Desde 1803 Napoleón preparaba la invasión de Gran Bretaña, que a su vez formó una coalición continental con Austria, Rusia, Suecia y Nápoles. El 24 de julio de 1805 Napoleón ordenó a la Grande Armée marchar de Boulogne al Danubio, y el 21 de octubre la flota francoespañola fue destruida frente al cabo Trafalgar. En tierra la campaña le fue favorable: el ejército austriaco de Karl Mack capituló en Ulm el 20 de octubre.', fuentes: [0]},
        {titulo: 'La batalla', texto: 'El zar Alejandro I y el emperador Francisco de Austria decidieron dar batalla en Moravia. El plan aliado era atacar la derecha de Napoleón para cortarle el camino de Viena, con cuatro columnas que cruzarían por detrás y por el extremo sur de los altos de Pratzen; cuanto más penetraran, más se abriría el hueco en su centro. El plan descansaba en informaciones erróneas. Los 68 000 hombres de Napoleón vencieron a casi 90 000 rusos y austriacos, nominalmente al mando de Mijaíl Kutúzov.', fuentes: [0]},
        {titulo: 'Consecuencias', texto: 'Austria tuvo que hacer la paz con Francia en el tratado de Presburgo, y Prusia quedó por el momento fuera de la alianza contra Francia.', fuentes: [0]},
      ],
    },
    en: {
      slug: 'battle-of-austerlitz', nombre: 'Battle of Austerlitz', lugar: 'Austerlitz (now Slavkov u Brna), Moravia',
      resumen: 'Napoleon defeated the armies of Russia and Austria in one of his greatest victories. Austria had to sign the Peace of Pressburg, and Prussia stayed out of the alliance against France for the time being.',
      secciones: [
        {titulo: 'The Third Coalition', texto: 'From 1803 Napoleon prepared to invade Britain, which in turn formed a continental coalition with Austria, Russia, Sweden and Naples. On 24 July 1805 Napoleon ordered the Grande Armée from Boulogne to the Danube, and on 21 October the Franco-Spanish fleet was destroyed off Cape Trafalgar. On land the campaign went his way: Karl Mack’s Austrian army capitulated at Ulm on 20 October.', fuentes: [0]},
        {titulo: 'The battle', texto: 'Tsar Alexander I and Emperor Francis of Austria decided to give battle in Moravia. The allied plan was to attack Napoleon’s right and cut him off from Vienna, with four columns crossing behind and over the southern end of the Pratzen Heights; the further they went, the wider the gap would open in their centre. The plan rested on faulty information. Napoleon’s 68,000 men defeated almost 90,000 Russians and Austrians nominally under Mikhail Kutuzov.', fuentes: [0]},
        {titulo: 'Consequences', texto: 'Austria had to make peace with France in the Treaty of Pressburg, and Prussia was kept for the time being out of the alliance against France.', fuentes: [0]},
      ],
    },
  },
  {
    id: 'waterloo-1815', fecha: 'key706-waterloo-1815', tipo: 'batalla', anioAtlas: 1815,
    personas: ['NAPOLEON1', 'LUIS18FRA'],
    territorios: ['Francia', 'Países Bajos', 'Prusia', 'Reino Unido'],
    fuentes: [{titulo: `${BRITANNICA} · Battle of Waterloo`, url: 'https://www.britannica.com/event/Battle-of-Waterloo', localizador: 'Cien Días, regreso de Elba, alianza del 25 de marzo, ejércitos de Napoleón, Wellington y Blücher, lugar de la batalla.', localizadorEn: 'The Hundred Days, the return from Elba, the alliance of 25 March, the armies of Napoleon, Wellington and Blücher, the site of the battle.'},
      {titulo: 'Treccani · Enciclopedia Italiana · Waterloo', url: 'https://www.treccani.it/enciclopedia/waterloo_(Enciclopedia-Italiana)/', localizador: 'Battaglia di Waterloo: Ligny, Quatre-Bras, Grouchy, Ney y la retirada a Mont-Saint-Jean.', localizadorEn: 'Battaglia di Waterloo: Ligny, Quatre-Bras, Grouchy, Ney and the withdrawal to Mont-Saint-Jean.'},
      {titulo: 'Treccani · Dizionario di Storia · Waterloo, battaglia di', url: 'https://www.treccani.it/enciclopedia/battaglia-di-waterloo_(Dizionario-di-Storia)/', localizador: 'Horario de la batalla, llegada de Bülow y Blücher, retirada francesa y pérdidas.', localizadorEn: 'Timings of the battle, arrival of Bülow and Blücher, the French retreat and losses.'}],
    es: {
      slug: 'batalla-de-waterloo', nombre: 'Batalla de Waterloo', lugar: 'Unos 5 km al sur de Waterloo, cerca de Bruselas',
      resumen: 'La derrota definitiva de Napoleón, frente al ejército aliado de Wellington y los prusianos de Blücher, puso fin a veintitrés años de guerras entre Francia y las demás potencias.',
      secciones: [
        {titulo: 'Los Cien Días', texto: 'Desterrado en la isla de Elba desde mayo de 1814, Napoleón desembarcó cerca de Cannes el 1 de marzo de 1815 con mil hombres. Luis XVIII huyó del país y Napoleón entró en París el 20 de marzo. El 25 de marzo Gran Bretaña, Prusia, Austria y Rusia se comprometieron a mantener 150 000 hombres cada una en campaña hasta derrocarlo. Napoleón decidió atacar a Wellington y a Blücher en los Países Bajos meridionales antes de que llegaran austriacos y rusos.', fuentes: [0]},
        {titulo: 'Ligny y Quatre-Bras', texto: 'Napoleón encontró separados en el sur de Bélgica a los ejércitos de Wellington y de Blücher, y se propuso batirlos uno tras otro. El 16 de junio su ala derecha, al mando de Grouchy, venció a los prusianos en Ligny, pero perdió el contacto con ellos. Ney no tomó Quatre-Bras con el empuje que esperaba el emperador, y el día 17 Wellington se retiró a Mont-Saint-Jean, más cerca de Bruselas y de los prusianos.', fuentes: [1]},
        {titulo: 'La batalla', texto: 'Se libró en los Cien Días, a unos 5 km al sur del pueblo de Waterloo, entre los 72 000 hombres de Napoleón y el ejército aliado del duque de Wellington, de 68 000 (británicos, neerlandeses, belgas y alemanes), junto con unos 45 000 prusianos del grueso de Gebhard Leberecht von Blücher. Fue la última derrota de Napoleón.', fuentes: [0]},
        {titulo: 'La llegada de los prusianos', texto: 'El ataque francés empezó hacia el mediodía del 18 de junio. A primera hora de la tarde apareció por el este el cuerpo prusiano de Bülow, que no había combatido en Ligny. Después llegó la vanguardia de Blücher, y hacia las siete de la tarde el propio Blücher con el grueso de su ejército. Amenazados de cerco, los franceses se retiraron en desorden, pese a la resistencia de la vieja guardia de Cambronne.', fuentes: [1, 2]},
      ],
    },
    en: {
      slug: 'battle-of-waterloo', nombre: 'Battle of Waterloo', lugar: 'Some 5 km south of Waterloo, near Brussels',
      resumen: 'Napoleon’s final defeat, at the hands of Wellington’s allied army and Blücher’s Prussians, ended twenty-three years of war between France and the other powers.',
      secciones: [
        {titulo: 'The Hundred Days', texto: 'Exiled to the island of Elba since May 1814, Napoleon landed near Cannes on 1 March 1815 with a thousand men. Louis XVIII fled the country and Napoleon entered Paris on 20 March. On 25 March Britain, Prussia, Austria and Russia each pledged to keep 150,000 men in the field until he was overthrown. Napoleon decided to attack Wellington and Blücher in the southern Netherlands before the Austrians and Russians could arrive.', fuentes: [0]},
        {titulo: 'Ligny and Quatre-Bras', texto: 'Napoleon found Wellington’s and Blücher’s armies separated in southern Belgium and set out to beat them one after the other. On 16 June his right wing, under Grouchy, defeated the Prussians at Ligny but lost contact with them. Ney failed to take Quatre-Bras with the drive the emperor expected, and on the 17th Wellington fell back to Mont-Saint-Jean, closer to Brussels and to the Prussians.', fuentes: [1]},
        {titulo: 'The battle', texto: 'It was fought during the Hundred Days, some 5 km south of the village of Waterloo, between Napoleon’s 72,000 men and the duke of Wellington’s allied army of 68,000 (British, Dutch, Belgian and German), together with some 45,000 Prussians of the main force of Gebhard Leberecht von Blücher. It was Napoleon’s final defeat.', fuentes: [0]},
        {titulo: 'The arrival of the Prussians', texto: 'The French attack began towards midday on 18 June. In the early afternoon Bülow’s Prussian corps, which had not fought at Ligny, appeared to the east. Blücher’s vanguard followed later, and at about seven in the evening Blücher himself arrived with the main body. Threatened with encirclement, the French fell back in disorder, despite the resistance of Cambronne’s Old Guard.', fuentes: [1, 2]},
      ],
    },
  },
];
