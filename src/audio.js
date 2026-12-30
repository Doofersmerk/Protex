// Sound. Lamps hum from where they hang, everything else comes from its place; what is behind a wall is duller. Five volumes: master, environment, effects, interface, voice.
import { S, onSettings } from './settings.js';
const FILES = ['hum', 'buzz', 'tick0', 'tick1', 'tick2', 'powerdown', 'powerup', 'drawer', 'drawerclose', 'locker', 'box', 'dooropen', 'doorclose', 'hinge', 'grab', 'put', 'thud', 'clink', 'zip', 'paper', 'wrapper', 'cap', 'canopen', 'crunch0', 'crunch1', 'crunch2', 'chew0', 'chew1', 'gulp0', 'gulp1', 'gulp2', 'pour', 'chalkw', 'pencilw', 'uihover', 'uiclick', 'uiback', 'saved', 'coin', 'vend', 'fridge', 'dud', 'ring', 'line', 'tape', 'far_thud', 'far_door', 'far_knock', 'far_steps', 'far_metal', 'far_roll', 'far_pipe', 'far_voice', 'drone', 'air', 'breath', 'heart', 'mile', 'beep'];
for (let i = 0; i < 8; i++) FILES.push('step' + i); for (let i = 0; i < 4; i++) FILES.push('wet' + i);
export const A = {
  ctx: null, buf: {}, bus: {}, muffle: 1, humLevel: 1, loops: new Map(), occl: null, live: 0,
  start() {                                                                       // has to come from a button press
    if (this.ctx) { this.ctx.resume && this.ctx.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.ctx = new C({ latencyHint: 'interactive' }); const lim = c.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 8; lim.attack.value = 0.004; lim.connect(c.destination);
    this.master = c.createGain(); this.master.connect(lim); for (const k of ['env', 'fx', 'ui', 'voice', 'music']) { this.bus[k] = c.createGain(); this.bus[k].connect(this.master); }
    this.mind = c.createBiquadFilter(); this.mind.type = 'lowpass'; this.mind.frequency.value = 20000; this.mind.connect(this.bus.env); this.volumes(); this.load();
  },
  async load() { let next = 0; const one = async () => { while (next < FILES.length) { const n = FILES[next++]; try { const r = await fetch('snd/' + n + '.ogg'); if (!r.ok) throw new Error(r.status); this.buf[n] = await this.ctx.decodeAudioData(await r.arrayBuffer()); } catch (e) { console.warn('sound', n, e.message); } } }; await Promise.all([one(), one(), one(), one()]); this.ready = true; this.onready && this.onready(); },
  volumes() { if (!this.ctx) return; const t = this.ctx.currentTime, v = S.vol; this.master.gain.setTargetAtTime(v.master * v.master, t, .05); for (const k of ['env', 'fx', 'ui', 'voice', 'music']) this.bus[k].gain.setTargetAtTime(v[k] * v[k], t, .05); },
  panner(p, ref = 1, roll = 1.2, max = 40) { const n = this.ctx.createPanner(); n.panningModel = 'HRTF'; n.distanceModel = 'inverse'; n.refDistance = ref; n.rolloffFactor = roll; n.maxDistance = max; this.place(n, p); return n; },
  place(n, p) { if (n.positionX) { n.positionX.value = p.x; n.positionY.value = p.y; n.positionZ.value = p.z; } else n.setPosition(p.x, p.y, p.z); },
  listen(p, f, u) { if (!this.ctx) return; const l = this.ctx.listener; if (l.positionX) { l.positionX.value = p.x; l.positionY.value = p.y; l.positionZ.value = p.z; l.forwardX.value = f.x; l.forwardY.value = f.y; l.forwardZ.value = f.z; l.upX.value = u.x; l.upY.value = u.y; l.upZ.value = u.z; } else { l.setPosition(p.x, p.y, p.z); l.setOrientation(f.x, f.y, f.z, u.x, u.y, u.z); } },
  play(name, o = {}) {                                                            // o: at, gain, rate, bus, dull, ref
    const c = this.ctx, b = this.buf[name]; if (!c || !b || c.state !== 'running' || this.live > 26) return null; const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = o.rate || 1; g.gain.value = o.gain == null ? 1 : o.gain; let n = s; if (o.dull || (o.at && this.occl && this.occl(o.at))) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.dull || 900; n.connect(f); n = f; } n.connect(g); n = g; if (o.at) { const p = this.panner(o.at, o.ref || .7, o.roll || 1.3, o.max || 40); n.connect(p); n = p; }
    n.connect(this.bus[o.bus || 'fx']); this.live++; s.onended = () => { this.live--; n.disconnect(); }; s.start(o.when ? c.currentTime + o.when : 0); return s;
  },
  any(name, count, o) { return this.play(name + Math.floor(Math.random() * count), { rate: .94 + Math.random() * .12, ...o }); },
  ui(name) { this.play(name, { bus: 'ui' }); },
  loop(id, name, gain, o = {}) {                                                  // keeps one loop per id: call it every frame with the loudness it should have, 0 ends it
    let L = this.loops.get(id); const c = this.ctx; if (!L) { if (!c || !this.buf[name] || gain <= .001 || c.state !== 'running') return; const s = c.createBufferSource(), b = this.buf[name], g = c.createGain(); s.buffer = b; s.loop = true; s.loopStart = .1; s.loopEnd = Math.max(.2, b.duration - .15); s.playbackRate.value = o.rate || 1; g.gain.value = 0; s.connect(g); let n = g; if (o.at) { n = this.panner(o.at, o.ref || 1, o.roll || 1.4, o.max || 14); g.connect(n); } n.connect(o.mind ? this.mind : this.bus[o.bus || 'env']); s.start(0, Math.random() * (b.duration - .3)); L = { s, g, p: o.at ? n : null, v: 0, out: n }; this.loops.set(id, L); }
    if (Math.abs(L.v - gain) > .004 || gain === 0) { L.g.gain.setTargetAtTime(gain, c.currentTime, o.slew || .08); L.v = gain; } if (o.at && L.p) this.place(L.p, o.at); if (o.setRate) L.s.playbackRate.setTargetAtTime(o.setRate, c.currentTime, .2); if (gain === 0) { this.loops.delete(id); L.s.stop(c.currentTime + (o.slew || .08) * 6); L.s.onended = () => L.out.disconnect(); }
  },
  end(id) { if (this.loops.has(id)) this.loop(id, '', 0); }, quiet() { [...this.loops.keys()].forEach(k => this.end(k)); }
};
onSettings(() => A.volumes());
