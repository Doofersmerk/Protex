// Everybody is equally tall. How high the headset really is above the floor is measured while the player holds still, and the view is raised or lowered so that his eyes are at EYE, whether he is a child, a giant or sits on a chair.
// Who bends down in his room still comes down to the floor: the way from there up is stretched or squeezed a little.
export const EYE = 1.62;
const LONG = 60, STRETCH = 1.25;                                                    // somebody who stays low for a minute has sat down; less than that is hiding
export class Tall {
  constructor() { this.reset(); }
  reset() { this.own = this.cur = 0; this.a = this.b = this.t = this.less = this.low = 0; }
  // h: the headset above the floor of the real room. Gives how much higher the view has to be
  step(h, dt) {
    if (!(h > .3 && h < 2.6)) return this.cur ? this.up(Math.max(.3, Math.min(2.6, h || this.cur))) : 0; dt = Math.min(dt, .1);
    if (!this.own) { this.own = this.cur = Math.max(.75, Math.min(2.1, h)); this.a = this.b = h; this.t = 0; }
    this.a = Math.min(this.a, h); this.b = Math.max(this.b, h); if (this.b - this.a > .05) { this.a = this.b = h; this.t = 0; } else this.t += dt;
    const m = (this.a + this.b) / 2, still = this.t > 1.2; if (still && m > this.own + .03) { this.own = Math.min(2.1, m); this.less = this.low = 0; } else if (still && m < this.own - .03 && m > this.own * .9) { this.less += dt; if (this.less > 15) { this.own = m; this.less = 0; } } else if (m > this.own - .03) this.less = Math.max(0, this.less - dt);
    this.low = h < this.own * .84 ? this.low + dt : 0; if (this.low > LONG && still) { this.own = Math.max(.75, m); this.low = this.less = 0; }
    const d = this.own - this.cur; this.cur += Math.sign(d) * Math.min(Math.abs(d), dt * .4); return this.up(h);
  }
  up(h) { const k = Math.min(STRETCH, EYE / this.cur); return h * k + (EYE - this.cur * k) - h; }
}
