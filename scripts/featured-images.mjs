// Makes three pictures per post:
//   images/<slug>.png and .svg   title + scene + site name, for social cards, Google and RSS (1200x630)
//   images/covers/<slug>.svg     scene only, for cards and article pages (800x450)
// Lettering is drawn as shapes, so it looks the same on every device.
import fs from 'node:fs'; import path from 'node:path';
import * as ot from 'opentype.js'; import sharp from 'sharp'; import matter from 'gray-matter';
import { drawDiagrams } from './diagrams.mjs'; import { SCENES, stage, INK, BLUE, W } from './art.mjs';
import { SITE, TOPICS } from '../src/site.config.mjs';
const opentype = ot.default?.parse ? ot.default : ot['module.exports'] ?? ot;
const load = (n) => { const b = fs.readFileSync(`scripts/fonts/archivo-${n}.ttf`); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const bold = load('bold'), mid = load('mid');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const text = (f, s, x, y, size, fill, extra = '') => `<path fill="${fill}" ${extra} d="${f.getPath(s, x, y, size).toPathData(1)}"/>`;
const t = (s, cx, y, size, fill) => text(bold, s, cx - bold.getAdvanceWidth(s, size) / 2, y, size, fill);
function wrap(s, max, width) {
  for (let size = max; size >= 40; size -= 2) {
    const lines = []; let line = '';
    for (const w of s.split(' ')) { const n = line ? `${line} ${w}` : w; if (bold.getAdvanceWidth(n, size) > width && line) { lines.push(line); line = w; } else line = n; }
    lines.push(line);
    if (lines.length * size * 1.06 <= 380 && lines.every((l) => bold.getAdvanceWidth(l, size) <= width)) return { size, lines };
  }
  throw new Error('Title too long for image: ' + s);
}
export const mark = (x, y, k, colors = ['#FFC72E', '#3AD694', '#55C8FA', '#FF9478']) => `<g transform="translate(${x} ${y}) scale(${k})">${colors.map((c, i) => `<rect x="${i * 16}" y="${[24, 8, 0, 14][i]}" width="13" height="${[40, 56, 64, 50][i]}" rx="3" fill="${c}"/>`).join('')}</g>`;
const ground = (w, h, c) => `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset=".25" stop-color="${c.color}"/><stop offset="1" stop-color="${c.deep}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/>`;
const scene = (id, c, x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${stage(c.color)}${(SCENES[id] ?? SCENES.default)(c.color, t)}</g>`;
const badge = (x, y, k) => { const s = 24 * k, w = mid.getAdvanceWidth(SITE.domain, s); return `<rect x="${x}" y="${y}" width="${w + 66 * k}" height="${46 * k}" rx="${23 * k}" fill="${INK}"/>${mark(x + 16 * k, y + 11 * k, .37 * k)}${text(mid, SITE.domain, x + 48 * k, y + 31 * k, s, W)}`; };
function card(id, title, c) {
  const { size, lines } = wrap(title, 70, 505), lh = size * 1.06, y0 = 272 - ((lines.length - 1) * lh) / 2 + size * .35;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-labelledby="t"><title id="t">${esc(title)} (${SITE.domain})</title>${ground(1200, 630, c)}${scene(id, c, 900, 354, .84)}${lines.map((l, i) => text(bold, l, 60, y0 + i * lh, size, INK)).join('')}${badge(60, 526, 1.12)}</svg>`;
}
const cover = (id, title, c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450" role="img" aria-labelledby="t"><title id="t">${esc(title)} (${SITE.domain})</title>${ground(800, 450, c)}${scene(id, c, 400, 288, .7)}${badge(20, 394, .8)}</svg>`;
const out = 'public/images'; fs.mkdirSync(`${out}/covers`, { recursive: true }); fs.mkdirSync(`${out}/og`, { recursive: true });
const save = async (id, title, c) => { const s = card(id, title, c); fs.writeFileSync(`${out}/${id}.svg`, s); await sharp(Buffer.from(s)).png({ palette: true, quality: 92 }).toFile(`${out}/${id}.png`); fs.writeFileSync(`${out}/covers/${id}.svg`, cover(id, title, c)); };
let n = 0; const topicOf = {};
for (const f of fs.readdirSync('src/content/posts').filter((f) => f.endsWith('.md'))) {
  const { data } = matter(fs.readFileSync(path.join('src/content/posts', f))), id = f.replace(/\.md$/, '');
  topicOf[id] = data.topic; if (!SCENES[id]) console.warn(`No scene for ${id} in scripts/art.mjs, using the default one`);
  await save(id, data.title, TOPICS[data.topic]); n++;
}
// Wide pictures without a title, shared by all translations of an article.
for (const id of new Set(fs.readdirSync('src/content/i18n', { recursive: true }).map(String).filter((f) => f.endsWith('.md')).map((f) => path.basename(f, '.md')))) { const c = TOPICS[topicOf[id]]; await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">${ground(1200, 630, c)}${scene(id, c, 600, 396, .98)}${badge(40, 550, 1)}</svg>`)).png({ palette: true, quality: 92 }).toFile(`${out}/og/${id}.png`); }
const dn = drawDiagrams({ bold, mid, topicOf, colors: Object.fromEntries(Object.entries(TOPICS).map(([k, v]) => [k, v.color])), domain: SITE.domain });
// Free-standing scenes for the home page: no background, no stage.
for (const [name, id, c] of [['left', 'what-is-iptv', '#FFC72E'], ['right', 'best-iptv-player', '#FF9478']]) fs.writeFileSync(`${out}/hero-${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-300 -400 640 640" width="640" height="640"><title>${esc(SITE.tagline)}</title>${SCENES[id](c, t).replaceAll(INK, '#3A3D96').replaceAll('#05052B', '#282A70')}</svg>`); // lighter frames, so they show on dark pages too
await save('default', SITE.tagline, TOPICS.devices);
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="22" fill="${BLUE}"/>${mark(17.5, 16, 1, ['#FFC72E', '#3AD694', '#FFFFFF', '#FF9478'])}</svg>`;
fs.writeFileSync('public/favicon.svg', icon);
await sharp(Buffer.from(icon.replace(' rx="22"', '')), { density: 400 }).resize(180).png().toFile('public/apple-touch-icon.png');
await sharp(Buffer.from(icon), { density: 400 }).resize(512).png().toFile('public/logo.png');
console.log(`Featured images: ${n} posts + default. Diagrams: ${dn}`);

// Keep the height written in each article in step with its diagram.
const sizes = JSON.parse(fs.readFileSync('src/diagram-sizes.json', 'utf8'));
for (const [id, h] of Object.entries(sizes)) { const f = `src/content/posts/${id}.md`, a = fs.readFileSync(f, 'utf8'), u = a.replace(new RegExp(`(diagrams/${id}\\.svg" width="720" height=")[^"]*`), `$1${h}`); if (u !== a) fs.writeFileSync(f, u); }
