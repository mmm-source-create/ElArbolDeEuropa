# V16 · Arquitectura y rendimiento

Medido el 29 de diciembre de 2026 con Chromium, ventana de 1440 × 900, caché vacía y las compilaciones de producción de antes de la V16 y de la 16.8.0 servidas en local con gzip. Todo lo que se pide en siete segundos, sin tocar la página.

## Descarga de cada visita, en MB

| Página | Antes | Después | JS y CSS antes | JS y CSS después |
|---|---:|---:|---:|---:|
| Portada, español | 4,03 | 1,87 | 1,92 | 0,18 |
| Portada, inglés | 4,06 | 1,85 | 1,96 | 0,17 |
| Carlos V, español | 0,59 | 0,47 | 0,33 | 0,21 |
| Carlos V, inglés | 2,20 | 0,46 | 1,96 | 0,21 |
| Habsburgo, español | 1,81 | 0,67 | 1,24 | 0,18 |
| Habsburgo, inglés | 1,84 | 0,68 | 1,25 | 0,18 |
| Corona de Castilla | 0,87 | 0,43 | 0,59 | 0,17 |
| Las reinas regentes | 0,80 | 0,71 | 0,26 | 0,16 |
| Índice de personas, español | 3,06 | 1,29 | 1,92 | 0,16 |
| Índice de personas, inglés | 3,04 | 1,24 | 1,96 | 0,16 |
| Árbol con Carlos V, español | 3,08 | 2,06 | 2,73 | 1,79 |
| Árbol con Carlos V, inglés | 5,49 | 2,36 | 5,15 | 2,02 |
| Europa en 1556 | 6,14 | 4,93 | 2,47 | 2,28 |

Las cifras no coinciden con las de la propuesta, que se tomaron en la web pública con otra ventana de medición; sirven para comparar entre sí. En Europa, 1,2 MB son el mapa de las 7.647 celdas.

## Objetivos de la propuesta (JS y CSS)

| Página | Objetivo | Mayor valor |
|---|---:|---:|
| Persona | 500 kB | 199 |
| Historia | 500 kB | 149 |
| Acontecimiento | 500 kB | 137 |
| Dinastía | 700 kB | 168 |
| Portada | 700 kB | 172 |

La CI los vigila por tipo de página e idioma, con márgenes más ajustados que estos: `scripts/audits/peso-paginas.mjs` y, para el Atlas, `scripts/audits/peso-atlas.mjs` (1,74 MB de 1,8).

## Respuesta del Atlas, con el procesador cuatro veces más lento

| | Antes | Después |
|---|---:|---:|
| Tareas largas al abrir el árbol de Carlos V | 5,7 s | 3,2 s |
| Pasar por encima de una persona | 148 ms | 141 ms |
| Desplazar el árbol | 129 ms | 80 ms |
| Elegir a una persona | 580 ms | 496 ms |
| Mover el año | 338 ms | 200 ms |
| Memoria con el árbol abierto | 54 MB | 40 MB |

Tras 24 elecciones de persona o 24 cambios de año, la memoria se queda entre 2 y 3 MB por encima de la de partida.

## Escudos, en kB al recorrer la página entera

| Página | Antes | Después |
|---|---:|---:|
| Saboya | 1.505 | 46 |
| Índice de dinastías | 1.262 | 400 |
| Portada | 293 | 76 |
| Habsburgo | 249 | 140 |

## Qué lo frenaba

1. Una página inglesa cargaba la portada, los catálogos y el resto de entidades. `src/app/pages.js` es ahora la lista única de páginas, y cada una importa solo lo suyo.
2. Un enlace, un retrato o un escudo arrastraban la base entera. El generador anota qué lee cada página y lo mete en ella (`src/utils/pageTables.js`).
3. El Atlas montaba el mapa antes de leer la dirección, y la portada que oculta seguía pidiendo sus imágenes.
4. Las evidencias, las notas inglesas y los créditos de los retratos llegaban en toda visita. Ahora, al abrir la parte que los enseña.
5. Pasar por encima de una persona volvía a calcular líneas, carriles y sesión.

## Arquitectura

- `Explorer.jsx` baja de 1.629 a 158 líneas. El estado vive en `src/features/atlas/state/`, y cada pieza tiene sus pruebas.
- Los ocho módulos cartográficos en círculo ya no lo están: `reviewedLayers.js` y `reviewedEuropeMosaic.js` contienen el mapa hasta 1800, y 1801–1815 parte de ellos. `tests/v16-orden.test.mjs` impide que vuelva a haber un ciclo en `src`.

## Lo que queda

- Los datos de las personas (`personas.js`, los lotes y las biografías cortas) son la mitad del arranque del Atlas. Bajar de 1,5 MB pide partirlos.
- El mapa de Europa: 1,2 MB de contornos que se piden enteros.
- Repetir la medición de visitantes reales en Cloudflare una semana después de publicar (`v15-rendimiento.md` tiene la de partida).
