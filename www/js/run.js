/* A marble run in three dimensions, and everything that rolls on it. No graphics here, so it can be tested on its own. */
import { clamp, lerp, ss, rng, shape, quiet, spot, PART } from './plan.js';
export const RAD = 0.62, LIP = 6.4, SAFE = LIP - 0.34, STEP = 1.5, G = 16, GRADE = 0.15, LOOP = 7.6;
/* What hitting the barrier costs: the least and most speed lost, and how long before you can push on again. */
/* Speed lost to hard steering: smooth is fast. */
export const SCRUB = 1.1;
export const BUMP = { a: 0.42, b: 0.78, t: 1.4 };
/* How much quicker than real time everything rolls. The physics is worked out in its own time, so this makes the whole race faster without changing how it handles. */
export const PACE = 1.25;
/* A marble's four qualities: speed, grip, weight and brakes. 3 is ordinary, 1 is poor and 5 is superb. */
export const EVEN = [3, 3, 3, 3];
const LOOPLEN = 2 * Math.PI * LOOP, SIDE = LIP * 2 + 2.6;

/* The chute is a shallow gutter: nearly flat in the middle, steep at the lips. */
export const dip = d => 1.9 * Math.pow(Math.min(1.15, Math.abs(d) / LIP), 3);
const lean = d => Math.sign(d) * 1.9 * 3 / LIP * Math.pow(Math.min(1, Math.abs(d) / LIP), 2);
export const GAP = [0, 7, 13], KICK = [0, 1.75, 2.7];

/* What can go where. Kinds: 1 small jump, 2 big jump, 3 loop. s is measured along the plan. */
export function roomFor(S, s, kind) {
  if (s < 80) return 'start'; if (s > S.len - (kind === 3 ? 110 : 140)) return 'finish';
  return quiet(S, s - (kind === 3 ? 14 : 20), s + (kind === 3 ? 16 : kind === 2 ? 70 : 48), kind === 3 ? 90 : 75) ? '' : 'bend';
}
export function fitted(S, list) {
  const out = []; for (const [u, kind] of list.slice().sort((a, b) => a[0] - b[0])) { const s = spot(S, u); if (!roomFor(S, s, kind) && (!out.length || s - out[out.length - 1][0] > (out[out.length - 1][1] === 2 ? 80 : 60))) out.push([s, kind]); }
  return out;
}
/* The game's own choice of features, from the difficulty: 0 easy to 1 hard. */
export function autoList(S, rnd, diff) {
  const out = []; let last = 0; for (let s = 95; s < S.len - 150; s += 8) { if (s - last < lerp(165, 105, diff)) continue; const r = rnd(), kind = r < 0.36 ? 3 : r < 0.36 + 0.34 * diff ? 2 : 1; if (!roomFor(S, s, kind) && rnd() < 0.8) { out.push([s, kind]); last = s; } } return out;
}

export function build(pts, seed, o) {
  o = o || {}; const S = shape(pts), rnd = rng(seed), diff = o.diff == null ? 0.4 : o.diff, list = o.items ? fitted(S, o.items) : autoList(S, rnd, diff);
  const T = { seed, diff, plan: S, jumps: [], loops: [], pegs: [], open: [] }, P = [], U = [], K = [], B = [], where = []; // where: plan distance to run distance
  const px = s => { const u = clamp(s / 3, 0, S.n - 1.001), i = u | 0; return [lerp(S.px[i], S.px[i + 1], u - i), lerp(S.pz[i], S.pz[i + 1], u - i), lerp(S.th[i], S.th[i + 1], u - i), lerp(S.k[i], S.k[i + 1], u - i)]; };
  let ox = 0, oz = 0, next = 0; const wob = rnd() * 6, high = s => -GRADE * s - 3.4 * Math.sin(s * 0.021 + wob) - 1.6 * Math.sin(s * 0.047 + wob * 2);
  for (let s = 0; s <= S.len; s += STEP) {
    while (next < list.length && s >= list[next][0]) {
      const [, kind] = list[next++], at = P.length * STEP; if (kind < 3) { T.jumps.push({ s: at, kind, gap: GAP[kind] }); continue; }
      // a loop: straight up and over, sliding across by one track width so it misses itself
      const [x, z, th] = px(s), f = norm([-Math.sin(th), high(s + 1) - high(s), Math.cos(th)]), r = [-Math.cos(th), 0, -Math.sin(th)], u = cross(r, f), p0 = [-(x + ox), high(s), z + oz], sd = rnd() < 0.5 ? 1 : -1, m = Math.round(LOOPLEN / STEP);
      T.loops.push({ s: at, len: m * STEP }); for (let i = 0; i < m; i++) { const a = i / m * Math.PI * 2, w = sd * SIDE * ss(0.12, 0.88, i / m); P.push([0, 1, 2].map(q => p0[q] + f[q] * Math.sin(a) * LOOP + u[q] * (1 - Math.cos(a)) * LOOP + r[q] * w)); U.push([0, 1, 2].map(q => u[q] * Math.cos(a) - f[q] * Math.sin(a))); K.push(0); B.push(0); }
      ox += Math.cos(th) * sd * SIDE; oz -= Math.sin(th) * sd * SIDE;
    }
    const [x, z, , k] = px(s); where.push([s, P.length * STEP]); P.push([-(x + ox), high(s), z + oz]); U.push(null); K.push(k); B.push(clamp(k * 8, -0.62, 0.62));
  }
  const n = T.n = P.length; T.len = (n - 1) * STEP; for (const j of T.jumps) { for (let i = 0; i < n; i++) { const q = i * STEP - j.s; if (q > -15 && q <= 0) P[i][1] += KICK[j.kind] * Math.pow((q + 15) / 15, 1.8); } }
  // frames: which way is forward, right and up at every step
  const F = [], R = []; for (let i = 0; i < n; i++) { const jump = T.jumps.some(j => i * STEP <= j.s && (i + 1) * STEP > j.s), a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, jump ? i : i + 1)], f = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]); let u = U[i]; if (!u) { const r = norm(cross(f, [0, 1, 0])), v = cross(r, f), c = Math.cos(B[i]), q = Math.sin(B[i]); u = [0, 1, 2].map(m => v[m] * c + r[m] * q); } const r = norm(cross(f, u)); F.push(f); R.push(r); U[i] = cross(r, f); }
  Object.assign(T, { P, F, R, U, K, B }); T.toRun = s => { let a = 0, b = where.length - 1; while (a < b) { const m = (a + b) >> 1; where[m][0] < s ? a = m + 1 : b = m; } return where[a][1]; };
  const mix = (A, s) => { const u = clamp(s / STEP, 0, n - 1.001), i = u | 0; return lerp(A[i], A[i + 1], u - i); }, vec = (A, s) => { const u = clamp(s / STEP, 0, n - 1.001), i = u | 0, t = u - i, a = A[i], b = A[i + 1]; return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; };
  T.kap = s => mix(K, s); T.bank = s => mix(B, s); T.pos = s => vec(P, s); T.fwd = s => vec(F, s); T.right = s => vec(R, s); T.up = s => vec(U, s);
  T.loopAt = s => T.loops.find(l => s >= l.s - 1 && s <= l.s + l.len + 1); T.gapAt = s => T.jumps.find(j => s > j.s && s < j.s + j.gap); T.openAt = s => T.open.some(q => s > q[0] && s < q[1]); T.high = high;
  T.flat = s => { let v = 0; for (const [a, b] of T.open) v = Math.max(v, ss(a - 4, a, s) * (1 - ss(b, b + 4, s))); return v; };
  // a point on the surface, d across it and h above it
  T.at = (s, d, h) => { const p = T.pos(s), r = T.right(s), u = T.up(s), y = dip(d) * (1 - T.flat(s)) + (h || 0); return [p[0] + r[0] * d + u[0] * y, p[1] + r[1] * d + u[1] * y, p[2] + r[2] * d + u[2] * y]; };
  // corners, with the speed each can be taken at
  T.corners = S.corners.map(c => ({ ...c, a: T.toRun(c.a), b: T.toRun(c.b), apex: T.toRun(c.apex) })); const vm = new Float64Array(n); for (let i = 0; i < n; i++) { let k = 0; for (let j = -4; j <= 4; j++) k = Math.max(k, Math.abs(K[clamp(i + j, 0, n - 1)])); vm[i] = Math.min(46, Math.sqrt(18.5 / Math.max(k, 1e-4))); } T.vAt = s => mix(vm, s);
  // quieter bits get brass pegs and flat, open stretches
  const busy = (a, b) => T.jumps.some(j => a < j.s + j.gap + 32 && b > j.s - 24) || T.loops.some(l => a < l.s + l.len + 12 && b > l.s - 34), calm = (a, b) => { for (let s = a; s < b; s += 3) if (Math.abs(T.kap(s)) > 1 / 170) return false; return !busy(a, b); };
  let last = 60; for (let s = 90; s < T.len - 120; s += 7) { if (s - last < 70) continue; const r = rnd(); if (r < 0.14 + 0.12 * diff && calm(s - 6, s + 48)) { T.open.push([s, s + 26 + 16 * diff]); last = s + 40; } else if (r < 0.42 && diff > 0.12 && calm(s - 4, s + 52)) { const m = 2 + Math.round(diff * 2), sg = rnd() < 0.5 ? 1 : -1; for (let i = 0; i < m; i++) T.pegs.push({ s: s + 4 + i * 13, d: sg * (i & 1 ? -1 : 1) * (1 + rnd() * 2.2) }); last = s + m * 13; } }
  // the marbled sheet far below follows the general slope
  const z0 = P[0][2], z1 = P[n - 1][2]; T.gs = (P[n - 1][1] - P[0][1]) / Math.max(200, z1 - z0); T.gb = 1e9; for (const p of P) T.gb = Math.min(T.gb, p[1] - T.gs * (p[2] - z0)); T.gb -= 34; T.sea = z => T.gb + T.gs * (z - z0); T.x0 = Math.min(...P.map(p => p[0])); T.x1 = Math.max(...P.map(p => p[0])); T.z0 = Math.min(...P.map(p => p[2])); T.z1 = Math.max(...P.map(p => p[2]));
  T.start = 22; T.finish = T.len - 60;
  // a tune you have tapped out, laid along the track as chimes to roll over
  T.chimes = []; if (o.tune && o.tune.length) { const V = 1.3, end = o.tune[o.tune.length - 1][0] + 10; for (let b = 0; b < 60; b++) { let go = false; for (const [t, n] of o.tune) { const s = 60 + (t + b * end) * V; if (s > T.finish - 6) break; go = true; if (!T.gapAt(s) && !T.gapAt(s + 0.8)) T.chimes.push({ s, n }); } if (!go) break; } }
  return T;
}
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], norm = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/* steer -1 left to 1 right, gas -1 back to 1 forward. s is along the run, d across it, v and w the speeds in those directions. */
export class Marble {
  constructor(T, o) { this.T = T; Object.assign(this, { s: T.start, d: 0, v: 0, w: 0, steer: 0, gas: 0, help: 0.5, f: 1, y: 0, vy: 0, air: false, airT: 0, hop: 0, hv: 0, hit: 0, daze: 0, fell: 0, ghost: 0, t: 0, draft: 0, falls: 0, top: 0, done: '', st: EVEN }, o || {}); this.ci = 0; this.place(); }
  place() { if (this.fell > 0) return; this.p = this.T.at(this.s, this.d, RAD + this.hop); if (this.air) this.p[1] = this.y; }
  step(dt) {
    const T = this.T, ev = []; this.t += dt; this.ghost = Math.max(0, this.ghost - dt); this.hit = Math.max(0, this.hit - dt); this.daze = Math.max(0, this.daze - dt);
    if (this.fell > 0) { this.fell -= dt; const p = this.p, q = this.fv; q[1] -= 22 * dt; for (let i = 0; i < 3; i++) p[i] += q[i] * dt; if (!this.wet && p[1] < T.sea(p[2])) { this.wet = true; ev.push(['splash', p.slice()]); } if (this.fell <= 0) { this.s = this.back; this.d = this.w = 0; this.v = 13; this.air = false; this.hop = this.hv = 0; this.ghost = 1.3; this.place(); ev.push(['back']); } return ev; }
    const gas = this.done ? -0.9 : clamp(this.gas, -1, this.daze > 0 ? -0.1 : 1), st = this.done ? 0 : clamp(this.steer, -1, 1), fy = T.fwd(this.s)[1], loop = T.loopAt(this.s), open = T.openAt(this.s); let v = this.v, w = this.w;
    if (!this.air) {
      const [Q0, Q1, Q2, Q3] = this.st, rl = 1 + 0.02 * (Q0 - 3) + 0.013 * (Q2 - 3), c = 0.0038 / (this.f * this.f * rl * rl); let a = -G * 0.72 * fy + (gas > 0 ? 5.6 * (1 - 0.02 * (Q2 - 3)) : 9.5 * (1 + 0.06 * (Q3 - 3))) * gas - st * st * SCRUB * v / 25 - c * v * v - 0.25 + this.draft * 3 - Math.abs(lean(this.d)) * (open ? 0 : 0.5); if (v < 13 && gas > -0.3) a += (13 - v) * 0.5; v += a * dt; const least = this.done ? 0 : loop ? 11 : 6 * Math.min(1, this.t); v = Math.max(least, v);
      const k = T.kap(this.s); let b = st * (this.hop > 0 ? 7 : 13) * (1 + 0.05 * (Q1 - 3)) - k * v * v * (1 - 0.03 * (Q1 - 3)) + G * Math.sin(T.bank(this.s)) * 0.9 - (open ? 0 : G * lean(this.d)); b -= this.help * (this.d * 0.3 + w * 1) * (1 - 0.6 * Math.abs(st)); if (loop) b -= this.d * 6 + w * 3; w = (w + b * dt) * Math.exp(-dt * 0.55);
      if (this.done) { w *= Math.exp(-dt * 2); }
    }
    this.v = v; this.w = w; this.top = Math.max(this.top, v); const s0 = this.s; this.s += v * dt / clamp(1 - T.kap(this.s) * this.d, 0.6, 1.5); this.d += w * dt; if (this.s > T.len - 4) { this.s = T.len - 4; this.v = 0; }
    // a hop off the barrier: a little bounce above the track, while still rolling along it
    if (this.hop > 0 || this.hv > 0) { this.hv -= 24 * dt; this.hop += this.hv * dt; if (this.hop <= 0) { const q = -this.hv; this.hop = 0; this.hv = q > 3.4 ? q * 0.36 : 0; if (q > 1.5) ev.push(['touch', q]); } }
    // the padded barrier down each side: it throws you back in, and costs you speed
    if (Math.abs(this.d) > SAFE) { const g = Math.sign(this.d), out = this.w * g; this.d = g * SAFE; if (out > 0) { const f = clamp(out / 9, 0, 1); if (this.hit <= 0 && out > 0.8) { this.hit = 0.3; this.v = Math.min(this.v, Math.max(6, this.v * (1 - lerp(BUMP.a, BUMP.b, f) * (1 - 0.09 * (this.st[2] - 3))))); this.daze = BUMP.t * (0.5 + 0.5 * f); this.w = -g * lerp(2.4, 4.6, f); if (!loop && !this.air) this.hv = lerp(3.6, 6.4, f); ev.push(['barrier', lerp(0.35, 1, f)]); } else { this.w = -g * out * 0.2; this.v = Math.min(this.v, Math.max(6, this.v - 5 * dt)); } } }
    if (!this.air) for (const j of T.jumps) if (s0 <= j.s && this.s > j.s) { this.air = true; this.airT = 0; this.y = T.at(j.s, this.d, RAD + this.hop)[1]; this.vy = T.fwd(j.s - 0.4)[1] * v + Math.max(0, this.hv) * 0.5; this.hop = this.hv = 0; ev.push(['jump', j]); }
    if (this.air) {
      this.airT += dt; this.vy -= 20 * dt; this.y += this.vy * dt; const g = T.at(this.s, this.d, RAD)[1], gap = T.gapAt(this.s); if (this.y < g - (gap ? 1.4 : 0)) { if (gap || this.y < g - 1.25) this.fall(ev, 'gap'); else { this.air = false; ev.push(['land', this.airT]); } }
    } else {
      for (; this.ci < T.chimes.length && T.chimes[this.ci].s <= this.s; this.ci++) if (T.chimes[this.ci].s > s0 - 0.01) ev.push(['chime', T.chimes[this.ci]]);
      for (const p of T.pegs) { const ds = this.s - p.s, dd = this.d - p.d, l = Math.hypot(ds, dd), m = RAD + 0.36; if (l < m && l > 0 && this.hop < 1.1) { const ns = ds / l, nd = dd / l, vn = this.v * ns + this.w * nd; this.s += ns * (m - l); this.d += nd * (m - l); if (vn < 0) { this.v = Math.max(3, this.v - 1.55 * vn * ns); this.w -= 1.55 * vn * nd; ev.push(['peg', Math.min(1, -vn / 14)]); } } }
    }
    if (!this.done && this.fell <= 0 && this.s >= T.finish) { this.done = 'finish'; this.time = (this.t - (this.s - T.finish) / Math.max(1, this.v)) / PACE; ev.push(['finish']); }
    this.place(); return ev;
  }
  fall(ev, why) { const T = this.T, f = T.fwd(this.s), r = T.right(this.s), g = T.gapAt(this.s) || T.jumps.find(j => this.s > j.s && this.s < j.s + j.gap + 6); this.place(); this.fv = [0, 1, 2].map(i => f[i] * this.v * 0.8 + r[i] * this.w * 1.2); if (this.air) this.fv[1] = Math.min(this.vy, 0); this.fell = 1.55; this.wet = false; this.falls++; this.air = false; this.hop = this.hv = 0; this.back = g ? g.s + g.gap + 4 : Math.max(T.start, this.s - 6); ev.push(['fall', why]); }
}

/* Drives any marble: slow for what is coming, then roll toward the lane it wants. care above 1 is cautious. */
export function drive(r, care, lane) {
  const T = r.T, v = r.v; let lim = 99; for (let q = 0; q < 80; q += 5) { const c = T.vAt(r.s + q) * Math.sqrt(r.f) / care, b = Math.sqrt(c * c + 2 * 7.2 * Math.max(0, q - 4)); if (b < lim) lim = b; } r.gas = clamp((lim - v) * 0.5, -1, 1);
  let to = lane || 0; for (const p of T.pegs) if (p.s > r.s && p.s - r.s < 20 && Math.abs(to - p.d) < 1.35) to = p.d + (to >= p.d ? 1.5 : -1.5); if (T.openAt(r.s + 10) || T.openAt(r.s)) to = clamp(to, -3.2, 3.2); for (const j of T.jumps) if (j.s > r.s - 1 && j.s - r.s < 40) { to = clamp(to, -3.4, 3.4); if (j.s - r.s < 32) r.gas = Math.max(r.gas, v < (j.kind > 1 ? 27 : 20) ? 1 : -1); }
  const k = T.kap(r.s + v * 0.12); return clamp(((to - r.d) * 2.6 - r.w * 1.7 + k * v * v * 0.35) / 9, -1, 1);
}

/* The racing line: go in wide, clip the inside of the bend, and let it run out wide again. */
export function line(T, s) {
  let d = 0, w = 0; for (const c of T.corners) { if (c.a > s + 60) break; if (c.b < s - 40) continue; const x = c.apex, L = Math.max(16, (c.b - c.a) / 2), q = (s - x) / L, amp = c.level ? 4.1 : 3, near = Math.exp(-Math.abs(q) * 0.7), v = c.dir * amp * (Math.abs(q) < 0.55 ? 1 : Math.abs(q) < 1.7 ? lerp(1, -0.85, ss(0.55, 1.5, Math.abs(q))) : -0.85 * Math.max(0, 1 - (Math.abs(q) - 1.7) / 1.2)); d += v * near; w += near; } return w > 0 ? clamp(d / w, -4.4, 4.4) : 0;
}
export class Race {
  constructor(T, rivals, seed, help, mine) {
    this.T = T; this.trk = []; this.rnd = rng(seed || 3); this.t = 0; const lanes = [0, -3, 3, -1.5, 1.5, 0], rows = [0, 3, 3, 6, 6, 9]; if (rivals.length === 1) { lanes.length = 2; lanes[0] = -1.8; lanes[1] = 1.8; rows[1] = 0; }
    this.all = lanes.map((d, i) => new Marble(T, { s: T.start + rows[i], d, id: i, ai: !!i, name: i ? rivals[i - 1].name : 'You', skill: i ? rivals[i - 1].skill : 1, lane: d, next: 0.5 + i * 0.3, care: 1, off: 0, want: null, look: i * 0.03, keen: 0, help: i ? 0.5 : help == null ? 0.5 : help, st: (i ? rivals[i - 1].st : mine) || EVEN, gst: i ? rivals[i - 1].gst || null : null })); this.me = this.all[0]; this.order();
  }
  order() { const s = this.all.slice().sort((a, b) => a.done && b.done ? a.time - b.time : a.done ? -1 : b.done ? 1 : b.s - a.s); s.forEach((r, i) => { r.pos = i + 1; }); return s; }
  step(real) {
    const dt = real * PACE; this.t += real; const out = [], A = this.all, me = this.me, T = this.T;
    if (!me.done && this.t - real >= this.trk.length / 5 - 1e-9) this.trk.push([me.s, me.d, me.fell > 0 ? 0 : me.air ? Math.max(0, me.p[1] - this.T.at(me.s, me.d, RAD)[1]) : me.hop]);
    for (const r of A) { let x = 0; if (!r.gst) for (const q of A) if (q !== r && !q.gst && !q.done && q.fell <= 0) { const g = q.s - r.s; if (g > 1.4 && g < 20 && Math.abs(q.d - r.d) < 1.7 && !r.air && r.v > 12) x = Math.max(x, 1.15 - Math.abs(g - 4) / 17); } const want = clamp(x, 0, 1); r.draft = lerp(r.draft, want, Math.min(1, dt * (want > r.draft ? 3.5 : 0.9))); }
    for (const r of A) {
      if (r.gst) { this.haunt(r, out); continue; } if (r.ai) { r.f = r.skill; if ((r.next -= dt) < 0) { r.next = 0.8 + this.rnd() * 1.8; r.off = (this.rnd() - 0.5) * 6 * (1.25 - r.skill);  r.care = 0.92 + (1 - r.skill) * 0.75 + (this.rnd() < 0.05 ? -0.2 : (this.rnd() - 0.5) * 0.07); }
        // stuck behind someone slower: look for a clear side and go for it
        if ((r.look -= dt) < 0) { r.look = 0.18; let b = null; for (const q of A) if (q !== r && !q.gst && !q.done && q.fell <= 0) { const g = q.s - r.s; if (g > 0.4 && g < 3 + r.v * 0.32 && Math.abs(q.d - r.d) < 1.45 && (!b || g < b.s - r.s)) b = q; }
          if (b && (r.f > b.f || r.v > b.v)) { const free = d => Math.abs(d) < SAFE - 0.9 && !A.some(q => q !== r && q !== b && !q.gst && q.fell <= 0 && Math.abs(q.s - b.s) < 5 && Math.abs(q.d - d) < 1.35), L = line(T, r.s + 12), o = [b.d - 1.9, b.d + 1.9].filter(free).sort((x, y) => Math.abs(x - r.d) + Math.abs(x - L) * 0.5 - Math.abs(y - r.d) - Math.abs(y - L) * 0.5); if (o.length) { r.want = o[0]; r.keen = 0.7; } } else if ((r.keen -= 0.18) < 0) r.want = null; }
        r.lane = lerp(r.lane, r.want == null ? line(T, r.s + r.v * 0.35) * clamp(r.skill * 2.4 - 1.35, 0.2, 1) + r.off : r.want, Math.min(1, dt * (r.want == null ? 2.6 : 5))); // someone alongside: hold your lane and leave them room
        let to = r.lane; for (const q of A) if (q !== r && !q.gst && !q.done && q.fell <= 0 && Math.abs(q.s - r.s) < 2.6) { const e = r.d - q.d, sd = e < 0 ? -1 : 1; if (Math.abs(e) < 2.6 && (to - q.d) * sd < 1.65) to = clamp(q.d + sd * 1.65, 0.9 - SAFE, SAFE - 0.9); }
        r.steer = drive(r, r.care, to); }
      for (const e of r.step(dt)) out.push([r, e]);
    }
    // glass on glass
    for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) { const a = A[i], b = A[j]; if (a.gst || b.gst || a.fell > 0 || b.fell > 0 || a.ghost > 0 || b.ghost > 0) continue; const ds = a.s - b.s, dd = a.d - b.d, l = Math.hypot(ds, dd); if (l > RAD * 2 || Math.abs(a.p[1] - b.p[1]) > 1.6 + Math.abs(ds)) continue; const ns = l ? ds / l : 1, nd = l ? dd / l : 0, push = (RAD * 2 - l) / 2; a.s += ns * push; b.s -= ns * push; a.d += nd * push; b.d -= nd * push; const vn = (a.v - b.v) * ns + (a.w - b.w) * nd; if (vn < 0) { const J = -vn * lerp(0.62, 0.9, ns * ns), ma = 1 + 0.17 * (a.st[2] - 3), mb = 1 + 0.17 * (b.st[2] - 3), ka = 2 * mb / (ma + mb), kb = 2 * ma / (ma + mb); a.v = Math.max(2, a.v + J * ns * ka); b.v = Math.max(2, b.v - J * ns * kb); a.w += J * nd * ka; b.w -= J * nd * kb; if (vn < -0.5) out.push([a, ['clack', Math.min(1, -vn / 9), b]]); } }
    this.order(); return out;
  }
  /* A friend's ghost: no physics, just their run played back. */
  haunt(r, out) { const g = r.gst, t = this.t; if (r.done) return; if (t >= g.time) { r.done = 'finish'; r.time = g.time; r.v = 0; r.s = this.T.finish; out.push([r, ['finish']]); r.p = this.T.at(r.s, r.d, RAD); return; } const [s, d, h, v] = g.at(t); r.w = 0; r.s = s; r.d = d; r.v = v / PACE; r.air = h > 0.3; r.p = this.T.at(s, d, RAD); r.p[1] += h; }
}
export function note(T, r) { for (const c of T.corners) { if (c.b < r.s + 4) continue; const q = c.a - r.s; if (q > 20 + r.v * 3.6) return null; return { c, dist: Math.max(0, q) }; } return null; }
