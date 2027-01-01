// What happens before a new world begins: ten to fifteen seconds, seen with the eyes of the one it happens to. Three of them, taken in turn. The head stays free, and nobody is ever turned round by force: where one has to look the other way it is dark for a moment.
import * as T from 'three'; import { U } from './gfx/materials.js'; import { A } from './audio.js'; import { S } from './settings.js'; import { CURL } from './hands.js'; import { gripMatrix } from './pose.js'; import { WATER } from './world/pool.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), ONE = V(1, 1, 1), UP = V(0, 1, 0), FIST = [.55, .85, .9, .9, .9], FLAT = [.10, .06, .05, .07, .10], LOOSE = [.25, .30, .34, .38, .42], SPREAD = [.02, .02, .0, .02, .03];
// the flashlight lies a little slanted in the fist, so that it shines ahead and the elbow may hang
const TILT = new T.Matrix4().makeRotationX(-.56); { const c = V(0, -.055, -.02); TILT.setPosition(c.clone().sub(c.clone().applyMatrix4(TILT))); }
const soft = k => k * k * (3 - 2 * k), cl = (v, a, b) => Math.max(a, Math.min(b, v));
// a value over time: [[second, value], …], soft from one to the next ('l' as the third: straight, 'g': falling)
const run = (L, t) => { if (t <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (t < L[i][0]) { const a = L[i - 1], b = L[i], k = (t - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * (b[2] === 'l' ? k : b[2] === 'g' ? k * k : soft(k)); } return L[L.length - 1][1]; };
const last = (L, t) => { let v = L[0][1]; for (const q of L) if (t >= q[0]) v = q[1]; return v; };
// what the two hands do. p: right, up, ahead of the eyes; f: where the fingers point, n: where the palm looks; c: how far the fingers are closed; w: p[1] is a height in the room
const HANDS = {
  away: (o, s) => ({ p: [.34 * s, -.95, .02], f: [0, -1, .1], n: [-s, 0, 0], c: LOOSE }),
  fall: (o, s) => ({ p: [(.30 + .05 * Math.sin(o.t * 9 + s)) * s, -.13 + .08 * Math.sin(o.t * 11 + 2 * s), .40 + .05 * Math.sin(o.t * 8 - s)], f: [.35 * s, 1, .25], n: [-.15 * s, -.2, 1], c: SPREAD }),
  lie: (o, s) => s > 0 ? { p: [.13, .052, .47], w: 1, f: [-.55, 0, 1], n: [0, -1, 0], c: LOOSE.map((c, i) => c + (i ? .22 * o.tw : .1 * o.tw)) } : { p: [-.36, .052, .40], w: 1, f: [.75, 0, .6], n: [0, -1, 0], c: LOOSE },
  push: (o, s) => ({ p: [.24 * s, .050, .34], w: 1, f: [.12 * s, 0, 1], n: [0, -1, 0], c: FLAT }),
  rise: (o, s) => ({ p: [.27 * s, -.52, .30], f: [0, -.75, .6], n: [-.5 * s, -.6, 0], c: LOOSE }),
  look: (o, s) => { const k = o.turn; return { p: [.13 * s, -.24, .40], f: [-.30 * s, .55, .75], n: [(.2 - .2 * k) * s, .55 * (1 - 2 * k), -.8 * (1 - 2 * k)], c: [.12, .10 + .05 * o.tw, .12, .16 + .08 * o.tw, .2] }; },
  run: (o, s) => ({ p: [(.21 - .05 * o.sw * s) * s, -.33 + .09 * o.sw * s, .33 + .13 * o.sw * s], f: [-.28 * s, .42, 1], n: [-s, 0, 0], c: FIST }),
  torch: (o, s) => s > 0 ? { p: [.20, -.355 + .018 * o.sw, .36 + .03 * o.sw], f: [-.06, -.87, .5 + .05 * Math.sin(o.t * 2.1)], n: [-1, .0, .05 + .07 * Math.sin(o.t * 1.3)], c: 'torch' } : HANDS.run(o, s),
  ward: (o, s) => s > 0 ? HANDS.torch(o, s) : { p: [-.20, -.12, .42], f: [.15, 1, .25], n: [0, -.1, 1], c: SPREAD },
  walk: (o, s) => ({ p: [.27 * s, -.62 + .02 * o.sw * s, .24 + .10 * o.sw * s], f: [0, -.8, .6], n: [-s, 0, 0], c: LOOSE }),
  wade: (o, s) => { const k = .5 + .5 * Math.sin(o.t * 1.9); return { p: [(.13 + .25 * k) * s, WATER + .012, .47 - .12 * k], w: 1, f: [(-.2 + .7 * k) * s, .03, 1], n: [-.25 * s * (1 - k), -1, 0], c: FLAT }; },
  drip: (o, s) => s > 0 ? { p: [.11, -.20, .38], f: [-.25, .75, .5], n: [-.1, .5, -.8], c: [.15, .16, .2, .24, .3] } : { p: [-.30, WATER + .012, .36], w: 1, f: [-.1, 0, 1], n: [0, -1, 0], c: FLAT },
  sink: (o, s) => ({ p: [(.24 + .04 * Math.sin(o.t * 1.7 + s)) * s, -.03 + .03 * Math.sin(o.t * 1.3), .42], f: [.22 * s, 1, .35], n: [-.2 * s, 0, 1], c: SPREAD })
};
// every scene plays in the halls of the menu, which are the same for everybody. see: [x, z, where one looks]
const SCENES = [
  { // through the floor, and through the floor again, and then there is one that holds
    name: 'fall', see: [13.3, 6.6, -.10], dur: 14.0, x: [[0, 13.3]], z: [[0, 6.6], [8.6, 6.6], [10.2, 6.25]], drop: [.35, 2.95], y: [[4.2, .165], [7.0, .165], [7.9, .62], [8.5, .66], [9.9, 1.60]],
    lid: [[0, 1], [.5, 0], [2.93, 0], [2.95, 1, 'l'], [4.35, 1], [4.75, .25], [4.95, 1], [5.6, .9], [6.0, .0], [6.35, .0], [6.45, 1], [6.6, 0], [13.0, 0], [14.0, 1]], hands: [[0, 'fall'], [3.0, 'lie'], [6.9, 'push'], [8.5, 'rise'], [10.1, 'look'], [12.6, 'rise']], turn: [[11.0, 0], [11.7, 1]],
    at: [[.3, o => A.play('warp', { gain: .7 })], [2.95, o => { A.play('way_slam', { gain: .8 }); o.buzz(1, 500); }], [3.25, o => A.play('way_ring', { gain: .45 })], [4.3, o => A.play('breath', { gain: .5 })], [6.9, o => A.play('breath', { gain: .6 })], [7.05, o => A.play('put', { gain: .35 })], [8.3, o => A.play('step3', { gain: .5 })], [9.3, o => A.play('step6', { gain: .6 })], [10.6, o => o.far('far_steps', .5)], [12.3, o => { o.blink(13.3, 4, 8); }]]
  },
  { // one runs, and the lamps go out from behind
    name: 'run', see: [13.5, 18.95, -Math.PI / 2], dur: 12.9, x: [[0, 13.5], [1.2, 16.6, 'g'], [6.5, 36.4, 'l'], [7.3, 38.0]], z: [[0, 18.95]], y: [[0, 1.58]], runs: [0, 7.1], flip: 8.15, lid: [[0, 1], [.5, 0], [7.95, 0], [8.1, 1], [8.3, 1], [8.45, 0], [12.2, 0], [12.27, 1, 'l']], hands: [[0, 'torch'], [8.15, 'ward']], torch: 1,
    dark: [[0, -14], [1.5, -4], [4.5, 16, 'l'], [6.3, 38, 'l'], [7.2, 41]], off: [[9.55, 9.95], [10.75, 11.05], [11.65, 11.85]], beast: [[9.7, 32.4], [10.9, 34.9], [11.75, 36.15], [12.0, 36.15], [12.35, 36.6, 'g']],
    at: [[.2, o => o.far('far_metal', .5)], [.9, o => A.play('breath', { gain: .5 })], [2.6, o => A.play('breath', { gain: .6 })], [4.2, o => A.play('breath', { gain: .7 })], [5.0, o => o.behind('dim_call', .8, 13)], [5.9, o => A.play('breath', { gain: .8 })], [7.5, o => A.play('breath', { gain: .9 })], [8.9, o => A.play('breath', { gain: .6 })], [9.5, o => A.play('tick1', { gain: .6 })], [10.72, o => A.play('tick0', { gain: .6 })], [11.1, o => A.play('heart', { gain: .8 })], [11.62, o => A.play('tick2', { gain: .7 })], [11.85, o => { o.d.rear = 1; A.play('dim_call', { gain: 1, at: { x: 36.5, y: 1, z: 18.95 }, ref: 3 }); o.buzz(1, 500); }], [12.24, o => { A.play('dim_hit', { gain: 1 }); o.buzz(1, 300); }]]
  },
  { // into a pool that has a floor, until it has none
    name: 'pool', see: [45.2, 5790.2, .735], dur: 14.2, x: [[.3, 45.2], [6.6, 40.9]], z: [[.3, 5790.2], [6.6, 5785.4]], deep: 1.58, sink: [[9.3, 0], [10.0, -.55, 'g'], [13.9, -1.04]], walks: [.5, 6.6], lid: [[0, 1], [.9, 0], [11.2, 0], [13.6, 1]], hands: [[0, 'walk'], [3.3, 'wade'], [7.0, 'drip'], [8.9, 'wade'], [9.35, 'sink']],
    at: [[7.15, o => A.any('drip', 4, { gain: .6 })], [7.9, o => A.any('drip', 4, { gain: .5 })], [8.5, o => A.any('drip', 4, { gain: .5 })], [9.3, o => { const e = o.eye; o.g.l37.splash(e.x, e.z, 3); o.buzz(.9, 400); }], [9.6, o => A.play('gulp1', { gain: .5, rate: .6 })], [10.6, o => A.play('heart', { gain: .5 })], [11.7, o => { A.play('heart', { gain: .5 }); o.pow = 1; }], [12.8, o => A.play('heart', { gain: .4 })]]
  }
];
export class Opening {
  constructor(g) { this.g = g; this.on = false; this.H = [0, 1].map(() => ({ p: V(), q: new T.Quaternion(), c: LOOSE.slice(), w: V(), wq: new T.Quaternion(), new: 1 })); this.M = new T.Matrix4(); this.it = { k: 'torch', o: 1, q: 1 }; this.eye = V(); this.ref = V(); }
  // the next one: everybody sees all three before one comes again
  next() { let n = 0; try { n = (Number(localStorage.getItem('hr.open')) || 0) % SCENES.length; localStorage.setItem('hr.open', (n + 1) % SCENES.length); } catch (e) { n = Math.floor(Math.random() * SCENES.length); } return n; }
  far(n, gain) { this.g.events.far(n, gain); }
  behind(n, gain, d) { const e = this.eye, y = this.yaw; A.play(n, { at: { x: e.x + Math.sin(y) * d, y: 1, z: e.z + Math.cos(y) * d }, gain, ref: 3, bus: 'env' }); }
  blink(x, z, r) { this.g.events.on({ k: 'blink', x, z, v: r }); }
  buzz(a, ms) { this.g.input.hands.forEach(h => h.buzz(a * .9, ms)); }
  // it is black before and after; the one who calls puts the world back
  async play(n = this.next()) {
    const g = this.g, P = g.player, C = this.C = SCENES[n]; if (C.beast) { try { await g.dimmer.load(); } catch (e) { return false; } if (!g.dimmer.ok) return false; }
    try {
      await g.settle(...C.see); P.frozen = true; this.t = 0; this.i = 0; this.skip = false; this.sw = 0; this.ga = 0; this.pow = 0; this.step0 = 0; this.H.forEach(h => { h.new = 1; }); this.it.n = g.sess.w.t; this.it.q = 1; this.d = null; if (C.beast) { const d = this.d = g.dimmer; d.whole(); d.film = true; d.on = false; d.net = null; d.st = 'hunt'; }
      this.face(C.see[2]); this.ry = P.rig.position.y; this.at9(0); await new Promise(r => setTimeout(r, 250)); P.lid = 1; this.on = true; P.film = () => this.move(); this.band = g.band.visible;  P.fade = P.fadeTo = 0; await new Promise(r => { this.end = r; }); P.fade = P.fadeTo = 1;
    } catch (e) { console.warn('opening', e); P.fade = P.fadeTo = 1; } finally { this.stop(); } return true;
  }
  stop() { const g = this.g, P = g.player; this.on = false; this.end = null; P.film = null; g.band.visible = this.band !== false; P.lid = 0; P.blur = 0; if (this.ry != null) P.rig.position.y = this.ry; if (this.d) { this.d.film = false; this.d.gone(); this.d = null; } g.events.out = null; U.uOut.value.set(0, 0, 1, 1); U.uPow.value = 1; g.l37.under = 0; g.l37.calm(); A.quiet(); }
  // where one looks at the start of a shot; the head itself stays as free as ever
  face(yaw) { const P = this.g.player; this.yaw = yaw; P.rig.updateMatrixWorld(true); P.rig.rotation.y += yaw - P.yaw; P.rig.updateMatrixWorld(true); this.ref.copy(this.g.camera.position); }
  at9(t) {
    const C = this.C, g = this.g, x = run(C.x, t), z = run(C.z, t); let y; if (C.deep) { const lo = g.world.low(x, z); this.lo = this.lo == null || !t ? lo : this.lo + (lo - this.lo) * Math.min(1, (this.dt || .014) * 5); y = this.lo + C.deep + run(C.sink, t); } else if (C.drop && t < C.drop[1]) { const a = Math.max(0, t - C.drop[0]), d = .9 * a + 2.1 * a * a; y = 2.45 - d % 2.33; } else y = run(C.y, t);
    const r = C.runs && t > C.runs[0] && t < C.runs[1] ? 1 : 0, w = C.walks && t > C.walks[0] && t < C.walks[1] ? 1 : 0; y += (r ? .022 * Math.abs(Math.sin(this.ga)) : w ? .008 * Math.abs(Math.sin(this.ga)) : .003 * Math.sin(t * 1.6)); this.eye.set(x, y, z); return this.eye;
  }
  // in place of walking: the room is moved so that the eyes are where they belong, and a real step or a bow still counts
  move() { const P = this.g.player, e = this.eye, c = this.g.camera.position, a = P.rig.rotation.y, k = Math.cos(a), s = Math.sin(a), R = this.ref; P.rig.position.set(e.x - (R.x * k + R.z * s), e.y - R.y, e.z - (-R.x * s + R.z * k)); void c; P.y = 0; P.last = { x: e.x, z: e.z }; P.moving = 0; }
  // before everything else in a frame: the eyes, the lids, the hands
  pre(dt) {
    if (!this.on) return; const g = this.g, C = this.C, P = g.player, I = g.input; this.dt = dt; const t = this.t += dt; if (t > .8 && I.hands.some(h => h.hit('a') || h.hit('b')) && !this.skip) { this.skip = true; this.over(); return; } if (t >= C.dur) { this.over(); return; }
    if (C.flip && !this.turned && t >= C.flip) { this.turned = true; this.face(this.yaw + Math.PI); } if (t < .1) this.turned = false;
    const moving = C.runs && t > C.runs[0] && t < C.runs[1] ? 10.6 : C.walks && t > C.walks[0] && t < C.walks[1] ? 5.2 : 0; this.ga += dt * moving; this.sw += ((moving ? Math.sin(this.ga) : 0) - this.sw) * Math.min(1, dt * 12); if (moving) { const n = Math.floor(this.ga / Math.PI); if (n !== this.step0) { this.step0 = n; const e = this.eye; if (g.world.pool) { const low = g.world.low(e.x, e.z) < WATER; A.any(low ? 'wade' : 'tile', low ? 4 : 3, { gain: low ? .5 : .45 }); if (low) g.l37.ring(e.x, e.z, .8); } else A.any('step', 8, { gain: .75 }); } }
    g.band.visible = false; const e = this.at9(t); P.lid = cl(run(C.lid, t), 0, 1); if (C.drop && t > C.drop[0] && t < C.drop[1]) P.lid = Math.max(P.lid, cl(1 - Math.min(e.y - .12, 2.45 - e.y) / .30, 0, 1)); P.blur = C.runs && t < C.runs[1] && S.vignette ? .55 : 0;
    const o = this.o || (this.o = {}); o.t = t; o.sw = this.sw; o.tw = Math.max(0, Math.sin(t * 5.3) * Math.sin(t * 2.1)); o.turn = C.turn ? run(C.turn, t) : 0; const name = last(C.hands, t), a = this.yaw, fw = V(-Math.sin(a), 0, -Math.cos(a)), rt = V(Math.cos(a), 0, -Math.sin(a)), dir = v => V().addScaledVector(rt, v[0]).addScaledVector(UP, v[1]).addScaledVector(fw, v[2]);
    this.H.forEach((H, i) => { const s = i ? 1 : -1, W = HANDS[name](o, s), p = dir(W.p); if (W.w) p.y = W.p[1] - e.y; const Y = dir(W.f).normalize().negate(), X = dir(W.n).multiplyScalar(-s); X.addScaledVector(Y, -X.dot(Y)).normalize(); const Q = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(X, Y, V().crossVectors(X, Y))), k = H.new || t < .1 ? 1 : 1 - Math.exp(-dt * (name === 'fall' || name === 'run' || name === 'torch' ? 16 : 5.5)); H.new = 0; if (this.turned && !H.turned) { H.p.copy(p); H.q.copy(Q); } H.turned = this.turned; H.p.lerp(p, k); H.q.slerp(Q, k); H.c = W.c; H.w.copy(e).add(H.p); H.wq.copy(H.q); });
    // the real hands rest meanwhile; what one sees are these
    this.move(); P.rig.updateMatrixWorld(true); const inv = this.M.copy(P.rig.matrixWorld).invert(), rq = new T.Quaternion(); P.rig.getWorldQuaternion(rq).invert(); I.hands.forEach((h, i) => { const H = this.H[i]; h.on = true; h.grip.visible = true; h.grip.position.copy(H.w).applyMatrix4(inv); h.grip.quaternion.copy(rq).multiply(H.wq); h.grip.updateMatrix(); h.ray.position.copy(h.grip.position); h.ray.quaternion.copy(h.grip.quaternion); h.ray.updateMatrix(); h.trigger = h.squeeze = h.sx = h.sy = 0; h.b = {}; h.pb = {}; });
  }
  curl(i) { if (!this.on) return null; const c = this.H[i].c; return c === 'torch' ? CURL.torch : c; }
  update(dt) {
    if (!this.on) return; const g = this.g, C = this.C, t = this.t; while (this.i < C.at.length && t >= C.at[this.i][0]) C.at[this.i++][1](this); if (g.world.pool) { g.l37.pools(dt); U.uFlick.value = 0; }
    if (this.pow) { this.pow = Math.max(.0001, this.pow - dt * .55); U.uPow.value = Math.max(.02, this.pow); }
    if (C.dark) { const d = this.d, u = U.uOut.value, B = C.beast, x = run(C.dark, t); if (t < B[0][0]) { u.set(x, 18.95, 11.5, .02); if (t > 1) A.loop('dimmer', 'dim_breath', .9, { at: { x: Math.min(x, this.eye.x - 2), y: 1, z: 18.95 }, ref: 2.4, roll: .9, max: 50, slew: .1 }); } else { const p = run(B, t); if (!d.on) { d.on = true; d.fade = 1; d.yaw = Math.PI / 2; d.p.set(p, 0, 18.95); d.feet.forEach((f, i) => { d.foot(i, f.p); f.a.copy(f.p); f.b.copy(f.p); f.t = 1; }); } d.p.set(p, 0, 18.95); d.yaw = Math.PI / 2; } }
  }
  over() { const e = this.end; this.end = null; if (e) e(); }
  // the flashlight in the hand: it goes out for a moment when it should not
  torch() { const C = this.C; if (!this.on || !C.torch) return null; this.it.o = (C.off || []).some(q => this.t > q[0] && this.t < q[1]) ? 0 : 1; const h = this.g.input.hands[1]; h.grip.updateWorldMatrix(true, false); return this.M2 = (this.M2 || new T.Matrix4()).copy(h.grip.matrixWorld).multiply(TILT).multiply(gripMatrix('torch', true)); }
  draw() { const M = this.torch(); if (M) this.g.art.draw('torch', this.it, M, 0, 40); }
}
