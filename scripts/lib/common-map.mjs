// 6.4.0 · Builds the common-map timeline from the current sources, or reuses
// the generated copy when none of its inputs has changed.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {projectRoot, mapDataFile} from './project-paths.mjs';

export const COMMON_MAP_FILE = path.join(projectRoot, 'src/generated/commonMapTimeline.json');
export const COMMON_MAP_RANGE = {from: 1200, through: 1815};
// Everything the panorama reads: map data, people, territories and the code.
// Batches (src/lotes) add and change governments, so they are inputs too.
const INPUT_DIRECTORIES = ['data/cartography', 'src/cartography', 'src/data', 'src/domain', 'src/evidence', 'src/lotes'];

function walk(directory) {
  const absolute = path.join(projectRoot, directory);
  if (!fs.existsSync(absolute)) return [];
  return fs.readdirSync(absolute, {withFileTypes: true}).flatMap(entry => {
    const relative = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(relative) : /\.(m?js|jsx|json)$/.test(entry.name) ? [relative] : [];
  });
}
export function commonMapInputHash() {
  const hash = crypto.createHash('sha256');
  for (const file of INPUT_DIRECTORIES.flatMap(walk).sort()) {
    hash.update(file);
    hash.update(fs.readFileSync(path.join(projectRoot, file)));
  }
  return hash.digest('hex').slice(0, 16);
}

export async function computeCommonMapTimeline({onYear} = {}) {
  const [{PERSONAS}, {europeMosaicAt}, {buildCommonMapTimeline}] = await Promise.all([
    import('../../src/data/personas.js'), import('../../src/cartography/europePanorama.js'),
    import('../../src/cartography/commonMapTimeline.js')]);
  const read = name => JSON.parse(fs.readFileSync(mapDataFile(name), 'utf8'));
  const data = read('corridor-locations.json');
  data.burgundy = read('burgundian-locations.json');
  return buildCommonMapTimeline(year => europeMosaicAt(data, year, PERSONAS), {...COMMON_MAP_RANGE, onYear});
}

// The generated timeline for the current sources: reused when fresh.
export async function currentCommonMapTimeline({force = false, onYear} = {}) {
  const inputHash = commonMapInputHash();
  if (!force && fs.existsSync(COMMON_MAP_FILE)) {
    const existing = JSON.parse(fs.readFileSync(COMMON_MAP_FILE, 'utf8'));
    if (existing.inputHash === inputHash) return {timeline: existing, reused: true};
  }
  const timeline = {...await computeCommonMapTimeline({onYear}), inputHash};
  fs.mkdirSync(path.dirname(COMMON_MAP_FILE), {recursive: true});
  fs.writeFileSync(COMMON_MAP_FILE, JSON.stringify(timeline) + '\n');
  return {timeline, reused: false};
}

// 6.11.0 · The common map of 1789–1815 by change points.
export const COMMON_MAP_DAYS_FILE = path.join(projectRoot, 'src/generated/commonMapDays.json');
export async function computeCommonMapDays({onPoint} = {}) {
  const [{PERSONAS}, {europeMosaicOnDay, annualMosaics}, {buildCommonMapDays}] = await Promise.all([
    import('../../src/data/personas.js'), import('../../src/cartography/europePanorama.js'),
    import('../../src/cartography/commonMapDays.js')]);
  const read = name => JSON.parse(fs.readFileSync(mapDataFile(name), 'utf8'));
  const data = read('corridor-locations.json');
  data.burgundy = read('burgundian-locations.json');
  return buildCommonMapDays(day => europeMosaicOnDay(data, day, PERSONAS), data,
    {onPoint, people: PERSONAS, annualAt: annualMosaics(data, PERSONAS)});
}
export async function currentCommonMapDays({force = false, onPoint} = {}) {
  const inputHash = commonMapInputHash();
  if (!force && fs.existsSync(COMMON_MAP_DAYS_FILE)) {
    const existing = JSON.parse(fs.readFileSync(COMMON_MAP_DAYS_FILE, 'utf8'));
    if (existing.inputHash === inputHash) return {days: existing, reused: true};
  }
  const days = {...await computeCommonMapDays({onPoint}), inputHash};
  fs.mkdirSync(path.dirname(COMMON_MAP_DAYS_FILE), {recursive: true});
  fs.writeFileSync(COMMON_MAP_DAYS_FILE, JSON.stringify(days) + '\n');
  return {days, reused: false};
}
