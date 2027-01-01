// What one sees before a new world: ten to fifteen seconds of somebody else. One stands still and only watches, so nobody gets sick from it. Three of them, taken in turn.
import * as T from 'three'; import { U } from './gfx/materials.js'; import { A } from './audio.js'; import { S } from './settings.js'; import { ITEMS } from './items.js';
import { Body, loadBody } from './net/people.js'; import { gripMatrix } from './pose.js'; import { pack } from './net/look.js'; import { WATER } from './world/pool.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), ONE = V(1, 1, 1), UP = V(0, 1, 0), FIST = [.9, 1.15, 1.2, 1.2, 1.2], OPEN = [.1, .08, .06, .08, .12], SOFT = [.2, .28, .32, .36, .4];
const soft = k => k * k * (3 - 2 * k);
// a value over time: [[second, value], …], soft from one to the next ('l' as the third: straight)
const run = (L, t) => { if (t <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (t < L[i][0]) { const a = L[i - 1], b = L[i], k = (t - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * (b[2] ? k : soft(k)); } return L[L.length - 1][1]; };
const last = (L, t) => { let v = L[0][1]; for (const q of L) if (t >= q[0]) v = q[1]; return v; };
// what two hands do, seen from the one who has them: right, up (from the eyes), ahead; where the fingers and the palm point
const POSE = {
  down: (o, s) => ({ p: [.25 * s, -.80, .05 - o.sw * .13 * s], f: [0, -1, .12], n: [-s, 0, 0], c: SOFT }),
  run: (o, s) => ({ p: [.21 * s, -.40 - o.sw * .10 * s, .14 - o.sw * .23 * s], f: [-.15 * s, .30 - o.sw * .45 * s, 1], n: [-s, 0, 0], c: FIST }),
  torch: (o, s) => ({ p: [.24, -.44 - o.sw * .05, .26 - o.sw * .12], f: [0, -1, .30], n: [-1, 0, 0], c: FIST }),
  out: (o, s) => ({ p: [.20 * s, -.20, .46], f: [0, .8, .6], n: [0, -.5, 1], c: OPEN }),
  floor: (o, s) => ({ p: [.21 * s, .05 - o.h, .26], f: [.1 * s, 0, 1], n: [0, -1, 0], c: OPEN }),
  rise: (o, s) => s > 0 ? { p: [.20, -.52, .34], f: [0, -.7, .7], n: [-.4, -1, 0], c: SOFT } : { p: [-.24, -.66, .22], f: [0, -1, .3], n: [1, 0, 0], c: SOFT },
  wall: (o, s) => s > 0 ? { p: [.10, -.16, o.reach], f: [0, 1, 0], n: [0, 0, 1], c: OPEN } : { p: [-.20, -.62, .20], f: [0, -1, .3], n: [1, 0, 0], c: SOFT },
  knock: (o, s) => s > 0 ? { p: [.10, -.10, o.reach - .045 - .09 * o.kn], f: [0, .05, 1], n: [-.25, -1, 0], c: FIST } : { p: [-.22, -.20, o.reach], f: [0, 1, 0], n: [0, 0, 1], c: OPEN },
  wade: (o, s) => ({ p: [.34 * s, -.50 + o.sw * .03 * s, .16 - o.sw * .06 * s], f: [.5 * s, -.1, 1], n: [0, -1, 0], c: OPEN }),
  up: (o, s) => ({ p: [.26 * s, .30, .10], f: [.15 * s, 1, 0], n: [0, 0, 1], c: OPEN })
};
// every scene plays in the halls of the menu, which are the same for everybody: see = where one stands and looks
const SCENES = [
  { // somebody comes out of a wall that is not open, and it does not let them back
    name: 'wall', who: { h: 2, hc: 1, sk: 1, b: 1, ha: 0, hac: 0, s: 0, sc: 2, s2: 0, p: 0, pc: 1, f: 1, fc: 13, fa: 10 }, see: [13.25, 7.0, -.20], dur: 13.4, x: [[2.35, 14.0], [6.4, 14.0], [9.3, 13.98], [10.5, 12.95], [13.6, 12.8]], z: [[2.35, 2.9], [2.95, 4.05], [3.3, 4.45], [5.0, 4.5], [6.4, 4.06], [9.3, 4.06], [10.5, 3.9], [13.6, .6, 1]],
    yaw: [[4.9, Math.PI], [6.0, Math.PI * 2], [9.2, Math.PI * 2], [9.9, Math.PI * 2 + 1.1], [10.9, Math.PI * 2 + .05]], h: [[2.6, 1.50], [3.25, .72], [4.1, .70], [5.2, 1.60]], head: [[8.55, 0], [8.9, .9], [9.3, .9], [9.7, -.6], [10.2, 0]], tip: [[2.6, -.1], [3.2, -.55], [4.0, -.35], [4.7, .15], [5.3, -.05], [6.2, 0]],
    hands: [[0, 'out'], [3.0, 'floor'], [4.15, 'rise'], [5.3, 'down'], [6.2, 'wall'], [7.3, 'knock'], [8.55, 'down']], knocks: [7.62, 7.92, 8.20], from: 2.3, rough: 1,
    at: [[.2, o => { o.far('far_thud', .5); }], [2.0, o => { o.blink(14, 4, 7); }], [2.25, o => { o.snd('warp', 14, 1.4, 3.4, .8); o.snd('glitch', 14, 1.4, 3.4, .55); }], [3.12, o => { o.snd('thud', 14, .1, 4.9, 1); o.snd('breath', 14, .6, 4.9, .7); }], [4.4, o => o.snd('breath', 14, 1.1, 4.7, .55)], [6.35, o => o.snd('put', 14, 1.4, 3.6, .5)], [7.62, o => o.snd('knock', 14, 1.5, 3.6, .8)], [9.0, o => o.far('far_steps', .5)]]
  },
  { // somebody runs, and the lamps go out after them
    name: 'lamps', who: { h: 3, hc: 0, sk: 3, b: 2, ha: 0, hac: 0, s: 1, sc: 3, s2: 0, p: 1, pc: 10, f: 0, fc: 2, fa: 15 }, see: [47.3, 18.15, 1.72], dur: 13.2, x: [[.5, 20], [6.8, 46.5, 1], [9.3, 57, 1]], z: [[4.9, 18.95], [6.4, 18.97], [7.2, 18.75]], yaw: [[0, -Math.PI / 2]], h: [[0, 1.50]], head: [[1.6, 0], [1.9, 1.3], [2.3, 1.3], [2.6, 0], [4.6, 0], [4.9, -1.2], [5.3, -1.2], [5.6, 0]], tip: [[0, -.08]], hands: [[0, 'run']], torch: 1, from: .4, rough: 1,
    dim: { x: [[.4, 5], [10.6, 43.2, 1], [11.3, 44.3], [12.5, 45.0]], z: [[8.0, 18.9], [12.3, 18.5]] },
    at: [[.3, o => o.far('far_metal', .6)], [1.2, o => o.snd('breath', 20, 1.5, 19, .6)], [3.4, o => o.snd('breath', 30, 1.5, 19, .7)], [6.0, o => o.snd('breath', 44, 1.5, 19, .9)], [8.7, o => { o.snd('clunk', 58, .2, 19, .9); o.lost = 1; }], [11.9, o => { o.d.rear = 1; o.snd('dim_call', 45, 1, 18.5, 1); }]]
  },
  { // somebody walks into a pool that has a floor, until it has none
    name: 'pool', who: { h: 6, hc: 2, sk: 1, b: 0, ha: 0, hac: 0, s: 0, sc: 3, s2: 0, p: 1, pc: 10, f: 0, fc: 2, fa: 4 }, see: [35.9, 5780.0, -2.34], dur: 14.2, x: [[.2, 45.4], [6.9, 40.3]], z: [[.2, 5790.4], [6.9, 5782.1]], yaw: [[6.4, .65], [8.4, 1.12]], head: [[2.2, 0], [3.0, .5], [3.9, -.3], [4.6, 0], [6.9, 0], [7.4, -.9], [7.9, -.9], [8.5, .05]], h: [[0, 1.60]], tip: [[1, -.12], [4, -.3], [6.9, -.45], [7.3, -.1], [8.5, .05]], hands: [[0, 'down'], [4.2, 'wade'], [7.2, 'down'], [9.28, 'up']], sink: [[9.25, 0], [9.95, -2.6, 1]], from: 0,
    at: [[9.25, o => { o.splash(40.3, 5782.1, 3); A.play('gulp1', { gain: .6, rate: .7 }); }], [9.5, o => o.ring(40.3, 5782.1, 1.5)], [9.9, o => o.ring(40.3, 5782.1, 1.9)], [10.5, o => o.ring(40.3, 5782.1, 1.5)], [12.3, o => { o.dark = 1; A.play('powerdown', { gain: .9, bus: 'env' }); }]]
  }
];
export class Opening {
  constructor(g) { this.g = g; this.on = false; this.H = [0, 1].map(() => ({ on: true, p: V(), q: new T.Quaternion(), c: SOFT.slice(), new: 1 })); this.M = [new T.Matrix4(), new T.Matrix4()]; this.it = { k: 'torch', o: 1, q: 1 }; }
  // the next one: everybody sees all three before one comes again
  next() { let n = 0; try { n = (Number(localStorage.getItem('hr.open')) || 0) % SCENES.length; localStorage.setItem('hr.open', (n + 1) % SCENES.length); } catch (e) { n = Math.floor(Math.random() * SCENES.length); } return n; }
  snd(n, x, y, z, gain = 1) { A.play(n, { at: { x, y, z }, gain, ref: 1.8, bus: 'env' }); }
  far(n, gain) { this.g.events.far(n, gain); }
  blink(x, z, r) { this.g.events.on({ k: 'blink', x, z, v: r }); }
  ring(x, z, s) { this.g.l37.ring(x, z, s); }
  splash(x, z, v) { this.g.l37.splash(x, z, v); }
  // it is black before and after; the one who calls puts the world back
  async play(n = this.next()) {
    const g = this.g, P = g.player, C = this.C = SCENES[n]; try { await loadBody(g.base || ''); if (C.dim) { await g.dimmer.load(); if (!g.dimmer.ok) return false; } } catch (e) { return false; }
    try {
      await g.settle(...C.see); P.frozen = true; this.was = g.hands.map(h => h.root.visible); this.t = 0; this.i = 0; this.skip = false; this.lost = this.dark = 0; this.sw = 0; this.ga = 0; this.v = null; this.H.forEach(h => { h.new = 1; }); this.it.n = g.sess.w.t; this.it.q = 1;
      const b = this.b = new Body('open', pack(C.who)); b.mesh.visible = false; b.step = (p, v) => this.step(p, v); g.scene.add(b.mesh); if (C.dim) { const d = this.d = g.dimmer, p = this.beast(0); d.whole(); d.film = true; d.on = true; d.net = null; d.st = 'hunt'; d.p.set(p.x, 0, p.z); d.yaw = Math.PI / 2; d.fade = 1; d.feet.forEach((f, i) => { d.foot(i, f.p); f.a.copy(f.p); f.b.copy(f.p); f.t = 1; }); }
      await new Promise(r => setTimeout(r, 250)); this.on = true; P.black(0, .9); this.hint = g.time + .35; await new Promise(r => { this.end = r; });
      await P.black(1, this.skip ? 3 : 1.3);
    } catch (e) { console.warn('opening', e); P.fade = P.fadeTo = 1; } finally { this.stop(); } return true;
  }
  stop() {
    const g = this.g; this.on = false; this.end = null; if (this.b) { this.b.dispose(); this.b = null; } if (this.d) { this.d.film = false; this.d.gone(); this.d = null; } g.events.out = null; U.uOut.value.set(0, 0, 1, 1); U.uPow.value = 1; g.l37.calm(); A.quiet(); if (this.was) this.was.forEach((v, i) => { g.hands[i].root.visible = v; }); this.was = null; g.slips.q.length = 0; g.slips.t = 0;
  }
  step(p, v) { const g = this.g, at = { x: p.x, y: .1, z: p.z }; if (g.world.pool) { const low = g.world.low(p.x, p.z) < WATER; A.any(low ? 'wade' : 'tile', low ? 4 : 3, { at, gain: low ? .55 : .5, ref: 1.6 }); if (low) this.ring(p.x, p.z, .8); return; } A.play('step' + Math.floor(Math.random() * 8), { at, gain: Math.min(1.1, .45 + v * .14), rate: .92 + Math.random() * .16, ref: 1.6 }); }
  beast(t) { const D = this.C.dim; return { x: run(D.x, t), z: run(D.z, t) }; }
  update(dt) {
    if (!this.on || !this.b) return; const g = this.g, C = this.C, t = this.t += dt, b = this.b, I = g.input; for (const h of g.hands) h.root.visible = false;
    if (this.hint && g.time > this.hint) { this.hint = 0; g.slips.say('Press A to skip.', { t: 1.4, now: true }); } if (t > .8 && I.hands.some(h => h.hit('a') || h.hit('b')) && !this.skip) { this.skip = true; this.over(); return; } if (t >= C.dur) { this.over(); return; }
    while (this.i < C.at.length && t >= C.at[this.i][0]) C.at[this.i++][1](this); if (g.world.pool) { g.l37.pools(dt); U.uFlick.value = 0; } if (this.dark) { this.dark = Math.max(0, this.dark - dt * 1.8); const k = S.flash && this.dark > .1 && Math.random() < .4 ? .15 : this.dark; U.uPow.value = Math.max(.02, k); this.dark = Math.max(this.dark, .0001); }
    // the lamps of the corridor are out where the Dimmer is
    if (this.d) { const d = this.d, p = this.beast(t); d.yaw = Math.atan2(p.x - d.p.x, p.z - d.p.z) || d.yaw; if (Math.hypot(p.x - d.p.x, p.z - d.p.z) < .002) d.yaw = Math.PI / 2; d.p.set(p.x, 0, p.z); }
    const x = run(C.x, t), z = run(C.z, t), pool = g.world.pool, lo = pool ? g.world.low(x, z) : 0; this.lo = this.v ? this.lo + (lo - this.lo) * Math.min(1, dt * 7) : lo; const v = this.v || (this.v = { x, z, vx: 0, vz: 0 }); if (dt > 0) { const k = Math.min(1, dt * 10); v.vx += ((x - v.x) / dt - v.vx) * k; v.vz += ((z - v.z) / dt - v.vz) * k; } v.x = x; v.z = z; const sp = Math.hypot(v.vx, v.vz), seen = t >= C.from && !(pool && t > 10.2); b.mesh.visible = seen; if (!seen) return;
    this.ga += dt * (sp > .2 ? 3.1 + sp * 1.75 : 0); const amp = Math.min(1, sp / 1.3); if (C.torch) { this.ga = (b.rp || 0) * Math.PI * 2; this.sw = -Math.cos(this.ga); } else this.sw += (Math.sin(this.ga) * amp - this.sw) * Math.min(1, dt * 14); const sink = C.sink ? run(C.sink, t) : 0, yaw = run(C.yaw, t), h = run(C.h, t) + (C.torch ? -.030 * Math.cos(this.ga * 2 - 2.2) : Math.abs(Math.cos(this.ga)) * .035 * Math.min(1, sp / 2)) + Math.sin(t * 1.7) * .004, floor = this.lo + sink, eye = { x, y: floor + h, z };
    const q = new T.Quaternion().setFromEuler(new T.Euler(run(C.tip, t) + .015 * Math.sin(t * 1.3), yaw + run(C.head, t), 0, 'YXZ')), fw = V(-Math.sin(yaw), 0, -Math.cos(yaw)), rt = V(Math.cos(yaw), 0, -Math.sin(yaw)), dir = a => V().addScaledVector(rt, a[0]).addScaledVector(UP, a[1]).addScaledVector(fw, a[2]);
    const kn = (C.knocks || []).reduce((m, k) => Math.max(m, 1 - Math.min(1, Math.abs(t - k + .15) / .15)), 0), o = { sw: this.sw, h, kn, reach: C.name === 'wall' ? Math.max(.25, z - 3.5 - .045) : .4 }, name = last(C.hands, t);
    const hands = this.H.map((H, i) => { const s = i ? 1 : -1, W = POSE[C.torch && i && !this.lost ? 'torch' : name](o, s), p = dir(W.p), Y = dir(W.f).normalize().negate(), X = dir(W.n).multiplyScalar(-s); X.addScaledVector(Y, -X.dot(Y)).normalize(); const Q = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(X, Y, V().crossVectors(X, Y))), k = H.new ? 1 : 1 - Math.exp(-dt * (name === 'knock' ? 22 : 9)); H.new = 0; H.p.lerp(p, k); H.q.slerp(Q, k); for (let j = 0; j < 5; j++) H.c[j] += (W.c[j] - H.c[j]) * k; return { on: true, p: H.p.toArray(), q: H.q.toArray(), c: H.c }; });
    b.solve({ ...eye, floor, q, yaw, fl: 0, run: !!C.torch, vx: v.vx, vz: v.vz, hands }, Math.max(dt, .001)); this.eye = eye;
  }
  over() { const e = this.end; this.end = null; if (e) e(); }
  // the flashlight of the one who runs
  torch() { if (!this.on || !this.C.torch || !this.b || this.lost || !this.eye || this.t < this.C.from) return null; const H = this.H[1], e = this.eye; return this.M[0].compose(V(e.x + H.p.x, e.y + H.p.y, e.z + H.p.z), H.q, ONE).multiply(gripMatrix('torch', true)); }
  draw() { const M = this.torch(); if (M) this.g.art.draw('torch', this.it, M, 0, 40); }
}
