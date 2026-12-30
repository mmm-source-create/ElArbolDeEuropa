# Sistema de diseño

Las piezas con las que se construye la web, en los dos idiomas y en los dos temas. La letra y el color
están en `estilo-visual.md`; aquí están las medidas, las formas y los estados. Las variables viven en
`src/styles/theme.css` y `src/styles/controls.css`.

## Esquinas

La forma dice qué es cada cosa.

| Variable | Medida | Para qué |
| --- | --- | --- |
| `--r-xs` | 4 px | Una pieza dentro de un control: un botón dentro de su marco, una barra de un gráfico |
| `--r-sm` | 6 px | Acciones, campos, tarjetas de persona del árbol y retratos |
| `--r-md` | 10 px | Tarjetas de contenido, paneles y lienzos |
| `--r-sheet` | 14 px | Hojas que suben o bajan desde un borde del móvil |
| `--r-pill` | píldora | Filtros, etiquetas y selectores de vista. Nunca una acción |

Hasta 3 px se puede escribir la medida (barras finas). Los libros de Historias conservan su lomo.

## Tamaños de letra

Todos salen de `--fs-*` en `theme.css`: 12, 13, 14, 16, 18, 19, 22, 28 y 32 px. `--fs-page` es el título de una
página y `--fs-section` el de un apartado grande. Conservan su tamaño los nombres del árbol y de la cronología,
que tienen un hueco fijo, y los títulos de portada de una persona, una casa o un acontecimiento.

## Índice de secciones

`SectionNav` es el mismo en personas, dinastías y territorios. Se queda bajo la cabecera al bajar por la página y
subraya la sección que está en pantalla. Un título al que se llega desde él queda siempre a la vista.

## Sombras

| Variable | Para qué |
| --- | --- |
| `--shadow-rest` | Lo que descansa en la página: una tarjeta del árbol |
| `--shadow-float` | Lo que flota encima: controles del lienzo, menús, tarjeta elegida |
| `--shadow-over` | Lo que se abre por encima de todo: ventanas |

Cambian solas en el tema oscuro. Un anillo de foco o un borde interior no es una sombra y se escribe aparte.

## Controles

| Clase | Ordenador | Táctil |
| --- | --- | --- |
| Acción, buscador y desplegable (`--ctl-action`) | 44 px | 44 px |
| Barra del Atlas | 40 px | 44 px |
| Secundario (`--ctl-small`) | 36 px | 44 px |
| Filtro y etiqueta (`--ctl-chip`) y control del lienzo | 32 px | 44 px |

- Hay un solo botón relleno por pantalla: lo principal que se puede hacer ahí.
- Al pasar por encima: fondo `--ctl-tint` y texto burdeos. El foco del teclado es una línea burdeos de 2 px.
  Desactivado: mismo sitio y misma forma, más tenue.
- Un enlace dentro de una línea conserva su tamaño y responde en una zona más alta (`::after`).
- Iconos: 14 px junto a un texto, 16 px en un control y 20 px cuando van solos. Las flechas de las tarjetas
  del árbol miden 12 px. Un botón que solo tiene icono lleva siempre su nombre accesible.

## Movimiento

El movimiento explica de dónde viene algo o adónde va. No hay animaciones de adorno que se repitan solas.

| Variable | Valor | Para qué |
|---|---|---|
| `--move-quick` | 0,16 s | respuesta de un control |
| `--move` | 0,28 s | cambio dentro de la página: tema, texto de un capítulo, ficha |
| `--move-slow` | 0,42 s | piezas que viajan: tarjetas, mapa, retratos, tierras que cambian de color |
| `--ease` | salida suave | casi todo |
| `--ease-spring` | con rebote | solo la estrella de favoritos, los selectores y el botón de mantener pulsado |

Las funciones están en `src/ui/motion.js`. Ninguna mueve nada si el lector pide menos movimiento, en su sistema o en Configuración.

- `scrollBehavior()`: todo desplazamiento animado la usa; no se escribe `behavior: 'smooth'`.
- `viewTransition(nombre, cambio)`: paso entre dos estados de la página. `theme` cambia todos los colores a la vez; `atlas` hace crecer o encoger el mapa entre la esquina y el lienzo.
- `enlarge` y `usePictureDialog`: la imagen crece desde su sitio y vuelve a él al cerrar.
- `settle(nodo)`: texto nuevo en el mismo sitio.
- `useTreeArrival`: la familia que se añade sale de su pariente; quien ya estaba se desliza. Por encima de 400 personas el árbol cambia de golpe.

En el mapa solo cambian de color, poco a poco, las tierras que cambian de manos.

## Piezas comunes

| Pieza | Dónde |
| --- | --- |
| Selector de vista y apartados | `src/ui/SegmentedControl.jsx` |
| Migas de pan | `src/components/Breadcrumbs.jsx` |
| Favorito | `src/ui/FavoriteStar.jsx` |
| Fuentes de una ficha | `SourcesCard` y `EvidencePanel` |
| Logotipo y corona | `src/components/SiteLogo.jsx` |
| Buscador de toda la web (⌘K o Ctrl K) | `src/features/search/SiteSearch.jsx` |
| Ficha breve al pasar por un nombre, y panel inferior en el móvil | `src/features/previews/NamePreviews.jsx` |

## El Atlas

- **Orden.** Arriba se busca y se elige la vista; en el lienzo, el árbol; a la derecha, la persona; abajo, el
  año. Los controles que mueven el lienzo están dentro de él, abajo a la izquierda, igual en el árbol y en el mapa.
- **Tarjeta.** Nombre, años y cargo, siempre en ese orden. La banda izquierda es el color de la casa. El nombre
  ocupa dos líneas como mucho. Un cónyuge en una tarjeta baja muestra los años solo si caben enteros.
- **Líneas.** Tres tonos: la familia de la persona elegida en burdeos (`--tree-line-close`), su ascendencia y
  descendencia en teja (`--tree-line-lineage`) y las demás en gris arena, más tenues. Las importantes se dibujan encima.
- **Tamaño.** El árbol abre al 100 % y va del 40 al 140 %. Se cambia con dos dedos, con Ctrl y la rueda o con las
  teclas + − 0. El punto bajo los dedos no se mueve.
- **Mapa.** La leyenda empieza por lo que se ve: cada color con sus territorios y los signos presentes; el método va
  plegado debajo. Se coloca en el lado con más sitio y el mapa encuadra los territorios en lo que queda libre. Una capa,
  como el Sacro Imperio, es una píldora arriba a la derecha.
- **Persona elegida.** Cabecera fija con retrato, nombre, sobrenombre, título, fechas y casa. La ficha solo cambia al
  elegir a otra persona, no al pasar por encima.
- **Móvil.** Una fila arriba y otra al alcance del pulgar. El menú de la web se abre desde la corona. La ficha es una
  hoja con tres alturas: una línea, media pantalla y pantalla entera. Un golpe rápido pasa a la altura siguiente;
  un arrastre lento se queda en la más cercana.
- **Carga.** `AtlasSkeleton.jsx` repite estas mismas medidas: si cambian aquí, cambian allí.

`tests/sistema-diseno.test.mjs` impide que vuelvan esquinas y sombras sueltas.
