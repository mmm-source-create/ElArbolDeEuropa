# Crowny

Crowny es la corona del logo con ojos, brazos y piernas. El dibujo es de Manuel; las doce poses originales están en `src/components/crowny/original/`. El logo y el icono de la pestaña siguen siendo la corona sin ojos.

## Dónde aparece

| Pose | Página |
| --- | --- |
| 03 ¿Y ahora? | Búsquedas sin resultados (portada, personas, territorios) y personas sin conexión documentada |
| 04 Fuera del mapa | Página 404 |
| 05 Una pista | Índice del laboratorio y ayuda «¿Gobernaba o solo tenía el título?», al abrir en el mapa una región con pretensiones |
| 07 Genealogía | Ayuda «Cómo conectar a dos personas», en el modo de conexiones |
| 10 A la carrera | Carga del Atlas, solo pasados tres segundos |
| 12 Gracias | Agradecimientos |

No aparece en biografías, documentación, bibliografía, historias, acontecimientos ni sobre los mapas, ni flota en una esquina. Las dos ayudas (`CrownyTip`) se cierran con su botón y no vuelven a salir en ese navegador; las cerradas se guardan en `eade.crownyTips.v1`.

## Cómo se usa

- `<Crowny pose={duda} size={112}/>`, con la pose importada de `src/components/crowny/poses/`.
- Es decorativo: el texto de al lado debe entenderse sin él.
- Dos tintas: burdeos en modo claro y crema en modo oscuro. No se redibuja ni se le añade una boca.
- Para usar otra pose, añádela a `USED` en `scripts/assets/crowny-poses.mjs` y ejecuta el script. `tests/crowny.test.mjs` comprueba que los trazos son los originales.
