# Investigación de 6.4.2 / Release research

Estos programas son herramientas de investigación; el build consume los registros revisados de `src/` y los retratos publicados. No consulta fuentes externas ni requiere `.cache/release642`.

These are research tools. Normal builds consume reviewed committed records and local portraits without fetching external sources or requiring the research cache.

1. `node scripts/research/release642/fetch-pontificates.mjs`: obtiene las filas 176–251 de la tabla de la Santa Sede. Revisar cambios de la fuente antes de continuar. / Fetch and review the Vatican table.
2. `node scripts/research/release642/prepare-pontificates.mjs`: prepara el registro institucional conservando las discrepancias documentadas. / Prepare institutional dates with documented qualifications.
3. `node scripts/research/release642/build.mjs`: actualiza personas, notas traducidas y revisiones por afirmación. / Update people, translated notes and individual claim reviews.
4. `node scripts/research/release642/build-events.mjs`: genera los 114 acontecimientos bilingües. / Generate the bilingual event registry.
5. `node scripts/research/release642/update-map.mjs`: actualiza las fases de Aviñón, las rutas y las capas compiladas, comprobando que las demás capas francesas permanezcan iguales. / Update Avignon review, routes and compiled layers, asserting unrelated French layers are unchanged.
6. Imágenes: `image-research.json` conserva procedencia y metadatos de las cinco obras seleccionadas; `prepare-images.mjs` descarga esas elecciones explícitas y `build-portraits.mjs` publica los archivos y créditos revisados. La exploración `research-images.mjs` no forma parte del build. / Image metadata, acquisition and reviewed publishing are separate from exploratory image search and normal builds.

Después de cualquier cambio de fuentes, ejecutar **todo** `npm run generate`, las auditorías y las pruebas. Las instantáneas de regresión solo se renuevan tras revisar sus diferencias según `docs/v5-regression.md`.

After source changes, run the complete generator, audits and tests. Regression baselines require explicit review of their differences.
