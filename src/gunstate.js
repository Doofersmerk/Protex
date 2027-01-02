// The pistol as numbers: what is in it, and what that means for a bag. No pictures here; the server of the SMP reads this too.
// pg of a pistol: m: rounds in its magazine (null: none in it), c: 1 when one is in the barrel, b: 1 when the slide is held back, l: rounds in a magazine that is just sliding out. n of a magazine: rounds in it
export const CAP = 7, HURT = { head: 34, body: 16, leg: 9 }, WOUND = { head: 1000, body: 36, leg: 36 };                     // what a bullet takes: from the Dimmer, and from a person: three anywhere are the end, one in the head is
const int = (v, a, b) => Math.max(a, Math.min(b, Math.round(+v) || 0));
export const gunOf = it => { const g = it.pg; if (!g || typeof g !== 'object' || Array.isArray(g)) return it.pg = { m: 0, c: 0 }; return g; };
// numbers that came from somewhere else are put right
export function setRight(it) { if (it.k === 'mag') { it.n = int(it.n, 0, CAP); if (!it.n) delete it.n; } else if (it.k === 'pistol') { const g = it.pg && typeof it.pg === 'object' && !Array.isArray(it.pg) ? it.pg : { m: 0 }; it.pg = { m: g.m == null ? null : int(g.m, 0, CAP), c: g.c ? 1 : 0, ...(g.b && !g.c ? { b: 1 } : {}), ...(g.m == null && g.l != null ? { l: int(g.l, 0, CAP) } : {}) }; } return it; }
// what is inside it, as things that can be counted
export function within(it) { if (it.k === 'mag') return it.n ? [['round', int(it.n, 0, CAP)]] : []; if (it.k !== 'pistol') return []; const g = it.pg && typeof it.pg === 'object' && !Array.isArray(it.pg) ? it.pg : { m: 0 }, L = [], r = (g.m == null ? int(g.l, 0, CAP) : int(g.m, 0, CAP)) + (g.c ? 1 : 0); if (g.m != null || g.l != null) L.push(['mag', 1]); if (r) L.push(['round', r]); return L; }
// the trigger: what happens to the numbers. 'shot', 'click' (nothing in the barrel), 'slack' (the slide is back)
export function fire(it) { const g = gunOf(it); if (g.b) return 'slack'; if (!g.c) return 'click'; g.c = 0; if (g.m > 0) { g.m--; g.c = 1; } else if (g.m === 0) g.b = 1; return 'shot'; }
// the slide is drawn right back: what was in the barrel falls out. true: a whole round fell out
export function draw(it) { const g = gunOf(it), out = !!g.c; g.c = 0; if (g.m === 0) g.b = 1; return out; }
// it runs forward again and takes a round with it, if there is one
export function home(it) { const g = gunOf(it); delete g.b; if (!g.c && g.m > 0) { g.m--; g.c = 1; } return !!g.c; }
// as it comes out of the spawn menu: full
export const full = it => { if (it.k === 'mag') it.n = CAP; else if (it.k === 'pistol') it.pg = { m: CAP, c: 0 }; return it; };
// said in words, for the strip in the bag
export function told(it) { if (it.k === 'mag') return (it.n || 0) + ' of ' + CAP + ' rounds'; if (it.k !== 'pistol') return ''; const g = it.pg && !Array.isArray(it.pg) ? it.pg : { m: 0 }, n = (g.m || 0) + (g.c ? 1 : 0); return (n ? n + (n === 1 ? ' round' : ' rounds') : 'empty') + (g.m == null ? ', no magazine' : ''); }
