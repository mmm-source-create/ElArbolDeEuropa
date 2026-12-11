# V7 · Fechas no anuales, calendarios y mapas mensuales

Propuesta de la 6.5.2 para preparar la V7. La V7 debe mostrar datos no anuales: mandatos y mapas al menos
mensuales desde 1789. El Atlas terminará el **31 de diciembre de 1815**.

## 1. Situación en la 6.5.2

- **Dos niveles de fecha.** Cada gobierno tiene un año de inicio y otro de fin (`desde`, `hasta`), que son los
  que usan hoy el mapa, los filtros y la línea temporal. Puede añadir límites exactos (`desdeFecha`,
  `hastaFecha`) con su calendario y su fuente. Desde la 6.5.2 un límite exacto puede tener solo mes
  (`AAAA-MM`) cuando la fuente no da el día.
- **El mapa es anual.** `commonMapTimeline.json` guarda 601 años (1200–1800) y el Atlas se mueve de año
  en año. Las fechas exactas se ven en las fichas y en la evidencia, pero todavía no cambian el mapa.
- **El periodo napoleónico está incompleto.** El Atlas acaba en 1800. Faltan, entre otros, el Imperio
  francés y los reinos creados por Napoleón (Holanda, Westfalia, Italia, Nápoles de José y de Murat, la
  España de José I) y el ducado de Varsovia.
- **Precisión entre 1789 y 1815** (`npm run audit:napoleonic-dates`): de 231 límites de gobierno, 99 tienen
  día, 2 tienen mes y 130 solo año, repartidos entre 44 personas. Antes de la 6.5.2 ninguno tenía fecha exacta.

## 2. Calendarios: reglas en vigor desde la 6.5.2

1. **Cada fecha conserva el calendario de su fuente.** No se convierte en silencio.
2. **Eje común: el número de día absoluto** (día juliano), calculado sin `Date` de JavaScript
   (`src/domain/time/calendars.js`). Así se pueden ordenar y comparar una fecha rusa y una francesa.
3. **Las equivalencias se calculan, no se escriben.**
   - Una fecha juliana posterior al 15 de octubre de 1582 se muestra con su día gregoriano, por ejemplo
     «6 de noviembre de 1796 (17 de noviembre de 1796 gregoriano)».
   - Una fecha francesa entre el 22 de septiembre de 1792 y el 31 de diciembre de 1805 se muestra con su día
     del calendario republicano, por ejemplo «25 de diciembre de 1799 (4 de nivoso del año VIII)».
   - Las equivalencias escritas a mano en los acontecimientos deben coincidir con el cálculo; la auditoría lo
     comprueba.
4. **Calendario en vigor por territorio.** El contrato de datos rechaza un límite exacto cuyo calendario no
   estuviera vigente en ese territorio ese día. Fechas de entrada en vigor del gregoriano:
   - **15 de octubre de 1582:** Estados Pontificios, reinos hispánicos, Portugal, Polonia-Lituania y
     Estados italianos.
   - **20 de diciembre de 1582:** Francia.
   - **1 de marzo de 1700:** Dinamarca-Noruega y los Estados protestantes del Imperio.
   - **14 de septiembre de 1752:** Gran Bretaña e Irlanda.
   - **1 de marzo de 1753:** Suecia. Su calendario propio de 1700–1712 no se juzga.
   - **Rusia** sigue en juliano hasta 1918.

   Los territorios sin una fecha de adopción establecida no se juzgan.
5. **No hay fechas gregorianas anteriores a la reforma.** Una fecha gregoriana anterior al 15 de octubre de
   1582 sería una conversión proléptica y la auditoría la rechaza.
6. **El año empieza el 1 de enero.** Las fuentes inglesas anteriores a 1752 (año que empezaba el 25 de
   marzo), venecianas (*more veneto*, 1 de marzo) y florentinas (25 de marzo) se registran con el año
   moderno. Los casos de enero a marzo ya registrados (Isabel I, Jacobo I, Carlos I y los dogos) proceden de
   fuentes que usan el año moderno.

Revisión de la 6.5.2:
- Las 920 fechas exactas existentes cumplen estas reglas: ninguna gregoriana anterior a 1582, todas las
  equivalencias coinciden y ningún límite contradice el calendario de su territorio.
- Se añaden 100 límites exactos de gobierno a 18 personas.
- Las fechas rusas (Catalina II, Pablo I, Alejandro I) quedan en juliano, con su día gregoriano calculado.

## 3. ¿Cambiar el sistema solo en el periodo napoleónico o en todo el Atlas?

**Recomendación: un solo modelo temporal para todo el Atlas y una granularidad de interfaz que se adapta al
periodo.**

- **Modelo único.** Todos los límites se guardan como intervalos de días con su precisión (día, mes o año) y
  su calendario. No conviene tener dos sistemas, uno anual hasta 1788 y otro mensual después: la lógica de
  mandatos, filtros, sucesiones y mapa tendría que duplicarse, y cada mandato que cruza 1789 (Jorge III,
  Francisco II, Pío VI) quedaría partido entre ambos.
- **Interfaz adaptativa.** Hasta 1788 la línea temporal avanza por años, como ahora. Casi todos los datos
  medievales y modernos tienen precisión anual: un paso mensual mostraría doce mapas idénticos y daría una
  falsa sensación de exactitud. **Desde enero de 1789 hasta diciembre de 1815** la línea avanza por meses: 324
  pasos.
- **Saltar al siguiente cambio.** En cualquier periodo, un botón lleva al siguiente día con un cambio
  registrado, por ejemplo «19 de marzo de 1808 · abdicación de Carlos IV». Así se aprovechan las fechas
  exactas anteriores a 1789 sin cambiar la escala.

## 4. Selección de fecha

- **La barra de año pasa a ser una barra de fecha.**
  - En el tramo mensual muestra «marzo de 1808».
  - Las flechas avanzan un mes y Mayús + flecha avanza un año.
  - Inicio y Fin van a 1200 y a diciembre de 1815.
- **Enlaces.** La URL conserva `anio` y añade `fecha=1808-03`. Los enlaces y las vistas guardadas anteriores
  siguen abriendo el mismo año.
- **Qué muestra un mes.** El mapa y la lista de gobiernos muestran la situación **al final del mes**
  seleccionado. Debajo, «Cambios en este mes» lista los relevos fechados dentro del mes, con día y
  calendario. Es una regla explícita y fácil de explicar: no promedia ni elige un día intermedio.
- **Límites solo anuales dentro del tramo mensual.** Por ejemplo, un relevo «1806» sin mes. No se inventa el
  1 de enero ni el 31 de diciembre: durante los doce meses de ese año el mandato aparece como «fecha no
  precisa» (trama rayada en el mapa y aviso en la ficha). La auditoría de la V7 exigirá que estos casos
  desaparezcan.
- **Calendario de la interfaz.** El selector usa el calendario civil de Europa occidental: juliano hasta el 4
  de octubre de 1582 y gregoriano después. Las fichas muestran siempre la fecha de la fuente y, cuando
  procede, su equivalencia calculada.

## 5. Mapas

- **Puntos de cambio en lugar de fotos mensuales.** El generador no debe calcular 324 mapas, sino el mapa
  en cada día de cambio entre 1789 y 1815: el conjunto de límites exactos de gobierno y de cambios
  cartográficos fechados. El mes muestra el último punto de cambio anterior o igual a su último día. El
  formato por tramos de `commonMapTimeline.json` sirve si sus índices pasan de años a números de día.
- **Cambios territoriales con fecha propia.** La cartografía EU V asigna territorios por año. Para la V7 hay
  que fechar los cambios del periodo distinguiendo firma, ratificación, ocupación y entrega efectiva:
  - Campo Formio, 17 de octubre de 1797;
  - Lunéville, 9 de febrero de 1801;
  - Presburgo, 26 de diciembre de 1805;
  - Tilsit, 7 y 9 de julio de 1807;
  - Schönbrunn, 14 de octubre de 1809;
  - las anexiones francesas de 1810;
  - París, 30 de mayo de 1814;
  - el Acta final de Viena, 9 de junio de 1815;
  - París, 20 de noviembre de 1815.

  El mapa debe seguir distinguiendo control efectivo y título, como ya hace con `condicion`.
- **Rendimiento.** Unos 150–250 puntos de cambio sobre las 7.647 celdas actuales son del mismo orden que los
  601 años de hoy.

## 6. Trabajo pendiente para la V7

1. **Completar la precisión de 1789–1815.** Tras la 6.9.0 quedan 66 límites solo anuales, de 349: los gobiernos de 1801–1815 añadieron 54 límites en la 6.8.0 y 63 en la 6.9.0, casi todos con día; el único nuevo sin día es la entrada de Fernando III en Salzburgo (1803). Cada uno
   figura en `NAPOLEONIC_PENDING` con el motivo por el que aún no tiene día, y
   `npm run audit:napoleonic-dates -- --pending` los lista con su motivo:
   - Elecciones imperiales de Leopoldo II y Francisco II: para Francisco II la ADB da el 7 de julio de 1792 y
     falta una segunda fuente.
   - Países Bajos austriacos (revuelta de 1789–1790 y conquista de 1794) y sus gobernadores.
   - Lodovico Manin: el *Dizionario Biografico* da «9 maggio 1789» y Archontology, el 9 de marzo.
   - Estanislao Augusto, Pedro Biron (calendario de la abdicación), Federico Augusto de Anhalt-Zerbst y Carlos
     Federico de Baden (electorado de 1803 y gran ducado de 1806): falta una fuente con el día.
   - Jerónimo Bonaparte en Westfalia (1807–1813), la salida de Murat de Berg (1808) y la de Elisa de Lucca
     (1814): las fuentes leídas solo dan el año.
   - Reyes de Kartli-Kajetia e Imericia: falta el día con su calendario juliano.
   - Tramos que hay que revisar antes de fecharlos: Saboya tras la anexión francesa de 1792, Hannover después
     de 1806, Venecia austriaca, Cléveris y el Palatinado.
   - Resueltos en la 6.7.0: Selim III, Abdülhamid I, Saboya-Cerdeña, Toscana, Nápoles, Pío VI y Pío VII,
     Hércules III de Módena, Noruega, Guillermo V y Guillermo I de Orange, Jorge III, Sajonia, Hesse-Kassel,
     Mecklemburgo y Württemberg. En la 6.8.0: Transilvania y Galitzia (el corte de 1800 desaparece) y la
     cesión de Berg a Murat, el 15 de marzo de 1806.
2. **Ampliar el Atlas hasta el 31 de diciembre de 1815.** Hecho en la 6.10.0 (`src/cartography/napoleonic/`):
   - Reglas:
     - cada celda parte del mapa revisado de 1800 y solo cambia por un traspaso fechado con su fuente;
     - una celda sin traspaso conserva la autoridad de 1800, y el inspector lo dice;
     - el mapa muestra la situación de fin de año;
     - una ocupación militar sin más no se dibuja; una ocupación o un gobierno provisional que sustituyó a la
       administración se dibuja como control disputado;
     - una celda partida por una frontera nueva sigue al lugar que le da nombre (Mühldorf, por ejemplo, sigue a
       Salzburgo);
     - el marco del Sacro Imperio termina en 1805.
   - Fuera, por falta de fuente leída o de celda propia:
     - la ocupación de Portugal (1807–1808);
     - Serbia, que los mapas de IEG-Maps no separan del Imperio otomano;
     - las ocupaciones francesas de la Pomerania sueca y la prenda de Wismar (1803);
     - el Brisgovia de Módena-Este (1803–1805);
     - Olivenza, sin celda propia;
     - lo que entró en vigor en 1816: el Palatinado y la Hesse renana siguen bajo administración conjunta,
       Salzburgo sigue en Baviera y el ducado de Westfalia, en Hesse-Darmstadt.
3. **Fechar los cambios cartográficos** del apartado 5. Hecho en la 6.11.0 (`src/cartography/napoleonic/dates1815.js`):
   - De los 155 traspasos, 71 tienen día y 4 mes, cada uno con su suceso (firma, decreto de anexión,
     capitulación, levantamiento…) y el pasaje de su fuente. Todas las fechas son gregorianas, como las dan las
     fuentes.
   - Los tratados se fechan el día de la firma: los textos leídos no dan el de la ratificación ni el de la
     entrega. Si la entrega fue al año siguiente (Presburgo en 1806, la cesión de Salzburgo a Baviera en 1810),
     el traspaso queda con solo el año.
   - Los 80 traspasos con solo el año se dibujan el 31 de diciembre, como en el mapa anual, y los meses
     anteriores de ese año quedan marcados como imprecisos en esas celdas. Cada uno tiene su motivo (`UNDATED_REASONS`).
   - Un traspaso conocido por el mes se dibuja desde el último día del mes.
   - `src/generated/commonMapDays.json` calcula el mapa en cada punto de cambio de 1789–1815: el 31 de diciembre
     de cada año hasta 1800 y, desde 1801, el día de cada traspaso (58 puntos). Un mes muestra el último punto
     anterior o igual a su último día (`monthOnMap`).
   - El 31 de diciembre de cada año, el mapa por puntos de cambio coincide celda a celda con el anual.
4. **Cambiar el modelo y la interfaz.** Hecho en la 7.0.0 (`src/features/atlas/EuropeDateBar.jsx`,
   `src/domain/time/atlasDate.js`, `src/cartography/atlasChanges.js`):
   - la barra de fecha con paso adaptativo, «Cambios en este mes», «Siguiente cambio» y la URL con `fecha`;
   - el mapa, el inspector y «Quién gobierna» responden por el último día del mes; lo que solo se conoce por su
     año lleva el aviso «fecha no precisa» (rayado claro en el mapa);
   - la equivalencia entre el modo anual y el mensual se comprueba cada 31 de diciembre (6.11.0).
   - Hecho en la 7.0.6: la cronología, los protagonistas y la ficha responden por el mes (`sucesosEnMes`,
     `vidaEnDia` y `crownSituationOnDay`, en `src/domain/time/monthChronology.js`). Pendiente: la auditoría que exija que desaparezcan los
     límites y traspasos solo anuales de 1789–1815.
5. **Después de la 7.0.1: tres recomendaciones.**
   - Añadir los gobernantes que aún faltan en el mapa (Carlos de Baden desde 1811, Federico Guillermo de
     Brunswick desde 1813, Napoleón Luis en Berg) y una auditoría que falle si una celda con autoridad en
     1789–1815 no tiene gobernante ni motivo.
   - Fechar los 80 traspasos y 66 límites solo anuales, empezando por los que rayan áreas grandes (Venecia y
     Presburgo en 1806, Berg, Westfalia), y completar la Pomerania sueca entre Kiel y Viena, Portugal en
     1807–1808 y Serbia.
   - Llevar el mes a la cronología, los protagonistas y la ficha (`europaEnAnio` y `mandatoEn` por día), para
     que el reproductor muestre también los sucesos de cada mes.
6. **Endurecer la auditoría.** Hecho en la 6.7.0: `audit:napoleonic-dates` forma parte de `audit:build` y falla
   si un límite solo anual de 1789–1815 no tiene motivo documentado, o si un motivo ya no corresponde a ningún
   límite pendiente.

## 7. Entregas hasta la V7

La V7 se publica por partes. Cada entrega deja la web estable y, además, sigue precisando fechas en todo el
árbol, no solo entre 1789 y 1815: más días exactos sirven a los mapas mensuales y a las futuras efemérides.

| Entrega | Contenido |
|---|---|
| **6.6.0** (hecha) | Modelo temporal por días. Índice de efemérides. Auditoría de precisión. 30 límites exactos de gobierno y 23 nacimientos o muertes al día. |
| **6.7.0** (hecha) | 39 límites más con día o mes en 1789–1815, ocho años corregidos según la fuente y `audit:napoleonic-dates` estricta: los 61 límites solo anuales que quedan tienen motivo documentado. |
| **6.8.0** (hecha) | 34 gobiernos de 1801–1815 de personas que ya estaban en el árbol, con fuente y fecha: Reino Unido, Napoleón emperador y rey de Italia, los Bonaparte y Murat, los nuevos reinos y grandes ducados alemanes y las restauraciones de 1814. Cinco territorios nuevos y los cambios de rango de 1803–1815. Transilvania y Galitzia ya no se cortan en 1800. |
| **6.9.0** (hecha) | Ocho gobernantes de 1801–1815 que faltaban, completos (biografía, retrato, fuentes): Luis XVIII, Fernando VII, Mustafá IV, Mahmud II, Luis I y Carlos Luis de Etruria, María Luisa de Borbón y Cristián VIII. Varsovia, Elba, Salzburgo y Würzburgo como territorios nuevos, con el reino de Etruria. |
| **6.10.0** (hecha) | El Atlas llega al 31 de diciembre de 1815: 154 traspasos fechados con su fuente, de Lunéville al Acta final de Viena, sobre las 7.647 celdas del mapa de 1800. `COMMON_MAP_RANGE` y el mapa llegan a 1815. |
| **6.11.0** (hecha) | 71 traspasos de 1801–1815 fechados al día y 4 al mes, con su fuente; los demás, con su motivo. El mapa común de 1789–1815 por puntos de cambio (58), idéntico al anual cada 31 de diciembre. |
| **7.0.0** (hecha) | Barra de fecha con paso mensual desde 1789, «Cambios en este mes», URL con `fecha` y botón «siguiente cambio». El mapa, el inspector y «Quién gobierna» muestran el final del mes; lo solo anual, como «fecha no precisa». |
| **7.0.2** (hecha) | Napoleón y Napoleón Luis en Berg, Carlos de Baden y Federico Guillermo de Brunswick; `audit:ruler-gaps` (gobernante o motivo en cada celda de 1789–1815); 167 traspasos, 113 con día y 13 con mes; Portugal ocupado (1807–1808), Serbia insurgente (1804–1813, 1815) y Pomerania sueca hasta el 23 de octubre de 1815; marco del Sacro Imperio por días; guerras de coalición. |
| **7.0.3** (hecha) | Hannover con el color británico (1814–1815); reproductor sin selectores; Carlos Guillermo Fernando de Brunswick (1780–1806), Karađorđe (1804–1813) y Miloš Obrenović (desde 1815); 167 traspasos, 116 con día y 13 con mes. |
| **7.0.4** (hecha) | Año global hasta 1815 y un solo botón «Siguiente cambio» junto al reproductor; 365 límites de gobierno (331 con día, 24 con mes, 10 solo con año) y 167 traspasos (131 con día, 14 con mes, 22 solo con año), todos los anuales con motivo. |
| **7.0.5** (hecha) | Cuadro de fecha solo con los meses; ningún traspaso reúne días distintos: 176 traspasos (141 con día, 14 con mes, 21 solo con año); Fráncfort ciudad libre desde el 14 de diciembre de 1813 y Erfurt francés hasta 1814. |
| **7.0.7** (hecha) | Ulm (18 de mayo de 1810), Vieja Finlandia (23 de diciembre de 1811), Danzig (19 de febrero de 1814) y Corfú (26 de junio de 1814) fechados: 176 traspasos, 145 con día, 14 con mes y 17 solo con año. 14 batallas de 1792–1813 en la cronología mensual. |
| **7.0.6** (hecha) | El mes en la cronología, los protagonistas y la ficha: «En este mes» con los acontecimientos, nacimientos y muertes fechados del mes; protagonistas vivos al final del mes; ficha del Atlas con los gobiernos del último día del mes; 20 sucesos de 1789–1815 con día y fuente. |
| **7.16.1** (hecha) | Mapa por meses también en 1789–1800: 115 de los 239 cambios entre mapas anuales (2491 de 3262 celdas) se dibujan desde el día de su fuente o del límite de gobierno que los causa; los demás, el 31 de diciembre con su motivo (`audit:revolutionary-dates`). |
| **7.17.0** (hecha) | Dalberg, Berthier y Talleyrand en el árbol con sus gobiernos fechados al día: el mapa atribuye los Estados del príncipe primado, el Gran Ducado de Fráncfort, Neuchâtel y Benevento (247 autoridades con hueco, antes 251). |
| **7.18.0** (hecha) | Lippe (Leopoldo I y la regente Paulina) y Schaumburg-Lippe (Juliana y Jorge Guillermo) con gobernante en todo 1789–1815; retratos de Dalberg, Berthier, Talleyrand y los cuatro nuevos (245 autoridades con hueco). |
| **7.16.0** (hecha) | El Atlas («Árbol y mapa») también va mes a mes en 1789–1815: meses bajo el año global, árbol y recuentos por el último día del mes, mapa de la persona por ese día y reproductor por meses. |
| **7.0.1** (hecha) | Gobernantes que faltaban en el mapa (Federico VI en Schleswig y Holstein, Islandia y Feroe tras Kiel, Reino Unido desde 1801, Napoleón primer cónsul, Alejandro I en Finlandia); Suecia y Noruega con un solo color desde el 4 de noviembre de 1814; reproductor de meses; historial de cada región en el inspector; [documento generado de autoridades y traspasos](mapas-1801-1815.md). |

### Lo que añade la 6.6.0

- **Modelo por días** (`src/domain/time/dayModel.js`):
  - Cada límite se convierte en el intervalo de días en que puede caer, en su propio calendario: un día, un mes
    o un año civil. No se inventa ningún día ni mes.
  - `mandatoEnDia` responde «sí», «no» o «impreciso». Un día que cae dentro de un límite sin resolver es
    «impreciso»; es la base de la trama rayada prevista en el apartado 4.
  - Ambos extremos son inclusivos, como en el modelo anual: el día de una sucesión figuran el rey saliente y el
    entrante.
  - `mandatosAlFinalDelMes` y `cambiosEnMes` aplican la regla del final de mes y preparan «Cambios en este mes».
  - Una prueba comprueba que, para cada gobierno del árbol, el modelo diario coincide con el anual año a año.
- **Calendario del selector:** juliano hasta el 4 de octubre de 1582 y gregoriano desde el 15
  (`civilDay`, `civilRange`). Las fechas de las fuentes conservan su calendario.
- **Efemérides** (`src/domain/time/ephemerides.js`):
  - El índice reúne los nacimientos y muertes documentados al día, los límites exactos de gobierno y los
    acontecimientos fechados.
  - Una fecha aproximada o discutida no entra.
  - Cada aniversario se cuenta en el calendario de su fuente. Una fecha juliana posterior a 1582 lleva además
    su día gregoriano.
  - Sin interfaz todavía.
- **`npm run audit:date-precision`:** informe de la precisión de todas las fechas del árbol y de los días del
  año que ya tienen efemérides.
