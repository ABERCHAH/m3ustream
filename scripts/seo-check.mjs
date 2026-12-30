// Fails the build when a page breaks a basic SEO rule.
import fs from 'node:fs'; import path from 'node:path';
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const pages = walk('dist').filter((f) => f.endsWith('.html')); const err = []; const seen = { t: {}, d: {} }; const linked = new Set(['/']);
const dec = (s) => s?.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n)).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16))).replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const smap = fs.readFileSync('dist/sitemap-0.xml', 'utf8');
for (const f of pages) {
  const h = fs.readFileSync(f, 'utf8'), p = '/' + path.relative('dist', f).replace(/index\.html$/, ''), bad = (m) => err.push(`${p}: ${m}`);
  const one = (re) => dec(h.match(re)?.[1]); const noindex = /name="robots" content="noindex/.test(h);
  const t = one(/<title>([^<]*)/), d = one(/name="description" content="([^"]*)/);
  if (!t || t.length > 65) bad(`title length ${t?.length}`); if (!d || d.length < (/<html lang="zh/.test(h) ? 50 : 70) || d.length > 160) bad(`description length ${d?.length}`);
  if (seen.t[t]) bad('duplicate title'); if (seen.d[d]) bad('duplicate description'); seen.t[t] = seen.d[d] = 1;
  if ((h.match(/<h1[\s>]/g) || []).length !== 1) bad('needs exactly one h1');
  if (/<img(?![^>]*\balt[=\s>])/.test(h)) bad('image without alt'); if (/<img(?![^>]*\bwidth=)/.test(h)) bad('image without size');
  const txt = h.replace(/<(script|style|pre|textarea)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' '); if (/\*\*|\| --- |\]\(\/|@@|\{\{/.test(txt)) bad('unformatted Markdown on the page');
  let last = 1; for (const m of h.matchAll(/<h([1-6])[\s>]/g)) { if (+m[1] > last + 1) bad(`heading jumps h${last} to h${m[1]}`); last = +m[1]; }
  const c = one(/rel="canonical" href="([^"]*)/); if (!noindex) { if (!c || new URL(c).pathname !== p) bad(`canonical ${c}`); if (!smap.includes(`<loc>${c}</loc>`)) bad('not in sitemap'); } else if (c && smap.includes(c)) bad('noindex page in sitemap');
  for (const m of h.matchAll(/application\/ld\+json">(.*?)<\/script>/gs)) try { JSON.parse(m[1]); } catch { bad('invalid structured data'); }
  const og = one(/property="og:image" content="([^"]*)/); if (!og || !fs.existsSync('dist' + new URL(og).pathname)) bad('social image missing');
  for (const m of h.matchAll(/(?:href|src)="(\/[^"#?]*)(#[^"]*)?"/g)) { const u = decodeURI(m[1]); if (p !== u) linked.add(u); if (!fs.existsSync('dist' + (u.endsWith('/') ? u + 'index.html' : u))) bad(`broken link ${u}`); }
  for (const m of h.matchAll(/href="#([^"]+)"/g)) if (!h.includes(`id="${m[1]}"`)) bad(`broken anchor #${m[1]}`);
}
for (const f of pages) { const p = '/' + path.relative('dist', f).replace(/index\.html$/, ''); if (!linked.has(p) && p !== '/404.html') err.push(`${p}: no internal links point here`); }
// Two paragraphs without a blank line between them run together on the page.
for (const f of fs.readdirSync('src/content', { recursive: true }).map(String).filter((f) => f.endsWith('.md'))) { const L = fs.readFileSync('src/content/' + f, 'utf8').replace(/```[\s\S]*?```/g, '').split(/^---$/m).slice(2).join('---').split('\n'); L.forEach((l, i) => { const n = L[i + 1]; if (l.trim() && n?.trim() && !/^\s*([-|>#<]|\*\s|\d+\.)/.test(n)) err.push(`${f}: paragraphs run together at "${n.slice(0, 40)}"`); }); }
// Language versions must point at each other, or search engines ignore them.
const alt = {}; for (const f of pages) { const h = fs.readFileSync(f, 'utf8'); alt['/' + path.relative('dist', f).replace(/index\.html$/, '')] = [...h.matchAll(/rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].filter((m) => m[1] !== 'x-default').map((m) => decodeURI(new URL(m[2]).pathname)); }
for (const [p, list] of Object.entries(alt)) if (list.length) { if (!list.includes(p)) err.push(`${p}: language tags leave out the page itself`); for (const q of list) if (!alt[q]?.includes(p)) err.push(`${p}: language tag to ${q} is not returned`); }
for (const f of ['robots.txt', 'rss.xml', 'sitemap-index.xml']) if (!fs.existsSync('dist/' + f)) err.push(`missing ${f}`);
if (err.length) { console.error('SEO check failed:\n' + err.join('\n')); process.exit(1); }
console.log(`SEO check passed: ${pages.length} pages`);
