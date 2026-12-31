// Controllers. Everything else asks for actions ("grab", "use"), never for buttons.
import * as T from 'three'; import { S } from './settings.js';
class Hand {
  constructor(i, r, rig) { this.i = i; this.side = i ? 'right' : 'left'; this.grip = new T.Group(); this.ray = new T.Group(); rig.add(this.grip, this.ray); this.on = false; this.squeeze = this.trigger = 0; this.sx = this.sy = 0; this.b = {}; this.pb = {}; this.src = null; this.vel = new T.Vector3(); this.last = new T.Vector3(); }
  hit(k) { return this.b[k] && !this.pb[k]; } up(k) { return !this.b[k] && this.pb[k]; }
  buzz(a = .4, ms = 20) { const h = this.src && this.src.gamepad && this.src.gamepad.hapticActuators && this.src.gamepad.hapticActuators[0]; if (h && h.pulse && S.haptics > 0) h.pulse(Math.min(1, a * S.haptics), ms).catch(() => {}); }
}
export class Input {
  constructor(renderer, rig) { this.r = renderer; this.hands = [new Hand(0, renderer, rig), new Hand(1, renderer, rig)]; this.tracking = false; }
  get mover() { return this.hands[S.left ? 1 : 0]; } get turner() { return this.hands[S.left ? 0 : 1]; }
  update(frame, space, dt) {
    const ses = this.r.xr.getSession(); if (this.fake) { this.fake(this.hands, dt); return; } for (const h of this.hands) { h.pb = h.b; h.b = {}; h.seen = false; } if (!ses || !frame) return; if (ses.visibilityState && ses.visibilityState !== 'visible') { for (const h of this.hands) { h.on = false; h.grip.visible = false; h.trigger = h.squeeze = h.sx = h.sy = 0; } return; /* the headset's own menu is in front: no hands, no buttons */ }
    for (const s of ses.inputSources) {
      const h = s.handedness === 'left' ? this.hands[0] : (s.handedness === 'right' ? this.hands[1] : null); if (!h || !s.gripSpace || s.hand) continue; h.src = s; const g = frame.getPose(s.gripSpace, space), t = frame.getPose(s.targetRaySpace, space);
      if (g) { h.grip.position.copy(g.transform.position); h.grip.quaternion.copy(g.transform.orientation); h.seen = true; } if (t) { h.ray.position.copy(t.transform.position); h.ray.quaternion.copy(t.transform.orientation); }
      const p = s.gamepad; if (p) { const v = i => p.buttons[i] ? p.buttons[i].value : 0, d = i => !!(p.buttons[i] && p.buttons[i].pressed); h.trigger = v(0); h.squeeze = v(1); const dz = a => Math.abs(a) < .16 ? 0 : (a - Math.sign(a) * .16) / .84; h.sx = dz(p.axes[2] || p.axes[0] || 0); h.sy = dz(p.axes[3] || p.axes[1] || 0); h.b = { trigger: h.trigger > (h.pb.trigger ? .35 : .6), grip: h.squeeze > (h.pb.grip ? .3 : .55), stick: d(3), a: d(4), b: d(5) }; }
    }
    for (const h of this.hands) { h.on = h.seen; h.grip.visible = h.seen; h.grip.updateMatrix(); h.ray.updateMatrix(); if (!h.seen) { h.trigger = h.squeeze = h.sx = h.sy = 0; } }
  }
}
