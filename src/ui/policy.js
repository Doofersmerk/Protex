// The first time somebody plays: the privacy policy, all of it, page by page. After the last page: hold A.
// The words come from privacy.html (tools/build.mjs copies them into policy_text.js), so the headset and the web page always say the same.
import { TEXT, DATE } from './policy_text.js'; import { INK, RED } from './panel.js'; import { A } from '../audio.js'; import { S } from '../settings.js';
const KEY = 'hr.policy', HOLD = 1.6, STAY = 2.5; let mem = '';
export const agreed = () => { try { return (localStorage.getItem(KEY) || mem) === DATE; } catch (e) { return mem === DATE; } }, agree = () => { mem = DATE; try { localStorage.setItem(KEY, DATE); } catch (e) { /* only until the page closes */ } };
export class Policy {
  constructor(menu) { this.m = menu; this.at = 0; this.max = 0; this.t = 0; this.hold = 0; this.pages = null; }
  // the text cut into pages that fit the sheet
  cut(p) {
    const W = p.px - 150, H = p.H - 285, c = p.x, L = [[]]; let y = 0; const lines = (s, size, font, w) => { p.text('', 0, 0, size, { font }); let n = 1, l = ''; for (const q of s.split(' ')) { if (c.measureText(l + q).width > w && l) { n++; l = ''; } l += q + ' '; } return n; };
    TEXT.forEach(([k, s], i) => { const size = k === 'h' ? 46 : 38, font = k === 'h' ? 'head' : 'body', w = k === 'l' ? W - 40 : W, h = lines(s, size, font, w) * size * 1.28 + (k === 'h' ? 16 : 18); let need = h; if (k === 'h' && TEXT[i + 1]) need += 32 + lines(TEXT[i + 1][1], 38, 'body', W) * 38 * 1.28; if (y + need > H && y) { L.push([]); y = 0; } if (k === 'h' && y) y += 14; L[L.length - 1].push({ k, s, y, size, font, w }); y += h; }); return L;
  }
  paint(p) {
    if (!this.pages) this.pages = this.cut(p); const n = this.pages.length, last = this.at === n - 1, wait = this.at === this.max && this.t < STAY; this.m.head(p, 'Before you go in', '', true); p.text('Privacy policy. Please read it all.', p.px - 70, 78, 30, { font: 'type', align: 'right', max: 760 });
    for (const q of this.pages[this.at]) { const x = 75 + (q.k === 'l' ? 40 : 0), y = 172 + q.y; if (q.k === 'l') p.text('-', 84, y, q.size, { font: q.font }); p.wrap(q.s, x, y, q.w, q.size, { font: q.font, color: INK }); }
    const Y = p.H - 92; p.rule(70, Y - 26, p.px - 140, { w: 2 }); p.text((this.at + 1) + ' / ' + n, p.px / 2, Y + 30, 34, { font: 'type', align: 'center' }); if (this.at) p.btn('pb', 70, Y, 230, 62, 'Back', () => this.turn(-1), { size: 34 });
    if (!last) p.btn('pn', p.px - 370, Y, 300, 62, 'Next page', () => this.turn(1), { size: 34, on: !wait, off: wait });
    else { const X = p.px - 640, w = 570, k = Math.min(1, this.hold / HOLD), c = p.x; if (!wait) { c.fillStyle = 'rgba(147,41,31,.30)'; c.fillRect(X, Y, w * k, 62); } c.strokeStyle = wait ? 'rgba(38,36,31,.3)' : RED; c.lineWidth = 3; c.strokeRect(X, Y, w, 62); p.text(wait ? 'Read this page too' : 'I have read it all. Hold ' + (S.left ? 'X' : 'A'), X + w / 2, Y + 33, 32, { font: 'head', align: 'center', color: wait ? 'rgba(38,36,31,.45)' : RED }); }
  }
  turn(d) { if (d > 0 && this.at === this.max && this.t < STAY) return; const n = this.at + d; if (n < 0 || n >= this.pages.length) return; this.at = n; if (n > this.max) { this.max = n; this.t = 0; } this.hold = 0; A.play('paper', { gain: .6 }); this.m.sheet.dirty = true; }
  update(dt, g) {
    const sh = this.m.sheet; if (!sh.visible || !this.pages) return; const o = this.t; this.t += dt; if (o < STAY && this.t >= STAY) sh.dirty = true; const T = g.input.turner, sx = T.sx; if (Math.abs(sx) > .7) { if (!this.moved) { this.moved = true; this.turn(Math.sign(sx)); } } else if (Math.abs(sx) < .3) this.moved = false;
    const ok = this.at === this.pages.length - 1 && this.t >= STAY && T.b.a, was = this.hold; this.hold = ok ? this.hold + dt : Math.max(0, this.hold - dt * 3); if (this.hold !== was) sh.dirty = true; if (ok && Math.floor(this.hold * 8) !== Math.floor(was * 8)) T.buzz(.2 + .5 * this.hold / HOLD, 25); if (this.hold >= HOLD) { this.hold = 0; T.buzz(1, 120); A.ui('mile'); agree(); this.m.policyDone(); }
  }
}
