# Investigación de 6.4.3 / Release research

`selection.psv` contiene cien entradas revisadas, con campos separados por `|`: clave, tipo, título español, título inglés, inicio, fin opcional, calendario, IDs de personas, URL, título de fuente, localizador español y localizador inglés. Los localizadores son descripciones del pasaje o campo concreto; no son citas literales extensas. Fuentes consultadas el 1 de diciembre de 2026.

`build-events.mjs` valida las identidades y las rutas bilingües, conserva las precisiones, añade las notas documentales y reproduce `src/data/datedEvents643.json` y las listas de revisión. Ejecutar desde la raíz después de generar `englishV6Runtime.json`:

```sh
node scripts/research/release643/build-events.mjs
npm run audit:historical-dates
```

La selección conserva dos entradas mensuales y seis periodos con ambos extremos. Las dos fases de la Bula de Oro son actos separados, no un acontecimiento continuo de enero a diciembre. Las equivalencias entre calendarios se comprueban mediante el modelo histórico; las fechas alternativas de Nantes expresan discrepancia bibliográfica. Los acontecimientos amplios heredados conservan su alcance anual.

## English

The pipe-separated transcription contains one hundred reviewed entries, including bilingual titles and source locators, civil dates and calendars, and existing person IDs. Locators describe the specific passage or catalogue field rather than reproducing long quotations. Sources were consulted on 1 December 2026.

Run the builder from the repository root after generating the English runtime. It reproduces the structured registry and both review lists, validates people and translated routes, and retains documentary precision. Two entries remain month-only, six contain both period endpoints, and separate acts, calendar equivalents and disputed dates retain distinct representations. Broad existing timeline events keep their annual scope.
