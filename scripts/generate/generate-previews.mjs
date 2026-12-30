// V17 · What a linked name shows without leaving the page, in public/catalogos/nombres (previewKey.js): people, houses,
// territories and events. Runs after generate-enlaces, which decides the links. It also writes in each biography how the
// person named was related to its subject (`k` in enlacesBio), when the recorded parents and marriages say so.
import '../../src/features/public/tables/all.js';
import fs from 'node:fs/promises';
import {PERSONAS} from '../../src/data/personas.js';
import {kinLabel, sexIndex} from '../../src/domain/genealogy/kinship.js';
import {armsOf} from '../../src/components/armsOf.js';
import {armsImage} from '../../src/components/armsImage.js';
import {smallPortrait} from '../../src/features/public/portraitEntry.js';
import {TERRITORY_CLASSES, territoryLabel, territoryExcerpt} from '../../src/features/public/territoryCatalog.js';
import {formatHistoricalDate} from '../../src/domain/time/historicalDates.js';
import {shortLife} from '../../src/domain/time/shortLife.js';
import {PREVIEW_DIR, PREVIEW_FILES, previewFile} from '../../src/features/previews/previewKey.js';

const read = async file => JSON.parse(await fs.readFile(file, 'utf8'));
const items = async name => (await read(`public/catalogos/${name}.json`)).items;
const out = `public${PREVIEW_DIR}`;

// A parent that is discussed or only inferred is not told as a fact in a line without room for the doubt.
const slugs = await read('public/personas-meta/index.json'), records = new Map();
for (const [id, slug] of Object.entries(slugs)) records.set(id, await read(`public/personas-meta/${slug}.json`));
const doubtful = (id, field) => records.get(id)?.claims?.some(claim => claim.field === field && ['disputed', 'inferred'].includes(claim.certainty));
const byId = Object.fromEntries(PERSONAS.map(p => [p.id, {...p, padre: doubtful(p.id, 'Padre') ? null : p.padre, madre: doubtful(p.id, 'Madre') ? null : p.madre}]));
const sex = sexIndex(PERSONAS);

// The outline of each territory over the silhouette of Europe, as in their index.
const maps = await read('public/catalogos/territorios-mapas.json');

const files = {};
for (const locale of ['es', 'en']) for (let i = 0; i < PREVIEW_FILES; i++) files[`${locale}-${i}`] = {};
const add = (path, entry) => { files[previewFile(path)][path] = Object.fromEntries(Object.entries(entry).filter(([, value]) => value)); };
const count = {};

for (const locale of ['es', 'en']) {
  const en = locale === 'en', people = await items(en ? 'people-en' : 'personas'), names = new Map(people.map(p => [p.id, p.nombre]));
  const idOf = new Map(people.map(p => [p.path || `/es/persona/${p.slug}`, p.id]));
  const filiation = id => {
    const parents = [byId[id]?.padre, byId[id]?.madre].filter(parent => names.has(parent)).map(parent => names.get(parent));
    const word = {m: ['Hijo', 'Son'], f: ['Hija', 'Daughter']}[sex(id)]?.[en ? 1 : 0];
    if (!parents.length || !word) return '';
    return en ? `${word} of ${parents.join(' and ')}` : `${word} de ${parents.join(/^h?[ií](?![aeo])/i.test(parents[1] || '') ? ' e ' : ' y ')}`;
  };
  for (const p of people) {
    const file = en ? `public/english-meta/person-${p.path.split('/').pop()}.json` : `public/personas-meta/${p.slug}.json`;
    const record = await read(file).catch(() => null);
    if (!record) continue;
    const summary = territoryExcerpt((en ? record.summary : '') || record.resumen, 190), portrait = smallPortrait(p.id, 384);
    const arms = !portrait && armsOf(byId[p.id]?.dinastia)?.imagen?.archivo;
    add(p.path || `/es/persona/${p.slug}`, {
      t: 'person', n: p.nombre, y: shortLife(byId[p.id], locale), r: en ? p.role : p.titulo, h: byId[p.id]?.dinastia === 'Sin casa identificada' ? '' : p.dinastia,
      // The opening sentence often says it already.
      f: /^(Hij[oa]|Son|Daughter)\b/.test(summary) ? '' : filiation(p.id), s: summary,
      i: portrait?.src || (arms && armsImage(arms, 84)), o: portrait?.position, a: arms ? 1 : 0,
    });
    if (!record.enlacesBio) continue;
    const before = JSON.stringify(record.enlacesBio);
    for (const link of record.enlacesBio) {
      const other = idOf.get(link.p), k = other && kinLabel(byId, other, p.id, {sex, name: id => names.get(id), locale});
      if (k) { link.k = k; count[locale] = (count[locale] || 0) + 1; } else delete link.k;
    }
    if (JSON.stringify(record.enlacesBio) !== before) await fs.writeFile(file, JSON.stringify(record));
  }
  for (const house of await items(en ? 'dynasties-en' : 'dinastias')) {
    const arms = armsOf(house.key || house.nombre)?.imagen?.archivo;
    add(house.path || `/es/dinastia/${house.slug}`, {t: 'dynasty', n: house.nombre, r: en ? `House · ${house.total} ${house.total === 1 ? 'person' : 'people'}` : `Casa · ${house.total} ${house.total === 1 ? 'persona' : 'personas'}`, s: territoryExcerpt(house.resumen, 230), i: arms && armsImage(arms, 84), a: arms ? 1 : 0});
  }
  for (const land of await items(en ? 'territories-en' : 'territorios')) add(land.path || `/es/territorio/${land.slug}`, {t: 'territory', n: land.nombre, m: maps[land.key || land.nombre], r: territoryLabel(TERRITORY_CLASSES, land.clase, locale), s: territoryExcerpt(land.resumen, 230)});
  for (const event of await items(en ? 'events-en' : 'eventos')) add(event.path, {t: 'event', n: event.nombre, y: formatHistoricalDate(event.fecha, locale), r: event.lugar, s: territoryExcerpt(event.resumen, 230), i: event.imagen?.src});
}

await fs.rm(out, {recursive: true, force: true});
await fs.mkdir(out, {recursive: true});
for (const [name, entries] of Object.entries(files)) await fs.writeFile(`${out}/${name}.json`, JSON.stringify(entries));
console.log(`Fichas breves: ${Object.values(files).reduce((sum, entries) => sum + Object.keys(entries).length, 0)} en ${Object.keys(files).length} archivos · parentescos con la persona de la ficha: ${count.es} ES, ${count.en} EN`);
