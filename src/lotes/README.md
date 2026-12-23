# Lotes de datos (desde la 9.1.0)

Un lote es una entrega de datos con tema propio: los obispos de un principado, una casa, una serie de biografías. Cada lote vive en su carpeta `src/lotes/<nombre>/` y **se descubre solo** (`src/lotes/index.js`): no hay que registrarlo en ningún archivo compartido. Así dos ramas que preparan lotes distintos no chocan al fusionar.

El nombre de la carpeta fija el orden en que se aplican los lotes (alfabético, después de los datos base de `src/data/personas.js`). Empieza por un número de tres cifras y un tema: `880-obispos-utrecht`, `910-electores-colonia`. Desde la V13 los números de tres cifras están casi agotados: los lotes nuevos se llaman `v13-01-…`, `v13-02-…`, que se aplican después de todos los numerados y por eso pueden cambiar cualquier ficha anterior.

## Archivos (todos opcionales)

| Archivo | Contenido | Se usa en |
| --- | --- | --- |
| `lote.json` | `{"titulo": "...", "grupoFuentes": "..."}` | Grupo de la bibliografía |
| `personas.json` | Fichas nuevas, una por línea, con el formato de `PERSONAS` | `PERSONAS` (`src/data/personas.js`) |
| `cambios.json` | `{"ID": {"campo": valor}}` sobre fichas existentes (enlaces de padres, cónyuges, gobiernos) | `PERSONAS` |
| `fichas.json` | Textos bilingües por ID: `name`, `role`, `aliases`, `resumen`, `summary`, `refs`, `parts` | Fichas en español e inglés (`v607People.js`) y bibliografía (`sources.js`) |
| `revisiones.json` | Revisiones de afirmaciones por clave (`person:ID:government:…`); con `"amplia": true` se suman a la revisión anterior (nota, fuentes y fuentes de fechas) en vez de sustituirla | `CLAIM_REVIEWS` (`src/evidence/reviewRecords.js`, vía `src/lotes/revisiones.js`, fuera del arranque del Atlas) |
| `notas-fechas.json` | Notas de fechas, español → inglés | Edición inglesa (`profileVocabulary.js`) |

Un campo de `cambios.json` sustituye al de la ficha (un array se escribe entero). Una ficha nueva con un ID que ya existe, o un cambio sobre un ID que no existe, detiene la carga.

## Cómo se prepara un lote

1. Un generador idempotente en `scripts/research/<lote>/` escribe la carpeta (ejemplo: `scripts/research/release880/apply.mjs`).
2. Un test propio en `tests/` comprueba lo específico del lote (ejemplo: `tests/release-880.test.mjs`).
3. Una nota en `docs/cambios/<tema>.md` explica el lote; la CI compara con main y publica las diferencias.

Todavía van en archivos compartidos los territorios nuevos (`src/data/territorios.js`, `src/domain/filters/filterRegions.js`, `src/content/territoryRegions.json`) y los nombres ingleses fijados a mano.
