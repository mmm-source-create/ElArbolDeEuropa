# Estilo visual: letra y color

Regla para toda la web, Atlas incluido, en los dos idiomas y en los dos temas.
Una página nueva usa estas variables y no declara letras ni colores propios.

## Letra

| Oficio | Letra | Variable | Dónde |
| --- | --- | --- | --- |
| Títulos | Cormorant Garamond 600 | `--eade-display` | Nombre del sitio, títulos y cifras destacadas de 20 px o más |
| Lectura | Iowan Old Style, Palatino o Georgia | `--eade-serif` | Biografías, historias, relatos y sus títulos pequeños |
| Controles | DM Sans | `--eade-sans` | Menús, botones, filtros, fechas, datos, árbol y mapa |

- Cormorant no se usa por debajo de 20 px ni en párrafos: sus minúsculas son
  bajas y finas. Sus títulos pequeños usan `--fs-display-sm` (26 px) o
  `--fs-display-md` (32 px).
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
