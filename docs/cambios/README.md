# Notas de cambios (desde la 9.0.0)

Cada rama que cambia algo visible, datos, mapas o páginas añade **una nota nueva** en esta carpeta, con un nombre propio que no choque con otras ramas (por ejemplo `obispos-de-colonia.md`). La rama no elige número de versión ni toca `package.json`, `docs/releases.md` ni `docs/releases/`.

Al fusionar la PR en main, el flujo «Publicar versión» (`.github/workflows/version.yml`) lee las notas nuevas, calcula el número siguiente a partir de la última etiqueta `vX.Y.Z`, crea la etiqueta y publica la versión en GitHub Releases con el texto de la nota. Si dos ramas se fusionan seguidas, cada una recibe su número en el orden de fusión, sin renumerar nada a mano.

La nota es también la explicación de la regresión: si la comparación con main (`scripts/audits/regresion.mjs`) encuentra diferencias de datos, mapas o páginas y la rama no trae nota, la CI falla.

## Formato

```markdown
---
tipo: menor
titulo: Los obispos de Colonia (1205–1801)
---

## Español

Qué cambia para el lector y por qué, con las fuentes.

## English

The same, in English.
```

- `tipo`: `mayor` (cambia la estructura del proyecto), `menor` (contenido o función nueva) o `parche` (correcciones).
- `titulo`: una línea, sin número de versión.
- `version` (opcional): fija el número cuando una entrega salta de serie, por ejemplo `version: 13.0.0`. Solo sirve para avanzar; si el número ya se ha superado, se aplica `tipo`.
- Las notas se quedan en la carpeta después de publicarse: son el historial. La versión que recibió cada una está en su GitHub Release y en su etiqueta.

## Planes y versiones

Desde la V10, el nombre de cada plan dejó de coincidir con el número publicado: casi todo salió dentro de la serie 10. Con la V13 vuelven a coincidir.

| Plan | Versiones publicadas | Fechas (diciembre de 2026) |
| --- | --- | --- |
| V9 | 9.0.0–9.14.0 | 15–19 |
| V10 | 10.0.0–10.7.0, con una revisión estética en la 10.12.1 | 19–21 |
| Entre planes: laboratorios, Nassau, Piastas, fichas y fuentes | 10.8.0–10.12.0 | 21 |
| V11 | 10.13.0–10.22.0, junto con el mapa polaco y los kazajos | 21–22 |
| V12 | 10.23.0–10.76.0 | 22 |
| Entre planes: índices, menú y cinco casas (Barcelona, Saboya, Oldemburgo, Wettin y Hohenzollern) | 10.77.0–10.83.1 | 22–23 |
| V13 | desde la 13.0.0 | desde el 23 |

Dentro de la V13, el número de versión no es el de la fase: una fase puede publicar varias versiones.

### V14: el plan de renovación y lo publicado

El plan de renovación de la interfaz repartía el trabajo en entregas numeradas de la 14.0.0 a la 14.9.0. Esas entregas se han publicado seguidas, sin huecos, así que desde la 14.6.0 el número del plan y el publicado no siempre coinciden:

| Entrega del plan | Versión publicada |
| --- | --- |
| Portada, controles comunes y acontecimientos | 14.4.0 |
| Fichas personales | 14.5.0 |
| Cifras y botón de la fecha en la portada (arreglo) | 14.5.1 |
| V14.6.0, territorios e índices | 14.6.0 |
| V14.9.0, historias | 14.7.0 |
| Rediseño de las dinastías | 14.8.0 |
| Retoques de historias, letra y pulido general | 14.9.0 |

La siguiente entrega sigue desde la última etiqueta publicada, aunque el plan le diera otro número.
