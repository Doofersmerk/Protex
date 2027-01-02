// The bars that say how somebody is doing, on the paper band and on the clip board: a small drawn sign, a printed bar with its marks, and a colour of its own for each.
import { INK, RED } from './panel.js';
// name, where it is kept, 1: more is better, 0: less is better, 2: the middle is best, 3: neither, it only says how much; its colour
export const BARS = [['Health', 'health', 1, '#a8322a'], ['Food', 'hunger', 0, '#b8701f'], ['Water', 'thirst', 0, '#2f6da8'], ['Sleep', 'fatigue', 0, '#62509a'], ['Breath', 'stamina', 1, '#3f8257'], ['Mind', 'sanity', 1, '#a3568c'], ['Temp', 'heat', 2, '#8a6a2a'], ['Adrenaline', 'adren', 3, '#cf5a14']], CONDITION = ['Condition', 'condition', 1, '#5d6b3a'];
export const inF = t => Math.round(t == null ? 72 : t) + '\u00b0F';
// how much of the bar is full, and is it bad
export const level = (b, [, k, good]) => { const v = b[k] == null ? (good === 2 ? 72 : good === 3 ? 4 : 50) : b[k]; return good === 3 ? { v, bad: false } : good === 2 ? { v: Math.max(0, Math.min(100, (v - 40) / .7)), bad: v < 54 || v >= 90 } : good ? { v, bad: v < 28 } : { v: 100 - v, bad: v > 72 }; };
export function sign(c, k, x, y, s, col) { // x, y: its middle, s: how large
  c.save(); c.translate(x, y); c.scale(s / 32, s / 32); c.fillStyle = c.strokeStyle = col; c.lineWidth = 3; c.lineCap = c.lineJoin = 'round'; const P = (f, fill = 1) => { c.beginPath(); f(); fill ? c.fill() : c.stroke(); };
  switch (k) {
    case 'health': P(() => { c.moveTo(0, 13); c.bezierCurveTo(-20, -1, -13, -15, -6, -13); c.bezierCurveTo(-2, -12, 0, -8, 0, -6); c.bezierCurveTo(0, -8, 2, -12, 6, -13); c.bezierCurveTo(13, -15, 20, -1, 0, 13); }); break;
    case 'hunger': P(() => { c.moveTo(0, -6); c.bezierCurveTo(-5, -11, -14, -7, -13, 2); c.bezierCurveTo(-12, 11, -5, 15, 0, 12); c.bezierCurveTo(5, 15, 12, 11, 13, 2); c.bezierCurveTo(14, -7, 5, -11, 0, -6); }); P(() => { c.moveTo(0, -7); c.quadraticCurveTo(0, -12, 3, -15); }, 0); P(() => { c.moveTo(3, -10); c.quadraticCurveTo(6, -16, 12, -14); c.quadraticCurveTo(10, -8, 3, -10); }); break;
    case 'thirst': P(() => { c.moveTo(0, -15); c.bezierCurveTo(5, -6, 10, -1, 10, 5); c.arc(0, 5, 10, 0, Math.PI); c.bezierCurveTo(-10, -1, -5, -6, 0, -15); }); break;
    case 'fatigue': P(() => { c.arc(0, 0, 13, .9, 5.0); c.arc(6, -4, 11, 4.55, 1.35, true); }); break;
    case 'stamina': for (const [Y, a, r] of [[-7, 4, 5], [1, 10, 5], [9, 2, 4]]) P(() => { c.moveTo(-14, Y); c.lineTo(a, Y); c.arc(a, Y - r, r, Math.PI / 2, -Math.PI * .75, true); }, 0); break;
    case 'sanity': P(() => { c.moveTo(-15, 0); c.quadraticCurveTo(0, -15, 15, 0); c.quadraticCurveTo(0, 15, -15, 0); }, 0); P(() => c.arc(0, 0, 5, 0, 7)); break;
    case 'heat': P(() => { c.moveTo(-4, 4); c.lineTo(-4, -10); c.arc(0, -10, 4, Math.PI, 0); c.lineTo(4, 4); c.arc(0, 8, 6.5, -.9, Math.PI + .9); }, 0); P(() => c.arc(0, 8, 4, 0, 7)); P(() => { c.moveTo(0, 6); c.lineTo(0, -6); }, 0); break;
    case 'adren': P(() => { c.moveTo(3, -16); c.lineTo(-10, 3); c.lineTo(-2, 3); c.lineTo(-5, 16); c.lineTo(10, -4); c.lineTo(1, -4); c.lineTo(6, -16); c.closePath(); }); break;
    default: P(() => { c.rect(-13, -4, 26, 8); c.rect(-4, -13, 8, 26); });
  } c.restore();
}
const pill = (c, x, y, w, h) => { const r = Math.min(h / 2, w / 2); c.beginPath(); c.moveTo(x + r, y); c.arc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2); c.arc(x + r, y + r, r, Math.PI / 2, -Math.PI / 2); c.closePath(); };
export function gauge(c, bar, b, x, y, w, h, now = 0) { // x, y: its left end, in the middle of its height
  const { v, bad } = level(b, bar), Y = y - h / 2, hot = bar[2] === 2; c.save(); pill(c, x, Y, w, h); c.fillStyle = 'rgba(38,36,31,.13)'; c.fill(); c.save(); c.clip();
  if (hot) { const g = c.createLinearGradient(x, 0, x + w, 0); [[0, '#2f5fa8'], [.20, '#7fa6cf'], [.34, '#a3bd8a'], [.58, '#a3bd8a'], [.72, '#dca04a'], [.95, '#b23524']].forEach(q => g.addColorStop(...q)); c.fillStyle = g; c.fillRect(x, Y, w, h); }
  else { const W = w * Math.max(0, Math.min(100, v)) / 100; c.fillStyle = bad ? RED : bar[3]; c.fillRect(x, Y, W, h); if (bar[2] === 3 && v > 34) { /* it beats */ const q = Math.pow(Math.abs(Math.sin(now * (2.2 + v * .045))), 6); c.fillStyle = 'rgba(255,214,120,' + (.55 * q).toFixed(2) + ')'; c.fillRect(x, Y, W, h); } c.fillStyle = 'rgba(255,250,230,.26)'; c.fillRect(x, Y + h * .14, W, h * .24); c.fillStyle = 'rgba(20,16,10,.16)'; c.fillRect(x, Y + h * .76, W, h * .24); }
  c.strokeStyle = 'rgba(240,232,206,.75)'; c.lineWidth = Math.max(1.5, h * .07); for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(x + w * i / 4, Y); c.lineTo(x + w * i / 4, Y + h); c.stroke(); } c.restore();
  if (hot) { const X = x + h * .2 + (w - h * .4) * v / 100; c.fillStyle = INK; c.beginPath(); c.moveTo(X, Y + h * .62); c.lineTo(X - h * .30, Y - h * .16); c.lineTo(X + h * .30, Y - h * .16); c.closePath(); c.fill(); c.fillRect(X - h * .06, Y, h * .12, h); }
  pill(c, x, Y, w, h); c.strokeStyle = bad ? RED : INK; c.lineWidth = bad && Math.floor(now * 1.25) % 2 ? h * .2 : Math.max(2, h * .1); c.stroke(); c.restore(); return bad;
}
