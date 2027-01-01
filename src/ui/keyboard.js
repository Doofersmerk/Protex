// Typing in the world: an old label typewriter's keys on a card. Used for names, seeds and notes.
import { Panel, INK } from './panel.js';
export class Keyboard extends Panel {
  constructor() { super({ w: .86, h: .36, px: 1100, theme: 'paper' }); this.shift = true; this.value = ''; this.max = 24; this.visible = false; this.done = null; }
  ask(title, value, o, cb) { this.title = title; this.value = value || ''; this.max = o.max || 24; this.only = o.only; this.shift = !this.value; this.done = cb; this.live = o.live || null; this.visible = true; this.dirty = true; }
  close(ok) { const f = this.done; this.done = null; this.visible = false; if (f) f(ok ? this.value.trim() : null); }
  key(k) { if (this.value.length >= this.max) return; if (this.only && !this.only.test(k)) return; this.value += this.shift ? k.toUpperCase() : k; this.live && this.live(this.value); if (this.shift && k !== ' ') this.shift = false; if (k === ' ') this.shift = true; }
  draw() {
    const W = this.px; this.text(this.title, 30, 34, 26, { font: 'head' }); this.x.strokeStyle = INK; this.x.lineWidth = 2; this.x.strokeRect(28, 56, W - 56, 62); this.text(this.value + '|', 44, 90, 38, { font: 'type', max: W - 100 });
    ['1234567890', 'qwertyuiop', 'asdfghjkl\'', 'zxcvbnm,.-'].forEach((row, j) => [...row].forEach((c, i) => this.btn('k' + j + i, 28 + i * 86, 134 + j * 64, 78, 56, this.shift ? c.toUpperCase() : c, () => this.key(c), { size: 32, font: 'type' })));
    this.btn('bs', 896, 134, W - 924, 56, 'Rub out', () => { this.value = this.value.slice(0, -1); this.live && this.live(this.value); }, { size: 26 }); this.btn('sh', 896, 198, W - 924, 56, 'Shift', () => { this.shift = !this.shift; }, { size: 26, on: this.shift }); this.btn('no', 896, 262, W - 924, 56, 'Cancel', () => this.close(false), { size: 26 }); this.btn('ok', 896, 326, W - 924, 56, 'Done', () => this.close(true), { size: 28, on: true }); this.btn('sp', 200, 392, 520, 50, 'Space', () => this.key(' '), { size: 24 });
  }
}
