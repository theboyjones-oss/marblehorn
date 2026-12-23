/* The marbles you can win at keepsies. st is speed, grip, weight and brakes, each 1 to 5. Better tiers are a little better overall, but every one has a weak side. */
const M = (id, name, kind, a, b, c, st, tier, say) => ({ id, name, look: { kind, a, b, c }, st: st.split('').map(Number), tier, say });
export const TIERS = ['', 'Common', 'Uncommon', 'Rare', 'Legend'], QUAL = ['Speed', 'Grip', 'Weight', 'Brakes'];
export const MARBLES = [
  M('clay', 'Old Clay', 3, 1, 11, 10, '2343', 1, 'Dug up in somebody’s garden.'),
  M('pepper', 'Peppermint', 7, 0, 10, 0, '3333', 1, 'Smells faintly of sweets.'),
  M('bee', 'Bumblebee', 1, 2, 13, 2, '3423', 1, 'Buzzes on fast straights.'),
  M('puddle', 'Puddle', 6, 6, 5, 10, '3324', 1, 'Leaves everything a bit damp.'),
  M('lime', 'Limeade', 0, 3, 10, 4, '4323', 1, 'Fizzy, and a bit light.'),
  M('brick', 'Brick End', 3, 0, 1, 12, '2352', 1, 'You don’t bump it. It bumps you.'),
  M('ink', 'Inkling', 3, 7, 6, 10, '3225', 1, 'Not the quickest, but it brakes later than anyone.'),
  M('cats', 'Alley Cat', 0, 4, 2, 11, '3432', 1, 'Always lands on its feet.'),
  M('ox', 'Oxblood', 1, 0, 13, 10, '4342', 2, 'Deep red and in no hurry to share.'),
  M('sea', 'Sea Glass', 6, 5, 4, 10, '3514', 2, 'Smoothed by a thousand tides.'),
  M('plum', 'Sugar Plum', 2, 8, 9, 10, '4333', 2, 'Sparkly, and knows it.'),
  M('ball', 'Ball Bearing', 4, 11, 6, 11, '4153', 2, 'Escaped from a digger.'),
  M('jelly', 'Jellyfish', 5, 9, 8, 6, '3424', 2, 'Glows when it’s cross.'),
  M('humbug', 'Humbug', 7, 13, 10, 13, '4432', 2, 'Bah.'),
  M('lagoon', 'Lagoon', 1, 5, 6, 2, '3335', 3, 'You can hear the sea in it.'),
  M('lava', 'Lava Lamp', 5, 1, 0, 2, '5324', 3, 'Mesmerising. Watch the road.'),
  M('cannon', 'Cannonball', 4, 13, 1, 12, '4253', 3, 'Clears its own path.'),
  M('tiger', 'Tiger Eye', 0, 1, 13, 2, '4523', 3, 'Corners like it’s hunting.'),
  M('frost', 'Frostbite', 6, 10, 6, 5, '5432', 3, 'Cold, quick and quiet.'),
  M('squid', 'Giant Squid', 3, 13, 9, 7, '3425', 3, 'Ten arms, and every one of them is a brake.'),
  M('milky', 'Milky Way', 2, 7, 8, 10, '5424', 4, 'There’s a whole sky in there.'),
  M('gold', 'King’s Gold', 4, 2, 0, 1, '4353', 4, 'Heavier than it looks. Worth it.'),
  M('phoenix', 'Phoenix', 5, 0, 2, 1, '5334', 4, 'Lose it and it always comes back. For someone else.'),
  M('doodle', 'The Marblehorn', 3, 9, 5, 2, '4434', 4, 'The one the whole playground talks about.')
];
export const marble = id => MARBLES.find(m => m.id === id) || null, STARTERS = ['clay', 'pepper', 'puddle'];
export const TRADERS = ['Pip', 'Bosco', 'Cleo', 'Taw', 'Mibs', 'Dottie', 'Flint', 'Rosetta', 'Ember', 'Suma', 'Indigo', 'Onyx', 'Mirage', 'Kintsugi'];
/* Three rivals who fancy a game. Nobody stakes a marble much better than the best you could put up. */
export function offers(bag, wins, rnd) {
  const top = Math.max(1, ...bag.map(id => marble(id).tier)), names = TRADERS.slice(), left = MARBLES.filter(m => !bag.includes(m.id)), out = [], take = a => a.splice(Math.floor(rnd() * a.length), 1)[0];
  const reach = Math.min(4, top + 1); for (const want of [Math.max(1, reach - 1), reach, 1 + Math.floor(rnd() * reach)]) { let near = left.filter(m => m.tier === want); for (let t = reach; !near.length && t > 0; t--) near = left.filter(m => m.tier === t); if (!near.length) near = left.slice(); if (!near.length) break; const m = near[Math.floor(rnd() * near.length)]; left.splice(left.indexOf(m), 1); out.push({ name: take(names), id: m.id, need: Math.max(1, m.tier - 1), skill: [0, 0.7, 0.755, 0.845, 0.925][m.tier] + Math.min(0.02, wins * 0.0015) + (rnd() - 0.5) * 0.02, l: Math.min(4, Math.floor(rnd() * 2) + m.tier - 1), r: Math.floor(rnd() * 4) }); }
  return out;
}
