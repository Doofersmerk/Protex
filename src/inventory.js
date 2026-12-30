// What one carries. Four pockets and two loops on the belt from the start; a satchel or a rucksack adds more. The same things are never in two places: a slot is emptied before the hand gets it.
import { ITEMS, POCKETS, BELT } from './items.js'; import { PLAYER } from './config.js'; import { plainItem } from './state.js';
export const freshInv = () => ({ belt: [null, null], pock: [null, null, null, null], pack: null, slots: [], hands: [null, null], watch: null });
export class Inventory {
  constructor(d) { this.d = { ...freshInv(), ...d }; this.changed = null; }
  get size() { return this.d.pack ? ITEMS[this.d.pack.k].pack.slots : 0; } get carry() { return this.d.pack ? ITEMS[this.d.pack.k].pack.carry : PLAYER.carry; }
  lists() { return [['belt', this.d.belt, BELT], ['pock', this.d.pock, POCKETS], ['slots', this.d.slots, this.size]]; }
  static kg(i) { if (!i) return 0; const t = ITEMS[i.k], q = i.q == null ? 1 : i.q; return t.kg * (i.c || 1) * (t.drink ? .06 + .94 * q : (t.eat ? .2 + .8 * q : 1)); }
  get kg() { let k = 0; for (const [, l] of this.lists()) for (const i of l) k += Inventory.kg(i); if (this.d.pack) k += ITEMS[this.d.pack.k].kg; for (const i of this.d.hands) k += Inventory.kg(i); return k; }
  all() { const o = []; for (const [n, l, m] of this.lists()) for (let i = 0; i < m; i++) if (l[i]) o.push([n, i, l[i]]); return o; }
  same(a, b) { return a && b && a.k === b.k && a.q == null && b.q == null && !a.o && !b.o && a.n == null && b.n == null && a.f == null && b.f == null && !a.pg && !b.pg && ITEMS[a.k].stack > 1; }
  get(n, i) { return (n === 'belt' ? this.d.belt : (n === 'pock' ? this.d.pock : this.d.slots))[i] || null; }
  why(it) { return this.kg - (this.d.hands.includes(it) ? Inventory.kg(it) : 0) + Inventory.kg(it) > this.carry + 1e-6 ? 'heavy' : ''; }
  fits(it) { const t = ITEMS[it.k]; if (t.pack && it.k === 'pack') return false; return true; }
  put(it, n, i) {                                                                 // into this slot; returns what is left in the hand (null: all of it went in) or false
    if (!this.fits(it) || this.why(it)) return false; const L = n === 'belt' ? this.d.belt : (n === 'pock' ? this.d.pock : this.d.slots), max = n === 'slots' ? this.size : (n === 'belt' ? BELT : POCKETS); if (i < 0 || i >= max) return false; if (n === 'pock' && it.k === 'jug') return false; const s = L[i]; if (!s) { L[i] = it; this.touch(); return null; } if (this.same(s, it)) { const cap = ITEMS[it.k].stack, have = s.c || 1, more = it.c || 1, t = Math.min(cap - have, more); if (t <= 0) return false; s.c = have + t; this.touch(); return more - t > 0 ? { ...it, c: more - t } : null; } return false;
  }
  add(it) { const L = this.lists(); for (const [n, l, m] of L) for (let i = 0; i < m; i++) if (l[i] && this.same(l[i], it) && (l[i].c || 1) < ITEMS[it.k].stack) { const r = this.put(it, n, i); if (r === null) return null; if (r) it = r; } for (const [n, , m] of [L[2], L[1], L[0]]) for (let i = 0; i < m; i++) if (!this.get(n, i)) { const r = this.put(it, n, i); if (r !== false) return r; } return it; }
  take(n, i, one = true) { const L = n === 'belt' ? this.d.belt : (n === 'pock' ? this.d.pock : this.d.slots), s = L[i]; if (!s) return null; if (one && (s.c || 1) > 1 && s.k !== 'coin') { s.c--; if (s.c === 1) delete s.c; this.touch(); const o = plainItem(s); delete o.c; return o; } L[i] = null; this.touch(); return s; }
  wear(it) { if (this.d.pack) return false; this.d.pack = { k: it.k }; this.d.slots = Array.isArray(it.pg) ? it.pg : []; this.touch(); return true; }
  unwear() { const p = this.d.pack; if (!p) return null; const it = { k: p.k, pg: this.d.slots.map(s => s || null) }; this.d.pack = null; this.d.slots = []; this.touch(); return it; }
  touch() { this.changed && this.changed(); }
}
