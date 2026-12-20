# V10 · De los acontecimientos a sus consecuencias

La V9 cierra con 3.503 fichas, 50 páginas de acontecimientos por idioma y 61 historias. La V10 empieza por hacer citables las páginas y después conecta los acontecimientos con los cambios políticos y familiares. Cada entrega incluye ambas ediciones. Los números corresponden a hitos previstos y GitHub asigna la versión publicada al fusionar.

## Cinco fases de integración

Los números de la tabla identifican el alcance original. Cada pareja se publica en una única entrega menor con el número que asigna GitHub.

1. 10.3 + 10.4 · Tratados y repartos.
2. 10.5 + 10.6 · Evidencia y heráldica.
3. 10.7 + 10.8 · Familias e instituciones.
4. 10.9 + 10.10 · Cuatro historias de sucesión y rivalidad.
5. 10.11 + 10.12 · Cuatro historias, catálogo y auditoría.

## Calendario de entregas

| Versión prevista | Trabajo | Comprobación para cerrar |
|---|---|---|
| 10.0.0 | Citar esta página en el pie público. Referencia legible, BibLaTeX y RIS. Copia, selección manual y descarga. | Comprobar título, idioma, URL canónica y consulta local en ambos idiomas. Mantener las citas por dato. |
| 10.1.0 | Inventariar las 50 páginas y el registro de fechas. Asignar ID estable a cada acontecimiento, tipo, protagonistas con papel, lugares, territorios, casas y fuentes por consecuencia. Migrar tres ejemplos ya publicados. | Validar IDs, enlaces recíprocos, calendarios y equivalencia ES/EN. Una fecha precisa puede corresponder a una fase de un proceso. |
| 10.2.0 | Matrimonios como categoría. Piloto de Felipe el Hermoso y Juana de Castilla, seguido de los enlaces de sus hermanos Juan y Margarita y de Luis XIV y María Teresa. | Mostrar dos ascendencias, coronas en la fecha del enlace, derechos potenciales y sucesiones posteriores fechadas. Abrir la pareja en el árbol y cada fase en el mapa. |
| 10.3.0 | Tratado de Troyes, Unión de Lublin y Paz de los Pirineos. Ampliar la página existente o crearla si falta. | Distinguir firmantes, disposiciones, ratificación, aplicación y pretensiones. Enlazar la paz de 1659 con las capitulaciones y la boda de 1660. |
| 10.4.0 | Westfalia, Pragmática Sanción de 1713, Nystad y particiones de Polonia. | Westfalia agrupa instrumentos separados. Polonia reúne 1772, 1793 y 1795 con participantes y territorios por fase. Cada cambio ofrece vistas anterior y posterior cuando hay cartografía. |
| 10.5.0 | Revisión histórica y citas por afirmación. Extender los anclajes de evidencia a hechos, casas y territorios. | Un enlace directo abre el dato y muestra fuente, pasaje, certeza, editor y fecha real de revisión. Probar recarga y cambio de idioma. Distinguir revisión parcial, integral y pendiente. |
| 10.6.0 | Heráldica dentro de las fichas de Habsburgo, Valois y Piast. | Cada ejemplo ofrece blasón, origen, primera documentación, ramas, cuarteles, pretensiones y variantes fechadas cuando consten. Cada imagen tiene crédito y licencia. Explicar solo simbolismos acreditados. |
| 10.7.0 | Consolidación genealógica. Ordenar lagunas por número de descendientes y vínculos con acontecimientos. Tres unidades familiares por tanda, empezando por Silesia, Mazovia y el Cáucaso. | Publicar recuento antes y después, revisar ambos progenitores y reciprocidad, citar cada vínculo. Distinguir filiación, matrimonio y otras relaciones. Registrar las dudas pendientes. |
| 10.8.0 | Historia institucional. Modelar regencia, elección, coronación, sucesión, unión personal y forma de gobierno con ejemplos de Francia, Polonia-Lituania y el Imperio. | Conservar por separado titular, gobernante efectivo, institución electora y territorio. Probar Wenceslao II y III, la elección polaca de Enrique de Valois y las regencias francesas. |
| 10.9.0 | La emperatriz y sus dieciséis hijos y Europa sin herederos. | Reconstruir alianzas y alternativas sucesorias. Cada capítulo abre las personas implicadas en el año pertinente. |
| 10.10.0 | El Báltico en disputa y Los repartos de Polonia. | Reutilizar Nystad y las tres particiones. Enlazar tratados y distinguir cesión jurídica y ocupación efectiva. |
| 10.11.0 | El siglo de los validos y Las reinas regentes. | Comparar atribuciones, nombramiento y límites de Richelieu, Mazarino, Olivares y Buckingham con regencias documentadas. |
| 10.12.0 | Las coronas de los Hannover y El poder de los Fugger. Completar la migración del catálogo inicial. | Comprobar las 50 páginas de partida, los nuevos registros y los ocho recorridos. Publicar cobertura, fuentes pendientes y enlaces rotos por idioma. |

## Regla de producción

1. Inventariar primero la URL y los identificadores existentes. Conservar direcciones correctas y redirigir las sustituidas. Registrar cada cambio con una fuente concreta, un localizador y un grado de certeza.
2. En cada acontecimiento describir qué cambió, a quién afectó, cuándo surtió efecto y qué quedó pendiente. Separar causas inmediatas y resultados posteriores. Conservar fechas alternativas, calendarios y extremos de intervalos.
3. En el piloto de Juana y Felipe, congelar las dos familias en 1496. Añadir en orden las muertes de Juan, Isabel y Miguel, la sucesión castellana de 1504 y la de 1516. Comprobar que la vista de la boda no atribuye a los esposos las coronas futuras.
4. Generar enlaces inversos desde personas, casas, territorios e historias. Conservar el criterio de política exterior del mapa común y las administraciones del personal. Si falta geometría fiable, indicar el límite y enlazar la ficha del territorio.
5. Cada PR incluye nota bilingüe, pruebas de rutas y fuentes, revisión móvil y escritorio, comprobación del contenido generado y comparación con main. Medir cobertura de pasajes, relaciones incompletas, enlaces resolubles y discrepancias preservadas. La fecha del despliegue nunca acredita una revisión histórica.

## Entrega 10.1.0

El generador produce `public/event-connections.json` con 841 identificadores del registro cronológico y 50 acontecimientos bilingües. Cada entrada conserva su fecha de referencia, dos rutas, lugares y mapas. El índice inverso agrupa por persona, casa y territorio. Las casas se deducen de la filiación dinástica de los protagonistas.

Nancy, Bosworth y Mohács incorporan papeles y consecuencias documentadas en `src/content/eventos/conexiones.js`. Quedan 47 fichas por enriquecer. Para la 10.2.0, distinguir el enlace matrimonial de los cambios sucesorios posteriores.

## Entrega 10.2.0

El catálogo contiene 53 acontecimientos por idioma y el registro, 843 fechas. Las dos bodas de la alianza Trastámara-Habsburgo se enlazan entre sí. Para San Juan de Luz se reutiliza el registro de 1660. Las fichas y los mapas distinguen la celebración, los derechos y las sucesiones posteriores.

- [Lier](../../src/content/eventos/matrimonios.js) y Burgos se documentan con la Galería de las Colecciones Reales, PARES, el Censo-Guía, el Ministerio de Cultura y la Universidad de Salamanca. El 3 de abril corresponde a las velaciones según la cronología de Zurita. El 19 de marzo se conserva como fase previa.
- El enlace de San Juan de Luz se apoya en Mérimée y Versalles. En 10.3.0 se enlazará con la paz de 1659 y las capitulaciones.
- Las fechas de las fases se resuelven desde el registro o desde [los hitos adicionales](../../src/data/datedEvents1020.js). Las pruebas de [reciprocidad y cronología](../../tests/release-1020.test.mjs) cubren las dos ediciones. La cartografía sigue siendo anual.

### Fase 1 · Tratados, uniones y repartos

Siete nuevas fichas enlazan Troyes, Lublin, los Pirineos, Westfalia, la Pragmática Sanción, Nystad y los tres repartos de Polonia con sus protagonistas y mapas antes y después de cada fase. La boda de 1660 y la paz de 1659 se enlazan en ambos sentidos.

### Fase 2 · Evidencia por dato y heráldica de tres casas

Enlaces a pasajes bilingües en acontecimientos, territorios, casas y personas. La revisión de un dato conserva su alcance, autoría y fecha. Siete notas explican el león de Habsburgo, las flores de lis de Valois y las águilas de los Piast junto al blasón y al crédito de cada imagen.

### Fase 3 · Familias de Opole, Mazovia y Georgia y gobiernos de las coronas

Viola, Bárbara y Natia tienen fichas bilingües. Catorce referencias por vínculo documentan tres matrimonios y cuatro parejas de progenitores. El inventario de filiaciones incompletas baja de 536 a 532. Ocho ejemplos de gobierno distinguen titulares, regentes, electores y pretendientes en las fichas de personas y territorios.

### Fase 4 · Sucesiones, alianzas y repartos en veinte capítulos

Cuatro historias bilingües recorren las alianzas de los dieciséis hijos de María Teresa, las sucesiones sin descendencia, la rivalidad por el Báltico y los repartos de Polonia. Cada capítulo abre su año y sus protagonistas. Las conexiones expresas con acontecimientos tienen prioridad sobre la búsqueda por nombre.

### Fase 5 · Gobierno, crédito y cierre del catálogo V10

Cuatro historias sobre los validos, las regentes, los Hannover y los Fugger completan ocho recorridos y 38 capítulos bilingües. Las 60 fichas de acontecimientos reúnen 147 papeles por idioma y permiten localizar los desenlaces en el texto, en la cronología matrimonial o en una nota propia. El informe de cobertura distingue enlaces internos, respuestas externas y revisiones pendientes.

## Comprobaciones de cierre / Closing checks

- [Filiaciones pendientes / Parentage backlog](lagunas.md)
- [Cobertura por idioma y fuentes pendientes / Coverage by language and outstanding sources](cobertura.md)

Las cifras de cada entrega anterior describen el estado al publicarla. En las 47 fichas restantes se conservaron los pasajes de resultados pertinentes. Viena, Waterloo y Trafalgar recibieron además una nota de consecuencias con una fuente específica. Las fichas de las bodas remiten al desenlace sucesorio en su cronología.

Counts in earlier entries describe their respective releases. The remaining 47 entries retain the relevant passages on outcomes. Vienna, Waterloo and Trafalgar also receive a dedicated, sourced outcome note. The marriage dossiers link the succession outcome to the timeline.
