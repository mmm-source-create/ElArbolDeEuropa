# El Árbol de Europa

Atlas histórico y genealógico para explorar personas, dinastías, territorios y sus conexiones familiares, de 1200 a 1815, en español y en inglés. / *A historical and genealogical atlas of Europe (1200–1815), in Spanish and English: people, dynasties, territories and how they connect.*

- **Web:** [treeofeurope.eu](https://www.treeofeurope.eu/es/) · [English edition](https://www.treeofeurope.eu/en/)
- **Versiones:** cada entrega se publica sola al fusionarse en `main`; las notas están en [GitHub Releases](https://github.com/mmm-source-create/ElArbolDeEuropa/releases) y en [`docs/cambios/`](docs/cambios/README.md).
- **Documentación:** [índice](docs/README.md) · [guía del Atlas](docs/ATLAS.md) · [publicación en Cloudflare](docs/CLOUDFLARE.md) · [seguridad](SECURITY.md)

## Qué hay dentro

Unas 4.170 personas, 610 casas, 1.070 territorios, 69 historias guiadas y 90 acontecimientos, con sus fichas públicas en los dos idiomas. Además de Europa, el árbol recoge a sus vecinos con los que se cruzan las familias reinantes, del Imperio otomano y Georgia al kanato kazajo:

- **El Atlas:** busca una persona para ver su árbol, su biografía, su cronología y los territorios que gobernó. El año global limita el mapa a los gobiernos registrados entonces; de 1789 a 1815, el mapa y los gobiernos avanzan mes a mes.
- **Fichas** de [personas](https://www.treeofeurope.eu/es/), [dinastías](https://www.treeofeurope.eu/es/dinastias), [territorios](https://www.treeofeurope.eu/es/territorios) y [acontecimientos](https://www.treeofeurope.eu/es/eventos), con biografías enlazadas, retratos acreditados, escudos y fuentes.
- **Historias guiadas**, **Europa por años** (1250–1789), **Hoy en la Historia** y los [laboratorios](https://www.treeofeurope.eu/es/laboratorio).
- **El mapa** usa EU V Locations con superficies fechadas y distingue soberanía, gobierno delegado, titularidad y control disputado. El [laboratorio cartográfico](labs/cartography/README.md) muestra cada entidad por año.

### Evidencia

Cada dato importante (nacimiento, muerte, filiación, matrimonio, gobierno) es una afirmación con su estado: documentada, aproximada, discutida, inferida o pendiente, con la fuente y el pasaje que la sostienen. Una fuente de contexto no verifica por sí sola todos los datos de una ficha. Las fichas enlazan sus registros de autoridad (Wikidata, GND, VIAF, BnF, DB~e). Las correcciones pueden enviarse a [info@treeofeurope.eu](mailto:info@treeofeurope.eu) con el dato, la fuente y el pasaje.

Los criterios editoriales (fuentes preferentes, fechas, nombres, retratos, edición inglesa) están en [AGENTS.md](AGENTS.md) y en los [criterios de contenido](docs/README.md#criterios-de-contenido).

### Lo que falta

El panel interno de cobertura (`/interno/cobertura/`, se genera con `npm run generate`) mide lo que le falta a la base: lo completa que está cada ficha según lo que le corresponde, los territorios que el mapa pinta sin gobernantes y la cobertura por casa y por siglo. El [plan V11](docs/v11/plan-v11.md) explica los criterios y el orden de trabajo.

Tras la V13 (23 de diciembre de 2026), 674 de las 4.171 fichas de personas tienen todo lo que les corresponde y 728 están a una o dos cosas de tenerlo; los 90 acontecimientos y las 69 historias están completos. Lo que más falta en las personas es el retrato, la filiación con fuente y la fecha con fuente. La [comparación al cierre de la V13](docs/v13/cierre-v13.md) recoge el resto de las cifras.

## Instalación y validación

Necesitas **Node.js 24** (`.nvmrc`) y npm. Las dependencias directas tienen versiones exactas y `package-lock.json` fija el resto.

```sh
npm ci
npm test                 # genera los datos derivados y ejecuta las pruebas
npm run audit:security
npm run build            # auditorías, datos derivados, Vite y fichas HTML en dist/
```

`npm run dev` prepara los datos y arranca Vite; `npm run preview` sirve una compilación ya creada. No edites los derivados (`src/generated/`, `public/*-meta/`, `public/catalogos/`, los sitemaps): se regeneran desde las fuentes. La [guía de herramientas](scripts/README.md) recoge los comandos. Python solo se usa para regenerar cartografía, con su [entorno aislado](docs/python-cartography.md).

Las variables opcionales están en `env.example`. Las variables `VITE_*` se publican en el navegador y nunca deben contener secretos.

## Cómo se entrega un cambio

1. **Una rama y una PR contra `main`.** La rama protegida exige el check **Tests y build** (auditoría de seguridad, pruebas, build, hidratación de una muestra de fichas, peso del Atlas y comparación con `main`).
2. **Contenido nuevo en un lote propio.** Personas, cambios, fichas bilingües y revisiones de un tema viven en `src/lotes/<NNN-tema>/` y se descubren solos ([cómo se prepara un lote](src/lotes/README.md)), así que dos ramas paralelas no chocan.
3. **Una nota en [`docs/cambios/`](docs/cambios/README.md)** con `tipo` (mayor, menor o parche), título y texto en español e inglés. La CI compara datos, mapas y páginas con `main`; si hay diferencias y la rama no trae nota, falla.
4. **Al fusionar**, el flujo «Publicar versión» calcula el número, crea la etiqueta `vX.Y.Z` y la GitHub Release con la nota. Ninguna rama toca `package.json` ni el número de versión.

Todas las personas, historias y casas nuevas se publican completas en español y en inglés en la misma entrega, con sus enlaces dentro del texto desde el principio.

## Estructura

| Contenido o función | Ubicación |
| --- | --- |
| Personas, filiaciones y gobiernos | `src/data/personas.js` y los lotes de `src/lotes/` |
| Evidencia por afirmación | `src/evidence/` |
| Biografías, casas, territorios, sucesiones y coronas | `src/content/` |
| Acontecimientos | `src/content/eventos/` |
| Territorios y filtros | `src/data/territorios.js`, `src/domain/filters/` |
| Retratos y escudos | `src/data/imagenesPersonas*.js`, `src/content/dinastias/escudos*.js`, `public/personas-img/`, `public/escudos/` |
| Mapa (EU V Locations, capas fechadas) | `data/cartography/`, `src/cartography/`, `docs/cartography/` |
| Lógica sin interfaz (genealogía, gobiernos, enlaces, tiempo, cobertura) | `src/domain/` |
| Fichas públicas, rutas y edición inglesa | `src/features/public/`, `src/app/routing.js`, `src/features/english/` |
| Atlas y conexiones | `src/features/atlas/`, `src/features/connections/` |
| Generadores, auditorías e investigación | `scripts/generate/`, `scripts/audits/`, `scripts/research/` |
| Pruebas | `tests/` |

## Publicación

La web se publica en **Cloudflare** (Workers con Static Assets) con los dominios `treeofeurope.eu` y `www.treeofeurope.eu`. Tras validar `main`, GitHub Actions compila con `npm run build:cloudflare`, publica el paquete y comprueba producción; [IndexNow](docs/seo/indexnow.md) avisa a los buscadores de las páginas cambiadas. Las redirecciones y cabeceras están en `routes.json`. Los límites del plan y el estado del dominio están en [docs/CLOUDFLARE.md](docs/CLOUDFLARE.md).

La audiencia se mide con Cloudflare Web Analytics, sin cookies ni identificadores ([privacidad](https://www.treeofeurope.eu/es/privacidad)).

## Indexación y derechos

Las fichas, historias y acontecimientos llevan su contenido y metadatos en el HTML inicial; el Atlas y los catálogos arrancan en el navegador. `sitemap.xml` y `sitemap-full.xml` se generan con las mismas rutas; las fichas territoriales sin contenido propio quedan fuera con `noindex,follow`. `llms.txt` resume el sitio para asistentes de IA.

El código y los contenidos originales conservan **todos los derechos reservados**: [COPYRIGHT.md](COPYRIGHT.md). Las imágenes, la cartografía y otros materiales de terceros conservan sus atribuciones y licencias.
