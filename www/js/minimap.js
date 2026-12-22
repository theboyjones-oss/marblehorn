import { clamp, lerp } from './plan.js'; import { STEP, LIP } from './run.js';
/* The little map in the corner. It turns with you, so up is always the way you are rolling. */
export const Mini = {
  load(M, pal, tint) {
    const line = (a, b) => { const p = new Path2D(); for (let i = Math.round(a / STEP), k = 0; i <= Math.min(M.n - 1, b / STEP); i += 2, k++) k ? p.lineTo(M.P[i][0], M.P[i][2]) : p.moveTo(M.P[i][0], M.P[i][2]); return p; };
    this.M = M; this.tint = tint; this.col = { land: pal.inks[1], ink: pal.ink, way: '#fff8ea' }; this.all = line(2, M.len - 2); this.cor = M.corners.filter(c => c.level).map(c => [line(c.a, c.b), c.level]); const a = M.at(M.finish, -LIP - 2), b = M.at(M.finish, LIP + 2); this.fin = new Path2D(); this.fin.moveTo(a[0], a[2]); this.fin.lineTo(b[0], b[2]); this.R = 30; this.t = 0; this.f = null;
  },
  draw(cv, race, dt) {
    const me = race.me, near = race.all.slice(1).map(q => Math.abs(q.s - me.s)).sort((a, b) => a - b), nr = near[Math.min(2, near.length - 1)]; this.R = lerp(this.R, clamp(11 + nr * 1.25, 16, 105), Math.min(1, dt * 1.1)); this.t += dt; if (this.t < 0.03 && this.done === race) return; this.t = 0; this.done = race;
    const w = cv.clientWidth, h = cv.clientHeight; if (!w) return; const D = Math.min(devicePixelRatio || 1, 2); if (cv.width !== Math.round(w * D)) { cv.width = Math.round(w * D); cv.height = Math.round(h * D); }
    const r = this.M.right(me.s), l = Math.hypot(r[0], r[2]) || 1, fx = r[2] / l, fz = -r[0] / l; this.f = this.f ? [lerp(this.f[0], fx, 0.25), lerp(this.f[1], fz, 0.25)] : [fx, fz]; const q0 = Math.hypot(...this.f) || 1, X = this.f[0] / q0, Z = this.f[1] / q0, g = cv.getContext('2d'), C = this.col, k = h * 0.6 / this.R, cx = w / 2, cy = h * 0.64, px = me.p[0], pz = me.p[2], at = p => { const dx = p[0] - px, dz = p[2] - pz; return [cx + k * (-dx * Z + dz * X), cy - k * (dx * X + dz * Z)]; };
    g.setTransform(D, 0, 0, D, 0, 0); g.fillStyle = C.land; g.fillRect(0, 0, w, h); g.lineJoin = g.lineCap = 'round'; g.setTransform(-D * k * Z, -D * k * X, D * k * X, -D * k * Z, D * (cx - k * (-px * Z + pz * X)), D * (cy + k * (px * X + pz * Z))); const wd = Math.max(LIP * 2, 12 / k), ln = (p, s, l) => { g.strokeStyle = s; g.lineWidth = l; g.stroke(p); }; ln(this.all, C.ink, wd + 5 / k); ln(this.all, C.way, wd); g.lineCap = 'butt'; for (const [p, l] of this.cor) ln(p, l === 2 ? '#ff6a58' : '#ffcf5c', wd); ln(this.fin, C.ink, 4.5); g.setLineDash([2.4, 2.4]); ln(this.fin, '#fff', 4.5); g.setLineDash([]);
    g.setTransform(D, 0, 0, D, 0, 0); const dot = (x, y, r, f, b) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = f; g.fill(); g.lineWidth = b; g.strokeStyle = C.ink; g.stroke(); };
    for (const q of race.all.slice(1)) { const [x, y] = at(q.p), U = clamp(x, 8, w - 8), V = clamp(y, 8, h - 8), off = Math.abs(U - x) + Math.abs(V - y) > 2; dot(U, V, off ? 4 : 5.2, this.tint[q.id], off ? 1.5 : 2); }
    dot(cx, cy, 8.5, C.ink, 1); g.beginPath(); g.arc(cx, cy, 6.2, 0, 7); g.fillStyle = this.tint[0]; g.fill(); g.lineWidth = 2; g.strokeStyle = '#fff'; g.stroke();
  }
};
