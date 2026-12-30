// Moving with the hands alone. Low above the floor, no legs: a hand that touches something stays there, and the body goes the other way. Let go while it moves, and it flies.
import * as T from 'three'; import { H } from './config.js'; import { A } from './audio.js'; const R = .055, STEP = .025, REACH = 1.05, EYE = .62, V = () => new T.Vector3();
export class Climb {
  constructor(p) { this.p = p; this.low = 0; this.v = V(); this.hist = []; this.h = [0, 1].map(() => ({ f: V(), on: false, was: false, t: 0 })); this.fresh = true; this.top = 0; }
  reset() { this.fresh = true; this.v.set(0, 0, 0); this.hist = []; this.h.forEach(h => { h.on = false; }); }
  floor(x, z, y) { let g = this.p.ground(x, z, y); const w = this.p.world; if (w.solid(x, z, .5, .5) && !w.solid(x, z, 1.1, 1.1) && y > .8) g = Math.max(g, 1.04); for (const b of this.p.boxes(x, z)) { if (b.h > y + .16 || b.h < .1) continue; const lx = (x - b.x) * b.c - (z - b.z) * b.s, lz = (x - b.x) * b.s + (z - b.z) * b.c; if (Math.abs(lx) < b.w && Math.abs(lz) < b.d) g = Math.max(g, b.h); } return g; }
  hit(q, fist) {                                                                  // does a hand at q touch something?
    if (q.y < R || q.y > (this.p.halls ? this.p.halls.ceil(q.x, q.z) : H) - R) return true; if (fist) return false; const w = this.p.world; if (w.solid(q.x + R, q.z, q.y - R * .6, q.y + R * .6) || w.solid(q.x - R, q.z, q.y - R * .6, q.y + R * .6) || w.solid(q.x, q.z + R, q.y - R * .6, q.y + R * .6) || w.solid(q.x, q.z - R, q.y - R * .6, q.y + R * .6)) return true;
    for (const b of this.p.boxes(q.x, q.z)) { if (q.y > b.h + R || q.y < b.y - R) continue; const lx = (q.x - b.x) * b.c - (q.z - b.z) * b.s, lz = (q.x - b.x) * b.s + (q.z - b.z) * b.c; if (Math.abs(lx) < b.w + R * .7 && Math.abs(lz) < b.d + R * .7) return true; } return false;
  }
  // what the hands do to the body in this frame: { x, y, z } and whether they hold on to anything
  step(inp, dt, can) {
    const p = this.p, d = V(), q = V(), c = V(), s = V(); let n = 0; const st = p.head.y - p.rig.position.y; this.top = Math.max(this.top * (1 - dt * .02), st); const eye = Math.min(0, EYE - this.top); this.low += (eye - this.low) * Math.min(1, dt * 5);
    inp.hands.forEach((h, i) => {
      const o = this.h[i]; if (!h.on || !can) { o.on = false; o.lost = true; return; } h.grip.updateWorldMatrix(true, false); q.set(i ? .012 : -.012, -.062, -.012).applyMatrix4(h.grip.matrixWorld); s.copy(q).sub(p.head); if (s.length() > REACH) q.copy(p.head).addScaledVector(s, REACH / s.length()); const fist = h.b.grip && !h.held; if (this.fresh || o.lost || o.f.distanceTo(q) > .9 || this.hit(o.f, fist)) { o.lost = false; if (!this.hit(q, fist)) o.f.copy(q); else { c.copy(p.head); c.y -= .2; let k = 0; const m = Math.ceil(c.distanceTo(q) / STEP); for (; k < m; k++) { s.lerpVectors(c, q, k / m); if (this.hit(s, fist)) break; o.f.copy(s); } } o.on = false; if (this.fresh) return; }
      const len = o.f.distanceTo(q), m = Math.max(1, Math.ceil(len / STEP)); c.copy(o.f); let hit = false; for (let k = 1; k <= m; k++) { s.lerpVectors(o.f, q, k / m); if (this.hit(s, fist)) { hit = true; let a = c.clone(), b = s.clone(); for (let j = 0; j < 4; j++) { const e = a.clone().add(b).multiplyScalar(.5); if (this.hit(e, fist)) b = e; else a = e; } c.copy(a); break; } c.copy(s); }
      if (hit) { d.add(c).sub(q); n++; o.hold = c.clone(); if (!o.on && p.t0 - o.t > .12) { const g = Math.min(1, .25 + this.v.length() * .18 + len * 3); A.any('step', 8, { at: { x: c.x, y: c.y, z: c.z }, gain: .55 * g, rate: 1.1 }); h.buzz && h.buzz(.15 + .4 * g, 18); } o.t = p.t0; } else o.hold = null; o.on = hit; o.q = q.clone();
    }); if (n > 1) d.multiplyScalar(1 / n); this.fresh = false; this.n = n; return d;
  }
  // after the body has really moved by m: the hands go along, and the speed is remembered for the moment they let go
  after(m, dt) { for (const o of this.h) if (o.q && !o.lost) o.f.copy(o.hold || o.q.add(m)); if (this.n) { this.hist.push([m.x / dt, m.y / dt, m.z / dt]); if (this.hist.length > 7) this.hist.shift(); } }
  launch() { const L = this.hist; this.hist = []; this.v.set(0, 0, 0); if (L.length < 2) return; for (const q of L) this.v.add(V().fromArray(q)); this.v.multiplyScalar(1.12 / L.length); const l = this.v.length(); if (l < .55) this.v.set(0, 0, 0); else if (l > 6.4) this.v.multiplyScalar(6.4 / l); }
}
