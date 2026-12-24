// Turns Manuel's drawings of Crowny (src/components/crowny/original, burgundy set) into the inline
// modules the site uses. The strokes are untouched: only the two inks become theme colours, and the
// title, description and ids go away because the figure is decorative and can appear twice on a page.
import {readFileSync, writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

export const USED = {duda: '03-duda', perdido: '04-perdido', lupa: '05-lupa', genealogia: '07-genealogia', carrera: '10-carrera', gracias: '12-gracias'};
const base = new URL('../../src/components/crowny/', import.meta.url);

export function poseMarkup(name) {
  const svg = readFileSync(new URL(`original/${USED[name]}.svg`, base), 'utf8');
  return svg.replace(/<title[\s\S]*?<\/title>|<desc[\s\S]*?<\/desc>/g, '')
    .replace(/ (?:id|role|aria-labelledby|width|height|xmlns)="[^"]*"/g, (match) => /^ (?:width|height)/.test(match) ? match : '')
    .replace(/^<svg([^>]*?) width="\d+" height="\d+"/, '<svg$1')
    .replaceAll('#7A2E2E', 'currentColor').replaceAll('#FFEFD0', 'var(--crowny-paper)')
    .replace(/>\s+</g, '><').trim();
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const name of Object.keys(USED)) {
    writeFileSync(new URL(`poses/${name}.js`, base), `// Generado por scripts/assets/crowny-poses.mjs a partir de original/${USED[name]}.svg.\nexport default ${JSON.stringify(poseMarkup(name))};\n`);
  }
}
