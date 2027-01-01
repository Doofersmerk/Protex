// All loose geometry: one instanced mesh per model, filled anew every frame with what is near and in view. One material, two atlases.
import * as T from 'three'; import { make } from './materials.js'; import { HEAD } from '../config.js'; import { WOODS, WBASE, kindOf, woodOf } from '../build/wood.js';
// the eight woods: two colours and four strengths each, and one picture of grain for all. It comes with the wooden pieces (main.js); until then there is a grey point in its place
const lin = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, grey = new T.DataTexture(new Uint8Array([120, 128, 128, 255]), 1, 1); grey.needsUpdate = true;
export const WOODU = { tW: { value: grey }, tK: { value: grey }, uWA: { value: WOODS.map(w => new T.Vector3(...w.c[0].map(lin))) }, uWB: { value: WOODS.map(w => new T.Vector3(...w.c[1].map(lin))) }, uWK: { value: WOODS.map(w => new T.Vector4(...w.k)) } };
const PV = /* glsl */`
#include <common>
#include <skinning_pars_vertex>
varying vec3 vP, vL, vN; varying float vD, vK, vMetal, vHot, vGl, vGw; varying vec2 vUv; 
#ifdef USE_INSTANCING
attribute float hot;
#endif
#ifndef PLAIN
attribute vec4 color; attribute vec2 uv1; varying vec4 vWd;
#ifdef USE_INSTANCING
attribute float wd;
#endif
#endif
void main() {
  vUv = uv; vL = position; vK = 0.; 
  #ifdef PLAIN
  vMetal = 0.; vGl = 0.; vGw = 0.;
  #else
  vMetal = color.r; vGl = color.g; vGw = color.b; vWd = vec4(uv1, 0., 1. - color.a);
  #ifdef USE_INSTANCING
  vWd.z = wd; vWd.x += fract(instanceMatrix[3].x * 1.37 + instanceMatrix[3].z * .71) * step(.5, wd);
  #endif
  #endif
  vec3 objectNormal = normal; vec3 transformed = position;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  vec4 lp = vec4(transformed, 1.); vec3 n = objectNormal; vHot = 0.;
  #ifdef USE_INSTANCING
  lp = instanceMatrix * lp; n = mat3(instanceMatrix) * n; vHot = hot;
  #endif
  vec4 w = modelMatrix * lp; vP = w.xyz; vN = mat3(modelMatrix) * n; vec4 mv = modelViewMatrix * lp; vD = length(mv.xyz); gl_Position = projectionMatrix * mv;
}`;
const PF = /* glsl */`uniform sampler2D tC, tN; uniform vec4 uTint; uniform float uHeat, uLine; varying float vMetal, vHot, vGl, vGw; varying vec2 vUv;
#ifndef PLAIN
varying vec4 vWd; uniform sampler2D tW, tK; uniform vec3 uWA[8], uWB[8]; uniform vec4 uWK[8];
// wood: what is baked says how dark and how worn a place is, the kind says the rest
vec3 timber(vec3 old, vec3 g) { int i = int(vWd.z + .5); vec4 k = uWK[i]; vec3 c = mix(uWA[i], uWB[i], g.r * k.x); c *= 1. + (g.g - .5) * 1.1 * k.y; c *= 1. - .72 * k.z * max(0., g.b * 2. - 1.); c *= 1. - .78 * k.w * max(0., 1. - g.b * 2.); return c * clamp(dot(old, vec3(.3333)) / (vWd.w > .75 ? .47 : .25), .22, 1.3); }
#endif
#ifndef LIQUID
#define GREEN vec3(.82, 1.02, .64)
#endif
vec3 bent(vec3 n, vec3 p, vec2 uv, vec2 q) { vec3 dx = dFdx(p), dy = dFdy(p); vec2 ux = dFdx(uv), uy = dFdy(uv); vec3 a = cross(dy, n), b = cross(n, dx); vec3 t = a * ux.x + b * uy.x, u = a * ux.y + b * uy.y; float k = max(dot(t, t), dot(u, u)); if (k < 1e-12) return n; k = inversesqrt(k); return normalize(t * k * q.x + u * k * q.y + n * sqrt(max(.05, 1. - dot(q, q)))); }
void main() {
  #ifdef LIQUID
  #define GREEN vec3(.66, 1.02, .46)
  if (vP.y > vHot) discard;
  #endif
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  #ifdef LIQUID
  if (!gl_FrontFacing) n = vec3(0., 1., 0.);
  #endif
  #ifdef SOLIDS
  if (vGl > .5) discard;
  #endif
  #ifdef CLEAR
  if (vGl <= .5) discard;
  #endif
  vec3 V = normalize(vP - cameraPosition);
  #ifdef PLAIN
  vec3 col = SURFACE; float rough = .62; vec3 N = n;
  #else
  vec4 tx = texture2D(tC, vUv); vec3 col = tx.rgb; vec3 nr = texture2D(tN, vUv).rgb; float rough = nr.b; vec3 N = n; vec2 wx = dFdx(vWd.xy), wy = dFdy(vWd.xy); if (vWd.w > .25 && (vWd.w > .75 || vWd.z > .5)) { col = timber(col, textureGrad(tW, vWd.xy, wx, wy).rgb); rough = mix(rough, .55, .6); }
  if (vWd.z > 9.5) { /* cloth: six squares of what it can have been, laid on from above; what is baked says how dark the folds are */ float q = floor(vWd.z - 10.5); vec2 w = clamp((abs(n.y) > .3 ? vL.xz : vec2(vL.x, vL.y * 2.)) / .24 + .5, .01, .99), g = (vec2(mod(q, 3.), floor(q / 3.)) + w) / vec2(3., 2.); g.y = 1. - g.y; float fo = dot(tx.rgb, vec3(.3333)) / .3185; fo = fo < .7 ? fo * 1.34 : .938 + (fo - .7) * .2; col = textureGrad(tK, g, dFdx(w) / 3., dFdy(w) / 2.).rgb * max(fo, .2); }
  if (vWd.z > 8.5 && vWd.z < 9.5) col *= GREEN;                                                // water that has not been purified
  #if NORMALS == 1
  N = bent(n, vP, vUv, (nr.rg - .5) * 2.);
  #endif
  #endif
  col *= uTint.rgb; vec4 l = lightAt(vP.xz + n.xz * .10); float L = l.x, up = N.y;
  float shade = L * (.50 + .55 * dot(N.xz, l.yz) + .42 * up); shade = max(shade, L * .10); shade *= mix(1., .72, smoothstep(.5, 0., vP.y) * (1. - max(0., up)));
  vec3 bounceTint = mix(vec3(1.), vec3(1.10, .92, .58), max(0., -up) * .8 + .15); vec3 dif = col * LAMP * bounceTint * shade * 1.42;
  float fr = .04 + .5 * pow(1. - abs(dot(V, N)), 5.); vec3 F = mix(vec3(fr), col * (.9 + fr), vMetal); vec3 env = mirror(vP, V, N, rough) * 1.5; vec3 r = reflect(V, N); env += LAMP * L * mix(vec3(.10, .075, .03), vec3(.42, .38, .22), smoothstep(-.5, .6, r.y)) * (1.2 - rough * .7);
  vec3 c = dif * (1. - vMetal * .85) + F * env * (1.15 - rough); c += col * torch(vP, N); 
  #ifndef LIQUID
  float ho = vHot > 1.5 ? vHot - 2. : vHot; if (vGw > .3 && vGw < .7) { c += step(1.5, vHot) * col * vec3(4.6, 3.4, 1.7); c += step(vHot, 1.5) * ho * col * .5; } else c += vGw * step(1.5, vHot) * (col.g > col.r * 1.1 ? col * vec3(1.5, 2.6, 1.2) : vec3(3.4, 2.9, 1.9)); c += uLine * ho * vec3(1., .92, .66) * (.05 + .22 * pow(1. - abs(dot(V, n)), 2.)) * (.4 + L);
  #endif
  c += uHeat * col; float al = uTint.a;
  #ifdef GLASS
  float ff = pow(1. - abs(dot(V, n)), 2.2); al = mix(1., clamp(.10 + .62 * ff + dot(env, vec3(.5)) * .5, 0., .92), vGl); c = mix(c, c * .8 + F * env * 1.6, vGl);
  #endif
  #ifdef LIQUID
  al = gl_FrontFacing ? .50 : .62;
  #endif
  #ifdef GHOST
  c = uTint.rgb * (.25 + .55 * dot(tx.rgb, vec3(.33)) + .5 * fr) * (.55 + .6 * max(.3, L)); al = uTint.a;
  #endif
 
  gl_FragColor = vec4(grain(finish(c, vD, vP, L), gl_FragCoord.xy), al);
  #include <colorspace_fragment>
}`;
export function propMat(tex, o = {}) { return make({ vs: PV, fs: PF, u: { tC: { value: tex.props_c }, tN: { value: tex.props_n }, uTint: { value: new T.Vector4(1, 1, 1, 1) }, uHeat: { value: 0 }, ...WOODU, ...o.u }, d: o.d, m: o.m }); }
export const plainMat = (surface, m, cut, more = '', mu = {}) => make({ vs: PV, fs: more + (cut ? PF.replace('void main() {', 'void main() { ' + cut) : PF), u: { tC: { value: null }, tN: { value: null }, uTint: { value: new T.Vector4(1, 1, 1, 1) }, uHeat: { value: 0 }, ...mu }, d: { PLAIN: 1, SURFACE: surface }, m });

export class Batch {
  static small = 256;                                                              // how far small things are drawn, squared (Settings, Simulation distance)
  constructor(scene, geos, mat, order = 1, only) { geos = { ...geos }; for (const k in geos) { const a = woodOf(k); if (a && a.w) delete geos[k]; } this.order = order; if (geos.polaroid && !geos.photo) geos.photo = geos.polaroid.clone().rotateX(-Math.PI / 2); if (only) geos = Object.fromEntries(Object.entries(geos).filter(([k]) => only.test(k))); this.g = geos; this.mat = mat; this.root = new T.Group(); scene.add(this.root); this.m = new Map(); this.o = new T.Vector3(); this.info = {}; for (const k in geos) { geos[k].computeBoundingBox(); geos[k].computeBoundingSphere(); const b = geos[k].boundingBox; this.info[k] = { r: geos[k].boundingSphere.radius, c: geos[k].boundingSphere.center.clone(), lo: b.min.clone(), hi: b.max.clone(), size: b.getSize(new T.Vector3()) }; } this.kinds(geos); }
  // the same stud in eight woods is one model; whoever asks for the size or the shape of one of them gets that
  kinds(geos) { for (const b of WBASE) if (geos[b]) for (let w = 1; w < 8; w++) { const k = kindOf(b, w); this.info[k] = this.info[b]; this.g[k] = this.g[b]; } }
  // more models with a picture of their own: they are drawn by a batch of their own, but asked for here
  more(geos, mat) { const b = new Batch(this.root.parent, geos, mat, this.order); this.sub = this.sub || []; this.sub.push(b); for (const k in geos) { this.g[k] = geos[k]; this.info[k] = b.info[k]; } this.kinds(geos); }
  mesh(k, n) { const old = this.m.get(k), cap = Math.max(8, Math.ceil(n * 1.6)); if (old) { this.root.remove(old); old.dispose(); } const g = old ? old.geometry : this.g[k].clone(); const m = new T.InstancedMesh(g, this.mat, cap); m.instanceMatrix.setUsage(T.DynamicDrawUsage); g.setAttribute('hot', new T.InstancedBufferAttribute(new Float32Array(cap), 1).setUsage(T.DynamicDrawUsage)); g.setAttribute('wd', new T.InstancedBufferAttribute(new Float32Array(cap), 1).setUsage(T.DynamicDrawUsage)); m.frustumCulled = false; m.renderOrder = this.order; m.count = 0; m.cap = cap; this.root.add(m); this.m.set(k, m); if (old) { m.instanceMatrix.array.set(old.instanceMatrix.array); m.count = old.count; g.attributes.hot.array.set(old.hotA || []); } return m; }
  begin(cam, ox, oz) { if (this.twin) this.twin.begin(cam, ox, oz); if (this.sub) for (const b of this.sub) b.begin(cam, ox, oz); this.root.position.set(ox, 0, oz); this.o.set(ox, 0, oz); const e = cam.matrixWorld.elements; this.cx = e[12]; this.cz = e[14]; this.fx = -e[8]; this.fz = -e[10]; const l = Math.hypot(this.fx, this.fz) || 1; this.fx /= l; this.fz /= l; this.looksFlat = l > .45; for (const m of this.m.values()) m.count = 0; }
  add(k, mat, hot = 0, far = 26, wd = 0) { const al = woodOf(k); if (al && al.w) { k = al.b; wd = al.w; } if (this.twin && this.twin.g[k]) this.twin.add(k, mat, hot, far, wd); if (this.sub) for (const b of this.sub) if (b.g[k]) return b.add(k, mat, hot, far, wd);                                                 // matrix in world space
    const e = mat.elements, dx = e[12] - this.cx, dz = e[14] - this.cz, d2 = dx * dx + dz * dz; if (d2 > far * far) return; if (this.looksFlat && d2 > 9 && dx * this.fx + dz * this.fz < -.5) return; const i = this.info[k]; if (!i) return; if (d2 > 36 && i.r < .12 && d2 > Batch.small) return;
    let m = this.m.get(k); if (!m) m = this.mesh(k, 6); if (m.count >= m.cap) m = this.mesh(k, m.cap + 4); const n = m.count++, a = m.instanceMatrix.array, q = n * 16; for (let j = 0; j < 16; j++) a[q + j] = e[j]; a[q + 12] -= this.o.x; a[q + 14] -= this.o.z; m.geometry.attributes.hot.array[n] = hot; m.geometry.attributes.wd.array[n] = wd;
  }
  // what one can see through is drawn from far to near, so that a bottle in front never wipes out the ones behind it
  far1st() { const x = this.cx - this.o.x, z = this.cz - this.o.z; for (const m of this.m.values()) { const n = m.count; if (!n) continue; const A = m.instanceMatrix.array, H = m.geometry.attributes.hot.array, W = m.geometry.attributes.wd.array, L = []; let near = 1e9; for (let i = 0; i < n; i++) { const d = (A[i * 16 + 12] - x) ** 2 + (A[i * 16 + 14] - z) ** 2; near = Math.min(near, d); L.push([d, i]); } m.renderOrder = this.order + .9 / (1 + Math.sqrt(near)); if (n < 2) continue; L.sort((a, b) => b[0] - a[0]); if (L.every((q, i) => q[1] === i)) continue; const a = A.slice(0, n * 16), h = H.slice(0, n), w = W.slice(0, n); L.forEach(([, i], j) => { for (let k = 0; k < 16; k++) A[j * 16 + k] = a[i * 16 + k]; H[j] = h[i]; W[j] = w[i]; }); } }
  end() { if (this.twin) this.twin.end(); if (this.sorted) this.far1st(); if (this.sub) for (const b of this.sub) b.end(); for (const m of this.m.values()) { m.visible = m.count > 0; if (m.count) { m.instanceMatrix.clearUpdateRanges(); m.instanceMatrix.addUpdateRange(0, m.count * 16); m.instanceMatrix.needsUpdate = true; m.geometry.attributes.hot.needsUpdate = true; m.geometry.attributes.wd.needsUpdate = true; } } }
}
