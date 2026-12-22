import { clamp, lerp } from './plan.js';
const APP = window.Native || null; // the Android app has its own, better sensors
/* The phone's motion sensor, through the browser. It has to be asked for, and in some places (the Claude app, most computers) it never answers. */
const flip = /iP(hone|ad|od)/.test(navigator.userAgent) ? -1 : 1; let now = null;
const heard = e => { const g = e.accelerationIncludingGravity; if (!g || g.x == null) return; const a = now ? 0.28 : 1, v = [g.x * flip, g.y * flip, g.z * flip]; now = now ? now.map((c, i) => c + (v[i] - c) * a) : v; };
// Fetched as the page opens, because it can take a while and the player should not have to wait for it.
const perms = !APP && window.claude && window.claude.use ? window.claude.use('permissions').catch(() => null) : null;
export const Motion = {
  on: false, start() { if (!APP && !this.on && window.DeviceMotionEvent) { this.on = true; addEventListener('devicemotion', heard); } }, stop() { removeEventListener('devicemotion', heard); this.on = false; now = null; },
  /* Call from a tap. Resolves true only if real readings arrive. */
  async ask() { if (APP) return APP.hasTilt(); if (!('ontouchstart' in window) || !window.DeviceMotionEvent) return false; try { const p = perms ? await Promise.race([perms, new Promise(r => setTimeout(r, 9000))]) : null; if (p && p.request) await p.request(['motion']); } catch (e) { } try { if (window.DeviceMotionEvent && DeviceMotionEvent.requestPermission) await DeviceMotionEvent.requestPermission(); } catch (e) { } this.start(); for (let i = 0; i < 12 && !now; i++) await new Promise(r => setTimeout(r, 120)); return !!now; }
};
const N = APP || { hasTilt: () => !!now, tiltOn(v) { if (v) Motion.start(); }, tilt: () => now ? now.join(',') : '' }, DEG = 180 / Math.PI, turn = a => ((a % 360) + 540) % 360 - 180;
/* Two axes from the way the phone is held: steer (lean it left or right) and gas (tip it forward or back).
   Everything is measured from "level", the position you were in when the race started or when you calibrated. */
export const Ctl = {
  mode: 'tilt', sens: 1, flip: false, steer: 0, gas: 0, fwd: 0, n: 0, live: false, raw: 0, p0: null, r0: 0, w0: 0, side: false, over: false, lf: 1, rawL: 0, q0: null, touch: { steer: 0, gas: 0.35 }, keys: {},
  has: () => !!(N && N.hasTilt && N.hasTilt()),
  on(v) { if (this.has()) N.tiltOn(!!v); this.live = false; this.v = null; },
  useTilt() { return this.mode === 'tilt' && this.has(); },
  clear() { this.p0 = null; this.n = 0; },
  /* Learn a resting position from gravity and, on phones that have one, the turning sensor. */
  level(v, q, exact) { const [x, y, z] = v, g = Math.hypot(x, y, z) || 1, r = Math.asin(clamp(-x / g, -1, 1)) * DEG; this.side = Math.abs(r) > (q ? 28 : 46); this.over = !this.side && z / g < -0.3; this.p0 = Math.atan2(z, y) * DEG; this.w0 = Math.atan2(-x, y) * DEG; this.r0 = exact || Math.abs(r) > 12 ? r : 0; this.q0 = q || null; },
  /* Lying on your side, gravity cannot feel you tip the phone forward. Without a turning sensor there is nothing to go on. */
  blind() { return this.side && !this.q0; },
  read(dt) {
    if (!this.useTilt()) { const t = this.touch, k = this.keys, a = Math.min(1, dt * 14), any = k.l || k.r || k.u || k.d; this.steer = lerp(this.steer, any ? (k.r ? 1 : 0) - (k.l ? 1 : 0) : t.steer, any ? a * 0.6 : a); this.gas = lerp(this.gas, k.d ? -1 : k.u ? 1 : t.gas, a); return; }
    const s = N.tilt(); if (!s) return; const a = s.split(',').map(Number), v = a.slice(0, 3), q = a.length > 6 && a.slice(3, 7).every(Number.isFinite) && Math.hypot(...a.slice(3, 7)) > 0.5 ? a.slice(3, 7) : null, [x, y, z] = v, g = Math.hypot(x, y, z); if (!(g > 4)) return; this.v = v.map(c => c / g); this.q = q; this.live = true; if (this.p0 == null) this.level(v, q);
    let lean, tip; if (this.side) { lean = turn(Math.atan2(-x, y) * DEG - this.w0); tip = 0; if (q && this.q0) { const [ax, ay, az, aw] = this.q0, [bx, by, bz, bw] = q, dx = aw * bx - ax * bw - ay * bz + az * by, dw = aw * bw + ax * bx + ay * by + az * bz; tip = -turn(2 * Math.atan2(dx, dw) * DEG); } } else { lean = this.rawL = Math.asin(clamp(-x / g, -1, 1)) * DEG - this.r0; if (this.over) lean *= this.lf; tip = turn(Math.atan2(z, y) * DEG - this.p0); }
    this.raw = tip; const full = [32, 24, 17][this.sens], dz = (v, d) => Math.sign(v) * Math.max(0, Math.abs(v) - d), r = clamp(dz(lean, 1.5) / full, -1, 1), p = dz(tip * (this.flip ? -1 : 1), 2), top = this.fwd || [14, 11, 8][this.sens];
    this.steer = Math.sign(r) * Math.pow(Math.abs(r), 1.18); this.gas = clamp(p / (p > 0 ? top : [15, 12, 9][this.sens]), -1, 1);
  },
  /* Averaged over a moment, so a wobble or leaning in early for the start does not spoil it. */
  settle(first, exact) { if (first) this.n = 0; if (!this.useTilt() || !this.live || !this.v) return; if (!this.n) { this.sv = [0, 0, 0]; this.sq = this.q ? [0, 0, 0, 0] : null; } this.n++; this.v.forEach((c, i) => { this.sv[i] += c; }); if (this.sq && this.q) { const k = this.sq.reduce((a, c, i) => a + c * this.q[i], 0) < 0 ? -1 : 1; this.q.forEach((c, i) => { this.sq[i] += c * k; }); } const h = this.sq ? Math.hypot(...this.sq) : 0; this.level(this.sv, h > 0 ? this.sq.map(c => c / h) : null, exact); },
  /* A quick reset while riding: this angle is now "coast". Steering is left alone in case you are mid-corner. */
  centre() { if (!this.useTilt() || !this.v) return; if (this.side) { const w = this.w0; this.level(this.v, this.q, true); this.w0 = w; this.side = true; } else this.p0 = Math.atan2(this.v[2], this.v[1]) * DEG; }
};
