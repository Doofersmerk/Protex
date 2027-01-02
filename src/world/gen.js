// Level 0: the plan. A block (48 m) is cut into rooms and corridors, neighbours are joined, rooms get pillars, stubs and niches; the result is a picture of 0.2 m pixels that walls, light and collision are all made from.
import { stock, thin } from './stock.js'; import { BL, PX, OPEN, WALL, LINTEL, LOW, DIFF } from '../config.js';
import { hash, rand, vnoise } from '../rng.js';
import { furnish } from './furnish.js'; import { isPool, makePool } from './pool.js'; import { isHills, makeHills } from './hills.js'; import { ITEMS } from '../items.js'; import { isHotel, makeHotel } from './hotel.js'; import { stuffHotel } from './hotelstuff.js'; import { isArcade, makeArcade } from './arcade.js'; import { stuffArcade } from './arcadestuff.js'; import { isWay, carveWay, ROOM as WR, RINGW } from './way.js'; import { isHall, hallPlan, drawHall, inHouse, TOP } from './hall.js';

const TH = 1;
// what an area is like; neighbouring blocks tend to be alike
export function styleOf(seed, bx, bz) {
  if (Math.abs(bx) + Math.abs(bz) === 0) return 'classic';
  const a = vnoise(seed + 11, bx * 0.43 + 0.37, bz * 0.43 + 0.71), b = vnoise(seed + 23, bx * 0.61, bz * 0.61), r = hash(seed, bx, bz, 5) / 4294967296;
  if (isHall(seed, bx, bz)) return 'hall'; if (r > 0.93) return 'vast'; if (r < 0.055) return 'office'; if (a > 0.63) return b > 0.5 ? 'pillars' : 'open'; if (a < 0.33) return b > 0.52 ? 'cramped' : 'long'; return r > 0.86 ? 'pillars' : 'classic';
}
export function darkOf(seed, bx, bz) { if (Math.abs(bx) <= 1 && Math.abs(bz) <= 1) return 0; const d = vnoise(seed + 41, bx * 0.55 + 9.3, bz * 0.55 + 4.1); return d > 0.90 ? 1 : (d > 0.85 ? 0.55 : 0); }
const STYLE = {
  classic: { min: 13, max: 44, hall: 0.30, open: 0.42, extra: 0.62, wide: 0.62 }, pillars: { min: 34, max: 110, hall: 0.12, open: 0.55, extra: 0.8, wide: 0.8 }, open: { min: 40, max: 160, hall: 0.05, open: 0.6, extra: 0.9, wide: 0.85 },
  vast: { min: 96, max: 260, hall: 0.0, open: 0.7, extra: 0.95, wide: 0.95 }, hall: { min: 300, max: 300, hall: 0, open: 0.0, extra: 0.6, wide: 0.75 },
  cramped: { min: 7, max: 22, hall: 0.42, open: 0.18, extra: 0.42, wide: 0.3 }, long: { min: 9, max: 70, hall: 0.72, open: 0.2, extra: 0.4, wide: 0.45 }, office: { min: 15, max: 32, hall: 0.4, open: 0.1, extra: 0.35, wide: 0.12 }
};

function partition(seed, bx, bz) {
  const st = styleOf(seed, bx, bz), S = STYLE[st], r = rand(seed, bx, bz, 1), rooms = [], q3 = v => Math.round(v / 3) * 3;
  const put = (x0, z0, x1, z1, hall) => { rooms.push({ x0, z0, x1, z1, hall: !!hall, n: rooms.length }); };
  const cut = (x0, z0, x1, z1, depth) => {
    const w = x1 - x0, h = z1 - z0, big = Math.max(w, h), lim = S.min + (S.max - S.min) * r() * (0.5 + 0.5 * r());
    if ((w <= lim && h <= lim) || depth > 9 || big < S.min * 2 + 2 || Math.min(w, h) < 6) return put(x0, z0, x1, z1, Math.min(w, h) < 12 && big > 26);
    const alongX = w === h ? r() < 0.5 : (r() < 0.86 ? w > h : w <= h), len = alongX ? w : h; if (len < S.min * 2 + 2) return put(x0, z0, x1, z1, Math.min(w, h) < 12 && big > 26);
    const th = r() < 0.72 ? 1 : (r() < 0.75 ? 2 : 4), cross = alongX ? h : w;
    if (r() < S.hall && len > S.min * 2 + 14 && cross > 24) {                // a corridor straight across
      const cw = r.pick(st === 'cramped' ? [5, 6, 6, 7] : [7, 8, 9, 10, 12]), a = S.min + q3(r() * (len - S.min * 2 - cw - 2 * th)); const p = a + th, e = p + cw;
      if (alongX) { cut(x0, z0, x0 + a, z1, depth + 1); put(x0 + p, z0, x0 + e, z1, true); cut(x0 + e + th, z0, x1, z1, depth + 1); } else { cut(x0, z0, x1, z0 + a, depth + 1); put(x0, z0 + p, x1, z0 + e, true); cut(x0, z0 + e + th, x1, z1, depth + 1); } return;
    }
    const a = Math.max(S.min, Math.min(len - S.min - th, q3(len * (0.25 + 0.5 * r())))); if (alongX) { cut(x0, z0, x0 + a, z1, depth + 1); cut(x0 + a + th, z0, x1, z1, depth + 1); } else { cut(x0, z0, x1, z0 + a, depth + 1); cut(x0, z0 + a + th, x1, z1, depth + 1); }
  };
  cut(TH, TH, BL, BL, 0); return { st, rooms };
}
const parts = new Map();
export function partOf(seed, bx, bz) { const k = seed + ':' + bx + ':' + bz; let p = parts.get(k); if (!p) { p = partition(seed, bx, bz); parts.set(k, p); if (parts.size > 160) parts.delete(parts.keys().next().value); } return p; }

// how two rooms that share a wall are joined; s0..s1: the shared stretch
function join(r, S, s0, s1, must) {
  const L = s1 - s0; if (L < 5) return null; if (!must && !r.chance(S.extra)) return null; const v = r();
  if (v < S.open && L >= 7) { const stub = L > 16 && r.chance(0.6); const a = stub ? r.int(2, Math.floor(L * 0.3)) : 0, b = stub && r.chance(0.6) ? r.int(2, Math.floor(L * 0.3)) : 0; return { a: s0 + a, b: s1 - b, t: OPEN, w: 'open' }; }
  if (r.chance(S.wide) && L >= 10) { const w = Math.min(L - 2, r.int(7, 20)), a = s0 + 1 + Math.floor(r() * (L - w - 1)); return { a, b: a + w, t: r.chance(0.4) ? LINTEL : OPEN, w: 'wide' }; }
  const w = r.chance(0.8) ? 5 : 6; if (L < w) return null; const a = L <= w + 2 ? s0 : s0 + 1 + Math.floor(r() * (L - w - 1)); return { a, b: a + w, t: LINTEL, w: 'door' };
}
const overlap = (a0, a1, b0, b1) => [Math.max(a0, b0), Math.min(a1, b1)];

function sideJoins(seed, bx, bz, side) {                                       // side 0: the wall towards x - 1, side 1: towards z - 1; both blocks get the same answer
  const A = partOf(seed, side ? bx : bx - 1, side ? bz - 1 : bz), B = partOf(seed, bx, bz), r = rand(seed, bx, bz, 50 + side), S = STYLE[B.st], pairs = [];
  A.rooms.forEach(a => { if ((side ? a.z1 : a.x1) !== BL) return; B.rooms.forEach(b => { if ((side ? b.z0 : b.x0) !== TH) return; const o = side ? overlap(a.x0, a.x1, b.x0, b.x1) : overlap(a.z0, a.z1, b.z0, b.z1); if (o[1] - o[0] >= 5) pairs.push([a, b, o]); }); });
  for (let i = pairs.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = pairs[i]; pairs[i] = pairs[j]; pairs[j] = t; }
  const out = []; pairs.forEach((p, i) => { const j = join(r, S, p[2][0], p[2][1], out.length < 2 || i < 2); if (j) { j.ra = p[0].n; j.rb = p[1].n; out.push(j); } }); return out;
}

const blocks = new Map();
export function block(seed, bx, bz, opt) { const b = raw(seed, bx, bz, opt); return seed === MENU ? b : thin(stock(b), opt); }
export function raw(seed, bx, bz, opt) {
  const k = seed + ':' + bx + ':' + bz; let b = blocks.get(k); if (b) return b; b = isHills(bz) ? makeHills(seed, bx, bz, ITEMS) : isPool(bz) ? makePool(seed, bx, bz, LAMP) : isArcade(bz) ? makeArcade(seed, bx, bz, LAMP, stuffArcade) : isHotel(bz) ? makeHotel(seed, bx, bz, LAMP, stuffHotel) : make(seed, bx, bz, opt || {}); blocks.set(k, b); if (blocks.size > 40) blocks.delete(blocks.keys().next().value); return b;
}
export function forget() { blocks.clear(); parts.clear(); }

function make(seed, bx, bz, opt) {
  const { st, rooms: plan } = partOf(seed, bx, bz), rooms = plan.map(q => ({ ...q })), S = STYLE[st], r = rand(seed, bx, bz, 2), M = new Uint8Array(BL * BL).fill(WALL), R = new Int16Array(BL * BL).fill(-1), keep = [], doors = [];
  const fill = (x0, z0, x1, z1, v) => { x0 = Math.max(0, x0); z0 = Math.max(0, z0); x1 = Math.min(BL, x1); z1 = Math.min(BL, z1); for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) M[z * BL + x] = v; };
  rooms.forEach(q => { fill(q.x0, q.z0, q.x1, q.z1, OPEN); for (let z = q.z0; z < q.z1; z++) for (let x = q.x0; x < q.x1; x++) R[z * BL + x] = q.n; q.links = 0; });
  const open = (alongZ, w0, w1, j) => {                                       // the wall lies between w0 and w1 on the other axis
    if (alongZ) { fill(w0, j.a, w1, j.b, j.t); keep.push([w0 - 6, j.a - 1, w1 + 6, j.b + 1]); } else { fill(j.a, w0, j.b, w1, j.t); keep.push([j.a - 1, w0 - 6, j.b + 1, w1 + 6]); }
    if (j.w === 'door' && w1 - w0 <= 2) doors.push(alongZ ? { x: (w0 + w1) / 2, z: (j.a + j.b) / 2, w: j.b - j.a, th: w1 - w0, az: true } : { x: (j.a + j.b) / 2, z: (w0 + w1) / 2, w: j.b - j.a, th: w1 - w0, az: false });
  };
  // inside the block: first a tree that reaches every room, then some more for loops
  const adj = []; for (let i = 0; i < rooms.length; i++) for (let j = i + 1; j < rooms.length; j++) {
    const a = rooms[i], b = rooms[j]; let o;
    for (const [p, q] of [[a, b], [b, a]]) { if (q.x0 - p.x1 >= 1 && q.x0 - p.x1 <= 4) { o = overlap(a.z0, a.z1, b.z0, b.z1); if (o[1] - o[0] >= 5) adj.push({ i, j, z: true, w0: p.x1, w1: q.x0, o }); } if (q.z0 - p.z1 >= 1 && q.z0 - p.z1 <= 4) { o = overlap(a.x0, a.x1, b.x0, b.x1); if (o[1] - o[0] >= 5) adj.push({ i, j, z: false, w0: p.z1, w1: q.z0, o }); } }
  }
  for (let i = adj.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = adj[i]; adj[i] = adj[j]; adj[j] = t; }
  const uf = rooms.map((_, i) => i), find = i => { while (uf[i] !== i) i = uf[i] = uf[uf[i]]; return i; }; const extra = [];
  adj.forEach(e => { if (find(e.i) !== find(e.j)) { const j = join(r, S, e.o[0], e.o[1], true); if (j) { uf[find(e.i)] = find(e.j); open(e.z, e.w0, e.w1, j); rooms[e.i].links++; rooms[e.j].links++; } } else extra.push(e); });
  extra.forEach(e => { const j = join(r, S, e.o[0], e.o[1], false); if (j) { open(e.z, e.w0, e.w1, j); rooms[e.i].links++; rooms[e.j].links++; } });
  for (let s = 0; s < 2; s++) {
    sideJoins(seed, bx, bz, s).forEach(j => { open(s === 0, 0, TH, j); rooms[j.rb].links++; });
    sideJoins(seed, s ? bx : bx + 1, s ? bz + 1 : bz, s).forEach(j => { rooms[j.ra].links++; if (s === 0) keep.push([BL - 6, j.a - 1, BL, j.b + 1]); else keep.push([j.a - 1, BL - 6, j.b + 1, BL]); });
  }
  // what stands in the rooms
  const free = (x0, z0, x1, z1) => !keep.some(k => x0 < k[2] && x1 > k[0] && z0 < k[3] && z1 > k[1]);
  const spawnBlock = bx === 0 && bz === 0;
  const hall = st === 'hall' ? hallPlan(seed, bx, bz) : null; if (hall) drawHall(hall, fill, WALL); else rooms.forEach(q => {
    const w = q.x1 - q.x0, h = q.z1 - q.z0, m = Math.min(w, h), put = (x0, z0, x1, z1, v) => { if (x0 >= q.x0 && z0 >= q.z0 && x1 <= q.x1 && z1 <= q.z1 && free(x0, z0, x1, z1)) { fill(x0, z0, x1, z1, v); return true; } return false; };
    q.big = w * h; if (q.hall || m < 12) { if (Math.max(w, h) > 40 && r.chance(0.4)) { const n = r.int(1, 3); for (let i = 0; i < n; i++) if (w > h) { const x = q.x0 + r.int(6, w - 8); fill(x, q.z0, x + 1, q.z1, LINTEL); } else { const z = q.z0 + r.int(6, h - 8); fill(q.x0, z, q.x1, z + 1, LINTEL); } } return; }
    if (m >= 24 && r.chance(st === 'pillars' ? 0.92 : st === 'vast' ? 0.5 : (st === 'open' ? 0.6 : 0.34))) {          // columns: square, thick, on the grid of the ceiling, now and then one is missing or is a slab
      const s = r.pick([3, 3, 4, 5, 6, 6]), gx = r.pick([15, 18, 21, 24]), gz = r.pick([15, 18, 21, 24]), ox = r.int(6, 12), oz = r.int(6, 12), miss = 0.08 + 0.25 * r();
      for (let x = q.x0 + ox; x + s + 4 < q.x1; x += gx) for (let z = q.z0 + oz; z + s + 4 < q.z1; z += gz) { if (r.chance(miss)) continue; const lx = r.chance(0.07) ? s + r.int(3, 9) : s, lz = r.chance(0.07) ? s + r.int(3, 9) : s; put(x, z, Math.min(x + lx, q.x1 - 4), Math.min(z + lz, q.z1 - 4), WALL); }
    }
    const n = st === 'vast' ? r.int(0, 3) : Math.min(9, Math.round(w * h / 520 * (0.5 + r()) * (st === 'cramped' ? 1.5 : 1)));
    for (let i = 0; i < n; i++) {
      const v = r(), t = r.chance(0.7) ? 1 : r.int(2, 4), L = Math.min(r.int(5, 20), m - 5);
      if (v < 0.42) {                                                                           // a stub that comes out of a wall
        const d = r.int(0, 3), a = r.int(5, (d < 2 ? h : w) - 6), f = r.chance(0.12) ? LOW : WALL; if (d === 0) put(q.x0, q.z0 + a, q.x0 + L, q.z0 + a + t, f); else if (d === 1) put(q.x1 - L, q.z0 + a, q.x1, q.z0 + a + t, f); else if (d === 2) put(q.x0 + a, q.z0, q.x0 + a + t, q.z0 + L, f); else put(q.x0 + a, q.z1 - L, q.x0 + a + t, q.z1, f);
      } else if (v < 0.66) {                                                                    // a wall that touches nothing
        const x = q.x0 + r.int(5, Math.max(5, w - 6)), z = q.z0 + r.int(5, Math.max(5, h - 6)), f = r.chance(0.16) ? LOW : WALL; if (r.chance(0.5)) put(x, z, Math.min(x + L, q.x1 - 4), z + t, f); else put(x, z, x + t, Math.min(z + L, q.z1 - 4), f);
      } else if (v < 0.9) {                                                                     // a corner that is filled in
        const a = r.int(4, Math.max(4, Math.floor(w * 0.34))), b = r.int(4, Math.max(4, Math.floor(h * 0.34))), c = r.int(0, 3); put(c & 1 ? q.x1 - a : q.x0, c & 2 ? q.z1 - b : q.z0, c & 1 ? q.x1 : q.x0 + a, c & 2 ? q.z1 : q.z0 + b, WALL);
      } else {                                                                                  // an L
        const x = q.x0 + r.int(5, Math.max(5, w - 14)), z = q.z0 + r.int(5, Math.max(5, h - 14)), a = r.int(5, 11), b = r.int(5, 11); if (x + a < q.x1 - 4 && z + b < q.z1 - 4 && free(x, z, x + a, z + b)) { put(x, z, x + a, z + 1, WALL); put(x, z, x + 1, z + b, WALL); }
      }
    }
  });
  if (spawnBlock) fill(112, 112, 128, 128, OPEN);                             // (the first steps are always free)
  if (seed === MENU && spawnBlock) menuRoom(fill); else if (!hall) mend(M, rooms, fill); if (hall) rooms.forEach(q => { q.big = (q.x1 - q.x0) * (q.z1 - q.z0); });
  const way = seed !== MENU && !hall && isWay(seed, bx, bz); if (way) { carveWay(fill, OPEN, WALL, LINTEL); const g = RINGW + 1; for (let i = doors.length; i--;) { const d = doors[i]; if (d.x > WR.x0 - g - 3 && d.x < WR.x1 + g + 3 && d.z > WR.z0 - g - 3 && d.z < WR.z1 + g + 3) doors.splice(i, 1); } const q = { ...WR, hall: false, n: rooms.length, links: 2, use: 'way' }; q.big = (q.x1 - q.x0) * (q.z1 - q.z0); rooms.push(q); for (let z = q.z0; z < q.z1; z++) for (let x = q.x0; x < q.x1; x++) R[z * BL + x] = q.n; }
  const b = { seed, bx, bz, st, M, R, rooms, doors, dark: hall || way ? 0 : darkOf(seed, bx, bz), hall, way }; b.lamps = lamps(b, r); if (way) for (const l of b.lamps) if (l.x > WR.x0 && l.x < WR.x1 && l.z > WR.z0 && l.z < WR.z1) l.s = l.z < WR.z0 + 20 && Math.abs(l.x - 120) < 16 ? LAMP.on : (l.x + l.z) % 5 === 0 ? LAMP.dim : LAMP.off; furnish(b, DIFF[opt.diff] || DIFF.standard); if (seed === MENU && spawnBlock) menuThings(b); return b;
}

// the room the menu hangs in: always the same, quiet, one way out into the dark
export const MENU = 0x4d454e55;
function menuRoom(fill) { fill(96, 98, 190, 152, WALL); fill(107, 109, 143, 141, OPEN); fill(143, 122, 145, 134, LINTEL); fill(145, 104, 186, 148, OPEN); fill(158, 112, 162, 116, WALL); fill(158, 134, 162, 138, WALL); fill(174, 112, 178, 116, WALL); fill(174, 134, 178, 138, WALL); fill(106, 127, 107, 132, LINTEL); fill(98, 127, 106, 132, OPEN); fill(98, 100, 102, 150, OPEN); }
function menuThings(b) { const inn = p => p.x > 19 && p.x < 38.4 && p.z > 19.4 && p.z < 30.6; b.props = b.props.filter(p => !inn(p)); b.decals = b.decals.filter(p => !inn(p)); b.holes = b.holes.filter(p => !inn(p)); const add = (k, x, z, r, o) => b.props.push({ id: '0,0,' + (9100 + b.props.length), k, x, z, r, v: 1, ...o }); b.props.push({ id: '0,0,9001', k: 'boombox', x: 27.02, z: 22.12, y: .752, r: -.14, v: 1 }); add('desk', 27.2, 22.18, 0); add('chair', 27.5, 23.1, .35); add('bin', 28.2, 22.1, 0); add('outlet', 23.2, 21.803, 0); add('clock', 28.597, 23.2, 3); add('papers', 23.0, 25.8, 1.3); add('cooler', 21.62, 23.4, 1, { left: 0 }); add('vent', 28.597, 26.4, 3); b.lamps.forEach(l => { const x = l.x * PX, z = l.z * PX; if (x > 21 && x < 29 && z > 21 && z < 29) { l.s = z < 24 && x > 23.5 && x < 26.5 ? LAMP.on : (z > 25 && x < 25 ? LAMP.dim : LAMP.off); if (l.s === LAMP.on) l.w = 1.12; } else if (x >= 29 && x < 38 && z > 19 && z < 31) l.s = x < 31 ? LAMP.flick : LAMP.off; }); }

// everything a person can stand on has to be reachable (through gaps of at least 0.6 m)
export function reach(M) {
  const N = BL, F = new Uint8Array(N * N), walk = v => v === OPEN || v === LINTEL || v === 10; for (let z = 1; z < N - 1; z++) for (let x = 1; x < N - 1; x++) { let ok = 1; for (let a = -1; a <= 1 && ok; a++) for (let b = -1; b <= 1; b++) if (!walk(M[(z + a) * N + x + b])) { ok = 0; break; } F[z * N + x] = ok; }
  const C = new Int32Array(N * N), sizes = [0], st = []; let n = 0; for (let i = 0; i < N * N; i++) { if (!F[i] || C[i]) continue; n++; let s = 0; st.push(i); C[i] = n; while (st.length) { const k = st.pop(); s++; for (const d of [1, -1, N, -N]) if (F[k + d] && !C[k + d]) { C[k + d] = n; st.push(k + d); } } sizes.push(s); } return { C, sizes, n };
}
function mend(M, rooms, fill) {
  for (let pass = 0; pass < 5; pass++) {
    const { C, sizes, n } = reach(M); if (n <= 1) return; let main = 1; for (let i = 2; i <= n; i++) if (sizes[i] > sizes[main]) main = i;
    const bad = new Set(); for (const q of rooms) for (let z = q.z0; z < q.z1; z++) for (let x = q.x0; x < q.x1; x++) { const c = C[z * BL + x]; if (c && c !== main) { if (sizes[c] < 30) { M[z * BL + x] = M[z * BL + x] === OPEN ? OPEN : M[z * BL + x]; bad.add(q); } else bad.add(q); } }
    if (!bad.size) return; bad.forEach(q => fill(q.x0, q.z0, q.x1, q.z1, OPEN));
  }
}

// the lamps hang in the grid of the ceiling: 1.2 x 0.6 m, every 4.8 m one way and 3.6 m the other
export const LAMP = { off: 0, on: 1, dim: 2, flick: 3 };
function lamps(b, r) {
  const L = [], X0 = b.bx * BL, Z0 = b.bz * BL, mod = (a, n) => ((a % n) + n) % n, D = b.dark, has = new Set();
  const clear = (x, z) => { for (let j = -3; j < 3; j++) for (let i = -4; i < 4; i++) { const px = x + i, pz = z + j; if (px < 0 || pz < 0 || px >= BL || pz >= BL || b.M[pz * BL + px] !== OPEN) return false; } return true; };
  const add = (x, z) => { const v = r(), s = D ? (v < (D < 1 ? 0.60 : 0.08) ? LAMP.on : (v < (D < 1 ? 0.64 : 0.12) ? LAMP.flick : (v < (D < 1 ? 0.68 : 0.15) ? LAMP.dim : LAMP.off))) : (v < 0.962 ? LAMP.on : (v < 0.980 ? LAMP.off : (v < 0.990 ? LAMP.dim : LAMP.flick))); L.push({ x, z, s, w: 0.86 + 0.24 * r() }); const q = b.R[z * BL + x]; if (q >= 0) { has.add(q); if (s === LAMP.on) b.rooms[q].lit = (b.rooms[q].lit || 0) + 1; } };
  for (let z = 6 - mod(Z0, 18); z < BL; z += 18) for (let x = 9 - mod(X0, 24); x < BL; x += 24) if (z > 0 && x > 0 && clear(x, z)) add(x, z);
  b.rooms.forEach(q => { if (has.has(q.n)) return; const x = Math.round((q.x0 + q.x1) / 6) * 3, z = Math.round((q.z0 + q.z1) / 6) * 3; if (clear(x, z)) { add(x, z); if (Math.max(q.x1 - q.x0, q.z1 - q.z0) > 40) for (const s of [-24, 24, -48, 48]) { const X = q.x1 - q.x0 > q.z1 - q.z0 ? x + s : x, Z = X === x ? z + Math.sign(s) * Math.abs(s) : z; if (X > q.x0 + 4 && X < q.x1 - 4 && Z > q.z0 + 3 && Z < q.z1 - 3 && clear(X, Z)) add(X, Z); } } });
  if (b.hall) { const h = b.hall.house; for (const l of L) { const x = l.x * PX, z = l.z * PX; if (inHouse(b.hall, x, z)) l.s = LAMP.off, l.gone = 1; else l.w *= .82; } const M2 = L.filter(l => !l.gone); if (h) for (const [x, z] of [[(h.X + h.split) / 2, h.Z + h.d / 2], [(h.split + h.X + h.w) / 2, h.Z + h.d / 2]]) M2.push({ x: Math.round(x), z: Math.round(z), s: h.lit ? LAMP.on : LAMP.off, w: .72, in: 1 }); return M2; } return L;
}
export function spawnPoint() { return { x: 24, z: 24 }; }                     // metres: the middle of block 0, 0
