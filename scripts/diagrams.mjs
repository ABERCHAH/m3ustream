// Draws the explanatory diagram for each article from diagrams.json.
// Types: flow (steps), decide (questions), compare (two columns), bars (chart), map (if this, then that).
import fs from 'node:fs';
const W = 720, P = 32, INK = '#10104A', BG = '#EDEFFB', SOFT = '#45466F', WH = '#FFFFFF';
export function drawDiagrams({ bold, mid, topicOf, colors, domain }) {
  const spec = JSON.parse(fs.readFileSync('scripts/diagrams.json', 'utf8')); fs.mkdirSync('public/images/diagrams', { recursive: true });
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const w = (f, s, z) => f.getAdvanceWidth(s, z);
  const T = (f, s, x, y, z, c, a = 0) => `<path fill="${c}" d="${f.getPath(s, x - (a ? w(f, s, z) * a : 0), y, z).toPathData(1)}"/>`;
  const fold = (f, s, z, max) => { const out = []; let l = ''; for (const t of s.split(' ')) { const n = l ? l + ' ' + t : t; if (w(f, n, z) > max && l) { out.push(l); l = t; } else l = n; } out.push(l); return out; };
  const block = (f, s, x, y, z, c, max) => { const L = fold(f, s, z, max); return { h: L.length * z * 1.25, s: L.map((l, i) => T(f, l, x, y + z * .85 + i * z * 1.25, z, c)).join('') }; };
  const R = (x, y, ww, h, c, e = '') => `<rect x="${x}" y="${y}" width="${ww}" height="${h}" fill="${c}" rx="${Math.min(ww, h) > 20 ? 10 : 3}" ${e}/>`;
  const down = (x, y, c = INK) => `<path d="M${x} ${y}v22" stroke="${c}" stroke-width="6"/><path d="M${x - 13} ${y + 18}h26l-13 17z" fill="${c}"/>`;
  const types = {
    flow(d, c) { let y = P, s = ''; const I = W - 2 * P;
      d.items.forEach(([a, b], i) => { const A = block(bold, a, P + 32, y + 18, 32, INK, I - 60), B = block(mid, b, P + 32, y + 22 + A.h, 26, SOFT, I - 60), h = A.h + B.h + 38; s += R(P, y, I, h, WH) + R(P, y, 12, h, c) + A.s + B.s; y += h; if (i < d.items.length - 1) { s += down(W / 2, y); y += 38; } }); return [s, y + P]; },
    map(d, c) { let y = P, s = ''; const L = 372, X = P + L + 44, RW = W - P - X;
      d.items.forEach(([a, b]) => { const A = block(mid, a, P + 22, 0, 27, INK, L - 40), B = block(bold, b, X + 20, 0, 28, INK, RW - 36), h = Math.max(A.h, B.h) + 40; const off = (o, k) => `<g transform="translate(0 ${y + (h - k.h) / 2 + 2})">${k.s}</g>`; s += R(P, y, L, h, WH) + R(X, y, RW, h, c) + `<path d="M${P + L + 6} ${y + h / 2}h20" stroke="${INK}" stroke-width="6"/><path d="M${P + L + 22} ${y + h / 2 - 12}v24l16-12z" fill="${INK}"/>` + off(0, A) + off(0, B); y += h + 14; }); return [s, y - 14 + P]; },
    decide(d, c) { let y = P, s = ''; const L = 356, X = P + L + 92, RW = W - P - X;
      d.items.forEach(([a, b], i) => { const A = block(mid, a, P + 22, 0, 27, INK, L - 40), B = block(bold, b, X + 16, 0, 27, INK, RW - 28), h = Math.max(A.h, B.h) + 40, m = y + h / 2; s += R(P, y, L, h, WH) + R(X, y, RW, h, c) + T(bold, 'Yes', P + L + 40, m - 14, 24, INK, .5) + `<path d="M${P + L + 8} ${m}h62" stroke="${INK}" stroke-width="6"/><path d="M${X - 20} ${m - 12}v24l16-12z" fill="${INK}"/><g transform="translate(0 ${y + (h - A.h) / 2 + 2})">${A.s}</g><g transform="translate(0 ${y + (h - B.h) / 2 + 2})">${B.s}</g>`; y += h; s += down(P + 60, y + 2) + T(bold, 'No', P + 84, y + 28, 24, INK); y += 42; });
      const E = block(bold, d.last, P + 22, y + 20, 28, WH, W - 2 * P - 44); s += R(P, y, W - 2 * P, E.h + 40, INK) + E.s; return [s, y + E.h + 40 + P]; },
    compare(d, c) { const G = 16, C = (W - 2 * P - G) / 2; let y = P, s = ''; d.heads.forEach((t, i) => { s += R(P + i * (C + G), y, C, 72, i ? c : INK) + T(bold, t, P + i * (C + G) + 20, y + 47, 31, i ? INK : WH); }); y += 72;
      d.items.forEach((r, k) => { const B = r.map((t, i) => block(mid, t, P + i * (C + G) + 20, y + 20, 27, INK, C - 36)), h = Math.max(B[0].h, B[1].h) + 36; B.forEach((b, i) => { s += `<rect x="${P + i * (C + G)}" y="${y - 1}" width="${C}" height="${h + 1}" fill="${WH}"/>` + (k ? R(P + i * (C + G) + 20, y, C - 40, 2, '#CDD0EE') : '') + b.s; }); y += h; });
      if (d.foot) { const F = block(bold, d.foot, P + 20, y + 34, 27, INK, W - 2 * P - 40); s += F.s; y += F.h + 36; } return [s, y + P]; },
    bars(d, c) { const m = Math.max(...d.items.map((i) => i[1])); let y = P, s = ''; d.items.forEach(([a, v]) => { const n = v.toLocaleString('en-US'), t = d.unit === '$' ? '$' + n : n + d.unit, bw = Math.max(8, v / m * (W - 2 * P - 170)); s += T(mid, a, P, y + 24, 27, INK) + R(P, y + 36, bw, 40, c) + T(bold, t, P + bw + 14, y + 66, 30, INK); y += 98; }); return [s, y - 22 + P]; },
  };
  let n = 0;
  for (const [id, d] of Object.entries(spec)) { if (!topicOf[id]) continue; const [s, h] = types[d.type](d, colors[topicOf[id]]), H = Math.round(h + 34);
    fs.writeFileSync(`public/images/diagrams/${id}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t"><title id="t">${esc(d.alt)}</title>${`<rect width="${W}" height="${H}" fill="${BG}"/>`}${s}${T(mid, domain, W - P, H - 20, 20, SOFT, 1)}</svg>`); d.h = H; n++; }
  fs.writeFileSync('src/diagram-sizes.json', JSON.stringify(Object.fromEntries(Object.entries(spec).filter(([, d]) => d.h).map(([k, d]) => [k, d.h])), null, 1)); return n;
}
