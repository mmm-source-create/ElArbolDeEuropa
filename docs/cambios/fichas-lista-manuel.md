---
tipo: menor
titulo: Fichas de la lista de Manuel: el Tirol de Juan Enrique, Głogów, Mantua y los capitanes españoles
---

## Español

Arreglos pedidos por Manuel el 21 de diciembre de 2026:

- **Juan Enrique de Moravia** gana su etapa de conde del Tirol (1335–1341), su primer matrimonio con Margarita de Tirol y una biografía larga. **Margarita de Tirol** gobierna el Tirol de 1335 a 1363 y **Luis V de Baviera**, su segundo marido, de 1342 a 1361: el Tirol deja de estar vacío en el mapa entre la muerte de Enrique de Carintia y la cesión a los Habsburgo. Margarita tiene también biografía larga.
- **Francisco Arias de Bobadilla**, IV conde de Puñonrostro, maestre de campo de Flandes, consejero de Medina Sidonia en la Gran Armada y jefe del ejército de Aragón en 1591–1592: ficha nueva.
- **Enrique III de Głogów** gana a su mujer, Matilde de Brunswick, madre de todos sus hijos, y dos hijos y una hija que faltaban: Premislao de Głogów, Boleslao de Oleśnica y Catalina de Głogów. Inés de Głogów recupera la grafía correcta.
- **Francisco II Gonzaga** e **Isabella d’Este**: biografías largas, fechas exactas de nacimiento y muerte, y retratos (Mantegna, Virgen de la Victoria, 1496; Tiziano, hacia 1534–1536).
- **Gonzalo Fernández de Córdoba, el Gran Capitán**: biografía larga, fechas exactas y retrato (Cristofano dell’Altissimo, serie Gioviana de los Uffizi).

Fuentes: Deutsche Biographie (ADB y NDB), MedLands (fmg.ac), Treccani (Dizionario Biografico degli Italiani) y Real Academia de la Historia (Historia Hispánica), con el pasaje citado en cada dato nuevo.

El presupuesto de peso del arranque del Atlas (scripts/audits/peso-atlas.mjs) sube de 2,70 a 2,75 MB en gzip. Con este lote el arranque pesa 2,71 MB: las biografías largas y las revisiones de los lotes viajan en el mismo trozo que las fichas (biografias-extensas.js y reviewRecords.js), que el Atlas ya carga al arrancar, y separarlas en un módulo aparte no las saca de ahí. Sacar los textos largos del arranque es trabajo para otra rama; mientras tanto, cada lote de biografías suma unos kilobytes.

## English

Fixes requested by Manuel on 21 December 2026:

- **John Henry of Moravia** gains his years as Count of Tyrol (1335–1341), his first marriage to Margaret of Tyrol and a long biography. **Margaret of Tyrol** rules Tyrol from 1335 to 1363 and **Louis V of Bavaria**, her second husband, from 1342 to 1361: Tyrol is no longer empty on the map between the death of Henry of Carinthia and the cession to the Habsburgs. Margaret also has a long biography.
- **Francisco Arias de Bobadilla**, fourth Count of Puñonrostro, maestre de campo in Flanders, Medina Sidonia’s adviser in the Armada and commander of the army of Aragon in 1591–1592: new card.
- **Henry III of Głogów** gains his wife, Matilda of Brunswick, mother of all his children, and two sons and a daughter who were missing: Przemko of Głogów, Bolko of Oleśnica and Catherine of Głogów. Agnes of Głogów regains the correct spelling.
- **Francesco II Gonzaga** and **Isabella d’Este**: long biographies, exact birth and death dates, and portraits (Mantegna, Madonna of Victory, 1496; Titian, c. 1534–1536).
- **Gonzalo Fernández de Córdoba, the Great Captain**: long biography, exact dates and portrait (Cristofano dell’Altissimo, Giovio Series, Uffizi).

Sources: Deutsche Biographie (ADB and NDB), MedLands (fmg.ac), Treccani (Dizionario Biografico degli Italiani) and the Royal Academy of History (Historia Hispánica), with the passage quoted for every new claim.

The weight budget for the Atlas start-up (scripts/audits/peso-atlas.mjs) rises from 2.70 to 2.75 MB gzipped. With this batch the start-up weighs 2.71 MB: the long biographies and reviews of the batches travel in the same chunk as the person records (biografias-extensas.js and reviewRecords.js), which the Atlas already loads at start-up, and moving them to a separate module does not take them out of it. Taking the long texts out of the start-up is work for another branch; until then, each batch of biographies adds a few kilobytes.
