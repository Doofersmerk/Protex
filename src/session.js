// One world being played. In solo and for the host the Authority is here; a guest sends the same questions over the net. The rest of the game does not know the difference.
import { Authority, applyDelta } from './state.js'; import { Damage } from './build/damage.js'; import { punkey, PW } from './build/materials.js'; import { PX } from './config.js';
export class Session {
  constructor(w, o = {}) { this.w = w; this.id = o.id || 'me'; this.kind = o.kind || 'solo'; this.subs = []; this.net = o.net || null; this.guest = !!o.guest; this.n = 0; this.wait = new Map(); this.dirty = false; if (this.guest) this.D = new Damage(w); else this.au = new Authority(w, d => { this.dirty = true; this.tell(d); if (this.net) this.net.cast(d); }); if (this.au) this.D = this.au.D; }
  on(f) { this.subs.push(f); } tell(d) { for (const f of this.subs) f(d); }
  req(a) { if (this.au) return Promise.resolve(this.au.do(a, this.id)); const n = ++this.n; return new Promise(res => { const t = setTimeout(() => { this.wait.delete(n); res({ ok: false, why: 'net' }); }, 6000); this.wait.set(n, r => { clearTimeout(t); res(r); }); this.net.ask(n, a); }); }
  answer(n, r) { const f = this.wait.get(n); if (f) { this.wait.delete(n); f(r); } }
  delta(d) { applyDelta(this.w, d); if (d.d === 'hit') { const [n, l, a] = punkey(d.k); for (const k of this.D.touched(n, l, a, d.h[0], d.h[2])) if (this.D.m.has(k)) this.D.stamp(this.D.mask(k), d.h[0] + (a - punkey(k)[2]) * PW * PX, d.h[1], d.h[2], d.h[3], d.h[4], d.id); } this.tell(d); }
  // who looks after the scenery: in a world of one's own always this headset, on a server the one it has chosen
  get leads() { return !this.guest || !!(this.net && this.net.realm && this.net.lead); } get smp() { return !!(this.net && this.net.realm); }
  end() { this.subs = []; for (const f of this.wait.values()) f({ ok: false, why: 'net' }); this.wait.clear(); }
}
