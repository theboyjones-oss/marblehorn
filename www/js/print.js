/* The print: every race becomes a sheet of marbled paper. Drops of ink fall where the marbles were, in the order they fell, each pushing the rest aside, and then the bends comb it.
   The sums for dropping and combing ink follow the usual mathematical marbling: circles that spread without changing area, and lines that drag it along. */
import { clamp, lerp, rng } from './plan.js'; import { PALS } from './looks.js';
/* What to remember of a race, small enough to keep dozens. */
export function pressing(R, tint, pal, seed) {
  const L = R.log, N = 30, M = R.T, end = M.finish, row = []; for (let k = 0; k < N; k++) { const a = L[Math.min(L.length - 1, Math.floor(k / N * L.length))]; row.push(a.map(([s, d]) => [Math.round(clamp(s / end, 0, 1) * 200), Math.round(d * 20)])); }
  return { pal, sd: seed, tint, row, shot: R.shots.filter(q => q[1] < end).slice(0, 60).map(([i, s, d]) => [i, Math.round(s / end * 200), Math.round(d * 20)]), bend: M.corners.filter(c => c.level).slice(0, 26).map(c => [Math.round(c.apex / end * 200), c.dir, Math.round(clamp(c.angle, 0.3, 3) * 20)]), loop: M.loops.slice(0, 14).map(l => [Math.round(l.s / end * 200), l.s % 2 > 1 ? 1 : -1]) };
}
const HT = 1.36; // the sheet is one wide and this tall
function ops(q) {
  const P = PALS[q.pal % PALS.length], r = rng(q.sd), O = [], drop = (x, y, s, c) => O.push([0, x, y, s, c]), Y = s => 0.07 + s / 200 * (HT - 0.14);
  // a bath of ink to begin with
  for (let i = 0; i < 26; i++) drop(r() * 1.2 - 0.1, r() * (HT + 0.2) - 0.1, 0.07 + r() * 0.13, P.inks[[0, 1, 4, 3, 1, 0, 2][i % 7]]);
  // the race, from the top of the sheet down
  const shots = q.shot.slice(); q.row.forEach((a, k) => { const order = a.map((m, i) => [m, i]).sort((x, y) => y[0][0] - x[0][0]); for (const [m, i] of order) drop(0.5 + m[1] / 20 / 4.2 * 0.36 + (r() - 0.5) * 0.05, Y(m[0]) + (r() - 0.5) * 0.02, (i ? 0.026 : 0.05) * (0.8 + r() * 0.5), q.tint[i]); if (k % 5 === 2) drop(r(), Y(a[0][0]) + (r() - 0.5) * 0.1, 0.03 + r() * 0.03, P.inks[2]); while (shots.length && shots[0][1] <= a[0][0]) { const [i, s, d] = shots.shift(), x = 0.5 + d / 20 / 4.2 * 0.36, y = Y(s) + 0.05; drop(x, y, i ? 0.045 : 0.085, q.tint[i]); drop(x, y, i ? 0.02 : 0.04, P.inks[2]); for (let n = 0; n < (i ? 3 : 8); n++) { const t = r() * 6.28, e = 0.05 + r() * 0.16; drop(x + Math.cos(t) * e, y + Math.sin(t) * e + 0.05, 0.006 + r() * 0.013, q.tint[i]); } } });
  // bends comb it across, loops stir it round
  for (const [s, dir, a] of q.bend) O.push([1, 0, Y(s), 1, 0, dir * (0.05 + a / 20 * 0.05), 0.035]); for (const [s, dir] of q.loop) O.push([2, 0.5 + dir * 0.17, Y(s), 0.085, dir * 0.22, 0.045]);
  const st = P.style; if (st === 1) for (let i = 0; i < 9; i++) O.push([1, (i + 0.5) / 9, 0, 0, 1, (i & 1 ? 1 : -1) * 0.07, 0.022]); else for (let i = 0; i < 4; i++) O.push([1, 0.14 + i * 0.24 + (r() - 0.5) * 0.06, 0, 0, 1, (i & 1 ? 1 : -1) * (st === 2 ? 0.05 : 0.10), 0.05]); return { O, P };
}
export function draw(cv, q, w, plain) {
  const m = plain ? 0 : Math.round(w * 0.055), iw = w - m * 2, h = Math.round(iw * HT) + m * (plain ? 0 : 2), g = cv.getContext('2d'); cv.width = w; cv.height = h; const { O, P } = ops(q), n0 = w > 400 ? 96 : 40; g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); g.save(); g.beginPath(); g.rect(m, m, iw, h - m * 2); g.clip(); g.fillStyle = P.inks[1]; g.fillRect(m, m, iw, h - m * 2);
  const shapes = []; for (const o of O) {
    const [t] = o; for (const s of shapes) { const p = s.p; if (t === 0) { const cx = o[1], cy = o[2], rr = o[3] * o[3]; for (let i = 0; i < p.length; i += 2) { const x = p[i] - cx, y = p[i + 1] - cy, k = Math.sqrt(1 + rr / Math.max(1e-7, x * x + y * y)); p[i] = cx + x * k; p[i + 1] = cy + y * k; } } else if (t === 1) { const [, bx, by, mx, my, z, c] = o; for (let i = 0; i < p.length; i += 2) { const e = Math.abs((p[i] - bx) * my - (p[i + 1] - by) * mx), k = z * Math.exp(-e / c); p[i] += mx * k; p[i + 1] += my * k; } } else { const [, cx, cy, R, z, c] = o; for (let i = 0; i < p.length; i += 2) { const x = p[i] - cx, y = p[i + 1] - cy, l = Math.hypot(x, y) || 1e-6, a = z * Math.exp(-Math.abs(l - R) / c) / Math.max(l, 0.03) * 0.35, cs = Math.cos(a), sn = Math.sin(a); p[i] = cx + x * cs - y * sn; p[i + 1] = cy + x * sn + y * cs; } } }
    if (t === 0) { const n = Math.round(n0 * clamp(o[3] / 0.05, 0.5, 2)), p = new Float64Array(n * 2); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; p[i * 2] = o[1] + Math.cos(a) * o[3]; p[i * 2 + 1] = o[2] + Math.sin(a) * o[3]; } shapes.push({ p, c: o[4] }); }
  }
  g.lineJoin = 'round'; g.lineWidth = iw * 0.0032; for (const s of shapes) { const p = s.p; g.beginPath(); for (let i = 0; i < p.length; i += 2) { const x = m + p[i] * iw, y = m + p[i + 1] * iw; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fillStyle = s.c; g.fill(); g.strokeStyle = P.inks[2]; g.globalAlpha = 0.5; g.stroke(); g.globalAlpha = 1; }
  // the tooth of the paper
  if (w > 400) { const r = rng(9); for (let i = 0; i < 5200; i++) { g.fillStyle = i & 1 ? '#ffffff14' : '#1200000d'; g.fillRect(m + r() * iw, m + r() * (h - m * 2), 1 + r() * 2.4, 1 + r() * 1.4); } } g.restore(); return cv;
}
/* The one to share: the print, mounted, with what it was written underneath. */
export function mount(q, title, line, w) { const a = draw(document.createElement('canvas'), q, w), c = document.createElement('canvas'), g = c.getContext('2d'), f = Math.round(w * 0.15); c.width = w; c.height = a.height + f; g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, c.height); g.drawImage(a, 0, 0); g.fillStyle = PALS[q.pal % PALS.length].ink; g.textBaseline = 'alphabetic'; const x = Math.round(w * 0.055); g.font = `${Math.round(w * 0.058)}px Shrikhand,serif`; g.fillText(title, x, a.height + f * 0.34, w * 0.6); g.font = `500 ${Math.round(w * 0.032)}px Figtree,sans-serif`; g.fillText(line, x, a.height + f * 0.68, w * 0.62); g.textAlign = 'right'; g.font = `${Math.round(w * 0.044)}px Shrikhand,serif`; g.fillText('Marblehorn', w - x, a.height + f * 0.34); return c; }
