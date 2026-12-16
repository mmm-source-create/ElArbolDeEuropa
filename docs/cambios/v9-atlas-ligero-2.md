---
tipo: menor
titulo: El Atlas carga menos para arrancar y para pintar el mapa
---

## Español

Segunda pasada sobre el peso del Atlas. Nada cambia a la vista: el mapa pinta lo mismo, las fichas, los enlaces y el cambio de idioma llevan a las mismas direcciones.

- El arranque baja de 2,80 a 2,45 MB en gzip. Las direcciones inglesas (para el botón de idioma y los enlaces del Atlas) salen ahora de una tabla compacta que se calcula al generar el sitio (`src/generated/englishRoutes.json`, 82 KB en gzip), en lugar de cargar en cada visita los perfiles ingleses y el catálogo de traducciones completo. El cálculo vive en `src/features/english/routeTables.source.js`, que solo usa Node.
- El mapa base necesita 0,44 MB menos para pintarse (de 2,32 a 1,88 MB en gzip). Las capas del mapa llegan sin sus fuentes, que eran 6 de sus 17 MB, y estas se cargan aparte la primera vez que se inspecciona una región. El SVG del mapa pierde los metadatos y los atributos que repetían lo que ya dicen las celdas (de 4,4 a 3,7 MB sin comprimir, con las mismas 7.687 celdas). Las copias para el navegador las escribe `scripts/generate/generate-map-assets.mjs`; los archivos de investigación de `data/cartography/` no cambian.
- El presupuesto del arranque que comprueba la CI baja de 3 a 2,7 MB en gzip.

## English

A second pass on the Atlas's weight. Nothing changes on screen: the map paints the same, and profiles, links and the language switch lead to the same addresses.

- Start-up drops from 2.80 to 2.45 MB gzip. English addresses (for the language switch and the Atlas links) now come from a compact table computed when the site is generated (`src/generated/englishRoutes.json`, 82 KB gzip), instead of loading the English profiles and the whole translation catalogue on every visit. The computation lives in `src/features/english/routeTables.source.js`, which only Node uses.
- The base map needs 0.44 MB less before it paints (from 2.32 to 1.88 MB gzip). The map layers arrive without their sources, which were 6 of their 17 MB; those load separately the first time a region is inspected. The map SVG drops its metadata and the attributes that repeated what the cells already say (from 4.4 to 3.7 MB uncompressed, with the same 7,687 cells). `scripts/generate/generate-map-assets.mjs` writes the browser copies; the research files in `data/cartography/` do not change.
- The start-up budget checked by CI drops from 3 to 2.7 MB gzip.
