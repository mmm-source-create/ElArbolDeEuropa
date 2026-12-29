# V15.6 · Carga y rendimiento del Atlas

Medido el 29 de diciembre de 2026 en `/es/persona/carlos-v?atlas=1`, con Chromium y la compilación de producción servida en local con gzip. «Móvil» es un iPhone 13 emulado con 4G (9 Mb/s, 60 ms) y el procesador cuatro veces más lento.

| | 15.4.0 | 15.6.0 |
|---|---|---|
| Código de arranque (gzip) | 2,61 MB | 1,89 MB |
| Datos del árbol (gzip) | 440 KB | 85 KB |
| Descargado antes de ver el árbol, móvil | 4,26 MB | 2,2 MB |
| Tiempo hasta el árbol, móvil | 12,1 s | 6,1 s |
| Tiempo hasta el árbol, ordenador | 3,9 s | 1,9 s |
| Elementos de la página en la primera pintura | 43.800 | 650 |
| Elementos de las líneas del árbol completo | 7.169 | 83 |

Las cifras de tiempo varían un 20 % entre pasadas.

## Qué lo frenaba

1. El árbol dibujaba sus 4.280 personas una vez, antes de medir la pantalla, y las quitaba al instante. `useTreeViewport` parte ahora de una ventana estimada.
2. Las más de 5.000 líneas se dibujaban siempre. Ahora, las que cruzan la vista (`pathBounds`).
3. Los datos del árbol repetían lo que se puede calcular (`treeBasePack.js`). El generador comprueba que al abrirlos dan lo mismo.
4. Las fuentes (0,9 MB) se pedían en toda visita. Ahora, al llegar a esa parte de la ficha o al filtrar por ellas.
5. El mapa viajaba con el árbol. Ahora es una descarga aparte.
6. Los textos de las historias, los mapas de asignación alemanes, las direcciones inglesas antiguas y la dirección de cada tamaño de retrato (`light-data` en `vite.config.js`).

## Respuesta de cada gesto

Milisegundos hasta que la pantalla responde, en Chromium con el procesador cuatro veces más lento.

| Gesto | Antes | Después |
|---|---|---|
| Elegir a una persona | 1.872 | 616 |
| Pasar por encima de una tarjeta | 136 | 48 |
| Alejar el árbol | 632 | 168 |
| Escribir en el buscador | 360 | 256 |
| Cambiar de año | 800 | 536 |
| Pasar al mapa | 512 | 600 |

Pasar al mapa tarda algo más la primera vez, porque el mapa ya no viaja con el árbol.

## Lo que queda

- Cambiar de año y pasar al mapa siguen por encima de lo recomendado en un equipo lento.

- El objetivo de 1,5 MB pide partir los datos de las personas: `personas.js`, los lotes y las biografías cortas son más de la mitad de lo que queda.

## Visitantes reales

Cloudflare Web Analytics, del 22 al 29 de diciembre de 2026, antes de estos cambios. Percentil 75.

| | Mayor contenido visible (LCP) | Respuesta (INP) | Saltos (CLS) |
|---|---|---|---|
| Ordenador (3.040 mediciones) | 1,8 s | 200 ms | 0 |
| Móvil (1.800) | 0,8 s | 200 ms | 0 |
| Portada y Atlas en español, `/es` (516) | 1,2 s | 672 ms | 0 |
| Portada y Atlas en inglés, `/en` (333) | 2,2 s | 560 ms | 0,006 |
| Ficha de Carlos V (39) | 1,7 s | 712 ms | 0,007 |

La carga y los saltos están dentro de lo recomendado (2,5 s y 0,1). La respuesta no lo está en las direcciones que abren el Atlas: lo recomendado son 200 ms. Los puntos 1 y 2 atacan justo eso; hay que repetir la consulta una semana después de publicar.
