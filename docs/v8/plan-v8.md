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
| 8.3.1 | **Imágenes y segundo lote.** Cuadros, miniaturas y grabados de dominio público o con licencia libre (Wikimedia Commons) con autor, fecha y licencia; 34 acontecimientos (20 nuevos y los 14 anteriores ilustrados), 68 páginas ES/EN. | Hecha (PR #239) |
| 8.3.2 | Fronteras de Inglaterra y Francia, 1154–1453 (fuera del plan original). | Hecha (PR #240) |
| 8.3.3 | Mapa del Sacro Imperio (fuera del plan original). | Hecha (PR #241) |
| 8.3.4 | **SEO · Arreglos del Site Scan de Bing** (ver «Plan SEO/GEO»). | Hecha (PR #242) |
| 8.3.5 | **SEO · Indexación y coherencia** (ver «Plan SEO/GEO»). | Hecha (PR #243) |
| 8.4.0 | **Enlaces en los textos de casas y territorios** y marcado `Event` en las páginas de acontecimientos. | Hecha (PR #244) |
| 8.4.1 | **Tercer lote**, hasta 50 acontecimientos (16 nuevos con fecha ya en el modelo). | Hecha (PR #245) |
| 8.4.2 | **SEO · Portada y resultados de búsqueda.** Seguimiento en [seguimiento-842.md](seguimiento-842.md). | Hecha (PR #246) |
| 8.5.0 | **Europa por años:** ocho páginas por idioma (`/es/europa/<año>`, `/en/europe/<year>`) y sus índices. | Hecha (PR #247) |
| 8.5.1 | **GEO · Datos verificables y citables:** identificadores de autoridad verificados, fuente y pasaje junto a las fechas clave, autoría y revisión. | Hecha (PR #248) |
| 8.6.0 | **Muchos más enlaces en los textos:** casas y territorios en todos los textos y personas en los capítulos de historias (`generate-enlaces.mjs`). Fuera del plan original. | En revisión |

Cada versión sigue el flujo habitual (versión en `package.json`, `docs/releases/<versión>.md`, `NEXT_UPDATES`,
README y base de regresión) y se fusiona en `main` con la confirmación de Manuel.

La numeración 8.3.0 se utilizó para la ampliación familiar ya fusionada en la PR #238. La etapa de imágenes y segundo lote se entrega como **8.3.1**.

**Fuentes para personajes hispanos:** desde la 8.3.1, [AGENTS.md](../../AGENTS.md) exige priorizar RAH (DB-e / Historia Hispánica), PARES y archivos, museos o investigación académica española pertinente, también al redactar en inglés. Britannica puede ser complementaria. Cada dato sigue necesitando su pasaje concreto; las discrepancias se conservan.

## Plan SEO/GEO (añadido el 12 de diciembre de 2026)

Revisado a partir de un informe externo en PDF y de un segundo análisis que Manuel pidió valorar. Se conserva lo
que encaja con el estado real del sitio y se descarta lo que ya existe o perjudicaría.

**Punto de partida.** Ya están hechos: páginas estáticas (SSG) para personas, casas, territorios, historias,
efemérides, acontecimientos y páginas informativas; sitemaps divididos por tipo; versiones ES/EN enlazadas con
`hreflang`; JSON-LD de persona, `AdministrativeArea`, artículo, `Dataset` y `SearchAction`; enlaces dentro de las
biografías (8.0.0); `llms.txt` y textos de presentación (7.19.0); IndexNow y envíos a Bing. En Search Console, del
12 de noviembre al 9 de diciembre hubo 579 clics (231 los 28 días anteriores) y las impresiones pasaron de 46.829
a 407.950; la bajada del CTR (0,49 % → 0,14 %) se explica sobre todo por esas impresiones nuevas, no por los títulos.

**Qué se conserva.**
- Búsquedas concretas como objetivo: «quién gobernaba X en [año]», «mapa de Europa en [año]», «árbol genealógico
  de [casa]», «gobernantes de [territorio]». Ahí el Atlas aporta algo que Wikipedia no reúne en una página.
- Páginas por año clave (las del selector «Viaja en el tiempo»): es la propuesta con más recorrido.
- Títulos por intención de búsqueda, pero sin pasar de 70 caracteres (Bing).
- Revisar las fichas que salen vacías y las vistas del Atlas con parámetros.

**Qué se descarta o se corrige.**
- `noindex` automático a toda ficha sin gobiernos: una persona sin gobierno puede tener una ficha valiosa. Primero
  se comprueba si faltan datos o si no se conectan (Colonia es el primer caso), y `noindex` solo para páginas sin
  contenido propio.
- Bloquear `?atlas=` en `robots.txt`: los buscadores dejarían de leer la canónica. Se unifican las señales.
- `HistoricalEntity` no es un tipo válido de schema.org; se mantiene `AdministrativeArea`.
- Reescribir biografías con frases pensadas para IA o crear cientos de páginas casi iguales. Google mantiene que
  sus funciones de IA siguen las mismas buenas prácticas y no exigen marcado especial
  (<https://developers.google.com/search/docs/fundamentals/ai-optimization-guide>).

### Entregas SEO/GEO

| Versión | Trabajo | Terminada cuando |
|---|---|---|
| 8.3.4 | **Arreglos del Site Scan de Bing** (1.000 páginas, 488 avisos). Texto alternativo en retratos y logotipo (245 páginas: Bing cuenta `alt=""` como ausente; el contenedor sigue `aria-hidden` para no repetir el nombre a los lectores de pantalla). Títulos de 70 caracteres como máximo (243 páginas): se quita primero el nombre del sitio, luego el descriptor y al final las fechas. Privacidad ES/EN como HTML estático con `<h1>`, y `X-Robots-Tag: noindex` en el Desafío oculto (de las 6 páginas sin `<h1>`, las 4 informativas ya eran estáticas desde la 7.19.0). | Nuevo Site Scan de Bing sin esos avisos. |
| 8.3.5 | **Indexación y coherencia.** Una sola señal en las vistas `?atlas=` (HTML inicial y página cargada con la misma canónica); revisar canónicas, `hreflang` y sitemaps en una muestra ES/EN; investigar las fichas que salen vacías, empezando por Colonia; `noindex` solo para lo que no tenga contenido útil propio, y decidir qué hacer con los días de «Hoy en la Historia» que Google rastrea sin indexar. | HTML inicial y página cargada coherentes; muestra comprobada; referencias de Search Console guardadas para comparar. |
| 8.4.0 | **Completar la V8 (I):** enlaces en los textos de casas y territorios (primera mención de personas y acontecimientos) y marcado `Event` en las páginas de acontecimientos. | Enlaces en ambos idiomas; marcado válido. |
| 8.4.1 | **Completar la V8 (II):** tercer lote hasta 50 acontecimientos, priorizando los que tienen búsquedas: Breitenfeld, Lützen (1632), Rossbach, Valmy, Marengo, Jena, Wagram, Leipzig, toma de Granada, Aljubarrota, Castillon, Marignano, Ceriñola, la Gran Armada, Narva y Almansa (todos con fecha en el modelo). | Textos, imágenes, créditos y fuentes en ambos idiomas; RAH/PARES para los hispanos. |
| 8.4.2 | **Portada y resultados de búsqueda.** Quitar del HTML las copias de los carruseles (ahora triplicadas) y dejar contadores legibles sin animación; revisar títulos y descripciones de unas 30 fichas con muchas impresiones y pocos clics. | Navegación por teclado y móvil correcta; seguimiento de esas 30 páginas. |
| 8.5.0 | **Europa por años.** Páginas para 1250, 1350, 1453, 1500, 1556, 1648, 1714 y 1789 en español y en inglés (16): mapa estático con texto alternativo, contexto, gobernantes enlazados con cifras calculadas para ese año, fuentes y acceso al Atlas. | 16 páginas completas, con fecha de referencia explícita y mapas coherentes. |
| 8.5.1 | **GEO: datos verificables y citables.** Identificadores externos verificados (Wikidata, GND, VIAF) en `sameAs`; pasajes de fuente concretos junto a los datos clave; autoría y fecha de revisión visibles; prioridad RAH (DB-e), PARES y fuentes españolas para personajes hispanos. | Marcado coincidente con lo visible; datos importantes con su pasaje. |

La promoción (directorios, Reddit, docentes) sigue en paralelo y no espera a estas entregas.

### Medida

- A los 28 y 56 días de cada entrega, en Search Console: clics, impresiones y CTR separados por idioma (`/es/`,
  `/en/`) y tipo de página (persona, casa, territorio, historia, acontecimiento, día, año), y consultas nuevas.
- Bing: un Site Scan tras la 8.3.4 y otro tras la 8.4.2; páginas indexadas por URL (`GetUrlInfo`).
- El objetivo son visitas a contenido útil y documentado; el número de URL indexadas es una medida secundaria.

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

La 8.4.1 añade dieciséis más (Aljubarrota, Castillon, la toma de Granada, Ceriñola, Marignano, Gravelinas, Breitenfeld,
Lützen, Narva, Almansa, Rossbach, Valmy, Marengo, Jena y Auerstedt, Wagram y Leipzig) hasta llegar a 50. La toma de Granada
usa la fecha de PARES ya registrada (entrega de la Alhambra, 2 de enero de 1492). La Paz de Westfalia sigue pendiente de una
fecha con fuente en el modelo.

## Medida

- 8.0.0: número de fichas con enlaces y de enlaces por idioma (en el informe de la versión).
- 8.1.0 en adelante: páginas de acontecimientos publicadas, enlaces entrantes por página y, en Search Console,
  impresiones de las rutas `/es/evento/` y `/en/event/`.
