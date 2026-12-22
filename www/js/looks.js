/* Palettes for the worlds, and everything a marble can be made of. */
const P = (name, inks, sky, wood, rail, ink, style) => ({ name, inks, sky, wood, rail, ink, style });
export const PALS = [
  P('Harbour', ['#12385e', '#f3e7cc', '#2f7f9e', '#e4a93c', '#c9513f'], ['#2b6f93', '#cfe6e2'], ['#edc793', '#a86f3f'], '#c9513f', '#0e2742', 0),
  P('Peacock', ['#0a4650', '#17a08f', '#f1ead2', '#f08a35', '#1d2050'], ['#0f6d73', '#bfe8d4'], ['#f0cf9f', '#93613b'], '#f08a35', '#0b2d3a', 1),
  P('Rhubarb', ['#8c1f45', '#ef7d95', '#fbe6da', '#f3b25f', '#46306b'], ['#d65f80', '#fbdcd0'], ['#f3d3a8', '#9a5d43'], '#46306b', '#3a1636', 0),
  P('Meadow', ['#1c5a43', '#a9cf5c', '#f6f0d6', '#e86a3a', '#3f9c79'], ['#58a98a', '#e6f0c4'], ['#eccb95', '#8f6238'], '#e86a3a', '#143a30', 2),
  P('Clay', ['#7b2d1f', '#e2855a', '#f7e3c8', '#2c6a73', '#d9a23f'], ['#cf7549', '#f8dfba'], ['#f1d2a6', '#7c4a30'], '#2c6a73', '#3b1b18', 1),
  P('Sherbet', ['#2f63c8', '#ffd45c', '#fff6e6', '#ff7f6b', '#62c3cf'], ['#5ea5ee', '#ffeec0'], ['#f6d7a6', '#a56a42'], '#ff7f6b', '#1b2f66', 2),
  P('Orchid', ['#3b2a78', '#b98bdc', '#f8ebf4', '#f2a03d', '#d4588f'], ['#8569c9', '#f3d3e6'], ['#efd0a8', '#85563f'], '#f2a03d', '#271a52', 0),
  P('Mustard', ['#5b3b12', '#efb52e', '#fdf2cf', '#1f7a78', '#d3602b'], ['#e2a83a', '#fdf0c0'], ['#efca92', '#855631'], '#1f7a78', '#3a2510', 1),
  P('Midnight', ['#0c1440', '#3656c4', '#e9ecff', '#f7c74b', '#8b3fae'], ['#10184a', '#3f59a8'], ['#c9a47c', '#5e4032'], '#f7c74b', '#070c2b', 0),
  P('Ember', ['#2a0f1c', '#d8402b', '#ffd98a', '#f58a2c', '#7a1f3a'], ['#4a1528', '#d9623a'], ['#dba671', '#5a3122'], '#ffd98a', '#1f0a14', 2)
];
export const COLS = ['#e23d32', '#ff8a34', '#ffcf3d', '#a6d14a', '#27a567', '#17b8b0', '#3591ea', '#2a43ad', '#7d4cd6', '#e64f9b', '#fbf3e2', '#a7b0b9', '#4a5060', '#16171d'];
export const COLN = ['Red', 'Orange', 'Yellow', 'Lime', 'Green', 'Teal', 'Blue', 'Navy', 'Purple', 'Pink', 'Cream', 'Silver', 'Slate', 'Black'];
export const KINDS = ['Cat’s eye', 'Swirl', 'Galaxy', 'Inked', 'Steel', 'Ember', 'Bubbles', 'Beach ball'];
export const FIRST = { kind: 0, a: 0, b: 2, c: 6 };
export const randomLook = r => { const p = n => Math.floor(r() * n), a = p(14), b = (a + 2 + p(10)) % 14; return { kind: p(KINDS.length), a, b, c: (b + 3 + p(8)) % 14 }; };
const hash = s => [...s].reduce((a, c) => (a * 33 + c.charCodeAt(0)) >>> 0, 5381), rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), far = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
/* Rivals look the same wherever you meet them, but never share a main colour in one race. */
export function rivalLooks(names, mine) { const used = [COLS[mine.a]]; return names.map(n => { let s = hash(n); const l = randomLook(() => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }); for (let k = 0; k < 14 && used.some(u => far(u, COLS[l.a]) < 95); k++) l.a = (l.a + 5) % 13; if (l.b === l.a) l.b = (l.b + 4) % 14; used.push(COLS[l.a]); return l; }); }
export const lum = h => { const c = rgb(h); return (c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11) / 255; };
