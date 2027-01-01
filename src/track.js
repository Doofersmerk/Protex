// Watches what one person really comes across and writes it into his Index (src/archive.js). It asks the same things the game asks: levelAt() for the level, the Dimmer itself for the Dimmer.
// The record belongs to the person: it is kept beside the saves, and once more inside every world in his own body, so it also lies on the server of the SMP.
import * as T from 'three'; import { levelAt } from './config.js'; import { Panel, INK, RED } from './ui/panel.js'; import { A } from './audio.js'; import { readWorld, writeWorld } from './save.js'; import { blank, join, before, found, noted, known, entry } from './archive.js';
const F = new T.Vector3(), Q = new T.Quaternion(), H = new T.Vector3(), KEY = 'index', SEE = 14;
export class Track {
  constructor(g) { this.g = g; this.d = blank(); this.t = 0; this.lev = null; this.saw = 0; this.watched = 0; this.close = 0; this.q = []; this.ct = 0; this.ready = readWorld(KEY).then(r => { if (r && r.data) { join(this.d, r.data); this.stir(); } }).catch(() => {}); }
  stir() { if (this.g.index) this.g.index.stale(); }
  keep() { clearTimeout(this.kt); this.kt = setTimeout(() => this.ready.then(() => writeWorld(KEY, this.d)).catch(e => console.warn('index', e.message)), 400); this.stir(); }
  // the saves in the menu: whoever has played before there was an Index has been somewhere already
  old(L) { const was = JSON.stringify(this.d); for (const s of L) if (s && s.data && s.data.players) { const me = s.data.players.me, b = me && me.body; if (b) { if (b.arch) join(this.d, b.arch); before(this.d, b, s.data.played); } } if (JSON.stringify(this.d) !== was) this.keep(); }
  // into a world: both records are put together
  enter(body, when) { const was = JSON.stringify(this.d); if (body.arch) join(this.d, body.arch); before(this.d, body, when); body.arch = this.d; this.lev = null; this.saw = this.watched = this.close = 0; this.met = false; if (JSON.stringify(this.d) !== was) this.keep(); }
  level(l) { if (!entry('l', l)) return; const first = found(this.d, 'l', l, Date.now()); this.keep(); if (first) { this.q.push({ k: 'l', e: entry('l', l) }); this.soon(); } }
  creature(id) { const first = found(this.d, 'e', id, Date.now()); this.keep(); if (first) { this.q.push({ k: 'e', e: entry('e', id) }); this.soon(); } }
  note(id, key) { if (!noted(this.d, id, key, Date.now())) return; this.keep(); const o = this.q.find(q => q.note && q.e.id === id); if (!o) this.q.push({ k: 'e', e: entry('e', id), note: 1 }); this.soon(); }
  soon() { const g = this.g; if (g.sess && !g.sess.guest) g.saveAt = Math.min(g.saveAt, 5); }
  // ---- something happened with the Dimmer: the same message that makes it happen. near: did this person see or hear it?
  dimmer(v, x, z) {
    const g = this.g, h = g.player.head, r = Math.hypot(x - h.x, z - h.z), me = g.net && g.net.on ? g.net.slot : 0; if (g.mode !== 'play' || !g.me) return; if (v.k === 'hit' && v.s === me && r < 3) { if (!this.met) { this.met = true; this.creature('dimmer'); } this.note('dimmer', 'hit'); return; } if (!this.met && v.k !== 'come') return;
    if (v.k === 'come') { this.met = false; this.saw = this.watched = this.close = 0; } else if (v.k === 'eat' && r < 18) this.note('dimmer', 'eat'); else if (v.k === 'call' && r < 20) this.note('dimmer', 'hunt'); else if (v.k === 'flash' && r < 12) this.note('dimmer', 'flash'); else if (v.k === 'down' && r < 34) this.note('dimmer', 'shot'); else if (v.k === 'gone') { if (!g.dying && levelAt(h.z) === 0) this.note('dimmer', 'leave'); this.met = false; }
  }
  update(dt) {
    const g = this.g; this.show(dt); if (g.mode !== 'play' || !g.sess || !g.me || g.loadingWorld || !dt || (this.t -= dt) > 0) return; const step = .25, h = g.player.head; this.t = step; if (g.dying || g.player.fade > .5 || g.l37.busy || g.way.fall && g.way.fall.on) return;
    const l = String(levelAt(h.z)); if (l !== this.lev) { this.lev = l; this.level(l); }
    const D = g.dimmer; if (!D.on || !D.ok || D.fade < .5) return; const x = D.p.x - h.x, z = D.p.z - h.z, r = Math.hypot(x, z) || 1; F.set(0, 0, -1).applyQuaternion(g.camera.getWorldQuaternion(Q)); const f = Math.hypot(F.x, F.z) || 1, seen = r < SEE && (F.x * x + F.z * z) / f / r > .62 && g.player.clearLine(h.x, h.z, D.p.x, D.p.z, 1);
    if (seen) { this.saw += step; if (!this.met && this.saw >= .5) { this.met = true; this.creature('dimmer'); } } if (!this.met) return; if (seen) { this.watched += step; if (D.st === 'hunt') this.note('dimmer', 'hunt'); if (this.watched >= 10) this.note('dimmer', 'move'); } if (r < 6) { this.close += step; if (this.close >= 3) this.note('dimmer', 'mind'); } if (D.nose && D.nose[g.net && g.net.on ? g.net.slot : 0] > g.time && r < 16) this.note('dimmer', 'scent');
  }
  // ---- a card in front of the eyes, a little under the middle: a new file, or a new line in an old one
  card() { const p = new Panel({ w: .40, h: .125, px: 960, lit: .7, depth: false, order: 44 }); p.asleep = true; p.visible = false; p.draw = () => this.paint(p); this.g.scene.add(p.obj); this.g.ptr.list.push(p); return p; }
  paint(p) {
    const o = this.now, c = p.x, W = p.px, h = p.H; if (!o) return; c.strokeStyle = 'rgba(38,36,31,.7)'; c.lineWidth = 4; c.strokeRect(10, 10, W - 20, h - 20); const im = this.g.index.im(o.e.pic); c.fillStyle = '#15130c'; c.fillRect(26, 26, 372, h - 52); if (im) { const s = Math.max(372 / im.width, (h - 52) / im.height), w = 372 / s, k = (h - 52) / s; c.drawImage(im, (im.width - w) / 2, (im.height - k) / 2, w, k, 26, 26, 372, h - 52); }
    const x = 426; if (o.note) { const [n, m] = known(this.d, o.e.id); p.text('New note in the Index', x, 66, 42, { font: 'type' }); p.text(o.e.n, x, 138, 70, { font: 'head', max: W - x - 30 }); p.text(n + ' of ' + m + ' notes', x, 222, 42, { font: 'type', color: 'rgba(38,36,31,.75)' }); return; }
    c.save(); c.translate(x + 206, 66); c.rotate(-.03); c.strokeStyle = RED; c.lineWidth = 5; c.strokeRect(-206, -32, 412, 64); p.text(o.k === 'l' ? 'LEVEL DISCOVERED' : 'ENTITY DISCOVERED', 0, 3, 44, { font: 'head', align: 'center', color: RED, max: 396 }); c.restore(); p.text(o.e.n, x, 148, 70, { font: 'head', max: W - x - 30 }); p.text(o.k === 'l' ? o.e.t : 'Now in your Index', x, 226, 42, { font: 'type', max: W - x - 30, color: INK });
  }
  show(dt) {
    const g = this.g, p = this.p; if (this.ct > 0) { this.ct -= dt; const a = 1 - Math.max(0, 1 - (this.long - this.ct) * 5), b = Math.max(0, Math.min(1, this.ct * 4)), k = Math.min(a, b), e = k * k * (3 - 2 * k); p.obj.scale.set(1, Math.max(.02, e), 1); if (this.ct <= 0) { p.visible = false; this.now = null; } return; }
    if (!this.q.length || g.mode !== 'play' || g.loadingWorld || g.player.fade > .3 || g.dying || g.index.open) return; const o = this.q[0], D = g.dimmer; if (o.k === 'e' && D.on && (D.st === 'hunt' || Math.hypot(D.p.x - g.player.head.x, D.p.z - g.player.head.z) < 5) && (this.busy = (this.busy || 0) + dt) < 15) return; /* not in front of the thing itself while it comes */ this.busy = 0; if (!g.index.im(o.e.pic) && (this.wt = (this.wt || 0) + dt) < 2.5) return; this.wt = 0; this.q.shift(); this.now = o; const P = this.p || (this.p = this.card()); this.ct = this.long = o.note ? 3.4 : 5.5; P.visible = true; P.dirty = true; P.obj.scale.set(1, .02, 1); g.camera.getWorldPosition(H); g.front(P.obj, .9, o.k === 'e' ? -.46 : -.17, o.k === 'e' ? .42 : .18); A.ui(o.note ? 'paper' : 'mile'); if (!o.note) { A.play('paper', { gain: .6 }); g.input.hands.forEach(q => q.buzz(.35, 90)); }
  }
}
