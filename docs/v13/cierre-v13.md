# V13 · Comparación al cierre

La V13 se aprobó el 23 de diciembre de 2026 y se cerró el mismo día. Este documento compara cada objetivo del plan con lo medido al terminar. Las cifras salen del panel de completitud (`public/interno/completitud.json`, explicado en el [plan V11](../v11/plan-v11.md)) y del paquete publicado en Cloudflare.

## Objetivos

| Medida | Al empezar | Objetivo | Al cerrar |
| --- | ---: | ---: | ---: |
| Archivos libres en Cloudflare (de 20.000) | 1.064 | 2.000 o más | 5.895 |
| Casas en esbozo | 400 | menos de 300 | 294 |
| Territorios del mapa con dos gobernantes o menos | 624 | menos de 400 | 388 |
| Acontecimientos completos | 60 | 90 | 90 |
| Retratos nuevos | 0 | 100 o más | 166 |
| Biografías nuevas con fuente | 0 | – | 117 |
| Casas con mapa dinástico | 0 | 8 | 25 |
| Galerías de armas | 0 | 10 | 10 |

De las 2.672 personas que no tenían retrato al empezar, 166 ya lo tienen. El total sin retrato es ahora de 2.765 porque la fase 13.5 añadió 259 gobernantes, casi todos medievales y sin imagen conocida.

## Fichas

| Tipo | Fichas | Completas | Casi | A medias | Esbozo |
| --- | ---: | ---: | ---: | ---: | ---: |
| Personas | 4.171 | 674 | 728 | 1.791 | 978 |
| Casas | 611 | 143 | 173 | 1 | 294 |
| Territorios | 947 | 499 | 272 | 33 | 143 |
| Acontecimientos | 90 | 90 | 0 | 0 | 0 |
| Historias | 69 | 69 | 0 | 0 | 0 |

## Fases

| Fase | PR | Resultado |
| --- | --- | --- |
| 13.0 · Capacidad de Cloudflare | #341, #342 | Los retratos se sirven desde un Worker propio |
| 13.1 y 13.2 · Ficha y mapa dinásticos | #344, #346 | Ramas, mapa y ficha mayor en 25 casas |
| 13.3 · Casas en esbozo | #346 | Textos breves con fuente, en español y en inglés |
| 13.4 · Instituciones y territorios que son parte de otro | #343 | «Quién gobernaba» en 148 territorios |
| 13.5 · Gobernantes | #345, #347 | 259 personas nuevas |
| 13.6 · Esferas | #346 | Luis XIV, Pedro I y Catalina II |
| 13.7 · Acontecimientos | #351 | Treinta páginas nuevas con imagen |
| 13.8 · Armas, biografías y retratos | #348, #349, #350 y la PR de cierre | Diez galerías, 45 escudos, 117 biografías y 166 retratos |
| 13.9 · Cierre | la PR de cierre | Revisión de enlaces, móvil y peso |

## Revisión final

- **Enlaces:** se recorrieron 13.886 páginas del paquete. Solo cinco direcciones de casas fallaban, en 54 fichas inglesas, y están corregidas con su prueba.
- **Móvil y accesibilidad:** doce páginas de distinto tipo, a 375 píxeles de ancho. Ninguna se desborda, y no faltan textos alternativos, nombres de botones ni etiquetas. En los índices de historias y en las fichas de territorios los títulos saltan un nivel, sin afectar a la lectura.
- **Atlas:** el arranque pesa 2,41 MB comprimido, con un límite de 2,75.

## Qué queda

- **Retratos:** unas 990 personas más tienen imagen en Wikidata sin revisar. Commons rechaza las descargas desde la nube.
- **Biografías:** a unas 50 fichas importantes les falta una fuente legible desde el entorno.
- **Buscadores:** la revisión de Search Console y Bing a los 28 días toca a partir del 10 de enero de 2027 ([seguimiento](../v8/seguimiento-842.md)).
