// How each thing sits in a hand and how it lies. Hand space is the grip of the controller: fingers point to -y, the thumb side is -z, the palm of the right hand looks to -x.
import * as T from 'three';
const q = (x, y, z) => new T.Quaternion().setFromEuler(new T.Euler(x * Math.PI / 180, y * Math.PI / 180, z * Math.PI / 180, 'YXZ')), v = (x, y, z) => new T.Vector3(x, y, z);
const rod = { q: q(-90, 0, 0), p: v(-.012, -.012, -.012) }, page = { q: q(0, 0, 0), p: v(-.02, -.02, -.115) };
export const GRIP = {
  bar: { q: q(0, 90, 0), p: v(-.018, -.022, -.03) }, crackers: { q: q(-90, 0, 0), p: v(-.072, -.022, -.05) }, can_beans: { ...rod, p: v(-.034, -.022, -.01) }, can_peaches: { ...rod, p: v(-.034, -.022, -.01) }, can_soup: { ...rod, p: v(-.034, -.022, -.01) }, ration: { ...rod, p: v(-.040, -.024, -.01) }, fruit: { q: q(-90, 0, 0), p: v(-.075, -.03, -.05) }, cookies: { q: q(-90, 0, 90), p: v(-.03, -.03, -.03) }, crisps: { q: q(-90, 0, 0), p: v(-.07, -.03, -.05) }, apple: { q: q(-90, 0, 0), p: v(-.036, -.028, -.015) },
  water: { ...rod, p: v(-.030, -.022, -.02) }, almond: { ...rod, p: v(-.028, -.020, .0) }, jug: { q: q(0, 0, 0), p: v(-.004, -.115, .082) }, aid: { q: q(0, 90, 90), p: v(-.025, -.045, -.03) }, notebook: { ...page, p: v(-.05, -.02, -.12) }, map: { ...page, p: v(-.05, -.02, -.12) }, note: { ...page, p: v(-.03, -.02, -.10) },
  pencil: { q: q(0, 52, -58), p: v(-.012, -.052, -.055) }, chalk: { q: q(0, 52, -58), p: v(-.020, -.055, -.040) }, compass: { q: q(0, 0, 90), p: v(-.030, -.02, -.012) }, coin: { q: q(0, 0, 30), p: v(-.014, -.062, -.045) }, ...Object.fromEntries(['water_cap', 'almond_cap', 'jug_cap', 'lid', 'cracker', 'cookie', 'chip', 'apricot'].map(k => [k, { q: q(-90, 0, 0), p: v(-.016, -.064, -.050) }])), watch: { q: q(0, 0, 0), p: v(-.016, -.066, -.030) }, gauze: { q: q(0, 90, 0), p: v(-.024, -.03, -.02) }, satchel: { q: q(0, 90, 0), p: v(0, -.318, 0) }, pack: { q: q(0, 90, 0), p: v(.05, -.262, 0) }
};
const M = new T.Matrix4(), MX = new T.Matrix4().makeScale(-1, 1, 1), P = new T.Vector3(), Q = new T.Quaternion(), ONE = new T.Vector3(1, 1, 1);
const cache = {}; export function gripMatrix(k, right) { const id = k + right; if (cache[id]) return cache[id]; const g = GRIP[k] || rod, m = new T.Matrix4().compose(g.p, g.q, ONE); if (!right) { const e = new T.Euler().setFromQuaternion(g.q, 'YXZ'); m.compose(P.set(-g.p.x, g.p.y, g.p.z), Q.setFromEuler(new T.Euler(e.x, -e.y, -e.z, 'YXZ')), ONE); } return cache[id] = m; }
// lying: 0 as modelled (upright), 1 on its side
export const LIES = { water: 1, almond: 1, pencil: 0, crisps: 2, fruit: 2, cookies: 0, jug: 0, can_beans: 0, pack: 0, satchel: 0 };
export const ROUND = new Set(['water', 'almond', 'apple', 'pencil', 'chalk']);
export function restQuat(k, a, up) { const r = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), a); if (up) return r; const l = LIES[k]; if (l === 1) r.multiply(q(0, 0, 90)); else if (l === 2) r.multiply(q(-90, 0, 0)); return r; }
