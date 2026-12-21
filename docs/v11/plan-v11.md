# Plan V11 · Fichas completas primero

Encargo de Manuel (21 de diciembre de 2026): medir lo avanzada que está cada ficha, dejar las que ya tienen todo lo que les corresponde y rellenar primero las más cercanas a estar completas, empezando por las más importantes. Después, Kazajistán, el README y una valoración de si conviene hacer privado el repositorio.

Los arreglos concretos que pidió a la vez (Juan Enrique de Moravia, Bobadilla, Enrique III de Głogów, los Piast desde Miecislao I, Gonzaga y Este, el Gran Capitán, Metz, el Palatinado, los ducados polacos y la unificación de fuentes y evidencia) van en hilos propios, en paralelo; la V11 no toca esas fichas.

## 11.0 · Medir la completitud

`src/domain/coverage/completeness.js` define, por tipo de ficha, lo que le corresponde. El panel interno de cobertura (`/interno/cobertura/`, `public/interno/completitud.json`, generado al final de `npm run generate`) clasifica cada ficha y ordena la cola de trabajo.

| Tipo | Criterios | Solo cuando… |
| --- | --- | --- |
| Persona | resumen propio, años de nacimiento y muerte, nacimiento y muerte revisados con fuente, padre y madre, filiación con fuente, retrato, ficha de autoridad, edición inglesa completa, enlaces en el texto | |
| | cónyuge | tuvo hijos |
| | cada gobierno revisado con fuente | gobernó |
| | biografía extensa | es figura capital (importancia ≥ 20) |
| Casa | texto editorial, origen/trayectoria/legado, escudo, fuentes, inglés traducido, enlaces | |
| | retrato de al menos la mitad de sus gobernantes | tiene gobernantes |
| Territorio | texto editorial, evolución, fuentes, gobernantes, inglés traducido, enlaces | |
| | casas reinantes enlazadas | tiene gobernantes |
| Acontecimiento | tres secciones o más, fecha con fuente, imagen, fuentes, protagonistas, inglés | |
| Historia | cinco capítulos o más, fuentes, protagonistas, inglés, sin revisión pendiente | |

Una afirmación cuenta como revisada si está documentada, o si es aproximada o discutida con su fuente: la incertidumbre documentada también es un dato completo. «Inferida» y «pendiente» no cuentan.

**Niveles:** completa (todo) · casi (faltan una o dos cosas) · a medias (al menos la mitad) · esbozo.

**Importancia de una persona:** título (emperador 6, rey 5, reina 4…), gobiernos (2 por gobierno, hasta 6), hijos registrados (hasta 8), aparición en historias (3) y acontecimientos (hasta 4), y biografía extensa (10). Casas: miembros y gobernantes; territorios: gobiernos, personas y acontecimientos.

**Cola:** primero las casi completas, las que tienen menos faltas antes; dentro de cada escalón, las más importantes. Las completas quedan fuera.

### Primera medición (21 dic 2026, main en 36f3aee)

| Tipo | Fichas | Completas | Casi | A medias | Esbozo |
| --- | ---: | ---: | ---: | ---: | ---: |
| Personas | 3.506 | 145 | 894 | 1.537 | 930 |
| Casas | 593 | 64 | 128 | 1 | 400 |
| Territorios | 946 | 90 | 238 | 12 | 606 |
| Acontecimientos | 60 | 48 | 12 | 0 | 0 |
| Historias | 69 | 66 | 3 | 0 | 0 |

Entre las 387 personas importantes (importancia ≥ 15) que no están completas, 215 son casi completas. Lo que les falta: algún gobierno sin fuente revisada (123), ficha de autoridad (64), retrato (39), filiación con fuente (33), padre o madre (18), biografía extensa (16), fechas con fuente (14). Las 400 casas en esbozo son casas pequeñas sin página editorial; los 606 territorios en esbozo son, casi todos, los que ya salen de los sitemaps por vacíos.

## Lotes, en orden

1. **11.1 · Fichas de autoridad y retratos de las personas importantes casi completas.** Wikidata (con las mismas reglas de la 8.5.1: humano, años que coinciden, sin contradicción con otro identificador) y retratos de Wikimedia Commons con autor, fecha, institución y licencia, según la preferencia de AGENTS.md.
2. **11.2 · Gobiernos con fuente de las personas importantes.** Revisar con su pasaje los gobiernos inferidos o pendientes (Carlos V en el Franco Condado y Milán, Fernando I, Felipe V, los emperadores…).
3. **11.3 · Filiación, fechas y biografías extensas** de las importantes que siguen en «casi».
4. **11.4 · Acontecimientos e historias casi completos:** secciones e imágenes de los doce acontecimientos y capítulos de las tres historias cortas.
5. **11.5 · Kazajistán:** kanes de la Horda kazaja con fichas completas, su casa y sus relaciones con la Horda de Oro, los Shaybánidas y Rusia.
6. **11.6 · README** al día con la V9–V11.
7. **Valoración del repositorio privado** (recomendación a Manuel, sin cambiar la visibilidad).

## Estado al cerrar la V11 (21 dic 2026)

| Paso | PR | Resultado |
| --- | --- | --- |
| 11.0 · Medición | #294 | Panel de completitud en `/interno/completitud.json` |
| 11.1 · Autoridad y retratos | #298 | 1.023 personas con registros de autoridad nuevos; README nuevo; [valoración del repositorio privado](repositorio-privado.md) (seguir público) |
| 11.2 · Gobiernos con fuente | #299 | 393 gobiernos de 109 personas importantes con su pasaje |
| 11.3 · Filiación y fechas | #300, #301 | 34 revisiones con fuente de padres y fechas de fichas importantes |
| 11.4 · Acontecimientos e historias | #302 | 60 de 60 acontecimientos y 69 de 69 historias completos |
| 11.5 · Kazajistán | #303 | Kanato kazajo, casa Töre y 27 janes y sultanes (lote 997) |
| 11.6 · README | esta PR | Cifras y estado al día |

| Tipo | Fichas | Completas | Casi | A medias | Esbozo |
| --- | ---: | ---: | ---: | ---: | ---: |
| Personas | 3.565 | 282 | 960 | 1.551 | 772 |
| Casas | 594 | 64 | 129 | 1 | 400 |
| Territorios | 947 | 90 | 239 | 12 | 606 |
| Acontecimientos | 60 | 60 | 0 | 0 | 0 |
| Historias | 69 | 69 | 0 | 0 | 0 |

Pendiente para la siguiente iteración: retratos (2.552 personas sin él), filiación con fuente (2.145) y fecha con fuente (1.551); en Kazajistán, las fechas del reinado de Nuraly, Uali, Buydash y los últimos janes del zhuz Menor, y los retratos históricos de Abulkhair (John Castle, 1736) y Zhangir de la Horda de Bukéi.

Después de cada lote se vuelve a medir y se sigue por la cola: personas de importancia media casi completas, casas casi completas (retratos de gobernantes), territorios casi completos (enlaces y fuentes).
