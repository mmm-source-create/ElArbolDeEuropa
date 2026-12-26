// Tarjeta para compartir (Open Graph, 1200×630), una por idioma: el logotipo sobre burdeos.
// La dibuja brand_lockup.py; esto la convierte en imagen. Volver a ejecutar solo si cambia el
// diseño, y con un nombre de archivo nuevo, porque las redes guardan la imagen por su dirección:
//   node scripts/assets/og-card.mjs
import sharp from 'sharp';
import {OG_IMAGE_SIZE, OG_DEFAULT_IMAGE, OG_DEFAULT_IMAGE_EN} from '../../src/features/public/ogImages.js';

for (const [locale, file] of [['es', OG_DEFAULT_IMAGE], ['en', OG_DEFAULT_IMAGE_EN]]) {
  await sharp(`scripts/assets/tarjeta-${locale}.svg`).resize(OG_IMAGE_SIZE.width, OG_IMAGE_SIZE.height).removeAlpha().png().toFile(`public${file}`);
  console.log(`public${file}`);
}
