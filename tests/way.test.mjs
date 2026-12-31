// the way out: in every world the room can be reached, the four parts exist, and the door only opens when all are in
import { block, reach } from '../src/world/gen.js'; import * as W from '../src/world/way.js'; import { building, FP } from '../src/world/hotel.js'; import { HOTB, POOLB } from '../src/config.js'; import { freshWorld, Authority } from '../src/state.js';
let bad = 0; const ok = (c, t) => { console.log(c ? 'ok  ' : 'BAD ', t); if (!c) bad++; };
for (const seed of [77, 5, 991, 12, 4242]) {
  const [x, z] = W.wayBlock(seed), b = block(seed, x, z, {}), q = reach(b.M); let v = 0, k = 0; for (let i = -3; i < 3; i++) for (let j = POOLB + 4; j < POOLB + 10; j++) v += block(seed, i, j, {}).props.some(p => (p.loot || []).some(l => l.k === 'valve')) ? 1 : 0;
  const s = building(seed, 0), z1 = HOTB - 1 - 7 * FP; for (let j = z1 - s.d + 1; j <= z1; j++) for (let i = 0; i < s.w; i++) k += block(seed, s.x0 + i, j, {}).props.filter(p => (p.loot || []).some(l => l.k === 'mkey')).length;
  ok(q.n === 1 && b.props.some(p => p.k === 'w_exit') && v > 5 && k > 0, `seed ${seed}: room reached, ${v} wheels near, ${k} suite keys`);
}
if (Authority) { const w = freshWorld({ seed: 77, name: 't' }), a = Object.assign(new Authority(w), { emit() {} }), act = q => (a.act || a.req || a.do).call(a, q, 'me'); const r0 = await act({ a: 'way', o: 1 }); ok(!r0.ok, 'three parts are not enough'); const r1 = await act({ a: 'way', all: 1 }); ok(!r1.ok, 'only the seed ENDING gives them all'); for (let i = 0; i < 4; i++) await act({ a: 'way', i }); ok(!(await act({ a: 'way', i: 2 })).ok, 'a part goes in once'); ok((await act({ a: 'way', o: 1 })).ok && w.way.o === 1, 'four parts: it opens'); }
console.log(bad ? bad + ' BAD' : 'all ok');
