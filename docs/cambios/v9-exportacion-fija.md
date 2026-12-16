---
tipo: menor
titulo: Exportación de datos en una dirección fija para Moving Polygons
---

## Español

La exportación de datos para Moving Polygons (personas, reinados, casas, territorios y acontecimientos fechados, con sus identificadores estables) se genera en cada versión y se sirve en una dirección fija: `/datos/tree-of-europe-data.json`. A su lado, `/datos/version.json` indica el commit, la fecha, los recuentos, el tamaño y la huella SHA-256, para saber si ha cambiado sin descargarla entera. Ya no hace falta enviar el archivo a mano.

La dirección no se anuncia: no está en los mapas del sitio, `robots.txt` la excluye, lleva `noindex` y solo el sitio de Moving Polygons puede leerla directamente desde el navegador. No incluye biografías, notas, retratos ni escudos. El panel de cobertura (`/interno/`) también queda fuera de `robots.txt`.

## English

The data export for Moving Polygons (people, reigns, houses, territories and dated events, with their stable identifiers) is generated with every release and served at a fixed address: `/datos/tree-of-europe-data.json`. Beside it, `/datos/version.json` gives the commit, date, counts, size and SHA-256 fingerprint, so a reader can tell whether it changed without downloading it. The file no longer has to be sent by hand.

The address is not advertised: it is not in the sitemaps, `robots.txt` excludes it, it carries `noindex`, and only the Moving Polygons site can read it directly from the browser. It holds no biographies, notes, portraits or coats of arms. The coverage panel (`/interno/`) is also excluded in `robots.txt`.
