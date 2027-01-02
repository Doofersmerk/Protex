// What fear does, as far as one hears and feels it, and the syringe that does the same without any fear. How much of it is in the blood is kept in survival.js.
import * as T from 'three'; import { A } from './audio.js'; import { S } from './settings.js'; import { GRIPS } from './grips.js'; import { U } from './gfx/materials.js';
export const TRAVEL = .0480, TIP = new T.Vector3(.0875, 0, 0), TAKES = .55;       // how far the plunger goes, where the needle ends, and how many seconds it takes
const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), M = new T.Matrix4(), N = new T.Matrix4();
const clamp = (v, l, h) => Math.max(l, Math.min(h, v));
// body, plunger, glass and what is left in it
export function drawSyringe(it, m, hot, far, B, gl, lq) {
  const q = it && it.q != null ? it.q : 1, near = B.cx == null || (m.elements[12] - B.cx) ** 2 + (m.elements[14] - B.cz) ** 2 < 30; B.add('syringe', m, hot, far); B.add('syringe_p', M.multiplyMatrices(m, N.makeTranslation(TRAVEL * (1 - q), 0, 0)), hot, far);
  if (!near) return; if (q > .02) { const x1 = .0375; N.makeScale(q, 1, 1).setPosition(x1 * (1 - q), 0, 0); lq.add('syringe_l', M.multiplyMatrices(m, N), 1e4, far); } gl.add('syringe_b', m, 0, far);
}
// the thumb goes down with the plunger
const TH = { f: GRIPS.syringe.f, t: [...GRIPS.syringe.t] }; export function thumbed(it) { const q = 1 - (it.q == null ? 1 : it.q); TH.t[1] = GRIPS.syringe.t[1] + .42 * q; TH.t[2] = GRIPS.syringe.t[2] + .30 * q; return TH; }
export class Rush {
  constructor(g) { this.g = g; this.jabs = []; this.beat = 0; this.far = new Map(); this.sayAt = 0; }
  // how close to one's heels it is, 0 to 1
  fear() {
    const g = this.g, h = g.player.head, me = g.net && g.net.on ? g.net.slot : 0; let f = 0; if (g.dying) return 0;
    for (const q of [...g.dimmers, ...g.gaunts, g.watcher]) {
      if (!q || !q.on || q.downed || q.film) continue; if (q.mine) return 1; const r = Math.hypot(q.p.x - h.x, q.p.z - h.z, (q.p.y || 0) - g.player.y); if (r > 24) continue;
      if (q.st === 'hunt') { const at = q.mark && q.mark.slot != null && q.mark.slot !== me ? .62 : 1; f = Math.max(f, at * clamp(1.22 - r / 22, .35, 1)); } else if (q.st !== 'leave' && r < 9 && g.player.clearLine(h.x, h.z, q.p.x, q.p.z, 1.2)) f = Math.max(f, clamp(.72 - r / 18, .2, .6));
    } return f;
  }
  // ---- the syringe
  use(s) {
    const g = this.g, it = s.held, now = g.time; if (!it || this.jabs.some(j => j.it === it)) return; const q = it.q == null ? 1 : it.q; if (q <= .05) { if (now > this.sayAt) { this.sayAt = now + 3; g.slips.must('Empty.', { now: true, t: 1.5 }); } A.play('tick1', { at: s.pos, gain: .4 }); s.h.buzz(.15, 12); return; }
    const to = this.target(s); if (to == null) { s.h.buzz(.2, 20); if (now > this.sayAt) { this.sayAt = now + 4; g.slips.must('Put the needle to your arm, chest or leg, then pull the trigger.', { now: true, t: 3.5 }); } return; }
    this.jabs.push({ it, s, t: 0, to, q }); A.play('jab', { at: s.pos, gain: .9 }); s.h.buzz(.9, 50); this.send({ k: 'jab', h: s.i, n: 0, u: to < 0 ? -1 : to });
  }
  send(v) { const n = this.g.net; if (n && n.on) n.send(-1, { fx: v }); }
  // whose skin is at the needle: -1 one's own, otherwise the slot of somebody, null nobody
  target(s) {
    const g = this.g, P = g.player, h = P.head, t = a.copy(TIP).applyMatrix4(s.m), F = g.net && g.net.on && g.net.folk; if (F) for (const m of F.m.values()) { const o = m.now; if (!o) continue; const d = Math.hypot(t.x - o.x, t.z - o.z); if (d < .36 && t.y < o.y + .12 && t.y > o.y - 1.5) return m.slot; }
    if (S.simple) return -1; const o = g.grab.other(s); if (o.h.on) { const e = o.h.grip.matrixWorld; b.set(0, -.04, 0).applyMatrix4(e); c.set(0, .30, 0).applyMatrix4(e).sub(b); const k = clamp(t.clone().sub(b).dot(c) / c.lengthSq(), 0, 1); if (b.addScaledVector(c, k).distanceTo(t) < .095) return -1; }
    const down = h.y - t.y, r = Math.hypot(t.x - h.x, t.z - h.z); return down > .14 && t.y > P.y + .12 && r < (down > .55 ? .36 : .31) ? -1 : null;
  }
  // it is in
  into(who) {
    const g = this.g, sv = g.surv, safe = g.time < (g.spared || 0) || who && g.dimmer.safe(g.player.head.x, g.player.head.z), again = sv.b.adShot > 0; if (again && safe) sv.b.adShot = 0; const twice = sv.shot(); g.input.hands.forEach(h => h.buzz(1, twice ? 500 : 180)); A.play('breath', { gain: .8, rate: twice ? .8 : 1.3 }); this.beat = 0; this.band();
    const P = g.player; P.fade = Math.max(P.fade, twice ? .7 : .28); P.fadeTo = 0; P.fadeSpeed = twice ? .7 : 1.4; if (twice) this.stop = g.time; if (who) g.slips.must(who + ' gives you adrenaline.', { now: true, t: 2.5 }); if (twice) sv.b.health > 0 && g.slips.must('Too soon after the last one. Your heart stumbles.', { now: true, bad: true, t: 4 }); else if (!who) g.slips.must('Your heart kicks. Run.', { now: true, t: 2.5 }); g.save && g.mode === 'play' && g.net && g.net.keepSoon && g.net.keepSoon();
  }
  killed() { return this.stop != null && this.g.time - this.stop < 4; }
  // from somebody else. Only from someone who has one in the hand and stands close enough
  heard(slot, v) {
    const g = this.g, n = g.net, m = n.folk.m.get(slot), i = v.h ? 1 : 0; if (!m || !m.now || !Number.isInteger(v.u)) return; const H = m.now.hands && m.now.hands[i]; if (!v.n) { const q = n.folk.hand(m, i); if (q) A.play('jab', { at: a.setFromMatrixPosition(q).clone(), gain: .7, ref: .8 }); return; }
    if (v.u !== n.slot || g.mode !== 'play' || g.dying || g.warping || !H || !H.it || H.it.k !== 'syringe') return; const h = g.player.head; if (Math.hypot(m.now.x - h.x, m.now.z - h.z) > 1.7 || g.time < (this.far.get(slot) || 0)) return; if (g.made.on && !g.made.playing) return; this.far.set(slot, g.time + 2.5); this.into(m.who && m.who.name || 'Somebody');
  }
  band() { const B = this.g.band; if (B) B.due = 0; }
  // ---- every frame
  update(dt) {
    const g = this.g, sv = g.surv, play = g.mode === 'play' && sv && !g.dying; for (const j of this.jabs) { j.t += dt; j.it.q = Math.max(0, j.q * (1 - j.t / TAKES)); if (j.s.held === j.it) j.s.h.buzz(.35, 20); if (j.t >= TAKES && !j.done) { j.done = 1; j.it.q = 0; if (!play) continue; j.s.h.buzz(.8, 40); if (j.to < 0) this.into(); else { this.send({ k: 'jab', h: j.s.i, n: 1, u: j.to }); g.slips.must('Given.', { now: true, t: 1.5 }); } } } if (this.jabs.length) { this.jabs = this.jabs.filter(j => !j.done); this.band(); }
    const B = sv && sv.b, k = play ? sv.rush : 0; this.k = (this.k || 0) + (k - (this.k || 0)) * Math.min(1, dt * 2.5); const u = U.uGrade.value, e = S.effects ? 1 : 0;
    // colours go, edges come: only what matters is left
    if (!g.l5.on) { if (this.k > .01 && e) { const p = this.p9 || 0; u.y = S.contrast * (1 + .10 * this.k + .035 * this.k * p); u.z = S.colour * (1 - .30 * this.k); this.on = 1; } else if (this.on) { u.y = S.contrast; u.z = S.colour; this.on = 0; } } this.p9 = Math.max(0, (this.p9 || 0) - dt * 5);
    if (!play) return; if (sv.spent) { const q = sv.spent; sv.spent = 0; this.band(); A.play('breath', { gain: .45 + .3 * q, rate: .85 }); g.slips.say(q > .55 ? 'It is gone, and it took everything with it. You are worn out.' : 'Your hands shake. You are out of breath.', { t: 4 }); }
    const v = B.adren || 0; if (v < 34) { this.beat = Math.min(this.beat, .3); return; } this.beat -= dt; if (this.beat <= 0) { const q = clamp((v - 34) / 62, 0, 1), P = 60 / (78 + 84 * q); this.beat = P; this.p9 = 1; A.play('heart', { gain: .26 + .50 * q, rate: 1.05 + .55 * q }); if (q > .35) g.input.hands.forEach(h => h.buzz(.10 + .16 * q, 28)); }
  }
  reset() { this.jabs = []; this.beat = 0; const b = this.g.surv && this.g.surv.b; if (b) { b.adren = 4; for (const k of ['adHold', 'adShot', 'adHigh', 'adLow']) delete b[k]; } }
}
