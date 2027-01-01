// One chunk (24 m) from plan to picture: walls as merged faces, and the light of every lamp near it, shadowed and bounced, as a map of 0.2 m texels.
import { COL, DOORX, CH, BL, PX, H, HEAD, HALF, OPEN, WALL, LINTEL, LOW, BUILT, REINF, HALFB, WINDOW, LINB, SOLID, SILL, WOODW, WOODH } from '../config.js';
import { block, LAMP } from './gen.js'; import { isPool, CM, TALL } from './pool.js'; import { isHotel } from './hotel.js'; import { isArcade, HUE, MACH } from './arcade.js';

const MG = 75, RN = CH + 2 * MG, IN = 30, DN = CH + 2 * IN, R = 45, NA = 384;           // margins: lamps up to 15 m outside count, light is worked out to 6 m outside
const mod = (a, n) => ((a % n) + n) % n;
const dep = new Uint8Array(RN * RN), zon = new Uint8Array(RN * RN); let pool = false, hot = false, arc = false, tubes = [], foot = [];
const reg = new Uint8Array(RN * RN), D = new Float32Array(DN * DN), DX = new Float32Array(DN * DN), DZ = new Float32Array(DN * DN), F = new Float32Array(DN * DN), far = new Float32Array(NA + 1), la = new Float32Array(NA + 1), lb = new Float32Array(NA + 1), tmp = new Float32Array(DN * DN), acc = new Float32Array(DN * DN);
const CA = new Float32Array(NA), SA = new Float32Array(NA); for (let i = 0; i < NA; i++) { CA[i] = Math.cos(i / NA * 2 * Math.PI); SA[i] = Math.sin(i / NA * 2 * Math.PI); }

let mods = null, modX = 0, modZ = 0;                                              // px that players changed near this chunk: 1 opened, 2 built
export function region(seed, cx, cz, opt, edit) {                                      // the plan round a chunk, and the lamps in it
  const X0 = cx * CH - MG, Z0 = cz * CH - MG, lamps = []; pool = isPool(Math.floor(cz / 2)); if (pool) dep.fill(0); arc = isArcade(Math.floor(cz / 2)); tubes = []; foot = []; hot = arc || isHotel(Math.floor(cz / 2)); if (hot) zon.fill(0); const b0 = Math.floor(X0 / BL), b1 = Math.floor((X0 + RN - 1) / BL), c0 = Math.floor(Z0 / BL), c1 = Math.floor((Z0 + RN - 1) / BL);
  for (let bz = c0; bz <= c1; bz++) for (let bx = b0; bx <= b1; bx++) {
    const b = block(seed, bx, bz, opt), ox = bx * BL - X0, oz = bz * BL - Z0, x0 = Math.max(0, ox), x1 = Math.min(RN, ox + BL), z0 = Math.max(0, oz), z1 = Math.min(RN, oz + BL);
    for (let z = z0; z < z1; z++) { reg.set(b.M.subarray((z - oz) * BL + x0 - ox, (z - oz) * BL + x1 - ox), z * RN + x0); if (b.Q) zon.set(b.Q.subarray((z - oz) * BL + x0 - ox, (z - oz) * BL + x1 - ox), z * RN + x0); if (b.D) dep.set(b.D.subarray((z - oz) * BL + x0 - ox, (z - oz) * BL + x1 - ox), z * RN + x0); }
    for (const l of b.lamps) { const x = l.x + ox, z = l.z + oz + (pool || b.hotel || b.arc ? 0 : 1.5); if (x > 3 && z > 3 && x < RN - 3 && z < RN - 3) lamps.push({ x, z, s: l.s, w: l.w, big: l.big, hid: l.hid, ghost: l.ghost, c: l.c, R: l.R }); }
    if (b.arc) for (const q of b.P.mach) foot.push([q.x / PX + ox, q.z / PX + oz, q.a, q.t, 0, 0]); if (b.arc) for (const q of b.P.isles || []) foot.push([q.x / PX + ox, q.z / PX + oz, 0, 0, q.w, q.d]);
    if (b.glow) for (const n of b.glow) if (n.on && n.a[1] > 2) tubes.push([n.a[0] / PX + ox, n.a[2] / PX + oz, n.b[0] / PX + ox, n.b[2] / PX + oz, n.c]);
    for (const p of b.props) if (p.k === 'vending' && p.power) { const a = p.r * Math.PI / 2, x = p.x / PX + ox + Math.sin(a) * 4, z = p.z / PX + oz + Math.cos(a) * 4; if (x > 3 && z > 3 && x < RN - 3 && z < RN - 3) lamps.push({ x, z, s: LAMP.on, w: 0.34, hid: 1 }); }
  }
  mods = null; if (edit) { modX = X0; modZ = Z0; mods = new Map(); for (const [x, z, v] of edit.px || []) { const i = x - X0, j = z - Z0; if (i < 0 || j < 0 || i >= RN || j >= RN) continue; reg[j * RN + i] = v; mods.set(j * RN + i, v); }
    for (const l of edit.lamps || []) { const x = l[0] / PX - X0, z = l[1] / PX - Z0; if (x > 3 && z > 3 && x < RN - 3 && z < RN - 3) lamps.push({ x, z, s: LAMP.on, w: l[2], hid: 1 }); } }
  return lamps;
}

// light with a colour of its own: red, green and blue lie in D, F and DX
function shineC(l) {
  const RR = l.R || 34, I = l.w, hh = 90, [cr, cg, cb] = l.c || [1, .9, .8]; for (let a = 0; a < NA; a++) { let f = RR; const c = CA[a], s = SA[a]; for (let t = .5; t < f; t += .5) { const v = reg[((l.z + s * t) | 0) * RN + ((l.x + c * t) | 0)]; if (v === OPEN) continue; if (v === LINTEL) { f = Math.min(f, t * H / (H - HEAD)); continue; } f = t; break; } far[a] = f; }
  const x0 = Math.max(0, Math.floor(l.x - RR) - MG + IN), x1 = Math.min(DN, Math.ceil(l.x + RR) - MG + IN), z0 = Math.max(0, Math.floor(l.z - RR) - MG + IN), z1 = Math.min(DN, Math.ceil(l.z + RR) - MG + IN), K = NA / (2 * Math.PI); for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) { const dx = x + .5 + MG - IN - l.x, dz = z + .5 + MG - IN - l.z, d2 = dx * dx + dz * dz; if (d2 >= RR * RR) continue; const d = Math.sqrt(d2), w = 1 - d2 / (RR * RR), e0 = I * hh / (d2 + hh) * w * w; if (e0 < .0012) continue; const a = Math.atan2(dz, dx) * K + NA, sp = Math.min(9, 2.4 * K / (d + 1.5)); let v = 0; for (let q = -2; q <= 2; q++) if (d <= far[Math.round(a + q * sp * .5) % NA] + .2) v++; if (!v) continue; const e = e0 * v / 5, i = z * DN + x; D[i] += e * cr; F[i] += e * cg; DX[i] += e * cb; }
}
function shine(l) {
  const flick = l.s === LAMP.flick, I = l.w * (l.s === LAMP.dim ? 0.38 : 1), hh = (H / PX) * (H / PX);
  for (let a = 0; a < NA; a++) {                                                 // how far one sees from the lamp in every direction
    let f = R, A = 1e9, B = 0; const c = CA[a], s = SA[a];
    for (let t = 0.5; t < f; t += 0.5) { const v = reg[((l.z + s * t) | 0) * RN + ((l.x + c * t) | 0)]; if (v === OPEN) continue; if (v === WALL || v === BUILT || v === REINF || v === 9 || v === COL || v === DOORX || v === WOODW) { f = t; break; } if (v === LINTEL || v === LINB || v === 10) f = Math.min(f, t * H / (H - HEAD)); else { if (v === WINDOW || v === 11) f = Math.min(f, t * 3.9); if (A > 1e8) { A = t; B = t * H / (H - (v === WINDOW || v === 11 ? SILL : HALF)); } } }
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
  const PS = [0.915, 0, 0.6, 0.45, 0, 0, 0.45, 0.3, 0.6, 0, 0.6, 0.3, 0, 0], pass = v => PS[v], n = DN, off = MG - IN; const T = new Float32Array(n * n); for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) T[z * n + x] = pass(reg[(z + off) * RN + x + off]);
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
export const GAIN = 0.92; const full = v => v === WALL || v === BUILT || v === REINF || v === 9 || v === COL || v === WOODW;

export function bakeLight(lamps) {
  D.fill(0); DX.fill(0); DZ.fill(0); F.fill(0); let fl = false;
  for (const l of lamps) { if (l.s === LAMP.off) continue; const far2 = IN + R; if (l.x < MG - far2 || l.z < MG - far2 || l.x > MG + CH + far2 || l.z > MG + CH + far2) continue; if (l.s === LAMP.flick) fl = true; arc ? shineC(l) : shine(l); }
  bounce(D, 0.8); if (arc) { bounce(F, .8); bounce(DX, .8); } else if (fl) bounce(F, 0.8);
  const lm = new Uint8Array(CH * CH * 4), at = (x, z) => reg[(z + MG) * RN + x + MG], i0 = (x, z) => (z + IN) * DN + x + IN;
  for (let z = 0; z < CH; z++) for (let x = 0; x < CH; x++) {
    const o = (z * CH + x) * 4, i = i0(x, z); let d = D[i], f = F[i], gx = DX[i], gz = DZ[i];
    if (full(at(x, z))) { let m = 1e9, mf = 1e9, n = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { if ((a || b) && !full(at(x + a, z + b))) { const j = i0(x + a, z + b); m = Math.min(m, D[j]); mf = Math.min(mf, F[j]); n++; } } d = n ? m * 0.62 : 0; f = n ? mf * 0.62 : 0; gx = gz = 0; }
    if (arc) { let b = DX[i]; if (full(at(x, z))) { let m = 1e9; for (let q = -1; q <= 1; q++) for (let a = -1; a <= 1; a++) if ((a || q) && !full(at(x + a, z + q))) m = Math.min(m, DX[i0(x + a, z + q)]); b = m > 1e8 ? 0 : m * .62; } lm[o] = enc(d); lm[o + 1] = enc(f); lm[o + 2] = enc(b); lm[o + 3] = 255; continue; }
    lm[o] = enc((d * GAIN) + 0.012); lm[o + 1] = 127.5 + 127 * Math.max(-1, Math.min(1, gx / (d + 0.06))); lm[o + 2] = 127.5 + 127 * Math.max(-1, Math.min(1, gz / (d + 0.06))); lm[o + 3] = enc(f * GAIN);
  }
  if (arc) for (const [x, z, a, t, iw, id] of foot) { const X = x - MG, Z = z - MG, W = (iw || MACH[t].w) / PX / 2, L = (id || MACH[t].d) / PX / 2, s = Math.sin(a), c = Math.cos(a); const Q = iw ? 24 : 6; if (X < -Q || Z < -Q || X > CH + Q || Z > CH + Q) continue; for (let j = Math.floor(Z - Q); j <= Z + Q; j++) for (let i = Math.floor(X - Q); i <= X + Q; i++) { if (i < 0 || j < 0 || i >= CH || j >= CH) continue; const dx = i + .5 - X, dz = j + .5 - Z, u = Math.abs(dx * c - dz * s) - W, v = Math.abs(dx * s + dz * c) - L, d = Math.hypot(Math.max(0, u), Math.max(0, v)); if (d > 1.6) continue; const k = .42 + .58 * d / 1.6, o = (j * CH + i) * 4; for (let q = 0; q < 3; q++) lm[o + q] *= Math.sqrt(k); } }          // it is darker under a machine and close to it
  if (pool) { // A: how far away, straight on, a window is (0: none)
    const win = (x, z) => dep[(z + MG) * RN + x + MG] > 32 && full(at(x, z)), sl = .17; for (let z = 0; z < CH; z++) for (let x = 0; x < CH; x++) { const o = (z * CH + x) * 4; lm[o + 3] = 0; if (full(at(x, z))) continue; let best = 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let t = 1; t < 49; t++) { const X = Math.round(x + a * t - b * t * sl), Z = Math.round(z + b * t + a * t * sl); if (!full(at(X, Z))) continue; if (win(X, Z) && (!best || t < best)) best = t; break; } lm[o + 3] = Math.min(255, best * PX / 10 * 255); } }
  return lm;
}
// the tubes as one would see them looking straight up, in colour: what a polished floor gives back
function tubeMap() {
  const n = CH + 16, a = new Float32Array(n * n * 3), t2 = new Float32Array(n * n * 3), out = new Uint8Array(CH * CH * 4), hue = HUE; for (const [x0, z0, x1, z1, c] of tubes) { const L = Math.hypot(x1 - x0, z1 - z0), k = Math.max(1, Math.ceil(L * 2)); for (let i = 0; i <= k; i++) { const x = Math.floor(x0 + (x1 - x0) * i / k - MG + 8), z = Math.floor(z0 + (z1 - z0) * i / k - MG + 8); if (x < 0 || z < 0 || x >= n || z >= n) continue; const o = (z * n + x) * 3; for (let j = 0; j < 3; j++) a[o + j] = Math.max(a[o + j], hue[c][j]); } }
  const G = [.12, .22, .32, .22, .12]; for (let z = 0; z < n; z++) for (let x = 2; x < n - 2; x++) for (let j = 0; j < 3; j++) { let s = 0; for (let k = -2; k <= 2; k++) s += a[(z * n + x + k) * 3 + j] * G[k + 2]; t2[(z * n + x) * 3 + j] = s; } for (let z = 0; z < CH; z++) for (let x = 0; x < CH; x++) { const o = (z * CH + x) * 4; for (let j = 0; j < 3; j++) { let s = 0; for (let k = -2; k <= 2; k++) s += t2[((z + 8 + k) * n + x + 8) * 3 + j] * G[k + 2]; out[o + j] = Math.min(255, Math.sqrt(s * 2.2) * 200); } out[o + 3] = 255; } return out;
}
export function lampMap(lamps) { if (arc) return tubeMap();                                                  // where the ceiling shines: R as it is, G softened (for reflections in damp carpet and on metal)
  const n = CH + 16, a = new Float32Array(n * n), out = new Uint8Array(CH * CH * 4); for (const l of lamps) { if (l.hid && !hot || l.s === LAMP.off || l.s === LAMP.flick) continue; const v = l.big ? 1.16 : l.w * (l.s === LAMP.dim ? 0.38 : 1), w = hot ? 3 : l.big || 6, d = l.big || 3, x0 = Math.round(l.x - MG + 8 - w / 2), z0 = Math.round(l.z - MG + 8 - d / 2); for (let z = Math.max(0, z0); z < Math.min(n, z0 + d); z++) for (let x = Math.max(0, x0); x < Math.min(n, x0 + w); x++) a[z * n + x] = v; }
  const b = new Float32Array(n * n), c = new Float32Array(n * n), g = [0.06, 0.09, 0.12, 0.15, 0.16, 0.15, 0.12, 0.09, 0.06]; for (let z = 0; z < n; z++) for (let x = 4; x < n - 4; x++) { let s = 0; for (let k = -4; k <= 4; k++) s += a[z * n + x + k] * g[k + 4]; b[z * n + x] = s; } for (let z = 4; z < n - 4; z++) for (let x = 0; x < n; x++) { let s = 0; for (let k = -4; k <= 4; k++) s += b[(z + k) * n + x] * g[k + 4]; c[z * n + x] = s; }
  for (let z = 0; z < CH; z++) for (let x = 0; x < CH; x++) { const i = (z + 8) * n + x + 8, o = (z * CH + x) * 4; out[o] = Math.min(255, a[i] * 220); out[o + 1] = Math.min(255, c[i] * 220); } if (!pool) return out;
  // B: what stands here (1 wall or column, .7 the piece above an arch, below that how close a wall is), A: how deep the water is
  const s0 = new Float32Array(n * n); for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) s0[z * n + x] = full(reg[(z - 8 + MG) * RN + x - 8 + MG]) ? 1 : 0; for (let z = 0; z < n; z++) for (let x = 4; x < n - 4; x++) { let s = 0; for (let k = -4; k <= 4; k++) s += s0[z * n + x + k] * g[k + 4]; b[z * n + x] = s; } for (let z = 0; z < CH; z++) for (let x = 0; x < CH; x++) { const X = x + 8, Z = z + 8, o = (z * CH + x) * 4, v = reg[(z + MG) * RN + x + MG]; let s = 0; for (let k = -4; k <= 4; k++) s += b[(Z + k) * n + X] * g[k + 4]; out[o + 2] = full(v) ? 255 : (v === LINTEL ? 178 : Math.min(127, s * 150)); out[o + 3] = Math.min(255, dep[(z + MG) * RN + x + MG] * (full(v) ? 8 : 7)); } return out;
}

// ---------------------------------------------------------------- walls
const EXP = {}; function exposed(a, b) {                                             // the parts of solid b that are seen from a
  const k = a * 16 + b; if (EXP[k]) return EXP[k]; let L = a === b ? [] : SOLID[b].map(q => [...q]); for (const [c, d] of SOLID[a]) { const o = []; for (const [y0, y1] of L) { if (d <= y0 || c >= y1) { o.push([y0, y1]); continue; } if (c > y0) o.push([y0, c]); if (d < y1) o.push([d, y1]); } L = o; } return EXP[k] = L.filter(q => q[1] - q[0] > .01);
}
const KIND = [0, 0, 0, 0, 3, 4, 3, 3, 3, 6, 6, 6, 0, 0, 0, 0];
export function wallMesh(skip) {                                                   // skip: faces that are drawn by the damage system instead ("n,x,z", chunk pixels)
  const P = [], N = [], I = [], at = (x, z) => { const v = reg[(z + MG) * RN + x + MG]; return v === COL ? OPEN : v; }, opened = (x, z) => mods && mods.get((z + MG) * RN + x + MG) !== undefined && !full(at(x, z)); const B = hot ? 0.13 : 0.09, T = hot ? 0.02 : 0.013, zone = (x, z) => zon[(z + MG) * RN + x + MG];
  const quad = (a, b, c, d, n, k) => { const s = P.length / 3; P.push(...a, ...b, ...c, ...d); for (let i = 0; i < 4; i++) N.push(n[0], n[1], n[2], k); I.push(s, s + 1, s + 2, s, s + 2, s + 3); };
  // faces along x (normal +-z) and along z (normal +-x); k: 0 wallpaper, 1 skirting, 2 painted edge, 3 bare board, 4 sheet metal, 5 the cut edge of a wall
  for (let ax = 0; ax < 2; ax++) for (const s of [-1, 1]) for (let j = 0; j < CH; j++) for (let part = 0; part < 2; part++) {
    let run = null; const g = ax ? (i, q) => at(q, i) : (i, q) => at(i, q), op = ax ? (i, q) => opened(q, i) : (i, q) => opened(i, q), nn = ax ? (s > 0 ? 1 : 3) : (s > 0 ? 0 : 2), solid0 = v => SOLID[v].length && SOLID[v][0][0] === 0;
    const close = i1 => { if (!run) return; const { i0, y0, y1, k } = run; run = null; const w = (s > 0 ? j + 1 : j) * PX; let a = i0 * PX, b = i1 * PX; const n = ax ? [s * 127, 0, 0] : [0, 0, s * 127], V = (u, y, o) => ax ? [w + s * o, y, u] : [u, y, w + s * o]; const cc = (ax === 0) === (s > 0);
      const Q = (u0, u1, v0, v1, o, m, k) => cc ? quad(V(u0, v0, o), V(u1, v0, o), V(u1, v1, o), V(u0, v1, o), m, k) : quad(V(u1, v0, o), V(u0, v0, o), V(u0, v1, o), V(u1, v1, o), m, k);
      Q(a, b, y0, y1, 0, n, k);
      if (y0 === 0 && !pool && (k === 0 || k === 6 || k > 33 && k !== 36)) { const ea = solid0(g(i0 - 1, j)) ? 0 : T, eb = solid0(g(i1, j)) ? 0 : T; a -= ea; b += eb; Q(a, b, 0, B, T, n, 1); const up = [0, 127, 0], p = [V(a, B, T), V(b, B, T), V(b, B, 0), V(a, B, 0)]; if (cc) quad(p[0], p[1], p[2], p[3], up, 1); else quad(p[1], p[0], p[3], p[2], up, 1); } };
    for (let i = 0; i <= CH; i++) { let e = null, k = 0; if (i < CH) { const v = g(i, j); if (v !== OPEN && v < WOODW) { e = exposed(g(i, j + s), v)[part] || null; if (e && skip && skip.has(ax ? nn + ',' + j + ',' + i : nn + ',' + i + ',' + j)) e = null; k = op(i, j + s) && v < 4 ? 5 : KIND[v]; if (hot && e) k = ax ? zone(j + s, i) : zone(i, j + s); } } if (run && (!e || e[0] !== run.y0 || e[1] !== run.y1 || k !== run.k)) close(i); if (e && !run) run = { i0: i, y0: e[0], y1: e[1], k }; }
  }
  for (const [t, y, ny] of [[LINTEL, HEAD, -127], [DOORX, HEAD, -127], [LOW, HALF, 127], [LINB, HEAD, -127], [HALFB, HALF, 127], [WINDOW, SILL, 127], [WINDOW, 2.0, -127], [10, HEAD, -127], [11, SILL, 127], [11, 2.0, -127]]) { const done = new Uint8Array(CH * CH); for (let z = 0; z < CH; z++) for (let x = 0; x < CH; x++) { if (done[z * CH + x] || at(x, z) !== t) continue; let w = 1, h = 1; while (x + w < CH && at(x + w, z) === t && !done[z * CH + x + w]) w++; out: while (z + h < CH) { for (let k = 0; k < w; k++) if (at(x + k, z + h) !== t || done[(z + h) * CH + x + k]) break out; h++; } for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) done[(z + b) * CH + x + a] = 1; const X = x * PX, Z = z * PX, X1 = (x + w) * PX, Z1 = (z + h) * PX; if (ny < 0) quad([X, y, Z], [X1, y, Z], [X1, y, Z1], [X, y, Z1], [0, ny, 0], 2); else quad([X, y, Z1], [X1, y, Z1], [X1, y, Z], [X, y, Z], [0, ny, 0], 2); } }
  return { pos: new Float32Array(P), nor: new Int8Array(N), idx: P.length / 3 > 65535 ? new Uint32Array(I) : new Uint16Array(I) };
}

function roomIds(b, ox, oz) { const o = new Int16Array(CH * CH), X = Math.round(ox / PX), Z = Math.round(oz / PX); for (let z = 0; z < CH; z++) o.set(b.R.subarray((z + Z) * BL + X, (z + Z) * BL + X + CH), z * CH); return o; }
export function bakeChunk(seed, cx, cz, opt, edit, only) {
  const t0 = performance.now(), lamps = region(seed, cx, cz, opt, edit), mask = new Uint8Array(CH * CH); for (let z = 0; z < CH; z++) mask.set(reg.subarray((z + MG) * RN + MG, (z + MG) * RN + MG + CH), z * CH); let deep = null; if (pool) { deep = new Uint8Array(CH * CH); for (let z = 0; z < CH; z++) deep.set(dep.subarray((z + MG) * RN + MG, (z + MG) * RN + MG + CH), z * CH); }
  const mesh = wallMesh(edit && edit.skip && edit.skip.length ? new Set(edit.skip) : null); if (only) return { cx, cz, mask, deep, mesh, only: 1, ms: performance.now() - t0 }; const lm = bakeLight(lamps), sm = lampMap(lamps), mine = [];
  for (const l of lamps) { if (l.hid || l.ghost) continue; const x = l.x - MG, z = l.z - MG; if (x >= 0 && z >= 0 && x < CH && z < CH) mine.push(x * PX, z * PX, l.s, l.w); }
  const bx = Math.floor(cx / 2), bz = Math.floor(cz / 2), b = block(seed, bx, bz, opt), ox = mod(cx, 2) * CH * PX, oz = mod(cz, 2) * CH * PX, S = CH * PX, props = b.props.filter(p => p.x >= ox && p.x < ox + S && p.z >= oz && p.z < oz + S).map(p => ({ ...p, x: p.x - ox, z: p.z - oz }));
  const near = q => q.x >= ox && q.x < ox + S && q.z >= oz && q.z < oz + S, loc = q => ({ ...q, x: q.x - ox, z: q.z - oz }); return { decals: b.decals.filter(near).map(loc), holes: b.holes.filter(near).map(loc), rooms: roomIds(b, ox, oz), uses: Object.fromEntries(b.rooms.filter(q => q.use).map(q => [q.n, q.use])), cx, cz, mask, deep, mesh, lm, sm, lamps: new Float32Array(mine), props, st: b.st, dark: b.dark, ms: performance.now() - t0 };
}
