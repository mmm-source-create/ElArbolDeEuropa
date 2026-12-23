// 9.0.0 · Notas de cambios (docs/cambios/*.md) y cálculo de la versión siguiente.
import fs from 'node:fs';
import path from 'node:path';

export const NOTES_DIR = 'docs/cambios';
export const KINDS = ['mayor', 'menor', 'parche'];

export function parseNote(text, file = 'nota') {
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text.replace(/\r\n/g, '\n'));
  if (!match) throw new Error(`${file}: falta la cabecera --- tipo/titulo ---`);
  const meta = Object.fromEntries(match[1].split('\n').filter(Boolean).map(line => {
    const at = line.indexOf(':');
    return [line.slice(0, at).trim(), line.slice(at + 1).trim()];
  }));
  if (!KINDS.includes(meta.tipo)) throw new Error(`${file}: tipo debe ser ${KINDS.join(', ')}`);
  if (!meta.titulo) throw new Error(`${file}: falta titulo`);
  if (/^\d+\.\d+/.test(meta.titulo)) throw new Error(`${file}: el título no lleva número de versión`);
  if (meta.version && !/^\d+\.\d+\.\d+$/.test(meta.version)) throw new Error(`${file}: version debe ser X.Y.Z`);
  const body = match[2].trim();
  if (!body) throw new Error(`${file}: la nota está vacía`);
  return {tipo: meta.tipo, titulo: meta.titulo, ...(meta.version && {version: meta.version}), body};
}

export function readNotes(root, files) {
  return files.map(file => ({file, ...parseNote(fs.readFileSync(path.join(root, file), 'utf8'), file)}));
}

const parse = version => version.replace(/^v/, '').split('.').map(Number);
export function latestVersion(tags) {
  const versions = tags.filter(tag => /^v\d+\.\d+\.\d+$/.test(tag)).map(parse);
  versions.sort(compare);
  return versions.at(-1) || [0, 0, 0];
}
const compare = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
// V13: a note may fix its number (`version: 13.0.0`) to skip ahead, never back.
export function nextVersion(current, {tipo, version}) {
  const next = bump(current, tipo);
  return version && compare(parse(version), next) > 0 ? parse(version) : next;
}
export function bump([major, minor, patch], tipo) {
  if (tipo === 'mayor') return [major + 1, 0, 0];
  if (tipo === 'menor') return [major, minor + 1, 0];
  return [major, minor, patch + 1];
}
