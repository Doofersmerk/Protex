// What a thing can stand on: every flat part of every piece of furniture, taken from the model itself, so a shelf has boards and a locker has a floor.
import * as T from 'three'; import { F } from './furniture.js'; import { restQuat, LIES } from './pose.js';
const C = .02, a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), n = new T.Vector3(), up = new T.Vector3(0, 1, 0), t = new T.Vector3(), qq = new T.Quaternion(), qy = new T.Quaternion(), e = new T.Euler();
const cache = new Map(), SHUT = new Set(['cabinet', 'vending', 'cooler', 'fountain', 'c_barrel', 'c_nightstand']);
export function boards(k, g) { // for each 2 cm square: the heights where something can lie
  let m = cache.get(k); if (m) return m; const P = g.attributes.position, I = g.index, N = I ? I.count : P.count; g.computeBoundingBox(); const B = g.boundingBox, w = Math.ceil((B.max.x - B.min.x) / C) + 1, d = Math.ceil((B.max.z - B.min.z) / C) + 1, L = new Array(w * d); m = { x: B.min.x, z: B.min.z, w, d, L };
  for (let i = 0; i < N; i += 3) {
    const f = q => I ? I.getX(i + q) : i + q; a.fromBufferAttribute(P, f(0)); b.fromBufferAttribute(P, f(1)); c.fromBufferAttribute(P, f(2)); n.copy(b).sub(a).cross(t.copy(c).sub(a)); const l = n.length(); if (l < 1e-9 || n.y / l < .35) continue; const D = (b.x - a.x) * (c.z - a.z) - (c.x - a.x) * (b.z - a.z); if (Math.abs(D) < 1e-10) continue; const x0 = Math.max(0, Math.floor((Math.min(a.x, b.x, c.x) - m.x) / C)), x1 = Math.min(w - 1, Math.floor((Math.max(a.x, b.x, c.x) - m.x) / C)), z0 = Math.max(0, Math.floor((Math.min(a.z, b.z, c.z) - m.z) / C)), z1 = Math.min(d - 1, Math.floor((Math.max(a.z, b.z, c.z) - m.z) / C));
    for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) { const X = m.x + (x + .5) * C, Z = m.z + (z + .5) * C, u = ((X - a.x) * (c.z - a.z) - (c.x - a.x) * (Z - a.z)) / D, v = ((b.x - a.x) * (Z - a.z) - (X - a.x) * (b.z - a.z)) / D; if (u < -.001 || v < -.001 || u + v > 1.001) continue; const y = a.y + u * (b.y - a.y) + v * (c.y - a.y), q = L[z * w + x] || (L[z * w + x] = []); if (!q.some(h => Math.abs(h - y) < .004)) q.push(y); }
  } cache.set(k, m); return m;
}
// can a hand not get into it right now?
export function shut(p, val, lid) { const f = p.f; if (!f) return true; if (f.flaps) return val(p, 0) < .5; if (f.doors && f.block) return val(p, 0) < .3 && val(p, 1) < .3; if (f.lid) return !(lid > .5); return SHUT.has(p.k); }
// the highest place below y at this point of the piece (in its own space), or null
export function under(p, g, x, z, y) { const m = boards(g.key, g.geo), i = Math.floor((x - m.x) / C), j = Math.floor((z - m.z) / C); if (i < 0 || j < 0 || i >= m.w || j >= m.d) return null; const L = m.L[j * m.w + i]; if (!L) return null; let h = null; for (const q of L) if (q <= y && (h === null || q > h)) h = q; return h; }
// how a thing comes to rest: it stays standing if it was let go roughly upright, else it lies down
const FLAT = new Set(['hammer', 'crowbar', 'pencil', 'chalk', 'stud']); // these never stand on their end
export function settleQuat(k, q, info) {
  e.setFromQuaternion(q, 'YXZ'); a.copy(up).applyQuaternion(q); const s = info.size; if (FLAT.has(k)) { b.set(k === 'hammer' || k === 'crowbar' ? 0 : 1, k === 'hammer' || k === 'crowbar' ? 1 : 0, 0).applyQuaternion(q); const yaw = Math.atan2(-b.z, b.x); if (k === 'hammer' || k === 'crowbar') return qy.setFromAxisAngle(up, yaw).clone().multiply(qq.setFromEuler(new T.Euler(0, 0, -Math.PI / 2))).multiply(new T.Quaternion().setFromAxisAngle(up, k === 'hammer' ? Math.PI / 2 : Math.PI / 2)); return qy.setFromAxisAngle(up, yaw).clone(); }
  const thin = s.y < .5 * Math.min(s.x, s.z), lim = thin ? .15 : .80; if (Math.abs(a.y) > lim) { const to = b.set(0, a.y > 0 ? 1 : -1, 0); return new T.Quaternion().setFromUnitVectors(a, to).multiply(q); } // upright, or the other way up
  if (LIES[k] === 1 || LIES[k] === undefined || /^can_|ration/.test(k)) { if (/^can_|ration|water$|almond$/.test(k)) return new T.Quaternion().setFromUnitVectors(a, b.set(a.x, 0, a.z).normalize()).multiply(q); } // a can or a bottle on its side
  let best = null, bd = -2; for (const [x, y, z] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) { c.set(x, y, z).applyQuaternion(q); const area = x ? s.y * s.z : (y ? s.x * s.z : s.x * s.y), w = c.y + .35 * area / Math.max(s.x * s.y, s.y * s.z, s.x * s.z); if (w > bd) { bd = w; best = c.clone(); } } return new T.Quaternion().setFromUnitVectors(best, up).multiply(q); // the nearest side it can lie on
}
