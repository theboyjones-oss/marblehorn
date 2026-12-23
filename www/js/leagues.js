/* Five leagues of four rounds. Everything grows from seeds, so every phone gets the same tracks. */
export const POINTS = [10, 8, 6, 4, 2, 1], UP = 3;
const R = (name, seed, diff, len, pal) => ({ name, seed, diff, len, pal });
export const LEAGUES = [
  { name: 'Pocket League', blurb: 'Gentle chutes and friendly marbles', skill: 0.72, rivals: ['Pip', 'Bubbles', 'Dottie', 'Plonk', 'Old Agate'], rounds: [R('Windowsill', 211, 0, 1100, 0), R('Teapot Drop', 223, 0.08, 1200, 5), R('Banister Run', 205, 0.14, 1250, 2), R('Biscuit Tin', 231, 0.2, 1300, 7)] },
  { name: 'Playground Cup', blurb: 'Tighter bends and the first big gaps', skill: 0.775, rivals: ['Alley', 'Taw', 'Cleo', 'Bosco', 'Mibs'], rounds: [R('Chalk Circle', 241, 0.28, 1400, 3), R('Slide and Seek', 252, 0.32, 1450, 1), R('Conker Lane', 267, 0.36, 1500, 6), R('Dusty Knees', 273, 0.42, 1550, 4)] },
  { name: 'Glassworks Trophy', blurb: 'Hot, fast and full of late braking', skill: 0.835, rivals: ['Ember', 'Cobalt', 'Flint', 'Rosetta', 'Quench'], rounds: [R('Furnace Mouth', 283, 0.48, 1650, 8), R('Blowpipe', 297, 0.52, 1700, 2), R('Molten Mile', 301, 0.56, 1700, 5), R('The Annealer', 313, 0.62, 1750, 9)] },
  { name: 'Masters League', blurb: 'Long, fast runs with no room for error', skill: 0.905, rivals: ['Ebru', 'Suma', 'Vellum', 'Indigo', 'Combs'], rounds: [R('Peacock Tail', 327, 0.68, 1850, 1), R('Nonpareil', 331, 0.72, 1900, 6), R('Stone and Vein', 349, 0.76, 1950, 0), R('Oxgall Falls', 357, 0.8, 2000, 3)] },
  { name: 'World of Marbles', blurb: 'The finest glass on the hardest runs', skill: 0.96, rivals: ['Galaxia', 'Onyx', 'Kintsugi', 'Mirage', 'The Shooter'], rounds: [R('Gravity Well', 363, 0.86, 2050, 9), R('Loop the Moon', 379, 0.9, 2100, 8), R('Shatterpoint', 391, 0.95, 2150, 4), R('The Big Marble', 399, 1, 2300, 7)] }
];
export const trackId = (l, r) => `l${l}r${r}`, trackOf = id => { const m = /^l(\d)r(\d)$/.exec(id); return m ? { id, l: +m[1], r: +m[2], ...LEAGUES[+m[1]].rounds[+m[2]] } : null; };
export const rivalsFor = (l, tweak) => LEAGUES[l].rivals.map((name, i) => ({ name, skill: LEAGUES[l].skill + (tweak || 0) + [0.018, 0.004, -0.014, -0.034, -0.058][i] }));
