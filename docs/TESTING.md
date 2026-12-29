# Tests, auditorías y regresión: qué ejecutar y cuándo

Desde la versión 7.0.2. Este documento explica por qué la validación tarda y cómo acortarla sin perder
seguridad.

## Por qué tarda

Hay tres comandos pesados, y antes se repetían:

| Comando | Qué hace | Tiempo aproximado |
|---|---|---|
| `npm test` | `pretest` regenera once archivos y después ejecuta unos 200 archivos de test, con más de 1100 pruebas. Muchos cargan la base de personas y el mapa completos. | 8–10 min |
| `npm run audit:build` | Unas 35 auditorías de datos, mapas, nombres y fuentes. | 10 min |
| `npm run regresion` | Desde la 9.0.0: construye `origin/main` en un worktree (la primera vez, ~7 min; después queda en `.cache/regresion/`) y compara datos, mapas, páginas y direcciones con el árbol de trabajo, que necesita un build completo. | 2–9 min |

Si se ejecutan los tres, `audit:build` corre dos veces y los generadores tres veces. En CI ocurre algo
parecido: `npm test` y `npm run build`, que repite generación y auditorías en su `prebuild`.

## Qué ejecutar

| Situación | Comando |
|---|---|
| Mientras se trabaja | `npm run test:changed`: solo los tests que importan, directa o indirectamente, un archivo cambiado respecto a `origin/main`. `-- --base HEAD` limita a los cambios sin confirmar y `-- --list` muestra la selección sin ejecutarla. |
| Un test concreto | `node --import ./tests/jsx-loader.mjs --test tests/release-702.test.mjs` |
| Una sola auditoría | `npm run audit:<nombre>`, por ejemplo `npm run audit:ruler-gaps` o `npm run audit:napoleonic-dates`. |
| Antes de abrir la PR, si cambian datos o mapas | `npm test`, una nota en `docs/cambios/` y, si se quiere ver el informe antes que la CI, `npm run build` y `npm run regresion`. Ya no hay base que regenerar: la CI compara con main y deja el informe en el resumen del job. |
| Antes de abrir la PR, si solo cambian textos, documentación o estilos | `npm run test:changed` y `npm run build:artifacts` si cambia lo que se publica. La comparación con main no debe dar diferencias. |
| Documentación sola (`docs/`, `README.md`) | Nada: ningún test lee esos archivos, salvo `docs/v7/mapas-1801-1815.md`, que se regenera con `npm run docs:napoleonic`. |

CI ejecuta siempre la suite completa y la compilación en cada PR, así que los atajos locales no reducen la
protección de `main`.

## Cómo elige `test:changed`

`scripts/dev/test-changed.mjs` sigue, desde cada test, los `import`, los `import()` dinámicos y las rutas
`new URL('…', import.meta.url)`, y selecciona el test si alguno de esos archivos cambió. Un cambio en
`package.json`, en el cargador JSX de los tests o en `.nvmrc` selecciona todos. Como casi todo lee
`src/data/personas.js`, un cambio en la base de personas selecciona la mayoría de los tests: es lo esperado.

## Peso del Atlas (desde la 9.3)

Tras `npm run build`, `node scripts/audits/peso-atlas.mjs` suma lo que el navegador descarga antes de pintar el Atlas (AtlasLoader, Explorer y sus importaciones estáticas) y falla si pasa de 3 MB en gzip o si `src/evidence/atlasEvidence.js` o `src/features/english/v6/atlasPresentation.js` vuelven a ese arranque. La CI lo ejecuta después del build.

`node scripts/audits/peso-paginas.mjs` hace lo mismo con cada tipo de página pública (lista en `src/app/pages.js`): suma el JavaScript y los estilos que descarga, los compara con su presupuesto y comprueba que no importe las bases completas ni las evidencias. La CI también lo ejecuta.

## Regresión contra main (desde la 9.0.0)

La foto de regresión (personas, territorios, los 601 años del mosaico y de los mapas personales, mapa común,
páginas publicadas y direcciones) ya no se guarda en git. En cada push a main la CI la calcula y la deja en la
caché de Actions con la clave `regresion-<commit>`. En cada PR calcula la del commit propuesto, recupera la de su
base (o la construye en un worktree si aún no está) y publica las diferencias en el resumen del job:
personas por nombre, años, celdas del mapa común y páginas. Falla si:

- una dirección que main publicaba deja de responder sin una redirección permanente, o
- hay diferencias y la rama no añade una nota en `docs/cambios/` que las explique.

`tests/baselines/published-urls.txt` queda congelado como historial anterior a la 9.0.0; las direcciones
nuevas se protegen comparando con main.
