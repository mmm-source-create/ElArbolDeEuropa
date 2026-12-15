---
tipo: mayor
titulo: Fusiones sin choques entre ramas paralelas
---

## Español

Primera entrega de la V9, estructural: no cambia nada de lo que ve el lector.

- **Regresión contra main.** La foto de regresión (personas, territorios, los 601 años del mosaico y de los mapas personales, mapa común, páginas y direcciones) deja de guardarse en git. La CI la calcula en cada push a main y, en cada PR, compara la rama con su base y publica las diferencias en el resumen del job (`scripts/audits/regresion.mjs`). Se retiran `tests/baselines/v5-regression.json`, `common-map.json` y la orden `baseline:regression`, que obligaban a regenerar ~11 minutos y a volver a mezclar main en cada PR de datos.
- **Notas de cambios y versión al fusionar.** Cada rama escribe su nota en `docs/cambios/` y no elige número. Al fusionar, el flujo «Publicar versión» asigna el número siguiente, crea la etiqueta y la GitHub Release.
- **Fechas de los sitemaps fuera de git.** `src/data/sitemapLastmod.json` queda como semilla; el build de producción lee las fechas ya publicadas en `/sitemap-lastmod.json`.
- **Recuentos leídos de los datos.** Las pruebas que fijaban 3.316 fichas, 1.049 territorios, 61 historias o 15.316 afirmaciones comparan ahora con los datos o usan un mínimo, así que un lote nuevo ya no tiene que subir números en varios tests.
- La comprobación de direcciones publicadas incluye ahora todas las de main y sus redirecciones fijas.

## English

First V9 delivery, structural only: nothing changes for readers. The regression snapshot is no longer stored in git; CI computes it for main and compares every pull request with its base, publishing the differences in the job summary. Each branch adds a note under `docs/cambios/` and the version number is assigned on merge as a tag and GitHub Release. Sitemap dates are no longer committed, and tests compare counts with the data instead of fixed numbers.
