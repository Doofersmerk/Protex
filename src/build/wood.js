// The eight woods. Which one is in a wall depends on the region, and on nothing else: the rooms look the same everywhere, only who breaks a wall open finds out. Everybody works it out for himself from the seed of the world.
import { hash } from '../rng.js';
// c: light and dark of the grain (0 to 255); k: how strong the rings, the fibres, the knots and the dark dashes of birch are; say: what one thinks when it is in the hand
export const WOODS = [
  { id: 'oak', name: 'Oak', c: [[196, 154, 100], [138, 98, 56]], k: [.9, .5, .5, 0], say: 'Light brown, straight grain. Older than the wallpaper.' },
  { id: 'spruce', name: 'Spruce', c: [[124, 84, 52], [78, 48, 30]], k: [1, .5, .9, 0], say: 'Dark brown with a little red in it, and knots.' },
  { id: 'birch', name: 'Birch', c: [[226, 208, 170], [200, 174, 130]], k: [.55, .35, 0, 1], say: 'Pale as cream, with short dark dashes.' },
  { id: 'darkoak', name: 'Dark oak', c: [[78, 52, 30], [42, 27, 15]], k: [.9, .6, .3, 0], say: 'Nearly black. Heavy for its size.' },
  { id: 'jungle', name: 'Jungle', c: [[182, 124, 84], [138, 86, 54]], k: [.7, .7, .3, 0], say: 'Warm orange-brown. It smells of rain.' },
  { id: 'acacia', name: 'Acacia', c: [[196, 104, 50], [146, 70, 32]], k: [.9, .45, .3, 0], say: 'Orange, all the way through.' },
  { id: 'cherry', name: 'Cherry', c: [[228, 178, 166], [194, 134, 126]], k: [.7, .4, .25, 0], say: 'Soft pink. Somebody put this inside a wall.' },
  { id: 'mangrove', name: 'Mangrove', c: [[126, 50, 40], [82, 28, 24]], k: [.8, .6, .35, 0], say: 'Deep red-brown. It has stood in water.' }
];
export const WBASE = ['stud', 'plank', 'wbeam', 'wpanel', 'wdeco', 'batten'], isW = new Set(WBASE);
export const kindOf = (b, w) => w > 0 && w < 8 && isW.has(b) ? b + '_' + WOODS[w].id : b;
const ALIAS = new Map(WBASE.flatMap(b => WOODS.map((_, w) => [kindOf(b, w), { b, w }]))); export const woodOf = k => ALIAS.get(k) || null, baseOf = k => { const a = ALIAS.get(k); return a ? a.b : k; };
// every table that says something about a kind of thing says the same about all its woods
export const spread = T => { for (const [k, a] of ALIAS) if (a.w && T[a.b] !== undefined && T[k] === undefined) T[k] = T[a.b]; return T; };
export const spreadSet = S => { for (const [k, a] of ALIAS) if (a.w && S.has(a.b)) S.add(k); return S; };
const WHAT = {
  stud: { n: 'stud', kg: .9, stack: 12, tool: 'bash', t: 'Out of a wall. A saw bench makes planks of it.' }, plank: { n: 'planks', kg: .45, stack: 24, tool: 'bash', t: 'Sawn and ready. For walls, floors and roofs.' }, wbeam: { n: 'beam', kg: 1.8, stack: 8, tool: 'bash', t: 'Squared off. For what has to hold something up.' },
  wpanel: { n: 'panel', kg: .8, stack: 16, t: 'Planks joined edge to edge.' }, wdeco: { n: 'carved panel', kg: .9, stack: 12, t: 'A frame and a rosette. For a wall one wants to look at.' }, batten: { n: 'battens', kg: .2, stack: 30, tool: 'bash', t: 'Thin strips, tied together.' } };
const entry = (b, w) => ({ name: WOODS[w].name + ' ' + WHAT[b].n, kg: WHAT[b].kg, stack: WHAT[b].stack, raw: 1, ...(WHAT[b].tool ? { tool: WHAT[b].tool } : {}), text: WOODS[w].say + ' ' + WHAT[b].t });
export const OAKSTUD = entry('stud', 0), WOODITEMS = Object.fromEntries(WBASE.flatMap(b => WOODS.map((_, w) => [kindOf(b, w), entry(b, w)])).filter(([k]) => k !== 'stud'));
// ---- where which wood is: regions some 70 m across with crooked borders. Where one starts it is oak
const CELL = 74, at = new Map();
const mid = (seed, i, j) => { const k = seed + ',' + i + ',' + j; let c = at.get(k); if (c) return c; if (at.size > 4000) at.clear(); const h = n => hash(seed, i, j, 7700 + n) / 4294967296; if (!i && !j) c = { x: 24, z: 24, w: 0 }; else { const no = new Set([Math.abs(i) < 2 && Math.abs(j) < 2 ? 0 : -1]); let w = Math.floor(h(3) * 8); if (no.has(w)) w = 1 + Math.floor(h(4) * 7); c = { x: 24 + (i + (h(1) - .5) * .7) * CELL, z: 24 + (j + (h(2) - .5) * .7) * CELL, w }; } at.set(k, c); return c; };
export function woodAt(seed, x, z) { const i0 = Math.round((x - 24) / CELL), j0 = Math.round((z - 24) / CELL); let b = null, bd = 1e18; for (let j = j0 - 2; j <= j0 + 2; j++) for (let i = i0 - 2; i <= i0 + 2; i++) { const c = mid(seed, i, j), d = (c.x - x) ** 2 + (c.z - z) ** 2; if (d < bd) { bd = d; b = c; } } return b.w; }
// the wood behind a panel of a wall: both sides of it and every headset have to come to the same answer, so it is asked for at the middle of the panel
export const woodIn = (seed, v, line, a) => { const p = (line + .5) * .2, q = (a + .5) * .8; return v % 2 ? woodAt(seed, p, q) : woodAt(seed, q, p); };
