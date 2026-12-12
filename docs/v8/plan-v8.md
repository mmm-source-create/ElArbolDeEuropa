# V8 · Enlaces dentro de los textos y páginas de acontecimientos

Plan de entregas acordado con Manuel el 11 de diciembre de 2026. Base: 7.18.0.

La V8 convierte el Atlas en una red de páginas que se citan entre sí, como una enciclopedia: las biografías
enlazan a las personas que nombran, y los acontecimientos importantes (batallas, tratados, coronaciones,
concilios…) tienen página propia con fecha, explicación, fuentes, imágenes libres y enlaces a personas, casas
y territorios del árbol. Esas páginas se enlazan desde las historias, las biografías y las líneas temporales.

Fuera de la V8 (otro hilo, en paralelo): `llms.txt`, JSON-LD general del sitio y textos de presentación para
buscadores e IA. Tampoco se tocan Oldemburgo ni Luxemburgo.

## Criterios

- **Enlaces solo por nombre y solo la primera mención** de cada persona o acontecimiento en un texto; nunca
  «el papa», «el emperador» ni las repeticiones (es también la práctica que recomienda Google para los enlaces
  internos: <https://developers.google.com/search/docs/crawling-indexing/links-crawlable>).
- **Nada cableado por ID.** Los nombres salen de los datos (nombre, variantes registradas y forma corta del
  nombre de reinado). Un nombre que comparten varias personas se enlaza solo si el propio texto lo resuelve:
  un pariente del biografiado, o el único homónimo vivo en su época. Ante la duda, no se enlaza.
- **Cada página de acontecimiento, completa en español e inglés en la misma entrega**, con la fecha en el
  calendario de su fuente (`AGENTS.md`), un pasaje citado para cada dato y créditos de imagen con licencia.
- **Ninguna fecha sin fuente.** Las fechas se reutilizan del modelo de fechas históricas
  (`src/data/datedEvents*.json`) o se añaden a él con su pasaje.

## Entregas

| Versión | Contenido | Estado |
|---|---|---|
| 8.0.0 | **Enlaces dentro de las biografías.** Motor de datos (`src/domain/people/biographyLinks.js`) para las fichas en español y en inglés; cada ficha guarda sus enlaces (`enlacesBio`) y la página los pinta en la primera mención. Generaliza el piloto de Federico II. | Hecha (PR #233) |
| 8.1.0 | **Páginas de acontecimientos.** Modelo de datos (`src/content/eventos/`), rutas `/es/evento/<slug>` y `/en/event/<slug>`, índice `/es/eventos` y `/en/events`, mapa del sitio propio y primer lote de 14 acontecimientos con fuentes. Cada página: fecha y calendario, lugar, explicación, protagonistas, casas y territorios, historias relacionadas, «ver en el mapa» y fuentes. | Hecha |
| 8.2.0 | **Los acontecimientos, enlazados desde todo el sitio.** Primera mención en biografías, historias y otras páginas de acontecimientos; bloque «Acontecimientos» en las fichas de sus protagonistas; enlaces desde «Hoy en la Historia» y la cronología del Atlas. Las casas y territorios pasan a la 8.4.0, y el laboratorio, a cuando haya páginas de sus capítulos (Borgoña, 1363–1482: Grandson, Morat, Nancy). | Hecha |
| 8.3.1 | **Imágenes y segundo lote.** Cuadros, miniaturas y grabados de dominio público o con licencia libre (Wikimedia Commons) con autor, fecha y licencia; 34 acontecimientos (20 nuevos y los 14 anteriores ilustrados), 68 páginas ES/EN. | Preparada para revisión; merge de Manuel |
| 8.4.0 | **Enlaces en los textos de casas y territorios** y tercer lote, hasta unos 50 acontecimientos. | Pendiente |

Cada versión sigue el flujo habitual (versión en `package.json`, `docs/releases/<versión>.md`, `NEXT_UPDATES`,
README y base de regresión) y se fusiona en `main` con la confirmación de Manuel.

La numeración 8.3.0 se utilizó para la ampliación familiar ya fusionada en la PR #238. La etapa de imágenes y segundo lote se entrega como **8.3.1**.

**Fuentes para personajes hispanos:** desde la 8.3.1, [AGENTS.md](../../AGENTS.md) exige priorizar RAH (DB-e / Historia Hispánica), PARES y archivos, museos o investigación académica española pertinente, también al redactar en inglés. Britannica puede ser complementaria. Cada dato sigue necesitando su pasaje concreto; las discrepancias se conservan.

## Primer lote (8.1.0)

Catorce acontecimientos con fecha y fuente en el modelo y protagonistas en el árbol: las Navas de Tolosa (1212),
Bouvines (1214), Crécy (1346), Grunwald (1410), Azincourt (1415), la caída de Constantinopla (1453), Pavía
(1525), Mohács (1526), Lepanto (1571), la Montaña Blanca (1620), el socorro de Viena (1683), la toma de la
Bastilla (1789), Austerlitz (1805) y Waterloo (1815).

## Segundo lote (8.3.1)

Legnano, Muret, Benevento, Tagliacozzo, Courtrai, Poitiers, Kosovo, Nicópolis, Varna, Grandson, Morat, Nancy,
Bosworth, las audiencias de Lutero en Worms, Mühlberg, la Paz de Augsburgo, San Quintín, Poltava, Utrecht y Trafalgar.
Legnano incorpora una nueva fecha con fuente; los otros diecinueve reutilizan el modelo. Se muestran el intervalo
de Worms, las dos fechas discutidas de Muret y la equivalencia juliana/gregoriana de Poltava. Utrecht distingue
los acuerdos de abril de los tratados españoles de julio. Todas las imágenes incluyen autor o atribución,
fecha de la obra, procedencia, licencia y contexto de la representación.

Para el siguiente lote quedan Lützen (1632), Rossbach, Valmy, Marengo, Jena, Wagram y Leipzig. La Paz de
Westfalia y la toma de Granada necesitan antes su fecha con fuente en el modelo.

## Medida

- 8.0.0: número de fichas con enlaces y de enlaces por idioma (en el informe de la versión).
- 8.1.0 en adelante: páginas de acontecimientos publicadas, enlaces entrantes por página y, en Search Console,
  impresiones de las rutas `/es/evento/` y `/en/event/`.
