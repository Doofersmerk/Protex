// Keeps the picture smooth. When the headset can not keep up, a smaller part of its screens' memory is painted, a little less sharp, and as soon as there is time again all of it. One sees that far less than a picture that stutters.
import { S } from './settings.js';
export const LEAST = .64;
export class Sharp {
  constructor() { this.k = 1; this.t = this.n = 0; this.calm = 0; this.top = 1; this.topT = 0; this.rest = 0; this.up = -99; this.time = 0; this.from = 0; this.steps = 0; this.told = 0; this.sent = 1; this.can = true; }
  // f: pictures in a second just now, want: as many as there should be. Returns how much of each side is painted
  judge(f, want, secs) {
    this.time += secs; const T = this.time; if (T > this.topT) this.top = 1; if (T < this.rest) return this.k;
    if (f < want * .94) {
      this.calm = 0; if (T - this.up < 5) { this.top = Math.max(LEAST, this.k - .04); this.topT = T + 40; } if (!this.steps) { if (this.k <= LEAST + .001) return this.k; this.from = f; } if (this.k <= LEAST + .001 || this.steps >= 4 && f < this.from * 1.06) { /* it does not help: the time goes somewhere else. Then at least let it be sharp */ if (f < this.from * 1.06) { this.k = 1; this.rest = T + 45; } this.steps = 0; return this.k; }
      this.k = Math.max(LEAST, this.k - (f < want * .8 ? .12 : .06)); this.steps++;
    } else if (f > want * .98) { this.steps = 0; this.calm += secs; if (this.calm > 3 && this.k < this.top) { this.k = Math.min(this.top, this.k + .04); this.calm = 0; this.up = T; } } return this.k;
  }
  frame(frame, space, dt) {
    if (!this.can) return; if (!S.auto) { this.k = 1; } else if (dt < .09) { this.t += dt; this.n++; if (this.t > .6) { this.judge(this.n / this.t, S.hz, this.t); this.t = this.n = 0; } }
    if (this.k === this.sent && ++this.told < 90) return; this.told = 0; const p = frame.getViewerPose(space); if (!p) return; for (const v of p.views) { if (!v.requestViewportScale) { this.can = false; return; } v.requestViewportScale(this.k); } this.sent = this.k;
  }
}
