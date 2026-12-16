---
tipo: menor
titulo: Panel de cobertura para elegir los siguientes lotes
---

## Español

Cada build genera una página interna, `/interno/cobertura/` (noindex, fuera de los sitemaps y del menú). Mide qué le falta a la base:

- porcentaje de fichas con padre o madre, con retrato, con nacimiento o muerte revisados con fuente y con fecha al día con su pasaje, en total, por siglo de nacimiento y por casa;
- territorios vacíos (los que no tienen nada propio);
- territorios que el mapa común pinta durante muchos años·celda con cero, uno o dos gobernantes. Esta lista es la que elige los siguientes lotes de gobernantes: hoy la encabezan, en el Sacro Imperio, Münster, Colonia, Tréveris, Würzburg y Salzburgo.

El generador es `scripts/generate/generate-cobertura.mjs` y va al final de `npm run generate`. Los mismos datos se guardan en `/interno/cobertura.json`. No cambia ninguna página pública.

## English

Every build now generates an internal page, `/interno/cobertura/` (noindex, not in the sitemaps or the menu). It measures what the database lacks:

- the share of profiles with a parent, with a portrait, with a source-reviewed birth or death, and with a day-precise date and its passage, overall, by century of birth and by house;
- empty territories (those with nothing of their own);
- territories that the common map paints over many cell-years with zero, one or two rulers. This list picks the next batches of rulers: today, in the Holy Roman Empire, it is led by Münster, Cologne, Trier, Würzburg and Salzburg.

The generator is `scripts/generate/generate-cobertura.mjs`, run at the end of `npm run generate`. The same data is saved at `/interno/cobertura.json`. No public page changes.
