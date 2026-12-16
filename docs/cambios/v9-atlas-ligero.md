---
tipo: menor
titulo: El Atlas arranca con un 38 % menos de código
---

## Español

El Atlas descargaba al abrirse 4,5 MB de código comprimido, y casi la mitad no hacía falta para pintar el árbol y el mapa: el vocabulario inglés completo (también en la versión española) y todas las revisiones de afirmaciones con sus fuentes.

- El vocabulario inglés, las historias en inglés y los retratos traducidos se descargan solo en el Atlas inglés (`/en/`), antes de mostrarlo.
- Las revisiones y la bibliografía llegan justo después de la primera pintura. Mientras tanto, la sección «Fuentes» de la ficha indica que se están cargando y el filtro «solo documentados» no muestra a nadie; el informe de cobertura se descarga al abrirlo.
- Los generadores, las auditorías y los tests siguen leyendo las fuentes al momento, así que las páginas, los mapas y los datos publicados no cambian (la comparación con main no encuentra diferencias).

Medido en `/es/persona/carlos-v/?atlas=1`: el arranque pasa de 4,50 MB a 2,77 MB en gzip (de 18,2 a 11,1 MB sin comprimir). Con una conexión de 10 Mbps y un procesador lento, la ficha aparece en unos 12–14 s en lugar de 18–21 s.

La CI comprueba ahora el peso del arranque (`scripts/audits/peso-atlas.mjs`, presupuesto de 3 MB en gzip) y que las evidencias y el vocabulario inglés no vuelvan a él.

## English

On opening, the Atlas downloaded 4.5 MB of compressed code, and almost half of it was not needed to draw the tree and the map: the whole English vocabulary (in the Spanish edition too) and every claim review with its sources.

- The English vocabulary, the English stories and the translated portrait credits are downloaded only by the English Atlas (`/en/`), before it is shown.
- Reviews and the bibliography arrive right after the first paint. Until then the profile's “Sources” section says they are loading and the “documented only” filter shows nobody; the coverage report is downloaded when it is opened.
- Generators, audits and tests still read the sources immediately, so the published pages, maps and data do not change (the comparison with main finds no differences).

Measured on `/es/persona/carlos-v/?atlas=1`: start-up goes from 4.50 MB to 2.77 MB gzipped (18.2 to 11.1 MB uncompressed). On a 10 Mbps connection with a slow processor the profile appears after about 12–14 s instead of 18–21 s.

CI now checks the start-up weight (`scripts/audits/peso-atlas.mjs`, a 3 MB gzip budget) and that evidence and the English vocabulary stay out of it.
