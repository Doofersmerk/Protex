// One chunk (24 m) from plan to picture: walls as merged faces, and the light of every lamp near it, shadowed and bounced, as a map of 0.2 m texels.
import { CH, BL, PX, H, HEAD, HALF, OPEN, WALL, LINTEL, LOW } from '../config.js';
import { block, LAMP } from './gen.js';

const MG = 75, RN = CH + 2 * MG, IN = 30, DN = CH + 2 * IN, R = 45, NA = 384;           // margins: lamps up to 15 m outside count, light is worked out to 6 m outside
const mod = (a, n) => ((a % n) + n) % n;
const reg = new Uint8Array(RN * RN), D = new Float32Array(DN * DN), DX = new Float32Array(DN * DN), DZ = new Float32Array(DN * DN), F = new Float32Array(DN * DN), far = new Float32Array(NA + 1), la = new Float32Array(NA + 1), lb = new Float32Array(NA + 1), tmp = new Float32Array(DN * DN), acc = new Float32Array(DN * DN);
const CA = new Float32Array(NA), SA = new Float32Array(NA); for (let i = 0; i < NA; i++) { CA[i] = Math.cos(i / NA * 2 * Math.PI); SA[i] = Math.sin(i / NA * 2 * Math.PI); }

export function region(seed, cx, cz, opt) {                                      // the plan round a chunk, and the lamps in it
  const X0 = cx * CH - MG, Z0 = cz * CH - MG, lamps = []; const b0 = Math.floor(X0 / BL), b1 = Math.floor((X0 + RN - 1) / BL), c0 = Math.floor(Z0 / BL), c1 = Math.floor((Z0 + RN - 1) / BL);
  for (let bz = c0; bz <= c1; bz++) for (let bx = b0; bx <= b1; bx++) {
    const b = block(seed, bx, bz, opt), ox = bx * BL - X0, oz = bz * BL - Z0, x0 = Math.max(0, ox), x1 = Math.min(RN, ox + BL), z0 = Math.max(0, oz), z1 = Math.min(RN, oz + BL);
    for (let z = z0; z < z1; z++) reg.set(b.M.subarray((z - oz) * BL + x0 - ox, (z - oz) * BL + x1 - ox), z * RN + x0);
    for (const l of b.lamps) { const x = l.x + ox, z = l.z + oz + 1.5; if (x > 3 && z > 3 && x < RN - 3 && z < RN - 3) lamps.push({ x, z, s: l.s, w: l.w }); }
    for (const p of b.props) if (p.k === 'vending' && p.power) { const a = p.r * Math.PI / 2, x = p.x / PX + ox + Math.sin(a) * 4, z = p.z / PX + oz + Math.cos(a) * 4; if (x > 3 && z > 3 && x < RN - 3 && z < RN - 3) lamps.push({ x, z, s: LAMP.on, w: 0.34, hid: 1 }); }
  }
  return lamps;
}

function shine(l) {
  const flick = l.s === LAMP.flick, I = l.w * (l.s === LAMP.dim ? 0.38 : 1), hh = (H / PX) * (H / PX);
  for (let a = 0; a < NA; a++) {                                                 // how far one sees from the lamp in every direction
    let f = R, A = 1e9, B = 0; const c = CA[a], s = SA[a];
    for (let t = 0.5; t < f; t += 0.5) { const v = reg[((l.z + s * t) | 0) * RN + ((l.x + c * t) | 0)]; if (v === OPEN) continue; if (v === WALL) { f = t; break; } if (v === LINTEL) f = Math.min(f, t * H / (H - HEAD)); else if (A > 1e8) { A = t; B = t * H / (H - HALF); } }
    far[a] = f; la[a] = A; lb[a] = B;
  }
  const x0 = Math.max(0, Math.floor(l.x - R) - MG + IN), x1 = Math.min(DN, Math.ceil(l.x + R) - MG + IN), z0 = Math.max(0, Math.floor(l.z - R) - MG + IN), z1 = Math.min(DN, Math.ceil(l.z + R) - MG + IN), K = NA / (2 * Math.PI);
  for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) {
    const dx = x + 0.5 + MG - IN - l.x, dz = z + 0.5 + MG - IN - l.z, d2 = dx * dx + dz * dz; if (d2 >= R * R) continue; const d = Math.sqrt(d2), w = 1 - d2 / (R * R); let e = I * hh / (d2 + hh); e = e * e / I * w * w; if (e < 0.0015) continue;
    const a = Math.atan2(dz, dx) * K + NA, sp = Math.min(9, 2.4 * K / (d + 1.5)); let v = 0;
    for (let q = -2; q <= 2; q++) { const k = Math.round(a + q * sp * 0.5) % NA; if (d <= far[k] + 0.2 && !(d > la[k] && d < lb[k])) v++; }
    if (!v) continue; e *= v / 5; const i = z * DN + x; if (flick) F[i] += e; else { D[i] += e; if (d > 0.5) { DX[i] -= e * dx / (d + 4); DZ[i] -= e * dz / (d + 4); } }
  }
}
function bounce(src, k) {                                                         // light that has been on a wall or the carpet: carried in four directions until something is in the way
  const pass = v => v === OPEN ? 0.915 : (v === LINTEL ? 0.6 : (v === LOW ? 0.45 : 0)), n = DN, off = MG - IN; const T = new Float32Array(n * n); for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) T[z * n + x] = pass(reg[(z + off) * RN + x + off]);
  tmp.set(src);
  for (let it = 0; it < 3; it++) {
    acc.fill(0);
    for (let z = 0; z < n; z++) { let a = 0; for (let x = 0; x < n; x++) { const i = z * n + x; a = T[i] ? a * T[i] + tmp[i] * 0.085 : 0; acc[i] += a; } a = 0; for (let x = n - 1; x >= 0; x--) { const i = z * n + x; a = T[i] ? a * T[i] + tmp[i] * 0.085 : 0; acc[i] += a; } }
    for (let x = 0; x < n; x++) { let a = 0; for (let z = 0; z < n; z++) { const i = z * n + x; a = T[i] ? a * T[i] + tmp[i] * 0.085 : 0; acc[i] += a; } a = 0; for (let z = n - 1; z >= 0; z--) { const i = z * n + x; a = T[i] ? a * T[i] + tmp[i] * 0.085 : 0; acc[i] += a; } }
    for (let i = 0; i < n * n; i++) tmp[i] = acc[i] * 0.25;
  }
  for (let i = 0; i < n * n; i++) src[i] = src[i] * (1 - k * 0.35) + tmp[i] * k;
}
const enc = v => Math.max(0, Math.min(255, Math.round(Math.sqrt(Math.max(0, v) / 2) * 255)));
export const GAIN = 0.62;

export function bakeLight(lamps) {
  D.fill(0); DX.fill(0); DZ.fill(0); F.fill(0); let fl = false;
  for (const l of lamps) { if (l.s === LAMP.off) continue; const far2 = IN + R; if (l.x < MG - far2 || l.z < MG - far2 || l.x > MG + CH + far2 || l.z > MG + CH + far2) continue; if (l.s === LAMP.flick) fl = true; shine(l); }
  bounce(D, 0.8); if (fl) bounce(F, 0.8);
  const lm = new Uint8Array(CH * CH * 4), at = (x, z) => reg[(z + MG) * RN + x + MG], i0 = (x, z) => (z + IN) * DN + x + IN;
  for (let z = 0; z < CH; z++) for (let x = 0; x < CH; x++) {
    const o = (z * CH + x) * 4, i = i0(x, z); let d = D[i], f = F[i], gx = DX[i], gz = DZ[i];
    if (at(x, z) === WALL) { let m = 1e9, mf = 1e9, n = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { if ((a || b) && at(x + a, z + b) !== WALL) { const j = i0(x + a, z + b); m = Math.min(m, D[j]); mf = Math.min(mf, F[j]); n++; } } d = n ? m * 0.62 : 0; f = n ? mf * 0.62 : 0; gx = gz = 0; }
    lm[o] = enc((d * GAIN) + 0.012); lm[o + 1] = 127.5 + 127 * Math.max(-1, Math.min(1, gx / (d + 0.06))); lm[o + 2] = 127.5 + 127 * Math.max(-1, Math.min(1, gz / (d + 0.06))); lm[o + 3] = enc(f * GAIN);
  }
  return lm;
}
export function lampMap(lamps) {                                                  // where the ceiling shines: R as it is, G softened (for reflections in damp carpet and on metal)
  const n = CH + 16, a = new Float32Array(n * n), out = new Uint8Array(CH * CH * 2); for (const l of lamps) { if (l.hid || l.s === LAMP.off || l.s === LAMP.flick) continue; const v = l.w * (l.s === LAMP.dim ? 0.38 : 1), x0 = Math.round(l.x - MG + 8 - 3), z0 = Math.round(l.z - MG + 8 - 1.5); for (let z = Math.max(0, z0); z < Math.min(n, z0 + 3); z++) for (let x = Math.max(0, x0); x < Math.min(n, x0 + 6); x++) a[z * n + x] = v; }
  const b = new Float32Array(n * n), c = new Float32Array(n * n), g = [0.06, 0.09, 0.12, 0.15, 0.16, 0.15, 0.12, 0.09, 0.06]; for (let z = 0; z < n; z++) for (let x = 4; x < n - 4; x++) { let s = 0; for (let k = -4; k <= 4; k++) s += a[z * n + x + k] * g[k + 4]; b[z * n + x] = s; } for (let z = 4; z < n - 4; z++) for (let x = 0; x < n; x++) { let s = 0; for (let k = -4; k <= 4; k++) s += b[(z + k) * n + x] * g[k + 4]; c[z * n + x] = s; }
  for (let z = 0; z < CH; z++) for (let x = 0; x < CH; x++) { const i = (z + 8) * n + x + 8, o = (z * CH + x) * 2; out[o] = Math.min(255, a[i] * 220); out[o + 1] = Math.min(255, c[i] * 220); } return out;
}

// ---------------------------------------------------------------- walls
const lo = v => v === WALL || v === LOW ? 0 : (v === LINTEL ? HEAD : 9), hi = v => v === LOW ? HALF : (v === OPEN ? 0 : H);
function exposed(a, b) {                                                          // the part of solid b that is seen from a: [y0, y1] or null
  if (b === OPEN || a === WALL || a === b) return null; let y0 = lo(b), y1 = hi(b); if (a === LINTEL) y1 = Math.min(y1, HEAD); if (a === LOW) y0 = Math.max(y0, HALF); return y1 - y0 > 0.01 ? [y0, y1] : null;
}
export function wallMesh() {
  const P = [], N = [], I = [], at = (x, z) => reg[(z + MG) * RN + x + MG]; const B = 0.09, T = 0.013;
  const quad = (a, b, c, d, n, k) => { const s = P.length / 3; P.push(...a, ...b, ...c, ...d); for (let i = 0; i < 4; i++) N.push(n[0], n[1], n[2], k); I.push(s, s + 1, s + 2, s, s + 2, s + 3); };
  // faces along x (normal +-z) and along z (normal +-x); k: 0 wallpaper, 1 skirting, 2 painted edge (underside of a lintel, top of a low wall)
  for (let ax = 0; ax < 2; ax++) for (const s of [-1, 1]) for (let j = 0; j < CH; j++) {
    let run = null; const g = ax ? (i, q) => at(q, i) : (i, q) => at(i, q);
    const close = i1 => { if (!run) return; const { i0, y0, y1 } = run; run = null; const w = (s > 0 ? j + 1 : j) * PX; let a = i0 * PX, b = i1 * PX; const n = ax ? [s * 127, 0, 0] : [0, 0, s * 127], V = (u, y, o) => ax ? [w + s * o, y, u] : [u, y, w + s * o]; const cc = (ax === 0) === (s > 0);
      const Q = (u0, u1, v0, v1, o, m, k) => cc ? quad(V(u0, v0, o), V(u1, v0, o), V(u1, v1, o), V(u0, v1, o), m, k) : quad(V(u1, v0, o), V(u0, v0, o), V(u0, v1, o), V(u1, v1, o), m, k);
      Q(a, b, y0, y1, 0, n, 0);
      if (y0 === 0) { const ea = g(i0 - 1, j) === WALL || g(i0 - 1, j) === LOW ? 0 : T, eb = g(i1, j) === WALL || g(i1, j) === LOW ? 0 : T; a -= ea; b += eb; Q(a, b, 0, B, T, n, 1); const up = [0, 127, 0], p = [V(a, B, T), V(b, B, T), V(b, B, 0), V(a, B, 0)]; if (cc) quad(p[0], p[1], p[2], p[3], up, 1); else quad(p[1], p[0], p[3], p[2], up, 1); } };
    for (let i = 0; i <= CH; i++) { const e = i < CH ? exposed(g(i, j + s), g(i, j)) : null; if (run && (!e || e[0] !== run.y0 || e[1] !== run.y1)) close(i); if (e && !run) run = { i0: i, y0: e[0], y1: e[1] }; }
  }
  for (const [t, y, ny] of [[LINTEL, HEAD, -127], [LOW, HALF, 127]]) { const done = new Uint8Array(CH * CH); for (let z = 0; z < CH; z++) for (let x = 0; x < CH; x++) { if (done[z * CH + x] || at(x, z) !== t) continue; let w = 1, h = 1; while (x + w < CH && at(x + w, z) === t && !done[z * CH + x + w]) w++; out: while (z + h < CH) { for (let k = 0; k < w; k++) if (at(x + k, z + h) !== t || done[(z + h) * CH + x + k]) break out; h++; } for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) done[(z + b) * CH + x + a] = 1; const X = x * PX, Z = z * PX, X1 = (x + w) * PX, Z1 = (z + h) * PX; if (ny < 0) quad([X, y, Z], [X1, y, Z], [X1, y, Z1], [X, y, Z1], [0, ny, 0], 2); else quad([X, y, Z1], [X1, y, Z1], [X1, y, Z], [X, y, Z], [0, ny, 0], 2); } }
  return { pos: new Float32Array(P), nor: new Int8Array(N), idx: P.length / 3 > 65535 ? new Uint32Array(I) : new Uint16Array(I) };
}

function roomIds(b, ox, oz) { const o = new Int16Array(CH * CH), X = Math.round(ox / PX), Z = Math.round(oz / PX); for (let z = 0; z < CH; z++) o.set(b.R.subarray((z + Z) * BL + X, (z + Z) * BL + X + CH), z * CH); return o; }
export function bakeChunk(seed, cx, cz, opt) {
  const t0 = performance.now(), lamps = region(seed, cx, cz, opt), mask = new Uint8Array(CH * CH); for (let z = 0; z < CH; z++) mask.set(reg.subarray((z + MG) * RN + MG, (z + MG) * RN + MG + CH), z * CH);
  const mesh = wallMesh(), lm = bakeLight(lamps), sm = lampMap(lamps), mine = [];
  for (const l of lamps) { if (l.hid) continue; const x = l.x - MG, z = l.z - MG; if (x >= 0 && z >= 0 && x < CH && z < CH) mine.push(x * PX, z * PX, l.s, l.w); }
  const bx = Math.floor(cx / 2), bz = Math.floor(cz / 2), b = block(seed, bx, bz, opt), ox = mod(cx, 2) * CH * PX, oz = mod(cz, 2) * CH * PX, S = CH * PX, props = b.props.filter(p => p.x >= ox && p.x < ox + S && p.z >= oz && p.z < oz + S).map(p => ({ ...p, x: p.x - ox, z: p.z - oz }));
  const near = q => q.x >= ox && q.x < ox + S && q.z >= oz && q.z < oz + S, loc = q => ({ ...q, x: q.x - ox, z: q.z - oz }); return { decals: b.decals.filter(near).map(loc), holes: b.holes.filter(near).map(loc), rooms: roomIds(b, ox, oz), uses: Object.fromEntries(b.rooms.filter(q => q.use).map(q => [q.n, q.use])), cx, cz, mask, mesh, lm, sm, lamps: new Float32Array(mine), props, st: b.st, dark: b.dark, ms: performance.now() - t0 };
}
