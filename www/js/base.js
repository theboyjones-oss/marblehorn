/* Shared bits: saved progress, small helpers and the tracks themselves. */
import { course, drawn, shape, PW } from './plan.js'; import { trackOf } from './leagues.js'; import { PALS, FIRST, lum } from './looks.js'; import { Ctl } from './controls.js';
export const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), ORD = ['', '1st', '2nd', '3rd', '4th', '5th', '6th'], clock = t => t >= 60 ? Math.floor(t / 60) + ':' + (t % 60).toFixed(1).padStart(4, '0') : t.toFixed(1) + ' s';
const APP = window.Native || null;
export const load = (k, d) => { try { const v = APP ? APP.load(k) : localStorage.getItem('marblehorn_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, save = (k, v) => { try { APP ? APP.save(k, JSON.stringify(v)) : localStorage.setItem('marblehorn_' + k, JSON.stringify(v)); } catch (e) { } };
export const G = { best: load('times', {}), own: load('own', []), mute: load('mute', false), lg: Object.assign({ open: 0, s: {} }, load('league', {})), set: Object.assign({ mode: 'tilt', sens: 1, flip: false, help: true, fwd: 0, tuned: 0, over: 1 }, load('set', {})), look: Object.assign({}, FIRST, load('look', {})), seen: load('seen', 0), mode: '', M: null, r: null };
export const applySet = () => { Ctl.mode = G.set.mode; Ctl.sens = G.set.sens; Ctl.flip = G.set.flip; Ctl.fwd = G.set.fwd; Ctl.lf = G.set.over; }; applySet();
const cache = new Map(); export const pts = p => { if (!cache.has(p.id)) cache.set(p.id, p.prof ? drawn(p.prof, p.t) : course(p.seed, p.diff, p.len)); return cache.get(p.id); };
export const find = id => trackOf(id) || G.own.find(p => p.id === id), seedOf = p => p.seed || Math.abs([...p.id].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7)) % 9973 + 1;
export const show = c => { document.body.className = c; }, buzz = k => { try { if (APP) return APP.haptic(k); navigator.vibrate && navigator.vibrate(k >= 3 ? [45, 60, 45] : [8, 18, 35][k]); } catch (e) { } };
/* Dress the page in a palette. */
export function wear(i) { const P = PALS[i % PALS.length], s = document.documentElement.style, mix = (h, k) => '#' + [1, 3, 5].map(q => Math.round(parseInt(h.substr(q, 2), 16) * (1 - k) + 255 * k).toString(16).padStart(2, '0')).join(''); s.setProperty('--ink', P.ink); s.setProperty('--mid', mix(P.ink, 0.17)); s.setProperty('--hot', P.rail); s.setProperty('--on', lum(P.rail) > 0.52 ? '#1a1410' : '#fff'); s.setProperty('--pale', P.inks[2]); G.pal = P; }
/* Keep the screen from dimming: nobody touches it while they steer by tilting. */
let lock = null; export async function awake(on) { try { if (APP) return APP.keepOn(on); if (on && !lock && navigator.wakeLock) lock = await navigator.wakeLock.request('screen'); else if (!on && lock) { lock.release(); lock = null; } } catch (e) { lock = null; } }
export const corners = (lv, extra) => `<p class="cor"><span><i></i>${lv[0]} flat out</span><span><i class="a"></i>${lv[1]} ease off</span><span><i class="r"></i>${lv[2]} brake</span>${extra || ''}</p>`, levels = S => S.corners.reduce((a, c) => { a[c.level]++; return a; }, [0, 0, 0]);
export { PW, shape };
