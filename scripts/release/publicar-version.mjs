// 9.0.0 · Publica una versión por cada nota nueva de docs/cambios fusionada en
// main desde la última etiqueta vX.Y.Z, en el orden de fusión y etiquetando el
// commit que la trajo. Lo ejecuta .github/workflows/version.yml; si dos
// fusiones llegan seguidas y una ejecución se salta, la siguiente las recoge.
//   node scripts/release/publicar-version.mjs [--dry-run]
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {readNotes, latestVersion, nextVersion, NOTES_DIR} from './notas.mjs';

const dry = process.argv.includes('--dry-run');
const sh = (cmd, args, input) => execFileSync(cmd, args, {encoding: 'utf8', input, maxBuffer: 1 << 26}).trim();
// package.json keeps the last version numbered by hand (8.8.0): until a tag
// reaches it, only the notes of the commit just merged are published.
const tags = sh('git', ['tag', '--list', 'v*']).split('\n');
const frozen = `v${JSON.parse(fs.readFileSync('package.json', 'utf8')).version}`;
let version = latestVersion([...tags, frozen]);
const lastTag = `v${version.join('.')}`;
const since = tags.includes(lastTag) ? lastTag : 'HEAD^1';
const log = sh('git', ['log', '--first-parent', '--reverse', '--diff-filter=A', '--name-only', '--format=@%H %s', `${since}..HEAD`, '--', NOTES_DIR]);
const pending = [];
let commit = null, subject = '';
for (const line of log.split('\n').filter(Boolean)) {
  if (line.startsWith('@')) { [commit] = line.slice(1).split(' '); subject = line.slice(42); continue; }
  if (/\.md$/.test(line) && !/README\.md$/.test(line)) pending.push({commit, subject, file: line});
}
if (!pending.length) { console.log(`Sin notas nuevas desde ${lastTag}.`); process.exit(0); }
for (const item of pending) {
  const [note] = readNotes(process.cwd(), [item.file]);
  version = nextVersion(version, note);
  const name = version.join('.');
  const pr = /Merge pull request #(\d+)/.exec(item.subject)?.[1];
  const body = `${note.body}\n\n---\nNota: \`${note.file}\`${pr ? ` · PR #${pr}` : ''}`;
  console.log(`${name} · ${note.titulo} (${note.file}, ${item.commit.slice(0, 12)})`);
  if (dry) continue;
  sh('git', ['tag', `v${name}`, item.commit]);
  sh('git', ['push', 'origin', `v${name}`]);
  sh('gh', ['release', 'create', `v${name}`, '--title', `${name} · ${note.titulo}`, '--notes-file', '-', '--verify-tag'], body);
}
