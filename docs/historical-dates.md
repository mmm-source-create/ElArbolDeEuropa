# Fechas históricas / Historical dates

Desde la 6.4.2, cada fecha nueva debe conservar toda la precisión que permita su fuente: año, mes y día cuando se conocen; ambos extremos cuando el acontecimiento dura un periodo. La fuente y el pasaje deben justificar cada extremo. Una fecha aproximada o discutida conserva esa condición. El año por sí solo sigue siendo válido cuando la investigación no permite precisar más.

From 6.4.2, new dates retain the greatest precision supported by their sources: year, month and day when known, and both endpoints for an event lasting a period. Each endpoint needs a source locator. Approximate and disputed dates retain those qualifications. Year-only dates remain valid when further precision cannot be established.

## Calendarios / Calendars

`src/domain/time/historicalDates.js` reconoce `juliano`, `gregoriano` y `no_determinado`. Se conserva la fecha civil de la fuente, junto a su calendario. No basta con aplicar 1582 como corte universal: la adopción gregoriana varió según el territorio. La transición de Roma sirve para los pontificados de esta entrega; Gregorio XIII comienza en calendario juliano y termina en gregoriano. Las fechas anuales heredadas del mapa conservan su función y no adquieren automáticamente precisión diaria.

The model recognises Julian, Gregorian and undetermined calendars. Civil dates retain their source calendar. Gregorian adoption must be checked for the relevant jurisdiction; 1582 is not a universal cutoff. This release uses Rome’s transition for the pontificates, including Gregory XIII’s term across both calendars. Existing annual map dates retain their purpose without acquiring invented daily precision.

La comparación de días usa un número entero de día para fechas completas con calendario conocido. Evita las conversiones implícitas de `Date`, los husos horarios y el calendario gregoriano aplicado retrospectivamente. El 4 de octubre juliano de 1582 precede inmediatamente al 15 de octubre gregoriano. La aritmética permite comparar fechas; no demuestra la certeza de un dato ni decide qué aniversario moderno mostrar.

Complete dates with known calendars can be compared through an integer day number. No timezone or implicit JavaScript calendar conversion is involved. Calendar arithmetic does not establish historical certainty or decide how a future anniversary should be observed.

## Registro / Record

Una fecha contiene `valor` (`AAAA`, `AAAA-MM` o `AAAA-MM-DD`), `precision` (`ano`, `mes`, `dia`), `calendario` y `certeza` (`documentada`, `aproximada`, `discutida`). Puede tener `alternativas` o un `intervaloIncertidumbre` con `desde` y `hasta`. El intervalo expresa cuándo pudo ocurrir un hecho: **no es la duración del acontecimiento**.

A date contains a civil value, precision, calendar and certainty. Alternatives and an uncertainty interval may be recorded. An uncertainty interval describes when an event may have happened; it is not the event’s duration.

`src/data/historicalEvents.js` reúne los acontecimientos. Cada uno tiene un ID estable, tipo, título en ambos idiomas, personas relacionadas, `inicio`, `fin` si duró un periodo, fuentes con `locator` y `locatorEn`, y un destino existente. Los nacimientos y fallecimientos no utilizan `fin` para representar incertidumbre. Las notas públicas también deben existir en ambos idiomas.

The event registry contains stable IDs, bilingual titles and notes, related people, a beginning, an ending for durations, precise bilingual source locators and an existing destination. Births and deaths do not use an event ending to represent uncertainty.

## Integración / Integration

- Fechas vitales: `documentacion.fechas`, con el formato detallado `tipo: 'precisa'` o el intervalo documental existente. El formato público se localiza en español e inglés.
- Gobiernos: se conservan `desde` y `hasta` para el mapa anual; `desdeFecha`, `hastaFecha` y sus calendarios aportan precisión. `dateSources` documenta cada extremo. Un pontificado institucional completo no amplía automáticamente el gobierno territorial efectivo.
- Cambios del mapa: los periodos anuales revisados siguen siendo explícitos. Una investidura ocurrida dentro de un año no convierte todo ese año en una fase exacta al día.
- Comprobación: `npm run audit:historical-dates`, incluida en `audit:build`, verifica el registro; el contrato de datos comprueba los campos detallados de personas y mandatos.

Vital dates use the existing documentary system with detailed dates or uncertainty intervals. Governments retain annual map bounds and add precise civil endpoints, per-end calendars and individual source locators. Institutional pontificates remain distinct from territorial rule. The event audit and data contract validate these representations during the build.

## Efemérides pendientes / Future anniversaries

La 6.4.2 aporta 114 registros: 76 pontificados de la sucesión romana, cinco pontificados rivales, diez fechas vitales, once sedes vacantes y doce acontecimientos e investiduras. La portada de efemérides sigue pendiente. Su diseño deberá decidir cómo presentar aniversarios julianos, fechas conmemorativas, conversiones y alternativas discutidas, y excluir de la coincidencia diaria los registros sin día y mes conocidos.

Release 6.4.2 supplies 114 records. The homepage anniversary feature remains planned. It will need an explicit policy for Julian anniversaries, commemorative dates, conversions and disputed alternatives; records without a known day and month cannot match a daily anniversary automatically.

## Selección 6.4.3 / Selection 6.4.3

[Los cien acontecimientos](reviews/6.4.3-events.md) ([English](reviews/6.4.3-events-en.md)) se conservan en `src/data/datedEvents643.json`. `KEY_EVENTS_643` identifica esta selección editorial; `HISTORICAL_EVENTS` reúne los 214 registros de ambas entregas. `eventoBaseId` enlaza un acto concreto con el acontecimiento amplio de la cronología, sin sustituir sus fechas anuales. La tabla de transcripción y su ensamblador están en `scripts/research/release643/`.

The hundred-event selection is stored separately and exported as `KEY_EVENTS_643`. The complete registry contains 214 records. A concrete act can reference a broader timeline event through `eventoBaseId`, without replacing its annual scope. Source transcription and the reproducible builder live in `scripts/research/release643/`.

`equivalencias` contiene fechas civiles que representan el mismo día en calendarios diferentes. Se comprueba su igualdad mediante el número de día; **no son fechas discutidas**. `alternativas` conserva las propuestas históricas discrepantes, como los días atribuidos al Edicto de Nantes. `hitos` permite registrar actos separados de un proceso, cada uno con fecha, título bilingüe y fuentes: los capítulos de Metz de la Bula de Oro se promulgaron en diciembre, tras los de Núremberg de enero. El intervalo completo de Trento contiene sus etapas y suspensiones.

`equivalencias` holds civil dates denoting the same day in different calendars, verified through their day numbers. `alternativas` preserves conflicting proposed dates. `hitos` records separate dated acts within a process, with bilingual titles and evidence. These distinctions keep calendar conversion, historical uncertainty and event duration separate. The full Trent interval contains its phases and suspensions.

La futura selección diaria deberá revisar cada acto y evitar contar dos veces registros que se solapen, como un pontificado y la elección con la que comienza. Las fechas sin día conocido y las propuestas discutidas necesitan una presentación propia.

Future daily selection must review each act and avoid counting overlapping records twice, such as a pontificate and its opening election. Month-only dates and disputed proposals require their own presentation.
