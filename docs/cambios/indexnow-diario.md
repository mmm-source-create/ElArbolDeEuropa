---
tipo: parche
titulo: Avisos de cambios publicados a Bing con recuperación diaria
---

## Español

IndexNow avisa de páginas nuevas, modificadas y retiradas del inventario indexable una vez publicadas en Cloudflare. Una comprobación diaria recupera envíos pendientes; los lotes aceptados se conservan, los fallos se muestran y las fichas noindex quedan fuera. El manifiesto de publicación permite detectar varias ediciones en un día y añade un archivo al despliegue. El modo manual de envío completo queda desactivado por defecto.

Comprobado con 16 pruebas, actionlint, el generador real y una simulación sin avisos externos. Funcionamiento y límites en [la documentación](../seo/indexnow.md).

## English

IndexNow notifies Bing of published additions, edits and removals from the indexable inventory. Daily recovery preserves accepted batches, retries pending requests and reports failures. Noindex profiles are excluded. Content fingerprints detect same-day edits, while the deployed manifest identifies the published revision and adds one deployed file. Manual whole-site submission defaults to off.

Verified with 16 tests, actionlint, the real generator and a dry run without external submissions. See [the documentation](../seo/indexnow.md).
