# Tests, auditorías y regresión: qué ejecutar y cuándo

Desde la versión 7.0.2. Este documento explica por qué la validación tarda y cómo acortarla sin perder
seguridad.

## Por qué tarda

Hay tres comandos pesados, y antes se repetían:

| Comando | Qué hace | Tiempo aproximado |
|---|---|---|
| `npm test` | `pretest` regenera once archivos y después ejecuta unos 200 archivos de test, con más de 1100 pruebas. Muchos cargan la base de personas y el mapa completos. | 8–10 min |
| `npm run audit:build` | Unas 35 auditorías de datos, mapas, nombres y fuentes. | 10 min |
| `npm run baseline:regression` | `prebuild` (que **vuelve a ejecutar** `audit:build` y la generación), compila el sitio, prerenderiza todas las páginas y reescribe la base de regresión. | 12–15 min |

Si se ejecutan los tres, `audit:build` corre dos veces y los generadores tres veces. En CI ocurre algo
parecido: `npm test` y `npm run build`, que repite generación y auditorías en su `prebuild`.

## Qué ejecutar

| Situación | Comando |
|---|---|
| Mientras se trabaja | `npm run test:changed`: solo los tests que importan, directa o indirectamente, un archivo cambiado respecto a `origin/main`. `-- --base HEAD` limita a los cambios sin confirmar y `-- --list` muestra la selección sin ejecutarla. |
| Un test concreto | `node --import ./tests/jsx-loader.mjs --test tests/release-702.test.mjs` |
| Una sola auditoría | `npm run audit:<nombre>`, por ejemplo `npm run audit:ruler-gaps` o `npm run audit:napoleonic-dates`. |
| Antes de abrir la PR, si cambian datos o mapas | `npm test` y `npm run baseline:regression`, **una vez cada uno**. No hace falta `npm run audit:build` aparte: `baseline:regression` ya lo ejecuta. |
| Antes de abrir la PR, si solo cambian textos, documentación o estilos | `npm run test:changed` y `npm run build:artifacts` si cambia lo que se publica. La base de regresión no cambia. |
| Documentación sola (`docs/`, `README.md`) | Nada: ningún test lee esos archivos, salvo `docs/v7/mapas-1801-1815.md`, que se regenera con `npm run docs:napoleonic`. |

CI ejecuta siempre la suite completa y la compilación en cada PR, así que los atajos locales no reducen la
protección de `main`.

## Cómo elige `test:changed`

`scripts/dev/test-changed.mjs` sigue, desde cada test, los `import`, los `import()` dinámicos y las rutas
`new URL('…', import.meta.url)`, y selecciona el test si alguno de esos archivos cambió. Un cambio en
`package.json`, en el cargador JSX de los tests o en `.nvmrc` selecciona todos. Como casi todo lee
`src/data/personas.js`, un cambio en la base de personas selecciona la mayoría de los tests: es lo esperado.
