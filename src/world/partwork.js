// The one who puts halls together beside the game: the same builders as in the game, but what they make is handed over as numbers.
import { Hotel } from './hotelview.js'; import { Arcade } from './arcadeview.js'; import { Pools } from './poolview.js'; import { hotelPlan } from './hotel.js'; import { arcadePlan } from './arcade.js'; import { poolPlan } from './pool.js';
const made = (C, mats) => { const o = Object.create(C.prototype); o.scene = { add() {} }; o.w = { seed: 0 }; for (const k of mats) o[k] = { tag: k }; return o; };
const K = { hotel: [made(Hotel, ['m']), hotelPlan], arcade: [made(Arcade, ['m', 'h']), arcadePlan], pools: [made(Pools, ['mt', 'md', 'ms']), poolPlan] };
function flat(m, B, p = m.position) { const g = m.geometry, at = []; for (const k in g.attributes) { const a = g.attributes[k], i = a.isInterleavedBufferAttribute, r = i ? a.data.array : a.array; at.push({ k, a: r, s: a.itemSize, n: a.normalized, by: i ? a.data.stride : 0, o: i ? a.offset : 0 }); B.add(r.buffer); } if (!g.boundingSphere) g.computeBoundingSphere(); const s = g.boundingSphere, ix = g.index ? g.index.array : null; if (ix) B.add(ix.buffer); return { at, ix, b: [s.center.x, s.center.y, s.center.z, s.radius], m: m.material.tag, r: m.renderOrder, p: [p.x, p.y, p.z] }; }
self.onmessage = e => {
  const { id, kind, seed, x, z } = e.data; try {
    const [o, plan] = K[kind]; o.w.seed = seed; const P = plan(seed, x, z); if (P.none) { self.postMessage({ id, none: 1 }); return; } const r = o.build(P), B = new Set(), d = { id, boxes: r.boxes };
    if (kind === 'hotel') { d.mesh = flat(r.mesh, B); d.glow = r.glow; d.sub = r.sub.map(s => { const q = { ...s, mesh: flat(s.mesh, B) }; if (s.H) q.H = 1; if (s.q) q.q = P.rooms.indexOf(s.q); return q; }); }
    else if (kind === 'arcade') { d.mesh = r.mesh.map(m => flat(m, B)); d.P = P; }
    else { d.mesh = r.group.children.map(m => flat(m, B)); d.at = r.group.position.toArray(); d.floats = r.floats; d.slides = r.slides; d.door = r.door; }
    self.postMessage(d, [...B]);
  } catch (err) { self.postMessage({ id, err: String(err && err.stack || err).slice(0, 400) }); }
};
