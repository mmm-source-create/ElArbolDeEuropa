# Estilo visual: letra y color

Regla para toda la web, Atlas incluido, en los dos idiomas y en los dos temas.
Una página nueva usa estas variables y no declara letras ni colores propios.

## Logotipo

El cuadrado con la corona, el nombre y el subtítulo son una sola pieza, en los dos idiomas:

- El nombre y el subtítulo tienen el mismo ancho y juntos ocupan el alto del cuadrado, desde las letras
  altas del nombre hasta la parte más baja de la «g». El bloque va algo más bajo que el cuadrado, para que
  quede el mismo espacio sobre las mayúsculas que bajo la última línea de texto: así se ve centrado. Solo la tilde de «Árbol» sale por arriba, para que
  el logotipo mida casi lo mismo en los dos idiomas.
- Las letras son DM Sans convertida en trazos: 700 el nombre y 400 el subtítulo. No se escribe el
  logotipo con texto ni se cambian por separado el tamaño, el color o la separación de sus partes.
- En la web se usa `SiteLogo.jsx`. Fuera de ella, los archivos de `public/brand/`:
  `lockup-<idioma>-claro.svg` sobre crema y `-oscuro.svg` sobre fondo oscuro.
- Alto: 36 px en ordenador, 30 px en móvil y 26 px en los móviles estrechos. Por debajo de 340 px de
  pantalla, y en los iconos, queda solo el cuadrado con la corona.
- En inglés, la H de «Historical» entra un poco respecto a la T: pegada al borde parece salirse.
- Al compartir un enlace sale el logotipo solo sobre burdeos, sin cuadrado (`tarjeta-es.png` y `tarjeta-en.png`).
  La corona va algo más alta que las letras, porque su base pesa más que las puntas.
- El cuadrado lleva las esquinas redondeadas con curvatura continua (G2): la recta pasa a la curva poco a
  poco, sin el salto de un arco de círculo. Es la misma forma en la cabecera y en el icono de la pestaña
  (`favicon*.png` y `favicon.ico`, que dibuja `scripts/assets/favicons.mjs`). Si cambia el icono, hay que
  subir la `v` de sus enlaces en `index.html`, porque los navegadores lo guardan por su dirección.
  `apple-touch-icon.png` sigue cuadrado: el teléfono recorta sus propias esquinas.
- Los dibuja `scripts/assets/brand_lockup.py`; `scripts/assets/og-card.mjs` convierte la tarjeta en imagen.

## Letra

| Oficio | Letra | Variable | Dónde |
| --- | --- | --- | --- |
| Títulos grandes | Cormorant Garamond 600 | `--eade-display` | Títulos y cifras destacadas de 28 px o más |
| Títulos pequeños | DM Sans 600–700 | `--eade-title` | Tarjetas, apartados y cualquier título por debajo de 28 px |
| Lectura | Iowan Old Style, Palatino o Georgia | `--eade-serif` | Párrafos de biografías, historias y relatos |
| Controles | DM Sans | `--eade-sans` | Menús, botones, filtros, fechas, datos, árbol y mapa |

- Cormorant no se usa por debajo de 28 px ni en párrafos: sus trazos finos casi
  desaparecen y sus minúsculas son bajas. Los títulos medianos usan `--fs-display-md`
  (32 px) y los pequeños `--fs-title` (19 px) con `--eade-title`.
- Los rótulos van en minúscula con mayúscula inicial y en gris, sin mayúsculas sostenidas, letras espaciadas
  ni dorado: Manuel lo confirmó el 26 de diciembre de 2026 («antes era como que te gritaba el texto»).
  El laboratorio de Moving Polygons conserva los suyos.
- Los años y las cifras van alineados con las mayúsculas. Los dos archivos latinos
  de Cormorant ya llevan ese juego de cifras: si se cambian, hay que repetirlo.
- Las letras se sirven desde la propia web. Las de sustitución tienen las mismas
  medidas para que la página no salte al cargar.

## Color

Los colores están en `src/styles/theme.css` y los del tema oscuro en
`src/features/settings/preferences.css`.

- Fondo crema: `--eade-paper`, `--eade-paper-soft` y `--eade-paper-bright`.
- Texto: `--eade-ink` y `--eade-muted`.
- Burdeos: `--eade-wine` para texto y bordes, `--eade-wine-fill` para rellenos
  con texto claro.
- El texto normal mantiene un contraste mínimo de 4,5 en ambos temas.
- Cada historia tiene un tono (`--story-vino`, `azul`, `verde`, `ciruela`, `teja`, `pizarra`, en
  `storyCover.css`), elegido en `src/content/historias/portadas.js`. Encima, siempre letra clara.
- Los colores del mapa y de las casas no siguen esta tabla: significan algo.

`tests/estilo-visual.test.mjs` impide que vuelvan letras o colores sueltos.

Las medidas, formas y estados están en `sistema-diseno.md`.
