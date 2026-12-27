// Turns the drawings of Crowny (src/components/crowny/original, one burgundy path each) into the inline
// modules the site uses. The strokes are untouched: only the ink becomes a theme colour, and the title goes
// away because the figure is decorative. Eyes and gaps are holes, so they show the surface behind.
import {readFileSync, writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

export const USED = ['duda', 'perdido', 'lupa', 'genealogia', 'carrera', 'gracias', 'abaco'];
const base = new URL('../../src/components/crowny/', import.meta.url);

export function poseMarkup(name) {
  const svg = readFileSync(new URL(`original/${name}.svg`, base), 'utf8');
  return svg.replace(/<title[\s\S]*?<\/title>/, '')
    .replace(/ (?:xmlns|width|height)="[^"]*"/g, '')
    .replaceAll('#7A2E2E', 'currentColor')
    .replace(/>\s+</g, '><').trim();
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const name of USED) {
    writeFileSync(new URL(`poses/${name}.js`, base), `// Generado por scripts/assets/crowny-poses.mjs a partir de original/${name}.svg.\nexport default ${JSON.stringify(poseMarkup(name))};\n`);
  }
}
