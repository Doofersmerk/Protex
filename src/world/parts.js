// Hotel floors, arcade halls and pools are made of a great many small pieces. They are put together beside the game (src/world/partwork.js), so that no frame has to wait for them; here they arrive and are hung up, one in a frame.
import * as T from 'three';
let w = null, dead = false, n = 0; const wait = new Map();
function ask(kind, seed, x, z, f) {
  if (dead) return false; if (!w) { try { w = new Worker('halls.js'); w.onmessage = e => { const d = e.data, f = wait.get(d.id); wait.delete(d.id); if (d.err) console.warn('halls', d.err); if (f) f(d.err ? null : d); }; w.onerror = () => { dead = true; for (const f of wait.values()) f(null); wait.clear(); }; } catch (e) { dead = true; return false; } }
  wait.set(++n, f); w.postMessage({ id: n, kind, seed, x, z }); return true;
}
// the blocks of one kind that somebody is waiting for
export class Crew {
  constructor(kind) { this.kind = kind; this.pend = new Map(); this.got = []; }
  get left() { return this.pend.size + this.got.length; }
  has(k) { return this.pend.has(k) || this.got.some(q => q[0] === k); }
  keep(want) { for (const k of [...this.pend.keys()]) if (!want.has(k)) this.pend.delete(k); this.got = this.got.filter(q => want.has(q[0])); }
  // todo: [[name, [x, z]], …]; false if it has to be done here
  send(seed, todo) { for (const [k, at] of todo) { if (!ask(this.kind, seed, at[0], at[1], d => { if (this.pend.get(k) !== at) return; this.pend.delete(k); this.got.push([k, at, d]); })) return false; this.pend.set(k, at); } return true; }
  // everything that is still on its way, to be made at once
  take() { const L = [...this.pend]; this.pend.clear(); return L; }
}
// a mesh that came as numbers
export function mesh(o, mats) {
  const g = new T.BufferGeometry(); for (const a of o.at) g.setAttribute(a.k, a.by ? new T.InterleavedBufferAttribute(new T.InterleavedBuffer(a.a, a.by), a.s, a.o, a.n) : new T.BufferAttribute(a.a, a.s, a.n)); if (o.ix) g.setIndex(new T.BufferAttribute(o.ix, 1)); g.boundingSphere = new T.Sphere(new T.Vector3(o.b[0], o.b[1], o.b[2]), o.b[3]); const m = new T.Mesh(g, mats[o.m]); m.position.set(...o.p); m.renderOrder = o.r; return m;
}

// what is near a point, out of hundreds: everything that belongs to g is sorted once into squares of two metres, each with all that could matter to somebody who stands in it
export function grid(g, name, L, reach) { let m = g[name]; if (!m) { m = g[name] = new Map(); for (const b of L) { const [x, z, rx, rz] = reach(b); for (let i = Math.floor((x - rx) / 2); i <= Math.floor((x + rx) / 2); i++) for (let j = Math.floor((z - rz) / 2); j <= Math.floor((z + rz) / 2); j++) { const k = i * 1048576 + j; let q = m.get(k); if (!q) m.set(k, q = []); q.push(b); } } } return m; }
const NIL = []; export const inGrid = (m, x, z) => m.get(Math.floor(x / 2) * 1048576 + Math.floor(z / 2)) || NIL;
