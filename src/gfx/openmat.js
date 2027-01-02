// An ordinary building, for the one scene that happens in it. The light was worked out beforehand and lies in one picture; what shines shows the room round it, from a picture of that room laid on its walls.
import * as T from 'three'; import { U, EACH, make, own } from './materials.js';
// its own air: no haze, no yellow, and a light on hands that comes from the lamps of this house
export const AIR = (() => { const o = {}; for (const k of EACH) { const v = U[k].value; o[k] = { value: Array.isArray(v) ? v.map(q => q.clone()) : v && v.clone && !v.isTexture ? v.clone() : v }; } o.uDay.value.set(1, 1, 0, 1); o.uNeon.value = 0; o.uSoft.value = 0; o.uFlick.value = 0; o.uOut.value.set(0, 0, 1e5, 1); o.uLamp.value.set(1, .955, .87); o.uHaze.value.set(0, 0, 0); o.uEdge.value.set(0, 0, 0); o.uCast.value.set(1, 1, 1); o.uFog.value.set(.0001, 0); o.uAir9.value.set(.010, .010, .009, .34); o.uGate.value.set(1, 0, 0, 0); o.uOb.value.set(0, 0, 0, 0); return o; })();
const VS = /* glsl */`attribute vec2 tu, lu; attribute vec4 tint; varying vec3 vP, vL, vN; varying float vD, vK; varying vec2 vT, vU; varying vec4 vC;
void main() { vT = tu; vU = lu; vC = vec4(tint.rgb * tint.rgb, tint.a); vL = position; vK = 0.; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; vec4 mv = viewMatrix * w; vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`;
const FS = /* glsl */`
uniform sampler2D tC, tN, tL, tA, tB; uniform float uTop, uDim; uniform vec3 uAt, uCol; varying vec2 vT, vU; varying vec4 vC;
vec3 open9(vec4 t) { return t.rgb * t.rgb * uTop; }
// what is seen from p in the direction d, in the hallway or in the room behind it
vec3 around(vec3 p, vec3 d, float lod) { bool b = p.z < -7.69; vec3 lo = b ? vec3(-1.75, 0., -11.5) : vec3(-1.15, 0., -7.6), hi = b ? vec3(2.45, 2.5, -7.76) : vec3(1.15, 2.6, 4.3), c = b ? vec3(-.1, 1.35, -9.6) : vec3(0., 1.35, -2.6);
  vec3 q = clamp(p, lo + .01, hi - .01), t = max((lo - q) / d, (hi - q) / d); vec3 r = normalize(q + d * min(t.x, min(t.y, t.z)) - c); vec2 u = vec2(.5 + atan(r.x, -r.z) * .1591549, .5 + asin(clamp(r.y, -1., 1.)) * .3183099); return open9(b ? textureLod(tB, u, lod + 1.) : textureLod(tA, u, lod)); }
vec3 bend(vec3 n, vec3 m) { vec3 a = dFdx(vP), b = dFdy(vP); vec2 s = dFdx(vT), t = dFdy(vT); vec3 x = cross(b, n), y = cross(n, a), T9 = x * s.x + y * t.x, B9 = x * s.y + y * t.y; float k = inversesqrt(max(1e-12, max(dot(T9, T9), dot(B9, B9)))); return normalize(T9 * k * m.x + B9 * k * m.y + n * m.z); }
void main() {
  vec3 n = normalize(vN), N = n, v = normalize(vP - cameraPosition), p = vP - uAt, col = vC.rgb; float ro = vC.a;
  #ifdef PIC
  col *= texture2D(tC, vT).rgb;
  #endif
  #ifdef BUMP
  vec3 m = texture2D(tN, vT).rgb; ro = m.b; vec2 m2 = (m.xy * 2. - 1.) * BUMP; N = bend(n, vec3(m2, sqrt(max(.05, 1. - dot(m2, m2)))));
  #endif
  #ifdef CLOTH
  col = uCol * (.72 + .25 * step(.5, fract(vT.x * 62. + vT.y * 41.)) + .3 * hash12(floor(vT * vec2(180., 120.)))) * 1.32; ro = .95;
  #endif
  #ifdef SHINES
  #if SHINES == 1
  vec2 e = min(vT, 1. - vT); float g = smoothstep(0., .06, min(e.x, e.y)); vec2 k = fract(vL.xz * 62.) - .5; vec3 c = vec3(1., .965, .89) * vC.rgb * (1.55 + .65 * g) * (1. - .10 * smoothstep(.2, .5, max(abs(k.x), abs(k.y))) * smoothstep(7., 1.5, vD));
  #elif SHINES == 2
  vec3 c = col * 1.9;
  #else
  vec3 c = col * 2.4;
  #endif
  float L = 1.;
  #else
  #ifdef MOVES
  vec4 l = lightAt(vP.xz); vec3 li = LAMP * l.x * (.70 + .30 * N.y);
  #else
  vec3 li = open9(texture2D(tL, vU)); li *= max(.35, 1. + dot(N - n, abs(n.y) > .7 ? vec3(-.5, 0., -1.3) : vec3(.35, 1.25, .25)));
  #endif
  float L = dot(li, vec3(.3, .59, .11)), nv = clamp(-dot(N, v), 0., 1.); vec3 R = reflect(v, N); R.y = abs(n.y) > .7 ? R.y * sign(n.y) * sign(R.y) * sign(n.y) : R.y; R = mix(R, N, ro * ro * .5); R += step(abs(R), vec3(1e-4)) * 2e-4;
  #ifdef GLOWS
  float on9 = step(.0079, vL.y); vec3 f0 = vec3(.045);
  #elif defined(METAL)
  vec3 f0 = col; col = vec3(0.);
  #else
  vec3 f0 = vec3(.042);
  #endif
  float sm = 1. - ro; vec3 F = f0 + (max(vec3(sm * sm), f0) - f0) * pow(1. - nv, 5.); vec3 en = around(p, R, clamp(ro * 9. - .6, 0., 7.));
  #ifndef METAL
  en *= smoothstep(.0, .45, L) * (1. - .8 * smoothstep(.45, .85, ro));
  #endif
  if (p.x > 1.3 && p.z > -5.) en = mix(en, li, .7);
  vec3 c = col * li + en * F;
  #ifdef GLOWS
  c += col * on9 * 1.35;
  #endif
  #endif
  c *= uDim; c = finish(c, vD, vP, L * uDim); gl_FragColor = vec4(grain(c, gl_FragCoord.xy), 1.); #include <colorspace_fragment>
}`.replace('#include <colorspace_fragment>', '\n#include <colorspace_fragment>\n');
// dust that hangs in the dark between two places. Without it nobody would know how fast he falls
const DV = /* glsl */`attribute vec3 at; attribute float n; uniform float uRun; varying float vD, vK; varying vec3 vP, vL, vN; void main() { vL = position; vN = vec3(0., 1., 0.); vec3 c = (modelMatrix * vec4(at, 1.)).xyz, e = cameraPosition - c; vec3 s = normalize(cross(vec3(0., 1., 0.), e) + 1e-5); vec3 w = c + s * position.x * n + vec3(0., position.y * (n + uRun), 0.); vP = w; vK = n; vec4 mv = viewMatrix * vec4(w, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`;
const DF = /* glsl */`uniform float uDim, uRun; void main() { float a = smoothstep(1., .2, abs(vL.x)) * smoothstep(1., .1, abs(vL.y)) * smoothstep(13., 3., vD) * smoothstep(.25, .8, vD); gl_FragColor = vec4(vec3(.85, .82, .70) * a * uDim * (uRun > .01 ? .20 : .5), 1.); }`;
export function house(t, J, colour) {
  const u = { tL: { value: t.op_light }, tA: { value: t.op_ref_hall }, tB: { value: t.op_ref_room }, uTop: { value: J.top }, uDim: { value: 1 }, uAt: { value: new T.Vector3() }, uCol: colour || { value: new T.Vector3(.1, .1, .12) } }, pic = n => ({ tC: { value: t['op_' + n + '_c'] }, tN: { value: t['op_' + n + '_n'] } }), M = {}, add = (k, d, n, o) => { const m = M[k] = make({ vs: VS, fs: FS, u: { ...u, ...(n ? pic(n) : {}) }, d, m: { ...o } }); own(m, AIR); return m; };
  for (const [k, b] of [['lino', '.7'], ['paint', '.28'], ['ctile', '.8'], ['oak', '.6'], ['wtile', '1.'], ['mos', '1.'], ['rug', '1.']]) add(k, { PIC: 1, BUMP: b }, k); add('steel', { PIC: 1, BUMP: '.5', METAL: 1 }, 'steel'); add('lab', { PIC: 1 }, 'lab'); add('plain', {}); add('metal', { METAL: 1 }); add('mirror', { METAL: 1 }); add('lamp', { SHINES: 1 }); add('glass', { SHINES: 2 }); add('out', { PIC: 1, SHINES: 3 }, 'lab');
  add('m_plain', { MOVES: 1 }); add('m_lab', { MOVES: 1, PIC: 1, GLOWS: 1 }, 'lab'); add('m_denim', { MOVES: 1, PIC: 1, BUMP: '.9' }, 'denim'); add('m_cloth', { MOVES: 1, CLOTH: 1, BUMP: '.5' }, 'denim');
  const q = new T.InstancedBufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); q.setIndex([0, 1, 2, 0, 2, 3]); const N = 420, P = [], S = []; for (let i = 0; i < N; i++) { const a = i * 2.39996, r = .7 + 6.5 * Math.sqrt(((i * 7919) % N) / N); P.push(Math.cos(a) * r, -((i * 4871) % N) / N * 38.5 - .8, Math.sin(a) * r); S.push(.0022 + .0055 * (((i * 3271) % N) / N) ** 3); } q.setAttribute('at', new T.InstancedBufferAttribute(new Float32Array(P), 3)); q.setAttribute('n', new T.InstancedBufferAttribute(new Float32Array(S), 1)); q.instanceCount = N;
  const dm = make({ vs: DV, fs: DF, u: { uDim: u.uDim, uRun: { value: 0 } }, m: { transparent: true, depthWrite: false, blending: T.AdditiveBlending } }), dust = new T.Mesh(q, dm); dust.frustumCulled = false; dust.renderOrder = 7; M.dust = dm; return { M, u, dust };
}
// open.bin: what the tools have packed. Every part becomes a mesh for each material it has
export function unpack(b) {
  const h = new Uint32Array(b, 0, 4), J = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 16, h[0]))), v0 = 16 + h[0], W = h[3], i0 = v0 + h[1] * W, P = {}; for (const k in J.parts) {
    const p = J.parts[k], f = new T.InterleavedBuffer(new Float32Array(b.slice(v0 + p.v * W, v0 + (p.v + p.n) * W)), W / 4), raw = f.array.buffer, by = new T.InterleavedBuffer(new Int8Array(raw), W), ub = new T.InterleavedBuffer(new Uint8Array(raw), W), us = new T.InterleavedBuffer(new Uint16Array(raw), W / 2), a = { position: new T.InterleavedBufferAttribute(f, 3, 0), tu: new T.InterleavedBufferAttribute(f, 2, 3), normal: new T.InterleavedBufferAttribute(by, 3, 20, true), lu: new T.InterleavedBufferAttribute(us, 2, 12, true), tint: new T.InterleavedBufferAttribute(ub, 4, 28, true) };
    P[k] = p.g.map(([m, at, n]) => { const g = new T.BufferGeometry(); for (const q in a) g.setAttribute(q, a[q]); g.setIndex(new T.BufferAttribute(new Uint16Array(b.slice(i0 + (p.i + at) * 2, i0 + (p.i + at + n) * 2)), 1)); return [m, g]; });
  } return { J, P };
}
