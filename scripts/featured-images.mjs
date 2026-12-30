// Makes a featured image for every post: SVG for the page, PNG for social cards and Google.
// Titles are drawn as shapes, so they look the same on every device.
import fs from 'node:fs'; import path from 'node:path';
import * as ot from 'opentype.js'; import wawoff2 from 'wawoff2'; import sharp from 'sharp'; import matter from 'gray-matter';
import { drawDiagrams } from './diagrams.mjs';
import { SITE, TOPICS } from '../src/site.config.mjs';
const opentype = ot.default?.parse ? ot.default : ot['module.exports'] ?? ot;
const dir = 'node_modules/@fontsource/archivo/files/';
const load = async (w) => { const b = Buffer.from(await wawoff2.decompress(fs.readFileSync(`${dir}archivo-latin-${w}-normal.woff2`))); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const bold = await load(800), mid = await load(600);
const INK = '#12305C', W = '#FFFFFF', DEEP = '#0D2342', COLORS = Object.values(TOPICS).map((t) => t.color);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const text = (f, s, x, y, size, fill, extra = '') => `<path fill="${fill}" ${extra} d="${f.getPath(s, x, y, size).toPathData(1)}"/>`;
function wrap(s, max, width) {
  for (let size = max; size >= 40; size -= 2) {
    const lines = []; let line = '';
    for (const w of s.split(' ')) { const t = line ? `${line} ${w}` : w; if (bold.getAdvanceWidth(t, size) > width && line) { lines.push(line); line = w; } else line = t; }
    lines.push(line);
    if (lines.length * size * 1.1 <= 400 && lines.every((l) => bold.getAdvanceWidth(l, size) <= width)) return { size, lines };
  }
  throw new Error('Title too long for image: ' + s);
}
const mark = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${['#F5C52B', '#5CC28A', '#58B8E0', '#F08A78'].map((c, i) => `<rect x="${i * 16}" y="${[24, 8, 0, 14][i]}" width="13" height="${[40, 56, 64, 50][i]}" fill="${c}"/>`).join('')}</g>`;
// A TV set, reused by most scenes. Screen area: 0,0 to 360,214.
const tv = (inner, c) => `<rect x="-14" y="-14" width="388" height="242" rx="14" fill="${DEEP}"/><rect width="360" height="214" fill="${c}"/>${inner}<path d="M120 228h120l22 34H98z" fill="${DEEP}"/>`;
const play = (x, y, r, a = W, b = DEEP) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${a}"/><path d="M${x - r * .3} ${y - r * .48}v${r * .96}l${r * .82} ${-r * .48}z" fill="${b}"/>`;
const waves = (x, y, c, n = 3) => Array.from({ length: n }, (_, i) => { const r = 34 + i * 30; return `<path d="M${x - r} ${y}a${r} ${r} 0 0 1 ${2 * r} 0" fill="none" stroke="${c}" stroke-width="12"/>`; }).join('');
const rows = (c) => [0, 1, 2, 3].map((i) => `<rect x="24" y="${24 + i * 44}" width="${[90, 60, 120, 76][i]}" height="34" fill="${W}"/><rect x="${[122, 92, 152, 108][i]}" y="${24 + i * 44}" width="${[214, 244, 184, 228][i]}" height="34" fill="${DEEP}" opacity="${[.85, .45, .65, .3][i]}"/>`).join('');
const ART = {
  tv: (c) => `${waves(180, -40, W)}${tv(rows(c), c)}${play(180, 107, 52)}`,
  lock: (c) => tv(`<rect x="50" y="34" width="260" height="38" fill="${W}"/><rect x="50" y="86" width="260" height="38" fill="${W}"/>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${76 + i * 24}" cy="105" r="7" fill="${DEEP}"/>`).join('')}<rect x="66" y="48" width="110" height="10" fill="${DEEP}"/><rect x="50" y="144" width="140" height="40" fill="${DEEP}"/>`, c) + `<g transform="translate(262 120)"><path d="M26 58V34a44 44 0 0 1 88 0v24" fill="none" stroke="${W}" stroke-width="18"/><rect y="56" width="140" height="112" rx="10" fill="${W}"/><path d="M44 86l52 52M96 86l-52 52" stroke="#C23B22" stroke-width="16"/></g>`,
  compare: (c) => tv([0, 1, 2].map((i) => `<rect x="${24 + i * 108}" y="24" width="96" height="166" fill="${i === 1 ? W : DEEP}" opacity="${i === 1 ? 1 : .35}"/>${[0, 1, 2].map((j) => `<rect x="${38 + i * 108}" y="${92 + j * 26}" width="${68 - j * 14}" height="10" fill="${i === 1 ? DEEP : W}"/>`).join('')}<circle cx="${72 + i * 108}" cy="58" r="18" fill="${i === 1 ? c : W}"/>`).join('') + `<path d="M170 58l8 9 15-18" transform="translate(-1 0)" fill="none" stroke="${DEEP}" stroke-width="7"/>`, c),
  antenna: (c) => `<g transform="translate(0 40)">${tv(play(180, 107, 52), c)}</g><path d="M180 26L96-74M180 26l84-100" stroke="${W}" stroke-width="12"/><circle cx="96" cy="-74" r="13" fill="${c}"/><circle cx="264" cy="-74" r="13" fill="${c}"/><g transform="translate(180 -66) scale(.62)">${waves(0, 0, c, 2)}</g>`,
  encoder: (c) => `<rect x="70" y="150" width="220" height="86" rx="8" fill="${c}"/><rect x="92" y="178" width="60" height="30" fill="${DEEP}"/>${[0, 1, 2].map((i) => `<circle cx="${196 + i * 32}" cy="193" r="9" fill="${i ? W : DEEP}"/>`).join('')}<path d="M122 236v52H20M180 150V94M100 150V120H36V94M260 150V120H324V94" fill="none" stroke="${W}" stroke-width="10"/>${[-24, 120, 264].map((x) => `<rect x="${x}" y="0" width="120" height="84" rx="6" fill="${DEEP}"/><rect x="${x + 8}" y="8" width="104" height="68" fill="${c}"/>${play(x + 60, 42, 20)}`).join('')}<circle cx="14" cy="288" r="14" fill="${c}"/>`,
  playlist: (c) => `<path d="M40-40h210l80 80v250H40z" fill="${W}"/><path d="M250-40v80h80z" fill="${c}"/><rect x="72" y="10" width="120" height="18" fill="${INK}"/>${[0, 1, 2, 3].map((i) => `<path d="M74 ${62 + i * 52}v28l24-14z" fill="${INK}"/><rect x="116" y="${62 + i * 52}" width="${[150, 110, 172, 128][i]}" height="11" fill="${INK}"/><rect x="116" y="${79 + i * 52}" width="${[180, 168, 140, 184][i]}" height="9" fill="${c}"/>`).join('')}`,
  stick: (c) => `${tv(rows(c), c)}<g transform="translate(232 128) rotate(24)"><rect x="34" y="-34" width="32" height="38" fill="${c}" stroke="${DEEP}" stroke-width="6"/><rect width="100" height="190" rx="14" fill="${W}"/>${play(50, 62, 28, INK, W)}<rect x="30" y="150" width="40" height="10" fill="${INK}"/></g>`,
  remote: (c) => `${tv(rows(c), c)}<g transform="translate(250 40) rotate(12)"><rect width="96" height="236" rx="26" fill="${W}"/><circle cx="48" cy="34" r="10" fill="#C23B22"/><path d="M36 62h24v22h22v24H60v22H36v-22H14V84h22z" fill="${INK}"/>${[0, 1, 2, 3].map((i) => `<circle cx="${30 + (i % 2) * 36}" cy="${160 + (i > 1 ? 34 : 0)}" r="11" fill="${c}"/>`).join('')}</g>`,
  player: (c) => `${tv(play(168, 92, 46) + `<rect x="24" y="180" width="312" height="10" fill="${W}"/><rect x="24" y="180" width="130" height="10" fill="${DEEP}"/>`, c)}<rect x="266" y="70" width="112" height="196" rx="14" fill="${W}"/><rect x="276" y="86" width="92" height="156" fill="${c}"/>${play(322, 164, 28)}<rect x="306" y="250" width="32" height="6" fill="${INK}"/>`,
  rack: (c) => `<rect x="20" y="-30" width="210" height="290" rx="10" fill="${DEEP}"/>${[0, 1, 2, 3].map((i) => `<rect x="38" y="${-10 + i * 64}" width="174" height="50" fill="${i === 1 ? c : W}"/><circle cx="58" cy="${15 + i * 64}" r="8" fill="${INK}"/><rect x="84" y="${10 + i * 64}" width="${[108, 70, 92, 60][i]}" height="10" fill="${INK}"/>`).join('')}<path d="M230 20h40v-20h30M230 115h70M230 210h40v20h30" fill="none" stroke="${W}" stroke-width="9"/>${[-34, 81, 196].map((y) => `<rect x="298" y="${y}" width="96" height="66" rx="6" fill="${DEEP}"/><rect x="305" y="${y + 7}" width="82" height="52" fill="${c}"/>`).join('')}`,
  server: (c) => `${tv(play(180, 92, 44), c)}${[0, 1].map((i) => `<rect x="236" y="${132 + i * 60}" width="150" height="50" rx="6" fill="${W}"/><circle cx="260" cy="${157 + i * 60}" r="8" fill="${i ? c : '#1D7A48'}"/><rect x="284" y="${152 + i * 60}" width="80" height="10" fill="${INK}"/>`).join('')}`,
  guide: (c) => tv(`<rect x="24" y="20" width="312" height="30" fill="${DEEP}"/>${[0, 1, 2].map((i) => `<rect x="${110 + i * 78}" y="30" width="44" height="10" fill="${W}"/>`).join('')}${[0, 1, 2].map((r) => `<rect x="24" y="${60 + r * 46}" width="70" height="38" fill="${W}"/>${[[104, 90, 1], [202, 134, .5], [104, 150, .5], [262, 74, 1], [104, 60, .7], [172, 164, 1]].slice(r * 2, r * 2 + 2).map(([x, w, o]) => `<rect x="${x}" y="${60 + r * 46}" width="${w}" height="38" fill="${DEEP}" opacity="${o * .85}"/>`).join('')}`).join('')}<path d="M226 50v150" stroke="#C23B22" stroke-width="6"/>`, c),
  buffer: (c) => tv(`${Array.from({ length: 8 }, (_, i) => `<circle cx="${180 + 54 * Math.cos(i * Math.PI / 4)}" cy="${100 + 54 * Math.sin(i * Math.PI / 4)}" r="${7 + i * 1.3}" fill="${W}" opacity="${.35 + i * .09}"/>`).join('')}<rect x="24" y="184" width="312" height="10" fill="${W}" opacity=".5"/><rect x="24" y="184" width="96" height="10" fill="${DEEP}"/>`, c),
  laptop: (c) => `<rect x="26" y="-20" width="308" height="210" rx="14" fill="${DEEP}"/><rect x="42" y="-4" width="276" height="174" fill="${c}"/><rect x="42" y="-4" width="84" height="174" fill="${W}"/>${[0, 1, 2, 3].map((i) => `<rect x="54" y="${14 + i * 36}" width="${[58, 44, 60, 38][i]}" height="12" fill="${INK}"/>`).join('')}${play(222, 83, 40)}<path d="M-14 190h388l-26 30H12z" fill="${W}"/>`,
  phone: (c) => `${tv(play(150, 100, 46), c)}<rect x="262" y="40" width="112" height="214" rx="20" fill="${W}"/><rect x="273" y="58" width="90" height="172" rx="4" fill="${c}"/>${[0, 1, 2, 3].map((i) => `<rect x="283" y="${72 + i * 38}" width="26" height="26" fill="${DEEP}"/><rect x="317" y="${80 + i * 38}" width="36" height="9" fill="${W}"/>`).join('')}`,
  swap: (c) => `<rect x="0" y="-20" width="160" height="196" fill="${W}"/><rect x="20" y="4" width="84" height="14" fill="${INK}"/>${[0, 1, 2, 3].map((i) => `<rect x="20" y="${40 + i * 32}" width="${[118, 90, 108, 74][i]}" height="10" fill="${i % 2 ? c : INK}"/>`).join('')}<rect x="206" y="58" width="172" height="196" rx="10" fill="${c}"/>${[0, 1, 2].map((i) => `<rect x="226" y="${82 + i * 50}" width="132" height="34" fill="${W}"/>`).join('')}<rect x="238" y="94" width="80" height="10" fill="${INK}"/><rect x="238" y="144" width="60" height="10" fill="${INK}"/>${[0, 1, 2, 3, 4].map((i) => `<circle cx="${244 + i * 20}" cy="199" r="6" fill="${INK}"/>`).join('')}<path d="M186 6h84v26" fill="none" stroke="${W}" stroke-width="10"/><path d="M252 26h36l-18 22z" fill="${W}"/><path d="M180 230H96v-28" fill="none" stroke="${W}" stroke-width="10"/><path d="M78 206h36L96 184z" fill="${W}"/>`,
  ball: (c) => `${tv(`<rect x="20" y="16" width="320" height="182" fill="none" stroke="${W}" stroke-width="7"/><path d="M180 16v182" stroke="${W}" stroke-width="7"/><circle cx="180" cy="107" r="40" fill="none" stroke="${W}" stroke-width="7"/><rect x="20" y="66" width="44" height="82" fill="none" stroke="${W}" stroke-width="7"/><rect x="296" y="66" width="44" height="82" fill="none" stroke="${W}" stroke-width="7"/>`, c)}<g transform="translate(300 200)"><circle r="56" fill="${W}"/><path d="M0-22l21 15-8 25h-26l-8-25z" fill="${INK}"/><path d="M0-22v-32M21-7l30-10M13 18l19 27M-13 18l-19 27M-21-7l-30-10" stroke="${INK}" stroke-width="7"/></g>`,
  book: (c) => `<path d="M180 6C130-26 60-30-4-14v230c64-16 134-12 184 20z" fill="${W}"/><path d="M180 6c50-32 120-36 184-20v230c-64-16-134-12-184 20z" fill="${c}"/>${[0, 1, 2, 3].map((i) => `<rect x="26" y="${32 + i * 42}" width="46" height="16" fill="${INK}"/><rect x="82" y="${35 + i * 42}" width="${[66, 52, 70, 44][i]}" height="10" fill="${c}"/><rect x="212" y="${32 + i * 42}" width="46" height="16" fill="${INK}"/><rect x="268" y="${35 + i * 42}" width="${[60, 70, 48, 64][i]}" height="10" fill="${W}"/>`).join('')}`,
  shield: (c) => `${tv('', c)}<path d="M180-24l112 38v88c0 76-50 122-112 150C118 224 68 178 68 102V14z" fill="${W}"/><path d="M124 108l40 44 76-88" fill="none" stroke="#1D7A48" stroke-width="24"/>`,
};
function svg(title, color, art) {
  const { size, lines } = wrap(title, 68, 600), lh = size * 1.1;
  const y0 = 285 - ((lines.length - 1) * lh) / 2 + size * .35;
  const wm = SITE.domain, ww = mid.getAdvanceWidth(wm, 30);
  const big = mid.getAdvanceWidth(wm, 100);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-labelledby="t"><title id="t">${esc(title)} (${SITE.domain})</title><rect width="1200" height="630" fill="${INK}"/>`
    + `<g transform="rotate(-24 960 300)">${[-1, 0, 1, 2].map((i) => text(mid, wm, 960 - big / 2 + i * 60, 90 + i * 170, 100, W, 'opacity=".045"')).join('')}</g>`
    + lines.map((l, i) => text(bold, l, 64, y0 + i * lh, size, W)).join('')
    + `<g transform="translate(756 ${art === 'antenna' ? 208 : art === 'playlist' ? 176 : art === 'tv' ? 218 : art === 'encoder' ? 146 : 176})">${(ART[art] ?? ART.tv)(color)}</g>`
    + `<rect y="538" width="1200" height="92" fill="${DEEP}"/>${mark(64, 562, .7)}${text(mid, wm, 126, 595, 30, W)}`
    + `<rect x="${1136 - 260}" y="576" width="260" height="16" fill="${color}"/></svg>`;
}
const out = 'public/images'; fs.mkdirSync(out, { recursive: true });
const save = async (id, s) => { fs.writeFileSync(`${out}/${id}.svg`, s); await sharp(Buffer.from(s)).png({ palette: true, quality: 90 }).toFile(`${out}/${id}.png`); };
let n = 0; const topicOf = {};
for (const f of fs.readdirSync('src/content/posts').filter((f) => f.endsWith('.md'))) {
  const { data } = matter(fs.readFileSync(path.join('src/content/posts', f)));
  topicOf[f.replace(/\.md$/, '')] = data.topic;
  await save(f.replace(/\.md$/, ''), svg(data.title, TOPICS[data.topic].color, data.art)); n++;
}
const dn = drawDiagrams({ bold, mid, topicOf, colors: Object.fromEntries(Object.entries(TOPICS).map(([k, t]) => [k, t.color])), domain: SITE.domain });
await save('default', svg(SITE.tagline, '#58B8E0', 'tv'));
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="${INK}"/>${mark(17.5, 16, 1)}</svg>`;
fs.writeFileSync('public/favicon.svg', icon);
await sharp(Buffer.from(icon), { density: 400 }).resize(180).png().toFile('public/apple-touch-icon.png');
await sharp(Buffer.from(icon), { density: 400 }).resize(512).png().toFile('public/logo.png');
console.log(`Featured images: ${n} posts + default. Diagrams: ${dn}`);

// Keep the height written in each article in step with its diagram.
const sizes = JSON.parse(fs.readFileSync('src/diagram-sizes.json', 'utf8'));
for (const [id, h] of Object.entries(sizes)) { const f = `src/content/posts/${id}.md`, t = fs.readFileSync(f, 'utf8'), u = t.replace(new RegExp(`(diagrams/${id}\\.svg" width="720" height=")[^"]*`), `$1${h}`); if (u !== t) fs.writeFileSync(f, u); }
