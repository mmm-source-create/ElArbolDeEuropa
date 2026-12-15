---
tipo: menor
titulo: Lotes de datos en carpetas propias
---

## Español

Segunda entrega de la V9, estructural: no cambia nada de lo publicado.

- **Carpeta `src/lotes/`.** Cada lote de datos (gobernantes de un territorio, una casa, una serie de biografías) vive en su carpeta, con sus fichas nuevas, los cambios sobre fichas existentes, los textos bilingües, las revisiones de afirmaciones y las notas de fechas. `src/lotes/index.js` la descubre sola, así que un lote nuevo ya no toca `personas.js`, `sources.js`, `reviewRecords.js`, `v607People.js` ni `profileVocabulary.js`, que eran los puntos donde chocaban dos ramas de datos.
- **Primer lote migrado:** los obispos de Utrecht (8.8.0) pasan a `src/lotes/880-obispos-utrecht/`; su generador escribe ahora ahí. La comparación con main confirma que datos, mapas y páginas no cambian.
- El contrato de datos y las pruebas leen `personas.js` más los lotes.

## English

Second V9 delivery, structural only: nothing changes for readers. Each data batch now lives in its own folder under `src/lotes/` (new people, changes to existing ones, bilingual cards, claim reviews and date notes) and is discovered automatically, so a new batch no longer edits the shared registries where parallel branches used to clash. The bishops of Utrecht (8.8.0) are the first batch moved; the comparison with main shows no change in data, maps or pages.
