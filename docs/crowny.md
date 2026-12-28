# Crowny

Crowny es la corona del logo con ojos, brazos y piernas. El personaje es el de la lámina «The Crown Critter» que eligió Manuel, y sus objetos (mapa, brújula, lupa y red de personas) salen de la lámina «Crowny — Estudio de personaje»; el ábaco, que no estaba en ella, se compuso para Estadísticas a petición suya. Las siete poses de la web están en `src/components/crowny/original/`. El logo y el icono de la pestaña siguen siendo la corona sin ojos.

## Dónde aparece

| Pose | Página |
| --- | --- |
| `duda` | Búsquedas sin resultados (portada, personas, territorios) y personas sin conexión documentada |
| `perdido`, con mapa y brújula | Página 404 |
| `lupa` | Índice del laboratorio y ayuda «¿Gobernaba o solo tenía el título?», al abrir en el mapa una región con pretensiones |
| `genealogia`, con la red de personas | Ayuda «Cómo conectar a dos personas», en el modo de conexiones |
| `carrera` | Carga del Atlas, solo pasados tres segundos |
| `gracias`, con el corazón | Agradecimientos |
| `abaco`, haciendo cuentas | Estadísticas |

No aparece en biografías, documentación, bibliografía, historias, acontecimientos ni sobre los mapas, ni flota en una esquina. Las dos ayudas (`CrownyTip`) se cierran con su botón y no vuelven a salir en ese navegador; las cerradas se guardan en `eade.crownyTips.v1`.

## Cómo se usa

- `<Crowny pose={duda} size={112}/>`, con la pose importada de `src/components/crowny/poses/`.
- Es decorativo: el texto de al lado debe entenderse sin él.
- Una tinta: burdeos en modo claro y crema en modo oscuro. Los ojos son huecos y dejan ver el fondo. La boca es el hueco entre la corona y su base; no se le añade otra. Los ojos van siempre lisos, sin pupila ni brillo: redondos de frente y ovalados en acción.
- Para usar otra pose, guarda su SVG en `original/`, añádela a `USED` en `scripts/assets/crowny-poses.mjs` y ejecuta el script. `tests/crowny.test.mjs` comprueba que los trazos son los originales.
