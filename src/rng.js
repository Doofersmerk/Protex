// Numbers that only depend on where you ask for them: the same seed always gives the same place.
export function hash(a, b, c, d) {
  let h = (a | 0) ^ 0x9e3779b9; h = Math.imul(h ^ (h >>> 16), 0x85ebca6b); h ^= Math.imul((b | 0) + 0x27d4eb2f, 0xc2b2ae35); h = Math.imul(h ^ (h >>> 13), 0x9e3779b1);
  h ^= Math.imul((c | 0) + 0x165667b1, 0x85ebca77); h = Math.imul(h ^ (h >>> 15), 0xc2b2ae3d); h ^= Math.imul((d | 0) + 0x2545f491, 0x27d4eb2f); h = Math.imul(h ^ (h >>> 13), 0x165667b1); return (h ^ (h >>> 16)) >>> 0;
}
export function rand(a, b, c, d) {
  let s = hash(a, b, c, d); const f = function () { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1)); f.pick = l => l[Math.floor(f() * l.length)]; f.chance = p => f() < p; return f;
}
export function seedOf(text) { const s = String(text).trim(); if (/^-?\d{1,10}$/.test(s)) return parseInt(s, 10) | 0; let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h | 0; }
const sm = t => t * t * (3 - 2 * t);
export function vnoise(seed, x, y) { const i = Math.floor(x), j = Math.floor(y), u = sm(x - i), v = sm(y - j), g = (a, b) => hash(seed, a, b, 77) / 4294967296; return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v; }
export function weighted(r, table) { let t = 0; for (const k in table) t += table[k]; let v = r() * t; for (const k in table) if ((v -= table[k]) < 0) return k; return Object.keys(table)[0]; }
