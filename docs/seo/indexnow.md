# IndexNow: avisos automáticos a Bing / Automatic Bing notifications

## Español

El flujo `.github/workflows/indexnow.yml` se ejecuta después de verificar en producción la publicación de `main`, cada día a las **06:17 UTC** y a petición desde GitHub Actions. Usa IndexNow, compartido por Bing y otros buscadores participantes. No necesita una clave de Bing Webmaster Tools ni contratar servicios adicionales. La recepción de una petición no garantiza el rastreo ni la indexación.

- `generate-seo.mjs` publica `/indexnow-manifest.json` junto a las páginas. Contiene únicamente las URL indexables de los sitemaps públicos, las huellas de su contenido, las fechas de modificación y la revisión de Git. `sitemap-full.xml` sigue siendo el inventario de construcción y contiene fichas `noindex`; no se usa para estos avisos.
- Tras las pruebas HTTP en español e inglés, el envío vuelve a comprobar que el manifiesto público corresponde al commit desplegado. La comprobación diaria trabaja directamente con lo que esté publicado, recuperando despliegues tardíos y avisos pendientes.
- Las huellas detectan también varias ediciones en el mismo día. Se avisa de páginas nuevas, modificadas y retiradas del inventario indexable. No se envían búsquedas, filtros ni vistas del atlas con parámetros.
- El estado de avisos aceptados se conserva en la caché de Actions. Solo se confirma un lote después de una respuesta HTTP 200 o 202. Los fallos dejan los avisos pendientes para el siguiente intento. Un error hace fallar la tarea y aparece en su resumen.
- Se reintentan fallos de red, HTTP 429 y errores de servidor. Se respeta `Retry-After`; si pide una pausa larga, se aplaza al siguiente intento. Los errores de clave o formato requieren corregirse y quedan visibles.
- Sin estado anterior —primera ejecución o caché eliminada— se notifican las páginas modificadas en los últimos siete días. El inventario antiguo se conserva como referencia. El sitemap sigue siendo el medio de descubrimiento del resto del sitio.
- El modo manual `todo` está desactivado por defecto y se reserva para una migración o cambio general real. No se reenvía todo el sitio diariamente.

Comprobación sin avisar a buscadores ni cambiar el estado:

```sh
node scripts/deploy/indexnow.mjs --dry-run
```

El resumen de Actions distingue avisos detectados, recibidos y pendientes. El estado se guarda por lote: si un lote posterior falla, el siguiente intento continúa con lo que falta. Una cancelación o pérdida de caché puede repetir avisos; no se interpreta la aceptación como confirmación de indexación.

La programación se activa cuando el flujo y el generador están fusionados en `main` y Cloudflare ha publicado el manifiesto. El trabajo no instala dependencias ni regenera el sitio. Añade un archivo al despliegue.

## English

`.github/workflows/indexnow.yml` runs after a verified deployment of `main`, daily at **06:17 UTC**, and manually from GitHub Actions. It uses IndexNow, shared by Bing and other participating search engines. No Bing Webmaster Tools API key or additional paid service is required. Receipt does not guarantee crawling or indexing.

The build publishes `/indexnow-manifest.json` alongside the pages, using the same content hashes as sitemap modification dates and including only indexable URLs. The build-only `sitemap-full.xml` also contains noindex pages and is not submitted. After the Spanish and English HTTP checks pass, the notifier confirms that the public manifest still matches the deployed commit. The daily run checks the published manifest and recovers late deployments and pending submissions.

Content hashes detect same-day edits. New, changed and removed URLs are notified; query strings and interactive Atlas views are excluded. Accepted batches are checkpointed in the Actions cache after HTTP 200 or 202. Failed batches remain pending, produce a failing job and are visible in its summary. Network failures, rate limits and server errors are retried; long `Retry-After` delays defer the batch instead. Key and format errors remain visible until corrected.

On the first run, or after cache eviction, only the previous seven days of changes are notified. Older pages are discovered through the sitemap. Manual whole-site submission defaults to off and is intended for genuine migrations or site-wide changes. Daily runs do not resubmit unchanged pages. Cancellation or cache loss can replay notifications.

Run `node scripts/deploy/indexnow.mjs --dry-run` to inspect changes without notifying search engines or writing state. Scheduling becomes active after merging the workflow and generator into `main` and publishing the manifest on Cloudflare. The notifier installs no dependencies, does not rebuild the site, and adds one deployed manifest file.

## Referencias / References

- [IndexNow protocol](https://www.indexnow.org/documentation)
- [Automation, changed URLs and sitemaps](https://www.indexnow.org/faq)
