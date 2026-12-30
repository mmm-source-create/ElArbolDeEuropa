// V17 · The picture to share of a family connection: the question, the two portraits, the simplified tree and the answer.
// It is drawn on a canvas in the reader's own browser, with the letters of the site, and nothing is uploaded. The same
// code draws the preview images of the question pages (scripts/assets/question-cards.mjs).
import {sceneStrokes} from './kinScene.js';

export const CARD_FORMATS = Object.freeze({
  post: {width: 1080, height: 1350, es: 'Publicación', en: 'Post'},
  story: {width: 1080, height: 1920, es: 'Historia', en: 'Story'},
  wide: {width: 1200, height: 630, es: 'Horizontal', en: 'Landscape'},
});
const C = {paper: '#f7f3e9', bright: '#fffdf6', ink: '#25251e', muted: '#655d50', wine: '#7a2e2e', cream: '#fff8ee', border: '#c7b99f'};
const DISPLAY = '"Cormorant Garamond", "Cormorant Fallback", Georgia, serif', SANS = '"DM Sans", "DM Sans Fallback", sans-serif';

const loadImage = src => new Promise(resolve => { const image = new Image(); image.onload = () => resolve(image); image.onerror = () => resolve(null); image.src = src; });

// Words into lines that fit, balanced so that the last one is never a single word when it can be avoided.
export function wrapText(measure, text, width) {
  // «Eduardo III» never breaks before its number.
  const words = String(text).replace(/ (?=[IVX]+\b)/g, '\u00a0').split(/[ \n]+/).filter(Boolean);
  const fill = limit => { const lines = []; for (const word of words) { const line = lines.at(-1); if (line !== undefined && measure(`${line} ${word}`) <= limit) lines[lines.length - 1] = `${line} ${word}`; else lines.push(word); } return lines; };
  const lines = fill(width);
  if (lines.length < 2) return lines;
  for (let limit = width * .5; limit < width; limit += width * .03) { const tight = fill(limit); if (tight.length === lines.length && tight.every(line => measure(line) <= width)) return tight; }
  return lines;
}
// The largest size, between two, at which a text takes at most `max` lines.
function fitText(ctx, text, {weight = 600, family, size, min, width, max}) {
  for (let s = size; ; s -= 2) {
    ctx.font = `${weight} ${s}px ${family}`;
    const lines = wrapText(value => ctx.measureText(value).width, text, width);
    if ((lines.length <= max && lines.every(line => ctx.measureText(line).width <= width)) || s <= min) return {lines, size: s, font: ctx.font};
  }
}
function writeLines(ctx, {lines, font, size}, x, y, leading, colour, align = 'center') {
  ctx.font = font; ctx.fillStyle = colour; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  lines.forEach((line, i) => ctx.fillText(line, x, y + size * .8 + i * size * leading));
  return y + lines.length * size * leading;
}
const box = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };

function drawPortrait(ctx, person, image, x, y, w, h) {
  ctx.save(); box(ctx, x, y, w, h, 12); ctx.clip();
  ctx.fillStyle = '#e6dcc8'; ctx.fillRect(x, y, w, h);
  if (image) {
    const scale = Math.max(w / image.width, h / image.height), iw = image.width * scale, ih = image.height * scale;
    const [px, py] = String(person.posicion || '50% 20%').split(/\s+/).map(value => ({left: 0, top: 0, center: .5, right: 1, bottom: 1})[value] ?? (Number.parseFloat(value) / 100 || 0));
    ctx.drawImage(image, x + (w - iw) * px, y + (h - ih) * (py ?? .5), iw, ih);
  } else { ctx.font = `600 ${h * .45}px ${DISPLAY}`; ctx.fillStyle = C.muted; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(person.nombre[0], x + w / 2, y + h / 2); }
  ctx.restore();
}

function drawTree(ctx, card, x, y, w, h) {
  const {scene} = card, people = new Map(card.people.map(person => [person.id, person]));
  const cellW = Math.min(w / scene.cols, 400), cellH = Math.min(h / scene.rows, 150), left = x + (w - cellW * scene.cols) / 2, top = y + (h - cellH * scene.rows) / 2;
  ctx.lineWidth = 3; ctx.strokeStyle = C.wine; ctx.lineJoin = 'round';
  for (const line of sceneStrokes(scene)) {
    ctx.setLineDash(line.marriage ? [10, 8] : []); ctx.beginPath();
    line.points.forEach(([px, py], i) => ctx[i ? 'lineTo' : 'moveTo'](left + px * cellW, top + py * cellH)); ctx.stroke();
  }
  ctx.setLineDash([]);
  const boxW = cellW - Math.max(24, Math.min(48, cellW * .16)), boxH = Math.min(cellH * .7, 92);
  const labelOf = (node, size) => fitText(ctx, people.get(node.id).corto || people.get(node.id).nombre, {family: SANS, size, min: 13, width: boxW - 16, max: boxH > 52 ? 2 : 1});
  // One size for every name of the tree.
  const size = Math.max(14, Math.min(...scene.nodes.map(node => labelOf(node, Math.min(30, Math.round(boxH * .42))).size)));
  for (const node of scene.nodes) {
    const end = scene.ends.includes(node.id);
    const bx = left + (node.x + .5) * cellW - boxW / 2, by = top + (node.y + .5) * cellH - boxH / 2;
    box(ctx, bx, by, boxW, boxH, 8); ctx.fillStyle = end ? C.wine : C.bright; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = end ? C.wine : C.border; ctx.stroke();
    const label = labelOf(node, size);
    writeLines(ctx, label, bx + boxW / 2, by + (boxH - label.lines.length * label.size * 1.15) / 2 + label.size * .06, 1.15, end ? C.cream : C.ink);
  }
}
// A long chain does not fit in a picture: the card then shows the portraits and the answer.
export const treeFits = scene => Boolean(scene) && scene.nodes.length > 2 && scene.cols <= 4 && scene.rows <= 6;

// card: {title, answer, detail, ends: [person, person], people, scene, locale}. A person has nombre, fechas, imagen, posicion.
export async function drawConnectionCard(canvas, card, format = 'post') {
  const {width: W, height: H} = CARD_FORMATS[format], en = card.locale === 'en';
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  await Promise.all([`600 40px ${DISPLAY}`, `400 24px ${SANS}`, `600 24px ${SANS}`].map(font => document.fonts.load(font, 'Aáñ–')));
  const [logo, ...portraits] = await Promise.all([loadImage(`/brand/lockup-${en ? 'en' : 'es'}-claro.svg`), ...card.ends.map(person => person.imagen ? loadImage(person.imagen) : null)]);
  ctx.fillStyle = C.paper; ctx.fillRect(0, 0, W, H);
  const wide = format === 'wide', story = format === 'story', M = wide ? 56 : 80, tree = treeFits(card.scene);
  const drawLogo = (x, y, h, centred) => { if (!logo) return; const w = logo.width / logo.height * h; ctx.drawImage(logo, centred ? x - w / 2 : x, y, w, h); };
  const url = (x, y, align) => { ctx.font = `600 ${wide ? 22 : 30}px ${SANS}`; ctx.fillStyle = C.wine; ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; ctx.fillText('treeofeurope.eu', x, y); };
  const caption = (person, x, y, w, size) => {
    const name = fitText(ctx, person.corto || person.nombre, {family: SANS, size, min: 16, width: w, max: 2});
    const end = writeLines(ctx, name, x, y, 1.15, C.ink);
    ctx.font = `400 ${Math.round(size * .8)}px ${SANS}`; ctx.fillStyle = C.muted; ctx.fillText(person.fechas, x, end + size * .85);
    return end + size;
  };
  if (wide) {
    drawLogo(M, 44, 48); url(W - M, 78, 'right');
    const half = 560, title = fitText(ctx, card.title, {family: DISPLAY, size: 58, min: 34, width: half, max: 3});
    let y = writeLines(ctx, title, M, 128, 1.02, C.ink, 'left') + 18;
    const answerText = fitText(ctx, `${card.answer}.`, {family: SANS, size: 28, min: 18, width: half, max: tree ? 3 : 4});
    if (!tree) {
      // Without a tree the two portraits take its place.
      const pw = 226, ph = 288, gap = 28, left = W - M - 2 * pw - gap;
      card.ends.forEach((person, i) => { const x = left + i * (pw + gap); drawPortrait(ctx, person, portraits[i], x, 142, pw, ph); caption(person, x + pw / 2, 142 + ph + 16, pw, 22); });
      writeLines(ctx, answerText, M, y + 6, 1.3, C.wine, 'left');
      return canvas;
    }
    const pw = 128, ph = 162;
    card.ends.forEach((person, i) => { const x = M + i * 270; drawPortrait(ctx, person, portraits[i], x, y, pw, ph); });
    card.ends.forEach((person, i) => { const x = M + i * 270 + pw + 14, name = fitText(ctx, person.corto || person.nombre, {family: SANS, size: 20, min: 14, width: 116, max: 4}); const end = writeLines(ctx, name, x, y + 8, 1.2, C.ink, 'left'); ctx.font = `400 16px ${SANS}`; ctx.fillStyle = C.muted; ctx.fillText(person.fechas, x, end + 18); });
    y += ph + 26;
    writeLines(ctx, answerText, M, y, 1.25, C.wine, 'left');
    drawTree(ctx, card, M + half + 20, 118, W - 2 * M - half - 20, H - 118 - 44);
    return canvas;
  }
  drawLogo(W / 2, story ? 190 : 64, 66, true);
  let y = story ? 330 : 176;
  y = writeLines(ctx, fitText(ctx, card.title, {family: DISPLAY, size: story ? 92 : 80, min: 50, width: W - 2 * M, max: 3}), W / 2, y, 1.02, C.ink) + (story ? 56 : 30);
  const answer = fitText(ctx, `${card.answer}.`, {family: SANS, size: 40, min: 26, width: W - 2 * M, max: 3});
  const detail = card.detail ? fitText(ctx, card.detail, {weight: 400, family: SANS, size: 28, min: 22, width: W - 2 * M, max: 3}) : null;
  const bottom = H - (story ? 230 : 62), textH = answer.lines.length * answer.size * 1.22 + (detail ? 12 + detail.lines.length * detail.size * 1.35 : 0), textY = bottom - 58 - textH;
  const pw = !tree ? 380 : story ? 300 : 210, ph = Math.round(pw * 1.27), gap = tree ? (story ? 120 : 190) : 90;
  if (!tree) y += Math.max(0, (textY - y - ph - 120) / 2);
  const ends = card.ends.map((person, i) => { const cx = W / 2 + (i ? 1 : -1) * (pw + gap) / 2; drawPortrait(ctx, person, portraits[i], cx - pw / 2, y, pw, ph); return caption(person, cx, y + ph + 18, pw + gap - 24, 30); });
  y = Math.max(...ends) + 26;
  if (tree) drawTree(ctx, card, M - 20, y, W - 2 * M + 40, textY - y - 30);
  const after = writeLines(ctx, answer, W / 2, textY, 1.22, C.wine);
  if (detail) writeLines(ctx, detail, W / 2, after + 12, 1.35, C.muted);
  url(W / 2, bottom, 'center');
  return canvas;
}
