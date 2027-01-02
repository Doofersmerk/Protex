// Light one carries: torches, glow sticks, the flash of a camera. Up to four at once shine on everything, and walls throw shadows: for each light the distance to the nearest wall is kept for 256 directions: all round for a glow stick, and only where it points for a torch, so that the edges of its shadows are fine and keep still.
import * as T from 'three'; import { U } from './gfx/materials.js'; import { PX, WALL, CLOCK } from './config.js'; import { ITEMS } from './items.js';
const N = 256, L4 = 4, FAR = 17, WIDE = .78 /* how far to the side a torch still gives light */, V = () => new T.Vector3(), a = V(), b = V(), M = new T.Matrix4();
const data = new Float32Array(N * L4 * 4).fill(FAR), tex = new T.DataTexture(data, N, L4, T.RGBAFormat, T.FloatType); tex.minFilter = tex.magFilter = T.NearestFilter; tex.needsUpdate = true; U.uLs.value = tex;
const COL = { torch: [1, .92, .76], glow: [.42, 1, .34], candle: [1, .60, .26], dimmer: [.80, .95, .78], flash: [.92, .96, 1], day: [.86, .94, 1], brass: [1, .74, .34], exitl: [.30, 1, .52], mon: [.62, .82, 1], shot: [1, .70, .34] };
// how much is left (0..1). What lies somewhere switched on goes on burning: it.n is the time it was put down
export const left = (it, now) => { const q = it.q == null ? 1 : it.q; return it.o && it.n != null ? Math.max(0, q - Math.max(0, now - it.n) / CLOCK / ITEMS[it.k].burn) : q; };
export class Lights {
  constructor(g) { this.g = g; this.L = []; this.slot = Array.from({ length: L4 }, () => ({ key: '', p: V(), age: 99, b: new T.Vector4(), c: 0, w: 1, t: 0 })); this.flash = null; this.t = 0; }
  one(key, it, m, now) { const q = left(it, now); if (!it.o || q <= 0) return; const e = m.elements; if (it.k === 'candle') { a.set(0, .19, 0).applyMatrix4(m); this.L.push({ key, k: 'candle', p: a.clone(), d: null, w: .78 * (.90 + .06 * Math.sin(this.t * 9.1 + e[12] * 3) + .05 * Math.sin(this.t * 23.7)) }); return; } const tq = it.k === 'torch'; a.set(tq ? .096 : 0, tq ? 0 : -.01, 0).applyMatrix4(m); let w = tq ? 1.15 : it.k === 'exitl' ? .40 : .60; if (q < .12) w *= tq ? .45 + .55 * q / .12 : q / .12; if (tq && q < .10 && Math.sin(this.t * 31) + Math.sin(this.t * 13.7) > 1.1) w *= .25; if (!tq) w *= .93 + .07 * Math.sin(this.t * 2.3 + e[12]); this.L.push({ key, k: it.k, p: a.clone(), d: tq ? b.set(e[0], e[1], e[2]).normalize().clone() : null, w }); }
  update(dt) {
    this.t += dt; const g = this.g, L = this.L; L.length = 0; if (!g.sess || !g.things.w) { U.uLn.value = 0; return; } const now = g.sess.w.t, h = g.player.head;
    for (const s of g.grab.st) if (s.held && s.held.o && ITEMS[s.held.k].burn && s.h.on) this.one('h' + s.i, s.held, s.m, now);
    for (const o of g.things.bodies.values()) if (o.it.o && ITEMS[o.it.k].burn && Math.abs(o.p.x - h.x) < 24 && Math.abs(o.p.z - h.z) < 24) this.one(o.u, o.it, o.m, now);
    if (g.net && g.net.folk) for (const m of g.net.folk.m.values()) if (m.now) for (let i = 0; i < 2; i++) { const it = m.now.hands[i].it; if (it && it.o && ITEMS[it.k].burn) { const H = g.net.folk.hand(m, i); if (H) this.one('p' + m.slot + i, it, M.copy(H).multiply(g.net.folk.grip(it.k, i === 1)), now); } }
    for (const q of g.dimmers) if (q.on && q.glow) L.push({ key: q.key, k: 'dimmer', p: q.glow, d: q.face, w: .42, wide: 1 });
    if (g.way) for (const l of g.way.lights()) L.push(l);
    if (g.opening) { const m = g.opening.torch(); if (m) this.one('film', g.opening.it, m, now); }
    if (g.cams) for (const l of g.cams.lights()) L.push(l);
    if (this.flash) { this.flash.t -= dt; if (this.flash.t <= 0) this.flash = null; else L.push({ key: 'flash', k: this.flash.k || 'flash', p: this.flash.p, d: this.flash.d, w: this.flash.w, wide: 1 }); }
    L.forEach(l => { l.s = l.p.distanceTo(h) - (l.key[0] === 'h' || l.key === 'flash' ? 50 : 0); }); L.sort((p, q) => p.s - q.s); if (L.length > L4) L.length = L4; U.uLn.value = L.length; if (!L.length) return;
    // each light keeps its row, so that its shadows need not be made anew
    const free = this.slot.filter(s => !L.some(l => l.key === s.key)); for (const l of L) { let s = this.slot.find(q => q.key === l.key); if (!s) { s = free.pop(); s.key = l.key; s.age = 99; s.b.w = 0; } l.row = this.slot.indexOf(s); s.age++;
      // which part of the circle it needs: where it points and a little more, or all of it when it points up or down
      let c = 0, w = 1; if (l.d && !l.wide) { const f = Math.hypot(l.d.x, l.d.z), k = Math.sin(WIDE) / Math.max(f, .001); if (k < .98) { c = Math.atan2(l.d.z, l.d.x); w = Math.min(1, (Math.asin(k) + .16) / Math.PI); } }
      const turn = Math.abs(Math.atan2(Math.sin(c - s.c), Math.cos(c - s.c))); if (s.age > 30 || w > s.w + 1e-4 || w < s.w * .6 || s.w < 1 && turn > .05 || s.p.distanceToSquared(l.p) > (l.key[0] === 'h' ? 1.6e-5 : 4e-6)) { s.c = c; s.w = w < 1 ? Math.min(1, w + .03) : 1; this.shadow(l.row, l.p, s.c, s.w); s.p.copy(l.p); s.age = 0; } }
    for (const l of L) { const s = this.slot[l.row]; if (l.k === 'torch') this.bounce(l, s, dt); else s.b.w = 0; }
    L.forEach((l, i) => { U.uLb.value[i].copy(this.slot[l.row].b); U.uLp.value[i].set(l.p.x, l.p.y, l.p.z, l.w); U.uLd.value[i].set(l.d ? l.d.x : 0, l.d ? l.d.y : 0, l.d ? l.d.z : 0, l.wide ? 2 : (l.d ? 1 : 0)); const c = COL[l.k]; U.uLc.value[i].set(c[0], c[1], c[2], (l.row + .5) / L4); const s = this.slot[l.row]; U.uLa.value[i].set(s.c / 6.283185, 1 / s.w, s.w * 6.283185 / N * 1.2); });
  }
  // where the beam lands: the light that comes back from there. It always lies in the beam; only how far away it is follows softly, so that nothing jumps when the beam slips past a corner
  bounce(l, s, dt) {
    const w = this.g.world, d = l.d, f = Math.max(.02, Math.hypot(d.x, d.z)), lo = w.low(l.p.x, l.p.z), hi = w.high(l.p.x, l.p.z); let t = Math.min(FAR, this.far(l.row, Math.atan2(d.z, d.x)) / f); if (d.y < -.001) t = Math.min(t, (lo - l.p.y) / d.y); else if (d.y > .001) t = Math.min(t, (hi - l.p.y) / d.y); t = Math.max(.05, t); s.t = s.b.w ? s.t + (t - s.t) * Math.min(1, dt * 14) : t; t = Math.min(s.t, t); const q = Math.max(.04, t - Math.min(.5, t * .4)); s.b.set(l.p.x + d.x * q, l.p.y + d.y * q, l.p.z + d.z * q, Math.max(.0011, l.w * .30 * Math.min(1, t / .8) * Math.max(0, 1 - t / 12)));
  }
  far(row, an) { const s = this.slot[row], a = an - s.c, u = Math.atan2(Math.sin(a), Math.cos(a)) / 6.283185 / s.w + .5; return data[(row * N + Math.max(0, Math.min(N - 1, Math.floor(u * N)))) * 4]; }
  shadow(row, p, mid, part) { // steps from square to square until something stands in the way
    const w = this.g.world, y = p.y, B = w.made && w.made.bake, O = B && B.ready && w.made.origin(), at = O ? (X, Z) => { const i = Math.floor(((X + .5) * PX - O[0] - B.x0) / PX), j = Math.floor(((Z + .5) * PX - O[1] - B.z0) / PX); return i < 0 || j < 0 || i >= B.W || j >= B.D || B.occ[j * B.W + i]; } /* what people have built: the plan that its lamps use */ : (X, Z) => w.solid((X + .5) * PX, (Z + .5) * PX, y, y); for (let i = 0; i < N; i++) {
      const an = mid + ((i + .5) / N - .5) * part * 6.283185, dx = Math.cos(an) || 1e-9, dz = Math.sin(an) || 1e-9; let X = Math.floor(p.x / PX), Z = Math.floor(p.z / PX); const sx = dx > 0 ? 1 : -1, sz = dz > 0 ? 1 : -1, ix = Math.abs(PX / dx), iz = Math.abs(PX / dz); let tx = (dx > 0 ? (X + 1) * PX - p.x : p.x - X * PX) / Math.abs(dx), tz = (dz > 0 ? (Z + 1) * PX - p.z : p.z - Z * PX) / Math.abs(dz), t = 0, out = FAR;
      for (let n = 0; n < 170; n++) { if (tx < tz) { t = tx; tx += ix; X += sx; } else { t = tz; tz += iz; Z += sz; } if (t > FAR) break; if (at(X, Z)) { out = t; break; } } data[(row * N + i) * 4] = out;
    } tex.needsUpdate = true;
  }
}
