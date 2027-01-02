// What the Neighborhood Watcher knows of the land: where there is room for something six metres tall, which way round a house is the short one, what can be seen from where, and the places it likes to stand. All of it follows from the seed, so whoever leads can work it out without having been there.
import { PX, OPEN, HILZ, SOLID, H } from '../config.js'; import { hash } from '../rng.js'; import { land, road, housesNear, houseIn, houseAt, hillPlan, HOLES, HW, HD, RW, WALLH, TOPY, OW, WIN0, WIN1, WIN2, ODOOR, windowsOf, exitsNear } from './hills.js'; import { SOLIDS, W, D } from './hillgeo.js'; import { BLM } from '../config.js';
void OPEN; void H;
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
// a point in the plan of a house: metres from the left back corner, seen from the front, and how high over its floor
export const local = (H, x, z) => { const [a, b] = houseIn(H, x, z), u = a + W / 2; return [H.mir ? W - u : u, b + D / 2]; };
// ---------------------------------------------------------------- where it can go. What it keeps away from: [x, z, how far]
const cellar = new Map(); function stuff(seed, bx, bz) { const k = seed + ':' + bx + ':' + bz; let L = cellar.get(k); if (L) return L; L = []; if (bz * BLM >= HILZ) { const P = hillPlan(seed, bx, bz); for (const t of P.trees) L.push([t.x, t.z, 2.35 * t.s + .55]); for (const t of P.towers) L.push([t.x, t.z, 4.0]); for (const s of P.signs) L.push([s.x, s.z, .95]); for (const s of P.mail) L.push([s.x, s.z, .75]); for (const s of P.poles) if (!s.bare) L.push([s.x, s.z, 1.5]); for (const r of P.rocks) L.push([r.x, r.z, r.s * 1.2 + .30]); } cellar.set(k, L); if (cellar.size > 400) cellar.delete(cellar.keys().next().value); return L; }
const around = (seed, x, z, r) => { const o = []; for (let b = Math.floor((z - r - 5) / BLM); b <= Math.floor((z + r + 5) / BLM); b++) for (let a = Math.floor((x - r - 5) / BLM); a <= Math.floor((x + r + 5) / BLM); a++) o.push(...stuff(seed, a, b)); for (const e of exitsNear(seed, x, z, r + 4)) o.push([e.x, e.z, 2.2]); return o; };
export const WALL = 1.55, PORCH = 2.5;                                           // how far from the walls it stays, and from the front, where the porch is
const atHouse = (H, x, z, m = WALL) => { const [u, v] = houseIn(H, x, z); return Math.abs(u) < W / 2 + m && v > -D / 2 - m && v < D / 2 + PORCH + m - .2; };
export function room(seed, x, z, m = WALL) { if (z < HILZ + 9) return false; for (const H of housesNear(seed, x, z, 9)) if (atHouse(H, x, z, m)) return false; for (const q of around(seed, x, z, 1)) if (Math.hypot(q[0] - x, q[1] - z) < q[2]) return false; return true; }
// how far it is to walk to a place from everywhere round it. Squares of a metre, seventy-seven by seventy-seven
export const C = 1, N = 77, H0 = (N - 1) / 2;
export class Field {
  constructor(seed, x, z, slack = 2.6) {
    const cx = Math.floor(x / C) - H0, cz = Math.floor(z / C) - H0, B = new Uint8Array(N * N), r = H0 * C + 2; this.cx = cx; this.cz = cz; this.x = x; this.z = z; const mid = i => (i + .5) * C;
    for (const q of around(seed, x, z, r)) { const k = Math.ceil(q[2] / C) + 1, i0 = Math.floor(q[0] / C) - cx, j0 = Math.floor(q[1] / C) - cz; for (let j = j0 - k; j <= j0 + k; j++) for (let i = i0 - k; i <= i0 + k; i++) if (i >= 0 && j >= 0 && i < N && j < N && Math.hypot(mid(cx + i) - q[0], mid(cz + j) - q[1]) < q[2]) B[j * N + i] = 1; }
    for (const H of housesNear(seed, x, z, r + 8)) { const i0 = Math.floor(H.x / C) - cx, j0 = Math.floor(H.z / C) - cz; for (let j = j0 - 11; j <= j0 + 11; j++) for (let i = i0 - 11; i <= i0 + 11; i++) if (i >= 0 && j >= 0 && i < N && j < N && atHouse(H, mid(cx + i), mid(cz + j))) B[j * N + i] = 1; } for (let j = 0; j < N; j++) if (mid(cz + j) < HILZ + 9) for (let i = 0; i < N; i++) B[j * N + i] = 1;
    const F = this.d = new Int16Array(N * N).fill(-1); this.b = B; let Q = []; const k = Math.ceil(slack / C); for (let j = H0 - k; j <= H0 + k; j++) for (let i = H0 - k; i <= H0 + k; i++) { const n = j * N + i, d = Math.hypot(mid(cx + i) - x, mid(cz + j) - z); if (d <= Math.max(slack, .8) && !B[n]) { F[n] = Math.round(d * 2); Q.push(n); } } Q.sort((a, b) => F[a] - F[b]);      // somebody may stand where it has no room: then as near as it gets
    for (let h = 0; h < Q.length; h++) { const n = Q[h], u = n % N, v = (n / N) | 0; for (let t = -1; t <= 1; t++) for (let s = -1; s <= 1; s++) { if (!s && !t) continue; const a = u + s, b = v + t; if (a < 0 || b < 0 || a >= N || b >= N) continue; const m = b * N + a; if (B[m] || s && t && (B[v * N + a] || B[b * N + u])) continue; const w = F[n] + (s && t ? 3 : 2); if (F[m] >= 0 && F[m] <= w) continue; if (F[m] < 0) Q.push(m); F[m] = w; } }
  }
  at(x, z) { const i = Math.floor(x / C) - this.cx, j = Math.floor(z / C) - this.cz; return i < 0 || j < 0 || i >= N || j >= N ? -1 : this.d[j * N + i]; }
  free(x, z) { const i = Math.floor(x / C) - this.cx, j = Math.floor(z / C) - this.cz; return i >= 0 && j >= 0 && i < N && j < N && !this.b[j * N + i]; }
  // may it go straight from one point to the other
  line(x0, z0, x1, z1) { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / .4); for (let k = 0; k <= n; k++) if (!this.free(x0 + (x1 - x0) * k / (n || 1), z0 + (z1 - z0) * k / (n || 1))) return false; return true; }
  // the way down from x, z: a point some metres on that one can go straight to. null: there is no way
  next(x, z) { let i = Math.floor(x / C) - this.cx, j = Math.floor(z / C) - this.cz, d = i < 0 || j < 0 || i >= N || j >= N ? -1 : this.d[j * N + i], o = null; if (d < 0) { let b = 1e9; for (let t = -2; t <= 2; t++) for (let s = -2; s <= 2; s++) { const a = i + s, c = j + t; if (a < 0 || c < 0 || a >= N || c >= N) continue; const q = this.d[c * N + a]; if (q >= 0 && q + Math.hypot(s, t) * 9 < b) { b = q + Math.hypot(s, t) * 9; o = [a, c]; } } return o ? [(this.cx + o[0] + .5) * C, (this.cz + o[1] + .5) * C] : null; }
    for (let k = 0; k < 7 && d > 0; k++) { let b = d, q = null; for (let t = -1; t <= 1; t++) for (let s = -1; s <= 1; s++) { const a = i + s, c = j + t; if (a < 0 || c < 0 || a >= N || c >= N || !s && !t) continue; const w = this.d[c * N + a]; if (w < 0 || s && t && (this.b[j * N + a] || this.b[c * N + i])) continue; if (w < b) { b = w; q = [a, c]; } } if (!q) break; const px = (this.cx + q[0] + .5) * C, pz = (this.cz + q[1] + .5) * C; if (o && !this.line(x, z, px, pz)) break; o = [px, pz]; [i, j] = q; d = b; } return o; }
}
// ---------------------------------------------------------------- what can be seen from where: the land is in the way, and houses, but not what is open in them. Curtains are not
const SPAN = { 2: SOLID[WIN2], 0: SOLID[WIN0], 1: SOLID[WIN1], 9: SOLID[ODOOR] }, LEN = [W, D, W, D]; void OW;
const through = (s, t, y) => { for (const q of HOLES) if (q.s === s && t > q.a * PX + .03 && t < q.b * PX - .03) return !SPAN[q.f].some(([a, b]) => y > a && y < b); return false; };
// a line from a to b inside the house frame; is anything of the house in it
export function houseStops(H, ax, ay, az, bx, by, bz) {
  const [u0, v0] = local(H, ax, az), [u1, v1] = local(H, bx, bz), y0 = ay - H.y, y1 = by - H.y, du = u1 - u0, dv = v1 - v0, dy = y1 - y0; const inA = u0 > 0 && u0 < W && v0 > 0 && v0 < D && y0 < WALLH, inB = u1 > 0 && u1 < W && v1 > 0 && v1 < D && y1 < WALLH;
  // the roof: higher toward the middle
  for (let k = 1; k < 24; k++) { const t = k / 24, u = u0 + du * t, v = v0 + dv * t, y = y0 + dy * t; if (u > -.4 && u < W + .4 && v > -.4 && v < D + .4 && y > WALLH - .25 && y < WALLH + (TOPY - WALLH) * (1 - Math.abs(u - W / 2) / (W / 2 + .45))) return true; }
  if (!inA && !inB && (Math.max(u0, u1) < 0 || Math.min(u0, u1) > W || Math.max(v0, v1) < 0 || Math.min(v0, v1) > D)) return false;
  for (const [s, a, b, c, d, L] of [[0, v0, dv, u0, du, D], [2, v0, dv, u0, du, 0], [1, u0, du, v0, dv, W], [3, u0, du, v0, dv, 0]]) { if (Math.abs(b) < 1e-6) continue; const t = (L - a) / b; if (t <= 0 || t >= 1) continue; const w = c + d * t, y = y0 + dy * t; if (w < -.02 || w > LEN[s] + .02 || y > WALLH || y < -1.5) continue; if (!through(s, w, y)) return true; }
  if (inA || inB) for (const q of SOLIDS) { let lo = 0, hi = 1; for (const [p, e, a, b] of [[u0, du, q[0], q[2]], [v0, dv, q[1], q[3]], [y0, dy, q[4], q[5]]]) { if (Math.abs(e) < 1e-9) { if (p < a || p > b) { lo = 2; break; } continue; } const m = (a - p) / e, n = (b - p) / e; lo = Math.max(lo, Math.min(m, n)); hi = Math.min(hi, Math.max(m, n)); } if (lo < hi && lo > .001 && lo < .999) return true; }
  return false;
}
export function sees(seed, ax, ay, az, bx, by, bz) {
  const l = Math.hypot(bx - ax, bz - az), n = Math.ceil(l / 1.6); for (let k = 1; k < n; k++) { const t = k / n; if (land(seed, ax + (bx - ax) * t, az + (bz - az) * t) > ay + (by - ay) * t + .02) return false; }
  const mx = (ax + bx) / 2, mz = (az + bz) / 2, dx = (bx - ax) / (l || 1), dz = (bz - az) / (l || 1); for (const H of housesNear(seed, mx, mz, l / 2 + 7)) { const k = cl((H.x - ax) * dx + (H.z - az) * dz, 0, l); if (Math.hypot(ax + dx * k - H.x, az + dz * k - H.z) > 7) continue; if (houseStops(H, ax, ay, az, bx, by, bz)) return false; } return true;
}
export const houseHere = (seed, x, z) => housesNear(seed, x, z, 6).find(H => Math.abs(houseIn(H, x, z)[0]) < W / 2 && Math.abs(houseIn(H, x, z)[1]) < D / 2) || null;
// ---------------------------------------------------------------- where it likes to stand
// before a window, to look in. y: the middle of the window. Not before those that have a porch under them, nor where a fence or a tree leaves no room
export function atWindows(seed, H) { return windowsOf(H).map((w, i) => { const nx = [0, 1, 0, -1][w.n], nz = [1, 0, -1, 0][w.n], front = w.n === H.n; if (front) return null; const x = w.x + nx * 1.85, z = w.z + nz * 1.85; return room(seed, x, z, 1.5) ? { k: 'win', x, z, yaw: Math.atan2(-nx, -nz), H, w, i } : null; }).filter(Boolean); }
// beside the corner of a house with half of it showing; on the road; in the open on a rise; seen from p. u: a number that stays the same for the same wish
export function posts(seed, p, lo, hi, n = 0) {
  const L = []; for (const H of housesNear(seed, p.x, p.z, hi)) { const r = Math.hypot(H.x - p.x, H.z - p.z); if (r < lo - 4 || r > hi) continue; for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const [x, z] = houseAt(H, a * (W / 2 + 1.75), b * (D / 2 - .6)), d = Math.hypot(x - p.x, z - p.z); if (d < lo || d > hi || !room(seed, x, z, 1.5)) continue; L.push({ k: 'corner', x, z, H }); } const [x, z] = houseAt(H, 0, -(D / 2 + 2.4)); if (room(seed, x, z)) L.push({ k: 'behind', x, z, H }); }
  for (let i = 0; i < 26; i++) { const a = (i + n * .37) / 26 * 6.283, r = lo + (hi - lo) * (hash(i, n, Math.round(p.x)) % 1000) / 1000, x = p.x + Math.sin(a) * r, z = p.z + Math.cos(a) * r; if (!room(seed, x, z)) continue; const d = road(seed, x, z), y = land(seed, x, z); L.push({ k: d < RW ? 'road' : y > land(seed, x + Math.sin(a) * 12, z + Math.cos(a) * 12) + .4 && y > land(seed, x - Math.sin(a) * 12, z - Math.cos(a) * 12) + .6 ? 'rise' : 'yard', x, z }); } return L;
}
