/* Plans: the shape of a track seen from above, made from a seed or from a finger drawing. */
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export function rng(s) { s = (s >>> 0) || 1; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const DS = 3, HALF = 5.6, WALL = HALF + 6.6, CELL = 3, GRADE = 0.17, GRIP = 17, PW = 160, PART = 1250, MAXP = 5;

/* ---------- shapes ---------- */
/* A course from a list of corners: difficulty 0 to 1 decides how tight and how many. */
export function course(seed, diff, length) {
  for (let tryN = 0; tryN < 60; tryN++) {
    const r = rng(seed * 97 + tryN * 7919), ks = [], put = (n, f) => { for (let i = 0; i < n; i++) ks.push(f(i / n)); }; let th = 0, sgn = r() < 0.5 ? 1 : -1, slow = 0; put(26, () => 0);
    while (ks.length * DS < length - 150) {
      const q = r(), kind = q < 0.30 + diff * 0.22 ? 'slow' : q < 0.66 ? 'mid' : 'fast', R = kind === 'slow' ? lerp(24, 13.5, diff) + r() * 5 : kind === 'mid' ? lerp(52, 32, diff) + r() * 14 : 85 + r() * 50, max = kind === 'slow' ? lerp(70, 135, diff) : kind === 'mid' ? 70 : 42, min = kind === 'slow' ? 55 : 24;
      sgn = th * sgn > 0.5 ? -sgn : r() < 0.82 ? -sgn : sgn; let a = (min + r() * (max - min)) * Math.PI / 180; const lim = 1.75; if (Math.abs(th + sgn * a) > lim) { if (Math.sign(th) === sgn) { sgn = -sgn; } a = Math.min(a, Math.abs(sgn * lim - th)); } if (a < 0.2) continue;
      const n = Math.max(4, Math.round(a * R * 1.35 / DS)), w = i => ss(0, 0.3, i) * (1 - ss(0.7, 1, i)); let sum = 0; for (let i = 0; i < n; i++) sum += w(i / n); const k = sgn * a / (sum * DS); put(n, i => k * w(i)); th += sgn * a; if (kind === 'slow') slow++;
      put(Math.round((kind === 'fast' ? 14 : lerp(46, 22, diff)) / DS + r() * (r() < 0.3 ? 40 : 12)), () => 0);
    }
    put(24, i => -th / (24 * DS)); put(26, () => 0);
    const p = [[0, 0]]; let h = 0; for (const k of ks) { h += k * DS; const q = p[p.length - 1]; p.push([q[0] + Math.sin(h) * DS, q[1] + Math.cos(h) * DS]); }
    const xs = p.map(q => q[0]), wide = Math.max(...xs) - Math.min(...xs); if (wide > 330 || slow < 1 + diff * 3 || p[p.length - 1][1] < length * 0.3) continue; let ok = true; for (let i = 0; i < p.length && ok; i += 3) for (let j = i + 24; j < p.length; j += 3) if (Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1]) < 36) { ok = false; break; } if (ok) return p;
  }
  return course(seed + 1000, Math.max(0, diff - 0.15), length);
}
/* How a drawing is read: tight 0 is sweeping and flat out, 0.5 is the original feel, 1 swings wide into hairpins. */
export const bends = t => t < 0.5 ? { A: lerp(190, 270, t * 2), R: 80 * Math.pow(17 / 80, t * 2) } : { A: lerp(270, 390, t * 2 - 1), R: lerp(17, 13.5, t * 2 - 1) };
/* A course from a finger drawing: the line itself, seen from above. */
export function drawn(prof, tight) {
  const t = tight == null ? 0.5 : clamp(tight, 0, 1), ends = tight == null ? 0 : 55; if (t > 0.5) { const k = knees(prof, 0.09), w = Math.pow(t * 2 - 1, 0.75); prof = Array.from(prof, (v, i) => lerp(v, k[i], w)); }
  let { A, R } = bends(t), p = trace(prof, A, R, t, ends); if (t <= 0.5) return p;
  // wide swings must not run into themselves or go on for ever
  for (let k = 0; k < 9 && (p.length * DS > 4300 * prof.length / PW || crowded(p)); k++) { A *= 0.9; R = Math.min(20, R * 1.05); p = trace(prof, A, R, t, ends); } return p;
}
/* The same line as straights joined at its turning points, which is what makes a bend sharp. */
function knees(a, eps) { const n = a.length, o = new Array(n), go = (i, j) => { let m = 0, q = -1; for (let k = i + 1; k < j; k++) { const d = Math.abs(a[k] - lerp(a[i], a[j], (k - i) / (j - i))); if (d > m) { m = d; q = k; } } if (m > eps) { go(i, q); go(q, j); } else for (let k = i; k <= j; k++) o[k] = lerp(a[i], a[j], (k - i) / (j - i)); }; go(0, n - 1); return o; }
function crowded(p) { for (let i = 0; i < p.length; i += 3) for (let j = i + 22; j < p.length; j += 3) if (Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1]) < 27) return true; return false; }
/* ends: how gently the track must leave the start and reach the finish */
function trace(prof, A, R0, t, ends) {
  const N = prof.length, soft = t < 0.5 ? Math.round(lerp(240, 14, Math.sqrt(t * 2))) : 14; let p = []; for (let i = -8; i < N + 8; i++) p.push([(0.5 - prof[clamp(i, 0, N - 1)]) * A, i * PART / PW]);
  const even = a => { const o = [a[0]]; let c = 0; for (let i = 1; i < a.length; i++) { let l = Math.hypot(a[i][0] - a[i - 1][0], a[i][1] - a[i - 1][1]), t = DS - c; while (t <= l) { o.push([lerp(a[i - 1][0], a[i][0], t / l), lerp(a[i - 1][1], a[i][1], t / l)]); t += DS; } c = l - (t - DS); } return o; };
  p = even(p); for (let it = 0; it < 900; it++) { let mx = 0; const n = p.length, q = new Array(n); q[0] = p[0]; q[n - 1] = p[n - 1]; for (let i = 1; i < n - 1; i++) { const k = Math.abs(turn(p, i)), R = ends && (i < 42 || i > n - 42) ? Math.max(R0, ends) : R0; mx = Math.max(mx, k * R / R0); const m = it < soft || k > 1 / R ? 0.5 : k > 1 / (R * 22 / 17) ? 0.25 : 0; q[i] = m ? [lerp(p[i][0], (p[i - 1][0] + p[i + 1][0]) / 2, m), lerp(p[i][1], (p[i - 1][1] + p[i + 1][1]) / 2, m)] : p[i]; } p = q; if (it % 25 === 24) p = even(p); if (it > soft && mx < 17 / (15 * R0)) break; }
  return even(p);
}
function turn(p, i) { const a = p[i - 1], b = p[i], c = p[i + 1], x = b[0] - a[0], y = b[1] - a[1], u = c[0] - b[0], v = c[1] - b[1], l = Math.hypot(x, y) || 1; return Math.asin(clamp((u * y - v * x) / (l * (Math.hypot(u, v) || 1)), -1, 1)) / l; }

/* ---------- headings, bends and corners ---------- */
export function shape(pts) {
  const T = {}, n = T.n = pts.length, Len = T.len = (n - 1) * DS, px = T.px = new Float64Array(n), pz = T.pz = new Float64Array(n), th = T.th = new Float64Array(n), kp = T.k = new Float64Array(n);
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; pts.forEach(([x, z], i) => { px[i] = x; pz[i] = z; x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); });
  for (let i = 0; i < n; i++) { const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1); th[i] = Math.atan2(px[b] - px[a], pz[b] - pz[a]); }
  for (let i = 1; i < n; i++) { while (th[i] - th[i - 1] > Math.PI) th[i] -= 2 * Math.PI; while (th[i] - th[i - 1] < -Math.PI) th[i] += 2 * Math.PI; }
  const rawK = new Float64Array(n); for (let i = 1; i < n - 1; i++) rawK[i] = (th[i + 1] - th[i - 1]) / (2 * DS); for (let i = 0; i < n; i++) { let s = 0, c = 0; for (let j = -2; j <= 2; j++) { const q = clamp(i + j, 0, n - 1), w = 3 - Math.abs(j); s += rawK[q] * w; c += w; } kp[i] = s / c; }
  // corners, with the speed each one can be taken at
  T.corners = []; for (let i = 0; i < n; i++) if (Math.abs(kp[i]) > 1 / 150) { const g = Math.sign(kp[i]), a = i; let m = 0, ap = i, an = 0; while (i < n && kp[i] * g > 1 / 170) { if (Math.abs(kp[i]) > m) { m = Math.abs(kp[i]); ap = i; } an += Math.abs(kp[i]) * DS; i++; } if (an > 0.22) { const v = vmaxOf(m); T.corners.push({ a: a * DS, b: i * DS, apex: ap * DS, dir: g, k: m, angle: an, v, level: v > 34 ? 0 : v > 23 ? 1 : 2 }); } }
  Object.assign(T, { x0, x1, z0, z1 }); return T;
}

/* Is the plan straight enough between two points? */
export function quiet(T, a, b, R) { for (let i = Math.max(0, a / DS | 0); i <= Math.min(T.n - 1, b / DS); i++) if (Math.abs(T.k[i]) > 1 / R) return false; return true; }
/* Jumps you place yourself are kept as [how far down the drawing, size 1 or 2]. A jump needs a clear run and somewhere to land. */
export const spot = (T, u) => { const z = u * PART; let a = 0, b = T.n - 1; while (a < b) { const m = (a + b) >> 1; T.pz[m] < z ? a = m + 1 : b = m; } return a * DS; }, spotU = (T, s) => T.pz[clamp(Math.round(s / DS), 0, T.n - 1)] / PART;
export const jumpOk = (T, s, size) => s < 90 ? 'start' : s > T.len - (size > 1 ? 175 : 150) ? 'finish' : quiet(T, s - 22, s + (size > 1 ? 78 : 56), 75) ? '' : 'bend';
export const vmaxOf = k => Math.min(46, Math.sqrt(GRIP * 1.12 / Math.max(k, 1e-4)));
