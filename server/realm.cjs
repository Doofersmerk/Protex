var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/server/realm.js
var realm_exports = {};
__export(realm_exports, {
  BACK: () => BACK2,
  DIFF: () => DIFF,
  KINDS: () => KINDS,
  LIMITS: () => LIMITS,
  PIECES: () => PIECES,
  RANK: () => RANK,
  Realm: () => Realm,
  count: () => count,
  freshWorld: () => freshWorld,
  seedOf: () => seedOf
});
module.exports = __toCommonJS(realm_exports);

// src/rng.js
function hash(a, b, c, d) {
  let h = (a | 0) ^ 2654435769;
  h = Math.imul(h ^ h >>> 16, 2246822507);
  h ^= Math.imul((b | 0) + 668265263, 3266489909);
  h = Math.imul(h ^ h >>> 13, 2654435761);
  h ^= Math.imul((c | 0) + 374761393, 2246822519);
  h = Math.imul(h ^ h >>> 15, 3266489917);
  h ^= Math.imul((d | 0) + 625341585, 668265263);
  h = Math.imul(h ^ h >>> 13, 374761393);
  return (h ^ h >>> 16) >>> 0;
}
function rand(a, b, c, d) {
  let s = hash(a, b, c, d);
  const f = function() {
    s = s + 1831565813 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1));
  f.pick = (l) => l[Math.floor(f() * l.length)];
  f.chance = (p) => f() < p;
  return f;
}
function seedOf(text) {
  const s = String(text).trim();
  if (/^-?\d{1,10}$/.test(s)) return parseInt(s, 10) | 0;
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h | 0;
}
var sm = (t) => t * t * (3 - 2 * t);
function vnoise(seed, x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = sm(x - i), v = sm(y - j), g = (a, b) => hash(seed, a, b, 77) / 4294967296;
  return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v;
}
function weighted(r, table) {
  let t = 0;
  for (const k in table) t += table[k];
  let v = r() * t;
  for (const k in table) if ((v -= table[k]) < 0) return k;
  return Object.keys(table)[0];
}

// src/config.js
var DARK = [0, 6];
var START = 13;
var isDark = (t) => {
  const h = t % 86400 / 3600;
  return h >= DARK[0] && h < DARK[1];
};
var CLOCK = 12;
var PX = 0.2;
var CH = 120;
var BL = 240;
var CHM = CH * PX;
var BLM = BL * PX;
var H = 2.7;
var OPEN = 0;
var WALL = 1;
var LINTEL = 2;
var LOW = 3;
var BUILT = 4;
var REINF = 5;
var HALFB = 6;
var WINDOW = 7;
var LINB = 8;
var WOODW = 14;
var WOODH = 15;
var COL = 12;
var DOORX = 13;
var POOLB = 120;
var POOLZ = POOLB * BLM;
var HOTB = -120;
var HOTZ = (HOTB + 1) * BLM;
var HTALL = 1.15;
var HOTH = H * HTALL;
var ARCB = -190;
var ARCZ = ARCB * BLM;
var ARC = 64;
var HILB = 200;
var HILZ = HILB * BLM;
var levelAt = (z) => z >= HILZ ? 94 : z >= POOLZ ? 37 : z < ARCZ ? ARC : z < HOTZ ? 5 : 0;
var DIFF = {
  explorer: { name: "Explorer", need: 0.6, recover: 1.5, loot: 1.5, harm: 0.6, guard: 96 },
  standard: { name: "Standard", need: 1, recover: 1, loot: 1, harm: 1, guard: 144 },
  hardcore: { name: "Hardcore", need: 1.25, recover: 0.6, loot: 0.65, harm: 1.5, guard: 192 }
};
var NEEDS = {
  timeScale: 1,
  // in-game seconds per real second (only the developer tools change it)
  hunger: 6,
  thirst: 8.5,
  // noticeable (12) after about two hours of hunger, about 1.4 hours of thirst; dangerous (85) after 14 and 10 hours
  hungerStart: 4,
  thirstStart: 3,
  // so the first pangs come after roughly an hour
  notice: 9,
  warn: 45,
  severe: 72,
  danger: 88,
  sprintThirst: 1.6,
  sprintHunger: 1.3,
  // how warm it is, in degrees Fahrenheit, from and to: the ARCADE is the warmest, from all its machines. water: what a pool takes off, wet: what wet clothes do, run: what running adds. From sweat on one sweats and is thirsty sooner
  air: { 0: [70, 73], 37: [64, 67], 5: [66, 69], 64: [74, 79], 94: [69, 77] },
  water: 20,
  wet: 10,
  run: 12.5,
  sleep: 4,
  dries: 240,
  chilly: 59,
  shiver: 54,
  freeze: 47,
  sweat: 90,
  boil: 106,
  fatigue: 25,
  fatigueStart: 0,
  // the sleep bar: full to empty in four hours (Standard)
  restRate: 28,
  sleepRate: 75,
  // what an hour of rest and an hour of sleep give back (on a mattress; less on a couch, a chair, the floor)
  spent: 3.2,
  // sleep bar empty: stamina lost per real second
  sleepNeed: 0.55,
  // hunger and thirst run slower while asleep
  stamina: { sprint: 7.5, jump: 9, regen: 11, walkRegen: 7 },
  // per real second
  healthHeal: 5,
  starve: 4,
  dehydrate: 7,
  // per hour
  condition: { up: 5, down: 6 },
  sanity: { alone: 0.9, dark: 7, tired: 2.2, calm: 5, company: 6, rest: 14 }
};
var PLAYER = { radius: 0.21, height: 1.65, walk: 1.75, sprint: 3.5, crouch: 0.85, gravity: 9.8, jump: 2.9, carry: 15, carryPack: 28 };
var LOOT = {
  // how often a place that could hold something does
  container: 0.42,
  surface: 0.3,
  vending: 0.5,
  tiers: { common: 60, uncommon: 27, rare: 10.5, veryrare: 2.5 }
};

// src/world/hall.js
var DECK = 4.14;
var DECK2 = 7.2;
var RISE = 0.18;
var RUN = 0.28;
var EVERY = 46;
function isHall(seed, bx, bz) {
  if (bz >= POOLB - 1 || bz <= HOTB + 1 || Math.max(Math.abs(bx), Math.abs(bz)) < 2) return false;
  const h = (x, z) => hash(seed, x, z, 771) % EVERY === 0;
  if (!h(bx, bz)) return false;
  return !(h(bx - 1, bz) || h(bx, bz - 1) || h(bx - 1, bz - 1) || h(bx + 1, bz - 1));
}
var plans = /* @__PURE__ */ new Map();
function hallPlan(seed, bx, bz) {
  const k = seed + ":" + bx + ":" + bz;
  if (plans.has(k)) return plans.get(k);
  let P = null;
  if (isHall(seed, bx, bz)) {
    const r = rand(seed, bx, bz, 772), v = r(), type = v < 0.42 ? "stairs" : v < 0.74 ? "house" : "both";
    P = { bx, bz, type, cols: [], decks: [], stairs: [], rails: [], house: null, spots: [] };
    const E = BL * PX, W0 = PX;
    const flight = (x, z, dir, w, y0, y1) => {
      const n = Math.round((y1 - y0) / RISE), len = n * RUN;
      P.stairs.push({ x, z, dir, w, y0, n });
      const s = [0, 1, 0, -1][dir], c = [1, 0, -1, 0][dir];
      return { x: x + s * len, z: z + c * len, len };
    };
    const rail = (x0, z0, x1, z1, y) => {
      if (Math.hypot(x1 - x0, z1 - z0) > 0.15) P.rails.push({ x0, z0, x1, z1, y });
    }, rails = (x0, z0, x1, z1, y, gaps2) => {
      const al = Math.abs(x1 - x0) > Math.abs(z1 - z0), a = al ? x0 : z0, b = al ? x1 : z1;
      let p = a;
      for (const [g0, g1] of [...gaps2].sort((q, w) => q[0] - w[0])) {
        if (g0 > p) al ? rail(p, z0, g0, z0, y) : rail(x0, p, x0, g0, y);
        p = Math.max(p, g1);
      }
      if (b > p) al ? rail(p, z0, b, z0, y) : rail(x0, p, x0, b, y);
    };
    if (type !== "house") {
      const D = 3.4, D2 = 3, both = type === "both" || r() < 0.6, sx = 10 + Math.round(r() * 26), w = 2.4, mid3 = both && type === "stairs" ? 18 + Math.round(r() * 10) : null;
      P.decks.push({ x0: W0, z0: W0, x1: E, z1: W0 + D, y: DECK });
      const len = Math.round(DECK / RISE) * RUN, gapN = [[sx - w / 2, sx + w / 2]], gapS = [];
      flight(sx, W0 + D + len, 2, w, 0, DECK);
      if (both) {
        P.decks.push({ x0: W0, z0: E - D, x1: E, z1: E, y: DECK });
        const s2 = 48 - sx;
        gapS.push([s2 - w / 2, s2 + w / 2]);
        flight(s2, E - D - len, 0, w, 0, DECK);
        if (mid3 != null && Math.abs(mid3 - sx) > 4 && Math.abs(mid3 - s2) > 4) {
          P.decks.push({ x0: mid3 - 1.1, z0: W0 + D, x1: mid3 + 1.1, z1: E - D, y: DECK });
          rails(mid3 - 1.1, W0 + D, mid3 - 1.1, E - D, DECK, []);
          rails(mid3 + 1.1, W0 + D, mid3 + 1.1, E - D, DECK, []);
          gapN.push([mid3 - 1.1, mid3 + 1.1]);
          gapS.push([mid3 - 1.1, mid3 + 1.1]);
        }
        rails(W0, E - D, E, E - D, DECK, gapS);
      }
      rails(W0, W0 + D, E, W0 + D, DECK, gapN);
      const up = r() < 0.5 ? 1 : 3, l2 = Math.round((DECK2 - DECK) / RISE) * RUN, x2 = up === 1 ? E - 3.4 - l2 : W0 + 3.4 + l2;
      const e = flight(x2, W0 + 0.8, up, 1.5, DECK, DECK2), dx0 = up === 1 ? e.x : W0, dx1 = up === 1 ? E : e.x;
      P.decks.push({ x0: dx0, z0: W0, x1: dx1, z1: W0 + D2, y: DECK2 });
      rail(dx0, W0 + D2, dx1, W0 + D2, DECK2);
      rail(up === 1 ? dx0 : dx1, W0 + 1.6, up === 1 ? dx0 : dx1, W0 + D2, DECK2);
      P.spots.push({ x: (dx0 + dx1) / 2, z: W0 + 0.5, y: DECK2, rich: 1, r: 0 }, { x: sx < 24 ? 40 : 8, z: W0 + 0.5, y: DECK, r: 0 });
      P.door = { x: (dx0 + dx1) / 2 + (up === 1 ? 0.9 : -0.9), z: W0, y: DECK2 };
      for (const s of P.stairs) s.w0 = s.w;
    }
    if (type !== "stairs") {
      const w = 44, d = 36, X = 92 + r.int(0, 14), Z3 = 104 + r.int(0, 18), f = r.int(0, 1) * 2;
      P.house = { X, Z: Z3, w, d, f, door: X + 20 + r.int(-4, 4), split: X + (r() < 0.5 ? 15 : 28), lit: r() < 0.8 };
    }
    const S = 5, blocked = (x, z) => {
      const a = (x - 2) * PX, b = (z - 2) * PX, c = (x + S + 2) * PX, d = (z + S + 2) * PX;
      if (P.house && x < P.house.X + P.house.w + 14 && x + S > P.house.X - 14 && z < P.house.Z + P.house.d + 14 && z + S > P.house.Z - 14) return true;
      for (const q of P.decks) if (a < q.x1 && c > q.x0 && b < q.z1 && d > q.z0) return true;
      for (const q of P.stairs) {
        const l = q.n * RUN, s = [0, 1, 0, -1][q.dir], g2 = [1, 0, -1, 0][q.dir], x0 = Math.min(q.x, q.x + s * l) - q.w / 2 - 0.5, x1 = Math.max(q.x, q.x + s * l) + q.w / 2 + 0.5, z0 = Math.min(q.z, q.z + g2 * l) - q.w / 2 - 0.5, z1 = Math.max(q.z, q.z + g2 * l) + q.w / 2 + 0.5;
        if (a < x1 && c > x0 && b < z1 && d > z0) return true;
      }
      return false;
    };
    const g = 42 + r.int(0, 3) * 4;
    for (let x = 36; x + S < 216; x += g) for (let z = 36; z + S < 216; z += g) if (!blocked(x, z)) P.cols.push([x, z, S]);
  }
  plans.set(k, P);
  if (plans.size > 400) plans.delete(plans.keys().next().value);
  return P;
}
var HOUSE = 9;
var HDOOR = 10;
var HWIN = 11;
function drawHall(P, fill, WALL2) {
  for (const [x, z, s] of P.cols) fill(x, z, x + s, z + s, WALL2);
  const h = P.house;
  if (!h) return;
  const x1 = h.X + h.w, z1 = h.Z + h.d;
  fill(h.X, h.Z, x1, h.Z + 1, HOUSE);
  fill(h.X, z1 - 1, x1, z1, HOUSE);
  fill(h.X, h.Z, h.X + 1, z1, HOUSE);
  fill(x1 - 1, h.Z, x1, z1, HOUSE);
  fill(h.split, h.Z + 1, h.split + 1, z1 - 1, HOUSE);
  fill(h.split, h.Z + 20, h.split + 1, h.Z + 25, HDOOR);
  const fz = h.f ? h.Z : z1 - 1;
  fill(h.door, fz, h.door + 5, fz + 1, HDOOR);
  for (const [a, b] of [[h.X + 4, h.X + 10], [x1 - 10, x1 - 4]]) if (b < h.door - 1 || a > h.door + 6) fill(a, fz, b, fz + 1, HWIN);
  fill(h.X + 16, h.f ? z1 - 1 : h.Z, h.X + 22, h.f ? z1 : h.Z + 1, HWIN);
  for (const X of [h.X, x1 - 1]) fill(X, h.Z + 8, X + 1, h.Z + 14, HWIN);
}
var inHouse = (P, x, z) => {
  const h = P && P.house;
  return !!h && x > h.X * PX && x < (h.X + h.w) * PX && z > h.Z * PX && z < (h.Z + h.d) * PX;
};

// src/world/way.js
var PARTS = ["fuse", "valve", "mkey", "gtoken", "bknob"];
var wayOf = (w) => {
  const y = w && w.way;
  if (!y) return { p: [0, 0, 0, 0, 0], o: 0, n: 0 };
  if (y.p.length < 5) y.p = [...y.p, ...[0, 0, 0, 0, 0].slice(y.p.length).map(() => y.o ? 1 : 0)];
  return y;
};
var ROOM = { x0: 84, z0: 92, x1: 156, z1: 144 };
var RINGW = 10;
var RINGB = [[2, 0], [0, 2], [-2, 0], [0, -2], [2, 1], [2, -1], [-2, 1], [-2, -1], [1, 2], [-1, 2], [1, -2], [-1, -2]];
var memo = /* @__PURE__ */ new Map();
function wayBlock(seed) {
  let b = memo.get(seed);
  if (b) return b;
  const s = hash(seed, 0, 0, 9301) % 12;
  for (let i = 0; i < 12; i++) {
    b = RINGB[(s + i) % 12];
    if (!isHall(seed, b[0], b[1])) break;
  }
  if (memo.size > 40) memo.clear();
  memo.set(seed, b);
  return b;
}
var isWay = (seed, bx, bz) => {
  const b = wayBlock(seed);
  return b[0] === bx && b[1] === bz;
};
function carveWay(fill, OPEN2, WALL2, LINTEL2) {
  const { x0, z0, x1, z1 } = ROOM, g = RINGW + 1;
  fill(x0 - g, z0 - g, x1 + g, z1 + g, OPEN2);
  fill(x0 - 1, z0 - 1, x1 + 1, z1 + 1, WALL2);
  fill(x0, z0, x1, z1, OPEN2);
  fill(x0 + 5, z1, x0 + 14, z1 + 1, LINTEL2);
  fill(x1 - 14, z1, x1 - 5, z1 + 1, LINTEL2);
}
var inWay = (x, z, e = 0) => x > (ROOM.x0 - RINGW - 1) * PX - e && x < (ROOM.x1 + RINGW + 1) * PX + e && z > (ROOM.z0 - RINGW - 1) * PX - e && z < (ROOM.z1 + RINGW + 1) * PX + e;
function wayThings(b, add, put) {
  const m = (v) => v * PX, X = m((ROOM.x0 + ROOM.x1) / 2), Z3 = m(ROOM.z0);
  add("w_exit", X, Z3, 0, {});
  const d = add("desk", m(ROOM.x1) - 1.5, Z3 + 0.42, 0, {});
  put(d, 0, "note", "t0", { n: 900 });
  put(d, 0, "chalk", "t1", {});
  add("chair", d.x - 0.15, d.z + 0.85, 1.9);
  const s = add("mattress", m(ROOM.x0) + 0.55, m(ROOM.z1) - 5.9 + 1.6, 1);
  const c = add("box", m(ROOM.x0) + 0.42, m(ROOM.z0) + 0.5, 0);
  put(c, 0, "wire", "s0", { c: 2 });
  put(c, 0, "scrap", "s1", { c: 2 });
  add("papers", X - 1.9, Z3 + 2.2, 1.2);
  void s;
  const mark = (x, z, n, y, k, v, sz, a = 0) => b.decals.push({ x, z, n, y, k, v, s: sz, a });
  mark(X - 2.5, Z3, 0, 1.62, "tally", 2, 0.62, 0.03);
  mark(X - 3.6, Z3, 0, 1.35, "tally", 1, 0.55, -0.05);
  mark(X - 3, Z3, 0, 1.05, "words", 5, 0.6, 0.02);
}
function wayArrows(b, seed) {
  const [wx, wz] = wayBlock(seed), D = Math.max(Math.abs(b.bx - wx), Math.abs(b.bz - wz));
  if (D > 2) return;
  const r = rand(seed, b.bx, b.bz, 9302), N = 240, own = !D, tx = (wx - b.bx) * BLM + 24, tz = (wz - b.bz) * BLM + (own ? 29.5 : 24), n0 = own ? 9 : D === 1 ? 7 : 5, at2 = (x, z) => b.M[z * N + x], L = [];
  for (let i = 0; i < 900 && L.length < n0; i++) {
    const n = Math.floor(r() * 4), nx = [0, 1, 0, -1][n], nz = [1, 0, -1, 0][n], x = 6 + Math.floor(r() * 228), z = 6 + Math.floor(r() * 228);
    if (at2(x, z) !== 1 || at2(x + nx, z + nz) !== 0) continue;
    let ok = 1;
    for (let s = -4; s <= 4 && ok; s++) {
      if (at2(x + nz * s, z + nx * s) !== 1) ok = 0;
      for (let k = 1; k <= 4 && ok; k++) if (at2(x + nx * k + nz * s, z + nz * k + nx * s) !== 0) ok = 0;
    }
    if (!ok) continue;
    const X = (x + 0.5) * PX + nx * PX / 2, Z3 = (z + 0.5) * PX + nz * PX / 2;
    if (own && inWay(X, Z3, 0.1) && X > 16.9 && X < 31.1 && Z3 > 18.5 && Z3 < 28.7) continue;
    if (L.some((q) => Math.hypot(q[0] - X, q[1] - Z3) < 7) || b.props.some((p) => Math.hypot(p.x - X - nx * 0.4, p.z - Z3 - nz * 0.4) < 1.3)) continue;
    const dx = tx - X, dz = tz - Z3, side = dx * nz - dz * nx, out = dx * nx + dz * nz;
    if (Math.abs(side) < 2.5 || Math.abs(side) < Math.abs(out) * 0.5) continue;
    L.push([X, Z3]);
    b.decals.push({ x: X, z: Z3, n, y: 1.35 + 0.35 * r(), k: "arrow", v: side > 0 ? 0 : 1, s: 0.85 + 0.3 * r(), a: (r() - 0.5) * 0.14 });
  }
}
function valveSpot(seed, bx, bz, P) {
  if (hash(seed, bx, bz, 9311) % 2) return null;
  const r = rand(seed, bx, bz, 9312);
  for (let i = 0; i < 160; i++) {
    const x = 2 + r() * 44, z = 2 + r() * 44, d = P.low(x, z);
    if (d < 24 || d > 32) continue;
    if ([[0.5, 0], [-0.5, 0], [0, 0.5], [0, -0.5]].some(([a, c]) => P.low(x + a, z + c) !== d)) continue;
    if (P.cols.some((q) => Math.hypot(q[0] - x, q[1] - z) < 1.2) || P.spiral.some((q) => Math.hypot(q.x - x, q.z - z) < 3)) continue;
    return { x, z, d };
  }
  return null;
}

// src/build/wood.js
var WOODS = [
  { id: "oak", name: "Oak", c: [[196, 154, 100], [138, 98, 56]], k: [0.9, 0.5, 0.5, 0], say: "Light brown, straight grain. Older than the wallpaper." },
  { id: "spruce", name: "Spruce", c: [[124, 84, 52], [78, 48, 30]], k: [1, 0.5, 0.9, 0], say: "Dark brown with a little red in it, and knots." },
  { id: "birch", name: "Birch", c: [[226, 208, 170], [200, 174, 130]], k: [0.55, 0.35, 0, 1], say: "Pale as cream, with short dark dashes." },
  { id: "darkoak", name: "Dark oak", c: [[78, 52, 30], [42, 27, 15]], k: [0.9, 0.6, 0.3, 0], say: "Nearly black. Heavy for its size." },
  { id: "jungle", name: "Jungle", c: [[182, 124, 84], [138, 86, 54]], k: [0.7, 0.7, 0.3, 0], say: "Warm orange-brown. It smells of rain." },
  { id: "acacia", name: "Acacia", c: [[196, 104, 50], [146, 70, 32]], k: [0.9, 0.45, 0.3, 0], say: "Orange, all the way through." },
  { id: "cherry", name: "Cherry", c: [[228, 178, 166], [194, 134, 126]], k: [0.7, 0.4, 0.25, 0], say: "Soft pink. Somebody put this inside a wall." },
  { id: "mangrove", name: "Mangrove", c: [[126, 50, 40], [82, 28, 24]], k: [0.8, 0.6, 0.35, 0], say: "Deep red-brown. It has stood in water." }
];
var WBASE = ["stud", "plank", "wbeam", "wpanel", "wdeco", "batten"];
var isW = new Set(WBASE);
var kindOf = (b, w) => w > 0 && w < 8 && isW.has(b) ? b + "_" + WOODS[w].id : b;
var ALIAS = new Map(WBASE.flatMap((b) => WOODS.map((_, w) => [kindOf(b, w), { b, w }])));
var baseOf = (k) => {
  const a = ALIAS.get(k);
  return a ? a.b : k;
};
var WHAT = {
  stud: { n: "stud", kg: 0.9, stack: 12, tool: "bash", t: "Out of a wall. A saw bench makes planks of it." },
  plank: { n: "planks", kg: 0.45, stack: 24, tool: "bash", t: "Sawn and ready. For walls, floors and roofs." },
  wbeam: { n: "beam", kg: 1.8, stack: 8, tool: "bash", t: "Squared off. For what has to hold something up." },
  wpanel: { n: "panel", kg: 0.8, stack: 16, t: "Planks joined edge to edge." },
  wdeco: { n: "carved panel", kg: 0.9, stack: 12, t: "A frame and a rosette. For a wall one wants to look at." },
  batten: { n: "battens", kg: 0.2, stack: 30, tool: "bash", t: "Thin strips, tied together." }
};
var entry = (b, w) => ({ name: WOODS[w].name + " " + WHAT[b].n, kg: WHAT[b].kg, stack: WHAT[b].stack, raw: 1, ...WHAT[b].tool ? { tool: WHAT[b].tool } : {}, text: WOODS[w].say + " " + WHAT[b].t });
var OAKSTUD = entry("stud", 0);
var WOODITEMS = Object.fromEntries(WBASE.flatMap((b) => WOODS.map((_, w) => [kindOf(b, w), entry(b, w)])).filter(([k]) => k !== "stud"));
var CELL = 74;
var at = /* @__PURE__ */ new Map();
var mid = (seed, i, j) => {
  const k = seed + "," + i + "," + j;
  let c = at.get(k);
  if (c) return c;
  if (at.size > 4e3) at.clear();
  const h = (n) => hash(seed, i, j, 7700 + n) / 4294967296;
  if (!i && !j) c = { x: 24, z: 24, w: 0 };
  else {
    const no = /* @__PURE__ */ new Set([Math.abs(i) < 2 && Math.abs(j) < 2 ? 0 : -1]);
    let w = Math.floor(h(3) * 8);
    if (no.has(w)) w = 1 + Math.floor(h(4) * 7);
    c = { x: 24 + (i + (h(1) - 0.5) * 0.7) * CELL, z: 24 + (j + (h(2) - 0.5) * 0.7) * CELL, w };
  }
  at.set(k, c);
  return c;
};
function woodAt(seed, x, z) {
  const i0 = Math.round((x - 24) / CELL), j0 = Math.round((z - 24) / CELL);
  let b = null, bd = 1e18;
  for (let j = j0 - 2; j <= j0 + 2; j++) for (let i = i0 - 2; i <= i0 + 2; i++) {
    const c = mid(seed, i, j), d = (c.x - x) ** 2 + (c.z - z) ** 2;
    if (d < bd) {
      bd = d;
      b = c;
    }
  }
  return b.w;
}
var woodIn = (seed, v, line, a) => {
  const p = (line + 0.5) * 0.2, q = (a + 0.5) * 0.8;
  return v % 2 ? woodAt(seed, p, q) : woodAt(seed, q, p);
};

// src/build/materials.js
var SALVAGE = {
  // entries for ITEMS
  drywall: { name: "Drywall", kg: 0.5, stack: 20, raw: 1, eat: { hunger: 4, bites: 4, thirst: -5 }, text: "A broken piece of gypsum board, still yellow on one side. You could bite into it. More than two would kill you." },
  stud: OAKSTUD,
  scrap: { name: "Scrap metal", kg: 0.35, stack: 30, raw: 1, tool: "bash", text: "Brackets, a junction box, a piece of track." },
  wire: { name: "Wire", kg: 0.12, stack: 30, raw: 1, text: "Copper, cloth-covered. Dead, as far as you can tell." },
  insul: { name: "Insulation", kg: 0.1, stack: 24, raw: 1, text: "It itches. It is also the softest thing in here." },
  nails: { name: "Nails", kg: 0.05, stack: 100, raw: 1, text: "A handful, some straight." },
  concrete: { name: "Concrete", kg: 0.8, stack: 12, raw: 1, tool: "bash", text: "From inside a pillar." },
  fabricr: { name: "Cloth", kg: 0.15, stack: 24, raw: 1, text: "Cut from a couch or a mattress." },
  tile: { name: "Tile", kg: 0.25, stack: 50, raw: 1, text: "Glazed, cream, twenty centimetres. Still a little warm." },
  hammer: { name: "Hammer", kg: 0.6, stack: 1, tier: "rare", tool: "hammer", text: "Goes through a wall better than you do." },
  crowbar: { name: "Crowbar", kg: 1.1, stack: 1, tier: "veryrare", tool: "hammer", text: "Takes a wall apart." }
};
var RAW = ["drywall", "stud", "scrap", "wire", "insul", "nails", "concrete", "fabricr", "tile", ...Object.keys(WOODITEMS)];
var PW = 4;
var PWm = PW * PX;
var MW = 32;
var MH = 108;
var TEX = 0.025;
var HIT = { fist: { r: 0.072, k: 0.46 }, bash: { r: 0.098, k: 0.7 }, hammer: { r: 0.135, k: 1.1 }, rip: { r: 0.19, k: 1.8 }, weak: 1.7, speed: 1.35, open: 0.62, thick: 0.0127 };
var pkey = (n, line, a) => n + ":" + line + ":" + a;
var punkey = (k) => k.split(":").map(Number);
function inside(seed, n, line, a, thick) {
  const v = n % 2, r = rand(seed, line * 2 + v, a, 7001), L = [];
  if (thick) {
    const c = r.int(1, 2);
    for (let i = 0; i < c; i++) L.push({ k: r.chance(0.72) ? "concrete" : "scrap", x: r() * 0.7 + 0.05, y: 0.3 + r() * 2 });
    return L;
  }
  for (let i = 0; i < 2; i++) L.push({ k: "stud", x: 0.1 + i * 0.4, y: 1.35, col: i, full: 1 });
  const kind = r();
  if (kind < 0.55) {
    const m = r.int(1, 2);
    for (let i = 0; i < m; i++) L.push({ k: "insul", x: 0.3 + (r.chance(0.5) ? 0.4 : 0), y: 0.45 + r() * 1.7 });
  }
  if (r.chance(0.34)) L.push({ k: "wire", x: 0.3 + (r.chance(0.5) ? 0.4 : 0), y: 1 + r() * 0.9 });
  if (r.chance(0.3)) L.push({ k: "scrap", x: 0.22 + r() * 0.4, y: 0.35 + r() * 1.4 });
  return L.map((q) => ({ ...q, x: Math.min(0.76, q.x) }));
}
function sheet(seed, n, line, a) {
  const r = rand(seed, line * 4 + n, a, 7002);
  return { drywall: r.int(2, 4), nails: r.int(1, 3) };
}

// src/items.js
var ITEMS = {
  ...SALVAGE,
  bar: { name: "Oat bar", kg: 0.06, stack: 10, tier: "common", eat: { hunger: 13, bites: 3, thirst: -1 }, text: "Oats and molasses. The date on the wrapper has rubbed off." },
  crackers: { name: "Soda crackers", kg: 0.45, stack: 4, tier: "uncommon", eat: { hunger: 34, bites: 12, thirst: -7 }, text: "Four stacks in waxed paper. Dry, filling, makes you thirsty." },
  can_beans: { name: "Baked beans", kg: 0.48, stack: 4, tier: "uncommon", eat: { hunger: 30, bites: 6, thirst: 3 }, open: true, text: "Pull ring. Cold beans are still beans." },
  can_peaches: { name: "Sliced peaches", kg: 0.48, stack: 4, tier: "uncommon", eat: { hunger: 21, bites: 6, thirst: 11 }, open: true, text: "In light syrup. The syrup counts as a drink." },
  can_soup: { name: "Vegetable soup", kg: 0.46, stack: 4, tier: "uncommon", eat: { hunger: 23, bites: 6, thirst: 13 }, open: true, text: "Ready to eat, it says. It does not say when." },
  ration: { name: "Unmarked ration", kg: 0.38, stack: 4, tier: "rare", eat: { hunger: 46, bites: 6, thirst: 0, sanity: -4 }, open: true, text: "A plain tin, five zeros. It tastes like something you ate as a child." },
  fruit: { name: "Dried fruit", kg: 0.17, stack: 6, tier: "common", eat: { hunger: 20, bites: 6, thirst: -3 }, text: "Apricots and raisins, a little hard." },
  cookies: { name: "Butter cookies", kg: 0.25, stack: 6, tier: "common", eat: { hunger: 22, bites: 9, thirst: -4, sanity: 3 }, text: "Nana Dell never existed. The cookies are good." },
  crisps: { name: "Corn crisps", kg: 0.05, stack: 8, tier: "common", eat: { hunger: 9, bites: 5, thirst: -4 }, text: "Mostly salt and air." },
  apple: { name: "Apple", kg: 0.17, stack: 6, tier: "veryrare", eat: { hunger: 11, bites: 5, thirst: 7, sanity: 8 }, spoils: 72, text: "Fresh. There is no tree within any distance you can imagine." },
  water: { name: "Bottled water", kg: 0.52, stack: 4, tier: "common", drink: { ml: 500, thirst: 34, sips: 8 }, refill: true, text: "Half a litre. The seal is unbroken." },
  almond: { name: "Almond water", kg: 0.42, stack: 4, tier: "rare", drink: { ml: 355, thirst: 30, sips: 6, sanity: 9, hunger: 4 }, text: "Sweet, faintly of vanilla. It calms you down and nobody knows why." },
  jug: { name: "Water jug", kg: 4, stack: 1, tier: "rare", drink: { ml: 3780, thirst: 257, sips: 60 }, refill: true, text: "A gallon. Heavy enough that you have to decide." },
  syringe: { name: "Adrenaline syringe", kg: 0.05, stack: 1, jab: 1, text: "One dose. Never two in a row." },
  aid: { name: "First aid tin", kg: 0.3, stack: 3, tier: "rare", heal: { health: 35, condition: 12, uses: 3 }, text: "Gauze, tape, six pads." },
  notebook: { name: "Notebook", kg: 0.25, stack: 1, tier: "uncommon", tool: "notebook", text: "Write, draw, glue photographs in, tear pages out. With a pencil or chalk in your pocket it also draws a map of where you have been." },
  pencil: { name: "Pencil", kg: 0.01, stack: 6, tier: "uncommon", tool: "pencil", text: "Hold it to a notebook page or a wall." },
  chalk: { name: "Chalk", kg: 0.02, stack: 8, tier: "uncommon", tool: "chalk", text: "Marks walls. Marks stay." },
  compass: { name: "Compass", kg: 0.09, stack: 1, tier: "rare", tool: "compass", text: "It does not point north. In Level 0 it points to the steel door. Tap it on a lodestone and it points there. Trigger: how far." },
  map: { name: "Drawn map", kg: 0.01, stack: 1, tier: "veryrare", tool: "map", text: "Somebody measured the rooms round this spot." },
  note: { name: "Note", kg: 5e-3, stack: 1, tier: "uncommon", tool: "note", text: "Handwriting that is not yours." },
  coin: { name: "Quarter", kg: 6e-3, stack: 40, tier: "uncommon", tool: "coin", text: "For the machines. 1974, all of them." },
  watch: { name: "Digital watch", kg: 0.04, stack: 1, tier: "veryrare", wear: "wrist", text: "Still running, and it agrees with nothing. Pull the trigger to put it on, or hold it to your other wrist." },
  satchel: { name: "Leather satchel", kg: 0.9, stack: 1, tier: "rare", pack: { slots: 18, carry: 28 }, text: "Eighteen more places, and it takes the weight off your hands. Hold it over your shoulder to wear it." },
  torch: { name: "Flashlight", kg: 0.55, stack: 1, tier: "uncommon", tool: "torch", burn: 2700, text: "Two cells, forty-five minutes. Trigger: on and off. Hold a battery to it to fill it up." },
  battery: { name: "Battery", kg: 0.14, stack: 4, tier: "uncommon", tool: "battery", text: "Size D. Hold it to a flashlight." },
  glow: { name: "Glow stick", kg: 0.03, stack: 6, tier: "uncommon", tool: "glow", burn: 900, text: "Trigger: snap it. Fifteen minutes of green light, and it cannot be stopped. Leave them behind you, or throw them ahead." },
  camera: { name: "Instant camera", kg: 0.6, stack: 1, tier: "veryrare", tool: "camera", text: "Trigger: take a picture. Ten to a pack. Look at them well afterwards." },
  photo: { name: "Photo", kg: 4e-3, stack: 1, tool: "photo", text: "Hold it to a wall and let go: it stays there." },
  banana: { name: "Banana", kg: 0.14, stack: 6, eat: { hunger: 14, bites: 4, thirst: 1, sanity: 2 }, spoils: 60, text: "Yellow, with a few spots. Pull at the stem." },
  orange: { name: "Orange", kg: 0.18, stack: 6, eat: { hunger: 11, bites: 5, thirst: 12, sanity: 4 }, spoils: 120, text: "It smells of a kitchen in winter. Peel it." },
  donut: { name: "Doughnut", kg: 0.07, stack: 6, eat: { hunger: 16, bites: 4, thirst: -3, sanity: 6 }, spoils: 48, text: "Pink icing. Somebody baked this today, whatever today is." },
  muffin: { name: "Blueberry muffin", kg: 0.11, stack: 6, eat: { hunger: 19, bites: 5, thirst: -3, sanity: 4 }, spoils: 72, text: "Still a little warm. The lights are the only thing here that gives off heat." },
  sandw: { name: "Egg sandwich", kg: 0.19, stack: 3, eat: { hunger: 33, bites: 7, thirst: 1, sanity: 4 }, spoils: 48, text: "Eat within forty-eight hours of now. It does not say which now." },
  bread: { name: "Loaf of bread", kg: 0.5, stack: 2, eat: { hunger: 48, bites: 12, thirst: -8 }, spoils: 120, text: "Twelve slices. The ends count." },
  slice: { name: "Slice of bread", kg: 0.04, stack: 1, eat: { hunger: 4, bites: 3, thirst: -0.7 }, spoils: 120, text: "White, soft, not much to it." },
  noodles: { name: "Cup noodles", kg: 0.09, stack: 4, eat: { hunger: 27, bites: 6, thirst: 8 }, open: true, text: "Add hot water, or do not. Somebody already did." },
  can_tuna: { name: "Tuna", kg: 0.19, stack: 6, eat: { hunger: 24, bites: 5, thirst: 2 }, open: true, text: "Pull ring. In water, which counts." },
  can_ravioli: { name: "Ravioli", kg: 0.48, stack: 4, eat: { hunger: 34, bites: 6, thirst: 5 }, open: true, text: "In meat sauce. Cold, and better than it should be." },
  pbutter: { name: "Peanut butter", kg: 0.51, stack: 2, eat: { hunger: 62, bites: 14, thirst: -12 }, open: false, text: "Crunchy. The best thing to carry, for what it weighs." },
  jar_lid: { name: "Jar lid", kg: 0.02, stack: 20, text: "Red." },
  jerky: { name: "Beef jerky", kg: 0.09, stack: 6, eat: { hunger: 28, bites: 8, thirst: -9 }, text: "Smoked and peppered. It never goes bad. It was never good." },
  jerkys: { name: "Strip of jerky", kg: 0.011, stack: 1, eat: { hunger: 3.5, bites: 2, thirst: -1.1 }, text: "Hard work." },
  pretzels: { name: "Pretzels", kg: 0.14, stack: 6, eat: { hunger: 20, bites: 9, thirst: -7 }, text: "More salt than pretzel." },
  pretzel: { name: "Pretzel", kg: 0.015, stack: 1, eat: { hunger: 2.2, bites: 2, thirst: -0.8 }, text: "Three holes. Always three." },
  cereal: { name: "Moon Loops", kg: 0.35, stack: 2, eat: { hunger: 40, bites: 12, thirst: -6, sanity: 5 }, text: "Cereal that never sets. The prize inside is more cereal." },
  cheese: { name: "Wedge of cheese", kg: 0.22, stack: 4, eat: { hunger: 32, bites: 6, thirst: -3, sanity: 3 }, spoils: 240, text: "In red wax. It will outlast you." },
  pizza: { name: "Slice of pizza", kg: 0.15, stack: 3, eat: { hunger: 26, bites: 6, thirst: -4, sanity: 5 }, spoils: 40, text: "Pepperoni. From the food court, still warm, and there is no oven." },
  radio: { name: "Transistor radio", kg: 0.62, stack: 1, only: "Level 0", tool: "odd", text: "Trigger: on and off. Mostly static. It gets loud when something comes near." },
  spirit: { name: "Spirit level", kg: 0.34, stack: 1, only: "Level 0", tool: "odd", text: "The bubble leans to where a portal has opened. Trigger: how far." },
  exitl: { name: "Exit sign", kg: 1.1, stack: 1, only: "Level 0", tool: "odd", burn: 1e9, text: "Trigger: on and off. A green lamp that never runs out. Not an exit." },
  duck: { name: "Rubber duck", kg: 0.06, stack: 1, only: "the pools", tool: "odd", text: "Trigger: squeak. It floats. It has seen everything down there." },
  goggles: { name: "Swimming goggles", kg: 0.05, stack: 1, only: "the pools", tool: "odd", text: "Trigger: put them on. Under water you see as far as above it." },
  shell: { name: "Sea shell", kg: 0.21, stack: 1, only: "the pools", tool: "odd", text: "Hold it to your ear and listen for a while. It calms you." },
  globe: { name: "Snow globe", kg: 0.45, stack: 1, only: "the hotel", tool: "odd", text: "A house, three trees, and weather. Shake it." },
  perfume: { name: "Perfume", kg: 0.3, stack: 1, only: "the hotel", tool: "odd", text: "Eau de Nuit. Trigger: spray. For a minute what hunts you cannot find you. Twelve sprays." },
  slippers: { name: "Hotel slippers", kg: 0.25, stack: 1, only: "the hotel", tool: "odd", text: "Trigger: put them on. Nobody hears you walk, not even when you run." },
  plush: { name: "Lumen the moth", kg: 0.18, stack: 1, only: "the ARCADE", tool: "odd", text: "A prize nobody came back for. Hold it to your chest. It helps." },
  yoyo: { name: "Yo-yo", kg: 0.06, stack: 1, only: "the ARCADE", tool: "odd", text: "Trigger: let it go. Trigger again: it comes back." },
  blaster: { name: "Foam blaster", kg: 0.4, stack: 1, only: "the ARCADE", tool: "odd", text: "Trigger: shoot. Six darts; push them in at the front again. What walks at night does not like it." },
  dart: { name: "Foam dart", kg: 4e-3, stack: 12, text: "It goes into the front of a foam blaster." },
  wchime: { name: "Wind chime", kg: 0.35, stack: 1, only: "the hills", tool: "odd", text: "Trigger: ring it. It also rings by itself when something tall is near, wind or no wind." },
  gnome: { name: "Garden gnome", kg: 0.9, stack: 1, only: "the hills", tool: "odd", text: "Put it down and look away. At night it does not look at you, it looks at what you should look at." },
  baseball: { name: "Baseball", kg: 0.145, stack: 1, only: "the hills", tool: "odd", text: "Throw it. Whatever listens goes to see what that was." },
  water_cap: { name: "Bottle cap", kg: 2e-3, stack: 6, text: "Fits a water bottle." },
  almond_cap: { name: "Metal cap", kg: 3e-3, stack: 20, text: "Smells of vanilla." },
  jug_cap: { name: "Jug cap", kg: 5e-3, stack: 20, text: "Fits a water jug." },
  lid: { name: "Tin lid", kg: 8e-3, stack: 20, text: "Sharp edge. No use for it." },
  cracker: { name: "Cracker", kg: 6e-3, stack: 1, eat: { hunger: 2.9, bites: 2, thirst: -0.6 }, text: "One of forty-eight." },
  cookie: { name: "Butter cookie", kg: 0.014, stack: 1, eat: { hunger: 2.5, bites: 2, thirst: -0.4, sanity: 0.3 }, text: "A little stale, still good." },
  chip: { name: "Corn crisp", kg: 3e-3, stack: 1, eat: { hunger: 1.8, bites: 1, thirst: -0.8 }, text: "Salt." },
  apricot: { name: "Dried apricot", kg: 0.01, stack: 1, eat: { hunger: 3.4, bites: 2, thirst: -0.5 }, text: "Chewy." },
  gauze: { name: "Bandage", kg: 0.03, stack: 1, wrap: { health: 35, condition: 12 }, text: "Lay the end on your knuckles or your arm, go round three times, and pull the roll away. After 20 minutes grab it and pull it off: healed." },
  fuse: { name: "Main fuse", kg: 0.32, stack: 1, tool: "way", text: "Sixty amps. It goes between the two clips on the panel by the steel door." },
  valve: { name: "Brass wheel", kg: 1.9, stack: 1, tool: "way", text: "Wet and heavy. It fits a square spindle, somewhere." },
  mkey: { name: "Master key", kg: 0.12, stack: 1, tool: "way", text: "An M on the bow. It opens nothing in the hotel." },
  gtoken: { name: "Golden token", kg: 0.03, stack: 1, tool: "way", text: "ONE WAY, it says. No machine in the arcade takes it." },
  bknob: { name: "Brass doorknob", kg: 0.28, stack: 1, tool: "way", text: "From number 94. Cold, and worn by one hand. It belongs to a heavier door." },
  hkey: { name: "Room key", kg: 0.09, stack: 1, tool: "key", text: "Brass, with the number of the room on the fob. Hold it to the lock." },
  bell: { name: "Reception bell", kg: 0.22, stack: 1, tool: "bell", text: "Trigger: ring it. Somebody always came, once." },
  candle: { name: "Silver candlestick", kg: 0.5, stack: 1, tool: "candle", burn: 5400, text: "Trigger: light it, or put it out. An hour and a half of warm light." },
  mbox: { name: "Music box", kg: 0.35, stack: 1, tool: "mbox", text: "Trigger: let it play. It takes the edge off." },
  champ: { name: "Champagne", kg: 1.3, stack: 1, drink: { ml: 750, thirst: 22, sips: 12, sanity: 5, tipsy: 84 }, text: "Still cold, and nobody knows why. Your legs will notice." },
  beer: { name: "Beer", kg: 0.55, stack: 4, drink: { ml: 330, thirst: 11, sips: 6, hunger: 3, tipsy: 26 }, text: "House beer. One is fine. After three the corridor is not straight any more." },
  choco: { name: "Box of chocolates", kg: 0.3, stack: 2, eat: { hunger: 30, bites: 12, thirst: -5, sanity: 14 }, text: "Twelve, with a gold ribbon. With the compliments of the house." },
  bonbon: { name: "Chocolate", kg: 0.012, stack: 12, eat: { hunger: 2.6, bites: 1, thirst: -0.4, sanity: 1.4 }, text: "From the pillow of somebody who did not come." },
  champ_cap: { name: "Champagne cork", kg: 6e-3, stack: 20, text: "It hit the ceiling." },
  beer_cap: { name: "Crown cap", kg: 3e-3, stack: 20, text: "Red, a little bent." },
  trunk: { name: "Travelling case", kg: 2.4, stack: 1, pack: { slots: 30, carry: 70 }, text: "A porter\u2019s case with shoulder straps. Thirty places, and room for seventy kilos." },
  pistol: { name: "Pistol", kg: 1.05, stack: 1, tool: "gun", text: "Put together from what was left of another one. It holds seven. Everything in these halls hears it." },
  mag: { name: "Pistol magazine", kg: 0.09, stack: 1, tool: "ammo", text: "Takes seven rounds. Push them in from the top, then push it up into the grip." },
  round: { name: "Pistol round", kg: 0.012, stack: 24, tier: "veryrare", tool: "ammo", text: "Brass, a little green at the rim. Nobody makes these any more, except you." },
  gunparts: { name: "Old gun parts", kg: 0.6, stack: 2, tier: "veryrare", tool: "part", text: "A frame, a barrel and a spring in an oily rag. Somebody took it apart and never came back. At a workbench it could be a pistol again." },
  pack: { name: "Canvas rucksack", kg: 1.4, stack: 1, tier: "veryrare", pack: { slots: 30, carry: 45 }, text: "Thirty places, room for forty-five kilos. Hold it over your shoulder to wear it." },
  cords: { name: "Cord compass", kg: 0.14, stack: 1, tier: "rare", tool: "cords", text: "No needle: it shows where you are. X and Z across the floor, Y is the height. Trigger: it remembers this spot, and shows how far away it is." },
  ...WOODITEMS
};
var SNACKS = ["bar", "crisps", "cookies", "fruit"];
var POCKETS = 8;
var BELT = 4;
var NOTES = [
  "Day 3. The hum stops if you stand still long enough. Then it starts again and you realise it never stopped, you did.",
  "If you can read this you are going the right way. I have also written this on the wrong way.",
  "Counted the lamps. 412. Walked back. 409.",
  "DO NOT sleep where the carpet is wet.",
  "Marta, I went on ahead. I will leave the doors open. I am not leaving you, I am going on ahead.",
  "The water in the cooler is fine. I have been drinking from it for a week and I am fine.",
  "There is a chair in a room with nothing else. It faces the corner. I turned it round. When I came back it faced the corner.",
  "Inventory: 2 tins, 1 bottle (half), chalk, this pencil. Not enough. Enough for today.",
  "I measured the hallway with my shoes. 61 there, 58 back.",
  "Someone is drawing maps. They are not wrong. They are just not of here any more.",
  "Things I remember about outside: rain on a car. The smell of a garage. My sister\u2019s phone number, all but one digit.",
  "The machines take quarters. Do not ask me where the quarters come from.",
  "It is always about four in the afternoon in here.",
  "Turn left at every opening and you come back to this note. I have checked eleven times.",
  "Heard someone two rooms over. Called out. They called out the same thing.",
  "Rule 1: write down where the water is. Rule 2: write down where you wrote it down.",
  "To whoever has this room after me: get a watch. I sat up three nights and nothing came. On the fourth, a little past twelve, the hum stopped. Then the lamps went out, one after the other, in a line toward me. I had my flashlight on. I do not know why I threw it, but it went after the flashlight and not after me. E.",
  "The lamps are not breaking. Something is going past them. Only ever between twelve and six, and not every night, which is worse.",
  "If it goes quiet at night: light off, sit down on the floor, breathe slowly. It is not looking for you. It is looking for what you are holding.",
  "I found my own handwriting today. I do not remember this corridor.",
  "Rest when you are not tired yet. When you are tired it is too late to be careful.",
  "To whoever took the rucksack: good. Use it.",
  "There used to be a door here."
];
var REST = 0.2;

// src/world/stock.js
var ONLY = { 0: ["radio", "spirit", "exitl"], 37: ["duck", "goggles", "shell"], 5: ["globe", "perfume", "slippers"], [ARC]: ["plush", "yoyo", "blaster"], 94: ["wchime", "gnome", "baseball"] };
var MEALS = { 0: ["noodles", "can_tuna", "can_ravioli", "pbutter", "jerky", "pretzels", "cereal", "bread", "jerky", "pretzels", "noodles", "sandw", "banana", "orange"], 37: ["banana", "orange", "orange", "banana", "muffin", "sandw", "jerky", "pretzels"], 5: ["muffin", "orange", "cheese", "sandw", "bread", "donut", "banana", "cheese"], [ARC]: ["pizza", "pizza", "pretzels", "donut", "cereal", "noodles", "jerky", "pretzels", "muffin"], 94: ["pbutter", "bread", "cereal", "jerky", "orange", "banana", "cheese", "muffin"] };
var OLD = /* @__PURE__ */ new Set(["bar", "crackers", "can_beans", "can_peaches", "can_soup", "fruit", "cookies", "crisps"]);
var KEEP = /* @__PURE__ */ new Set(["water", "almond", "jug", "aid", "ration", "apple", "valve", "mkey", "hkey", "watch", "satchel", "pack", "trunk", "map", "camera", "compass", "cords", "bell", "torch", "battery", "gunparts", "round", "mag", "syringe", "bknob", "wchime", "gnome", "baseball", ...OLD]);
var ODDS = { 0: 0.24, 37: 0.26, 5: 0.22, [ARC]: 0.5 };
var SLOT = /* @__PURE__ */ new Set(["pretzels", "jerky", "noodles", "donut", "muffin"]);
function stock(b) {
  if (b.way || b.stocked) return b;
  b.stocked = 1;
  const l = levelAt((b.bz + 0.5) * BLM), M = MEALS[l], O = ONLY[l];
  if (!M) return b;
  const u = (n2, m) => hash(b.seed, b.bx * 4099 + n2, b.bz, m) / 4294967296;
  let n = 0;
  const can = [];
  for (const p of b.props) {
    if (p.loot) for (const q of p.loot) {
      n++;
      if (OLD.has(q.k)) {
        if (u(n, 7101) < 0.55) {
          const k = M[Math.floor(u(n, 7102) * M.length)], big = k === "cereal" || k === "bread";
          if (!(big && q.s[0] === "d")) {
            q.k = k;
            delete q.c;
          }
        }
      } else if (q.k === "compass") {
        if (u(n, 7121) < 0.45) q.k = "cords";
      } else if (!KEEP.has(q.k) && /^[tsf]/.test(q.s)) can.push(q);
    }
    if (p.stock) p.stock = p.stock.map((k, i) => {
      n++;
      if (!OLD.has(k) || u(n, 7103) > 0.45) return k;
      const L = M.filter((q) => SLOT.has(q));
      return L.length ? L[Math.floor(u(n + i, 7104) * L.length)] : k;
    });
  }
  if (l === ARC) for (const p of b.props) {
    n++;
    const o = p.k === "a_table" ? u(n, 7112) < 0.09 ? M[Math.floor(u(n, 7113) * M.length)] : 0 : p.k === "a_prize" ? u(n, 7112) < 0.6 ? O[Math.floor(u(n, 7113) * 3)] : 0 : 0;
    if (o && !(p.loot && p.loot.length)) p.loot = [{ u: p.id + ":0", k: o, s: "t0" }];
  }
  if (l !== 94 && u(0, 7105) < ODDS[l]) {
    const k = O[Math.floor(u(2, 7107) * 3)];
    let q = can.length ? can[Math.floor(u(1, 7106) * can.length)] : null;
    if (!q) {
      const p = spot(b, u);
      if (p) {
        p.loot = [q = { u: p.id + ":0", s: "f", a: u(4, 7108) * 6.28 }];
        b.props.push(p);
      }
    }
    if (q) {
      q.k = k;
      for (const x of ["c", "q", "n", "o"]) delete q[x];
      can.splice(can.indexOf(q) >>> 0, 1);
    }
  }
  guns(b, l, u, can);
  return b;
}
var GUNS = { 0: [0.022, 0.05, 8e-3], 37: [0.014, 0.03, 0.013], 5: [0.035, 0.06, 0.065], [ARC]: [0.08, 0.15, 0.03], 94: [0.02, 0.05, 0.02] };
function guns(b, l, u, can) {
  const P = GUNS[l];
  if (!P) return;
  [["gunparts", P[0], 7401], ["round", P[1], 7405], ["syringe", P[2], 7431]].forEach(([k, odds, m]) => {
    if (u(0, m) >= odds) return;
    if (!can.length && l === 5) {
      for (const p of b.props) for (const x of p.loot || []) if (x.s[0] === "d" && !KEEP.has(x.k) && !x.keep) can.push(x);
    }
    let q = can.length ? can.splice(Math.floor(u(1, m + 1) * can.length), 1)[0] : null;
    if (!q && l === 94) return;
    if (!q) {
      const p = spot(b, (i, n) => u(i, n + m));
      if (!p) return;
      p.id = b.bx + "," + b.bz + "," + ({ round: 7102, syringe: 7103 }[k] || 7101);
      p.loot = [q = { u: p.id + ":0", s: "f", a: u(4, m + 2) * 6.28 }];
      b.props.push(p);
    }
    for (const x of ["c", "q", "n", "o"]) delete q[x];
    q.k = k;
    if (k === "round") {
      const c = 1 + Math.floor(u(3, m + 3) * 4);
      if (c > 1) q.c = c;
    }
  });
}
var LEFT = { shelf: 0.05, box: 0.18, food: 0.05, snack: 0.07, drink: 0.12, owedW: 0.28, owedF: 0.22, tap: 0.2, green: 0.7 };
var TAPS = /* @__PURE__ */ new Set(["cooler", "fountain", "h_sink"]);
var home = (b, opt) => {
  const n = Math.max(2, Math.round((DIFF[opt && opt.diff] || DIFF.standard).guard / 48));
  return b.bx >= -1 && b.bz >= -1 && b.bx < n - 1 && b.bz < n - 1;
};
function thin(b, opt) {
  if (b.thin) return b;
  b.thin = 1;
  const kind = { explorer: 1.7, hardcore: 0.8 }[opt && opt.diff] || 1, own = new Set(opt && opt.keep || []), first = home(b, opt), u = (n, m) => hash(b.seed, b.bx * 6151 + n, b.bz, m) / 4294967296, food = (l) => {
    const t = ITEMS[l.k];
    return t && (t.eat || t.drink) ? t : null;
  }, dear = (l) => l.keep && !food(l) || ["fuse", "valve", "mkey", "gtoken", "hkey", "watch", "gunparts", "round", "syringe"].includes(l.k);
  let ate = 0, drank = 0;
  b.props = b.props.filter((p, i) => {
    if (TAPS.has(p.k) && p.left && u(i, 7390) > LEFT.tap * kind) p.left = 0;
    if (p.stock) p.stock = p.stock.filter((_, j) => u(i, 7300 + j) < LEFT.snack * kind);
    let owed = 0;
    if (p.loot) {
      const was = p.loot.length;
      p.loot = p.loot.filter((l, j) => {
        const t = food(l);
        if (!t) return true;
        if (l.keep || p.keep && p.k === "spot") {
          const one2 = !(t.eat ? ate++ : drank++);
          if (one2 && (first || u(i, 7350 + j) < (t.eat ? LEFT.owedF : LEFT.owedW) * kind)) {
            owed = 1;
            return true;
          }
          return false;
        }
        return u(i, 7320 + j) < (t.eat ? LEFT.food : LEFT.drink) * kind;
      });
      if (p.k === "spot" && was && !p.loot.length) return false;
    }
    if (p.k === "shelf" && owed && !first && !own.has(p.id) && !p.loot.some(dear) && u(i, 7340) > LEFT.shelf * kind) {
      const l = p.loot.find(food);
      p.loot = [{ u: l.u, k: l.k, s: "f", a: u(i, 7341) * 6.28, ...l.q ? { q: l.q } : {} }];
      p.k = "spot";
      delete p.keep;
      return true;
    }
    if ((p.k === "shelf" || p.k === "box") && !owed && !own.has(p.id) && !(p.loot || []).some(dear) && u(i, 7340) > LEFT[p.k] * kind) return false;
    return true;
  });
  let one = first;
  for (const p of b.props) {
    const n = +String(p.id).split(",")[2] || 0;
    if (TAPS.has(p.k) && u(n, 7391) < LEFT.green) p.foul = 1;
    for (const l of p.loot || []) if (ITEMS[l.k] && ITEMS[l.k].refill) {
      if (one && (l.keep || p.keep)) {
        one = false;
        continue;
      }
      if (u(n * 16 + (+l.u.split(":")[1] || 0), 7392) < LEFT.green) l.dt = 1;
    }
  }
  return b;
}
function spot(b, u) {
  for (let i = 0; i < 60; i++) {
    const x = 6 + Math.floor(u(i, 7110) * (BL - 12)), z = 6 + Math.floor(u(i, 7111) * (BL - 12));
    let ok = 1;
    for (let a = -4; a <= 4 && ok; a += 2) for (let c = -4; c <= 4; c += 2) {
      const m = (z + c) * BL + x + a;
      if (b.M[m] !== OPEN || b.D && b.D[m]) {
        ok = 0;
        break;
      }
    }
    const X = (x + 0.5) * PX, Z3 = (z + 0.5) * PX;
    if (ok && b.P && ((b.P.mach || []).some((q) => Math.hypot(q.x - X, q.z - Z3) < 1.5) || (b.P.keep || []).some((k) => x > k[0] - 3 && x < k[2] + 3 && z > k[1] - 3 && z < k[3] + 3))) ok = 0;
    if (ok && !b.props.some((p) => Math.hypot(p.x - X, p.z - Z3) < 1.6)) return { id: b.bx + "," + b.bz + ",7100", k: "spot", x: X, z: Z3, r: 0, v: 1 };
  }
  return null;
}

// src/furniture.js
var F = {
  desk: { w: 1.4, h: 0.75, d: 0.7, block: 1, top: [[-0.45, 0.752, 0.05], [0, 0.752, -0.1], [0.4, 0.752, 0.08]], drawers: { model: "desk_drawer", at: [[0.45, 0.6, 0.33], [0.45, 0.42, 0.33], [0.45, 0.245, 0.33]], out: 0.36, in: [0, -0.055, -0.17] }, sound: "drawer" },
  cabinet: { w: 0.46, h: 1.32, d: 0.62, block: 1, top: [[0, 1.322, 0]], drawers: { model: "cabinet_drawer", at: [[0, 1.143, 0.3], [0, 0.828, 0.3], [0, 0.513, 0.3], [0, 0.198, 0.3]], out: 0.46, in: [0, -0.115, -0.2] }, sound: "drawer" },
  locker: { w: 0.9, h: 1.86, d: 0.45, block: 1, top: [], doors: { model: "locker_door", at: [[-0.445, 0.955, 0.225, 1], [0.445, 0.955, 0.225, -1]], max: 1.9 }, shelves: [[-0.2, 0.468, 0], [0.2, 0.468, 0.02], [-0.2, 0.888, 0.02], [0.2, 0.888, 0], [-0.18, 1.308, 0], [0.2, 1.308, 0], [0, 0.072, 0]], store: 24, at: [0, 1, 0.1], sound: "locker" },
  shelf: { w: 1, h: 1.8, d: 0.42, block: 1, shelves: [[-0.3, 0.525, 0], [0.05, 0.525, 0.03], [0.33, 0.525, 0], [-0.3, 0.945, 0], [0.1, 0.945, 0.04], [0.35, 0.945, 0], [-0.25, 1.365, 0], [0.2, 1.365, 0.02], [-0.2, 0.105, 0], [0.25, 0.105, 0]], openShelf: true, store: 10, at: [0, 0.98, 0.2], show: [[-0.3, 0.53], [0, 0.53], [0.3, 0.53], [-0.3, 0.95], [0, 0.95], [0.3, 0.95], [-0.3, 1.37], [0, 1.37], [0.3, 1.37], [0, 0.11]] },
  box: { w: 0.46, h: 0.3, d: 0.34, block: 1, flaps: "box_open", shelves: [[-0.11, 0.01, 0], [0.1, 0.01, 0.05], [0.08, 0.01, -0.07]], sound: "box" },
  vending: { w: 0.94, h: 1.82, d: 0.8, block: 1, vend: { slot: [0.385, 1.36, 0.395], keys: [0.33, 1.18, 0.39], tray: [-0.14, 0.27, 0.42] }, hum: "fridge" },
  cooler: { w: 0.31, h: 1.38, d: 0.31, block: 1, tap: { at: [-0.06, 0.78, 0.2], ml: 9500 }, extra: [["cooler_bottle", 0, 0.94, 0]] },
  fountain: { w: 0.42, h: 0.95, d: 0.34, block: 1, wall: 1, tap: { at: [0, 0.86, 0.35], jet: [0.03, 0.97, 0.12], ml: 12e3 }, hum: "fridge" },
  couch: { w: 1.95, h: 0.8, d: 0.82, block: 1, low: 0.44, sit: [[-0.43, 0.46, 0.1], [0.43, 0.46, 0.1]], rest: 0.85, lie: [0, 0.46, 0.05] },
  mattress: { w: 0.92, h: 0.2, d: 1.9, low: 0.2, sit: [[0, 0.2, 0.5]], rest: 1, lie: [0, 0.2, 0] },
  chair: { w: 0.46, h: 0.86, d: 0.5, block: 1, low: 0.52, sit: [[0, 0.52, 0.02]], rest: 0.6 },
  bin: { w: 0.3, h: 0.33, d: 0.3, block: 1 },
  sign: { w: 0.3, h: 0.62, d: 0.34, block: 1 },
  phone: { w: 0.24, h: 0.13, d: 0.24, phone: 1 },
  boombox: { w: 0.44, h: 0.3, d: 0.13 },
  panel: { w: 0.4, h: 0.6, d: 0.1, wall: 1, y: 1.45, breaker: 1, supply: 6, doors: { model: "panel_door", at: [[-0.195, 0, 0.1, 1]], max: 2.1 } },
  clock: { w: 0.3, h: 0.3, d: 0.05, wall: 1, y: 2.12 },
  outlet: { w: 0.08, h: 0.12, d: 0.01, wall: 1, y: 0.36 },
  vent: { w: 0.6, h: 0.3, d: 0.02, wall: 1, y: 2.42 },
  exit: { w: 0.34, h: 0.24, d: 0.05, y: 2.695 },
  tile_bad: { w: 0.6, h: 0.03, d: 0.6 },
  papers: { w: 0.5, h: 0.02, d: 0.5 },
  wires: { w: 0.1, h: 0.8, d: 0.1, y: 2.75 },
  c_chair: { w: 0.46, h: 0.95, d: 0.46, block: 1, low: 0.47, sit: [[0, 0.47, 0.02]], rest: 0.55 },
  c_armchair: { w: 0.82, h: 0.95, d: 0.8, block: 1, low: 0.47, sit: [[0, 0.47, 0.05]], rest: 0.8 },
  c_couch: { w: 1.82, h: 0.95, d: 0.84, block: 1, low: 0.47, sit: [[-0.42, 0.47, 0.05], [0.42, 0.47, 0.05]], rest: 0.92 },
  c_bed: { w: 0.98, h: 0.95, d: 2, block: 1, low: 0.47, sit: [[0, 0.47, 0.45]], rest: 1.12 },
  c_bed2: { w: 1.54, h: 0.95, d: 2, block: 1, low: 0.47, sit: [[-0.36, 0.47, 0.45], [0.36, 0.47, 0.45]], rest: 1.12 },
  c_table: { w: 1.2, h: 0.755, d: 0.72, block: 1 },
  c_desk: { w: 1.3, h: 0.755, d: 0.6, block: 1, store: 18, at: [0.4, 0.55, 0.28] },
  c_nightstand: { w: 0.44, h: 0.52, d: 0.38, block: 1, store: 12, at: [0, 0.36, 0.18] },
  c_workbench: { w: 1.5, h: 0.885, d: 0.74, block: 1, store: 18, at: [0, 0.3, 0.33], bench: 1 },
  c_crate: { w: 0.62, h: 0.47, d: 0.42, block: 1, store: 30, at: [0, 0.47, 0.2], lid: { k: "c_crate_lid", at: [0, 0.462, -0.205], a: -1.75 } },
  // single: nothing is stacked in it, each thing has a place of its own
  c_chest: { w: 0.98, h: 0.55, d: 0.6, block: 1, store: 86, single: 1, at: [0, 0.47, 0.28], lid: { k: "c_chest_lid", at: [0, 0.42, -0.264], a: -1.2 } },
  c_bookshelf: { w: 0.88, h: 1.9, d: 0.28, block: 1, store: 10, at: [0, 1, 0.14], show: [[-0.24, 0.46], [0.02, 0.46], [0.26, 0.46], [-0.24, 0.82], [0.02, 0.82], [0.26, 0.82], [-0.24, 1.18], [0.02, 1.18], [0.26, 1.18], [0, 1.54]] },
  c_shelf: { w: 1.18, h: 1.8, d: 0.46, block: 1, store: 12, at: [0, 0.98, 0.22], show: [[-0.38, 0.22], [-0.13, 0.22], [0.13, 0.22], [0.38, 0.22], [-0.38, 0.74], [-0.13, 0.74], [0.13, 0.74], [0.38, 0.74], [-0.38, 1.26], [-0.13, 1.26], [0.13, 1.26], [0.38, 1.26]] },
  c_cabinet: { w: 0.94, h: 0.92, d: 0.5, block: 1, store: 24, doors: { model: "c_cabinet_door", at: [[-0.435, 0.46, 0.222, 1], [0.435, 0.46, 0.222, -1]], max: 1.9 }, at: [0, 0.5, 0.1], sound: "locker" },
  c_barrel: { w: 0.58, h: 0.88, d: 0.58, block: 1, tap: { at: [0, 0.14, 0.34], ml: 6e4 }, fill: { y0: 0.6, y1: 0.95, r: 0.27 } },
  // the purifier: poured into the funnel (fill), it comes out of the tap clean. jet: where the water leaves it. tray: where a bottle stands under it
  c_pure: { w: 0.34, h: 1.1, d: 0.34, block: 1, tap: { at: [0, 0.545, 0.206], jet: [0, 0.459, 0.244], ml: 6e3, clean: 1 }, fill: { y0: 0.97, y1: 1.16, r: 0.185 }, jar: [0.4735, 0.238], tray: [0, 0.1872, 0.244] },
  c_lode: { w: 0.32, h: 0.34, d: 0.28, block: 1, low: 0.32, lode: 1 },
  c_lamp: { w: 0.3, h: 1.6, d: 0.3, block: 1, lamp: { units: 1, w: 0.62, y: 1.48 } },
  c_cam: { w: 0.14, h: 0.24, d: 0.3, wall: 1, y: 2.2 },
  c_mon: { w: 0.52, h: 0.44, d: 0.25, wall: 1, y: 1.5, mon: 1 },
  c_lampw: { w: 0.16, h: 0.3, d: 0.2, wall: 1, y: 1.85, lamp: { units: 1, w: 0.5, y: 1.75, z: 0.12 } },
  c_lampc: { w: 0.3, h: 0.36, d: 0.3, y: 2.698, hang: 1, lamp: { units: 2, w: 1, y: 2.38 } },
  c_picture: { w: 0.52, h: 0.52, d: 0.03, wall: 1, y: 1.6 },
  c_plant: { w: 0.24, h: 0.7, d: 0.24, block: 1 },
  c_tiles: { w: 1.2, h: 0.016, d: 1.2 },
  c_tilew: { w: 1.2, h: 2.4, d: 0.016, wall: 1, y: 1.2 },
  c_tbench: { w: 1.4, h: 0.44, d: 0.48, block: 1, low: 0.44, sit: [[-0.35, 0.44, 0.04], [0.35, 0.44, 0.04]], rest: 0.55 },
  c_tub: { w: 1.62, h: 0.52, d: 0.92, block: 1, low: 0.52, sit: [[-0.25, 0.14, 0]], rest: 0.95, liq: "c_tub_l" },
  c_tlight: { w: 0.32, h: 0.95, d: 0.32, block: 1, lamp: { units: 1, w: 0.72, y: 0.9 } },
  c_rug: { w: 1.5, h: 0.02, d: 1 },
  c_floor: { w: 1.2, h: 0.1, d: 1.2, deck: 1 },
  c_ceil: { w: 1.2, h: 0.08, d: 1.2, hang: 1, up: 1 },
  // of wood (build/wood.js)
  w_wall: { w: 0.8, h: 2.7, d: 0.2 },
  w_walll: { w: 2.4, h: 2.7, d: 0.2 },
  w_half: { w: 0.8, h: 1.04, d: 0.2 },
  w_pillar: { w: 0.2, h: 2.7, d: 0.2 },
  w_beam: { w: 2.4, h: 0.19, d: 0.16, hang: 1, y: 2.698 },
  w_ceil: { w: 1.2, h: 0.08, d: 1.2, hang: 1, up: 1 },
  w_roof: { w: 1.2, h: 0.72, d: 1.2, hang: 1, up: 1 },
  w_panel: { w: 0.8, h: 1.2, d: 0.03, wall: 1, y: 0.98 },
  w_saw: { w: 1, h: 0.84, d: 0.68, block: 1, saw: 1 },
  c_stairs: { w: 0.8, h: 0.92, d: 1.3, steps: [[-0.48, 0.18], [-0.24, 0.36], [0, 0.54], [0.24, 0.72], [0.48, 0.9]] },
  c_window: { w: 0.8, h: 2.7, d: 0.2 },
  c_doorframe: { w: 1, h: 2.1, d: 0.22, frame: 1 },
  c_door: { w: 0.9, h: 2.05, d: 0.05, swing: 1, leaf: "c_door", alone: 1 },
  door: { w: 1, h: 2.1, d: 0.24, y: 0, swing: 1, leaf: "door", casing: "doorframe" },
  pdoor: { w: 1.1, h: 2.14, d: 0.2, swing: 1, lim: 1, own: 1, posts: [[-0.505, -0.044], [0.505, -0.044]] },
  // the ARCADE
  a_door: { w: 1, h: 2.4, d: 0.2, swing: 1, leaf: "a_door", tall: 2.33 },
  a_table: { w: 0.8, h: 0.75, d: 0.8, block: 1, top: [[0, 0.75, 0]] },
  a_chair: { w: 0.52, h: 0.82, d: 0.52, block: 1, low: 0.455, sit: [[0, 0.455, 0.02]], rest: 0.55 },
  a_bin: { w: 0.66, h: 1.14, d: 0.6, block: 1 },
  a_kiosk: { w: 1.18, h: 1.1, d: 0.7, block: 1 },
  a_bench: { w: 1.76, h: 0.455, d: 0.44, block: 1, low: 0.455, sit: [[-0.4, 0.455, 0], [0.4, 0.455, 0]], rest: 0.6 },
  a_plant: { w: 0.66, h: 0.54, d: 0.66, block: 1 },
  a_totem: { w: 0.72, h: 1.92, d: 0.34, block: 1, ad: 1, pic: [[-1, 0.57, 0.855, 0, 1.24, 0.1085, 0], [-1, 0.57, 0.855, 0, 1.24, -0.1085, 1]] },
  w_exit: { w: 2.5, h: 2.6, d: 0.34, wall: 1, way: 1 },
  a_claw: { w: 0.86, h: 1.96, d: 0.9, block: 1, lit: 1, pic: [[10, 0.78, 0.165, 0, 1.84, 0.4405, 0]] },
  a_hock: { w: 1.22, h: 0.86, d: 2.2, block: 1 },
  a_change: { w: 0.56, h: 1.68, d: 0.46, block: 1, change: 1, pic: [[8, 0.44, 0.22, 0, 1.48, 0.2425, 0]] },
  a_prize: { w: 1.7, h: 1.03, d: 0.58, block: 1, top: [[0, 1.03, 0]], prize: 1 },
  a_stool: { w: 0.36, h: 0.72, d: 0.36, block: 1, low: 0.72, sit: [[0, 0.72, 0]], rest: 0.4 },
  a_esc: { w: 1.3, h: 1.02, d: 2.2, esc: 1 },
  // Level 5
  h_door: { w: 1, h: 2.4, d: 0.2, swing: 1, leaf: "h_door", tall: 2.33 },
  h_shut: { w: 1, h: 2.4, d: 0.1, fake: 1 },
  h_call: { w: 0.1, h: 0.22, d: 0.03, call: 1 },
  h_bed: { w: 1.9, h: 0.75, d: 2.16, block: 1, low: 0.64, sit: [[-0.5, 0.64, 0.4], [0.5, 0.64, 0.4]], rest: 1.35, lie: [0, 0.64, 0] },
  h_night: { w: 0.5, h: 0.62, d: 0.39, block: 1, top: [[0.13, 0.622, 0.05]], drawers: { model: "h_night_dr", at: [[0, 0.485, 0.178]], out: 0.26, in: [0, -0.055, -0.13] }, sound: "drawer" },
  h_lamp: { w: 0.33, h: 0.55, d: 0.33, lit: 1 },
  h_ward: { w: 1.3, h: 2.16, d: 0.6, block: 1, top: [], doors: { model: "h_ward_door", at: [[-0.61, 1.06, 0.285, 1], [0.61, 1.06, 0.285, -1]], max: 1.8 }, shelves: [[-0.35, 0.115, 0], [0.1, 0.115, 0.05], [0.4, 0.115, 0], [0, 1.735, 0], [-0.4, 1.735, 0.05]], store: 30, at: [0, 1, 0.1], sound: "locker" },
  h_desk: { w: 1.24, h: 0.765, d: 0.58, block: 1, top: [[-0.35, 0.766, 0.05], [0.35, 0.766, 0], [0, 0.766, -0.1]], drawers: { model: "h_desk_dr", at: [[0, 0.66, 0.245]], out: 0.3, in: [0, -0.04, -0.16] }, sound: "drawer" },
  h_wing: { w: 0.8, h: 1.17, d: 0.72, block: 1, low: 0.49, sit: [[0, 0.49, 0.08]], rest: 0.85 },
  h_sofa: { w: 1.96, h: 0.98, d: 0.84, block: 1, low: 0.5, sit: [[-0.5, 0.5, 0.08], [0.5, 0.5, 0.08]], rest: 0.95, lie: [0, 0.5, 0.05] },
  h_chair: { w: 0.42, h: 0.94, d: 0.45, block: 1, low: 0.52, sit: [[0, 0.52, 0.02]], rest: 0.6 },
  h_center: { w: 1.32, h: 0.77, d: 1.32, block: 1 },
  h_palm: { w: 0.46, h: 0.46, d: 0.46, block: 1 },
  h_recep: { w: 2.46, h: 1.1, d: 0.72, block: 1, top: [[0.6, 1.1, 0.1], [-0.15, 1.1, 0.12], [0.95, 1.1, 0]] },
  h_keys: { w: 1.74, h: 1.4, d: 0.25, wall: 1, y: 1.72 },
  h_art1: { w: 1.05, h: 0.82, d: 0.07, wall: 1, y: 1.75 },
  h_art2: { w: 1, h: 0.8, d: 0.07, wall: 1, y: 1.75 },
  h_art3: { w: 0.86, h: 0.7, d: 0.07, wall: 1, y: 1.75 },
  h_clock: { w: 0.52, h: 2.28, d: 0.32, block: 1 },
  h_bath: { w: 1.72, h: 0.63, d: 0.8, block: 1, low: 0.6, sit: [[0.1, 0.2, 0]], rest: 0.75 },
  h_sink: { w: 0.6, h: 0.92, d: 0.52, block: 1, tap: { at: [0, 0.93, -0.04], ml: 4e4 } },
  h_wc: { w: 0.4, h: 0.46, d: 0.62, block: 1, low: 0.46, sit: [[0, 0.46, 0.05]], rest: 0.3 },
  h_piano: { w: 1.5, h: 1, d: 1.85, block: 1, keys: 1 },
  h_book: { w: 1.24, h: 2.5, d: 0.4, block: 1 },
  h_fire: { w: 1.62, h: 1.11, d: 0.42, block: 1, lit: 1 },
  h_cart: { w: 1.16, h: 1.7, d: 0.62, block: 1 },
  h_btable: { w: 1.25, h: 0.75, d: 1.25, block: 1, lit: 1 },
  h_coffee: { w: 1.1, h: 0.46, d: 0.62, block: 1, top: [[0, 0.464, 0.1]] }
};

// src/world/furnish.js
var TIER = {};
for (const k in ITEMS) (TIER[ITEMS[k].tier] = TIER[ITEMS[k].tier] || []).push(k);
var FOOD = ["bar", "bar", "crackers", "can_beans", "can_beans", "can_peaches", "can_soup", "fruit", "cookies", "crisps", "ration"];
var TOOLS = ["chalk", "torch", "pencil", "battery", "notebook", "compass", "coin", "glow", "aid", "note", "glow", "battery"];
function guarded(seed, bx, bz, guard) {
  const n = Math.max(2, Math.round(guard / 48)), gx = Math.floor((bx + 1) / n), gz = Math.floor((bz + 1) / n);
  let q = hash(seed, gx, gz, 901);
  let ox = q % n, oz = (q >>> 8) % n;
  if (gx * n - 1 + ox === 0 && gz * n - 1 + oz === 0) ox = (ox + 1) % n;
  return gx * n - 1 + ox === bx && gz * n - 1 + oz === bz;
}
function furnish(b, diff) {
  const r = rand(b.seed, b.bx, b.bz, 3), P = b.props = [], M = b.M, used = new Uint8Array(BL * BL), id = () => b.bx + "," + b.bz + "," + P.length;
  b.decals = [];
  b.holes = [];
  const px = (x, z) => x < 0 || z < 0 || x >= BL || z >= BL ? WALL : M[z * BL + x], ok = (x0, z0, x1, z1) => {
    for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) if (px(x, z) !== OPEN || used[z * BL + x]) return false;
    return true;
  }, take = (x0, z0, x1, z1) => {
    for (let z = Math.max(0, z0); z < Math.min(BL, z1); z++) for (let x = Math.max(0, x0); x < Math.min(BL, x1); x++) used[z * BL + x] = 1;
  };
  b.doors.forEach((d) => take(Math.floor(d.x - 5), Math.floor(d.z - 5), Math.ceil(d.x + 5), Math.ceil(d.z + 5)));
  if (!b.bx && !b.bz) take(100, 100, 140, 140);
  if (b.way) take(72, 80, 168, 156);
  const add = (k, x, z, rot, o) => {
    const p = { id: id(), k, x, z, r: rot, v: Math.floor(r() * 1e3), ...o };
    P.push(p);
    return p;
  };
  const against = (q, k, gap = 0.02, tries = 26) => {
    const f = F[k], W = Math.ceil((f.w + 0.06) / PX), Dp = Math.max(1, Math.ceil((f.d + gap) / PX)), front = f.wall && !f.block ? 2 : 4;
    for (let t = 0; t < tries; t++) {
      const n = Math.floor(r() * 4), v = n % 2, w = v ? q.z1 - q.z0 : q.x1 - q.x0;
      if (w < W + 1) continue;
      const a = (v ? q.z0 : q.x0) + Math.floor(r() * (w - W + 1));
      let line = n === 0 ? q.z0 : n === 2 ? q.z1 : n === 1 ? q.x0 : q.x1;
      let back = true;
      for (let i = 0; i < W; i++) {
        const c2 = v ? px(n === 1 ? line - 1 : line, a + i) : px(a + i, n === 0 ? line - 1 : line);
        if (c2 !== WALL && c2 !== 9) {
          back = false;
          break;
        }
      }
      if (!back && !(line === BL && (n === 2 || n === 3))) continue;
      if (line === BL) continue;
      const D2 = Dp + front, box = v ? n === 1 ? [line, a, line + D2, a + W] : [line - D2, a, line, a + W] : n === 0 ? [a, line, a + W, line + D2] : [a, line - D2, a + W, line];
      if (!ok(...box)) continue;
      const s = f.d / 2 + gap, c = (a + W / 2) * PX, L = line * PX, back0 = f.wall ? 3e-3 : s;
      const x = v ? L + (n === 1 ? back0 : -back0) : c, z = v ? c : L + (n === 0 ? back0 : -back0);
      const fp = v ? n === 1 ? [line, a, line + Dp + 1, a + W] : [line - Dp - 1, a, line, a + W] : n === 0 ? [a, line, a + W, line + Dp + 1] : [a, line - Dp - 1, a + W, line];
      if (f.wall && !f.block) take(...v ? [box[0], box[1], box[2], box[3]] : box);
      else take(...fp);
      return { x, z, n };
    }
    return null;
  };
  const wall = (q, k, o, gap) => {
    const s = against(q, k, gap);
    return s ? add(k, s.x, s.z, s.n, o) : null;
  };
  const loose = (q, k, o, m = 4) => {
    for (let t = 0; t < 16; t++) {
      const x = q.x0 + 2 + Math.floor(r() * (q.x1 - q.x0 - 4)), z = q.z0 + 2 + Math.floor(r() * (q.z1 - q.z0 - 4));
      if (!ok(x - m, z - m, x + m, z + m)) continue;
      take(x - 2, z - 2, x + 2, z + 2);
      return add(k, x * PX, z * PX, r() * 4, o);
    }
    return null;
  };
  const put = (p, list, k, slot, extra) => {
    (p.loot = p.loot || []).push({ u: p.id + ":" + p.loot.length, k, s: slot, ...extra });
  };
  const any = () => {
    const t = weighted(r, LOOT.tiers);
    return r.pick(TIER[t]);
  };
  const things = (p, chance, pool) => {
    const f = F[p.k], slots = [];
    if (f.drawers) f.drawers.at.forEach((_, i) => slots.push("d" + i));
    if (f.doors && f.shelves || f.flaps || f.openShelf) f.shelves.forEach((_, i) => slots.push("s" + i));
    if (f.top && !f.doors) f.top.forEach((_, i) => slots.push("t" + i));
    for (const s of slots) if (r() < chance * diff.loot * (s[0] === "t" ? 0.35 : 1) / Math.sqrt(slots.length)) put(p, 0, pool ? r.pick(pool) : any(), s, {});
    return p;
  };
  const deco = (q, k, n, p) => {
    for (let i = 0; i < n; i++) if (r() < p) wall(q, k);
  };
  const rooms = b.rooms.filter((q) => !q.hall && Math.min(q.x1 - q.x0, q.z1 - q.z0) >= 10), small = rooms.filter((q) => q.big < 900), shuffle = (L) => {
    for (let i = L.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [L[i], L[j]] = [L[j], L[i]];
    }
    return L;
  };
  shuffle(small);
  const nextRoom = () => {
    while (small.length) {
      const q = small.pop();
      if (!q.use && !(q.x0 < 150 && q.x1 > 90 && q.z0 < 150 && q.z1 > 90 && !b.bx && !b.bz)) return q;
    }
    return null;
  };
  const ROOM2 = {
    break: (q) => {
      q.use = "break";
      if (r() < 0.75) {
        const v = wall(q, "vending", {}, 0.05);
        if (v) {
          v.stock = [];
          const n = r() < 0.72 ? r.int(1, 3) : 0;
          for (let i = 0; i < n; i++) v.stock.push(r.pick(SNACKS));
          v.power = r() < 0.8;
        }
      }
      if (r() < 0.6) {
        const c = wall(q, r() < 0.72 ? "cooler" : "fountain", {}, 0.03);
        if (c) c.left = r() < 0.22 ? 0 : 0.15 + 0.85 * r();
      }
      for (let i = r.int(0, 3); i-- > 0; ) loose(q, "chair");
      const d = wall(q, "desk");
      if (d) things(d, 0.5, [...FOOD, "coin", "water"]);
      if (r() < 0.5) wall(q, "bin");
      wall(q, "clock");
    },
    supply: (q) => {
      q.use = "supply";
      const n = r.int(1, 3);
      for (let i = 0; i < n; i++) {
        const s = wall(q, "shelf");
        if (s) things(s, 0.55);
      }
      for (let i = r.int(1, 4); i-- > 0; ) {
        const s = wall(q, "box", {}, 0.05);
        if (s) things(s, 0.5);
      }
      if (r() < 0.45) {
        const s = wall(q, "locker");
        if (s) things(s, 0.6, [...FOOD, ...TOOLS, "water", "water", "almond", "satchel"]);
      }
    },
    maint: (q) => {
      q.use = "maint";
      wall(q, "panel");
      if (r() < 0.8) wall(q, "panel");
      wall(q, "vent");
      const s = wall(q, r() < 0.5 ? "locker" : "shelf");
      if (s) things(s, 0.5, [...TOOLS, "water", "bar", "jug"]);
      if (r() < 0.6) loose(q, "wires", { hole: 1 });
      if (r() < 0.4) loose(q, "sign");
    },
    office: (q) => {
      q.use = "office";
      for (let i = r.int(1, 3); i-- > 0; ) {
        const d = wall(q, "desk");
        if (d) {
          things(d, 0.42, ["pencil", "notebook", "coin", "torch", "bar", "note", "chalk", "battery", "map", "compass"]);
          if (r() < 0.35) add("phone", d.x, d.z, d.r, { on: d.id, y: 0.752, dx: -0.4, dz: 0 });
        }
      }
      for (let i = r.int(1, 3); i-- > 0; ) {
        const s = wall(q, "cabinet");
        if (s) things(s, 0.3, ["note", "note", "pencil", "notebook", "coin", "bar", "map"]);
      }
      for (let i = r.int(1, 3); i-- > 0; ) loose(q, "chair");
      if (r() < 0.6) loose(q, "papers", {}, 2);
      wall(q, "clock");
      if (r() < 0.5) wall(q, "bin");
    },
    rest: (q) => {
      q.use = "rest";
      const s = r() < 0.5 ? wall(q, "couch", {}, 0.04) : wall(q, "mattress", {}, 0.05);
      if (s && r() < 0.6) {
        const c = wall(q, "box", {}, 0.05);
        if (c) things(c, 0.45);
      }
      if (r() < 0.35) loose(q, "papers", {}, 2);
      if (r() < 0.6 && s) floorItem(q, r.pick(["note", "note", "water", "glow", "torch"]));
    },
    camp: (q) => {
      q.use = "camp";
      const s = wall(q, "mattress", {}, 0.05);
      for (let i = r.int(1, 2); i-- > 0; ) {
        const c = wall(q, "box", {}, 0.05);
        if (c) things(c, 0.5);
      }
      floorItem(q, "note");
      if (r() < 0.25) floorItem(q, r() < 0.3 ? "pack" : "satchel");
      mark(q, "tally");
      mark(q, r.pick(["words", "arrow"]));
      if (r() < 0.6) loose(q, "papers", {}, 2);
    },
    odd: (q) => {
      q.use = "odd";
      const v = r();
      if (v < 0.3) {
        const cx = (q.x0 + q.x1) / 2, cz = (q.z0 + q.z1) / 2, n = r.int(5, 9);
        for (let i = 0; i < n; i++) {
          const a = i / n * 6.283, x = Math.round(cx + Math.cos(a) * 6.5), z = Math.round(cz + Math.sin(a) * 6.5);
          if (ok(x - 1, z - 1, x + 2, z + 2)) {
            take(x - 1, z - 1, x + 2, z + 2);
            add("chair", x * PX, z * PX, (Math.atan2(-Math.cos(a), -Math.sin(a)) / (Math.PI / 2) + 4) % 4);
          }
        }
      } else if (v < 0.5) {
        const s = wall(q, "chair", {}, 0.12);
        if (s) s.r = (s.r + 2) % 4;
      } else if (v < 0.7) {
        for (let i = r.int(3, 6); i-- > 0; ) wall(q, "clock");
      } else if (v < 0.85) loose(q, "phone", { ring: 1 }, 3);
      else for (let i = r.int(4, 7); i-- > 0; ) loose(q, "sign", {}, 3);
    }
  };
  const floorItem = (q, k) => {
    for (let t = 0; t < 20; t++) {
      const x = q.x0 + 1 + Math.floor(r() * (q.x1 - q.x0 - 2)), z = q.z0 + 1 + Math.floor(r() * (q.z1 - q.z0 - 2));
      if (!ok(x, z, x + 1, z + 1)) continue;
      const p = add("spot", x * PX + 0.1, z * PX + 0.1, 0);
      put(p, 0, k, "f", { a: r() * 6.28 });
      return p;
    }
  };
  const mark = (q, kind) => {
    const s = against(q, "vent", 0, 12);
    if (s) b.decals.push({ x: s.x, z: s.z, n: s.n, y: 1.25 + 0.45 * r(), k: kind, v: Math.floor(r() * 64), s: 0.7 + 0.5 * r(), a: (r() - 0.5) * 0.16 });
  };
  const must = guarded(b.seed, b.bx, b.bz, diff.guard), near = Math.abs(b.bx) + Math.abs(b.bz) === 0;
  if (must) {
    const q = nextRoom() || shuffle(rooms.filter((q2) => !q2.use && (b.bx || b.bz)))[0] || rooms.find((q2) => !q2.use);
    if (q) {
      ROOM2.supply(q);
      q.must = 1;
      const spots = P.filter((p) => p.loot || F[p.k].shelves);
      let s = P.find((p) => p.k === "shelf") || P.find((p) => p.k === "box") || wall(q, "shelf") || wall(q, "box");
      if (s) for (const [i, k] of ["water", r.pick(FOOD), "water", r.pick(FOOD)].entries()) {
        if (i > 1 && r() > 0.5 * diff.loot) continue;
        const free = F[s.k].shelves.map((_, j) => "s" + j).filter((j) => !(s.loot || []).some((l) => l.s === j));
        s.keep = 1;
        if (free.length) put(s, 0, k, r.pick(free), { keep: 1 });
        else {
          const o = floorItem(q, k);
          if (o) o.keep = 1;
        }
      }
      else for (const k of ["water", r.pick(FOOD)]) {
        const o = floorItem(q, k);
        if (o) o.keep = 1;
      }
    }
  }
  const odds = b.st === "office" ? { office: 3.2, break: 1, supply: 0.3, rest: 0.4, odd: 0.4, maint: 0.4, camp: 0 } : { office: 0.24, break: 0.3, supply: near ? 0 : 0.14, rest: 0.34, odd: 0.18, maint: 0.24, camp: 0.13 };
  for (const k in odds) {
    let n = odds[k];
    while (n > 0) {
      if (r() < n) {
        const q = nextRoom();
        if (q) ROOM2[k](q);
      }
      n -= 1;
    }
  }
  if (r() < 0.055) {
    const L = P.filter((p) => F[p.k] && (F[p.k].drawers || F[p.k].flaps || F[p.k].doors && F[p.k].shelves));
    if (L.length) {
      const p = r.pick(L), f = F[p.k], n = f.drawers ? f.drawers.at.length : f.shelves.length, s = (f.drawers ? "d" : "s") + r.int(0, n - 1);
      if (!(p.loot || []).some((l) => l.s === s)) put(p, 0, "watch", s, {});
    }
  }
  rooms.forEach((q) => {
    if (q.use) return;
    const v = r();
    if (v < 0.03) loose(q, "chair");
    else if (v < 0.045) wall(q, "cabinet");
    else if (v < 0.058) wall(q, "box", {}, 0.05);
    else if (v < 0.066) loose(q, "papers", {}, 2);
    else if (v < 0.074) loose(q, "sign", {}, 3);
    else if (v < 0.079) floorItem(q, r.pick(["coin", "chalk", "pencil", "note", "bar"]));
  });
  P.forEach((p) => {
    if (!p.loot && (p.k === "cabinet" || p.k === "box") && r() < 0.25) things(p, 0.3);
  });
  b.rooms.forEach((q) => {
    if (r() < 0.13) wall(q, "outlet");
    if (r() < 0.035) wall(q, "vent");
    if (r() < 0.018 && !q.use) wall(q, "panel");
    if (r() < 0.05) mark(q, r.pick(["number", "number", "arrow", "words", "cross", "tally"]));
    if (r() < 0.1) mark(q, "tear");
    if (!b.hall && r() < 0.012 && q.big > 150) {
      const l = b.lamps.find((l2) => b.R[l2.z * BL + l2.x] === q.n);
      if (l) add("exit", l.x * PX, (l.z + 5) * PX, r.int(0, 3), { y: H - 5e-3 });
    }
  });
  const lampAt = (x, z) => b.lamps.some((l) => Math.abs(l.x * PX - x) < 1 && Math.abs((l.z + 1.5) * PX - z) < 0.7), dens = b.hall ? 0 : b.dark ? 26 : 11;
  for (let i = 0; i < dens; i++) {
    const x = r.int(1, 79) * 0.6 - 0.3, z = r.int(1, 79) * 0.6 - 0.3, X = Math.floor(x / PX), Z3 = Math.floor(z / PX);
    let c = true;
    for (let a = -2; a <= 2 && c; a++) for (let d = -2; d <= 2; d++) if (px(X + a, Z3 + d) !== OPEN) {
      c = false;
      break;
    }
    if (!c || lampAt(x, z)) continue;
    b.holes.push({ x, z, v: r.int(0, 99) });
    if (r() < 0.4 && ok(X - 1, Z3 - 1, X + 2, Z3 + 2)) add("tile_bad", x + 0.1, z - 0.08, r() * 4);
    if (r() < 0.3) add("wires", x, z, r() * 4);
  }
  if (b.hall) {
    for (const s of b.hall.spots) {
      const p = add(s.rich ? "shelf" : "box", s.x, s.z + 0.1, s.r, { y: s.y });
      things(p, s.rich ? 1.6 : 1);
      if (s.rich) {
        const c = add("couch", s.x + (s.x < 24 ? 1.35 : -1.35), s.z + 0.25, 0, { y: s.y });
        c.v = 1;
      }
    }
    const h = b.hall.house;
    if (h) {
      const A = { x0: h.X + 1, z0: h.Z + 1, x1: h.split, z1: h.Z + h.d - 1 }, B = { x0: h.split + 1, z0: h.Z + 1, x1: h.X + h.w - 1, z1: h.Z + h.d - 1 }, big = A.x1 - A.x0 > B.x1 - B.x0 ? A : B, sm3 = big === A ? B : A;
      take(h.split - 5, h.Z + 19, h.split + 6, h.Z + 26);
      take(h.door - 1, h.Z - 6, h.door + 6, h.Z + 6);
      take(h.door - 1, h.Z + h.d - 6, h.door + 6, h.Z + h.d + 6);
      wall(big, "couch", {}, 0.04);
      const d = wall(big, "desk");
      if (d) things(d, 0.8, ["note", "coin", "bar", "map", "pencil", "cookies"]);
      const s = wall(big, "shelf");
      if (s) things(s, 1.3);
      wall(big, "clock");
      loose(big, "chair");
      loose(big, "chair");
      wall(sm3, "mattress", {}, 0.05);
      const c = wall(sm3, "cabinet");
      if (c) things(c, 0.8);
      const x = wall(sm3, "box", {}, 0.05);
      if (x) things(x, 1.2);
      if (r() < 0.5) floorItem(sm3, "note");
      if (r() < 0.4) {
        const t = d || s;
        if (t && t.k === "desk") add("phone", t.x, t.z, t.r, { on: t.id, y: 0.752, dx: -0.4, dz: 0, ring: r() < 0.5 ? 1 : 0 });
      }
    }
  }
  b.doors.forEach((d) => {
    if (d.w === 5 && d.th === 1 && r() < (b.st === "office" ? 0.4 : 0.07)) add("door", d.x * PX, d.z * PX, d.az ? 1 : 0, { open: r() < 0.7 ? 0.25 + 1.5 * r() : 0, side: r() < 0.5 ? 1 : -1 });
  });
  const few = (s, n) => hash(b.seed, b.bx * 977 + b.bz, n, s) / 4294967296;
  P.forEach((p, i) => {
    if (p.stock) p.stock = p.stock.filter((_, j) => few(41 + j, i) < 0.5);
    if (p.keep) return;
    if (p.k === "shelf" && few(31, i) < 0.62) {
      p.cut = 1;
      return;
    }
    if (p.loot) {
      p.loot = p.loot.filter((l, j) => l.keep || !ITEMS[l.k].eat || few(51 + j, i) > 0.55);
      if (p.k === "spot" && !p.loot.length) p.cut = 1;
    }
  });
  b.props = P.filter((p) => !p.cut);
  if (b.way) {
    b.decals = b.decals.filter((d) => !inWay(d.x, d.z, 0.3));
    b.holes = b.holes.filter((d) => !inWay(d.x, d.z, 0.3));
    wayThings(b, add, put);
    b.props = P.filter((p) => !p.cut);
  }
  wayArrows(b, b.seed);
  P.forEach((p) => {
    if (p.on) {
      const t = P.find((q) => q.id === p.on), a = t.r * Math.PI / 2;
      p.x = t.x + Math.cos(a) * p.dx + Math.sin(a) * p.dz;
      p.z = t.z - Math.sin(a) * p.dx + Math.cos(a) * p.dz;
    }
    (p.loot || []).forEach((l) => {
      if (l.k === "note" && l.n == null) l.n = Math.floor(r() * NOTES.length);
      if (l.k === "coin") l.c = r.int(1, 4);
      if (l.k === "glow") l.c = r.int(1, 3);
      if (l.k === "torch") l.q = Math.round((0.25 + 0.7 * r()) * 100) / 100;
      if (l.k === "map") {
        l.n = r.int(0, 2);
        l.m = [Math.round(b.bx * 48 + p.x), Math.round(b.bz * 48 + p.z)];
      }
      if (ITEMS[l.k].drink && r() < 0.3) l.q = Math.round((0.3 + 0.6 * r()) * 100) / 100;
      if (ITEMS[l.k].spoils) l.f = 1;
    });
  });
}

// src/world/pool.js
var CELL2 = 80;
var TW = 3;
var CM = 0.05;
var COLR = 0.4456;
var isPool = (bz) => bz >= POOLB && bz < HILB;
var DEEP = 25;
var inside2 = (P, x, z) => {
  let o = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > z !== P[j][1] > z && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) o = !o;
  return o;
};
function basin(poly, deep, sd, base) {
  const X = poly.map((p) => p[0]), Z3 = poly.map((p) => p[1]), e = [Math.min(...Z3), Math.max(...X), Math.max(...Z3), Math.min(...X)][sd], v = sd === 0 ? (x, z) => z - e : sd === 1 ? (x, z) => e - x : sd === 2 ? (x, z) => e - z : (x, z) => x - e, n = Math.round((deep - base) / 5) - 1, cut = [], d = [];
  for (let i = 0; i < n; i++) {
    cut.push(0.62 + i * 0.42);
    d.push(base + 5 * (i + 1));
  }
  d.push(deep);
  const at2 = (q) => {
    let i = 0;
    while (i < n && q >= cut[i]) i++;
    return d[i];
  };
  return { poly, deep, sd, base, cut, d, v, at: at2, e, x0: Math.min(...X), x1: Math.max(...X), z0: Math.min(...Z3), z1: Math.max(...Z3) };
}
var mid2 = (gx, gz) => (gx % 3 + 3) % 3 === 1 && (gz % 3 + 3) % 3 === 1;
function outsideAt(seed, gx, gz) {
  if (mid2(gx, gz) || gz <= POOLB * 3) return false;
  const h = hash(seed, gx, gz, 3730);
  for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) if ((a || b) && !mid2(gx + a, gz + b)) {
    const q = hash(seed, gx + a, gz + b, 3730);
    if (q < h || q === h && (b < 0 || !b && a < 0)) return false;
  }
  return true;
}
var DX = [0, 1, 0, -1];
var DZ = [-1, 0, 1, 0];
function hallKind(seed, gx, gz) {
  if (outsideAt(seed, gx, gz)) return { kind: "out", S: -1 };
  const bx = Math.floor(gx / 3), bz = Math.floor(gz / 3), h = hash(seed, gx, gz, 3704), k = hash(seed, gx, gz, 3702) % 1e3 / 1e3, w = [0, 1, 2, 3].filter((d) => outsideAt(seed, gx + DX[d], gz + DZ[d])), S = w.length ? w[0] : -1;
  if (mid2(gx, gz) && hash(seed, bx >> 1, bz >> 1, 3703) % 4 === (bx & 1) + 2 * (bz & 1)) return { kind: "exit", S };
  if (w.length === 1 && h % 7 < 3) return { kind: "canal", S };
  if (w.length === 1 && h % 7 < 5) return { kind: "arcade", S };
  return { kind: k < 0.36 ? "big" : k < 0.52 ? "flood" : k < 0.7 ? "cols" : k < 0.82 ? "play" : k < 0.88 ? "steps" : "spiral", S };
}
var LONG = /* @__PURE__ */ new Set(["canal", "arcade"]);
var SPAN = CELL2 - TW;
var INW = 30;
function gateOf(seed, gx, gz, s) {
  const A = hallKind(seed, gx, gz), B = hallKind(seed, s ? gx : gx - 1, s ? gz - 1 : gz);
  if (A.kind === "out") return { out: 1, open: [], hall: B };
  if (B.kind === "out") return { out: 2, open: [], hall: A };
  if (s && gz === POOLB * 3) return { out: 0, open: [] };
  const across = (q) => LONG.has(q.kind) && q.S % 2 === 0 !== !!s ? q.S === 0 || q.S === 3 ? 1 : 2 : 0, a = across(A), b = across(B);
  if (a || b) return { out: 0, open: a && b && a !== b ? [[33, 44]] : (a || b) === 1 ? [[10, 20], [46, 66]] : [[SPAN - 66, SPAN - 46], [SPAN - 20, SPAN - 10]] };
  const v = hash(seed, gx, gz, 3710 + s) % 1e3 / 1e3, h = hash(seed, gx, gz, 3704), open = [];
  if (v < 0.64) {
    const n = 1 + (h >>> 3 + s) % 3, w = [22, 18, 14][n - 1], gap = (SPAN - n * w) / (n + 1);
    for (let k = 0; k < n; k++) {
      const p = Math.round(gap + k * (w + gap));
      open.push([p, p + w]);
    }
  } else {
    const w = (SPAN - 16 - 12) / 4;
    for (let k = 0; k < 4; k++) open.push([8 + Math.round(k * (w + 4)), 8 + Math.round(k * (w + 4) + w)]);
  }
  return { out: 0, open };
}
var ROUND = 1.45;
var plans2 = /* @__PURE__ */ new Map();
function poolPlan(seed, bx, bz) {
  const key = seed + ":" + bx + ":" + bz;
  if (plans2.has(key)) return plans2.get(key);
  const P = { bx, bz, cells: [], gates: [], cols: [], exit: null, wins: [], spiral: [], doors: [], stairs: [] };
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
    const gx = bx * 3 + i, gz = bz * 3 + j, x0 = i * CELL2 + TW, z0 = j * CELL2 + TW, x1 = (i + 1) * CELL2, z1 = (j + 1) * CELL2, h = hash(seed, gx, gz, 3704), { kind, S } = hallKind(seed, gx, gz), r = rand(seed, gx, gz, 3705);
    const c = { n: j * 3 + i, gx, gz, i, j, x0, z0, x1, z1, kind, S, h, base: kind === "flood" ? 5 : 0, pools: [], sky: [], areas: [] };
    P.cells.push(c);
    for (const s of [0, 1]) {
      const g = gateOf(seed, gx, gz, s), a0 = s ? x0 : z0;
      P.gates.push({ s, line: s ? z0 - TW : x0 - TW, a0, open: g.open.map((q) => [q[0] + a0, q[1] + a0]), out: g.out, cell: c });
      if (g.out) windows(P, g.hall.kind, hash(seed, gx, gz, 3712 + s), s, s ? z0 - TW : x0 - TW, a0, g.out === 1 ? 0 : 1);
    }
    if (kind === "out") continue;
    const X0 = x0 * PX, Z0 = z0 * PX, X1 = x1 * PX, Z1 = z1 * PX, mx = (X0 + X1) / 2, mz = (Z0 + Z1) / 2, sd = (h >>> 5) % 4, L = SPAN * PX / 2;
    c.sd = sd;
    c.slide = kind === "big" && h % 5 < 2;
    const curve = (cx, cz, hx, hz, wave, bay) => {
      const o = [], a1 = r() * 6.28, a2 = r() * 6.28, pw = 2.5 + r() * 1.3, N = 64, ba = [-Math.PI / 2, 0, Math.PI / 2, Math.PI][(sd + 1) % 4] + (r() - 0.5) * 0.5;
      for (let q = 0; q < N; q++) {
        const a = q / N * 6.28318, C = Math.cos(a), E = Math.sin(a);
        let R2 = 1 / Math.pow(Math.pow(Math.abs(C), pw) + Math.pow(Math.abs(E), pw), 1 / pw);
        R2 *= 1 - wave * (0.5 + 0.5 * Math.sin(2 * a + a1)) - wave * 0.7 * (0.5 + 0.5 * Math.sin(3 * a + a2));
        if (bay) {
          const d = Math.atan2(Math.sin(a - ba), Math.cos(a - ba));
          R2 *= 1 - bay * Math.exp(-d * d / 0.16);
        }
        o.push([cx + C * R2 * hx, cz + E * R2 * hz]);
      }
      if (bay) {
        const R2 = 1 - bay;
        c.bay = [cx + Math.cos(ba) * hx * (R2 + 0.19), cz + Math.sin(ba) * hz * (R2 + 0.19)];
      }
      return o;
    }, ring2 = (cx, cz, R2, n = 64) => {
      const o = [];
      for (let q = 0; q < n; q++) o.push([cx + Math.cos(q / n * 6.28318) * R2, cz + Math.sin(q / n * 6.28318) * R2]);
      return o;
    };
    const box = (a, b, d, e, q) => {
      const o = [];
      for (const [cx, cz, t] of [[d - q, b + q, -Math.PI / 2], [d - q, e - q, 0], [a + q, e - q, Math.PI / 2], [a + q, b + q, Math.PI]]) for (let k = 0; k <= 6; k++) o.push([cx + Math.cos(t + k / 12 * Math.PI) * q, cz + Math.sin(t + k / 12 * Math.PI) * q]);
      return o;
    };
    if ((h >>> 9) % 9 && !LONG.has(kind) && kind !== "spiral") c.sky.push([8.4, 8.4]);
    if (kind === "big") {
      const m = c.slide ? 2.35 : 1.5 + r() * 0.8, bay = !c.slide && r() < 0.62 ? 0.42 : 0;
      c.pools.push(basin(curve(mx, mz, L - m, L - m, 0.05, bay), DEEP, sd, 0));
      if (bay) P.cols.push(c.bay);
    } else if (kind === "cols") {
      c.pools.push(basin(curve(mx, mz, L - 1.6, L - 1.6, 0.1, 0), DEEP, sd, 0));
      for (const [a, b] of [[2.2, 2.2], [14.6, 2.2], [2.2, 14.6], [14.6, 14.6], [8.4, 4.5], [4.5, 8.4], [12.3, 8.4], [8.4, 12.3]]) if (r() < 0.92) P.cols.push([X0 - 0.6 + a, Z0 - 0.6 + b]);
    } else if (kind === "flood") {
      if (h % 3) c.pools.push(basin(curve(mx, mz, L - 3.4, L - 3.4, 0.08, 0), DEEP + 5, sd, 5));
      if (h % 2) for (const a of [2.6, 14.2]) for (const b of [2.6, 14.2]) P.cols.push([X0 - 0.6 + a, Z0 - 0.6 + b]);
    } else if (kind === "steps" || kind === "spiral") {
      const n = kind === "steps" ? 5 : 4;
      for (let q = 0; q < n; q++) {
        const b = basin(ring2(mx, mz, (n === 5 ? 6 : 6.2) - q * (n === 5 ? 0.62 : 0.55)), 5 * (q + 1), 0, 5 * q);
        b.cut = [];
        b.d = [5 * (q + 1)];
        c.pools.push(b);
      }
      c.nest = true;
      if (n === 4) P.spiral.push({ x: mx, z: mz, r: SPIRAL.r0, k: (h >>> 7) % 4, a0: (h >>> 7) % 4 * Math.PI / 2 - (SPIRAL.n - 1) * SPIRAL.turn - SPIRAL.land * 0.72, c });
    } else if (kind === "play") c.pools.push(basin(curve(mx + 3.2, mz, 3.3, 5.6, 0.06, 0), 15, 3, 0));
    if (LONG.has(kind)) {
      const low = S === 0 || S === 3, tf = (u, v) => S === 0 ? [X0 + u, Z0 + v] : S === 2 ? [X0 + u, Z1 - v] : S === 3 ? [X0 + v, Z0 + u] : [X1 - v, Z0 + u], R4 = (u0, v0, u1, v1, q) => {
        const a = tf(u0, v0), b = tf(u1, v1);
        return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), q];
      }, w = INW * PX, far = 2 * L, line = low ? (S === 0 ? z0 : x0) + INW : (S === 2 ? z1 : x1) - INW - TW, a0 = S % 2 ? z0 : x0, e = h & 16 ? 5 : SPAN - 19;
      c.tf = tf;
      P.gates.push({ s: S % 2 ? 0 : 1, line, a0, open: [[a0 + e, a0 + e + 14]], out: 0, cell: c, inner: 1 });
      c.areas.push(R4(0, 0, far, w, 1.2), R4(0, w + 0.6, far, far, ROUND));
      const end = h & 16 ? S % 2 ? 2 : 1 : S % 2 ? 0 : 3;
      if (kind === "canal") c.pools.push(basin(box(...R4(0.9, 1.9, far - 0.9, 4.1, 0.35)), 15, end, 0));
      else c.pools.push(basin(box(...R4(0.8, 0.95, far - 0.8, w - 0.55, 0.5)), DEEP, end, 0));
      const m = tf(L, w + 0.6 + (far - w - 0.6) / 2);
      c.pools.push(basin(ring2(m[0], m[1], 2.7), 15, (S + 2) % 4, 0));
      c.sky.push([m[0] - X0 + 0.6, m[1] - Z0 + 0.6]);
    } else c.areas.push([X0, Z0, X1, Z1, ROUND]);
  }
  const G = (gx, gz, s) => {
    const g = gateOf(seed, gx, gz, s);
    return g.open.map((q) => [q[0] * PX, q[1] * PX]);
  };
  for (const c of P.cells) {
    if (c.kind === "out") continue;
    const X0 = c.x0 * PX, Z0 = c.z0 * PX, side = [G(c.gx, c.gz, 1), G(c.gx + 1, c.gz, 0), G(c.gx, c.gz + 1, 1), G(c.gx, c.gz, 0)], inn = P.gates.find((g) => g.cell === c && g.inner);
    c.areas = c.areas.map(([x0, z0, x1, z1, R2], ai) => {
      const wall = [z0, x1, z1, x0], outer = [Math.abs(z0 - Z0) < 0.01, Math.abs(x1 - c.x1 * PX) < 0.01, Math.abs(z1 - c.z1 * PX) < 0.01, Math.abs(x0 - X0) < 0.01], hits = (sd, at2) => {
        const L = outer[sd] ? side[sd] : inn.open.map((q) => [(q[0] - inn.a0) * PX, (q[1] - inn.a0) * PX]), p = at2 - (sd % 2 ? Z0 : X0);
        return L.some((q) => p > q[0] - R2 && p < q[1] + R2);
      };
      const cs = [[x1, z0, 0, 1], [x1, z1, 2, 1], [x0, z1, 2, 3], [x0, z0, 0, 3]].map(([x, z, a, b]) => hits(a, x) || hits(b, z) ? 0 : R2);
      return { x0, z0, x1, z1, cs };
    });
  }
  P.solid = (x, z) => {
    for (const c of P.cells) for (const q of c.areas) {
      if (x < q.x0 || x > q.x1 || z < q.z0 || z > q.z1) continue;
      const [a, b, d, e] = q.cs, R2 = Math.max(a, b, d, e);
      if (!R2) continue;
      const k = x > q.x1 - a && z < q.z0 + a && a ? [q.x1 - a, q.z0 + a, a] : b && x > q.x1 - b && z > q.z1 - b ? [q.x1 - b, q.z1 - b, b] : d && x < q.x0 + d && z > q.z1 - d ? [q.x0 + d, q.z1 - d, d] : e && x < q.x0 + e && z < q.z0 + e ? [q.x0 + e, q.z0 + e, e] : null;
      if (k && Math.hypot(x - k[0], z - k[1]) > k[2] + 0.02) return true;
    }
    return false;
  };
  P.low = (x, z) => {
    const i = Math.floor(x / PX / CELL2), j = Math.floor(z / PX / CELL2), c = P.cells[j * 3 + i];
    if (!c || x < c.x0 * PX || z < c.z0 * PX) return 0;
    let d = c.base;
    for (const b of c.pools) if (x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 && inside2(b.poly, x, z)) d = b.at(b.v(x, z));
    return d;
  };
  const tone = (h) => (h >>> 13) % 6;
  for (const c of P.cells) {
    const W0 = c.x0 * PX, Z0 = c.z0 * PX, mz = (c.z0 + c.z1) / 2 * PX, h = c.h, q = rand(seed, c.gx, c.gz, 3760), ajar = () => q() < 0.3 ? 0.25 + q() * 1.1 : 0, D = (x, z, r, y, t = 0, open = 0) => P.doors.push({ x, z, r, y, tone: (tone(h) + t) % 6, open });
    if (c.kind === "play") {
      if (h % 3 === 0) {
        P.stairs.push({ x: W0 + 2.2, z: Z0 + 3, w: 1.6, n: 7, run: 0.34, rise: 0.25, top: 2.3 });
        D(W0 + 3, Z0 + 3 + 7 * 0.34 + 1, 0, 1.75, 0, ajar());
      } else if (h % 3 === 1) {
        if (h % 2) D(W0 + 4.2, mz, q.int(0, 3), 0.155, 0, ajar());
      } else {
        const n = 2 + q.int(0, 2);
        for (let i = 0; i < n; i++) D(W0 + 3 + i % 2 * 1.5, mz + (i - (n - 1) / 2) * 2.7, q.int(0, 3), 0, i, ajar());
      }
    } else if (c.kind === "flood" && h % 4 === 0) for (let k = 0; k < 6; k++) {
      const x = W0 + 1.75 + q() * 0.5, z = Z0 + 4 + q() * 7.4;
      let ok = true;
      for (let a = 0; a < 8; a++) if (P.low(x + Math.cos(a * 0.785) * 1.35, z + Math.sin(a * 0.785) * 1.35) !== 5) ok = false;
      if (!ok || P.cols.some((e) => Math.hypot(e[0] - x, e[1] - z) < 1.9)) continue;
      D(x, z, q.int(0, 3), -5 * CM, 0, ajar());
      break;
    }
    else if (c.kind === "spiral") {
      const p = P.spiral.find((e) => e.c === c), dx = [1, 0, -1, 0][p.k], dz = [0, 1, 0, -1][p.k];
      p.door = [p.x + dx * (SPIRAL.hole - 0.13), p.z + dz * (SPIRAL.hole - 0.13), [3, 2, 1, 0][p.k]];
      D(...p.door, SPIRAL.y0 + (SPIRAL.n - 1) * SPIRAL.rise);
    }
  }
  const ce = P.cells[4];
  if (ce.kind === "exit") P.exit = { x: (ce.x0 + 24) * PX, z: (ce.z0 + 40) * PX, r: hash(seed, bx, bz, 3706) % 4 };
  plans2.set(key, P);
  if (plans2.size > 120) plans2.delete(plans2.keys().next().value);
  return P;
}
function windows(P, kind, h, s, line, a0, side) {
  const slit = kind === "canal" || kind !== "arcade" && h % 2;
  if (slit) for (let q = 0; q < 11; q++) P.wins.push({ s, line, u: a0 + 9 + q * 6 - 0.5, w: 2, side, y0: 0.32, y1: 3.42, arch: 0 });
  else for (let q = 0; q < 4; q++) P.wins.push({ s, line, u: a0 + 13.5 + q * 16.6667, w: 11, side, y0: 0.3, y1: 3.52, arch: 1 });
}
var SPIRAL = { r0: 1.28, r: 3.15, hole: 3.55, top: 7.6, n: 22, rise: 0.25, turn: 0.33, y0: -0.75, land: 1.75, slab: 0.27 };
function makePool(seed, bx, bz, LAMP2) {
  const P = poolPlan(seed, bx, bz), M = new Uint8Array(BL * BL).fill(OPEN), D = new Uint8Array(BL * BL), R2 = new Int16Array(BL * BL), r = rand(seed, bx, bz, 3720), f = (A, x0, z0, x1, z1, v) => {
    for (let z = Math.max(0, z0); z < Math.min(BL, z1); z++) for (let x = Math.max(0, x0); x < Math.min(BL, x1); x++) A[z * BL + x] = v;
  }, props = [], add = (k, x, z, rot, o) => {
    const p = { id: bx + "," + bz + "," + props.length, k, x: x * PX, z: z * PX, r: rot, v: Math.floor(r() * 1e3), ...o };
    props.push(p);
    return p;
  };
  for (const c of P.cells) f(R2, c.x0 - TW, c.z0 - TW, c.x1, c.z1, c.n);
  for (let z = 0; z < BL; z++) for (let x = 0; x < BL; x++) D[z * BL + x] = P.low((x + 0.5) * PX, (z + 0.5) * PX);
  for (const g of P.gates) {
    const w = (a, b, v) => g.s ? f(M, a, g.line, b, g.line + TW, v) : f(M, g.line, a, g.line + TW, b, v);
    w(g.a0 - TW, g.a0 + CELL2 - TW, WALL);
    for (const [a, b] of g.open) w(a, b, LINTEL);
  }
  for (const [x, z] of P.cols) for (let b = Math.floor((z - 0.5) / PX); b <= Math.floor((z + 0.5) / PX); b++) for (let a = Math.floor((x - 0.5) / PX); a <= Math.floor((x + 0.5) / PX); a++) if (Math.hypot((a + 0.5) * PX - x, (b + 0.5) * PX - z) < COLR - 0.02 && a >= 0 && b >= 0 && a < BL && b < BL) M[b * BL + a] = COL;
  const lamps2 = [];
  for (const c of P.cells) for (const [x, z] of c.sky) {
    const X = c.x0 - TW + x / PX, Z3 = c.z0 - TW + z / PX;
    lamps2.push({ x: X, z: Z3, s: LAMP2.on, w: 0.02, big: 27 });
    for (const [a, b] of [[-7, -7], [7, -7], [-7, 7], [7, 7]]) lamps2.push({ x: X + a, z: Z3 + b, s: LAMP2.on, w: 0.8, hid: 1 });
  }
  for (const c of P.cells) if (c.kind === "out") f(M, c.x0, c.z0, c.x1, c.z1, WALL);
  for (let z = 0; z < BL; z++) for (let x = 0; x < BL; x++) if (M[z * BL + x] === OPEN && P.solid((x + 0.5) * PX, (z + 0.5) * PX)) M[z * BL + x] = COL;
  for (const w of P.wins) {
    const a = Math.round(w.u - w.w / 2);
    if (w.s) f(D, a, w.line, a + w.w, w.line + TW, 40);
    else f(D, w.line, a, w.line + TW, a + w.w, 40);
  }
  for (const g of P.gates) if (g.out) for (let q = 0; q < 6; q++) {
    const u = g.a0 + (q + 0.5) * (CELL2 - TW) / 6, v = g.line + (g.out === 1 ? -4 : TW + 4);
    if (v > 1 && v < BL - 1) lamps2.push({ x: g.s ? u : v, z: g.s ? v : u, s: LAMP2.on, w: 0.62, hid: 1 });
  }
  for (const q of P.spiral) {
    const x = q.x / PX, z = q.z / PX;
    for (let k = 0; k < 6; k++) lamps2.push({ x: x + Math.cos(k * 1.047) * 12, z: z + Math.sin(k * 1.047) * 12, s: LAMP2.on, w: 0.5, hid: 1 });
    lamps2.push({ x, z, s: LAMP2.on, w: 0.02, big: 26, ghost: 1 });
    for (let b = Math.floor(z - 7); b <= z + 7; b++) for (let a = Math.floor(x - 7); a <= x + 7; a++) if (Math.hypot(a + 0.5 - x, b + 0.5 - z) * PX < q.r - 0.02) M[b * BL + a] = COL;
  }
  const loot = (p, k, slot, o) => {
    (p.loot = p.loot || []).push({ u: p.id + ":" + p.loot.length, k, s: slot, ...o });
  }, GOOD = ["water", "almond", "almond", "bar", "cookies", "fruit", "can_peaches", "crisps", "crackers", "chalk", "note", "coin"], cells2 = P.cells.filter((c) => c.kind !== "flood" && c.kind !== "out" && !(c.slide && c.sd === 1)), free = (x, z) => P.doors.every((d) => Math.hypot(d.x - x * PX, d.z - z * PX) > 1.75) && P.stairs.every((q) => x * PX < q.x - 0.5 || x * PX > q.x + q.w + 0.5 || z * PX < q.z - 0.5 || z * PX > q.z + q.n * q.run + q.top + 0.5) && P.cols.every((q) => Math.hypot(q[0] - x * PX, q[1] - z * PX) > 1.1) && [[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2]].every(([a, b]) => {
    const X = Math.floor(x + a), Z3 = Math.floor(z + b);
    return M[Z3 * BL + X] === OPEN && D[Z3 * BL + X] === 0;
  }), put = (k, dx, z0, zr, rot, o) => {
    if (!cells2.length) return null;
    for (let q = 0; q < 8; q++) {
      const c = r.pick(cells2), x = c.x0 + dx, z = c.z0 + z0 + r() * zr;
      if (free(x, z)) return add(k, x, z, rot, o);
    }
    return null;
  };
  for (let i = 0; i < 3; i++) if (r() < 0.55) {
    const p = put("spot", 3 + r() * 2, 4, 66, 0);
    if (p) loot(p, r.pick(GOOD), "f", { a: r() * 6.28 });
  }
  if (r() < 0.42) {
    const p = put("box", 3.5, 8, 50, 1);
    if (p) {
      loot(p, r.pick(GOOD), "s0", {});
      if (r() < 0.6) loot(p, r.pick(["water", "almond", "watch", "aid", "cookies"]), "s1", {});
    }
  }
  if (r() < 0.5) put("chair", 4, 6, 50, r() * 4);
  if (r() < 0.16) put("phone", 4, 20, 36, r() * 4, { ring: 1 });
  for (const p of props) for (const l of p.loot || []) {
    if (l.k === "coin") l.c = 2;
    if (l.k === "note") l.n = 0;
  }
  const VS = valveSpot(seed, bx, bz, P);
  if (VS) loot(add("spot", VS.x / PX, VS.z / PX, 0, { y: -VS.d * CM }), "valve", "f", { a: r() * 6.28 });
  for (const d of P.doors) add("pdoor", d.x / PX, d.z / PX, d.r, { y: d.y, tone: d.tone, open: d.open, side: -1 });
  const rooms = P.cells.map((c) => ({ n: c.n, x0: c.x0, z0: c.z0, x1: c.x1, z1: c.z1, big: 5900, links: 4, use: "pool" }));
  return { seed, bx, bz, st: "pool", M, R: R2, D, rooms, doors: [], dark: 0, lamps: lamps2, props, decals: [], holes: [], pool: 1 };
}

// src/world/hills.js
var isHills = (bz) => bz >= HILB;
var STEP = 192;
var RW = 2.7;
var EXSTEP = 288;
var FH = 2.7;
var OW = 16;
var WIN2 = 17;
var WIN0 = 18;
var WIN1 = 19;
var ODOOR = 20;
var PICK = 21;
var sm2 = (a, b, v) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
var q5 = (v) => Math.round(v * 20) / 20;
var phase = (seed) => [hash(seed, 9401, 1) / 4294967296 * 6.283, hash(seed, 9401, 2) / 4294967296 * 6.283];
var PS = null;
var PH = [0, 0];
var ph = (seed) => {
  if (PS !== seed) {
    PS = seed;
    PH = phase(seed);
  }
  return PH;
};
var roadX = (seed, i, z) => {
  const [a, b] = ph(seed);
  return i * STEP + 96 + 34 * Math.sin(z / 58 + i * 2.4 + a) + 9 * Math.sin(z / 21 + i * 1.7 + b);
};
var roadZ = (seed, j, x) => {
  const [a, b] = ph(seed);
  return j * STEP + 96 + 34 * Math.sin(x / 58 + j * 2.1 + b) + 9 * Math.sin(x / 21 + j * 1.3 + a);
};
function road(seed, x, z9, full2) {
  const z = z9 - HILZ, [pa, pb] = ph(seed);
  let best = 1e9, o = null;
  const i0 = Math.round((x - 96) / STEP), j0 = Math.round((z - 96) / STEP);
  for (let i = i0 - 1; i <= i0 + 1; i++) {
    const d = x - roadX(seed, i, z);
    if (Math.abs(d) > 130) continue;
    const s = 34 / 58 * Math.cos(z / 58 + i * 2.4 + pa) + 9 / 21 * Math.cos(z / 21 + i * 1.7 + pb), l = Math.sqrt(1 + s * s), e = Math.abs(d) / l;
    if (e < best) {
      best = e;
      if (full2) o = { d: e, v: 1, n: i, nx: -Math.sign(d) / l, nz: Math.sign(d) * s / l, tx: s / l, tz: 1 / l };
    }
  }
  for (let j = j0 - 1; j <= j0 + 1; j++) {
    const d = z - roadZ(seed, j, x);
    if (Math.abs(d) > 130) continue;
    const s = 34 / 58 * Math.cos(x / 58 + j * 2.1 + pb) + 9 / 21 * Math.cos(x / 21 + j * 1.3 + pa), l = Math.sqrt(1 + s * s), e = Math.abs(d) / l;
    if (e < best) {
      best = e;
      if (full2) o = { d: e, v: 0, n: j, nx: Math.sign(d) * s / l, nz: -Math.sign(d) / l, tx: 1 / l, tz: s / l };
    }
  }
  return full2 ? o : best;
}
function bare(seed, x, z) {
  const d = road(seed, x, z), u = vnoise(seed + 9411, x / 84, z / 84), a = vnoise(seed + 9412, x / 66, z / 66), b = vnoise(seed + 9413, x / 29, z / 29);
  return 6 * sm2(0.3, 0.95, u) + (15.5 * sm2(0.1, 0.95, a) + 2.2 * b) * sm2(3.4, 47, d);
}
var exits9 = /* @__PURE__ */ new Map();
function exitOf(seed, i, m) {
  const k = seed + ":" + i + ":" + m;
  let e = exits9.get(k);
  if (e) return e;
  let z = m * EXSTEP + (i & 1 ? 150 : 24) + 40, x;
  for (let q = 0; q < 8; q++) {
    x = roadX(seed, i, z) + 7.4;
    if (Math.min(road(seed, x, z + HILZ), road(seed, x, z + 3 + HILZ), road(seed, x, z - 3 + HILZ), road(seed, x - 1.5, z + HILZ)) > RW + 1.1 && Math.abs(z - roadZ(seed, Math.round((z - 96) / STEP), x)) > 14) break;
    z += 11;
  }
  e = { x: Math.round(x * 20) / 20, z: Math.round((z + HILZ) * 20) / 20, n: 3, i, m };
  exits9.set(k, e);
  return e;
}
function exitsNear(seed, x, z9, r) {
  const o = [], z = z9 - HILZ;
  for (let i = Math.floor((x - r - 150) / STEP); i <= Math.ceil((x + r) / STEP); i++) for (let m = Math.floor((z - r - 200) / EXSTEP); m <= Math.ceil((z + r) / EXSTEP); m++) {
    const e = exitOf(seed, i, m);
    if (Math.abs(e.x - x) < r && Math.abs(e.z - z9) < r && e.z > HILZ + 20) o.push(e);
  }
  return o;
}
var flat = (h, p, x, z) => {
  const dx = Math.max(0, Math.abs(x - p.x) - p.w), dz = Math.max(0, Math.abs(z - p.z) - p.d), d = Math.hypot(dx, dz);
  return d >= p.b ? h : h + (p.y - h) * (1 - sm2(0, p.b, d));
};
var HW = 45;
var HD = 40;
var plans3 = /* @__PURE__ */ new Map();
var sites = /* @__PURE__ */ new Map();
function siteOf(seed, bx, bz) {
  const k = seed + ":" + bx + ":" + bz;
  let L = sites.get(k);
  if (L) return L;
  L = [];
  if (isHills(bz)) {
    const r = rand(seed, bx, bz, 9420), X = bx * BLM, Z3 = bz * BLM, ex = exitsNear(seed, X + 24, Z3 + 24, 68), want = r() < 0.54 ? 1 : 0;
    if (want) {
      let best = null, bs = 1e9;
      for (let i = 0; i < 14; i++) {
        const cx = X + 12 + r() * 24, cz = Z3 + 12 + r() * 24, o = road(seed, cx, cz, 1);
        if (!o || o.d < 12 || ex.some((e) => Math.hypot(e.x - cx, e.z - cz) < 43)) continue;
        const n = Math.abs(o.nx) > Math.abs(o.nz) ? o.nx > 0 ? 1 : 3 : o.nz > 0 ? 0 : 2, y = bare(seed, cx, cz), t = Math.max(Math.abs(bare(seed, cx + 5, cz) - y), Math.abs(bare(seed, cx - 5, cz) - y), Math.abs(bare(seed, cx, cz + 5) - y), Math.abs(bare(seed, cx, cz - 5) - y)), s = t + r() * 1.5 + (o.d > 40 ? 0.6 : 0);
        if (s < bs) {
          bs = s;
          best = [cx, cz, n, y];
        }
      }
      if (best && bs < 3.4) {
        const [cx, cz, n, y] = best, w = n & 1 ? HD : HW, d = n & 1 ? HW : HD, x0 = Math.round((cx - X) / PX - w / 2), z0 = Math.round((cz - Z3) / PX - d / 2), H2 = { id: bx + "," + bz + ",h", bx, bz, k94: hash(seed, bx, bz, 9495) % 9 === 0 ? 1 : 0, n, x0, z0, w, d, y: q5(y), tone: Math.floor(r() * 5), roof: Math.floor(r() * 3), lit: r() < 0.3 ? 1 : 0, mir: r() < 0.5 ? 1 : 0, v: Math.floor(r() * 1e6) };
        H2.x = X + (x0 + w / 2) * PX;
        H2.z = Z3 + (z0 + d / 2) * PX;
        H2.pad = { x: H2.x, z: H2.z, w: w * PX / 2 + 1.4, d: d * PX / 2 + 1.4, y: H2.y, b: 12 };
        L.push(H2);
      }
    }
  }
  sites.set(k, L);
  if (sites.size > 3e3) sites.delete(sites.keys().next().value);
  return L;
}
var housesNear = (seed, x, z, r) => {
  const o = [];
  for (let b = Math.floor((z - r) / BLM); b <= Math.floor((z + r) / BLM); b++) for (let a = Math.floor((x - r) / BLM); a <= Math.floor((x + r) / BLM); a++) for (const h of siteOf(seed, a, b)) if (Math.abs(h.x - x) < r + 5 && Math.abs(h.z - z) < r + 5) o.push(h);
  return o;
};
var near9 = /* @__PURE__ */ new Map();
function padsOf(seed, bx, bz) {
  const k = seed + ":" + bx + ":" + bz;
  let L = near9.get(k);
  if (L) return L;
  L = [];
  for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) for (const h of siteOf(seed, bx + a, bz + b)) L.push(h.pad);
  for (const e of exitsNear(seed, bx * BLM + 24, bz * BLM + 24, 24 + 38)) L.push({ x: e.x - 1.2, z: e.z, w: 3.4, d: 2.6, y: 0, b: 30 });
  near9.set(k, L);
  if (near9.size > 1500) near9.delete(near9.keys().next().value);
  return L;
}
function land(seed, x, z) {
  let h = bare(seed, x, z);
  for (const p of padsOf(seed, Math.floor(x / BLM), Math.floor(z / BLM))) h = flat(h, p, x, z);
  return h;
}
var houseAt = (H2, lx, lz) => {
  const a = H2.n & 3, c = [1, 0, -1, 0][a], s = [0, 1, 0, -1][a];
  return [H2.x + lx * c + lz * s, H2.z - lx * s + lz * c];
};
var houseIn = (H2, x, z) => {
  const a = H2.n & 3, c = [1, 0, -1, 0][a], s = [0, 1, 0, -1][a], dx = x - H2.x, dz = z - H2.z;
  return [dx * c - dz * s, dx * s + dz * c];
};
var onPorch = (H2, x, z, e = 0) => {
  const [a, b] = houseIn(H2, x, z), u = (H2.mir ? -a : a) + 4.5, v = b - 4;
  return v > -0.2 && (u > 4.72 - e && u < 7.1 + e && v < 2.16 + e || u > 0.6 - e && u < 4.62 + e && v < 0.82 + e);
};
var inHouse2 = (H2, x, z, o = 0) => {
  const [u, v] = houseIn(H2, x, z);
  return Math.abs(u) < HW * PX / 2 + o && Math.abs(v) < HD * PX / 2 + o;
};
var HOLES = [{ s: 0, a: 4, b: 10, f: 2 }, { s: 0, a: 14, b: 20, f: 2 }, { s: 0, a: 27, b: 32, f: 9 }, { s: 0, a: 36, b: 41, f: 1 }, { s: 3, a: 24, b: 30, f: 2 }, { s: 3, a: 6, b: 12, f: 2 }, { s: 1, a: 5, b: 11, f: 2 }, { s: 1, a: 30, b: 35, f: 1 }, { s: 2, a: 7, b: 13, f: 2 }, { s: 2, a: 22, b: 27, f: 9 }, { s: 2, a: 35, b: 40, f: 1 }];
var KIND = { 2: WIN2, 0: WIN0, 1: WIN1, 9: ODOOR };
function spin(H2, u, v) {
  if (H2.mir) u = HW - 1 - u;
  switch (H2.n & 3) {
    case 0:
      return [H2.x0 + u, H2.z0 + v];
    case 2:
      return [H2.x0 + HW - 1 - u, H2.z0 + HD - 1 - v];
    case 1:
      return [H2.x0 + v, H2.z0 + HW - 1 - u];
    default:
      return [H2.x0 + HD - 1 - v, H2.z0 + u];
  }
}
var planAt = (H2, u, v) => houseAt(H2, ((H2.mir ? HW - u : u) - HW / 2) * PX, (v - HD / 2) * PX);
var doorAt = (H2, back) => {
  const h = HOLES.find((q) => q.f === 9 && q.s === (back ? 2 : 0)), [x, z] = planAt(H2, (h.a + h.b) / 2, back ? 0.5 : HD - 0.5);
  return { x, z, n: H2.n + (back ? 2 : 0) & 3 };
};
function hillPlan(seed, bx, bz) {
  const k = seed + ":" + bx + ":" + bz;
  let P = plans3.get(k);
  if (P) return P;
  const r = rand(seed, bx, bz, 9440), X = bx * BLM, Z3 = bz * BLM, houses = siteOf(seed, bx, bz), fences = [], trees = [], towers = [], signs = [], boxes = [], bushes = [];
  const exits = exitsNear(seed, X + 24, Z3 + 24, 24).filter((e) => e.x >= X && e.z >= Z3 && e.x < X + BLM && e.z < Z3 + BLM), ex9 = exitsNear(seed, X + 24, Z3 + 24, 50);
  const far = [], around = housesNear(seed, X + 24, Z3 + 24, 24 + 20);
  for (let i = Math.floor((X - 150) / STEP); i <= Math.ceil((X + 60) / STEP); i++) for (let j = Math.floor((Z3 - HILZ - 150) / STEP); j <= Math.ceil((Z3 - HILZ + 60) / STEP); j++) {
    let x = i * STEP + 96, z = j * STEP + 96;
    for (let q = 0; q < 24; q++) {
      x = x * 0.5 + 0.5 * roadX(seed, i, z);
      z = z * 0.5 + 0.5 * roadZ(seed, j, x);
    }
    for (const [a, b, n] of [[4.4, 5.2, 0], [-4.4, -5.2, 2]]) {
      const sx = x + a, sz = z + HILZ + b;
      if (sx > X - 9 && sz > Z3 - 9 && sx < X + BLM + 9 && sz < Z3 + BLM + 9 && road(seed, sx, sz) > RW + 0.35) (sx >= X && sz >= Z3 && sx < X + BLM && sz < Z3 + BLM ? signs : far).push({ x: sx, z: sz, n });
    }
  }
  const poles = [], rocks = [], weeds = [], pole = (i, k2) => {
    const z = k2 * 34 + 9, x = roadX(seed, i, z) - 4.9 - k2 % 3 * 0.25;
    return [x, z + HILZ];
  }, lost = (x, z) => road(seed, x, z) < RW + 0.5 || z < HILZ + 4 || [...signs, ...far].some((q) => Math.hypot(q.x - x, q.z - z) < 1.3) || exitsNear(seed, x, z, 8).some((e) => Math.hypot(e.x - x, e.z - z) < 2.5), line = [], posts = [...signs, ...far].map((q) => [q.x, q.z, 0.1]);
  for (let i = Math.floor((X - 190) / STEP); i <= Math.ceil((X + 90) / STEP); i++) for (let k2 = Math.floor((Z3 - HILZ - 60) / 34); k2 <= Math.ceil((Z3 - HILZ + 70) / 34); k2++) {
    const [x, z] = pole(i, k2), [nx, nz] = pole(i, k2 + 1);
    if (x < X - 14 || x > X + BLM + 14) continue;
    const bare2 = lost(x, z);
    let wire = !bare2 && !lost(nx, nz);
    if (wire) for (let q = 0; q <= 12 && wire; q++) {
      const a = x + (nx - x) * q / 12, b = z + (nz - z) * q / 12;
      if (housesNear(seed, a, b, 8).some((h) => inHouse2(h, a, b, 1.9))) wire = false;
    }
    if (!bare2) posts.push([x, z, 0.16]);
    if (wire) line.push([x, z, nx, nz]);
    if (x < X || z < Z3 || x >= X + BLM || z >= Z3 + BLM) continue;
    poles.push({ x, z, nx, nz, bare: bare2 ? 1 : 0, wire: wire ? 1 : 0, v: k2 & 3 });
  }
  for (const e of ex9) for (const q of [-0.58, 0.58]) posts.push([e.x, e.z + q, 0.12]);
  const offWire = (x, z, r3) => line.every(([a, b, c, d]) => {
    const ex = c - a, ez = d - b, t = Math.max(0, Math.min(1, ((x - a) * ex + (z - b) * ez) / (ex * ex + ez * ez)));
    return Math.hypot(a + ex * t - x, b + ez * t - z) > r3;
  }), offPost = (x, z, r3) => posts.every((q) => Math.hypot(q[0] - x, q[1] - z) > r3 + q[2]), offFence = (x, z, r3) => fences.every((f) => {
    const a = X + (f.x + 0.5) * PX, b = Z3 + (f.z + 0.5) * PX, l = f.n * PX, u = f.az ? z - b : x - a, v = f.az ? x - a : z - b;
    return Math.hypot(Math.max(0, -u, u - l), v) > r3;
  }), offHouse = (x, z, r3) => around.every((h) => {
    const [u, v] = houseIn(h, x, z);
    return Math.hypot(Math.max(0, Math.abs(u) - HW * PX / 2 - 0.5), Math.max(0, Math.abs(v) - HD * PX / 2 - 1.3)) > r3;
  });
  const free = (x, z, o, e = o) => road(seed, x, z) > RW + e && !houses.some((h) => inHouse2(h, x, z, o)) && !ex9.some((q) => Math.hypot(q.x - x, q.z - z) < 4.5), fence = (x, z, az, n) => {
    const L = [];
    for (let i = 0; i < n; i++) {
      const px = x + (az ? 0 : i), pz = z + (az ? i : 0);
      if (px < 1 || pz < 1 || px > BL - 2 || pz > BL - 2 || !free(X + (px + 0.5) * PX, Z3 + (pz + 0.5) * PX, 0.5, 1.1) || !offPost(X + (px + 0.5) * PX, Z3 + (pz + 0.5) * PX, 0.34) || fences.some((f) => f.az !== az && Math.hypot(f.az ? f.x - px : Math.max(f.x - px, px - f.x - f.n, 0), f.az ? Math.max(f.z - pz, pz - f.z - f.n, 0) : f.z - pz) < 2 && !(i < 2 || i > n - 3))) {
        L.push(0);
        continue;
      }
      L.push(1);
    }
    let a = -1;
    for (let i = 0; i <= n; i++) {
      if (i < n && L[i]) {
        if (a < 0) a = i;
      } else if (a >= 0) {
        if (i - a >= 8) fences.push({ x: x + (az ? 0 : a), z: z + (az ? a : 0), az, n: i - a });
        a = -1;
      }
    }
  };
  for (const H2 of houses) {
    const d = doorAt(H2), fx = [0, 1, 0, -1][H2.n], fz = [1, 0, -1, 0][H2.n], at2 = 24 + r.int(0, 8), cx = Math.round((d.x - X) / PX + fx * at2), cz = Math.round((d.z - Z3) / PX + fz * at2), L = r.int(18, 46), R2 = r.int(18, 46), az = H2.n & 1;
    if (r() < 0.85) {
      if (az) {
        fence(cx, cz - L - 5, 1, L);
        fence(cx, cz + 5, 1, R2);
      } else {
        fence(cx - L - 5, cz, 0, L);
        fence(cx + 5, cz, 0, R2);
      }
    }
    if (r() < 0.5) {
      const s = r() < 0.5 ? -1 : 1, a9 = s < 0 ? -L - 5 : 5 + R2, n = r.int(20, 50);
      if (az) fence(Math.min(cx, cx - fx * n), cz + a9, 0, n);
      else fence(cx + a9, Math.min(cz, cz - fz * n), 1, n);
    }
    const mx = d.x + fx * (at2 * PX + 0.5) + (az ? 0 : 1.2), mz = d.z + fz * (at2 * PX + 0.5) + (az ? 1.2 : 0);
    if (free(mx, mz, 0.4, 0.5) && offPost(mx, mz, 0.5) && offFence(mx, mz, 0.3)) posts.push([mx, mz, 0.25]), boxes.push({ x: mx, z: mz, n: H2.n, up: r() < 0.3 ? 1 : 0, v: r.int(0, 99) });
    for (let i = 0; i < 5; i++) if (r() < 0.55) {
      const s = r.int(0, 3), u = (r() - 0.5) * 6, [x, z] = s & 1 ? houseAt(H2, s === 1 ? 5.15 : -5.15, u) : houseAt(H2, u, s ? -4.6 : 4.6);
      const o = [doorAt(H2), doorAt(H2, 1)];
      const S9 = 0.5 + 0.5 * r();
      if (!o.some((q) => Math.hypot(q.x - x, q.z - z) < 1.5) && !onPorch(H2, x, z, 0.42 * S9 + 0.08) && offFence(x, z, 0.42 * S9 + 0.1) && offPost(x, z, 0.42 * S9 + 0.1) && !bushes.some((q) => Math.hypot(q.x - x, q.z - z) < 0.44 * (q.s + S9))) bushes.push({ x, z, s: S9 });
    }
  }
  for (let i = r.int(0, 2); i > 0; i--) fence(r.int(4, 190), r.int(6, 230), r() < 0.5 ? 1 : 0, r.int(30, 110));
  const nt = r() < 0.62 ? r.int(1, 3) : 0;
  for (let i = 0; i < nt; i++) {
    const x = X + 2.5 + r() * 43, z = Z3 + 2.5 + r() * 43;
    const s = 0.8 + 0.6 * r(), a = r() * 6.28, v = r.int(0, 2);
    if (free(x, z, 3.2, 1.6) && offHouse(x, z, 2.45 * s + 0.1) && offPost(x, z, 2.2 * s + 1) && offWire(x, z, 2.1 * s + 1.1) && offFence(x, z, 0.6) && !trees.some((t) => Math.hypot(t.x - x, t.z - z) < (t.s + s) * 1.7)) trees.push({ x, z, s, a, v });
  }
  if (hash(seed, bx, bz, 9450) / 4294967296 < 0.11) {
    let b = null;
    for (let i = 0; i < 16; i++) {
      const x = X + 6 + r() * 36, z = Z3 + 6 + r() * 36, y = bare(seed, x, z);
      if (free(x, z, 5, 8) && offHouse(x, z, 5.6) && offWire(x, z, 5) && offFence(x, z, 3.4) && (!b || y > b.y)) b = { x, z, y };
    }
    if (b && b.y > 9) {
      const s = 2.1, h = [[-s, -s], [s, -s], [s, s], [-s, s]].map(([a, c]) => land(seed, b.x + a, b.z + c));
      towers.push({ x: b.x, z: b.z, y: Math.max(...h), lo: Math.min(...h), rot: 0 });
      for (let i = trees.length; i--; ) if (Math.hypot(trees[i].x - b.x, trees[i].z - b.z) < 7.2) trees.splice(i, 1);
    }
  }
  for (let i = r.int(1, 5); i > 0; i--) {
    const x = X + 1 + r() * 46, z = Z3 + 1 + r() * 46;
    const s = 0.1 + 0.3 * r() * r();
    if (free(x, z, 1.2, 0.5) && offPost(x, z, 1.35 * s + 0.05) && offFence(x, z, 1.45 * s + 0.05) && around.every((h) => !onPorch(h, x, z, 1.4 * s + 0.1)) && !trees.some((t) => Math.hypot(t.x - x, t.z - z) < s * 1.35 + 0.35) && !towers.some((t) => Math.hypot(t.x - x, t.z - z) < 4)) rocks.push({ x, z, s, a: r() * 6.28 });
  }
  for (const f of fences) for (let i = 1; i < f.n; i += 2) if (hash(f.x + i, f.z, bx * 31 + bz, 7) % 5 < 3) {
    const o = (hash(f.x, f.z + i, bx, 9) % 100 / 100 - 0.5) * 0.34;
    const q = [X + (f.x + (f.az ? 0.5 : i)) * PX + (f.az ? o : 0), Z3 + (f.z + (f.az ? i : 0.5)) * PX + (f.az ? 0 : o), hash(i, f.x, f.z, 3) % 1e3 / 1e3];
    if (around.every((h) => !inHouse2(h, q[0], q[1], 0.15) && !onPorch(h, q[0], q[1], 0.15))) weeds.push(q);
  }
  for (let i = bushes.length - 1; i >= 0; i--) if (!offFence(bushes[i].x, bushes[i].z, 0.42 * bushes[i].s + 0.08)) bushes.splice(i, 1);
  P = { seed, bx, bz, houses, fences, trees, towers, signs, mail: boxes, bushes, exits, poles, rocks, weeds };
  plans3.set(k, P);
  if (plans3.size > 400) plans3.delete(plans3.keys().next().value);
  return P;
}
function mask(P, M) {
  for (const f of P.fences) for (let i = 0; i < f.n; i++) M[(f.z + (f.az ? i : 0)) * BL + f.x + (f.az ? 0 : i)] = PICK;
  for (const H2 of P.houses) {
    for (let v = 0; v < HD; v++) for (let u = 0; u < HW; u++) {
      const e = u === 0 || v === 0 || u === HW - 1 || v === HD - 1, [x, z] = spin(H2, u, v);
      M[z * BL + x] = e ? OW : OPEN;
    }
    for (const h of HOLES) for (let i = h.a; i < h.b; i++) {
      const [x, z] = spin(H2, ...[[i, HD - 1], [HW - 1, i], [i, 0], [0, i]][h.s]);
      M[z * BL + x] = KIND[h.f];
    }
  }
}
var FINDS = { kit: ["can_beans", "can_soup", "can_peaches", "pretzels", "cereal", "water", "pbutter", "bread", "crackers", "water"], liv: ["note", "coin", "pencil", "battery", "candle", "glow", "note", "pencil"], bed: ["gauze", "battery", "torch", "fabricr", "note", "coin", "notebook", "aid"], shed: ["nails", "scrap", "wire", "battery", "torch", "hammer"] };
var SPOTS = [["kit", 6, 2.6, 0.93], ["kit", 10, 2.6, 0.93], ["kit", 16, 2.6, 0.93], ["liv", 9, 27.5, 0.47], ["liv", 17, 36, 0], ["bed", 4, 32, 3.24], ["bed", 27, 5, 2.7], ["liv", 38, 4, 2.7]];
var KNOB = [2.3, 17.6, 3.226];
function makeHills(seed, bx, bz, ITEMS2) {
  const P = hillPlan(seed, bx, bz), M = new Uint8Array(BL * BL), R2 = new Int16Array(BL * BL).fill(-1), r = rand(seed, bx, bz, 9460), props = [], rooms = [];
  mask(P, M);
  const add = (k, x, z, rot, o) => {
    const p = { id: bx + "," + bz + "," + props.length, k, x: x - bx * BLM, z: z - bz * BLM, r: rot, v: Math.floor(r() * 1e3), ...o };
    props.push(p);
    return p;
  };
  for (const H2 of P.houses) {
    rooms.push({ x0: H2.x0 + 1, z0: H2.z0 + 1, x1: H2.x0 + H2.w - 1, z1: H2.z0 + H2.d - 1, n: rooms.length, big: H2.w * H2.d, links: 1, use: "house" });
    for (let z = H2.z0 + 1; z < H2.z0 + H2.d - 1; z++) for (let x = H2.x0 + 1; x < H2.x0 + H2.w - 1; x++) R2[z * BL + x] = rooms.length - 1;
    for (const b of [0, 1]) {
      const d = doorAt(H2, b);
      add("door", d.x, d.z, d.n, { y: H2.y, side: b ? 1 : -1, open: r() < 0.2 ? 0.4 + r() : 0, hill: H2.id });
    }
    {
      const [x, z] = planAt(H2, 6.2, 11), a = H2.n + (H2.mir ? 3 : 1) & 3;
      add("c_bed2", x, z, a, { y: H2.y + FH });
    }
    {
      const [x, z] = planAt(H2, 5, 27.5), a = H2.n + (H2.mir ? 3 : 1) & 3;
      add("couch", x, z, a, { y: H2.y });
    }
    for (const [pool, u, v, y] of SPOTS) {
      if (r() > 0.34) continue;
      let k = r.pick(FINDS[pool]);
      if (k.endsWith("_") || !ITEMS2[k]) continue;
      const [x, z] = planAt(H2, u, v), p = add("spot", x, z, 0, { y: H2.y + y }), l = { u: p.id + ":0", k, s: "f", a: r() * 6.28 };
      if (k === "note") l.n = Math.floor(r() * 60);
      if (k === "coin") l.c = r.int(1, 3);
      if (k === "torch") l.q = Math.round((0.25 + 0.7 * r()) * 100) / 100;
      p.loot = [l];
    }
  }
  for (const H2 of P.houses) if (H2.k94) {
    const [x, z] = planAt(H2, ...KNOB), p = add("spot", x, z, 0, { y: H2.y + KNOB[2] });
    p.id = bx + "," + bz + ",k94";
    p.loot = [{ u: p.id + ":0", k: "bknob", s: "f", a: 1.1 }];
  }
  for (const H2 of P.houses) {
    const q = (n) => hash(seed, bx, bz, 9500 + n) / 4294967296;
    if (q(0) > 0.3) continue;
    const k = ["wchime", "gnome", "baseball"][Math.floor(q(1) * 3)];
    let x, z, y;
    if (k === "wchime") {
      [x, z] = planAt(H2, 25.6, HD + 5.6);
      y = H2.y + 0.02;
    } else if (k === "gnome") {
      [x, z] = planAt(H2, 36.5 + q(2) * 4, HD + 5.2);
      y = land(seed, x, z);
    } else if (q(3) < 0.5) {
      [x, z] = planAt(H2, 19, 28);
      y = H2.y + FH;
    } else {
      [x, z] = planAt(H2, 8 + q(2) * 8, HD + 9 + q(4) * 8);
      y = land(seed, x, z);
    }
    const X0 = Math.floor((x - bx * BLM) / PX), Z0 = Math.floor((z - bz * BLM) / PX);
    if (X0 < 1 || Z0 < 1 || X0 > BL - 2 || Z0 > BL - 2 || M[Z0 * BL + X0] !== OPEN || y < H2.y + 1 && P.bushes.some((b) => Math.hypot(b.x - x, b.z - z) < 0.42 * b.s + 0.16)) continue;
    const p = add("spot", x, z, 0, { y: Math.round(y * 1e3) / 1e3 });
    p.id = bx + "," + bz + ",o94";
    p.loot = [{ u: p.id + ":0", k, s: "f", a: Math.atan2(...[[0, 1], [1, 0], [0, -1], [-1, 0]][H2.n]) + (q(5) - 0.5) * 0.8 }];
  }
  if (r() < 0.16) for (let i = 0; i < 20; i++) {
    const x = bx * BLM + 4 + r() * 40, z = bz * BLM + 4 + r() * 40;
    if (M[Math.floor((z - bz * BLM) / PX) * BL + Math.floor((x - bx * BLM) / PX)] !== OPEN || P.houses.some((h) => inHouse2(h, x, z, 0.6))) continue;
    const p = add("spot", x, z, 0, { y: Math.round(land(seed, x, z) * 1e3) / 1e3 });
    p.loot = [{ u: p.id + ":0", k: r.pick(["coin", "chalk", "glow", "scrap", "battery", "stud"]), s: "f", a: r() * 6.28 }];
    break;
  }
  return { seed, bx, bz, st: "hills", M, R: R2, rooms, doors: [], lamps: [], props, decals: [], holes: [], dark: 0, hills: P, P };
}

// src/world/hotel.js
var BAY = 24;
var NB = 10;
var WID = 13;
var Z = { none: 0, edge: 2, hall: 31, end: 32, bath: 33, lobby: 34, ball: 35, exit: 36, lounge: 37, cab: 38, room: 40 };
var CORR = [[54, 67], [174, 187]];
var ROWS = [{ z0: 1, z1: 53, door: 53, n: 0, c: 0 }, { z0: 68, z1: 120, door: 67, n: 2, c: 0 }, { z0: 121, z1: 173, door: 173, n: 0, c: 1 }, { z0: 188, z1: 240, door: 187, n: 2, c: 1 }];
var isHotel = (bz) => bz <= HOTB && bz >= ARCB;
var U = (s, ...a) => hash(s, ...a) / 4294967296;
var plans4 = /* @__PURE__ */ new Map();
var conn = (seed, bx) => [building(seed, Math.floor((bx + 4) / PITCH))].some((s) => s.lx === bx || s.lx2 === bx) ? 2 : 1 + hash(seed, bx, 5051) % 8;
var PITCH = 16;
var FLOORS = 8;
var FP = 6;
var FM = FP * BL * PX;
var sites2 = /* @__PURE__ */ new Map();
function building(seed, i) {
  const k = seed + ":" + i;
  let s = sites2.get(k);
  if (!s) {
    const r = rand(seed, i, 5049);
    s = { i, x0: i * PITCH, w: r.int(4, 6), d: r.int(2, 4) };
    s.lx = s.x0 + Math.floor(s.w / 2);
    s.lz = Math.floor(s.d / 2);
    s.lx2 = s.x0;
    s.lz2 = (s.lz + Math.floor(s.d / 2)) % s.d;
    s.dim = [0, 0, 0, 0, 0, 0, 0, 0].map((_, f) => f === 0 || f === 7 ? 0 : r() < 0.22 ? 1 : 0);
    s.gold = r.int(1, 5);
    sites2.set(k, s);
    if (sites2.size > 60) sites2.delete(sites2.keys().next().value);
  }
  return s;
}
function site(seed, bx, bz) {
  const f = Math.floor((HOTB - 1 - bz) / FP);
  if (f < 0 || f >= FLOORS) return null;
  const s = building(seed, Math.floor((bx + 4) / PITCH)), z1 = HOTB - 1 - f * FP, z0 = z1 - s.d + 1;
  return bx >= s.x0 && bx < s.x0 + s.w && bz >= z0 && bz <= z1 ? { ...s, f, z0, z1, li: bx === s.lx2 && bz === z0 + s.lz2 ? 1 : 0, lift: bx === s.lx && bz === z0 + s.lz || bx === s.lx2 && bz === z0 + s.lz2 } : null;
}
function kindOf2(seed, bx, bz) {
  const q = U(seed, bx, bz, 5052), s = site(seed, bx, bz);
  if (!s) return "none";
  if (s.lift) return s.f === 0 ? "lobby" : "rooms";
  return q < 0.22 ? "ball" : q < 0.46 ? "lounge" : "rooms";
}
function hotelPlan(seed, bx, bz) {
  const key = seed + ":" + bx + ":" + bz;
  let P = plans4.get(key);
  if (P) return P;
  const r = rand(seed, bx, bz, 5053), kind = kindOf2(seed, bx, bz), c = conn(seed, bx), S0 = site(seed, bx, bz);
  P = { bx, bz, kind, c, S: S0, rooms: [], keys: [], hall: null, exits: [], lifts: [], nums: S0 ? (S0.f + 1) * 1e3 + (bx - S0.x0 + (bz - S0.z0) * S0.w) * 40 : 0, lift: S0 && S0.lift, dim: S0 ? S0.dim[S0.f] : 0 };
  if (!S0) {
    P.none = 1;
    plans4.set(key, P);
    return P;
  }
  P.west = bx === S0.x0;
  P.east = bx === S0.x0 + S0.w - 1;
  P.north = bz === S0.z0;
  P.south = bz === S0.z1;
  let s = -1, e = -1;
  if (kind === "lobby") {
    s = 2;
    e = 10;
  } else if (kind !== "rooms") {
    if (c >= 5) {
      s = c - 5;
      e = c;
    } else {
      s = c + 1;
      e = c + 6;
    }
    s = Math.max(0, s);
    e = Math.min(NB, e);
  }
  if (s >= 0) P.hall = { s, e, x0: s * BAY + 1, x1: e * BAY, z0: 68, z1: 173, kind };
  if (P.hall && kind !== "lobby") {
    P.hall.lock = kind === "ball" ? 1 : r() < 0.5 ? 1 : 0;
    P.hall.gate = s + 1 + Math.floor(r() * (e - s - 2));
    P.hall.side = r() < 0.5 ? 0 : 1;
    P.hall.num = kind === "ball" ? "ballroom" : "lounge";
  }
  let n = 0;
  const luxury = Math.floor(r() * 4), exitRow = r() < 0.55 || kind === "lobby" ? r() < 0.5 ? 0 : 3 : -1, exitBay = c >= 5 ? Math.floor(r() * (c - 1)) : c + 1 + Math.floor(r() * (8 - c));
  ROWS.forEach((w, row) => {
    let skip = 0;
    for (let i = 0; i < NB; i++) {
      n++;
      if (i === c || P.lift && i === 1 && (row === 1 || row === 2) || P.hall && (row === 1 || row === 2) && i >= s && i < e) continue;
      const num3 = P.nums + row * 10 + i + 1;
      if (skip > 0) {
        skip--;
        continue;
      }
      if (row === exitRow && i === exitBay) {
        P.exits.push({ row, i });
        continue;
      }
      const v = r(), next = i + 1 < NB && i + 1 !== c && !(P.lift && i + 1 === 1 && (row === 1 || row === 2)) && !(P.hall && (row === 1 || row === 2) && i + 1 >= s && i + 1 < e) && !(row === exitRow && i + 1 === exitBay), wide = next && row === luxury && !P.rooms.some((q2) => q2.wide);
      const q = { row, i, num: num3, x0: i * BAY + 1, x1: (i + 1) * BAY, z0: w.z0, z1: w.z1, n: w.n, seed: hash(seed, bx, bz, n, 5054) };
      if (wide) {
        q.wide = 1;
        q.x1 = (i + 2) * BAY;
        q.lock = 1;
        skip = 1;
      } else if (v > 0.5) q.shut = 1;
      else if (v < 0.07) q.lock = 1;
      q.tone = Math.floor(r() * 4);
      {
        const v2 = r();
        q.was = v2 < (P.dim ? 0.18 : 0.62);
        q.lit = v2 < (P.dim ? 0.35 : 0.78);
        q.bed = !q.lit && U(q.seed, 3) < 0.75;
      }
      q.flip = r() < 0.5 ? 1 : 0;
      q.dx = i * BAY + 12.5;
      P.rooms.push(q);
      if (q.lock) P.keys.push(num3);
    }
  });
  if (P.hall && P.hall.lock) P.keys.push(P.nums + 11 + P.hall.s);
  if (P.hall) P.hall.code = P.nums + 11 + P.hall.s;
  for (const q of P.rooms) {
    const I2 = inside3(q), nz = q.n === 0 ? -1 : 1, zd = q.n === 0 ? q.z1 : q.z0, span2 = (a, b) => nz > 0 ? [zd + a, zd + b] : [zd - b, zd - a], [z0, z1] = span2(0, I2.B), [d0, d1] = span2(6, 11);
    q.bath = { x0: q.x0 + I2.bx0, x1: q.x0 + I2.bx1, z0, z1, wx: q.flip ? q.x0 + I2.bx0 - 1 : q.x0 + I2.bx1, dz: (d0 + d1) / 2 };
  }
  for (const e2 of P.exits) {
    const w = ROWS[e2.row];
    e2.nz = w.n === 0 ? -1 : 1;
    e2.zd = (w.n === 0 ? w.z1 : w.z0) * PX;
    e2.x = (e2.i * BAY + 12.5) * PX;
    e2.z = e2.zd + e2.nz * 1.4;
  }
  if (P.hall && P.hall.gate != null) {
    P.hall.gx = (P.hall.gate * BAY + 12) * PX;
    P.hall.gz = ((P.hall.side ? 173 : 67) + 0.5) * PX;
  }
  plans4.set(key, P);
  if (plans4.size > 60) plans4.delete(plans4.keys().next().value);
  return P;
}
function inside3(q) {
  const w = q.x1 - q.x0, B = 14;
  return { w, d: 52, B, bx0: q.flip ? w - 8 : 0, bx1: q.flip ? w : 8 };
}
function columns(H2) {
  const o = [];
  if (H2.kind !== "lobby") return o;
  for (let i = H2.s + 1; i < H2.e; i++) for (const z of [84, 153]) o.push([i * BAY - 1, z, 4]);
  return o;
}
function makeHotel(seed, bx, bz, LAMP2, stuff) {
  const P = hotelPlan(seed, bx, bz), M = new Uint8Array(BL * BL).fill(WALL), R2 = new Int16Array(BL * BL).fill(-1), Q = new Uint8Array(BL * BL), r = rand(seed, bx, bz, 5060), lamps2 = [], rooms = [];
  let id = 0;
  const f = (x0, z0, x1, z1, v, zone) => {
    x0 = Math.max(0, Math.round(x0));
    z0 = Math.max(0, Math.round(z0));
    x1 = Math.min(BL, Math.round(x1));
    z1 = Math.min(BL, Math.round(z1));
    for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) {
      if (v != null) M[z * BL + x] = v;
      if (zone != null) Q[z * BL + x] = zone;
    }
  }, room = (x0, z0, x1, z1, use) => {
    const q = { n: id++, x0, z0, x1, z1, big: (x1 - x0) * (z1 - z0), links: 1, use };
    rooms.push(q);
    for (let z = Math.max(0, z0); z < Math.min(BL, z1); z++) for (let x = Math.max(0, x0); x < Math.min(BL, x1); x++) R2[z * BL + x] = q.n;
    return q;
  }, lamp = (x, z, w, o) => lamps2.push({ x, z, s: LAMP2.on, w, hid: 1, ...o });
  if (P.none) {
    const b2 = { seed, bx, bz, st: "hotel", M, R: R2, Q, rooms: [{ n: 0, x0: 0, z0: 0, x1: 1, z1: 1, big: 1, links: 1, use: "none" }], doors: [], dark: 1, lamps: lamps2, props: [], decals: [], holes: [], hotel: 1, P };
    return b2;
  }
  for (const [a, b2] of CORR) {
    f(P.west ? 1 : 0, a, BL, b2, OPEN, Z.hall);
    if (P.west) f(1, a, 3, b2, null, Z.end);
    if (P.east) f(BL - 2, a, BL, b2, null, Z.end);
    room(0, a, BL, b2, "corridor");
    for (let i = 0; i < NB; i++) lamp(i * BAY + 12.5, (a + b2) / 2, 0.92, { s: P.dim ? U(seed, bx, bz, i, a, 5061) < 0.3 ? LAMP2.on : U(seed, bx, bz, i, a, 5061) < 0.42 ? LAMP2.flick : LAMP2.off : U(seed, bx, bz, i, a, 5061) < 0.04 ? LAMP2.flick : LAMP2.on });
  }
  const cx = P.c * BAY + 6;
  f(cx, P.north ? 1 : 0, cx + WID, BL, OPEN, Z.hall);
  if (P.north) f(cx, 1, cx + WID, 3, null, Z.end);
  if (P.south) f(cx, BL - 2, cx + WID, BL, null, Z.end);
  for (const [a, b2] of CORR) f(cx, a, cx + WID, b2, OPEN, Z.hall);
  room(cx, 0, cx + WID, BL, "corridor");
  for (const z of [27, 82, 96, 110, 131, 145, 159, 214]) lamp(cx + 6.5, z, z === 27 || z === 214 ? 0.9 : 0.62);
  for (const q of P.rooms) {
    if (q.shut) {
      f(q.dx - 2.5, ROWS[q.row].door, q.dx + 2.5, ROWS[q.row].door + 1, DOORX, Z.edge);
      continue;
    }
    const I2 = inside3(q), nz = q.n === 0 ? -1 : 1, zd = q.n === 0 ? q.z1 : q.z0, at2 = (d) => zd + nz * d, span2 = (d02, d12) => nz > 0 ? [at2(d02), at2(d12)] : [at2(d12), at2(d02)];
    f(q.x0, q.z0, q.x1, q.z1, OPEN, Z.room + q.tone);
    room(q.x0, q.z0, q.x1, q.z1, q.wide ? "suite" : "guest");
    const door = ROWS[q.row].door;
    f(q.dx - 2.5, door, q.dx + 2.5, door + 1, DOORX, Z.edge);
    const [z0, z1] = span2(0, I2.B);
    f(q.x0 + I2.bx0, z0, q.x0 + I2.bx1, z1, OPEN, Z.bath);
    const wx = q.flip ? q.x0 + I2.bx0 - 1 : q.x0 + I2.bx1, [w0, w1] = span2(I2.B, I2.B + 1);
    f(wx, z0, wx + 1, z1, WALL, 0);
    f(q.x0 + Math.min(I2.bx0, q.flip ? I2.bx0 - 1 : 0), w0, q.x0 + Math.max(I2.bx1, q.flip ? 0 : I2.bx1 + 1), w1, WALL, 0);
    const [d0, d1] = span2(6, 11);
    f(wx, d0, wx + 1, d1, DOORX, Z.edge);
    const mz = at2(34), mx = (q.x0 + q.x1) / 2;
    if (q.lit) {
      lamp(mx, mz, 0.62);
      lamp(q.x0 + 3.5, at2(44), 0.3);
      lamp(q.x1 - 3.5, at2(44), 0.3);
      lamp((q.bath.x0 + q.bath.x1) / 2, (z0 + z1) / 2, 0.55);
      lamp(q.flip ? q.x0 + 5 : q.x1 - 5, at2(7), 0.34);
    } else if (q.bed) lamp((q.wide ? 1 : q.flip ? -1 : 1) < 0 ? q.x0 + 3.5 : q.x1 - 3.5, at2(38), 0.4);
  }
  for (const e of P.exits) {
    const w = ROWS[e.row], x = e.i * BAY + 12.5, nz = w.n === 0 ? -1 : 1, zd = w.n === 0 ? w.z1 : w.z0;
    f(x - 5, Math.min(zd, zd + nz * 16), x + 6, Math.max(zd, zd + nz * 16), OPEN, Z.exit);
    f(x - 2.5, w.door, x + 2.5, w.door + 1, LINTEL, Z.edge);
    room(Math.round(x - 5), Math.min(zd, zd + nz * 16), Math.round(x + 6), Math.max(zd, zd + nz * 16), "exit");
    lamp(x, zd + nz * 9, 0.75, { s: LAMP2.on });
  }
  if (P.lift) {
    if (!P.hall) f(49, 92, 54, 148, OPEN, Z.hall);
    for (const z of [105, 132]) {
      f(40, z - 4, 48, z + 4, OPEN, Z.cab);
      f(48, z - 3, 49, z + 3, DOORX, Z.edge);
      lamp(44, z, 0.55);
      room(40, z - 4, 48, z + 4, "lift");
    }
    if (!P.hall) for (const z of [105, 119, 132]) lamp(51, z, 0.4);
  }
  if (P.hall) {
    const H2 = P.hall, zone = { lobby: Z.lobby, ball: Z.ball, lounge: Z.lounge }[H2.kind];
    f(H2.x0, H2.z0, H2.x1, H2.z1, OPEN, zone);
    room(H2.x0, H2.z0, H2.x1, H2.z1, H2.kind);
    for (const [x, z, s] of columns(H2)) f(x, z, x + s, z + s, WALL, 0);
    if (H2.kind === "lobby") {
      for (const z of [67, 173]) for (let i = H2.s; i < H2.e; i++) if (i === P.c || (i - H2.s) % 3 === 2) {
        f(i * BAY + 4, z, i * BAY + 21, z + 1, LINTEL, Z.edge);
      }
      for (let x = H2.x0 + 20; x < H2.x1 - 8; x += 36) for (const z of [100, 141]) lamp(x, z, 1.05);
      for (const [x, z] of columns(H2)) {
        lamp(x + 2, z < 120 ? z + 7 : z - 3, 0.42);
      }
    } else {
      const x = H2.gate * BAY + 12, z = H2.side ? 173 : 67;
      f(x - 5, z, x + 5, z + 1, DOORX, Z.edge);
      for (let a = H2.x0 + 14; a < H2.x1 - 6; a += 32) for (const b2 of [92, 120, 149]) lamp(a, b2, H2.kind === "ball" ? 0.72 : 0.74);
    }
  }
  const b = { seed, bx, bz, st: "hotel", M, R: R2, Q, rooms, doors: [], dark: 0, lamps: lamps2, props: [], decals: [], holes: [], hotel: 1, P };
  stuff && stuff(b, P, r);
  return b;
}

// src/world/hotelstuff.js
var GOLD = 9999;
var NIGHT = ["bonbon", "bonbon", "note", "coin", "candle", "choco", "pencil", "battery", "gauze", "photo_", "chalk", "glow"];
var DESK = ["note", "note", "pencil", "coin", "candle", "torch", "battery", "map_", "notebook", "compass", "bar"];
var WARD = ["fabricr", "fabricr", "torch", "candle", "beer", "champ", "crackers", "water", "glow", "cookies", "aid", "crackers", "cookies", "fruit", "fabricr", "satchel"];
function stuffHotel(b, P, r) {
  const L = b.props, m = (v) => v * PX, add = (k, x, z, rot, o) => {
    const p = { id: b.bx + "," + b.bz + "," + L.length, k, x, z, r: rot, v: Math.floor(r() * 1e3), ...o };
    L.push(p);
    return p;
  }, put = (p, k, s, o) => {
    if (!k || k.endsWith("_")) return null;
    const l = { u: p.id + ":" + (p.loot = p.loot || []).length, k, s, ...o };
    if (k === "coin") l.c = r.int(1, 4);
    if (k === "glow") l.c = r.int(1, 3);
    if (k === "fabricr") l.c = r.int(1, 3);
    if (k === "torch") l.q = Math.round((0.25 + 0.7 * r()) * 100) / 100;
    if (k === "note") l.n = Math.floor(r() * NOTES.length);
    p.loot.push(l);
    return l;
  }, id = (q) => P.bx + "," + P.bz + ":" + q, hide = [];
  if (P.none) return;
  const cx = m(P.c * BAY + 12.5), H2 = P.hall;
  for (const q of P.rooms) {
    const I2 = inside3(q), nz = q.n === 0 ? -1 : 1, zd = m(q.n === 0 ? q.z1 : q.z0), x0 = m(q.x0), x1 = m(q.x1), at2 = (d2) => zd + nz * d2, rm = id(q.num), W = x1 - x0, door = m(ROWS[q.row].door + 0.5), far = nz < 0 ? 0 : 2, toFar = nz < 0 ? 2 : 0;
    if (q.shut) {
      add("h_shut", m(q.dx), door, nz < 0 ? 0 : 2, { num: q.num });
      continue;
    }
    const R0 = nz < 0 ? 0 : 2, far0 = R0 === 2 === !q.flip;
    add("h_door", m(q.dx), door, far0 ? R0 : (R0 + 2) % 4, { num: q.num, lock: q.lock ? q.num : 0, side: far0 ? 1 : -1, open: q.lock ? 0 : r() < 0.22 ? 0.3 + r() * 1.1 : 0, gate: rm, lim: 2 });
    const o = { rm }, s = q.flip ? 1 : -1;
    const wall = (sd, d2, k, e) => {
      const f = F[k];
      return add(k, sd < 0 ? x0 + (f.wall ? 4e-3 : f.d / 2 + 0.03) : x1 - (f.wall ? 4e-3 : f.d / 2 + 0.03), at2(d2), sd < 0 ? 1 : 3, { ...o, ...e });
    }, slot = (p, pool, c, s2) => {
      if (r() < c) put(p, r.pick(pool), s2);
      hide.push([p, s2, q]);
    };
    const suite = q.wide, bs = s, bd = 6.3, bedSide = suite ? 1 : -s;
    wall(bedSide, bd, "h_bed");
    for (const e of [-1.32, 1.32]) {
      const n = wall(bedSide, bd + e, "h_night");
      slot(n, NIGHT, 0.42, "d0");
      if (r() < 0.12) put(n, r.pick(["bonbon", "choco", "candle", "mbox"]), "t0");
      add("h_lamp", n.x - (bedSide < 0 ? -0.02 : 0.02), n.z + (n.r === 1 ? 0.1 : -0.1) * 0, n.r, { ...o, y: 0.622, on: (q.was || r(), q.lit || q.bed && e > 0) ? 1 : 0, dx: 1 });
    }
    wall(bedSide, bd, r.pick(["h_art1", "h_art2", "h_art3"]), { y: 2.12 });
    const w = add("h_ward", m((q.bath.x0 + q.bath.x1) / 2), at2(3 + 0.02 + F.h_ward.d / 2), toFar, o);
    for (const k of ["s0", "s1", "s3"]) if (r() < 0.13) put(w, r.pick(WARD), k);
    hide.push([w, "s2", q]);
    if (r() < 8e-3) put(w, "trunk", "s4");
    const op = -bedSide, d = wall(op, 6.9, "h_desk");
    slot(d, DESK, 0.45, "d0");
    if (r() < 0.25) put(d, r.pick(["note", "candle", "coin", "pencil", "beer"]), "t0");
    wall(op, 6.9, r.pick(["h_art1", "h_art3"]), { y: 1.78 });
    add("h_chair", d.x + op * -0.52, d.z, op < 0 ? 3 : 1, o);
    add("h_wing", op < 0 ? x0 + 0.72 : x1 - 0.72, at2(9.15), nz < 0 ? op < 0 ? 0.5 : 3.5 : op < 0 ? 1.5 : 2.5, o);
    if (suite) {
      const mx = x0 + W * 0.42;
      add("h_sofa", mx, at2(9.35), far, o);
      const c = add("h_coffee", mx, at2(8.2), far, o);
      {
        const k2 = r() < 0.6 ? r.pick(["champ", "choco", "mbox", "champ"]) : null;
        if (P.S.f === 7) put(c, "mkey", "t0", { a: 0 });
        else if (k2) put(c, k2, "t0");
      }
      add("h_wing", mx - 1.5, at2(8.1), 1, o);
      add("h_wing", mx + 1.5, at2(8.1), 3, o);
      add("h_clock", x1 - 0.9, at2(3.4), toFar, o);
      const k = wall(op, 3.6 + 1, "h_book");
      add("h_palm", x0 + 0.45, at2(9.9), 0, o);
      const d2 = r() < 0.22 ? "trunk" : "mbox";
      put(w, d2, "s4");
      put(w, "champ", "s1");
    }
    const B = q.bath, bx0 = m(B.x0), bx1 = m(B.x1), out = s < 0 ? bx0 : bx1;
    add("h_bath", out - s * (0.42 + 0.03), at2(1.05), nz < 0 ? 1 : 3, o);
    add("h_sink", (bx0 + bx1) / 2 - s * 0.47, at2(2.8 - 0.29), far === 0 ? 0 : 2, o).left = r() < 0.25 ? 0 : 1;
    L[L.length - 1].r = nz < 0 ? 0 : 2;
    add("h_wc", out - s * 0.36, at2(2.8 - 0.36), nz < 0 ? 0 : 2, o);
  }
  for (const [a, z1] of CORR) {
    if (r() < 0.5) {
      const n = r() < 0.5 ? 0 : 2, i = r.int(0, NB - 1);
      if (Math.abs(i - P.c) > 1) add("h_cart", m(i * BAY + (r() < 0.5 ? 4.5 : 19.5)), m(n ? z1 : a) + (n ? -0.36 : 0.36), 0, {});
    }
    const zc = m((a + z1) / 2);
    for (const s of [-1, 1]) if (r() < 0.5) add(r() < 0.6 ? "h_palm" : "h_wing", cx + s * 1.62, m(a) + 0.38, s < 0 ? 0.4 : 3.6, {});
    if (r() < 0.4) {
      const p = add("spot", m(8 + r() * (BL - 16)), zc + (r() - 0.5) * 1.4, 0);
      put(p, r.pick(["bonbon", "coin", "note", "glow", "candle"]), "f", { a: r() * 6.28 });
    }
  }
  for (const z of [22, 30, 200, 210, 218]) if (r() < 0.5) {
    const s = r() < 0.5 ? 1 : -1;
    add(r.pick(["h_art1", "h_art2", "h_art3"]), cx + s * (1.3 - 4e-3), z === 200 ? m(202) : m(z === 22 ? 12.5 : z === 30 ? 36.5 : z === 210 ? 204.5 : 228.5), s > 0 ? 3 : 1, {});
  }
  if (P.lift) {
    const X = m(49) + 0.042;
    for (const [k, z] of [105, 132].entries()) add("h_call", X, m(z) + 1, 1, { y: 1.14, cab: k + 2 * P.S.li, f: P.S.f, site: P.S.i });
    if (!H2) {
      add("h_wing", m(49) + 0.5, m(118.5) - 0.55, 1, {});
      add("h_wing", m(49) + 0.5, m(118.5) + 0.55, 1, {});
    }
  }
  if (H2) {
    const x0 = m(H2.x0), x1 = m(H2.x1), z0 = m(H2.z0), z1 = m(H2.z1), o = H2.kind === "lobby" ? {} : { rm: id(H2.kind) }, mid3 = (z0 + z1) / 2;
    if (H2.kind !== "lobby") {
      const gz = H2.gz, n = H2.side ? 0 : 2, sr = n === 0 ? 1 : -1;
      for (const e of [-1, 1]) add("h_door", H2.gx + e * 0.455, gz, e * sr < 0 ? n : n + 2, { num: H2.code, lock: H2.lock ? H2.code : 0, gate: id(H2.kind), side: e * sr < 0 ? 1 : -1, pair: 1, lim: 2 });
    }
    if (H2.kind === "lobby") {
      const rx = x1 - 1.9;
      for (let i = -1; i <= 1; i++) {
        const d = add("h_recep", rx, mid3 + i * 2.44, 3, {});
        if (i === 0) put(d, "bell", "t1");
        else if (r() < 0.7) put(d, r.pick(["note", "choco", "candle", "map_"]), "t0");
        hide.push([d, "t2", null]);
      }
      for (const i of [-1, 1]) add("h_keys", x1 - 4e-3, mid3 + i * 0.95, 3, {});
      add("h_clock", x1 - 0.22, mid3 + 3, 3, {});
      add("h_clock", x1 - 0.22, mid3 - 3, 3, {});
      add("h_center", (x0 + x1) / 2, mid3, 0, {});
      for (const [a, c] of columns(H2)) {
        const X = m(a + 2), Z3 = m(c + 2), s = c < 120 ? 1 : -1;
        if (r() < 0.75) add("h_palm", X + 0.8, Z3 + s * 0.25, r() * 4, {});
        if (r() < 0.75) add("h_palm", X - 0.8, Z3 + s * 0.25, r() * 4, {});
      }
      const seats = [[x0 + 5.2, mid3], [x0 + 12.4, mid3 - 4.2], [x0 + 12.4, mid3 + 4.2], [x1 - 9.2, mid3 - 4.2], [x1 - 9.2, mid3 + 4.2]];
      for (const [X, Z3] of seats) {
        const c = add("h_coffee", X, Z3, 0, {});
        if (r() < 0.4) put(c, r.pick(["note", "candle", "bonbon", "champ"]), "t0");
        add("h_sofa", X, Z3 - 1.15, 0, {});
        add("h_wing", X - 0.75, Z3 + 1.2, 2.2, {});
        add("h_wing", X + 0.75, Z3 + 1.2, 1.8, {});
      }
      add("h_cart", rx - 2, mid3 + 5.2, 0.3, {});
      for (const s of [-1, 1]) for (let i = H2.s, n = 0; i < H2.e; i++) {
        if (i === P.c || (i - H2.s) % 3 === 2) continue;
        add(["h_art1", "h_art2", "h_art3"][n++ % 3], m(i * BAY + 12), s < 0 ? z0 + 4e-3 : z1 - 4e-3, s < 0 ? 0 : 2, { y: 2.05 });
      }
    } else if (H2.kind === "ball") {
      const e = H2.gate - H2.s < (H2.e - H2.s) / 2 ? 1 : 0, sx = e ? x1 - 2.2 : x0 + 2.2, a0 = e ? x0 + 1.6 : x0 + 6.2, a1 = e ? x1 - 6.2 : x1 - 1.6;
      add("h_piano", sx, mid3 - 2, e ? 3 : 1, { ...o, y: 0.54 });
      for (let i = 0; i < 3; i++) add("h_chair", sx + (e ? 0.4 : -0.4), mid3 + 1.2 + i * 0.9, e ? 3 : 1, { ...o, y: 0.54 });
      for (let x = a0; x <= a1; x += 2.9) for (const z of [z0 + 2, z1 - 2]) {
        if (Math.abs(x - H2.gx) < 1.9 && Math.abs(z - H2.gz) < 3.4 || r() < 0.12) continue;
        const t = add("h_btable", x, z, r() * 4, { ...o, on: 1 });
        for (let i = 0; i < 4; i++) {
          if (r() < 0.15) continue;
          const an = i * 1.5708 + 0.785, X = x + Math.sin(an) * 0.92, Z3 = z + Math.cos(an) * 0.92;
          add("h_chair", X, Z3, (an / 1.5708 + 2) % 4, o);
        }
      }
      for (const s of [-1, 1]) for (let i = 0; i < 2; i++) {
        const p = add("spot", a0 + r() * (a1 - a0), mid3 + s * r() * 3, 0, o);
        put(p, r.pick(["champ", "candle", "beer", "bonbon", "champ"]), "f", { a: r() * 6.28 });
      }
      const c = add("h_coffee", e ? x0 + 1 : x1 - 1, mid3, 1, o);
      put(c, "champ", "t0");
      hide.push([c, "t0b", null]);
    } else {
      const bk = (x, z, rot) => add("h_book", x, z, rot, o);
      for (let x = x0 + 1.2; x < x1 - 0.8; x += 1.26) for (const s of [-1, 1]) {
        const z = s < 0 ? z0 + 0.23 : z1 - 0.23;
        if (Math.abs(x - H2.gx) < 1.8 && Math.abs(z - H2.gz) < 1.5) continue;
        if (Math.abs(x - (x0 + x1) / 2) < 1.5 && s === (H2.side ? -1 : 1)) continue;
        bk(x, z, s < 0 ? 0 : 2);
      }
      const fs = H2.side ? -1 : 1, fx = (x0 + x1) / 2, fz = fs < 0 ? z0 + 0.24 : z1 - 0.24;
      add("h_fire", fx, fz, fs < 0 ? 0 : 2, { ...o, on: 1 });
      add("h_art3", fx, fs < 0 ? z0 + 4e-3 : z1 - 4e-3, fs < 0 ? 0 : 2, { ...o, y: 1.95 });
      for (const e of [-1, 1]) add("h_wing", fx + e * 1.25, fz - fs * 1.7, fs < 0 ? e < 0 ? 1.4 : 2.6 : e < 0 ? 0.6 : 3.4, o);
      add("h_sofa", fx, fz - fs * 3.6, fs < 0 ? 2 : 0, o);
      const c = add("h_coffee", fx, fz - fs * 2.55, 0, o);
      put(c, r.pick(["mbox", "champ", "candle", "choco", "beer"]), "t0");
      hide.push([c, "t0b", null]);
      const nx = Math.max(2, Math.round((x1 - x0 - 6.8) / 6) + 1);
      for (let j = 0; j < nx; j++) for (const z of [mid3 - 5.4, mid3 + 0.2, mid3 + 5.2]) {
        const x = x0 + 3.4 + (x1 - x0 - 6.8) * j / (nx - 1);
        if (Math.hypot(x - H2.gx, z - H2.gz) < 3 || Math.abs(x - fx) < 3.4 && Math.abs(z - fz) < 6 || r() < 0.22) continue;
        const q = add("h_coffee", x, z, 0, o);
        if (r() < 0.4) put(q, r.pick(["note", "beer", "candle", "bonbon"]), "t0");
        add("h_wing", x - 0.9, z + 0.9, 2.4, o);
        add("h_wing", x + 0.9, z - 0.9, 0.4, o);
        if (r() < 0.4) add("h_palm", x + 1.3, z + 1.3, 0, o);
      }
      add("h_clock", x0 + 0.2, mid3, 1, o);
    }
  }
  const free = hide.filter((h) => h[2] && !h[2].lock && /^[ds]/.test(h[1])), desk = hide.filter((h) => h[1] === "t2"), lay2 = (n, h) => {
    const [p, s] = h, l = (p.loot || []).find((q) => q.s === s);
    if (l) {
      p.loot.splice(p.loot.indexOf(l), 1);
      p.loot.forEach((q, i) => {
        q.u = p.id + ":" + i;
      });
    }
    put(p, "hkey", s, { n });
  };
  P.keys.forEach((n, i) => {
    const L2 = free.length ? free : desk;
    if (!L2.length) return;
    const h = L2.splice(Math.floor(r() * L2.length), 1)[0];
    lay2(n, h);
  });
  const S = P.S, B0 = building(b.seed, S.i);
  if (S.f === B0.gold && P.bx === S.x0 + hash(b.seed, S.i, 881) % S.w && P.bz === S.z0 + hash(b.seed, S.i, 882) % S.d && free.length) lay2(GOLD, free[Math.floor(r() * free.length)]);
}

// src/world/arcade.js
var isArcade = (bz) => bz < ARCB;
var Z2 = { none: 0, edge: 2, exit: 36, space: 40, rings: 41, food: 42, walk: 43, entry: 44, cine: 45, back: 46 };
var TOPS = { none: 3.1, space: 3.1, rings: 3.1, food: 3.72, walk: 4.8, entry: 7, cine: 5.4, back: 3.1, exit: 3.1 };
var HUE = [[1, 0.13, 0.52], [0.08, 0.76, 1], [0.46, 0.14, 1], [1, 0.74, 0.12], [1, 0.36, 0.09], [1, 0.07, 0.06], [0.16, 1, 0.34], [1, 0.86, 0.74], [0.13, 0.24, 1], [0.92, 0.16, 1]];
var PINK = 0;
var CYAN = 1;
var PURP = 2;
var YEL = 3;
var AMB = 4;
var RED = 5;
var GRN = 6;
var WHI = 7;
var BLU = 8;
var MAG = 9;
var GAMES = 12;
var GLOWS = [CYAN, YEL, PINK, GRN, AMB, BLU, RED, CYAN, MAG, YEL, GRN, WHI];
var isOpenKind = (k) => k === "walk" || k === "food" || k === "entry" || k === "cine";
var U2 = (s, ...a) => hash(s, ...a) / 4294967296;
var malls = /* @__PURE__ */ new Map();
var plans5 = /* @__PURE__ */ new Map();
var PITCHA = 20;
function mall(seed, i) {
  const k = seed + ":" + i;
  let m = malls.get(k);
  if (m) return m;
  const r = rand(seed, i, 6101);
  m = { i, x0: i * PITCHA, w: r.int(9, 12), d: r.int(6, 8) };
  m.z1 = ARCB - 1;
  m.z0 = m.z1 - m.d + 1;
  m.s = m.z0 + Math.floor(m.d / 2);
  m.e = m.x0 + Math.floor(m.w / 2);
  malls.set(k, m);
  if (malls.size > 40) malls.delete(malls.keys().next().value);
  return m;
}
function mallAt(seed, bx, bz) {
  if (!isArcade(bz)) return null;
  const m = mall(seed, Math.floor((bx + 4) / PITCHA));
  return bx >= m.x0 && bx < m.x0 + m.w && bz >= m.z0 && bz <= m.z1 ? m : null;
}
function kindOf3(seed, bx, bz) {
  const m = mallAt(seed, bx, bz);
  if (!m) return "none";
  const dx = bx - m.e, dz = bz - m.s, a = Math.abs(dx), style = U2(seed, Math.floor(bx / 2), Math.floor(bz / 2), 6102) < 0.55 ? "space" : "rings";
  if (!dz) return a === 0 ? "entry" : a % 4 === 2 ? "food" : a % 4 === 0 ? "cine" : "walk";
  if (!dx && Math.abs(dz) === 1) return "rings";
  const q = U2(seed, bx, bz, 6104);
  if (q < 0.1) return "food";
  if (q < 0.17) return "cine";
  if (q < 0.25) return "walk";
  return style;
}
function gaps(seed, bx, bz, ax) {
  const A = kindOf3(seed, bx, bz), B = ax ? kindOf3(seed, bx, bz - 1) : kindOf3(seed, bx - 1, bz);
  if (A === "none" || B === "none") return [];
  const r = rand(seed, bx, bz, ax, 6103), oa = isOpenKind(A), ob = isOpenKind(B);
  if (oa && ob) {
    const w2 = A === "entry" || B === "entry" ? 34 : 40;
    return [[120 - w2, 120 + w2]];
  }
  if (oa !== ob) return [[96, 144]];
  if (r() < 0.34) return [[70, 170]];
  const u = r.int(48, 58), v = r.int(160, 170), w = r.int(20, 28);
  return r() < 0.22 ? [[108, 108 + w]] : [[u, u + w], [v, v + w]];
}
function arcadePlan(seed, bx, bz) {
  const key = seed + ":" + bx + ":" + bz;
  let P = plans5.get(key);
  if (P) return P;
  const m = mallAt(seed, bx, bz), kind = kindOf3(seed, bx, bz), r = rand(seed, bx, bz, 6105);
  P = { bx, bz, kind, mall: m, game: kind === "space" || kind === "rings", none: !m, exits: [], backs: [], cols: [], mach: [], neon: [], lamps: [], signs: [], keep: [], gaps: [], v: Math.floor(r() * 4), top: TOPS[kind] };
  plans5.set(key, P);
  if (plans5.size > 90) plans5.delete(plans5.keys().next().value);
  if (!m) return P;
  const G = P.gaps = [gaps(seed, bx, bz + 1, 1), gaps(seed, bx + 1, bz, 0), gaps(seed, bx, bz, 1), gaps(seed, bx, bz, 0)];
  const kinds = P.next = [kindOf3(seed, bx, bz + 1), kindOf3(seed, bx + 1, bz), kindOf3(seed, bx, bz - 1), kindOf3(seed, bx - 1, bz)];
  P.dead = P.game && r() < 0.16 && !(bx === m.e && Math.abs(bz - m.s) === 1) ? 1 : 0;
  G.forEach((L, s) => {
    for (const [a, b] of L) P.keep.push(s === 0 ? [a - 3, 222, b + 3, 240] : s === 2 ? [a - 3, 0, b + 3, 18] : s === 1 ? [222, a - 3, 240, b + 3] : [0, a - 3, 18, b + 3]);
  });
  if (kind !== "entry") for (let c = 0; c < 4; c++) {
    const sx = c & 1, sz = c >> 1, q = r();
    if (q < 0.13) {
      const w = 11, d = 20, x0 = sx ? 240 - w : 1, z0 = sz ? 240 - d : 1;
      P.exits.push({ x0, z0, x1: x0 + w, z1: z0 + d, sx, sz, nz: sz ? 1 : -1, door: sz ? z0 - 1 : z0 + d, dx: x0 + 5.5 });
    } else if (q < 0.13 + (P.game || kind === "food" ? 0.3 : 0.14)) {
      const w = 34, d = 26, x0 = sx ? 240 - w : 1, z0 = sz ? 240 - d : 1;
      P.backs.push({ x0, z0, x1: x0 + w, z1: z0 + d, sx, sz, door: sz ? z0 - 1 : z0 + d, dx: x0 + 17, seed: hash(seed, bx, bz, c, 6106) });
    }
  }
  for (const e of P.backs) e.lit = U2(e.seed, 1) < 0.75 ? 1 : 0;
  for (const e of P.exits) {
    e.x = e.dx * PX;
    e.zd = (e.sz ? e.z0 : e.z1) * PX;
    P.keep.push([e.x0 - 3, e.z0 - (e.sz ? 12 : 1), e.x1 + 3, e.z1 + (e.sz ? 0 : 12)]);
  }
  for (const e of P.backs) P.keep.push([e.x0 - 1, e.z0 - (e.sz ? 1 : 1), e.x1 + 1, e.z1 + 1], [e.dx - 6, e.door - 9, e.dx + 6, e.door + 10]);
  if (P.game) hallPlan2(P, r);
  else ({ food: foodPlan, walk: walkPlan, entry: entryPlan, cine: cinePlan })[kind](P, r);
  shops(P, kinds, G);
  {
    const rooms = [...P.exits, ...P.backs], in_ = (x, z, y = 3, R2 = 0) => y < 3.13 && rooms.some((e) => x > (e.x0 - 1.4) * PX - R2 && x < (e.x1 + 1.4) * PX + R2 && z > (e.z0 - 1.4) * PX - R2 && z < (e.z1 + 1.4) * PX + R2);
    const bad = (P.halos || []).filter((q) => in_(q[0], q[1], 2.6, q[2]));
    P.neon = P.neon.filter((n) => {
      if (bad.some((q) => Math.abs(Math.hypot(n.a[0] - q[0], n.a[2] - q[1]) - q[2]) < 0.02 && Math.abs(Math.hypot(n.b[0] - q[0], n.b[2] - q[1]) - q[2]) < 0.02)) return false;
      for (const t of [0, 0.25, 0.5, 0.75, 1]) if (in_(n.a[0] + (n.b[0] - n.a[0]) * t, n.a[2] + (n.b[2] - n.a[2]) * t, (n.a[1] + n.b[1]) / 2)) return false;
      return true;
    });
    if (P.halos) P.halos = P.halos.filter((q) => !bad.includes(q));
    if (P.stars) P.stars = P.stars.filter((q) => !in_(q[0], q[1], 2.5, 0.25));
    if (P.spots) P.spots = P.spots.filter((q) => !in_(q[0], q[1], 2.9, 0.1));
  }
  return P;
}
var L3 = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
function tube(P, a, b, c, o = {}) {
  P.neon.push({ a, b, c, cap: 1, r: o.r || 0.013, f: o.f || 0, on: o.on == null ? 1 : o.on, g: o.g == null ? 1 : o.g });
  if (o.w === 0 || o.on === 0) return;
  const l = L3(a, b), n = Math.max(1, Math.round(l / (o.step || 2.6)));
  for (let i = 0; i < n; i++) {
    const k = (i + 0.5) / n;
    glow(P, (a[0] + (b[0] - a[0]) * k) / PX, (a[2] + (b[2] - a[2]) * k) / PX, c, (o.w || 0.3) * Math.min(1, l / n / 2.2), o.R || 34);
  }
}
function ring(P, x, y, z, rad, c, o = {}) {
  const n = o.n || 20, a0 = o.a0 || 0, a1 = o.a1 == null ? Math.PI * 2 : o.a1;
  let p = null;
  for (let i = 0; i <= n; i++) {
    const a = a0 + (a1 - a0) * i / n, q = [x + Math.cos(a) * rad, y, z + Math.sin(a) * rad];
    if (p) P.neon.push({ a: p, b: q, c, ta: [-Math.sin(a - (a1 - a0) / n), 0, Math.cos(a - (a1 - a0) / n)], tb: [-Math.sin(a), 0, Math.cos(a)], r: o.r || 0.013, f: o.f || 0, on: o.on == null ? 1 : o.on, g: o.g == null ? 1 : o.g });
    p = q;
  }
  if (o.w && o.on !== 0) glow(P, x / PX, z / PX, c, o.w, o.R || 38);
}
function glow(P, x, z, c, w, R2 = 34) {
  P.lamps.push({ x, z, c: typeof c === "number" ? HUE[c] : c, w, R: R2 });
}
var inside4 = (K, x0, z0, x1, z1) => K.some((k) => x1 > k[0] && x0 < k[2] && z1 > k[1] && z0 < k[3]);
var MACH = [{ w: 0.68, d: 0.84, h: 1.8 }, { w: 0.74, d: 0.92, h: 1.9 }, { w: 0.74, d: 1.62, h: 1.86 }, { w: 0.62, d: 1.36, h: 1.72 }];
var quadOf = (x, z, w, d, a) => {
  const s = Math.sin(a), c = Math.cos(a);
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [x + c * u * w / 2 + s * v * d / 2, z - s * u * w / 2 + c * v * d / 2]);
};
function meet(A, B, gap = 0.012) {
  for (const P of [A, B]) for (let i = 0; i < 4; i++) {
    const a = P[i], b = P[(i + 1) % 4], nx = b[1] - a[1], nz = a[0] - b[0], l = Math.hypot(nx, nz);
    let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
    for (const p of A) {
      const v = (p[0] * nx + p[1] * nz) / l;
      a0 = Math.min(a0, v);
      a1 = Math.max(a1, v);
    }
    for (const p of B) {
      const v = (p[0] * nx + p[1] * nz) / l;
      b0 = Math.min(b0, v);
      b1 = Math.max(b1, v);
    }
    if (a1 < b0 + gap || b1 < a0 + gap) return false;
  }
  return true;
}
function machine(P, r, x, z, ang, t, n) {
  const M = MACH[t], s = Math.sin(ang), c = Math.cos(ang), d = M.d / PX / 2 + 0.3, X = x + s * d, Z3 = z + c * d, R2 = Math.max(M.w, M.d) / PX / 2 * (Math.abs(s * c) > 0.2 ? 0.92 : 1), hx = Math.abs(c) > 0.9 ? M.w / PX / 2 : Math.abs(s) > 0.9 ? M.d / PX / 2 : R2, hz = Math.abs(c) > 0.9 ? M.d / PX / 2 : Math.abs(s) > 0.9 ? M.w / PX / 2 : R2;
  if (X - hx < 1.2 || Z3 - hz < 1.2 || X + hx > 239.8 || Z3 + hz > 239.8 || inside4(P.keep, X - hx, Z3 - hz, X + hx, Z3 + hz) || P.cols.some((q2) => Math.abs(q2.x - X) < hx + q2.s + 1.2 && Math.abs(q2.z - Z3) < hz + q2.s + 1.2)) return null;
  const me = quadOf(X * PX, Z3 * PX, M.w, M.d, ang);
  for (const o of P.mach) if (Math.abs(o.x - X * PX) < 2.4 && Math.abs(o.z - Z3 * PX) < 2.4 && meet(me, o.me || (o.me = quadOf(o.x, o.z, MACH[o.t].w, MACH[o.t].d, o.a)))) return null;
  const q = { x: X * PX, z: Z3 * PX, a: ang, t, n, on: r() < (P.dead ? 0.16 : 0.8) ? r() < 0.07 ? 2 : 1 : 0, id: P.mach.length, s: Math.floor(r() * 1e3) };
  P.mach.push(q);
  if (q.on) glow(P, X + s * (M.d / PX / 2 + 1.6), Z3 + c * (M.d / PX / 2 + 1.6), GLOWS[n], t === 3 ? 0.13 : 0.2, 15);
  return q;
}
var TYPE = (r) => {
  const q = r();
  return q < 0.36 ? 0 : q < 0.72 ? 1 : q < 0.85 ? 3 : 2;
};
function hallPlan2(P, r) {
  const { kind } = P, sp = kind === "space";
  for (const x of [60, 120, 180]) for (const z of [60, 120, 180]) if (!(x === 120 && z === 120)) P.cols.push({ x, z, s: 2, k: "sq" });
  const used = /* @__PURE__ */ new Set(), pickG = () => {
    let n = Math.floor(r() * GAMES);
    if (used.size > 8) used.clear();
    while (used.has(n)) n = (n + 1) % GAMES;
    used.add(n);
    return n;
  };
  const run = (x, z, ux, uz, ang, len, t) => {
    let p = 0, k = 0;
    while (p < len) {
      const T = t == null ? 0 : t < 2 ? k % 3 === 2 ? 1 - t : t : t, w = MACH[T].w / PX + 0.35;
      if (p + w > len) break;
      if (r() > 0.06) machine(P, r, x + ux * (p + w / 2), z + uz * (p + w / 2), ang, T, pickG());
      p += w;
      k++;
    }
  };
  for (const [n, x, z, ux, uz, a] of [[2, 0, 1, 1, 0, 0], [0, 0, 239.9, 1, 0, Math.PI], [3, 1, 0, 0, 1, Math.PI / 2], [1, 239.9, 0, 0, 1, -Math.PI / 2]]) {
    let p = 5 + r() * 4;
    while (p < 232) {
      const l = 16 + r() * 26;
      if (r() < 0.78) run(x + ux * p, z + uz * p, ux, uz, a, Math.min(l, 235 - p), TYPE(r));
      p += l + 5 + r() * 12;
    }
  }
  const lay2 = P.lay = Math.floor(r() * 4), dbl = (x, z, l, along, t) => {
    if (along) {
      run(x, z + 0.2, 1, 0, 0, l, t);
      run(x, z - 0.2, 1, 0, Math.PI, l, t);
    } else {
      run(x + 0.2, z, 0, 1, Math.PI / 2, l, t);
      run(x - 0.2, z, 0, 1, -Math.PI / 2, l, t);
    }
  };
  if (lay2 === 0) {
    for (const z of [42, 80, 100, 140, 160, 198]) for (const x of [30, 74, 134, 178]) if (r() < 0.4) dbl(x, z, 22 + r() * 16, 1, TYPE(r));
  } else if (lay2 === 1) {
    for (const x of [42, 80, 100, 140, 160, 198]) for (const z of [30, 74, 134, 178]) if (r() < 0.4) dbl(x, z, 22 + r() * 16, 0, TYPE(r));
  } else if (lay2 === 2) {
    for (const [cx, cz] of [[90, 90], [150, 90], [90, 150], [150, 150], [120, 120], [36, 90], [204, 150], [90, 204], [150, 36]]) {
      if (r() < 0.12) continue;
      const t = r() < 0.7 ? 0 : 1, n = 8, R2 = 8.6;
      for (let i = 0; i < n; i++) if (r() > 0.1) machine(P, r, cx + Math.sin(i / n * 6.28319) * (R2 - MACH[t].d / PX - 0.4), cz + Math.cos(i / n * 6.28319) * (R2 - MACH[t].d / PX - 0.4), i / n * 6.28319, t, pickG());
    }
  } else {
    const d = Math.SQRT1_2, s = r() < 0.5 ? 1 : -1;
    for (const [cx, cz] of [[34, 90], [90, 34], [90, 90], [150, 90], [90, 150], [150, 150], [206, 150], [150, 206], [34, 150], [206, 90]]) {
      if (r() < 0.34) continue;
      const l = 25 + r() * 15, t = r() < 0.5 ? 0 : 1, a = s > 0 ? -Math.PI / 4 : Math.PI / 4;
      run(cx - d * l / 2 + Math.sin(a) * 0.6, cz - s * d * l / 2 + Math.cos(a) * 0.6, d, s * d, a, l, t);
      run(cx - d * l / 2 - Math.sin(a) * 0.6, cz - s * d * l / 2 - Math.cos(a) * 0.6, d, s * d, a + Math.PI, l, t);
    }
  }
  if (sp) {
    for (let x = 18; x < 236; x += 34) for (let z = 18; z < 236; z += 34) {
      const o = P.dead ? r() < 0.2 : r() < 0.74, b = r() < 0.16 ? BLU : PURP, al = (Math.round(x / 34) + Math.round(z / 34)) % 2, f = r() < 0.06 ? 1 + Math.floor(r() * 90) : 0, y = 3.02;
      tube(P, [x * PX - (al ? 0.6 : 0), y, z * PX - (al ? 0 : 0.6)], [x * PX + (al ? 0.6 : 0), y, z * PX + (al ? 0 : 0.6)], b, { on: o ? 1 : 0, f, w: 0.95, r: 0.019, R: 45, fix: 1 });
      P.neon[P.neon.length - 1].fix = al ? 1 : 2;
    }
    P.stars = [];
    for (let i = 0; i < 26; i++) {
      const x = 12 + r() * 216, z = 12 + r() * 216;
      if (P.cols.some((q) => Math.hypot(q.x - x, q.z - z) < 7)) continue;
      P.stars.push([x * PX, z * PX, r() < 0.8 ? 1 : 0]);
      if (r() < 0.5) glow(P, x, z, BLU, 0.16, 16);
    }
  } else {
    for (const [x, z] of [[90, 90], [150, 90], [90, 150], [150, 150], [30, 120], [210, 120], [120, 30], [120, 210], [30, 30], [210, 210], [30, 210], [210, 30]]) {
      if (r() < (P.dead ? 0.72 : 0.26)) continue;
      const R2 = 1 + r() * 0.7, c = r() < 0.62 ? CYAN : r() < 0.5 ? MAG : PURP;
      ring(P, x * PX, 2.62, z * PX, R2, c, { n: 26, r: 0.024, w: 1.05, R: 45, f: r() < 0.08 ? 1 + Math.floor(r() * 90) : 0 });
      (P.halos = P.halos || []).push([x * PX, z * PX, R2]);
    }
    P.spots = [];
    for (let i = 0; i < 14; i++) {
      const x = 14 + r() * 212, z = 14 + r() * 212, c = r() < 0.7 ? MAG : AMB;
      if (P.cols.some((q) => Math.hypot(q.x - x, q.z - z) < 7)) continue;
      P.spots.push([x * PX, z * PX, c]);
      glow(P, x, z, c, 0.4, 26);
    }
  }
}
var FCOL = [[56, 98], [120, 98], [184, 98], [56, 142], [120, 142], [184, 142]];
function foodPlan(P, r) {
  for (const [x, z] of FCOL) {
    P.cols.push({ x, z, s: 2.9, k: "rd", r: 0.56 });
    for (const y2 of [2.36, 2.52]) ring(P, x * PX, y2, z * PX, 0.66, YEL, { n: 22, r: 0.012, w: y2 > 2.4 ? 0.34 : 0, R: 26 });
  }
  P.vend = [r() < 0.5, 0, r() < 0.5, 0].map((v) => v ? 1 : 0);
  for (const n of [0, 2]) if (!P.vend[n]) for (const [a, b] of [[14, 44], [196, 226]]) P.keep.push(n ? [a - 2, 0, b + 2, 12] : [a - 2, 228, b + 2, 240]);
  P.steps = [];
  P.slabs = [];
  const f = P.v & 1 ? -1 : 1, E = 27 * PX / 2, y = 3.33;
  for (const s of [0, 1]) {
    const n = s ? -1 : 1, L = [];
    for (let i = 0; i < 7; i++) {
      const x = 26 + i * 27, k = f > 0 ? i : 6 - i, z = s ? 220 - k * 11 : 20 + k * 11, X = x * PX, zz = z * PX, on = r() < 0.94 ? 1 : 0, o = { x: X, z: zz, w: 3.7, d: 2.2, n, on, e: zz - n * 1.52, x0: i ? X - E : 0.2, x1: i < 6 ? X + E : 48 };
      P.steps.push(o);
      L.push(o);
      if (on) glow(P, x, z, CYAN, 0.66, 36);
      const fl = r() < 0.05 ? 40 : 0;
      o.pk = r() < 0.95 ? 1 : 0;
      tube(P, [o.x0 + 0.06, y, o.e + n * 0.07], [o.x1 - 0.06, y, o.e + n * 0.07], PINK, { on: o.pk, w: 0.48, r: 0.017, R: 45, step: 3, f: fl });
    }
    for (let i = 0; i < 6; i++) {
      const a = L[i], b = L[i + 1], x = a.x1, lo = Math.min(a.e, b.e), hi = Math.max(a.e, b.e), side = (n > 0 ? a.e > b.e : a.e < b.e) ? 1 : -1;
      tube(P, [x + side * 0.07, y, lo + 0.1], [x + side * 0.07, y, hi - 0.1], PINK, { on: a.pk, w: 0, r: 0.017 });
    }
    P.slabs.push({ n, L });
  }
  for (const [x, z] of [[120, 120], [40, 120], [200, 120]]) glow(P, x, z, [0.78, 0.6, 0.92], 0.46, 45);
}
var HOLE = { x0: 109, z0: 98, x1: 131, z1: 142 };
function walkPlan(P, r) {
  for (const x of [66, 174]) for (const z of [66, 174]) P.cols.push({ x, z, s: 3, k: "rd", r: 0.6 });
  P.hole = HOLE;
  P.keep.push([HOLE.x0 - 3, HOLE.z0 - 7, HOLE.x1 + 3, HOLE.z1 + 3]);
  const cx = 24, cz = 24;
  for (let i = 0; i < 5; i++) ring(P, cx, 3.62 + i * 0.2, cz, 5.2, CYAN, { n: 40, r: 0.016, w: 0 });
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * 6.28319;
    glow(P, 120 + Math.cos(a) * 28, 120 + Math.sin(a) * 28, CYAN, 0.4, 36);
  }
  P.waves = [];
  for (const s of [0, 1, 2, 3]) for (const [a, b] of [[44, 78], [162, 196]]) {
    if (P.gaps[s].some((g) => g[1] > a - 2 && g[0] < b + 2) || P.keep.some((k) => k.length === 4 && s === 0 && k[3] > 236 && k[0] < b && k[2] > a && k[1] < 218)) continue;
    P.waves.push({ s, a, b });
    const pt = (u, y, o) => {
      const t = u * PX;
      return s === 0 ? [t, y, 48 - o] : s === 2 ? [t, y, 0.2 + o] : s === 1 ? [48 - o, y, t] : [0.2 + o, y, t];
    };
    let p = null;
    const n = 14;
    for (let i = 0; i <= n; i++) {
      const u = a + (b - a) * i / n, q = pt(u, 1.62 + Math.sin(i / n * 6.28319 * (P.v & 1 ? 1 : -1)) * 0.42 + i / n * 0.5, 0.16);
      if (p) tube(P, p, q, PINK, { w: i % 3 === 1 ? 0.46 : 0, r: 0.015, R: 34 });
      p = q;
    }
    for (let i = 0; i < 4; i++) {
      const u = a + 4 + i * (b - a - 8) / 3.4;
      tube(P, pt(u - 2.5, 2.92, 0.3), pt(u + 3.5, 2.92, 0.3), i % 2 ? WHI : CYAN, { w: 0.22, r: 0.012, R: 26 });
    }
  }
  for (const [a, b] of [[[2.52, 2.52], [45.68, 2.52]], [[45.68, 2.52], [45.68, 45.68]], [[45.68, 45.68], [2.52, 45.68]], [[2.52, 45.68], [2.52, 2.52]]]) tube(P, [a[0], 4.36, a[1]], [b[0], 4.36, b[1]], PINK, { w: 0.42, r: 0.017, R: 40, step: 5.4 });
  P.lean = [];
  for (const s of [0, 1, 2, 3]) for (const [u, d] of [[40, 1], [200, -1]]) {
    if (P.gaps[s].some((g) => g[0] < u + 7 && g[1] > u - 7) || r() < 0.3) continue;
    const a = wallOf(s, u * PX - d * 0.55, 3.95, 0.16), b = wallOf(s, u * PX + d * 0.35, 0.62, 0.16);
    if ([...P.exits, ...P.backs].some((e) => b[0] / PX > e.x0 - 3 && b[0] / PX < e.x1 + 3 && b[2] / PX > e.z0 - 3 && b[2] / PX < e.z1 + 3)) continue;
    const c = r() < 0.6 ? PINK : CYAN;
    tube(P, a, b, c, { w: 0.34, r: 0.018, R: 30 });
    P.lean.push([s, u * PX + d * 0.35, c]);
  }
  {
    let i = 0;
    for (const [x, z, al] of [[24, 11.4, 0], [24, 36.8, 0], [12.4, 24, 1], [35.6, 24, 1]]) {
      i++;
      if (r() < 0.3) continue;
      const c = [PINK, YEL, CYAN, GRN][(P.v + i) % 4];
      isle(P, x, z, al ? 1.6 : 2.8, al ? 2.8 : 1.6, 1, [4, 7, 3, 7][(P.v + i) % 4], c);
    }
  }
  for (const [x, z] of [[40, 120], [200, 120], [120, 40], [120, 200], [40, 40], [200, 200], [40, 200], [200, 40]]) glow(P, x, z, r() < 0.5 ? [1, 0.56, 0.74] : [0.86, 0.62, 0.92], 0.4, 45);
}
function entryPlan(P, r) {
  for (const x of [44, 84, 156, 196]) for (const z of [62, 178]) P.cols.push({ x, z, s: 3, k: "rd", r: 0.62 });
  P.big = 1;
  for (const n of [1, -1]) {
    const z = n > 0 ? 0.34 : 47.86;
    for (let i = 0; i < 9; i++) {
      const y = 3.62 + i * 0.266, out = 8.4, inn = i < 1 || i > 7 ? 0 : 4.7;
      if (!inn) tube(P, [24 - out, y, z], [24 + out, y, z], RED, { w: i ? 0 : 0.5, r: 0.013, R: 45, step: 3.5 });
      else for (const s of [-1, 1]) tube(P, [24 + s * inn, y, z], [24 + s * out, y, z], i % 2 ? RED : AMB, { w: i === 4 ? 0.3 : 0, r: 0.012, R: 45, step: 4 });
    }
    for (const x of [-5.4, -1.8, 1.8, 5.4]) tube(P, [24 + x, 0.1, z + n * 0.04], [24 + x, 3, z + n * 0.04], WHI, { w: 0.3, r: 0.02, R: 26 });
    for (const x of [96, 120, 144]) glow(P, x, n > 0 ? 9 : 231, RED, 0.7, 45);
  }
  for (const [x, z] of [[60, 120], [120, 120], [180, 120], [60, 60], [180, 60], [60, 180], [180, 180], [24, 24], [216, 24], [24, 216], [216, 216], [120, 70], [120, 170]]) glow(P, x, z, [1, 0.27, 0.1], 0.42, 45);
}
var CIRC = [[-3.3, -2.2, 1.5, CYAN], [-1.2, -1, 1.9, CYAN], [1.6, -2.4, 1.1, PURP], [2.9, 0.6, 1.7, CYAN], [0.3, 2, 1.2, PURP], [-2.8, 2.1, 1.35, YEL], [4.3, 2.8, 0.9, PURP], [-4.6, 0.1, 0.8, PURP]];
function cinePlan(P, r) {
  for (const x of [70, 170]) for (const z of [70, 170]) {
    P.cols.push({ x, z, s: 2.4, k: "rd", r: 0.46 });
    for (const y of [4.6, 4.86]) ring(P, x * PX, y, z * PX, 0.6, PURP, { n: 20, r: 0.016, w: y > 4.7 ? 0.5 : 0, R: 34 });
  }
  isle(P, 24, 24, 6.4, 2.6, 0, 1, YEL);
  for (const [cx, cz] of [[24, 24], [24, 8.6], [24, 39.4], [8.6, 24], [39.4, 24]]) for (const [i, [x, z, R2, c]] of CIRC.entries()) ring(P, cx + x, 5.22 - i * 0.034, cz + z, R2, c, { n: 22, r: 0.012, w: R2 > 1.4 ? 0.34 : 0.16, R: 36 });
  const Y = [[3.36, PURP], [3.86, YEL], [4.24, PURP], [2.66, CYAN], [2.58, AMB]];
  for (const s of [0, 1, 2, 3]) {
    const L = P.gaps[s];
    for (const [y, c] of Y) {
      const E = y < 3.1 ? [[1, ...L[0] ? [L[0][0] - 2] : [239]], ...L[0] ? [[L[0][1] + 2, 239]] : []] : [[1, 239]];
      for (const [a, b] of E) {
        const o = y < 3 ? 0.1 : 0.34, p = (u) => s === 0 ? [u * PX, y, 48 - o] : s === 2 ? [u * PX, y, 0.2 + o] : s === 1 ? [48 - o, y, u * PX] : [0.2 + o, y, u * PX];
        tube(P, p(a), p(b), c, { w: y === 3.86 ? 0.26 : y === 4.24 ? 0.32 : 0, r: 0.013, R: 40, step: 4.4 });
      }
    }
  }
}
function isle(P, x, z, w, d, t, n, c) {
  const X = x / PX, Z3 = z / PX, W = w / PX / 2, D = d / PX / 2;
  if (P.keep.some((k) => X + W + 3 > k[0] && X - W - 3 < k[2] && Z3 + D + 3 > k[1] && Z3 - D - 3 < k[3]) || P.cols.some((k) => Math.abs(k.x - X) < W + 7 && Math.abs(k.z - Z3) < D + 7)) return;
  (P.isles = P.isles || []).push({ x, z, w, d, t, n, c });
  P.keep.push([X - W - 6, Z3 - D - (t ? 6 : 15), X + W + 6, Z3 + D + (t ? 6 : 15)]);
  const y = t ? 2.3 : 2.4, a = w / 2 + 0.2, b = d / 2 + 0.2;
  for (const [p, q] of [[[-a, -b], [a, -b]], [[a, -b], [a, b]], [[a, b], [-a, b]], [[-a, b], [-a, -b]]]) for (const [h, k, g] of [[y - 0.02, c, 0.5], [y + 0.66, t ? c : PURP, 0]]) tube(P, [x + p[0], h, z + p[1]], [x + q[0], h, z + q[1]], k, { w: g, r: 0.014, R: 26, step: 3 });
}
var NAMES = 6;
function shops(P, kinds, G) {
  if (P.game || P.kind === "entry") return;
  for (let s = 0; s < 4; s++) if (G[s].length && kinds[s] !== "none" && kinds[s] !== "entry" && kinds[s] !== P.kind && !(kinds[s] === "walk" && P.kind !== "cine" && P.kind !== "food")) {
    if (kinds[s] === "walk") continue;
    const to = { food: 8, cine: 9 }[kinds[s]], z = 0.06, h = 3.48, at2 = [[24, 48 - z], [48 - z, 24], [24, 0.2 + z], [0.2 + z, 24]][s];
    P.signs.push({ s, x: at2[0], z: at2[1], y: h, n: to || hash(P.bx, P.bz, s, 6107) % NAMES, c: to === 8 ? PINK : to === 9 ? CYAN : [PINK, CYAN, YEL, GRN, PURP, AMB][hash(P.bx, P.bz, s, 6108) % 6] });
  }
}
var wallOf = (s, u, y, o) => s === 0 ? [u, y, 48 - o] : s === 2 ? [u, y, 0.2 + o] : s === 1 ? [48 - o, y, u] : [0.2 + o, y, u];
function makeArcade(seed, bx, bz, LAMP2, stuff) {
  const P = arcadePlan(seed, bx, bz), M = new Uint8Array(BL * BL).fill(WALL), R2 = new Int16Array(BL * BL).fill(-1), Q = new Uint8Array(BL * BL), lamps2 = [], rooms = [], b = { seed, bx, bz, st: "arcade", M, R: R2, Q, rooms, doors: [], dark: 1, lamps: lamps2, props: [], decals: [], holes: [], arc: 1, P, glow: P.neon };
  if (P.none) {
    rooms.push({ n: 0, x0: 0, z0: 0, x1: 1, z1: 1, big: 1, links: 1, use: "none" });
    return b;
  }
  const f = (x0, z0, x1, z1, v, zone) => {
    x0 = Math.max(0, Math.round(x0));
    z0 = Math.max(0, Math.round(z0));
    x1 = Math.min(BL, Math.round(x1));
    z1 = Math.min(BL, Math.round(z1));
    for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) {
      if (v != null) M[z * BL + x] = v;
      if (zone != null) Q[z * BL + x] = zone;
    }
  }, room = (x0, z0, x1, z1, use) => {
    const q = { n: rooms.length, x0, z0, x1, z1, big: (x1 - x0) * (z1 - z0), links: 1, use };
    rooms.push(q);
    for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) R2[z * BL + x] = q.n;
  };
  f(1, 1, BL, BL, OPEN, Z2[P.kind]);
  room(0, 0, BL, BL, P.kind);
  for (const [a, c] of P.gaps[3]) f(0, a, 1, c, OPEN, Z2[P.kind]);
  for (const [a, c] of P.gaps[2]) f(a, 0, c, 1, OPEN, Z2[P.kind]);
  for (const c of P.cols) {
    if (c.k === "sq") f(c.x - c.s, c.z - c.s, c.x + c.s, c.z + c.s, WALL, 0);
    else {
      const r22 = (c.r / PX) ** 2;
      for (let z = -4; z < 4; z++) for (let x = -4; x < 4; x++) if ((x + 0.5) ** 2 + (z + 0.5) ** 2 < r22) M[(c.z + z) * BL + c.x + x] = COL;
    }
  }
  const box = (e, zone, v, w) => {
    f(e.x0 - (e.sx ? 1 : 0), e.z0 - (e.sz ? 1 : 0), e.x1 + (e.sx ? 0 : 1), e.z1 + (e.sz ? 0 : 1), WALL, 0);
    f(e.x0, e.z0, e.x1, e.z1, OPEN, zone);
    f(e.dx - w, e.door, e.dx + w, e.door + 1, v, Z2.edge);
  };
  for (const e of P.exits) {
    box(e, Z2.exit, LINTEL, 2.5);
    room(e.x0, e.z0, e.x1, e.z1, "exit");
    lamps2.push({ x: e.dx, z: (e.z0 + e.z1) / 2, s: LAMP2.on, w: 0.8, hid: 1, c: [1, 0.92, 0.62], R: 34 });
    glow2(lamps2, LAMP2, e.dx, e.door + (e.sz ? -3 : 4), HUE[RED], 0.22, 18);
  }
  for (const e of P.backs) {
    box(e, Z2.back, DOORX, 2.5);
    room(e.x0, e.z0, e.x1, e.z1, "staff");
    if (e.lit) lamps2.push({ x: (e.x0 + e.x1) / 2, z: (e.z0 + e.z1) / 2, s: LAMP2.on, w: 0.74, hid: 1, c: [0.8, 0.95, 0.84], R: 40 });
  }
  for (const l of P.lamps) if (![...P.exits, ...P.backs].some((e) => l.x > e.x0 - 1.5 && l.x < e.x1 + 1.5 && l.z > e.z0 - 1.5 && l.z < e.z1 + 1.5)) glow2(lamps2, LAMP2, l.x, l.z, l.c, l.w, l.R);
  stuff && stuff(b, P, rand(seed, bx, bz, 6110));
  return b;
}
var glow2 = (L, LAMP2, x, z, c, w, R2) => L.push({ x, z, s: LAMP2.on, w, hid: 1, c, R: R2 });

// src/world/arcadestuff.js
var SNACK = ["crisps", "crisps", "cookies", "water", "water", "bar", "crackers", "choco", "almond", "fruit"];
var DROP = ["coin", "coin", "coin", "coin", "glow", "note", "crisps", "water", "photo"];
var BACK = ["water", "water", "crisps", "cookies", "can_soup", "can_beans", "battery", "battery", "torch", "aid", "coin", "coin", "coin", "notebook", "satchel", "chalk", "hammer", "glow", "gauze", "scrap", "wire"];
function stuffArcade(b, P, r) {
  const L = b.props, m = (v) => v * PX, add = (k, x, z, rot, o) => {
    const p = { id: b.bx + "," + b.bz + "," + L.length, k, x, z, r: rot, v: Math.floor(r() * 1e3), ...o };
    L.push(p);
    return p;
  }, put = (p, k, s, o) => {
    if (!k || !p || k === "photo") return null;
    const l = { u: p.id + ":" + (p.loot = p.loot || []).length, k, s, ...o };
    if (k === "coin") l.c = r.int(1, 5);
    if (k === "glow") l.c = r.int(1, 3);
    if (k === "scrap" || k === "wire") l.c = r.int(1, 3);
    if (k === "torch" || k === "battery") l.q = Math.round((0.3 + 0.7 * r()) * 100) / 100;
    if (k === "note") l.n = Math.floor(r() * NOTES.length);
    p.loot.push(l);
    return l;
  };
  if (P.none) return;
  const used = [], ok = (x, z, R2) => {
    const X = x / PX, Z3 = z / PX;
    if (X < 3 || Z3 < 3 || X > 237 || Z3 > 237) return false;
    for (let a = 0; a < 12; a++) {
      const i = Math.floor(X + Math.cos(a / 12 * 6.283) * R2 / PX), j = Math.floor(Z3 + Math.sin(a / 12 * 6.283) * R2 / PX);
      if (i < 1 || j < 1 || i > 239 || j > 239 || b.M[j * BL + i]) return false;
    }
    if (b.M[Math.floor(Z3) * BL + Math.floor(X)]) return false;
    if (P.keep.some((k) => X + R2 / PX > k[0] && X - R2 / PX < k[2] && Z3 + R2 / PX > k[1] && Z3 - R2 / PX < k[3])) return false;
    if (P.cols.some((c) => Math.hypot(c.x * PX - x, c.z * PX - z) < R2 + (c.k === "sq" ? 0.6 : P.kind === "food" ? 0.86 : c.r + 0.08))) return false;
    if (P.mach.some((q) => Math.hypot(q.x - x, q.z - z) < R2 + (q.t > 1 ? 1 : 0.66))) return false;
    return !used.some((q) => Math.hypot(q[0] - x, q[1] - z) < q[2] + R2);
  }, take = (x, z, R2) => used.push([x, z, R2]), seats2 = [], ok2 = (X, Z3) => {
    const i = Math.floor(X / PX), j = Math.floor(Z3 / PX);
    return i > 2 && j > 2 && i < 237 && j < 237 && !b.M[j * BL + i] && !P.cols.some((c) => Math.hypot(c.x * PX - X, c.z * PX - Z3) < 1.25) && !P.keep.some((k) => i > k[0] && i < k[2] && j > k[1] && j < k[3]) && !seats2.some((q) => Math.hypot(q[0] - X, q[1] - Z3) < 0.74) && !used.some((q) => q[2] !== 1.15 && Math.hypot(q[0] - X, q[1] - Z3) < q[2] + 0.4) && !used.some((q) => q[2] === 1.15 && Math.hypot(q[0] - X, q[1] - Z3) < 0.74);
  };
  const free = (R2, n = 60) => {
    for (let i = 0; i < n; i++) {
      const x = 1.5 + r() * 45, z = 1.5 + r() * 45;
      if (ok(x, z, R2)) return [x, z];
    }
    return null;
  }, group = (x, z, seats) => {
    add("a_table", x, z, r() * 4, {});
    take(x, z, 1.15);
    const a0 = r() * 6.28;
    for (let i = 0; i < seats; i++) {
      const a = a0 + i / seats * 6.283 + (r() - 0.5) * 0.3, out = r() < 0.16, d = out ? 1.02 + r() * 0.5 : 0.74 + r() * 0.12, X = x + Math.sin(a) * d, Z3 = z + Math.cos(a) * d;
      if (out && !ok2(X, Z3)) continue;
      seats2.push([X, Z3]);
      add("a_chair", X, Z3, (a / 1.5708 + 2 + (out ? (r() - 0.5) * 1.4 : (r() - 0.5) * 0.2) + 8) % 4, {});
    }
  };
  if (P.kind === "food") {
    const w = P.v >> 1 ? 1 : -1;
    for (let x = 5; x < 44; x += 3.4) for (let z = 5; z < 44; z += 3.4) {
      const X = x + (r() - 0.5) * 0.9, Z3 = z + (r() - 0.5) * 0.9, e = w > 0 ? Z3 / 48 : 1 - Z3 / 48;
      if (r() < (e < 0.3 ? 0.62 : e < 0.42 ? 0.22 : e > 0.86 ? 0.3 : 0.02) && ok(X, Z3, 1.25)) group(X, Z3, r.int(2, 4));
    }
    for (let i = 0; i < 4; i++) {
      const q = free(0.75);
      if (q) {
        add(r() < 0.55 ? "a_bin" : "a_kiosk", q[0], q[1], Math.floor(r() * 4), {});
        take(q[0], q[1], 0.8);
      }
    }
    for (const [n, x, z, rot] of [[2, 5.2 + r() * 6, 0.2, 0], [0, 36 + r() * 6, 48, 2]]) if (P.vend[n] && !P.gaps[n].some((g) => m(g[0]) < x + 1 && m(g[1]) > x - 1) && ok(x, z + (n ? 0.8 : -0.8), 0.5)) {
      const v = add("vending", x, z + (n ? 0.44 : -0.44), rot, { power: r() < 0.8 ? 1 : 0, stock: [] });
      for (let i = r.int(2, 5); i-- > 0; ) v.stock.push(r.pick(SNACK));
    }
  } else if (P.kind === "walk") {
    const cx = (m(HOLE.x0) + m(HOLE.x1)) / 2;
    for (const s of [-1, 1]) add("a_esc", cx + s * 0.98, m(HOLE.z0) + 1.02, 0, {});
    for (const [x, z, a] of [[9, 24, 1], [39, 24, 3], [24, 8, 0], [24, 40, 2], [17, 24, 1], [31, 24, 3]]) if (r() < 0.85 && ok(x, z, 0.9)) {
      add("a_bench", x, z, a + 0, {});
      take(x, z, 1);
      if (r() < 0.4) {
        const p = add("spot", x + 0.6, z + 0.8, 0);
        put(p, r.pick(DROP), "f", { a: r() * 6 });
      }
    }
    for (const x of [10, 38]) for (const z of [10, 38]) if (r() < 0.8) {
      const X = x + r() * 2, Z3 = z + r() * 2;
      if (ok(X, Z3, 0.5)) {
        add("a_plant", X, Z3, r() * 4, {});
        take(X, Z3, 0.6);
      }
    }
    for (let i = 0; i < 3; i++) {
      const q = free(0.6);
      if (q) {
        add("a_totem", q[0], q[1], Math.floor(r() * 4), { ad: Math.floor(r() * 8) });
        take(q[0], q[1], 0.8);
      }
    }
    if (r() < 0.7) {
      const q = free(0.6);
      if (q) add("a_bin", q[0], q[1], Math.floor(r() * 4), {});
    }
  } else if (P.kind === "entry") {
    for (const x of [44, 84, 156, 196]) for (const z of [80, 160]) if (r() < 0.75) {
      const X = m(x) + (x < 120 ? 1.2 : -1.2), Z3 = m(z);
      if (ok(X, Z3, 0.4)) {
        add("a_plant", X, Z3, r() * 4, {});
        take(X, Z3, 0.5);
      }
    }
    for (const [x, z, a] of [[18, 24, 1], [30, 24, 3]]) if (ok(x, z, 0.9)) {
      add("a_bench", x, z, a, {});
      take(x, z, 1);
    }
    for (const s of [-1, 1]) {
      const X = 24 + s * 8.2;
      if (ok(X, 5, 0.5)) {
        add("a_totem", X, 5, 0, { ad: Math.floor(r() * 8) });
        take(X, 5, 0.8);
      }
    }
    const c = add("a_change", 24 + 10.5, 0.52, 0, {});
    void c;
  } else if (P.kind === "cine") {
    {
      const q = free(1.1);
      if (q) {
        add("a_prize", q[0], q[1], Math.floor(r() * 4), {});
        take(q[0], q[1], 1.3);
      }
    }
    for (let i = 0; i < 2; i++) {
      const q = free(0.8);
      if (q) {
        add(i ? "a_bin" : "a_kiosk", q[0], q[1], Math.floor(r() * 4), {});
        take(q[0], q[1], 0.9);
      }
    }
    for (let i = 0; i < 7; i++) {
      const q = free(1.25);
      if (q) group(q[0], q[1], r.int(2, 3));
    }
    for (let i = 0; i < 4; i++) {
      const q = free(0.6);
      if (q) {
        add("a_totem", q[0], q[1], Math.floor(r() * 4), { ad: Math.floor(r() * 8) });
        take(q[0], q[1], 0.8);
      }
    }
    for (let i = 0; i < 3; i++) {
      const q = free(0.95);
      if (q) {
        add("a_bench", q[0], q[1], Math.floor(r() * 2), {});
        take(q[0], q[1], 1);
      }
    }
  } else {
    for (let i = r.int(1, 2); i-- > 0; ) {
      const q = free(1.35);
      if (q) {
        add("a_hock", q[0], q[1], Math.floor(r() * 2), {});
        take(q[0], q[1], 1.4);
      }
    }
    for (let i = r.int(2, 4); i-- > 0; ) {
      const q = free(0.75);
      if (q) {
        add("a_claw", q[0], q[1], Math.floor(r() * 4), { lit: r() < 0.8 ? 1 : 0 });
        take(q[0], q[1], 0.9);
      }
    }
    if (r() < 0.6) {
      const q = free(0.6);
      if (q) {
        add("a_change", q[0], q[1], Math.floor(r() * 4), {});
        take(q[0], q[1], 0.7);
      }
    }
    if (r() < 0.45) {
      const q = free(1.1);
      if (q) {
        const p = add("a_prize", q[0], q[1], Math.floor(r() * 4), {});
        take(q[0], q[1], 1.2);
        if (r() < 0.6) put(p, r.pick(["glow", "choco", "mbox", "bonbon", "coin"]), "t0");
      }
    }
    for (const q of P.mach) if (q.t < 2 && r() < 0.05) {
      const x = q.x + Math.sin(q.a) * 0.95 + (r() - 0.5) * 0.3, z = q.z + Math.cos(q.a) * 0.95 + (r() - 0.5) * 0.3;
      if (!P.mach.some((o) => o !== q && Math.hypot(o.x - x, o.z - z) < (o.t > 1 ? 1.2 : 0.85)) && !used.some((u) => Math.hypot(u[0] - x, u[1] - z) < u[2] + 0.3) && !b.M[Math.floor(z / PX) * BL + Math.floor(x / PX)]) add("a_stool", x, z, 0, {});
    }
  }
  for (let i = P.kind === "food" ? 5 : 3; i-- > 0; ) {
    const q = free(0.25);
    if (q && r() < 0.75) {
      const p = add("spot", q[0], q[1], 0);
      put(p, P.kind === "food" ? r.pick([...SNACK, "coin", "coin"]) : r.pick(DROP), "f", { a: r() * 6.28 });
    }
  }
  for (const e of P.exits) void e;
  for (const e of P.backs) {
    const s = e.sz ? -1 : 1, z = m(e.door + 0.5), rot = e.sz ? 0 : 2;
    add("a_door", m(e.dx), z, rot, { side: r() < 0.5 ? 1 : -1, open: r() < 0.3 ? 0.4 + r() : 0 });
    const x0 = m(e.x0), x1 = m(e.x1), zb = m(e.sz ? e.z1 : e.z0), back = (d) => zb + s * d;
    const face = e.sz ? 2 : 0;
    let x = x0 + 0.75;
    const n = r.int(1, 2);
    for (let i = 0; i < n; i++) {
      const p = add("shelf", x, back(0.27), face, {});
      for (const sl of [0, 2, 3, 5, 6]) if (r() < 0.42) put(p, r.pick(BACK), "s" + sl);
      x += 1.15;
    }
    if (r() < 0.75) {
      const d = add("desk", x1 - 1, back(0.42), face, {});
      for (const q of ["d0", "d1", "d2", "t0"]) if (r() < 0.4) put(d, r.pick(["coin", "coin", "pencil", "battery", "note", "bar", "torch", "chalk"]), q);
      add("chair", x1 - 1, back(1.15), (face + 2) % 4, {});
    }
    for (let i = r.int(1, 3); i-- > 0; ) {
      const c = add("box", x0 + 0.45 + r() * 0.5, back(2 + i * 0.62), 1, {});
      if (r() < 0.6) put(c, r.pick(BACK), "s0");
      if (r() < 0.4) put(c, r.pick(SNACK), "s1");
    }
    if (r() < 0.5) {
      const l = add("locker", x1 - 0.3, back(2.6), 3, {});
      for (const q of ["s0", "s3", "s5"]) if (r() < 0.4) put(l, r.pick(BACK), q);
    }
  }
}

// src/world/gen.js
var TH = 1;
function styleOf(seed, bx, bz) {
  if (Math.abs(bx) + Math.abs(bz) === 0) return "classic";
  const a = vnoise(seed + 11, bx * 0.43 + 0.37, bz * 0.43 + 0.71), b = vnoise(seed + 23, bx * 0.61, bz * 0.61), r = hash(seed, bx, bz, 5) / 4294967296;
  if (isHall(seed, bx, bz)) return "hall";
  if (r > 0.93) return "vast";
  if (r < 0.055) return "office";
  if (a > 0.63) return b > 0.5 ? "pillars" : "open";
  if (a < 0.33) return b > 0.52 ? "cramped" : "long";
  return r > 0.86 ? "pillars" : "classic";
}
function darkOf(seed, bx, bz) {
  if (Math.abs(bx) <= 1 && Math.abs(bz) <= 1) return 0;
  const d = vnoise(seed + 41, bx * 0.55 + 9.3, bz * 0.55 + 4.1);
  return d > 0.9 ? 1 : d > 0.85 ? 0.55 : 0;
}
var STYLE = {
  classic: { min: 13, max: 44, hall: 0.3, open: 0.42, extra: 0.62, wide: 0.62 },
  pillars: { min: 34, max: 110, hall: 0.12, open: 0.55, extra: 0.8, wide: 0.8 },
  open: { min: 40, max: 160, hall: 0.05, open: 0.6, extra: 0.9, wide: 0.85 },
  vast: { min: 96, max: 260, hall: 0, open: 0.7, extra: 0.95, wide: 0.95 },
  hall: { min: 300, max: 300, hall: 0, open: 0, extra: 0.6, wide: 0.75 },
  cramped: { min: 7, max: 22, hall: 0.42, open: 0.18, extra: 0.42, wide: 0.3 },
  long: { min: 9, max: 70, hall: 0.72, open: 0.2, extra: 0.4, wide: 0.45 },
  office: { min: 15, max: 32, hall: 0.4, open: 0.1, extra: 0.35, wide: 0.12 }
};
function partition(seed, bx, bz) {
  const st = styleOf(seed, bx, bz), S = STYLE[st], r = rand(seed, bx, bz, 1), rooms = [], q3 = (v) => Math.round(v / 3) * 3;
  const put = (x0, z0, x1, z1, hall) => {
    rooms.push({ x0, z0, x1, z1, hall: !!hall, n: rooms.length });
  };
  const cut = (x0, z0, x1, z1, depth) => {
    const w = x1 - x0, h = z1 - z0, big = Math.max(w, h), lim = S.min + (S.max - S.min) * r() * (0.5 + 0.5 * r());
    if (w <= lim && h <= lim || depth > 9 || big < S.min * 2 + 2 || Math.min(w, h) < 6) return put(x0, z0, x1, z1, Math.min(w, h) < 12 && big > 26);
    const alongX = w === h ? r() < 0.5 : r() < 0.86 ? w > h : w <= h, len = alongX ? w : h;
    if (len < S.min * 2 + 2) return put(x0, z0, x1, z1, Math.min(w, h) < 12 && big > 26);
    const th = r() < 0.72 ? 1 : r() < 0.75 ? 2 : 4, cross = alongX ? h : w;
    if (r() < S.hall && len > S.min * 2 + 14 && cross > 24) {
      const cw = r.pick(st === "cramped" ? [5, 6, 6, 7] : [7, 8, 9, 10, 12]), a2 = S.min + q3(r() * (len - S.min * 2 - cw - 2 * th));
      const p = a2 + th, e = p + cw;
      if (alongX) {
        cut(x0, z0, x0 + a2, z1, depth + 1);
        put(x0 + p, z0, x0 + e, z1, true);
        cut(x0 + e + th, z0, x1, z1, depth + 1);
      } else {
        cut(x0, z0, x1, z0 + a2, depth + 1);
        put(x0, z0 + p, x1, z0 + e, true);
        cut(x0, z0 + e + th, x1, z1, depth + 1);
      }
      return;
    }
    const a = Math.max(S.min, Math.min(len - S.min - th, q3(len * (0.25 + 0.5 * r()))));
    if (alongX) {
      cut(x0, z0, x0 + a, z1, depth + 1);
      cut(x0 + a + th, z0, x1, z1, depth + 1);
    } else {
      cut(x0, z0, x1, z0 + a, depth + 1);
      cut(x0, z0 + a + th, x1, z1, depth + 1);
    }
  };
  cut(TH, TH, BL, BL, 0);
  return { st, rooms };
}
var parts = /* @__PURE__ */ new Map();
function partOf(seed, bx, bz) {
  const k = seed + ":" + bx + ":" + bz;
  let p = parts.get(k);
  if (!p) {
    p = partition(seed, bx, bz);
    parts.set(k, p);
    if (parts.size > 160) parts.delete(parts.keys().next().value);
  }
  return p;
}
function join(r, S, s0, s1, must) {
  const L = s1 - s0;
  if (L < 5) return null;
  if (!must && !r.chance(S.extra)) return null;
  const v = r();
  if (v < S.open && L >= 7) {
    const stub = L > 16 && r.chance(0.6);
    const a2 = stub ? r.int(2, Math.floor(L * 0.3)) : 0, b = stub && r.chance(0.6) ? r.int(2, Math.floor(L * 0.3)) : 0;
    return { a: s0 + a2, b: s1 - b, t: OPEN, w: "open" };
  }
  if (r.chance(S.wide) && L >= 10) {
    const w2 = Math.min(L - 2, r.int(7, 20)), a2 = s0 + 1 + Math.floor(r() * (L - w2 - 1));
    return { a: a2, b: a2 + w2, t: r.chance(0.4) ? LINTEL : OPEN, w: "wide" };
  }
  const w = r.chance(0.8) ? 5 : 6;
  if (L < w) return null;
  const a = L <= w + 2 ? s0 : s0 + 1 + Math.floor(r() * (L - w - 1));
  return { a, b: a + w, t: LINTEL, w: "door" };
}
var overlap = (a0, a1, b0, b1) => [Math.max(a0, b0), Math.min(a1, b1)];
function sideJoins(seed, bx, bz, side) {
  const A = partOf(seed, side ? bx : bx - 1, side ? bz - 1 : bz), B = partOf(seed, bx, bz), r = rand(seed, bx, bz, 50 + side), S = STYLE[B.st], pairs = [];
  A.rooms.forEach((a) => {
    if ((side ? a.z1 : a.x1) !== BL) return;
    B.rooms.forEach((b) => {
      if ((side ? b.z0 : b.x0) !== TH) return;
      const o = side ? overlap(a.x0, a.x1, b.x0, b.x1) : overlap(a.z0, a.z1, b.z0, b.z1);
      if (o[1] - o[0] >= 5) pairs.push([a, b, o]);
    });
  });
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    const t = pairs[i];
    pairs[i] = pairs[j];
    pairs[j] = t;
  }
  const out = [];
  pairs.forEach((p, i) => {
    const j = join(r, S, p[2][0], p[2][1], out.length < 2 || i < 2);
    if (j) {
      j.ra = p[0].n;
      j.rb = p[1].n;
      out.push(j);
    }
  });
  return out;
}
var blocks = /* @__PURE__ */ new Map();
function block(seed, bx, bz, opt) {
  const b = raw(seed, bx, bz, opt);
  return seed === MENU ? b : thin(stock(b), opt);
}
function raw(seed, bx, bz, opt) {
  const k = seed + ":" + bx + ":" + bz;
  let b = blocks.get(k);
  if (b) return b;
  b = isHills(bz) ? makeHills(seed, bx, bz, ITEMS) : isPool(bz) ? makePool(seed, bx, bz, LAMP) : isArcade(bz) ? makeArcade(seed, bx, bz, LAMP, stuffArcade) : isHotel(bz) ? makeHotel(seed, bx, bz, LAMP, stuffHotel) : make(seed, bx, bz, opt || {});
  blocks.set(k, b);
  if (blocks.size > 40) blocks.delete(blocks.keys().next().value);
  return b;
}
function make(seed, bx, bz, opt) {
  const { st, rooms: plan } = partOf(seed, bx, bz), rooms = plan.map((q) => ({ ...q })), S = STYLE[st], r = rand(seed, bx, bz, 2), M = new Uint8Array(BL * BL).fill(WALL), R2 = new Int16Array(BL * BL).fill(-1), keep = [], doors = [];
  const fill = (x0, z0, x1, z1, v) => {
    x0 = Math.max(0, x0);
    z0 = Math.max(0, z0);
    x1 = Math.min(BL, x1);
    z1 = Math.min(BL, z1);
    for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) M[z * BL + x] = v;
  };
  rooms.forEach((q) => {
    fill(q.x0, q.z0, q.x1, q.z1, OPEN);
    for (let z = q.z0; z < q.z1; z++) for (let x = q.x0; x < q.x1; x++) R2[z * BL + x] = q.n;
    q.links = 0;
  });
  const open = (alongZ, w0, w1, j) => {
    if (alongZ) {
      fill(w0, j.a, w1, j.b, j.t);
      keep.push([w0 - 6, j.a - 1, w1 + 6, j.b + 1]);
    } else {
      fill(j.a, w0, j.b, w1, j.t);
      keep.push([j.a - 1, w0 - 6, j.b + 1, w1 + 6]);
    }
    if (j.w === "door" && w1 - w0 <= 2) doors.push(alongZ ? { x: (w0 + w1) / 2, z: (j.a + j.b) / 2, w: j.b - j.a, th: w1 - w0, az: true } : { x: (j.a + j.b) / 2, z: (w0 + w1) / 2, w: j.b - j.a, th: w1 - w0, az: false });
  };
  const adj = [];
  for (let i = 0; i < rooms.length; i++) for (let j = i + 1; j < rooms.length; j++) {
    const a = rooms[i], b2 = rooms[j];
    let o;
    for (const [p, q] of [[a, b2], [b2, a]]) {
      if (q.x0 - p.x1 >= 1 && q.x0 - p.x1 <= 4) {
        o = overlap(a.z0, a.z1, b2.z0, b2.z1);
        if (o[1] - o[0] >= 5) adj.push({ i, j, z: true, w0: p.x1, w1: q.x0, o });
      }
      if (q.z0 - p.z1 >= 1 && q.z0 - p.z1 <= 4) {
        o = overlap(a.x0, a.x1, b2.x0, b2.x1);
        if (o[1] - o[0] >= 5) adj.push({ i, j, z: false, w0: p.z1, w1: q.z0, o });
      }
    }
  }
  for (let i = adj.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    const t = adj[i];
    adj[i] = adj[j];
    adj[j] = t;
  }
  const uf = rooms.map((_, i) => i), find = (i) => {
    while (uf[i] !== i) i = uf[i] = uf[uf[i]];
    return i;
  };
  const extra = [];
  adj.forEach((e) => {
    if (find(e.i) !== find(e.j)) {
      const j = join(r, S, e.o[0], e.o[1], true);
      if (j) {
        uf[find(e.i)] = find(e.j);
        open(e.z, e.w0, e.w1, j);
        rooms[e.i].links++;
        rooms[e.j].links++;
      }
    } else extra.push(e);
  });
  extra.forEach((e) => {
    const j = join(r, S, e.o[0], e.o[1], false);
    if (j) {
      open(e.z, e.w0, e.w1, j);
      rooms[e.i].links++;
      rooms[e.j].links++;
    }
  });
  for (let s = 0; s < 2; s++) {
    sideJoins(seed, bx, bz, s).forEach((j) => {
      open(s === 0, 0, TH, j);
      rooms[j.rb].links++;
    });
    sideJoins(seed, s ? bx : bx + 1, s ? bz + 1 : bz, s).forEach((j) => {
      rooms[j.ra].links++;
      if (s === 0) keep.push([BL - 6, j.a - 1, BL, j.b + 1]);
      else keep.push([j.a - 1, BL - 6, j.b + 1, BL]);
    });
  }
  const free = (x0, z0, x1, z1) => !keep.some((k) => x0 < k[2] && x1 > k[0] && z0 < k[3] && z1 > k[1]);
  const spawnBlock = bx === 0 && bz === 0;
  const hall = st === "hall" ? hallPlan(seed, bx, bz) : null;
  if (hall) drawHall(hall, fill, WALL);
  else rooms.forEach((q) => {
    const w = q.x1 - q.x0, h = q.z1 - q.z0, m = Math.min(w, h), put = (x0, z0, x1, z1, v) => {
      if (x0 >= q.x0 && z0 >= q.z0 && x1 <= q.x1 && z1 <= q.z1 && free(x0, z0, x1, z1)) {
        fill(x0, z0, x1, z1, v);
        return true;
      }
      return false;
    };
    q.big = w * h;
    if (q.hall || m < 12) {
      if (Math.max(w, h) > 40 && r.chance(0.4)) {
        const n2 = r.int(1, 3);
        for (let i = 0; i < n2; i++) if (w > h) {
          const x = q.x0 + r.int(6, w - 8);
          fill(x, q.z0, x + 1, q.z1, LINTEL);
        } else {
          const z = q.z0 + r.int(6, h - 8);
          fill(q.x0, z, q.x1, z + 1, LINTEL);
        }
      }
      return;
    }
    if (m >= 24 && r.chance(st === "pillars" ? 0.92 : st === "vast" ? 0.5 : st === "open" ? 0.6 : 0.34)) {
      const s = r.pick([3, 3, 4, 5, 6, 6]), gx = r.pick([15, 18, 21, 24]), gz = r.pick([15, 18, 21, 24]), ox = r.int(6, 12), oz = r.int(6, 12), miss = 0.08 + 0.25 * r();
      for (let x = q.x0 + ox; x + s + 4 < q.x1; x += gx) for (let z = q.z0 + oz; z + s + 4 < q.z1; z += gz) {
        if (r.chance(miss)) continue;
        const lx = r.chance(0.07) ? s + r.int(3, 9) : s, lz = r.chance(0.07) ? s + r.int(3, 9) : s;
        put(x, z, Math.min(x + lx, q.x1 - 4), Math.min(z + lz, q.z1 - 4), WALL);
      }
    }
    const n = st === "vast" ? r.int(0, 3) : Math.min(9, Math.round(w * h / 520 * (0.5 + r()) * (st === "cramped" ? 1.5 : 1)));
    for (let i = 0; i < n; i++) {
      const v = r(), t = r.chance(0.7) ? 1 : r.int(2, 4), L = Math.min(r.int(5, 20), m - 5);
      if (v < 0.42) {
        const d = r.int(0, 3), a = r.int(5, (d < 2 ? h : w) - 6), f = r.chance(0.12) ? LOW : WALL;
        if (d === 0) put(q.x0, q.z0 + a, q.x0 + L, q.z0 + a + t, f);
        else if (d === 1) put(q.x1 - L, q.z0 + a, q.x1, q.z0 + a + t, f);
        else if (d === 2) put(q.x0 + a, q.z0, q.x0 + a + t, q.z0 + L, f);
        else put(q.x0 + a, q.z1 - L, q.x0 + a + t, q.z1, f);
      } else if (v < 0.66) {
        const x = q.x0 + r.int(5, Math.max(5, w - 6)), z = q.z0 + r.int(5, Math.max(5, h - 6)), f = r.chance(0.16) ? LOW : WALL;
        if (r.chance(0.5)) put(x, z, Math.min(x + L, q.x1 - 4), z + t, f);
        else put(x, z, x + t, Math.min(z + L, q.z1 - 4), f);
      } else if (v < 0.9) {
        const a = r.int(4, Math.max(4, Math.floor(w * 0.34))), b2 = r.int(4, Math.max(4, Math.floor(h * 0.34))), c = r.int(0, 3);
        put(c & 1 ? q.x1 - a : q.x0, c & 2 ? q.z1 - b2 : q.z0, c & 1 ? q.x1 : q.x0 + a, c & 2 ? q.z1 : q.z0 + b2, WALL);
      } else {
        const x = q.x0 + r.int(5, Math.max(5, w - 14)), z = q.z0 + r.int(5, Math.max(5, h - 14)), a = r.int(5, 11), b2 = r.int(5, 11);
        if (x + a < q.x1 - 4 && z + b2 < q.z1 - 4 && free(x, z, x + a, z + b2)) {
          put(x, z, x + a, z + 1, WALL);
          put(x, z, x + 1, z + b2, WALL);
        }
      }
    }
  });
  if (spawnBlock) fill(112, 112, 128, 128, OPEN);
  if (seed === MENU && spawnBlock) menuRoom(fill);
  else if (!hall) mend(M, rooms, fill);
  if (hall) rooms.forEach((q) => {
    q.big = (q.x1 - q.x0) * (q.z1 - q.z0);
  });
  const way = seed !== MENU && !hall && isWay(seed, bx, bz);
  if (way) {
    carveWay(fill, OPEN, WALL, LINTEL);
    const g = RINGW + 1;
    for (let i = doors.length; i--; ) {
      const d = doors[i];
      if (d.x > ROOM.x0 - g - 3 && d.x < ROOM.x1 + g + 3 && d.z > ROOM.z0 - g - 3 && d.z < ROOM.z1 + g + 3) doors.splice(i, 1);
    }
    const q = { ...ROOM, hall: false, n: rooms.length, links: 2, use: "way" };
    q.big = (q.x1 - q.x0) * (q.z1 - q.z0);
    rooms.push(q);
    for (let z = q.z0; z < q.z1; z++) for (let x = q.x0; x < q.x1; x++) R2[z * BL + x] = q.n;
  }
  const b = { seed, bx, bz, st, M, R: R2, rooms, doors, dark: hall || way ? 0 : darkOf(seed, bx, bz), hall, way };
  b.lamps = lamps(b, r);
  if (way) {
    for (const l of b.lamps) if (l.x > ROOM.x0 && l.x < ROOM.x1 && l.z > ROOM.z0 && l.z < ROOM.z1) l.s = l.z < ROOM.z0 + 20 && Math.abs(l.x - 120) < 16 ? LAMP.on : (l.x + l.z) % 5 === 0 ? LAMP.dim : LAMP.off;
  }
  furnish(b, DIFF[opt.diff] || DIFF.standard);
  if (seed === MENU && spawnBlock) menuThings(b);
  return b;
}
var MENU = 1296387669;
function menuRoom(fill) {
  fill(96, 98, 190, 152, WALL);
  fill(107, 109, 143, 141, OPEN);
  fill(143, 122, 145, 134, LINTEL);
  fill(145, 104, 186, 148, OPEN);
  fill(158, 112, 162, 116, WALL);
  fill(158, 134, 162, 138, WALL);
  fill(174, 112, 178, 116, WALL);
  fill(174, 134, 178, 138, WALL);
  fill(106, 127, 107, 132, LINTEL);
  fill(98, 127, 106, 132, OPEN);
  fill(98, 100, 102, 150, OPEN);
}
function menuThings(b) {
  const inn = (p) => p.x > 19 && p.x < 38.4 && p.z > 19.4 && p.z < 30.6;
  b.props = b.props.filter((p) => !inn(p));
  b.decals = b.decals.filter((p) => !inn(p));
  b.holes = b.holes.filter((p) => !inn(p));
  const add = (k, x, z, r, o) => b.props.push({ id: "0,0," + (9100 + b.props.length), k, x, z, r, v: 1, ...o });
  b.props.push({ id: "0,0,9001", k: "boombox", x: 27.02, z: 22.12, y: 0.752, r: -0.14, v: 1 });
  add("desk", 27.2, 22.18, 0);
  add("chair", 27.5, 23.1, 0.35);
  add("bin", 28.2, 22.1, 0);
  add("outlet", 23.2, 21.803, 0);
  add("clock", 28.597, 23.2, 3);
  add("papers", 23, 25.8, 1.3);
  add("cooler", 21.62, 23.4, 1, { left: 0 });
  add("vent", 28.597, 26.4, 3);
  b.lamps.forEach((l) => {
    const x = l.x * PX, z = l.z * PX;
    if (x > 21 && x < 29 && z > 21 && z < 29) {
      l.s = z < 24 && x > 23.5 && x < 26.5 ? LAMP.on : z > 25 && x < 25 ? LAMP.dim : LAMP.off;
      if (l.s === LAMP.on) l.w = 1.12;
    } else if (x >= 29 && x < 38 && z > 19 && z < 31) l.s = x < 31 ? LAMP.flick : LAMP.off;
  });
}
function reach(M) {
  const N = BL, F2 = new Uint8Array(N * N), walk = (v) => v === OPEN || v === LINTEL || v === 10;
  for (let z = 1; z < N - 1; z++) for (let x = 1; x < N - 1; x++) {
    let ok = 1;
    for (let a = -1; a <= 1 && ok; a++) for (let b = -1; b <= 1; b++) if (!walk(M[(z + a) * N + x + b])) {
      ok = 0;
      break;
    }
    F2[z * N + x] = ok;
  }
  const C = new Int32Array(N * N), sizes = [0], st = [];
  let n = 0;
  for (let i = 0; i < N * N; i++) {
    if (!F2[i] || C[i]) continue;
    n++;
    let s = 0;
    st.push(i);
    C[i] = n;
    while (st.length) {
      const k = st.pop();
      s++;
      for (const d of [1, -1, N, -N]) if (F2[k + d] && !C[k + d]) {
        C[k + d] = n;
        st.push(k + d);
      }
    }
    sizes.push(s);
  }
  return { C, sizes, n };
}
function mend(M, rooms, fill) {
  for (let pass = 0; pass < 5; pass++) {
    const { C, sizes, n } = reach(M);
    if (n <= 1) return;
    let main = 1;
    for (let i = 2; i <= n; i++) if (sizes[i] > sizes[main]) main = i;
    const bad = /* @__PURE__ */ new Set();
    for (const q of rooms) for (let z = q.z0; z < q.z1; z++) for (let x = q.x0; x < q.x1; x++) {
      const c = C[z * BL + x];
      if (c && c !== main) {
        if (sizes[c] < 30) {
          M[z * BL + x] = M[z * BL + x] === OPEN ? OPEN : M[z * BL + x];
          bad.add(q);
        } else bad.add(q);
      }
    }
    if (!bad.size) return;
    bad.forEach((q) => fill(q.x0, q.z0, q.x1, q.z1, OPEN));
  }
}
var LAMP = { off: 0, on: 1, dim: 2, flick: 3 };
function lamps(b, r) {
  const L = [], X0 = b.bx * BL, Z0 = b.bz * BL, mod = (a, n) => (a % n + n) % n, D = b.dark, has = /* @__PURE__ */ new Set();
  const clear = (x, z) => {
    for (let j = -3; j < 3; j++) for (let i = -4; i < 4; i++) {
      const px = x + i, pz = z + j;
      if (px < 0 || pz < 0 || px >= BL || pz >= BL || b.M[pz * BL + px] !== OPEN) return false;
    }
    return true;
  };
  const add = (x, z) => {
    const v = r(), s = D ? v < (D < 1 ? 0.6 : 0.08) ? LAMP.on : v < (D < 1 ? 0.64 : 0.12) ? LAMP.flick : v < (D < 1 ? 0.68 : 0.15) ? LAMP.dim : LAMP.off : v < 0.962 ? LAMP.on : v < 0.98 ? LAMP.off : v < 0.99 ? LAMP.dim : LAMP.flick;
    L.push({ x, z, s, w: 0.86 + 0.24 * r() });
    const q = b.R[z * BL + x];
    if (q >= 0) {
      has.add(q);
      if (s === LAMP.on) b.rooms[q].lit = (b.rooms[q].lit || 0) + 1;
    }
  };
  for (let z = 6 - mod(Z0, 18); z < BL; z += 18) for (let x = 9 - mod(X0, 24); x < BL; x += 24) if (z > 0 && x > 0 && clear(x, z)) add(x, z);
  b.rooms.forEach((q) => {
    if (has.has(q.n)) return;
    const x = Math.round((q.x0 + q.x1) / 6) * 3, z = Math.round((q.z0 + q.z1) / 6) * 3;
    if (clear(x, z)) {
      add(x, z);
      if (Math.max(q.x1 - q.x0, q.z1 - q.z0) > 40) for (const s of [-24, 24, -48, 48]) {
        const X = q.x1 - q.x0 > q.z1 - q.z0 ? x + s : x, Z3 = X === x ? z + Math.sign(s) * Math.abs(s) : z;
        if (X > q.x0 + 4 && X < q.x1 - 4 && Z3 > q.z0 + 3 && Z3 < q.z1 - 3 && clear(X, Z3)) add(X, Z3);
      }
    }
  });
  if (b.hall) {
    const h = b.hall.house;
    for (const l of L) {
      const x = l.x * PX, z = l.z * PX;
      if (inHouse(b.hall, x, z)) l.s = LAMP.off, l.gone = 1;
      else l.w *= 0.82;
    }
    const M2 = L.filter((l) => !l.gone);
    if (h) for (const [x, z] of [[(h.X + h.split) / 2, h.Z + h.d / 2], [(h.split + h.X + h.w) / 2, h.Z + h.d / 2]]) M2.push({ x: Math.round(x), z: Math.round(z), s: h.lit ? LAMP.on : LAMP.off, w: 0.72, in: 1 });
    return M2;
  }
  return L;
}

// src/build/damage.js
var h01 = (a, b, c, d) => hash(a, b, c, d) / 4294967296;
var TYPES = ["fist", "bash", "hammer", "rip"];
var Damage = class {
  constructor(w) {
    this.w = w;
    w.dmg = w.dmg || {};
    w.px = w.px || {};
    this.m = /* @__PURE__ */ new Map();
  }
  mask(k) {
    let q = this.m.get(k);
    if (q) return q;
    const [n, line, a] = punkey(k);
    q = { k, n, line, a, m: new Uint8Array(MW * MH).fill(255), b: new Uint8Array(MW * MH), v: 1 };
    this.m.set(k, q);
    for (const d of [-1, 0, 1]) {
      const e = this.w.dmg[pkey(n, line, a + d)];
      if (e) for (let i = 0; i < e.h.length; i += 5) this.stamp(q, e.h[i] + d * PW * PX, e.h[i + 1], e.h[i + 2], e.h[i + 3], e.h[i + 4], line * 31 + a + d + i);
    }
    return q;
  }
  drop(k) {
    this.m.delete(k);
  }
  stamp(q, u, v, r, k, blood, id) {
    const R2 = r * 2.1, x0 = Math.max(0, Math.floor((u - R2) / TEX)), x1 = Math.min(MW - 1, Math.ceil((u + R2) / TEX)), y0 = Math.max(0, Math.floor((v - R2) / TEX)), y1 = Math.min(MH - 1, Math.ceil((v + R2) / TEX));
    if (x1 < 0 || x0 >= MW) return false;
    const ph2 = h01(id, 1, 2, 3) * 6.283, lobes = 5 + Math.floor(h01(id, 4, 5, 6) * 3), cr = [];
    for (let i = 0; i < 4; i++) cr.push(h01(id, i, 7, 8) * 6.283);
    let any = false;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const dx = (x + 0.5) * TEX - u, dy = (y + 0.5) * TEX - v, d = Math.hypot(dx, dy), an = Math.atan2(dy, dx), rr = r * (1 + 0.2 * Math.sin(an * lobes + ph2) + 0.3 * (h01(x, y, id, 9) - 0.5));
      let g = d < rr ? 1 - 0.55 * (d / rr) * (d / rr) : Math.max(0, 0.45 * (1 - (d - rr) / (r * 0.7)));
      if (d < R2) for (const c of cr) {
        const da = Math.abs(Math.atan2(Math.sin(an - c), Math.cos(an - c)));
        if (da * d < TEX * 0.8) g = Math.max(g, 0.42 * (1 - d / R2));
      }
      if (g <= 0) continue;
      const i = y * MW + x;
      q.m[i] = Math.max(0, q.m[i] - g * k * 255);
      if (blood && d < r * 1.25) q.b[i] = Math.min(255, q.b[i] + blood * 200 * (1 - d / (r * 1.25)) * (0.4 + h01(x >> 1, y, id, 11)));
      any = true;
    }
    if (any) q.v++;
    return any;
  }
  broken(q, u, v) {
    const x = Math.floor(u / TEX), y = Math.floor(v / TEX);
    if (x < 0 || y < 0 || x >= MW || y >= MH) return false;
    return q.m[y * MW + x] < 110;
  }
  area(q, x0 = 0, x1 = MW, y0 = 0, y1 = MH) {
    let n = 0;
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (q.m[y * MW + x] < 110) n++;
    return n / ((x1 - x0) * (y1 - y0));
  }
  has(k) {
    return !!this.w.dmg[k];
  }
  // panels that have to be drawn: those that were hit and neighbours a blow reaches into
  touched(n, line, a, u, r) {
    const o = [pkey(n, line, a)];
    if (u < r * 2.1) o.push(pkey(n, line, a - 1));
    if (u > PW * PX - r * 2.1) o.push(pkey(n, line, a + 1));
    return o;
  }
};
function blow(D, w, at2, q, give) {
  const { n, line, a } = q, odd = n % 2, col = (c) => odd ? [line, a * PW + c] : [a * PW + c, line], c0 = Math.max(0, Math.min(PW - 1, Math.floor(q.u / PX))), [X0, Z0] = col(c0);
  if (at2(X0, Z0) !== WALL) return null;
  const nx = [0, 1, 0, -1][n], nz = [1, 0, -1, 0][n], thick = at2(X0 - nx, Z0 - nz) !== OPEN && at2(X0 - nx, Z0 - nz) !== LINTEL, k = pkey(n, line, a), t = HIT[q.t];
  const e = w.dmg[k] = w.dmg[k] || { h: [], g: 0, i: 0 };
  if (e.h.length >= 5 * 260) return null;
  const weak = 1 + HIT.weak * Math.min(0.6, D.area(D.mask(k)));
  const hit = [Math.round(q.u * 1e3) / 1e3, Math.round(q.v * 1e3) / 1e3, Math.round(t.r * (0.85 + 0.25 * q.s) * weak * 1e3) / 1e3, Math.round(t.k * q.s * 100) / 100, q.b ? 1 : 0], id = line * 31 + a + e.h.length;
  e.h.push(...hit);
  const keys = D.touched(n, line, a, q.u, hit[2]);
  for (const kk of keys) {
    const [, , a2] = punkey(kk);
    if (D.m.has(kk) || kk === k) {
      const fresh = !D.m.has(kk), m2 = D.mask(kk);
      if (!fresh) D.stamp(m2, hit[0] + (a - a2) * PW * PX, hit[1], hit[2], hit[3], hit[4], id);
    }
  }
  const m = D.mask(k), sh = sheet(w.seed, n, line, a), ar = D.area(m);
  const drops = [];
  while (e.g < sh.drywall && ar > 0.045 + e.g * 0.2) {
    drops.push("drywall");
    e.g++;
  }
  while (e.i < sh.nails && ar > 0.22 + e.i * 0.24) {
    drops.push("nails");
    e.i++;
  }
  return { k, hit, id, drops, px: columns2(D, w, at2, n, line, a), thick, area: ar };
}
function columns2(D, w, at2, n, line, a) {
  const px = [], odd = n % 2, k = pkey(n, line, a), k2 = pkey((n + 2) % 4, line, a), nx = [0, 1, 0, -1][n], nz = [1, 0, -1, 0][n];
  if (!w.dmg[k] && !D.m.has(k)) return px;
  const m = D.mask(k), o = D.mask(k2);
  for (let c = 0; c < PW; c++) {
    const [X, Z3] = odd ? [line, a * PW + c] : [a * PW + c, line];
    if (at2(X, Z3) !== WALL || at2(X - nx, Z3 - nz) === WALL || at2(X + nx, Z3 + nz) === WALL) continue;
    const x0 = c * 8, low = Math.min(D.area(m, x0, x0 + 8, 2, 78), D.area(o, x0, x0 + 8, 2, 78));
    if (low < HIT.open) continue;
    if (c % 2 === 0 && !w.taken[cav(n, line, a) + ":" + c / 2]) continue;
    const hi = Math.min(D.area(m, x0, x0 + 8, 84, MH), D.area(o, x0, x0 + 8, 84, MH));
    px.push([X, Z3, hi > 0.5 ? OPEN : LINTEL]);
  }
  return px;
}
var cav = (n, line, a) => "W:" + n % 2 + ":" + line + ":" + a;
function cavity(u) {
  const p = String(u).split(":");
  if (p[0] !== "W" || p.length !== 5) return null;
  return { v: +p[1], line: +p[2], a: +p[3], i: +p[4] };
}

// src/build/recipes.js
var R = (id, name, cat, place, needs, o) => ({ id, name, cat, place, needs, ...o });
var RECIPES = [
  R("wall_s", "Wall, short", "Walls", "px", { stud: 2, drywall: 3 }, { v: BUILT, cells: [4, 1], h: 2.7, about: "0.8 m of board on studs." }),
  R("wall_l", "Wall, long", "Walls", "px", { stud: 5, drywall: 8 }, { v: BUILT, cells: [12, 1], h: 2.7, about: "2.4 m in one go." }),
  R("wall_r", "Reinforced wall", "Walls", "px", { stud: 3, scrap: 4, drywall: 1 }, { v: REINF, cells: [4, 1], h: 2.7, about: "Sheet metal over studs." }),
  R("wall_h", "Half wall", "Walls", "px", { stud: 1, drywall: 2 }, { v: HALFB, cells: [4, 1], h: 1.04, about: "High enough to feel safe behind." }),
  R("pillar", "Pillar", "Walls", "px", { concrete: 3, scrap: 1, stud: 1 }, { v: BUILT, cells: [2, 2], h: 2.7, about: "Holds nothing up. Looks like it does." }),
  R("window", "Window", "Walls", "px", { stud: 3, scrap: 1 }, { v: WINDOW, cells: [4, 1], h: 2.7, prop: "c_window", about: "See out without going out." }),
  R("frame", "Door frame", "Walls", "px", { stud: 3 }, { v: LINB, cells: [5, 1], h: 2.7, prop: "c_doorframe", about: "An opening with a frame. A door fits in it." }),
  R("door", "Door", "Walls", "door", { stud: 4, scrap: 1, nails: 2 }, { prop: "c_door", about: "Hangs in a door frame." }),
  R("floor", "Wooden floor", "Walls", "deck", { stud: 4, nails: 1 }, { prop: "c_floor", about: "Dry feet. Stick up and down: height." }),
  R("tiles", "Tile floor", "Pool tiles", "floor", { tile: 9 }, { prop: "c_tiles", flat: 1, about: "A piece of the pools, taken home. Tiles come off with a hammer or a crowbar." }),
  R("tilew", "Tiled wall", "Pool tiles", "wall", { tile: 12, nails: 1 }, { prop: "c_tilew", y: 1.2, about: "Pool tiles over any wall, floor to head height." }),
  R("tbench", "Tiled bench", "Pool tiles", "floor", { tile: 14, concrete: 2 }, { prop: "c_tbench", about: "Round corners, cool to sit on. For two." }),
  R("tub", "Tiled bath", "Pool tiles", "floor", { tile: 26, concrete: 4, scrap: 2 }, { prop: "c_tub", about: "Filled with water from the pools. Get in." }),
  R("tlight", "Pool light", "Pool tiles", "floor", { tile: 8, scrap: 1, wire: 2 }, { prop: "c_tlight", about: "Glows like a window down there. Needs 1 unit of power." }),
  R("ceil", "Low ceiling", "Walls", "ceil", { drywall: 3, stud: 2, nails: 1 }, { prop: "c_ceil", y: 2.3, grid: 1.2, about: "For a room that feels smaller." }),
  R("stairs", "Stairs", "Walls", "floor", { stud: 6, nails: 3 }, { prop: "c_stairs", about: "Five steps, up to a raised floor." }),
  R("chair", "Chair", "Seats and beds", "floor", { stud: 3, nails: 1 }, { prop: "c_chair", about: "Sit." }),
  R("armchair", "Armchair", "Seats and beds", "floor", { stud: 4, insul: 2, fabricr: 2, nails: 1 }, { prop: "c_armchair", about: "Stuffed with what was in the wall." }),
  R("couch", "Couch", "Seats and beds", "floor", { stud: 7, insul: 4, fabricr: 3, nails: 2 }, { prop: "c_couch", about: "For two, or for lying down." }),
  R("bed", "Bed", "Seats and beds", "floor", { stud: 6, insul: 4, fabricr: 2, nails: 2 }, { prop: "c_bed", about: "The best sleep there is in here." }),
  R("bed2", "Double bed", "Seats and beds", "floor", { stud: 9, insul: 7, fabricr: 4, nails: 3 }, { prop: "c_bed2", about: "Room for somebody else." }),
  R("table", "Table", "Tables", "floor", { stud: 5, nails: 2 }, { prop: "c_table", about: "Things stay where you put them." }),
  R("desk", "Desk", "Tables", "floor", { stud: 5, drywall: 2, nails: 2 }, { prop: "c_desk", about: "Eighteen places to put things." }),
  R("nightstand", "Nightstand", "Tables", "floor", { stud: 2, drywall: 1, nails: 1 }, { prop: "c_nightstand", about: "Next to the bed." }),
  R("workbench", "Workbench", "Tables", "floor", { stud: 8, scrap: 2, nails: 3 }, { prop: "c_workbench", about: "Near it, building costs a quarter less." }),
  R("crate", "Storage crate", "Storage", "floor", { stud: 4, nails: 1 }, { prop: "c_crate", about: "Thirty places." }),
  R("chest", "Chest", "Storage", "floor", { stud: 10, scrap: 4, nails: 3 }, { prop: "c_chest", about: "Stays where it stands. Holds 86 things, however heavy they are." }),
  R("bookshelf", "Bookshelf", "Storage", "floor", { stud: 5, nails: 2 }, { prop: "c_bookshelf", about: "Ten places, all in view." }),
  R("shelf", "Storage shelf", "Storage", "floor", { stud: 6, nails: 2 }, { prop: "c_shelf", about: "Twelve places, all in view." }),
  R("cabinet", "Cabinet", "Storage", "floor", { stud: 4, drywall: 4, nails: 2 }, { prop: "c_cabinet", about: "Twenty-four places behind two doors." }),
  R("locker", "Locker", "Storage", "floor", { scrap: 8, nails: 2 }, { prop: "locker", about: "Metal. Twenty-four places." }),
  R("purifier", "Water purifier", "Storage", "floor", { scrap: 6, fabricr: 2, insul: 3, concrete: 3, wire: 1, nails: 2 }, { prop: "c_pure", about: "Pour green water in at the top, put an open bottle under the tap. It never wears out." }),
  R("barrel", "Water barrel", "Storage", "floor", { scrap: 6, nails: 1 }, { prop: "c_barrel", about: "Sixty litres. Pour water in at the top." }),
  R("lamp", "Standing lamp", "Light and power", "floor", { stud: 2, wire: 2, scrap: 1, fabricr: 1 }, { prop: "c_lamp", about: "Needs 1 unit of power." }),
  R("lampw", "Wall lamp", "Light and power", "wall", { wire: 1, scrap: 2, nails: 1 }, { prop: "c_lampw", y: 1.85, about: "Needs 1 unit of power." }),
  R("lampc", "Ceiling light", "Light and power", "ceil", { wire: 2, scrap: 2, nails: 1 }, { prop: "c_lampc", y: 2.698, about: "Needs 2 units of power." }),
  R("panel", "Electrical panel", "Light and power", "wall", { scrap: 5, wire: 4, nails: 1 }, { prop: "panel", y: 1.45, about: "Gives 6 units. Taps whatever is in the wall." }),
  R("cable", "Power cable", "Light and power", "cable", { wire: 2 }, { max: 9, about: "From a panel to a lamp, or on from lamp to lamp. Up to 9 m." }),
  // what is built of sawn wood, in the wood one chooses. The saw bench makes planks and the rest out of what is in the walls
  R("sawbench", "Saw bench", "Sawn wood", "floor", { stud: 6, scrap: 5, wire: 1, nails: 2 }, { prop: "w_saw", about: "Push a stud through the blade and it is two planks. Standing at it, you can make the rest of this page." }),
  R("w_wall", "Wooden wall, short", "Wooden house", "px", { plank: 5, stud: 1 }, { v: WOODW, cells: [4, 1], h: 2.7, prop: "w_wall", about: "0.8 m. Boards on both sides, a skirting and a rail." }),
  R("w_walll", "Wooden wall, long", "Wooden house", "px", { plank: 14, stud: 3 }, { v: WOODW, cells: [12, 1], h: 2.7, prop: "w_walll", about: "2.4 m in one go." }),
  R("w_half", "Wooden half wall", "Wooden house", "px", { plank: 3, stud: 1 }, { v: WOODH, cells: [4, 1], h: 1.04, prop: "w_half", about: "A parapet, or a counter." }),
  R("w_pillar", "Wooden pillar", "Wooden house", "px", { wbeam: 1, plank: 1 }, { v: WOODW, cells: [1, 1], h: 2.7, prop: "w_pillar", about: "A post with a foot and a head." }),
  R("w_beam", "Support beam", "Wooden house", "ceil", { wbeam: 2 }, { prop: "w_beam", y: 2.698, sq: 1, about: "2.4 m, right under the ceiling." }),
  R("w_ceil", "Wooden ceiling", "Wooden house", "ceil", { plank: 4, batten: 2 }, { prop: "w_ceil", y: 2.3, grid: 1.2, about: "Boards on three beams." }),
  R("w_roof", "Roof panel", "Wooden house", "ceil", { plank: 5, batten: 3 }, { prop: "w_roof", y: 1.94, grid: 1.2, about: "Shingles on rafters. Put two back to back and it is a roof." }),
  R("w_panel", "Carved wall panel", "Wooden house", "wall", { wdeco: 1, wpanel: 1, nails: 1 }, { prop: "w_panel", y: 0.98, about: "For a wall one wants to look at." }),
  R("cam", "Security camera", "Security", "wall", { scrap: 16, wire: 18, battery: 3, nails: 4 }, { prop: "c_cam", y: 2.2, any: 1, about: "For any wall, on any level. Swings to and fro, and sees in the dark." }),
  R("monitor", "Monitor", "Security", "wall", { scrap: 24, wire: 26, battery: 4, nails: 6 }, { prop: "c_mon", y: 1.5, any: 1, about: "Your cameras, live, however far away they are. Three keys under the glass." }),
  R("picture", "Picture", "Decoration", "wall", { stud: 1, nails: 1 }, { prop: "c_picture", y: 1.6, about: "Somebody\u2019s plan, framed." }),
  R("plant", "Wire plant", "Decoration", "floor", { wire: 2, scrap: 1, drywall: 1 }, { prop: "c_plant", about: "Does not need light. Nothing here does." }),
  R("rug", "Rug", "Decoration", "floor", { fabricr: 3 }, { prop: "c_rug", flat: 1, about: "Over the worst of the carpet." })
];
var I = (id, k, name, needs, about, o) => R(id, name, "Things to carry", "hand", needs, { make: { k, ...o && o.c ? { c: o.c } : {}, ...o && o.q ? { q: o.q } : {} }, ...o && o.near ? { near: o.near } : {}, about });
RECIPES.unshift(
  I("m_satchel", "satchel", "Satchel", { fabricr: 6, wire: 1 }, "Couch cloth, stitched with wire. Eighteen more places."),
  I("m_pack", "pack", "Rucksack", { fabricr: 14, insul: 3, wire: 3, scrap: 2 }, "Padded straps, scrap buckles. Thirty more places."),
  I("m_torch", "torch", "Flashlight", { scrap: 3, wire: 2 }, "A tube, a coil, and a bulb out of a dead lamp. Half a charge in it.", { q: 0.5 }),
  I("m_fuse", "fuse", "Main fuse", { wire: 3, scrap: 2 }, "Wire in a tube with two caps. The steel door needs one."),
  I("m_battery", "battery", "Battery", { scrap: 2, wire: 1, drywall: 1 }, "Gypsum paste between two metals. It works, do not ask."),
  I("m_gauze", "gauze", "Bandage", { fabricr: 1 }, "A strip of cloth, rolled up."),
  I("m_compass", "compass", "Compass", { scrap: 2, wire: 2, nails: 1 }, "A needle, a lid, a drop of oil."),
  R("lode", "Lodestone", "Things to carry", "floor", { concrete: 4, scrap: 4, wire: 3, nails: 2 }, { prop: "c_lode", about: "Tap a compass on it: from then on the needle points to this stone, however far you go." }),
  I("m_hammer", "hammer", "Hammer", { stud: 1, scrap: 3, nails: 1 }, "Goes through walls faster than fists, and gets pool tiles off."),
  I("m_crowbar", "crowbar", "Crowbar", { scrap: 8 }, "Heavy. Best thing there is against a wall."),
  I("m_book", "notebook", "Notebook", { drywall: 2, wire: 1 }, "The paper off two boards, and a wire through it. It draws a map of where you have been."),
  I("m_pencil", "pencil", "Pencil", { stud: 1, scrap: 1 }, "A splinter, and the lead out of something dead."),
  I("m_chalk", "chalk", "Chalk", { drywall: 1 }, "It is the same stuff.", { c: 2 })
);
RECIPES.splice(RECIPES.findIndex((r) => r.id === "m_hammer"), 0, I("m_pistol", "pistol", "Pistol", { gunparts: 1, scrap: 14, wire: 3, nails: 5, stud: 1 }, "The old parts, filed until they fit, and an empty magazine. One has to find the parts first. Needs a workbench.", { near: "bench" }), I("m_mag", "mag", "Pistol magazine", { scrap: 5, wire: 1 }, "A second one, so that it goes faster. Needs a workbench.", { near: "bench" }), I("m_round", "round", "Pistol rounds", { scrap: 4, nails: 2, battery: 1 }, "Three of them, and a lot of work. Every one counts. Needs a workbench.", { c: 3, near: "bench" }));
for (const q of [I("m_plank", "plank", "Planks", { stud: 1 }, "Two out of every stud.", { c: 2, near: "saw" }), I("m_wbeam", "wbeam", "Structural beam", { stud: 2 }, "Two studs, squared and glued.", { near: "saw" }), I("m_wpanel", "wpanel", "Building panel", { plank: 2 }, "Planks joined edge to edge.", { near: "saw" }), I("m_batten", "batten", "Battens", { plank: 1 }, "Two bundles out of every plank.", { c: 2, near: "saw" }), I("m_wdeco", "wdeco", "Carved panel", { wpanel: 1, batten: 1 }, "The decorative one: a frame and a rosette.", { near: "saw" })]) {
  q.cat = "Sawn wood";
  RECIPES.push(q);
}
RECIPES.splice(RECIPES.findIndex((r) => r.id === "m_compass") + 1, 0, I("m_cords", "cords", "Cord compass", { scrap: 3, wire: 4, nails: 1 }, "It knows where you are: X, Y and Z."));
var NAILS = { w_wall: [[-0.2, 0.2], 50], w_walll: [[-1, -0.35, 0.35, 1], 140], w_half: [[-0.2, 0.2], 24], w_pillar: [[0], 40], wall_s: [[-0.2, 0.2], 45], wall_l: [[-1, -0.35, 0.35, 1], 130], wall_r: [[-0.2, 0.2], 80], wall_h: [[-0.2, 0.2], 20], pillar: [[-0.1, 0.1], 160], window: [[-0.2, 0.2], 40], frame: [[-0.43, 0.43], 26] };
for (const r of RECIPES) if (r.place === "px") {
  r.at = NAILS[r.id][0];
  r.kg = NAILS[r.id][1];
}
for (const r of RECIPES) if (WBASE.some((k) => r.needs[k])) r.wood = 1;
var RECIPE = Object.fromEntries(RECIPES.map((r) => [r.id, r]));
var CATS = [...new Set(RECIPES.map((r) => r.cat))];
var RETURN = 0.75;
var BENCH = 0.75;
var BENCH_R = 6;
var cost = (r, bench, m = 0) => Object.fromEntries(Object.entries(r.needs).map(([k, n]) => [kindOf(k, m), bench ? Math.max(1, Math.ceil(n * BENCH)) : n]));

// src/build/place.js
function cells(r, X, Z3, q) {
  const [L, D] = r.cells, o = [];
  for (let i = 0; i < L; i++) for (let j = 0; j < D; j++) o.push(q % 2 ? [X + j, Z3 + i] : [X + i, Z3 + j]);
  return o;
}
var corners = (x, z, w, d, a) => {
  const c = Math.cos(a), s = Math.sin(a);
  return [[-w, -d], [w, -d], [w, d], [-w, d]].map(([p, q]) => [x + p * c + q * s, z - p * s + q * c]);
};
function overlap2(A, B) {
  const P = corners(A.x, A.z, A.w, A.d, A.a), Q = corners(B.x, B.z, B.w, B.d, B.a);
  for (const a of [A.a, A.a + Math.PI / 2, B.a, B.a + Math.PI / 2]) {
    const ax = Math.cos(a), az = -Math.sin(a), f = (L) => {
      let lo = 1e9, hi = -1e9;
      for (const p2 of L) {
        const v = p2[0] * ax + p2[1] * az;
        lo = Math.min(lo, v);
        hi = Math.max(hi, v);
      }
      return [lo, hi];
    }, p = f(P), q = f(Q);
    if (p[1] <= q[0] + 4e-3 || q[1] <= p[0] + 4e-3) return false;
  }
  return true;
}
function check(e, b, skip) {
  const r = RECIPE[b.k];
  if (!r) return "unknown";
  const near = e.boxes(b.x, b.z, 3.4).filter((q) => q.id !== skip);
  const clear = (w, d, y0, y1, a2, flat2) => {
    const me = { x: b.x, z: b.z, w: w / 2 - 0.01, d: d / 2 - 0.01, a: a2 };
    for (const p of e.people || []) if (!flat2 && overlap2(me, { x: p.x, z: p.z, w: 0.2, d: 0.2, a: 0 })) return "Somebody is standing there.";
    for (const q of near) {
      if (y1 <= q.y + 0.015 || y0 >= q.h - 0.015) continue;
      if (overlap2(me, q)) return "Something is in the way.";
    }
    return "";
  };
  const wall = (w, d, a2) => {
    const c = Math.cos(a2), s = Math.sin(a2), nx = Math.max(1, Math.ceil(w / 0.1)), nz = Math.max(1, Math.ceil(d / 0.1));
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) {
      const p = (i / nx - 0.5) * (w - 0.02), q = (j / nz - 0.5) * (d - 0.02);
      if (e.at(Math.floor((b.x + p * c + q * s) / PX), Math.floor((b.z - p * s + q * c) / PX)) !== OPEN) return "It does not fit: a wall.";
    }
    return "";
  };
  if (r.place === "px") {
    const C = cells(r, Math.round(b.x), Math.round(b.z), b.r);
    for (const [X, Z3] of C) {
      if (e.at(X, Z3) !== OPEN) return "It does not fit: a wall.";
      const x = (X + 0.5) * PX, z = (Z3 + 0.5) * PX, me = { x, z, w: 0.099, d: 0.099, a: 0 };
      for (const p of e.people || []) if (overlap2(me, { x: p.x, z: p.z, w: 0.23, d: 0.23, a: 0 })) return "Somebody is standing there.";
      for (const q of e.boxes(x, z, 2.2)) if (q.id !== skip && !((r.v === 6 || r.v === 15) && q.y > 1.04) && overlap2(me, q)) return "Something is in the way.";
    }
    return "";
  }
  const f = F[r.prop], a = b.r * Math.PI / 2;
  if (r.place === "door") {
    const g = near.find((q) => q.frame && Math.hypot(q.x - b.x, q.z - b.z) < 0.06);
    if (!g) return "A door needs a door frame.";
    return near.some((q) => q.leaf && Math.hypot(q.fx - b.x, q.fz - b.z) < 0.2) ? "There is a door in it." : "";
  }
  if (r.place === "floor" || r.place === "deck") {
    const w = wall(f.w, f.d, a);
    if (w) return w;
    if (r.place === "deck" && (b.y < 0 || b.y > 1.05)) return "Too high.";
    if (b.y + f.h > H - 0.02) return "Too high.";
    return clear(f.w, f.d, b.y + 0.02, b.y + f.h, a, r.flat || r.place === "deck");
  }
  if (r.place === "ceil") {
    const w = wall(f.w, f.d, a);
    if (w) return w;
    const y0 = f.up ? b.y : b.y - f.h, y1 = f.up ? b.y + f.h : b.y;
    for (const q of near) if (q.hang && y1 > q.y + 0.01 && y0 < q.h - 0.06 && overlap2({ x: b.x, z: b.z, w: f.w / 2 - 0.01, d: f.d / 2 - 0.01, a }, q)) return "Something is in the way.";
    return clear(f.w, f.d, b.y - (f.up ? 0 : f.h), b.y + 0.05, a, true);
  }
  if (r.place === "wall") {
    const n = Math.round(b.r) & 3, nx = [0, 1, 0, -1][n], nz = [1, 0, -1, 0][n];
    for (const o of [-f.w / 2 + 0.02, 0, f.w / 2 - 0.02]) {
      const x = b.x + nz * o, z = b.z - nx * o, v = e.at(Math.floor((x - nx * 0.1) / PX), Math.floor((z - nz * 0.1) / PX));
      if (v !== WALL && v !== BUILT && v !== REINF && v !== WOODW && !(v === 12 && r.any && b.z < ARCZ)) return "It needs a wall behind it.";
      if (e.at(Math.floor((x + nx * 0.05) / PX), Math.floor((z + nz * 0.05) / PX)) !== OPEN) return "Something is in the way.";
      for (const y of [b.y - f.h / 2, b.y, b.y + f.h / 2]) if (e.broken && e.broken(n, x - nx * 3e-3, y, z - nz * 3e-3)) return "There is a hole in the wall there.";
    }
    for (const q of near) if (q.wall && Math.hypot(q.x - b.x, q.z - b.z) < q.w + f.w / 2 && Math.abs(q.my - b.y) < (q.mh + f.h) / 2) return "Something is in the way.";
    return "";
  }
  return "unknown";
}

// src/build/authority.js
var rnd = (v) => Math.round(v * 1e3) / 1e3;
var hung = (w, px) => Object.values(w.built).filter((q) => {
  const r = RECIPE[q.k];
  if (r.place !== "wall") return false;
  const n = Math.round(q.r) & 3, X = Math.floor((q.x - [0, 1, 0, -1][n] * 0.1) / 0.2), Z3 = Math.floor((q.z - [1, 0, -1, 0][n] * 0.1) / 0.2);
  return px.some((p) => p[0] === X && p[1] === Z3);
});
var same = (p, q) => p.some((c) => q.some((d) => c[0] === d[0] && c[1] === d[1]));
var num = (n) => (n || []).filter((v) => v).length;
var doorIn = (w, b) => b.k === "frame" && Object.values(w.built).some((q) => q.k === "door" && Math.hypot(q.x - (b.x + (b.r ? 0.5 : 2.5)) * 0.2, q.z - (b.z + (b.r ? 2.5 : 0.5)) * 0.2) < 0.1);
var clearPx = (au, b, quiet) => {
  const w = au.w, l = b.px.map(([X, Z3]) => [X, Z3, OPEN]);
  for (const [X, Z3] of b.px) delete w.px[X + "," + Z3];
  for (const [X, Z3] of b.px) if (au.at(X, Z3) !== OPEN) w.px[X + "," + Z3] = OPEN;
  au.emit({ d: "px", l, quiet });
};
function lay(au, id, s, i, it) {
  let left = Math.max(1, it.c || 1);
  const was = left, one = plainItem(it);
  delete one.u;
  delete one.c;
  for (const j of [i, ...s.keys()]) {
    if (!left) break;
    if (s[j]) continue;
    s[j] = { ...one };
    left--;
  }
  if (left === was) return { ok: false, why: "full" };
  au.emit({ d: "store", id, s });
  return { ok: true, left };
}
function buildAct(au, a, who) {
  const w = au.w, no = (why) => ({ ok: false, why }), env = () => ({ at: (X, Z3) => au.at(X, Z3), boxes: au.boxes || (() => []), people: au.people ? au.people() : [], broken: au.broken });
  switch (a.a) {
    case "build":
    case "move": {
      const old = a.a === "move" ? w.built[a.id] : null;
      if (a.a === "move" && !old) return no("It is gone.");
      const k = old ? old.k : String(a.k), r = RECIPE[k];
      if (!r || r.place === "cable" || r.place === "hand") return no("unknown");
      const b = { id: old ? old.id : "B" + w.nid++, k, x: +a.x, y: +a.y || 0, z: +a.z, r: +a.r || 0, by: old ? old.by : who };
      {
        const m = old ? old.m : r.wood && a.m > 0 && a.m < 8 ? a.m | 0 : 0;
        if (m) b.m = m;
      }
      if (![b.x, b.y, b.z, b.r].every(Number.isFinite)) return no("bad");
      if (b.z * (r.place === "px" ? PX : 1) >= POOLZ - 1 && !r.any) return no("Nothing holds on wet tile.");
      if (b.z * (r.place === "px" ? PX : 1) < HOTZ + 1 && !r.any) return no("Not in the hotel.");
      if (r.place === "px") {
        b.x = Math.round(b.x);
        b.z = Math.round(b.z);
        b.r = b.r & 1;
      } else {
        b.x = rnd(b.x);
        b.y = rnd(b.y);
        b.z = rnd(b.z);
        b.r = rnd(b.r);
      }
      if (old && old.px && hung(w, old.px).length) return no("Something hangs on it. Take that off first.");
      if (old && doorIn(w, old)) return no("Take the door out first.");
      const stood = old && old.px && !old.l;
      if (stood) {
        for (const [X, Z3] of old.px) w.px[X + "," + Z3] = OPEN;
      }
      let why = check(env(), b, old ? old.id : null);
      if (!why && r.place === "px") {
        const c = cells(r, b.x, b.z, b.r);
        if (Object.values(w.built).some((q) => q.l && q.id !== b.id && same(c, q.px))) why = "Something is in the way.";
      }
      if (why) {
        if (stood) for (const [X, Z3] of old.px) w.px[X + "," + Z3] = r.v;
        return no(why);
      }
      if (Object.keys(w.built).length > au.lim.built && !old) return no("This world can not hold more.");
      if (stood) clearPx(au, old, 1);
      if (r.place === "px") {
        b.px = cells(r, b.x, b.z, b.r);
        b.l = 1;
        b.a = 0;
        b.n = r.at.map(() => 0);
      }
      w.built[b.id] = b;
      au.emit({ d: "built", b, by: who, moved: !!old });
      if (old) {
        const n = w.links.filter((l) => l[0] !== b.id && l[1] !== b.id);
        if (n.length !== w.links.length) {
          w.links = n;
          au.emit({ d: "links", l: n });
        }
      }
      return { ok: true, id: b.id, nails: old ? num(old.n) : 0 };
    }
    case "unbuild": {
      const b = w.built[a.id];
      if (!b) return no("It is gone.");
      const r = RECIPE[b.k];
      if (doorIn(w, b)) return no("Take the door out first.");
      if (b.px && hung(w, b.px).length) return no("Something hangs on it. Take that off first.");
      delete w.built[b.id];
      if (b.px && !b.l) clearPx(au, b);
      const st = w.store[b.id];
      delete w.store[b.id];
      const lk = w.links.filter((l) => l[0] !== b.id && l[1] !== b.id);
      w.links = lk;
      for (const k in w.open) if (k.startsWith(b.id + "/")) delete w.open[k];
      delete w.left[b.id];
      if (w.foul) delete w.foul[b.id];
      au.emit({ d: "unbuilt", id: b.id, by: who });
      const p = a.p && a.p.every(Number.isFinite) ? a.p : [b.x, 0.8, b.z];
      (st || []).forEach((it, i) => {
        if (it) au.do({ a: "drop", it, p: [p[0] + (i % 4 - 1.5) * 0.12, p[1] + 0.1, p[2] + (Math.floor(i / 4) - 1) * 0.12], r: [0, 0, 0, 1], v: [0, 0, 0] }, "");
      });
      const give = {};
      for (const k in r.needs) {
        const n = Math.floor(r.needs[k] * RETURN);
        if (n > 0) give[kindOf(k, b.m)] = n;
      }
      const nn = num(b.n);
      if (nn) give.nails = (give.nails || 0) + nn;
      return { ok: true, give };
    }
    // ---- a wall, a hammer and nails
    case "nail": {
      const b = w.built[a.id], i = a.i | 0;
      if (!b || !b.l || !b.n || !(i >= 0 && i < b.n.length)) return no("bad");
      if (b.n[i]) return no("There is a nail in it.");
      if (Math.abs(b.a || 0) > 0.02) return no("It has to stand up straight first.");
      b.n[i] = a.side < 0 ? -0.1 : 0.1;
      au.emit({ d: "nail", id: b.id, i, v: b.n[i], by: who });
      return { ok: true };
    }
    case "drive": {
      const b = w.built[a.id], i = a.i | 0;
      if (!b || !b.l || !b.n || !b.n[i]) return no("bad");
      if (Math.abs(b.a || 0) > 0.02) return no("It has to stand up straight first.");
      const f = Math.max(0.05, Math.min(0.5, +a.f || 0)), s = Math.sign(b.n[i]);
      let v = Math.min(1, Math.abs(b.n[i]) + f), why = "";
      const last = v >= 1 && b.n.every((q, j) => j === i || Math.abs(q) >= 1);
      if (last) {
        const r = RECIPE[b.k];
        for (const [X, Z3] of b.px) if (au.at(X, Z3) !== OPEN) why = "It does not fit: a wall.";
        why = why || check(env(), b, b.id);
        if (why) v = 0.94;
      }
      b.n[i] = Math.round(v * s * 1e3) / 1e3;
      au.emit({ d: "nail", id: b.id, i, v: b.n[i], by: who });
      if (last && !why) {
        const v2 = RECIPE[b.k].v, l = b.px.map(([X, Z3]) => [X, Z3, v2]);
        delete b.l;
        delete b.a;
        for (const [X, Z3] of b.px) w.px[X + "," + Z3] = v2;
        au.emit({ d: "px", l });
        au.emit({ d: "built", b, by: who, moved: true, firm: 1 });
        return { ok: true, firm: true };
      }
      return { ok: !why, why, v: Math.abs(b.n[i]) };
    }
    case "pry": {
      const b = w.built[a.id], i = a.i | 0;
      if (!b || !b.n || !b.n[i]) return no("gone");
      if (!b.l) {
        if (doorIn(w, b)) return no("Take the door out first.");
        if (hung(w, b.px).length) return no("Something hangs on it. Take that off first.");
        clearPx(au, b, 1);
        b.l = 1;
        b.a = 0;
        b.n[i] = 0;
        au.emit({ d: "built", b, by: who, moved: true, loose: 1 });
      } else {
        b.n[i] = 0;
        au.emit({ d: "nail", id: b.id, i, v: 0, by: who });
      }
      return { ok: true };
    }
    case "tilt": {
      const b = w.built[a.id];
      if (!b || !b.l) return no("gone");
      b.a = Math.round(Math.max(-1.62, Math.min(1.62, +a.v || 0)) * 1e3) / 1e3;
      au.emit({ d: "tilt", id: b.id, v: b.a, w: Math.max(-6, Math.min(6, +a.w || 0)), by: who });
      return { ok: true };
    }
    case "link": {
      const A = String(a.p), B = String(a.q);
      if (A === B || w.links.some((l) => l[0] === A && l[1] === B || l[0] === B && l[1] === A)) return no("Already joined.");
      if (w.links.length > au.lim.links) return no("This world can not hold more.");
      w.links.push([A, B]);
      au.emit({ d: "links", l: w.links });
      return { ok: true };
    }
    case "unlink": {
      const n = w.links.filter((l) => l[0] !== a.p && l[1] !== a.p), c = w.links.length - n.length;
      w.links = n;
      au.emit({ d: "links", l: n });
      return { ok: true, n: c };
    }
    case "switch": {
      const k = String(a.id) + "/" + (a.i | 0);
      w.open[k] = w.open[k] ? 0 : 1;
      au.emit({ d: "open", k, v: w.open[k], by: "" });
      return { ok: true, v: w.open[k] };
    }
    case "put":
    case "get": {
      const id = String(a.id), b = w.built[id], p = b ? { k: RECIPE[b.k].prop } : au.prop(id), f = p && F[p.k];
      if (!f || !f.store) return no("bad");
      const s = w.store[id] = w.store[id] || Array(f.store).fill(null), i = a.i | 0;
      if (i < 0 || i >= f.store) return no("bad");
      if (a.a === "get") {
        const it2 = s[i];
        if (!it2) return no("gone");
        s[i] = null;
        au.emit({ d: "store", id, s });
        return { ok: true, it: it2 };
      }
      const it = a.it;
      if (!it || !ITEMS[it.k]) return no("bad");
      if (f.single) return lay(au, id, s, i, it);
      const cur = s[i], cap = ITEMS[it.k].stack, plain = (x) => x.q == null && x.n == null && x.f == null && !x.o && !x.pg && !x.nc;
      if (cur) {
        if (cur.k !== it.k || (cur.fv | 0) !== (it.fv | 0) || !cur.dt !== !it.dt || !plain(cur) || !plain(it) || cap < 2) return no("full");
        const have = cur.c || 1, t = Math.min(cap - have, it.c || 1);
        if (t <= 0) return no("full");
        cur.c = have + t;
        au.emit({ d: "store", id, s });
        return { ok: true, left: (it.c || 1) - t };
      }
      const n = plainItem(it);
      delete n.u;
      s[i] = n;
      au.emit({ d: "store", id, s });
      return { ok: true, left: 0 };
    }
  }
  return no("unknown");
}

// src/state.js
var freshWorld = (o) => ({ seed: 1, seedText: "", diff: "standard", name: "Level 0", level: 0, t: START * 3600, made: Date.now(), played: Date.now(), taken: {}, drops: {}, open: {}, left: {}, stock: {}, marks: [], rests: [], rooms: {}, nrooms: 0, events: [], nid: 1, players: {}, dmg: {}, px: {}, gone: {}, built: {}, links: [], store: {}, ...o });
var CLOTHOF = { couch: 1, mattress: 2, chair: 3, h_bed: 4, h_sofa: 5, h_wing: 6 };
var plainItem = (i) => {
  const o = { u: i.u, k: i.k };
  for (const k of ["q", "f", "n", "c", "o", "m", "pg", "pn", "pp", "dt", "fv"]) if (i[k] != null) o[k] = i[k];
  if (typeof i.im === "string" && i.im.length < 14e3 && i.im.startsWith("data:image/jpeg")) o.im = i.im;
  return o;
};
var TANK = { barrel: "c_barrel", purifier: "c_pure" };
var HOLDS = { cooler: 9500, fountain: 12e3, h_sink: 12e3, c_barrel: 6e4, c_pure: 6e3 };
var Authority = class {
  // the clock goes on to the next time it is h o'clock, never back: nothing that has a date gets lost
  turn(h) {
    const w = this.w;
    h = +h;
    if (!(h >= 0 && h < 24)) return { ok: false, why: "bad" };
    let by = ((h * 3600 - w.t % 86400) % 86400 + 86400) % 86400;
    if (by > 86370) by = 0;
    w.t += by;
    this.emit({ d: "t", t: Math.round(w.t * 10) / 10 });
    return { ok: true, t: w.t };
  }
  constructor(w, emit) {
    this.w = w;
    for (const k of ["dmg", "px", "gone", "built", "store"]) w[k] = w[k] || {};
    w.links = w.links || [];
    this.D = new Damage(w);
    this.emit = emit;
    this.held = /* @__PURE__ */ new Map();
    this.lim = { drops: 1200, built: 900, links: 300 };
    this.opt = { diff: w.diff, keep: Object.keys(w.store || {}) };
    this.cache = /* @__PURE__ */ new Map();
  }
  prop(pid) {
    if (this.w.mk) return null;
    let p = this.lookup && this.lookup(pid);
    if (p) return p;
    p = this.cache.get(pid);
    if (p !== void 0) return p;
    const [bx, bz, n] = String(pid).split(",").map(Number);
    p = null;
    if (Number.isInteger(bx) && Number.isInteger(bz) && Number.isInteger(n)) {
      const b = block(this.w.seed, bx, bz, this.opt);
      p = b.props.find((q) => q.id === pid) || null;
    }
    this.cache.set(pid, p);
    if (this.cache.size > 3e3) this.cache.delete(this.cache.keys().next().value);
    return p;
  }
  at(X, Z3) {
    if (this.w.mk) return 0;
    const v = this.w.px[X + "," + Z3];
    if (v !== void 0) return v;
    const bx = Math.floor(X / BL), bz = Math.floor(Z3 / BL);
    return (this.base && this.base(X, Z3)) ?? block(this.w.seed, bx, bz, this.opt).M[(Z3 - bz * BL) * BL + X - bx * BL];
  }
  rift(r) {
    this.w.rift = r;
    this.emit({ d: "rift", r });
  }
  // the glitched wall: only the host may put one
  thick(n, line, a) {
    const f = (d, c) => n % 2 ? this.at(line + d, a * PW + c) : this.at(a * PW + c, line + d);
    for (let c = 0; c < PW; c++) if (f(0, c) === WALL && f(1, c) !== WALL && f(-1, c) !== WALL) return false;
    return true;
  }
  hidden(u) {
    const c = cavity(u);
    if (!c) return null;
    const L = inside(this.w.seed, c.v, c.line, c.a, this.thick(c.v, c.line, c.a)), it = L[c.i];
    if (!it) return null;
    for (const n of [c.v, c.v + 2]) {
      const k = pkey(n, c.line, c.a);
      if (!this.w.dmg[k] && !this.D.m.has(k)) continue;
      const m = this.D.mask(k);
      if (it.k === "stud" ? this.D.area(m, Math.max(0, Math.floor(it.x / 0.025) - 4), Math.floor(it.x / 0.025) + 4, 16, 78) > 0.3 : this.D.broken(m, it.x, it.y) || this.D.broken(m, it.x + 0.04, it.y + 0.04) || this.D.broken(m, it.x - 0.04, it.y - 0.04)) return it.k === "stud" ? { u, k: kindOf("stud", woodIn(this.w.seed, c.v, c.line, c.a)), c: 2 } : { u, k: it.k };
    }
    return null;
  }
  open(n, line, a, px) {
    if (!px.length) return;
    const w = this.w, seen = [];
    for (const [X, Z3, v] of px) {
      w.px[X + "," + Z3] = v;
      seen.push([X, Z3, v]);
    }
    this.emit({ d: "px", l: seen });
    const L = inside(w.seed, n % 2, line, a, false), base = cav(n, line, a);
    L.forEach((it, i) => {
      if (it.k === "stud" || w.taken[base + ":" + i]) return;
      const c = Math.floor(it.x / PX), p = n % 2 ? [line, a * PW + c] : [a * PW + c, line];
      if (!px.some((q) => q[0] === p[0] && q[1] === p[1])) return;
      w.taken[base + ":" + i] = 1;
      this.emit({ d: "gone", u: base + ":" + i, gen: 1, by: "" });
      this.do({ a: "drop", it: { k: it.k }, p: [(p[0] + 0.5) * PX, it.y, (p[1] + 0.5) * PX], r: [0, 0, 0, 1], v: [0, 0, 0] }, "");
    });
    this.props(px);
  }
  props(px) {
    const hit = (x, z) => px.some(([X, Z3]) => Math.abs((X + 0.5) * PX - x) < 0.26 && Math.abs((Z3 + 0.5) * PX - z) < 0.26);
    for (const p of this.around ? this.around((px[0][0] + 0.5) * PX, (px[0][1] + 0.5) * PX, 3) : []) if (p.f && (p.f.wall || p.k === "door") && !p.built && !this.w.gone[p.id] && hit(p.x - Math.sin(p.ang) * 0.1, p.z - Math.cos(p.ang) * 0.1)) {
      this.w.gone[p.id] = 1;
      this.emit({ d: "fell", id: p.id });
    }
    for (const b of hung(this.w, px)) {
      const x = buildAct(this, { a: "unbuild", id: b.id }, "");
      if (x.ok) for (const k in x.give) this.do({ a: "drop", it: x.give[k] > 1 ? { k, c: x.give[k] } : { k }, p: [b.x + (Math.random() - 0.5) * 0.3, b.y, b.z + (Math.random() - 0.5) * 0.3], r: [0, 0, 0, 1], v: [0, 0, 0] }, "");
    }
  }
  loot(u) {
    if (u[0] === "W") return this.hidden(u);
    if (u[0] === "C") {
      const i2 = u.lastIndexOf(":"), p2 = this.prop(u.slice(2, i2)), n = { couch: 4, mattress: 3, chair: 1, h_bed: 4, h_sofa: 4, h_wing: 2 }[p2 && p2.k] || 0;
      return +u.slice(i2 + 1) < n ? { u, k: "fabricr", fv: CLOTHOF[p2.k] } : null;
    }
    const i = u.lastIndexOf(":"), p = this.prop(u.slice(0, i));
    return p && p.loot && p.loot.find((l) => l.u === u) || null;
  }
  do(a, who = "me") {
    const w = this.w, no = (why) => ({ ok: false, why });
    switch (a.a) {
      case "take": {
        const u = String(a.u);
        if (w.drops[u]) {
          const it = w.drops[u];
          delete w.drops[u];
          this.emit({ d: "gone", u, by: who });
          const o = plainItem({ ...it, u });
          if (it.nc) o.nc = 1;
          return { ok: true, it: o };
        }
        if (w.taken[u]) return no("gone");
        const l = this.loot(u);
        if (!l) return no("gone");
        w.taken[u] = 1;
        this.emit({ d: "gone", u, gen: 1, by: who });
        if (u[0] === "W" && baseOf(l.k) === "stud") {
          const c = cavity(u);
          this.open(c.v, c.line, c.a, columns2(this.D, w, (X, Z3) => this.at(X, Z3), c.v, c.line, c.a));
        }
        return { ok: true, it: plainItem(l) };
      }
      case "drop": {
        const it = a.it;
        if (!it || !ITEMS[it.k] || !Array.isArray(a.p) || a.p.length !== 3 || !a.p.every(Number.isFinite)) return no("bad");
        const u = "d" + w.nid++;
        const r = { ...plainItem(it), u, p: a.p.map((v) => Math.round(v * 1e3) / 1e3), r: (a.r || [0, 0, 0, 1]).map((v) => Math.round(v * 1e3) / 1e3) };
        if (r.o && ITEMS[r.k].burn) r.n = w.t;
        if (a.s) r.s = String(a.s).slice(0, 40);
        if (a.open && ITEMS[r.k].refill) r.nc = 1;
        w.drops[u] = r;
        const k = Object.keys(w.drops);
        if (k.length > this.lim.drops) {
          const old = k.find((q) => w.drops[q].p[1] < 0.12) || k[0];
          delete w.drops[old];
          this.emit({ d: "gone", u: old, by: "" });
        }
        this.emit({ d: "drop", it: r, v: a.v, by: who });
        return { ok: true, u };
      }
      case "settle": {
        const it = w.drops[a.u];
        if (!it || !Array.isArray(a.p) || !a.p.every(Number.isFinite)) return no("gone");
        it.p = a.p.map((v) => Math.round(v * 1e3) / 1e3);
        if (a.r) it.r = a.r.map((v) => Math.round(v * 1e3) / 1e3);
        this.emit({ d: "settle", u: a.u, p: it.p, r: it.r, by: who });
        return { ok: true };
      }
      case "hit": {
        const q = { n: a.n & 3, line: a.line | 0, a: a.p | 0, u: +a.u, v: +a.v, t: TYPES.includes(a.t) ? a.t : "fist", s: Math.max(0.3, Math.min(1.4, +a.s || 0)), b: a.b ? 1 : 0 };
        if (!Number.isFinite(q.u + q.v) || q.u < 0 || q.u > PW * PX || q.v < 0 || q.v > 2.7) return no("bad");
        if ((q.n % 2 ? q.a * PW : q.line) * PX >= POOLZ - 1) return no("tile");
        if ((q.n % 2 ? q.a * PW : q.line) * PX < HOTZ + 1) return no("marble");
        const r = blow(this.D, w, (X, Z3) => this.at(X, Z3), q, null);
        if (!r) return no("solid");
        this.emit({ d: "hit", k: r.k, h: r.hit, id: r.id, by: who, host: 1 });
        const nx = [0, 1, 0, -1][q.n], nz = [1, 0, -1, 0][q.n], along = q.a * PW * PX + q.u, pl = (q.line + (q.n < 2 ? 1 : 0)) * PX, p = q.n % 2 ? [pl + nx * 0.08, q.v, along] : [along, q.v, pl + nz * 0.08];
        for (const k of r.drops) this.do({ a: "drop", it: { k }, p, r: [Math.random() * 0.4, Math.random(), 0, 0.7], v: [nx * (0.5 + Math.random()) + (Math.random() - 0.5) * 0.6, 0.4, nz * (0.5 + Math.random()) + (Math.random() - 0.5) * 0.6] }, "");
        this.open(q.n, q.line, q.a, r.px);
        return { ok: true, area: r.area, thick: r.thick };
      }
      case "tile": {
        const n = a.n & 3, line = a.line | 0, i = a.i | 0, y = a.y | 0, X = n % 2 ? line : i, Z3 = n % 2 ? i : line;
        if (a.t !== "hammer") return no("hard");
        if (Z3 * PX < POOLZ || y < 0 || y > 19) return no("bad");
        const bx = Math.floor(X / BL), bz = Math.floor(Z3 / BL), b = block(w.seed, bx, bz, this.opt), o = (Z3 - bz * BL) * BL + X - bx * BL;
        if (b.M[o] !== WALL) return no("bad");
        if (b.D[o] > 32) return no("window");
        const T = w.tiles = w.tiles || {}, k = n + "," + line + "," + i + "," + y;
        if (T[k] >= 9) return no("gone");
        const v = (T[k] || 0) + Math.max(0.4, Math.min(1.4, +a.s || 0));
        if (v < 1.5) {
          T[k] = Math.round(v * 10) / 10;
          return { ok: true, crack: 1 };
        }
        T[k] = 9;
        const all = Object.keys(T);
        if (all.length > 4e3) delete T[all[0]];
        this.emit({ d: "tile", k, by: who });
        const nx = [0, 1, 0, -1][n], nz = [1, 0, -1, 0][n], pl = (line + (n < 2 ? 1 : 0)) * PX, al = (i + 0.5) * PX;
        this.do({ a: "drop", it: { k: "tile" }, p: n % 2 ? [pl + nx * 0.1, (y + 0.5) * PX, al] : [al, (y + 0.5) * PX, pl + nz * 0.1], r: [Math.random() * 0.3, Math.random(), 0.2, 0.7], v: [nx * (0.5 + Math.random() * 0.6), 0.5, nz * (0.5 + Math.random() * 0.6)] }, "");
        return { ok: true, off: 1 };
      }
      case "nail":
      case "drive":
      case "pry":
      case "tilt":
      case "build":
      case "unbuild":
      case "move":
      case "link":
      case "unlink":
      case "switch":
      case "put":
      case "get":
        return buildAct(this, a, who);
      case "num": {
        const k = String(a.k).slice(0, 48);
        if (!/^(arc|day|win|fh):/.test(k)) return no("bad");
        w.open[k] = Math.max(0, Math.min(1e6, Math.round(+a.v || 0)));
        if (k.startsWith("fh:")) {
          const v = w.open[k];
          delete w.open[k];
          if (v) w.open[k] = v;
          const L = Object.keys(w.open).filter((q) => q.startsWith("fh:"));
          if (L.length > 60) {
            delete w.open[L[0]];
            this.emit({ d: "open", k: L[0], v: 0, by: "" });
          }
          this.emit({ d: "open", k, v, by: who });
          return { ok: true };
        }
        this.emit({ d: "open", k, v: w.open[k], by: who });
        return { ok: true };
      }
      // a high score, the day somebody was at a changer
      case "tune": {
        const m = w.built[a.id], c = a.cam == null ? null : w.built[a.cam];
        if (!m || m.k !== "monitor" || a.cam != null && (!c || c.k !== "cam" || this.own && c.by !== m.by)) return no("bad");
        const k = (c || m).id + "/6";
        w.open[k] = Math.max(0, Math.min(c ? 3 : 4e3, a.v | 0));
        this.emit({ d: "open", k, v: w.open[k], by: "" });
        return { ok: true, v: w.open[k] };
      }
      case "clock": {
        if (!this.may || !this.may(who)) return no("no");
        return this.turn(a.h);
      }
      case "rift": {
        const r = a.r;
        if (!this.may || !this.may(who)) return no("no");
        if (!r || ![r.x, r.z].every(Number.isFinite) || ![0, 1, 2, 3].includes(r.n) || ![5, 37, ARC, 94].includes(r.l) || levelAt(r.z) !== 0) return no("bad");
        const id = Math.max(Math.round((w.awake || 0) * 10), w.rift ? w.rift.id : 0) + 1;
        this.rift({ x: r.x, z: r.z, n: r.n, l: r.l, id, until: (w.awake || 0) + 600 });
        return { ok: true };
      }
      case "way": {
        const y = w.way = wayOf(w);
        if (a.i != null) {
          const i = a.i | 0;
          if (i < 0 || i > 4) return no("bad");
          if (y.p[i]) return no("there");
          y.p[i] = 1;
        }
        if (a.o) {
          if (y.p.some((v) => !v)) return no("parts");
          y.o = 1;
        }
        if (a.n) y.n++;
        if (a.all) {
          if (!/ending/i.test(w.seedText || "")) return no("bad");
          y.p = [1, 1, 1, 1, 1];
          y.o = 1;
          y.g = 1;
        }
        this.emit({ d: "way", v: { ...y, p: [...y.p] }, i: a.i, o: a.o || a.all ? 1 : 0, by: who });
        return { ok: true };
      }
      case "open": {
        const p = this.prop(a.id) || w.built[a.id];
        if (!p) return no("bad");
        const v = Math.max(-2.2, Math.min(2.2, +a.v || 0)), k = a.id + "/" + (a.i | 0);
        w.open[k] = Math.round(v * 100) / 100;
        this.emit({ d: "open", k, v: w.open[k], by: who });
        return { ok: true };
      }
      case "tap": {
        const id = a.id, bb = w.built[id], p = bb ? { k: TANK[bb.k] } : this.prop(id), cap = p && HOLDS[p.k];
        if (!cap) return no("bad");
        const F0 = w.foul = w.foul || {}, left = w.left[id] == null ? p.left || 0 : w.left[id], tell = () => this.emit({ d: "left", id, v: w.left[id], ...bb ? { f: F0[id] ? 1 : 0 } : {} }), r5 = (v) => Math.max(0, Math.min(1, Math.round(v * 1e5) / 1e5));
        if (a.fill) {
          if (!bb) return no("bad");
          const got2 = Math.min((1 - left) * cap, Math.max(0, Math.min(400, +a.fill || 0)));
          if (got2 < 1) return no("full");
          if (p.k === "c_barrel") {
            if (a.dt) F0[id] = 1;
            else if (left <= 0) delete F0[id];
          }
          w.left[id] = r5(left + got2 / cap);
          tell();
          return { ok: true, ml: got2 };
        }
        let ml = Math.max(0, Math.min(400, +a.ml || 0)), it = null, D = 0;
        if (a.into) {
          it = w.drops[a.into];
          D = it && ITEMS[it.k].refill && ITEMS[it.k].drink.ml;
          if (!D || p.k !== "c_pure" || Math.hypot(it.p[0] - bb.x, it.p[2] - bb.z) > 0.6) return no("bad");
          const T = Date.now(), L = this.into = this.into || /* @__PURE__ */ new Map();
          if (T - (L.get(id) || 0) < 250) return no("wait");
          L.set(id, T);
          ml = Math.min(ml, 80, (1 - (it.q == null ? 1 : it.q)) * D);
          if (ml <= 0) return no("full");
        }
        const got = Math.min(ml, left * cap);
        w.left[id] = r5(left - got / cap);
        if (bb && !w.left[id]) delete F0[id];
        tell();
        if (it && got > 0) {
          const q = it.q == null ? 1 : it.q;
          if (q < REST) delete it.dt;
          it.q = r5(q + got / D);
          this.emit({ d: "poured", u: a.into, q: it.q, dt: it.dt ? 1 : 0 });
        }
        return { ok: true, ml: got, left: w.left[id] };
      }
      case "vend": {
        const p = this.prop(a.id);
        if (!p || p.k !== "vending") return no("bad");
        if (!p.power) return no("dead");
        const n = w.stock[a.id] || 0;
        w.stock[a.id] = n + 1;
        const k = p.stock[n];
        this.emit({ d: "vend", id: a.id, n: n + 1, k: k || null });
        return k ? { ok: true, k } : no("empty");
      }
      case "mark": {
        const m = a.m;
        if (!m || !Array.isArray(m.p) || m.p.length < 6 || m.p.length > 400 || !m.p.every(Number.isFinite)) return no("bad");
        const r = { id: w.nid++, n: m.n | 0, w: +m.w, p: m.p.map((v) => Math.round(v * 1e3) / 1e3), c: m.c ? 1 : 0, by: who };
        w.marks.push(r);
        if (w.marks.length > 900) {
          const o = w.marks.shift();
          this.emit({ d: "unmark", id: o.id });
        }
        this.emit({ d: "mark", m: r });
        return { ok: true, id: r.id };
      }
      case "unmark": {
        const i = w.marks.findIndex((m) => m.id === a.id);
        if (i < 0) return no("gone");
        w.marks.splice(i, 1);
        this.emit({ d: "unmark", id: a.id });
        return { ok: true };
      }
      case "rest": {
        const r = { x: +a.x, z: +a.z, k: String(a.k || "").slice(0, 20), t: Math.round(w.t), by: who };
        if (!Number.isFinite(r.x + r.z)) return no("bad");
        const o = w.rests.find((q) => Math.hypot(q.x - r.x, q.z - r.z) < 3);
        if (o) o.t = r.t;
        else {
          w.rests.push(r);
          if (w.rests.length > 80) w.rests.shift();
          this.emit({ d: "rest", r });
        }
        return { ok: true, known: !!o };
      }
      case "room": {
        const k = String(a.b).slice(0, 24), l = w.rooms[k] = w.rooms[k] || [];
        const n = a.n | 0;
        if (l.includes(n)) return { ok: true, old: true };
        l.push(n);
        w.nrooms++;
        this.emit({ d: "room", b: k, n });
        return { ok: true };
      }
      case "mk":
      case "mkr":
        return this.mk ? this.mk(a, who) : no("bad");
      case "smash": {
        const b = w.built[a.id], p = b ? null : this.prop(a.id);
        if (b ? b.k !== "door" : !p || p.k !== "door" || w.gone[a.id]) return no("gone");
        if (!b) {
          w.gone[a.id] = 1;
          this.emit({ d: "fell", id: a.id });
          return { ok: true };
        }
        const x = buildAct(this, { a: "unbuild", id: b.id }, "");
        if (x.ok) for (const k in x.give) this.do({ a: "drop", it: x.give[k] > 1 ? { k, c: x.give[k] } : { k }, p: [b.x + (Math.random() - 0.5) * 0.5, 0.4, b.z + (Math.random() - 0.5) * 0.5], r: [0, 0, 0, 1], v: [0, 0, 0] }, "");
        return { ok: !!x.ok };
      }
      case "hurl": {
        const p = this.prop(a.id);
        if (!p || !/^(chair|bin|sign)$/.test(p.k) || w.gone[a.id] || w.built[a.id]) return no("gone");
        w.gone[a.id] = 1;
        this.emit({ d: "fell", id: a.id, quiet: 1 });
        return { ok: true };
      }
      case "event": {
        const e = { k: String(a.k).slice(0, 24), t: Math.round(w.t), x: +a.x || 0, z: +a.z || 0, v: a.v };
        w.events.push(e);
        if (w.events.length > 120) w.events.shift();
        this.emit({ d: "event", e, by: who });
        return { ok: true };
      }
    }
    return no("unknown");
  }
};

// src/ui/spawnname.js
var BOSS = "tobxz";
var named = (n) => String(n || "").trim().toLowerCase() === BOSS;

// src/inventory.js
var firstInv = (t) => {
  const d = freshInv();
  if (isDark(t)) d.belt[0] = { k: "torch", q: 1 };
  return d;
};
var freshInv = () => ({ belt: Array(BELT).fill(null), pock: Array(POCKETS).fill(null), pack: null, slots: [], hands: [null, null], watch: null });
var Inventory = class _Inventory {
  constructor(d) {
    this.d = { ...freshInv(), ...d };
    for (const [n, m] of [["belt", BELT], ["pock", POCKETS]]) {
      const l = this.d[n] = Array.isArray(this.d[n]) ? this.d[n] : [];
      while (l.length < m) l.push(null);
    }
    this.changed = null;
  }
  get size() {
    return this.d.pack ? ITEMS[this.d.pack.k].pack.slots : 0;
  }
  get carry() {
    return this.d.pack ? ITEMS[this.d.pack.k].pack.carry : PLAYER.carry;
  }
  lists() {
    return [["belt", this.d.belt, BELT], ["pock", this.d.pock, POCKETS], ["slots", this.d.slots, this.size]];
  }
  static kg(i) {
    if (!i) return 0;
    const t = ITEMS[i.k], q = i.q == null ? 1 : i.q;
    return t.kg * (i.c || 1) * (t.drink ? 0.06 + 0.94 * q : t.eat ? 0.2 + 0.8 * q : 1);
  }
  get kg() {
    let k = 0;
    for (const [, l] of this.lists()) for (const i of l) k += _Inventory.kg(i);
    if (this.d.pack) k += ITEMS[this.d.pack.k].kg;
    for (const i of this.d.hands) k += _Inventory.kg(i);
    return k;
  }
  all() {
    const o = [];
    for (const [n, l, m] of this.lists()) for (let i = 0; i < m; i++) if (l[i]) o.push([n, i, l[i]]);
    return o;
  }
  same(a, b) {
    return a && b && a.k === b.k && (a.fv | 0) === (b.fv | 0) && !a.dt === !b.dt && a.q == null && b.q == null && !a.o && !b.o && a.n == null && b.n == null && a.f == null && b.f == null && !a.pg && !b.pg && ITEMS[a.k].stack > 1;
  }
  get(n, i) {
    return (n === "belt" ? this.d.belt : n === "pock" ? this.d.pock : this.d.slots)[i] || null;
  }
  why(it) {
    return this.kg - (this.d.hands.includes(it) ? _Inventory.kg(it) : 0) + _Inventory.kg(it) > this.carry + 1e-6 ? "heavy" : "";
  }
  fits(it) {
    const t = ITEMS[it.k];
    if (t.pack && it.k === "pack") return false;
    return true;
  }
  put(it, n, i) {
    if (it && it.nc) {
      delete it.nc;
      delete it.r;
    }
    if (!this.fits(it) || this.why(it)) return false;
    const L = n === "belt" ? this.d.belt : n === "pock" ? this.d.pock : this.d.slots, max = n === "slots" ? this.size : n === "belt" ? BELT : POCKETS;
    if (i < 0 || i >= max) return false;
    if (n === "pock" && it.k === "jug") return false;
    const s = L[i];
    if (!s) {
      L[i] = it;
      this.touch();
      return null;
    }
    if (this.same(s, it)) {
      const cap = ITEMS[it.k].stack, have = s.c || 1, more = it.c || 1, t = Math.min(cap - have, more);
      if (t <= 0) return false;
      s.c = have + t;
      this.touch();
      return more - t > 0 ? { ...it, c: more - t } : null;
    }
    return false;
  }
  add(it) {
    const L = this.lists();
    for (const [n, l, m] of L) for (let i = 0; i < m; i++) if (l[i] && this.same(l[i], it) && (l[i].c || 1) < ITEMS[it.k].stack) {
      const r = this.put(it, n, i);
      if (r === null) return null;
      if (r) it = r;
    }
    for (const [n, , m] of [L[2], L[1], L[0]]) for (let i = 0; i < m; i++) if (!this.get(n, i)) {
      const r = this.put(it, n, i);
      if (r !== false) return r;
    }
    return it;
  }
  // the bag tidied up: the same things together, in the order one looks for them
  sort() {
    const L = this.d.slots.filter(Boolean), o = [];
    for (const it of L) {
      let c = it.c || 1;
      const cap = ITEMS[it.k].stack;
      for (const q of o) if (c && this.same(q, it) && (q.c || 1) < cap) {
        const t = Math.min(cap - (q.c || 1), c);
        q.c = (q.c || 1) + t;
        c -= t;
      }
      if (c) {
        const n = { ...it };
        if (c > 1) n.c = c;
        else delete n.c;
        o.push(n);
      }
    }
    const T = Object.keys(ITEMS), g = (i) => {
      const t = ITEMS[i.k];
      return t.raw ? 5 : t.tool ? 0 : t.heal || t.wrap ? 1 : t.drink ? 2 : t.eat ? 3 : 4;
    };
    o.sort((a, b) => g(a) - g(b) || T.indexOf(a.k) - T.indexOf(b.k) || (b.c || 1) - (a.c || 1));
    this.d.slots = o;
    this.touch();
  }
  take(n, i, one = true) {
    const L = n === "belt" ? this.d.belt : n === "pock" ? this.d.pock : this.d.slots, s = L[i];
    if (!s) return null;
    if (one && (s.c || 1) > 1 && s.k !== "coin") {
      s.c--;
      if (s.c === 1) delete s.c;
      this.touch();
      const o = plainItem(s);
      delete o.c;
      return o;
    }
    L[i] = null;
    this.touch();
    return s;
  }
  wear(it) {
    if (this.d.pack) return false;
    this.d.pack = { k: it.k };
    this.d.slots = Array.isArray(it.pg) ? it.pg : [];
    this.touch();
    return true;
  }
  unwear() {
    const p = this.d.pack;
    if (!p) return null;
    const it = { k: p.k, pg: this.d.slots.map((s) => s || null) };
    this.d.pack = null;
    this.d.slots = [];
    this.touch();
    return it;
  }
  touch() {
    this.changed && this.changed();
  }
};

// src/gunstate.js
var CAP = 7;
var int = (v, a, b) => Math.max(a, Math.min(b, Math.round(+v) || 0));
function setRight(it) {
  if (it.k === "mag") {
    it.n = int(it.n, 0, CAP);
    if (!it.n) delete it.n;
  } else if (it.k === "pistol") {
    const g = it.pg && typeof it.pg === "object" && !Array.isArray(it.pg) ? it.pg : { m: 0 };
    it.pg = { m: g.m == null ? null : int(g.m, 0, CAP), c: g.c ? 1 : 0, ...g.b && !g.c ? { b: 1 } : {}, ...g.m == null && g.l != null ? { l: int(g.l, 0, CAP) } : {} };
  }
  return it;
}
function within(it) {
  if (it.k === "mag") return it.n ? [["round", int(it.n, 0, CAP)]] : [];
  if (it.k !== "pistol") return [];
  const g = it.pg && typeof it.pg === "object" && !Array.isArray(it.pg) ? it.pg : { m: 0 }, L = [], r = (g.m == null ? int(g.l, 0, CAP) : int(g.m, 0, CAP)) + (g.c ? 1 : 0);
  if (g.m != null || g.l != null) L.push(["mag", 1]);
  if (r) L.push(["round", r]);
  return L;
}
var full = (it) => {
  if (it.k === "mag") it.n = CAP;
  else if (it.k === "pistol") it.pg = { m: CAP, c: 0 };
  return it;
};

// src/server/realm.js
var KINDS = Object.keys(ITEMS);
var RANK = { player: 0, mod: 1, admin: 2, owner: 3 };
var LIMITS = { drops: 2600, built: 4e3, links: 1500 };
var REACH = 9;
var PAYR = 7.5;
var RIFT = { every: 1800, odds: 1 / 15, stays: 600 };
var SLEEPY = 120;
var BACK2 = { home: [0.5, 1], far: [2, 4], vend: [3, 5], tap: 8, see: 30, close: 4, every: 10, most: 4 };
var HOUR = 36e5;
var span = (a) => (a[0] + Math.random() * (a[1] - a[0])) * HOUR;
var CABLE = Object.values(RECIPE).find((r) => r.place === "cable") || { needs: { wire: 1 } };
var JUNK = /* @__PURE__ */ new Set([...Object.keys(ITEMS).filter((k) => /_cap$|^lid$|_lid$/.test(k)), "dart"]);
var PIECES = { cookie: ["cookies"], apricot: ["fruit"], chip: ["crisps"], slice: ["bread"], jerkys: ["jerky"], pretzel: ["pretzels"], cracker: ["crackers"], bonbon: ["choco"], gauze: ["aid"], photo: ["camera", "notebook"], note: ["notebook"] };
var SOFT = { coin: 60, glow: 8, choco: 8, bonbon: 8, battery: 8 };
var num2 = (v, a, b, d = 0) => Number.isFinite(+v) ? Math.max(a, Math.min(b, +v)) : d;
var r2 = (v) => Math.round(v * 100) / 100;
function count(inv, out = {}) {
  const add = (i, d = 0) => {
    if (!i || typeof i !== "object" || !ITEMS[i.k] || d > 4) return;
    out[i.k] = (out[i.k] || 0) + Math.max(1, Math.min(999, i.c | 0 || 1));
    for (const [k, n] of within(i)) out[k] = (out[k] || 0) + n;
    if (Array.isArray(i.pg) && ITEMS[i.k].pack) i.pg.forEach((q) => add(q, d + 1));
  };
  if (!inv) return out;
  if (Array.isArray(inv)) {
    inv.forEach((i) => add(i));
    return out;
  }
  for (const n of ["belt", "pock", "slots", "hands"]) if (Array.isArray(inv[n])) inv[n].forEach((i) => add(i));
  if (inv.pack) add({ k: inv.pack.k });
  if (inv.watch) add({ k: "watch" });
  if (inv.gog) add({ k: "goggles" });
  if (inv.slip) add({ k: "slippers" });
  return out;
}
var tidy = (i) => {
  if (!i || typeof i !== "object" || !ITEMS[i.k]) return null;
  const o = { ...i }, cap = ITEMS[i.k].stack || 1;
  if (o.c != null) {
    o.c = Math.max(1, Math.min(Math.max(cap, 1), o.c | 0));
    if (o.c < 2) delete o.c;
  }
  for (const k of ["q", "f"]) if (o[k] != null) o[k] = num2(o[k], 0, 1, 1);
  return setRight(o);
};
function cleanInv(v) {
  const d = { ...freshInv() };
  if (!v || typeof v !== "object") return d;
  for (const [n, m] of [["belt", 12], ["pock", 20], ["slots", 80], ["hands", 2]]) d[n] = (Array.isArray(v[n]) ? v[n].slice(0, m) : d[n]).map(tidy);
  while (d.hands.length < 2) d.hands.push(null);
  d.pack = v.pack && ITEMS[v.pack.k] && ITEMS[v.pack.k].pack ? { k: v.pack.k } : null;
  d.watch = v.watch && typeof v.watch === "object" ? v.watch : null;
  if (v.gog) d.gog = v.gog;
  if (v.slip) d.slip = v.slip;
  for (const k in v) if (!(k in d) && typeof v[k] !== "object") d[k] = v[k];
  return d;
}
var Realm = class {
  // link: { send(slot, m), all(m, except), bin(slot, list of pieces), log(text) }
  constructor(meta, w, link) {
    this.meta = meta;
    this.w = w;
    this.link = link;
    this.on = /* @__PURE__ */ new Map();
    this.q = [];
    this.dirty = false;
    this.t = 0;
    this.lead = -1;
    this.want = null;
    this.trades = /* @__PURE__ */ new Map();
    this.tn = 1;
    this.odds = RIFT.odds;
    w.players = w.players || {};
    w.zones = w.zones || [];
    const au = this.au = new Authority(w, (d) => {
      this.dirty = true;
      this.q.push(d);
      this.note(d);
      if (d.d === "built" || d.d === "unbuilt") this.bx = null;
    });
    au.lim = LIMITS;
    au.own = true;
    au.around = (x, z, r) => this.around(x, z, r);
    au.boxes = (x, z, r) => this.boxes(x, z, r);
    au.people = () => this.people();
    au.broken = (n, x, y, z) => this.hole(n, x, y, z);
    au.may = (id) => this.rank(id) >= RANK.owner;
    this.blocks = /* @__PURE__ */ new Map();
    this.now = () => Date.now();
    if (!w.back) {
      const T = Date.now(), B = w.back = {};
      for (const u in w.taken) if (!/^[WC]/.test(u)) B[u] = T + span(BACK2.far);
      for (const id in w.left) if (!w.built[id]) B["T" + id] = T + HOUR;
      for (const id in w.stock) B["V" + id] = T + span(BACK2.vend);
    }
  }
  get n() {
    return this.on.size;
  }
  role(id) {
    return id === this.meta.owner ? "owner" : this.meta.roles[id] || "player";
  }
  rank(id) {
    return RANK[this.role(id)];
  }
  // ---------------------------------------------------------------- what stands where, without a picture
  props(bx, bz) {
    const k = bx + "," + bz;
    let L = this.blocks.get(k);
    if (!L) {
      L = block(this.w.seed, bx, bz, this.au.opt).props.map((p) => this.make(p, p.x + bx * BLM, p.z + bz * BLM));
      this.blocks.set(k, L);
      if (this.blocks.size > 160) this.blocks.delete(this.blocks.keys().next().value);
    }
    return L;
  }
  make(d, x, z) {
    const f = F[d.k];
    return { id: d.id, k: d.k, f, x, z, y: d.y != null ? d.y : f && f.y || 0, ang: (d.r || 0) * Math.PI / 2, lock: d.lock };
  }
  built() {
    if (this.bx) return this.bx;
    const g = this.bx = /* @__PURE__ */ new Map();
    for (const id in this.w.built) {
      const b = this.w.built[id], r = RECIPE[b.k];
      if (!r || !r.prop || b.l) continue;
      let x = b.x, z = b.z;
      if (b.px) {
        const [L, D] = r.cells;
        x = (b.x + (b.r ? D : L) / 2) * PX;
        z = (b.z + (b.r ? L : D) / 2) * PX;
      }
      const p = this.make({ id, k: r.prop, y: b.y || 0, r: b.r }, x, z);
      p.built = b;
      const k = Math.floor(x / CHM) + "," + Math.floor(z / CHM), l = g.get(k);
      if (l) l.push(p);
      else g.set(k, [p]);
    }
    return g;
  }
  around(x, z, r) {
    const o = [], in_ = (p) => Math.abs(p.x - x) < r && Math.abs(p.z - z) < r && !this.w.gone[p.id];
    for (let b = Math.floor((z - r) / BLM); b <= Math.floor((z + r) / BLM); b++) for (let a = Math.floor((x - r) / BLM); a <= Math.floor((x + r) / BLM); a++) for (const p of this.props(a, b)) if (in_(p)) o.push(p);
    const g = this.built();
    for (let b = Math.floor((z - r) / CHM); b <= Math.floor((z + r) / CHM); b++) for (let a = Math.floor((x - r) / CHM); a <= Math.floor((x + r) / CHM); a++) for (const p of g.get(a + "," + b) || []) if (in_(p)) o.push(p);
    return o;
  }
  boxes(x, z, r) {
    const o = [];
    for (const p of this.around(x, z, r + 1)) {
      const f = p.f;
      if (!f || p.k === "spot" || p.k === "papers" || p.k === "tile_bad") continue;
      const zc = f.wall ? f.d / 2 : 0;
      o.push({ x: p.x + Math.sin(p.ang) * zc, z: p.z + Math.cos(p.ang) * zc, w: f.w / 2, d: f.d / 2, a: p.ang, y: f.wall ? p.y - f.h / 2 : f.hang ? p.y - (f.up ? 0 : f.h) : p.y, h: f.wall ? p.y + f.h / 2 : f.hang ? p.y + (f.up ? Math.max(0.05, f.h) : 0.05) : p.y + (f.deck || f.h < 0.05 ? 0.012 : f.h), id: p.id, frame: f.frame, leaf: f.leaf, wall: f.wall, hang: f.hang, my: p.y, mh: f.h, ...f.leaf ? { fx: p.x, fz: p.z, w: 0.02, d: 0.02 } : {} });
    }
    for (const id in this.w.built) {
      const b = this.w.built[id];
      if (!b.l || !b.px) continue;
      const [L, D] = RECIPE[b.k].cells, w = b.r & 1 ? D : L, d = b.r & 1 ? L : D, X = (b.x + w / 2) * PX, Z3 = (b.z + d / 2) * PX;
      if (Math.abs(X - x) < r + 2 && Math.abs(Z3 - z) < r + 2) o.push({ x: X, z: Z3, w: L * PX / 2, d: D * PX / 2, a: (b.r & 1) * Math.PI / 2, y: 0, h: RECIPE[b.k].h, id });
    }
    return o;
  }
  hole(n, x, y, z) {
    const s = n < 2 ? -0.05 : 0.05, X = Math.floor((x + (n % 2 ? s : 0)) / PX), Z3 = Math.floor((z + (n % 2 ? 0 : s)) / PX), line = n % 2 ? X : Z3, al = n % 2 ? Z3 : X, a = Math.floor(al / PW), k = pkey(n, line, a);
    if (this.au.at(X, Z3) === OPEN) return true;
    if (!this.w.dmg[k]) return false;
    return this.au.D.broken(this.au.D.mask(k), (n % 2 ? z : x) - a * PW * PX, y);
  }
  people() {
    const L = [];
    for (const p of this.on.values()) if (p.at) L.push({ x: p.at.x, z: p.at.z });
    return L;
  }
  // ---------------------------------------------------------------- coming and going
  join(slot, id, name) {
    const P = this.w.players[id];
    this.on.set(slot, { slot, id, name, ack: 0, owed: [], debts: [], soft: {}, at: null, seen: Date.now(), since: Date.now(), ready: false });
    if (P) P.name = name;
    this.meta.seen = Date.now();
    this.dirty = true;
    this.leads();
    return this.role(id);
  }
  leave(slot) {
    const p = this.on.get(slot);
    if (!p) return;
    this.settle(p);
    const P = this.w.players[p.id];
    if (P) {
      if (p.at && p.moved) {
        P.pos = [r2(p.at.x), r2(p.at.z)];
        P.y = p.at.fl & 1 ? 0 : r2(p.at.floor || 0);
        P.yaw = r2(p.at.yaw);
      }
      P.last = Date.now();
    }
    this.on.delete(slot);
    for (const t of [...this.trades.values()]) if (t.from === slot || t.to === slot) this.traded(t, null);
    this.meta.seen = Date.now();
    this.dirty = true;
    this.leads();
  }
  // one of the headsets looks after the scenery: far sounds, where a portal fits, where the thing in the dark walks. It decides nothing that lasts
  leads() {
    let b = null;
    for (const p of this.on.values()) if (p.ready && (!b || p.since < b.since)) b = p;
    const s = b ? b.slot : -1;
    if (s === this.lead) return;
    if (this.on.has(this.lead)) this.link.send(this.lead, { lead: 0 });
    this.lead = s;
    if (b) {
      this.link.send(s, { lead: 1 });
      this.ask4();
    }
  }
  ask4() {
    if (this.want && this.lead >= 0) this.link.send(this.lead, { want: this.want.l });
  }
  snapshot(slot) {
    const p = this.on.get(slot);
    if (!p) return;
    this.flush();
    this.settle(p);
    const w = this.w, me = w.players[p.id], { players, back, ...rest } = w, m = this.meta;
    const s = JSON.stringify({ w: { ...rest, multi: { max: m.max, voice: m.voice !== false, online: true }, players: me ? { [p.id]: me } : {} } });
    p.ack = 0;
    p.owed = [];
    p.debts = [];
    p.ready = true;
    this.link.send(slot, { snap: 1 });
    this.link.world(slot, s);
    this.leads();
    if (this.lead === slot) this.link.send(slot, { lead: 1 });
  }
  pose(slot, x, z, y, yaw, fl, floor) {
    const p = this.on.get(slot);
    if (!p) return;
    if (!p.at || Math.hypot(p.at.x - x, p.at.z - z) > 0.05) p.moved = true;
    p.at = { x, z, y, yaw, fl, floor };
  }
  // ---------------------------------------------------------------- the ledger
  owe(p, n, it) {
    if (!it || !ITEMS[it.k]) return;
    p.owed.push({ n, k: it.k, c: it.c || 1, it: plainItem(it), t: Date.now() });
    for (const [k, c] of within(it)) p.owed.push({ n, k, c, inner: 1, t: Date.now() });
  }
  debt(p, n, need) {
    for (const k in need) if (need[k] > 0) p.debts.push({ n, k, c: need[k] });
  }
  known(p) {
    const o = count((this.w.players[p.id] || {}).inv);
    for (const e of p.owed) o[e.k] = (o[e.k] || 0) + e.c;
    return o;
  }
  // is this bag possible, with what was known and what came in since? extra: what is just leaving it
  adds(p, inv, ack, extra) {
    const P = this.w.players[p.id], old = count(P.inv), now = count(inv);
    if (extra) count(extra, now);
    const due = {}, got = {}, T = Date.now();
    for (const d of p.debts) if (d.n <= ack) due[d.k] = (due[d.k] || 0) + d.c;
    for (const e of p.owed) got[e.k] = (got[e.k] || 0) + e.c;
    const bad = [], soft = {};
    for (const k in now) {
      const have = (old[k] || 0) + (got[k] || 0) - (due[k] || 0), more = now[k] - Math.max(0, have);
      if (more <= 0 || JUNK.has(k)) continue;
      if (PIECES[k] && PIECES[k].some((q) => old[q] || got[q])) continue;
      const S = SOFT[k];
      if (S) {
        const s = p.soft[k] = (p.soft[k] || []).filter((t) => T - t < 36e5);
        if (s.length + more <= S) {
          soft[k] = more;
          continue;
        }
      }
      bad.push(k + "+" + more);
    }
    if (bad.length) return bad.join(" ");
    for (const k in soft) for (let i = 0; i < soft[k]; i++) p.soft[k].push(T);
    for (const k in now) {
      let g = now[k] - Math.max(0, (old[k] || 0) - (due[k] || 0));
      for (const e of p.owed) {
        if (g <= 0) break;
        if (e.k !== k) continue;
        const t = Math.min(g, e.c);
        e.c -= t;
        g -= t;
      }
    }
    p.owed = p.owed.filter((e) => e.c > 0 && !(e.n <= ack && T - e.t > 2e4));
    p.debts = p.debts.filter((d) => d.n > ack);
    return "";
  }
  bag(p, inv, ack, extra) {
    const P = this.w.players[p.id];
    if (!P) return false;
    const d = cleanInv(inv);
    ack = Math.max(p.ack, ack | 0);
    const why = this.adds(p, d, ack, extra);
    if (why) {
      p.off = (p.off || 0) + 1;
      this.link.log("bag " + p.name + " " + why);
      this.fix(p);
      return false;
    }
    p.ack = ack;
    P.inv = d;
    this.dirty = true;
    return true;
  }
  // the bag as the server has it goes back to him
  fix(p) {
    this.settle(p);
    const P = this.w.players[p.id];
    if (P) this.link.send(p.slot, { fix: P.inv });
  }
  settle(p) {
    const P = this.w.players[p.id];
    if (!P) {
      p.owed = [];
      p.debts = [];
      return;
    }
    const I2 = new Inventory(P.inv);
    I2.why = () => "";
    for (const e of p.owed) {
      if (e.n <= p.ack || e.inner) continue;
      let it = { ...e.it, c: e.c };
      delete it.u;
      if (it.c < 2) delete it.c;
      const l = I2.add(it);
      if (l) this.fall(p, l);
    }
    p.owed = [];
    for (const d of p.debts) {
      let left = d.c;
      const cut = (L, i) => {
        const q = L[i];
        if (!left || !q || q.k !== d.k) return;
        const t = Math.min(left, q.c || 1);
        left -= t;
        if ((q.c || 1) > t) {
          q.c -= t;
          if (q.c < 2) delete q.c;
        } else L[i] = null;
      };
      for (const n of ["hands", "belt", "pock", "slots"]) I2.d[n].forEach((_, i) => cut(I2.d[n], i));
    }
    p.debts = [];
    P.inv = I2.d;
    this.dirty = true;
  }
  fall(p, it) {
    const P = this.w.players[p.id], at2 = p.at || { x: P.pos[0], z: P.pos[1], floor: P.y || 0 };
    this.au.do({ a: "drop", it, p: [at2.x + (Math.random() - 0.5) * 0.6, (at2.floor || 0) + 0.6, at2.z + (Math.random() - 0.5) * 0.6], r: [0, 0, 0, 1], v: [0, 0, 0] }, "");
  }
  keep(p, k, ack) {
    if (!k || !k.body || typeof k.body !== "object" || !Array.isArray(k.pos) || JSON.stringify(k).length > 22e4) return;
    const old = this.w.players[p.id], b = {};
    for (const q in k.body) {
      const v = k.body[q];
      if (typeof v === "number") {
        if (Number.isFinite(v)) b[q] = v;
      } else b[q] = v;
    }
    for (const q of ["health", "hunger", "thirst", "fatigue", "stamina", "sanity", "condition"]) b[q] = num2(b[q], 0, 100, 50);
    b.heat = num2(b.heat, 30, 120, 72);
    b.wet = num2(b.wet, 0, 1, 0);
    b.adren = num2(b.adren, 0, 100, 4);
    if (!old) {
      const inv = cleanInv(k.inv), c = count(inv);
      const mine = count(firstInv(this.w.t));
      for (const q in c) if (!mine[q]) {
        this.link.log("first bag not empty: " + p.name);
        break;
      }
      this.w.players[p.id] = { name: p.name, body: b, inv: firstInv(this.w.t), pos: [num2(k.pos[0], -1e5, 1e5, 24), num2(k.pos[1], -1e5, 1e5, 24)], yaw: num2(k.yaw, -9, 9), rooms: {} };
      this.dirty = true;
      if (Object.keys(c).length || Object.keys(mine).length) this.fix(p);
      return;
    }
    old.body = b;
    old.name = p.name;
    if (k.rooms) old.rooms = k.rooms;
    old.yaw = num2(k.yaw, -99, 99);
    old.y = num2(k.y, -6, 40);
    const x = num2(k.pos[0], -1e5, 1e5, old.pos[0]), z = num2(k.pos[1], -1e5, 1e5, old.pos[1]);
    if (!p.at || Math.hypot(x - p.at.x, z - p.at.z) < 12) old.pos = [x, z];
    this.dirty = true;
    this.bag(p, k.inv, ack);
  }
  // ---------------------------------------------------------------- questions
  place(a) {
    const w = this.w;
    switch (a.a) {
      case "drop":
        return a.p;
      case "drops":
        return a.p;
      case "settle":
      case "take": {
        const d = w.drops[a.u];
        if (d) return d.p;
        const u = String(a.u);
        if (u[0] === "W") {
          const c = cavity(u);
          return c ? c.v % 2 ? [c.line * PX, 1, (c.a + 0.5) * PW * PX] : [(c.a + 0.5) * PW * PX, 1, c.line * PX] : null;
        }
        return this.spot(u[0] === "C" ? u.slice(2, u.lastIndexOf(":")) : u.slice(0, u.lastIndexOf(":")));
      }
      case "hit": {
        const n = a.n & 3, al = (a.p | 0) * PW * PX + num2(a.u, 0, 2);
        return n % 2 ? [(a.line | 0) * PX, 1, al] : [al, 1, (a.line | 0) * PX];
      }
      case "tile":
        return a.n & 1 ? [(a.line | 0) * PX, 1, (a.i | 0) * PX] : [(a.i | 0) * PX, 1, (a.line | 0) * PX];
      case "build": {
        const r = RECIPE[a.k];
        const s = r && r.place === "px" ? PX : 1;
        return [+a.x * s, 1, +a.z * s];
      }
      case "link":
        return this.spot(a.q);
      case "unlink":
        return this.spot(a.p);
      case "move":
      case "unbuild":
      case "nail":
      case "drive":
      case "pry":
      case "tilt":
      case "open":
      case "switch":
      case "tune":
      case "put":
      case "get":
      case "tap":
      case "vend":
        return this.spot(a.id);
    }
    return null;
  }
  spot(id) {
    const b = this.w.built[id];
    if (b) {
      const s = b.px ? PX : 1;
      return [b.x * s, b.y || 0, b.z * s];
    }
    const q = String(id).split(",");
    if (q.length !== 3) return null;
    const p = this.props(+q[0], +q[1]).find((o) => o.id === String(id));
    return p ? [p.x, p.y, p.z] : null;
  }
  // ---- safe zones
  zone(x, z) {
    return this.w.zones.find((o) => Math.hypot(o.x - x, o.z - z) < o.r) || null;
  }
  guest(o, id) {
    return o.by === id || (o.with || []).includes(id) || this.rank(id) >= RANK.mod || o.who === "friends" && this.link.friends && this.link.friends(o.by, id);
  }
  act(p, n, a, inv, ack) {
    const id = p.id, P = this.w.players[id], no = (why, x) => ({ ok: false, why, ...x });
    if (!a || typeof a.a !== "string" || !P) return no("bad");
    const at2 = this.place(a), T = Date.now();
    if (at2 && p.at && !at2.every(Number.isFinite)) return no("bad");
    if (at2 && p.at && Math.hypot(at2[0] - p.at.x, at2[2] - p.at.z) > REACH) return no("far");
    if (at2 && /^(hit|tile|build|move|unbuild|nail|drive|pry|link|unlink|put|get|take)$/.test(a.a)) {
      const o = this.zone(at2[0], at2[2]);
      if (o && !this.guest(o, id)) {
        if (T - (p.zt || 0) > 3e3) {
          p.zt = T;
          this.link.send(p.slot, { say: { k: "note", t: "This is the safe zone of " + o.name + ".", bad: 1 } });
        }
        return no("zone");
      }
    }
    const out = a.a === "drop" ? [a.it] : a.a === "put" ? [a.it] : a.a === "drops" ? Array.isArray(a.l) ? a.l.slice(0, 60) : [] : null;
    if (out) {
      if (!inv || out.some((i) => !i || !ITEMS[i.k])) return no("bad");
      if (!this.bag(p, inv, ack, out)) return no("yours");
    } else if (inv && !this.bag(p, inv, ack)) return no("yours");
    const back = () => {
      for (const i of out) this.owe(p, n, i);
    };
    let need = null;
    if (a.a === "build") {
      const r3 = RECIPE[a.k];
      if (!r3) return no("unknown");
      need = cost(r3, true, r3.wood ? a.m | 0 : 0);
      if (!this.pays(p, need, at2)) return no("Not enough material.");
    } else if (a.a === "link") {
      need = cost(CABLE, true);
      if (!this.pays(p, need, at2)) return no("Not enough material.");
    } else if (a.a === "nail") {
      need = { nails: 1 };
      if (!this.pays(p, need, null)) return no("bad");
    }
    switch (a.a) {
      case "drops": {
        const q = a.p;
        if (!Array.isArray(q) || !q.every(Number.isFinite)) {
          back();
          return no("bad");
        }
        for (const i of out) this.au.do({ a: "drop", it: i, p: [q[0] + (Math.random() - 0.5) * 0.8, q[1], q[2] + (Math.random() - 0.5) * 0.8], r: [0, 0, 0, 1], v: [0, 0, 0] }, id);
        return { ok: true };
      }
      case "craft": {
        const r3 = RECIPE[a.r];
        if (!r3 || !r3.make) return no("unknown");
        const m = r3.wood ? a.m | 0 : 0;
        if (r3.near === "saw" && p.at && !this.around(p.at.x, p.at.z, 4).some((q) => q.f && q.f.saw)) return no("You need a saw bench for that.");
        if (r3.near === "bench" && p.at && !this.around(p.at.x, p.at.z, BENCH_R + 1).some((q) => q.f && q.f.bench)) return no("You need a workbench for that.");
        need = cost(r3, true, m);
        if (!this.pays(p, need, p.at ? [p.at.x, 0, p.at.z] : null)) return no("Not enough material.");
        this.debt(p, n, need);
        this.owe(p, n, { ...r3.make, k: kindOf(r3.make.k, m) });
        return { ok: true };
      }
      case "give": {
        if (this.rank(id) < RANK.owner) return no("no");
        const t = ITEMS[a.k];
        if (!t) return no("bad");
        const it = { k: a.k }, c = Math.max(1, Math.min(t.stack || 1, a.c | 0));
        if (c > 1) it.c = c;
        if (t.spoils) it.f = 1;
        if (a.k === "note") it.n = Math.floor(Math.random() * 40);
        if (a.k === "hkey") it.n = 9999;
        full(it);
        this.owe(p, n, it);
        return { ok: true, it };
      }
      case "clock":
        return this.rank(id) >= RANK.owner || !this.meta.owner && named(p.name) ? this.au.turn(a.h) : no("no");
      // as long as the server has no owner, his name is enough for the time, and for nothing else
      case "hand":
        return this.trade(p, n, a);
      case "zone":
        return this.zoned(p, a);
      case "rift": {
        const r3 = a.r;
        if (this.rank(id) >= RANK.owner && !a.found) return this.au.do(a, id);
        if (p.slot !== this.lead || !this.want || !r3 || ![r3.x, r3.z].every(Number.isFinite) || ![0, 1, 2, 3].includes(r3.n) || levelAt(r3.z) !== 0) return no("no");
        const q = this.want;
        this.want = null;
        this.au.rift({ x: r3.x, z: r3.z, n: r3.n, l: q.l, id: Math.max(Math.round(this.w.awake || 0), this.w.rift ? this.w.rift.id + 1 : 1), until: (this.w.awake || 0) + q.stays });
        return { ok: true };
      }
      case "scene": {
        if (p.slot !== this.lead || !["dimmed", "nightGift", "gaunted"].includes(a.k)) return no("no");
        this.w[a.k] = num2(a.v, 0, 1e9);
        this.dirty = true;
        return { ok: true };
      }
      case "smash":
      case "hurl":
        if (p.slot !== this.lead) return no("no");
        break;
      case "event":
        if (a.k === "watcher" && p.slot !== this.lead && !(a.v && (a.v.k === "noise" || /^(want|send)$/.test(a.v.k) && (this.rank(id) >= RANK.owner || !this.meta.owner && named(p.name))))) return no("no");
        if (a.k === "gaunt" && p.slot !== this.lead && !(a.v && (a.v.k === "flash" || /^(want|send)$/.test(a.v.k) && (this.rank(id) >= RANK.owner || !this.meta.owner && named(p.name))))) return no("no");
        if (a.k === "dimmer" && p.slot !== this.lead && !(a.v && /^(scent|flash)$/.test(a.v.k))) return no("no");
        break;
      case "way":
        if (a.all && !/ending/i.test(this.w.seedText || "")) return no("bad");
        break;
      case "num":
        if (/^fh:/.test(a.k) && p.slot !== this.lead) return no("no");
        if (/^day:/.test(a.k)) {
          const day = Math.floor(this.w.t / 86400) + 1;
          if ((this.w.open[a.k] || 0) >= day) return no("day");
          a = { ...a, v: day };
        }
        break;
    }
    const wins = a.a === "num" && /^win:/.test(a.k) ? Object.keys(this.w.open).filter((k) => /^win:\d+$/.test(k) && this.w.open[k]).length : 0, r = this.au.do(a, id);
    if (!r.ok) {
      if (out) back();
      if (a.a === "vend") this.owe(p, n, { k: "coin" });
      if (a.a === "way" && a.i != null) this.owe(p, n, { k: PARTS[a.i | 0] });
      return r;
    }
    if (need) this.debt(p, n, need);
    if (a.a === "take" && !a.eaten || a.a === "get") this.owe(p, n, r.it);
    else if (a.a === "put" && r.left > 0) this.owe(p, n, { ...a.it, c: r.left });
    else if (a.a === "vend") this.owe(p, n, { k: r.k });
    else if (a.a === "unbuild") {
      for (const k in r.give) for (let c = r.give[k]; c > 0; ) {
        const t = Math.min(c, ITEMS[k].stack);
        this.owe(p, n, t > 1 ? { k, c: t } : { k });
        c -= t;
      }
    } else if (a.a === "pry") this.owe(p, n, { k: "nails" });
    else if (a.a === "move" && r.nails) this.owe(p, n, { k: "nails", c: r.nails });
    else if (a.a === "num" && /^day:/.test(a.k)) for (let i = 0; i < 4; i++) this.owe(p, n + 1e9, { k: "coin" });
    else if (wins && !a.v && !this.token) {
      this.token = T;
      this.owe(p, n + 1e9, { k: "gtoken" });
    }
    if (this.token && T - this.token > 15e3) this.token = 0;
    return r;
  }
  // has he got what this costs: on him, or in boxes near by
  pays(p, need, at2) {
    const h = this.known(p);
    for (const d of p.debts) h[d.k] = (h[d.k] || 0) - d.c;
    const box = {};
    if (at2) for (const id in this.w.store) {
      const q = this.spot(id);
      if (q && Math.hypot(q[0] - (p.at ? p.at.x : at2[0]), q[2] - (p.at ? p.at.z : at2[2])) < PAYR) count(this.w.store[id], box);
    }
    return Object.keys(need).every((k) => Math.max(0, h[k] || 0) + (box[k] || 0) >= need[k]);
  }
  // ---- from hand to hand: the server takes it out of one and puts it into the other
  trade(p, n, a) {
    const q = this.on.get(a.slot | 0);
    if (!q || q === p || !p.at || !q.at || Math.hypot(p.at.x - q.at.x, p.at.z - q.at.z) > 3.5) return { ok: false, why: "far" };
    const t = { n: this.tn++, from: q.slot, to: p.slot, ask: n };
    this.trades.set(t.n, t);
    t.timer = setTimeout(() => this.traded(t, null), 4e3);
    this.link.send(q.slot, { give: t.n, h: a.h & 1, k: String(a.k).slice(0, 20) });
    return null;
  }
  traded(t, it) {
    if (!this.trades.delete(t.n)) return;
    clearTimeout(t.timer);
    const p = this.on.get(t.to);
    if (!p) {
      const q = this.on.get(t.from);
      if (it && q) {
        this.owe(q, 1e9, it);
        this.fix(q);
      }
      return;
    }
    if (it) this.owe(p, t.ask, it);
    this.flush();
    this.link.send(t.to, { r: t.ask, v: it ? { ok: true, it } : { ok: false, why: "gone" } });
  }
  zoned(p, a) {
    const Z3 = this.w.zones, id = p.id, staff = this.rank(id) >= RANK.admin, no = (why) => ({ ok: false, why }), done = () => {
      this.dirty = true;
      this.q.push({ d: "zones", l: Z3 });
      return { ok: true };
    };
    if (a.del) {
      const i = Z3.findIndex((o) => o.id === a.del);
      if (i < 0 || !(staff || Z3[i].by === id)) return no("That is not yours.");
      Z3.splice(i, 1);
      return done();
    }
    if (a.id) {
      const o = Z3.find((q) => q.id === a.id);
      if (!o || !(staff || o.by === id)) return no("That is not yours.");
      if (["me", "friends"].includes(a.who)) o.who = a.who;
      if (/^[a-z2-9]{12}$/.test(a.add || "")) {
        o.with = o.with || [];
        if (!o.with.includes(a.add) && o.with.length < 40) o.with.push(a.add);
      }
      if (a.cut) o.with = (o.with || []).filter((q) => q !== a.cut);
      return done();
    }
    if (!p.at) return no("bad");
    const { x, z } = p.at, r = staff ? num2(a.r, 4, 40, 10) : 10;
    if (levelAt(z) !== 0) return no("Only in Level 0.");
    if (Math.hypot(x - 24, z - 24) < r + 12 && !staff) return no("Too close to where everybody arrives.");
    if (!staff && Z3.filter((o) => o.by === id).length >= 1) return no("You have one already. Remove it first.");
    if (Z3.length >= 400) return no("This world can not hold more.");
    if (Z3.some((o) => o.by !== id && Math.hypot(o.x - x, o.z - z) < o.r + r)) return no("Too close to another safe zone.");
    Z3.push({ id: "z" + this.w.nid++, x: r2(x), z: r2(z), r, by: id, name: p.name, who: "friends" });
    return done();
  }
  // ---------------------------------------------------------------- messages
  msg(slot, m) {
    const p = this.on.get(slot);
    if (!p || !m) return;
    p.seen = Date.now();
    if (m.world) {
      this.snapshot(slot);
      return;
    }
    if (m.keep) {
      this.keep(p, m.keep, m.ack);
      this.flush();
      return;
    }
    if (m.q) {
      let r;
      try {
        r = this.act(p, m.q | 0, m.a, m.inv, m.ack);
      } catch (e) {
        this.link.log("act " + (m.a && m.a.a) + ": " + (e.stack || e));
        r = { ok: false, why: "bad" };
      }
      if (r) {
        this.flush();
        this.link.send(slot, { r: m.q, v: r });
      }
      return;
    }
    if (m.got) {
      const t = this.trades.get(m.got);
      if (!t || t.from !== slot) return;
      const it = m.it && ITEMS[m.it.k] ? plainItem(m.it) : null;
      this.traded(t, it && m.inv && this.bag(p, m.inv, m.ack, [it]) ? it : null);
      return;
    }
    if (m.eye !== void 0) {
      const c = m.eye && this.w.built[String(m.eye)];
      p.eye = c && c.k === "cam" && (c.by === p.id || Object.values(this.w.built).some((q) => q.k === "monitor" && q.by === c.by && p.at && Math.hypot(q.x - p.at.x, q.z - p.at.z) < 14)) ? { x: c.x, z: c.z, till: Date.now() + 2e4 } : null;
      return;
    }
    if (m.dim && slot === this.lead && Array.isArray(m.dim) && m.dim.length === 4 && m.dim.every(Number.isFinite)) this.q.push({ d: "dim", p: m.dim });
    if (m.wat && slot === this.lead && Array.isArray(m.wat) && m.wat.length === 9 && m.wat.every(Number.isFinite)) this.q.push({ d: "wat", p: m.wat });
    if (m.gau && slot === this.lead && Array.isArray(m.gau) && m.gau.length === 6 && m.gau.every(Number.isFinite)) this.q.push({ d: "gau", p: m.gau });
  }
  flush() {
    if (!this.q.length) return;
    const D = this.q;
    this.q = [];
    this.link.all({ D });
  }
  // ---------------------------------------------------------------- the clock. Time goes on while somebody is here; what passed meanwhile is added when the world is opened again
  tick(dt) {
    const w = this.w;
    if (!this.n) return;
    this.t += dt;
    const L = [...this.on.values()].filter((p) => p.ready), all = L.length && L.every((p) => p.at && p.at.fl & 2);
    this.night = all ? (this.night || 0) + dt : 0;
    w.t += dt * NEEDS.timeScale * (this.night > 4 ? SLEEPY : CLOCK);
    w.awake = (w.awake || 0) + dt;
    this.dirty = true;
    if (w.rift && w.awake > w.rift.until) this.au.rift(null);
    if (w.nextRift == null) w.nextRift = w.awake + RIFT.every;
    if (w.awake >= w.nextRift) {
      w.nextRift = w.awake + RIFT.every;
      if (!w.rift && Math.random() < this.odds) this.portal([5, 37, ARC, 94][Math.floor(Math.random() * 4)], RIFT.stays);
    }
    const S = w.seedText || "", gift = /^\s*pool\s*rooms\s*$/i.test(S) ? 37 : /^\s*(the\s*)?hotel\s*$/i.test(S) ? 5 : /^\s*(the\s*)?arcade\s*$/i.test(S) ? ARC : /^\s*(the\s*)?(hills|level\s*94)\s*$/i.test(S) ? 94 : 0;
    if (gift && !w.riftGift && w.awake > 3) {
      w.riftGift = 1;
      this.portal(gift, 3600);
    }
    if ((this.bt = (this.bt || 0) - dt) <= 0) {
      this.bt = BACK2.every;
      this.restock();
    }
    if ((this.tt = (this.tt || 0) - dt) <= 0) {
      this.tt = this.night > 4 ? 1 : 4;
      this.q.push({ d: "t", t: Math.round(w.t * 10) / 10, a: Math.round(w.awake) });
      if (this.want && this.t - (this.wt || 0) > 45) {
        this.wt = this.t;
        this.ask4();
      }
    }
    if (this.q.length) this.flush();
  }
  // ---------------------------------------------------------------- what comes back
  note(d) {
    const B = this.w.back, T = this.now ? this.now() : Date.now();
    if (!B) return;
    if (d.d === "gone" && d.gen) {
      const u = String(d.u);
      if (/^[WC]/.test(u)) return;
      const l = this.au.loot(u), t = l && ITEMS[l.k];
      if (!t || !(t.eat || t.drink)) return;
      const [bx, bz] = u.split(",").map(Number);
      B[u] = T + span(home({ bx, bz }, this.au.opt) ? BACK2.home : BACK2.far);
    } else if (d.d === "left" && !this.w.built[d.id]) {
      const p = this.au.prop(d.id);
      if (p && p.left > d.v && !B["T" + d.id]) B["T" + d.id] = T + HOUR;
    } else if (d.d === "vend") {
      const p = this.au.prop(d.id);
      if (p && p.stock && p.stock.length && !B["V" + d.id]) B["V" + d.id] = T + span(BACK2.vend);
    }
  }
  // can anybody see this spot, or is he right beside it
  seen(x, z) {
    for (const p of this.people()) {
      const d = Math.hypot(p.x - x, p.z - z);
      if (d < BACK2.close) return true;
      if (d > BACK2.see) continue;
      const n = Math.ceil(d / (PX / 2));
      let free = true;
      for (let i = 1; i < n && free; i++) if (this.au.at(Math.floor((p.x + (x - p.x) * i / n) / PX), Math.floor((p.z + (z - p.z) * i / n) / PX)) === WALL) free = false;
      if (free) return true;
    }
    return false;
  }
  // is there room where it was: nothing built there, nothing lying there, nobody's things on the shelf
  free(p, at2) {
    const w = this.w, [x, y, z] = at2;
    if ((w.store[p.id] || []).some(Boolean)) return false;
    if (p.k !== "spot") return true;
    if (this.au.at(Math.floor(x / PX), Math.floor(z / PX)) !== OPEN) return false;
    if (this.boxes(x, z, 1.5).some((o) => w.built[o.id] && Math.hypot(o.x - x, o.z - z) < Math.hypot(o.w, o.d) + 0.15)) return false;
    for (const u in w.drops) {
      const q = w.drops[u].p;
      if (Math.abs(q[0] - x) < 0.25 && Math.abs(q[2] - z) < 0.25 && Math.abs(q[1] - y) < 0.6) return false;
    }
    return true;
  }
  restock() {
    const w = this.w, B = w.back, T = this.now();
    let n = 0;
    for (const k in B) {
      if (B[k] > T) continue;
      if (++n > BACK2.most) break;
      this.dirty = true;
      const c = k[0], id = c === "T" || c === "V" ? k.slice(1) : k.slice(0, k.lastIndexOf(":")), p = this.au.prop(id), at2 = p && !w.gone[id] ? this.spot(id) : null;
      if (!at2) {
        delete B[k];
        continue;
      }
      if (c === "T") {
        const v = w.left[id];
        if (!(p.left > 0) || v == null || v >= p.left) {
          delete B[k];
          continue;
        }
        if (this.seen(at2[0], at2[2])) {
          B[k] = T + 6e4;
          continue;
        }
        const g = 1 + Math.floor((T - B[k]) / HOUR), to = Math.min(p.left, Math.round((v + p.left * g / BACK2.tap) * 1e5) / 1e5);
        w.left[id] = to;
        if (to >= p.left) delete B[k];
        else B[k] = T + HOUR;
        this.q.push({ d: "left", id, v: to });
        continue;
      }
      if (c === "V") {
        if (!w.stock[id] || !(p.stock || []).length) {
          delete B[k];
          continue;
        }
        if (this.seen(at2[0], at2[2])) {
          B[k] = T + 6e4;
          continue;
        }
        w.stock[id] = 0;
        delete B[k];
        this.q.push({ d: "back", v: id });
        continue;
      }
      const l = this.au.loot(k), t = l && ITEMS[l.k];
      if (!w.taken[k] || !t || !(t.eat || t.drink)) {
        delete B[k];
        continue;
      }
      if (!this.free(p, at2)) {
        B[k] = T + HOUR / 2;
        continue;
      }
      if (this.seen(at2[0], at2[2])) {
        B[k] = T + 6e4;
        continue;
      }
      delete w.taken[k];
      delete B[k];
      this.q.push({ d: "back", u: k });
    }
  }
  portal(l, stays) {
    this.want = { l, stays };
    this.wt = this.t;
    this.ask4();
  }
  away(secs) {
    const w = this.w;
    w.t += Math.max(0, Math.min(secs, 30 * 86400)) * NEEDS.timeScale * CLOCK;
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BACK,
  DIFF,
  KINDS,
  LIMITS,
  PIECES,
  RANK,
  Realm,
  count,
  freshWorld,
  seedOf
});
