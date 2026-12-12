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
| 8.0.0 | **Enlaces dentro de las biografías.** Motor de datos (`src/domain/people/biographyLinks.js`) para las fichas en español y en inglés; cada ficha guarda sus enlaces (`enlacesBio`) y la página los pinta en la primera mención. Generaliza el piloto de Federico II. | En curso |
| 8.1.0 | **Páginas de acontecimientos.** Modelo de datos (`src/content/eventos/`), rutas `/es/evento/<slug>` y `/en/event/<slug>`, índice `/es/eventos` y `/en/events`, mapa del sitio propio y primer lote de acontecimientos clave con fuentes. Cada página: fecha y calendario, lugar, explicación, protagonistas, casas y territorios, historias relacionadas, «ver en el mapa» y fuentes. | Pendiente |
| 8.2.0 | **Los acontecimientos, enlazados desde todo el sitio.** Primera mención en biografías e historias; bloque «Acontecimientos» en las fichas de persona, casa y territorio; enlaces desde «Hoy en la Historia», la cronología del Atlas y la línea temporal del laboratorio de mapas animados. | Pendiente |
| 8.3.0 | **Imágenes y segundo lote.** Cuadros, miniaturas y grabados de dominio público o con licencia libre (Wikimedia Commons) con autor, fecha y licencia; ampliar hasta 30–40 acontecimientos. | Pendiente |
| 8.4.0 | **Enlaces en los textos de casas y territorios** y tercer lote, hasta unos 50 acontecimientos. | Pendiente |

Cada versión sigue el flujo habitual (versión en `package.json`, `docs/releases/<versión>.md`, `NEXT_UPDATES`,
README y base de regresión) y se fusiona en `main` con la confirmación de Manuel.

## Primer lote propuesto (8.1.0)

Acontecimientos que ya tienen fecha con fuente en el modelo y protagonistas en el árbol, de épocas distintas.
La lista se ajusta a lo que permitan las fuentes:

- Batalla de Bouvines (1214), Batalla de Las Navas de Tolosa (1212), Batalla de Legnano (1176)
- Batalla de Crécy (1346), Batalla de Azincourt (1415), Batalla de Grunwald (1410)
- Caída de Constantinopla (1453), Toma de Granada (1492)
- Batalla de Pavía (1525), Saco de Roma (1527), Dieta de Worms (1521), Paz de Augsburgo (1555)
- Batalla de Lepanto (1571), Paz de Westfalia (1648), Sitio de Viena (1683)
- Toma de la Bastilla (1789), Batalla de Austerlitz (1805), Batalla de Waterloo (1815)

## Medida

- 8.0.0: número de fichas con enlaces y de enlaces por idioma (en el informe de la versión).
- 8.1.0 en adelante: páginas de acontecimientos publicadas, enlaces entrantes por página y, en Search Console,
  impresiones de las rutas `/es/evento/` y `/en/event/`.
