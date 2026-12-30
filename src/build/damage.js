// Damage to walls as numbers, the same on every headset: a list of blows per panel, and the picture of holes that follows from it.
import { PX, H, OPEN, WALL, LINTEL, SOLID } from '../config.js'; import { PW, MW, MH, TEX, HIT, pkey, punkey, inside, sheet } from './materials.js'; import { hash } from '../rng.js';
const h01 = (a, b, c, d) => hash(a, b, c, d) / 4294967296;
export const TYPES = ['fist', 'bash', 'hammer', 'rip'];
export class Damage {
  constructor(w) { this.w = w; w.dmg = w.dmg || {}; w.px = w.px || {}; this.m = new Map(); }
  mask(k) { let q = this.m.get(k); if (q) return q; const [n, line, a] = punkey(k); q = { k, n, line, a, m: new Uint8Array(MW * MH).fill(255), b: new Uint8Array(MW * MH), v: 1 }; this.m.set(k, q); for (const d of [-1, 0, 1]) { const e = this.w.dmg[pkey(n, line, a + d)]; if (e) for (let i = 0; i < e.h.length; i += 5) this.stamp(q, e.h[i] + d * PW * PX, e.h[i + 1], e.h[i + 2], e.h[i + 3], e.h[i + 4], line * 31 + a + d + i); } return q; }
  drop(k) { this.m.delete(k); }
  stamp(q, u, v, r, k, blood, id) {
    const R = r * 2.1, x0 = Math.max(0, Math.floor((u - R) / TEX)), x1 = Math.min(MW - 1, Math.ceil((u + R) / TEX)), y0 = Math.max(0, Math.floor((v - R) / TEX)), y1 = Math.min(MH - 1, Math.ceil((v + R) / TEX)); if (x1 < 0 || x0 >= MW) return false; const ph = h01(id, 1, 2, 3) * 6.283, lobes = 5 + Math.floor(h01(id, 4, 5, 6) * 3), cr = []; for (let i = 0; i < 4; i++) cr.push(h01(id, i, 7, 8) * 6.283); let any = false;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const dx = (x + .5) * TEX - u, dy = (y + .5) * TEX - v, d = Math.hypot(dx, dy), an = Math.atan2(dy, dx), rr = r * (1 + .20 * Math.sin(an * lobes + ph) + .30 * (h01(x, y, id, 9) - .5)); let g = d < rr ? 1 - .55 * (d / rr) * (d / rr) : Math.max(0, .45 * (1 - (d - rr) / (r * .7))); if (d < R) for (const c of cr) { const da = Math.abs(Math.atan2(Math.sin(an - c), Math.cos(an - c))); if (da * d < TEX * .8) g = Math.max(g, .42 * (1 - d / R)); } if (g <= 0) continue; const i = y * MW + x; q.m[i] = Math.max(0, q.m[i] - g * k * 255); if (blood && d < r * 1.25) q.b[i] = Math.min(255, q.b[i] + blood * 200 * (1 - d / (r * 1.25)) * (.4 + h01(x >> 1, y, id, 11))); any = true; } if (any) q.v++; return any;
  }
  broken(q, u, v) { const x = Math.floor(u / TEX), y = Math.floor(v / TEX); if (x < 0 || y < 0 || x >= MW || y >= MH) return false; return q.m[y * MW + x] < 110; }
  area(q, x0 = 0, x1 = MW, y0 = 0, y1 = MH) { let n = 0; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (q.m[y * MW + x] < 110) n++; return n / ((x1 - x0) * (y1 - y0)); }
  has(k) { return !!this.w.dmg[k]; }
  // panels that have to be drawn: those that were hit and neighbours a blow reaches into
  touched(n, line, a, u, r) { const o = [pkey(n, line, a)]; if (u < r * 2.1) o.push(pkey(n, line, a - 1)); if (u > PW * PX - r * 2.1) o.push(pkey(n, line, a + 1)); return o; }
}
// what the host works out from a blow. at(X, Z): the plan with everything that was changed
export function blow(D, w, at, q, give) {                                          // q: { n, line, a, u, v, t, s, b }
  const { n, line, a } = q, odd = n % 2, col = c => odd ? [line, a * PW + c] : [a * PW + c, line], c0 = Math.max(0, Math.min(PW - 1, Math.floor(q.u / PX))), [X0, Z0] = col(c0); if (at(X0, Z0) !== WALL) return null; const nx = [0, 1, 0, -1][n], nz = [1, 0, -1, 0][n], thick = at(X0 - nx, Z0 - nz) !== OPEN && at(X0 - nx, Z0 - nz) !== LINTEL, k = pkey(n, line, a), t = HIT[q.t]; const e = w.dmg[k] = w.dmg[k] || { h: [], g: 0, i: 0 }; if (e.h.length >= 5 * 260) return null;
  const weak = 1 + HIT.weak * Math.min(.6, D.area(D.mask(k)));                       // the more is gone, the less holds the rest
  const hit = [Math.round(q.u * 1000) / 1000, Math.round(q.v * 1000) / 1000, Math.round(t.r * (.85 + .25 * q.s) * weak * 1000) / 1000, Math.round(t.k * q.s * 100) / 100, q.b ? 1 : 0], id = line * 31 + a + e.h.length; e.h.push(...hit); const keys = D.touched(n, line, a, q.u, hit[2]); for (const kk of keys) { const [, , a2] = punkey(kk); if (D.m.has(kk) || kk === k) { const fresh = !D.m.has(kk), m = D.mask(kk); if (!fresh) D.stamp(m, hit[0] + (a - a2) * PW * PX, hit[1], hit[2], hit[3], hit[4], id); } }
  const m = D.mask(k), sh = sheet(w.seed, n, line, a), ar = D.area(m); const drops = []; while (e.g < sh.drywall && ar > .045 + e.g * .2) { drops.push('drywall'); e.g++; } while (e.i < sh.nails && ar > .22 + e.i * .24) { drops.push('nails'); e.i++; }
  return { k, hit, id, drops, px: columns(D, w, at, n, line, a), thick, area: ar };
}
// columns whose boards are gone on both sides, and without a stud in them, open up
export function columns(D, w, at, n, line, a) {
  const px = [], odd = n % 2, k = pkey(n, line, a), k2 = pkey((n + 2) % 4, line, a), nx = [0, 1, 0, -1][n], nz = [1, 0, -1, 0][n]; if (!w.dmg[k] && !D.m.has(k)) return px; const m = D.mask(k), o = D.mask(k2);
  for (let c = 0; c < PW; c++) { const [X, Z] = odd ? [line, a * PW + c] : [a * PW + c, line]; if (at(X, Z) !== WALL || at(X - nx, Z - nz) === WALL || at(X + nx, Z + nz) === WALL) continue; const x0 = c * 8, low = Math.min(D.area(m, x0, x0 + 8, 2, 78), D.area(o, x0, x0 + 8, 2, 78)); if (low < HIT.open) continue; if (c % 2 === 0 && !w.taken[cav(n, line, a) + ':' + c / 2]) continue; const hi = Math.min(D.area(m, x0, x0 + 8, 84, MH), D.area(o, x0, x0 + 8, 84, MH)); px.push([X, Z, hi > .5 ? OPEN : LINTEL]); } return px;
}
export const cav = (n, line, a) => 'W:' + (n % 2) + ':' + line + ':' + a;           // one cavity, whichever side one looks from
export function cavity(u) { const p = String(u).split(':'); if (p[0] !== 'W' || p.length !== 5) return null; return { v: +p[1], line: +p[2], a: +p[3], i: +p[4] }; }
