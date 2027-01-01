/* Challenges: a track and the run to beat, packed into a short line of text that fits in a message. */
import { PW, MAXP, clamp } from './plan.js'; import { KINDS, COLS, PALS } from './looks.js';
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', HZ = 5;
/* The longest run that fits in a challenge: ten minutes. */
export const LONGEST = 3000;
const to64 = b => { let o = ''; for (let i = 0; i < b.length; i += 3) { const n = b[i] << 16 | (b[i + 1] || 0) << 8 | (b[i + 2] || 0); o += A[n >> 18] + A[n >> 12 & 63] + (i + 1 < b.length ? A[n >> 6 & 63] : '') + (i + 2 < b.length ? A[n & 63] : ''); } return o; };
const from64 = s => { const o = []; let n = 0, k = 0; for (const c of s) { const v = A.indexOf(c); if (v < 0) throw 0; n = n << 6 | v; k += 6; if (k >= 8) { k -= 8; o.push(n >> k & 255); n &= (1 << k) - 1; } } return o; };
class Out { constructor() { this.b = []; } u8(v) { this.b.push(clamp(Math.round(v), 0, 255)); } n(v) { v = Math.max(0, Math.round(v)); while (v > 127) { this.b.push(v & 127 | 128); v = Math.floor(v / 128); } this.b.push(v); } z(v) { v = Math.round(v); this.n(v < 0 ? -v * 2 - 1 : v * 2); } s(t) { const b = [...new TextEncoder().encode(t)].slice(0, 90); this.n(b.length); this.b.push(...b); } }
class In { constructor(b) { this.b = b; this.i = 0; } u8() { if (this.i >= this.b.length) throw 0; return this.b[this.i++]; } n(max) { let v = 0, m = 1, c; do { c = this.u8(); v += (c & 127) * m; m *= 128; } while (c > 127 && m < 1e12); if (v > max) throw 0; return v; } z(max) { const v = this.n(max * 2 + 1); return v & 1 ? -(v + 1) / 2 : v / 2; } s() { const n = this.n(90), b = []; for (let i = 0; i < n; i++) b.push(this.u8()); return new TextDecoder().decode(new Uint8Array(b)).replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\ufffd]/g, '').trim(); } }
const sum = b => b.reduce((a, v, i) => (a + v * (i % 7 + 1)) & 0xffff, 0x2a);

/* A run, five times a second: how far along, how far across, and how high off the track. */
export function packRun(trk) { const o = new Out(); o.n(trk.length); let s = 0; for (const [a, d] of trk) { const q = clamp(Math.round((a - s) * 10), 0, 255); o.u8(q); s += q / 10; o.u8((d + 12.7) * 10); } const hi = trk.map((q, i) => [i, q[2]]).filter(q => q[1] > 0.15); o.n(hi.length); let l = 0; for (const [i, h] of hi) { o.n(i - l); o.u8(h * 10); l = i; } return to64(o.b); }
export function unpackRun(code, time, start, finish) {
  const q = new In(from64(code)), n = q.n(LONGEST), S = [], D = [], H = new Array(n).fill(0); let s = 0; for (let i = 0; i < n; i++) { s += q.u8() / 10; S.push(s); D.push(q.u8() / 10 - 12.7); } let l = 0; for (let k = q.n(LONGEST); k > 0; k--) { l += q.n(LONGEST); H[l] = q.u8() / 10; } if (n < 2) throw 0;
  const at = i => i < n && i / HZ < time ? [i / HZ, S[i], D[i], H[i]] : [time, finish, D[n - 1], 0], last = Math.ceil(time * HZ - 1e-6), P = i => at(clamp(i, 0, last)), vel = i => { const a = P(i - 1), b = P(i + 1); return b[0] > a[0] ? [(b[1] - a[1]) / (b[0] - a[0]), (b[2] - a[2]) / (b[0] - a[0])] : [0, 0]; };
  return { time, at(t) { const i = clamp(Math.floor(t * HZ), 0, last - 1), a = P(i), b = P(i + 1), w = Math.max(1e-3, b[0] - a[0]), u = clamp((t - a[0]) / w, 0, 1), va = vel(i), vb = vel(i + 1), h = (p, q, m, o) => { const u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * p + (u3 - 2 * u2 + u) * m * w + (3 * u2 - 2 * u3) * q + (u3 - u2) * o * w; }; return [clamp(h(a[1], b[1], va[0], vb[0]), 0, finish), clamp(h(a[2], b[2], va[1], vb[1]), -12.3, 12.3), Math.max(0, a[3] + (b[3] - a[3]) * u), va[0] + (vb[0] - va[0]) * u]; } };
}
/* c: { from, look, time, run, track } */
export function pack(c) {
  const o = new Out(), p = c.track; o.u8(6); o.s(c.from); for (const k of ['kind', 'a', 'b', 'c']) o.u8(c.look[k]); o.n(c.time * 1000);
  if (p.prof) { o.u8(Math.round(p.prof.length / PW)); o.s(p.name); o.u8(p.pal); o.n(p.sd); o.n((p.t == null ? 0.5 : p.t) * 100); let l = 0; for (const v of p.prof) { const q = Math.round(v * 1000); o.z(q - l); l = q; } o.u8(p.j ? 1 : 0); if (p.j) { o.n(p.j.length); for (const [u, k] of p.j) { o.n(u * 1e5); o.u8(k); } } const m = p.m || []; o.n(m.length); let t = 0; for (const [a, n] of m) { o.n(a - t); o.u8(n); t = a; } } else { o.u8(0); o.u8(p.l); o.u8(p.r); }
  const r = from64(c.run); o.n(r.length); o.b.push(...r); const k = sum(o.b); o.b.push(k >> 8, k & 255); return 'MH6.' + to64(o.b);
}
/* Anything could be in a message, so every number is checked and nothing is trusted. Returns null when there is no challenge, 'cut' when part of it is missing, 'old' when it was made before the marbles got faster. */
export function unpack(text) {
  const m = /MH6\.([A-Za-z0-9_-]{20,60000})/.exec(String(text || '')); if (!m) return /MH[2345]\.[A-Za-z0-9_-]{20}/.test(String(text || '')) ? 'old' : null; try {
    const b = from64(m[1]), k = b.splice(-2); if (sum(b) !== (k[0] << 8 | k[1])) return 'cut'; const q = new In(b); if (q.u8() !== 6) return 'cut'; const c = { from: q.s().slice(0, 16) || 'A friend', look: {} }; for (const f of ['kind', 'a', 'b', 'c']) c.look[f] = q.u8() % (f === 'kind' ? KINDS.length : COLS.length); c.time = q.n(3.6e6) / 1000; if (c.time < 5) return 'cut'; const n = q.u8(); if (n > MAXP) return 'cut'; let p;
    if (n) { p = { name: q.s().slice(0, 22) || 'A track', pal: q.u8() % PALS.length, seed: q.n(99999) + 0 || 1, t: q.n(100) / 100, prof: [] }; let l = 0; for (let i = 0; i < n * PW; i++) { l += q.z(1000); if (l < 0 || l > 1000) return 'cut'; p.prof.push(l / 1000); } if (q.u8()) { p.j = []; for (let i = q.n(400); i > 0; i--) { const u = q.n(MAXP * 1e5) / 1e5, z = q.u8(); if (z < 1 || z > 3) return 'cut'; p.j.push([u, z]); } } const c2 = q.n(200); let t = 0; if (c2) p.m = []; for (let i = 0; i < c2; i++) { t += q.n(2000); const z = q.u8(); if (z > 7) return 'cut'; p.m.push([t, z]); } } else { const l = q.u8(), r = q.u8(); if (l > 4 || r > 3) return 'cut'; p = { l, r }; }
    const r = []; for (let i = q.n(20000); i > 0; i--) r.push(q.u8()); c.run = to64(r); unpackRun(c.run, c.time, 0, 1e5).at(1); c.track = p; c.id = 'c' + sum(b).toString(36) + b.length.toString(36) + Math.round(c.time * 1000).toString(36); if (n) p.id = c.id; return c;
  } catch (e) { return 'cut'; }
}
