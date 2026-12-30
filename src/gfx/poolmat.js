// The look of Level 37, like a photograph: glazed cream tile, deep green water that mirrors the room, and a low sun that comes in through the ceiling. The sun is worked out for every point: up the ray to the ceiling, is there an opening, is a column in the way?
import * as T from 'three'; import { make } from './materials.js'; import { WATER } from '../world/pool.js';
// one small picture made at the start: light that has gone through moving water (really followed, ray by ray), clouds, and the slope of the ripples. It repeats without a seam
let WT = null; export function waterTex() {
  if (WT) return WT; const N = 256, D = new Uint8Array(N * N * 4), R = (s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; })(4711), W = []; while (W.length < 26) { const a = Math.round(R() * 18 - 9), b = Math.round(R() * 18 - 9), k = Math.hypot(a, b); if (k < 2.2 || k > 9.5) continue; W.push([a * 6.28318 / N, b * 6.28318 / N, R() * 6.283, 1 / Math.pow(k, 1.55), k]); }
  const gx = new Float32Array(N * N), gy = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let u = 0, v = 0; for (const [a, b, p, A] of W) { const c = Math.cos(a * x + b * y + p) * A * N / 6.28318; u += c * a; v += c * b; } gx[y * N + x] = u; gy[y * N + x] = v; }
  const Q = new Float32Array(N * N), F = 11.5; for (let y = 0; y < N * 2; y++) for (let x = 0; x < N * 2; x++) { const i = (y >> 1) * N + (x >> 1), i1 = (y >> 1) * N + ((x >> 1) + 1) % N, i2 = (((y >> 1) + 1) % N) * N + (x >> 1), fx = (x & 1) * .5, fy = (y & 1) * .5, u = gx[i] + (gx[i1] - gx[i]) * fx + (gx[i2] - gx[i]) * fy, v = gy[i] + (gy[i1] - gy[i]) * fx + (gy[i2] - gy[i]) * fy, X = x / 2 + u * F, Y = y / 2 + v * F, a = Math.floor(X), b = Math.floor(Y), p = X - a, q = Y - b, w = (m, n, k) => { Q[((n % N + N) % N) * N + (m % N + N) % N] += k; }; w(a, b, (1 - p) * (1 - q)); w(a + 1, b, p * (1 - q)); w(a, b + 1, (1 - p) * q); w(a + 1, b + 1, p * q); }
  const val = n => { const G = [...Array(n * n)].map(() => R()); return (x, y) => { const u = x / N * n, v = y / N * n, i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g), q = (p, r) => G[((r % n + n) % n) * n + (p % n + n) % n]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; }; }, oc = [4, 8, 16, 32, 64].map(val);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; let c = 0, k = .5; for (const f of oc) { c += f(x, y) * k; k *= .5; } D[i * 4] = Math.min(255, Q[i] / 4 * 62); D[i * 4 + 1] = Math.round(255 * Math.min(1, Math.max(0, (c - .30) / .42))); D[i * 4 + 2] = Math.round(127.5 + 127.5 * Math.max(-1, Math.min(1, gx[i] * .55))); D[i * 4 + 3] = Math.round(127.5 + 127.5 * Math.max(-1, Math.min(1, gy[i] * .55))); }
  WT = new T.DataTexture(D, N, N, T.RGBAFormat); WT.wrapS = WT.wrapT = T.RepeatWrapping; WT.magFilter = T.LinearFilter; WT.minFilter = T.LinearMipmapLinearFilter; WT.generateMipmaps = true; WT.anisotropy = 4; WT.needsUpdate = true; return WT;
}
const sun = new T.Vector3(.66, .40, .47).normalize();
export const POOLF = /* glsl */`uniform sampler2D tW; uniform vec4 uHole[2]; const float WATER = ${WATER.toFixed(3)}; const vec3 SUN = vec3(${sun.toArray().map(v => v.toFixed(4)).join(',')}), SUNC = vec3(1.55, 1.30, .98);
float ln(float x, float w) { float f = max(fwidth(x), .002), a = x - f * .5, b = x + f * .5; return clamp((floor(b) * w + min(fract(b), w) - floor(a) * w - min(fract(a), w)) / f, 0., 1.); }
float caus(vec2 p) { float a = texture2D(tW, p * .30 + uTime * vec2(.010, .014)).r, b = texture2D(tW, p.yx * .26 + .37 - uTime * vec2(.013, -.007)).r; return min(a, b) * 4.1; }          // about 1 on average
vec4 hall(vec2 p) { vec2 c = mod(floor((p - .4) / 16.), 61.); return vec4(hash12(c + 7.), hash12(c + 19.3), hash12(c + 41.7), hash12(c + 3.1)); }
vec3 glaze(vec2 p) { float h = hall(p).y; return h < .66 ? vec3(.80, .755, .625) : (h < .78 ? vec3(.80, .80, .76) : (h < .87 ? vec3(.68, .77, .69) : (h < .91 ? vec3(.80, .69, .62) : vec3(.68, .75, .77)))); }
vec4 plan(vec2 p) { return texture2D(uSM, (p + uBase) / SPAN); }
float soft(float L) { return .34 * gOut + 1.02 * L / (1. + .35 * L); }
// light that comes in flat through the tall windows: the light map tells how far away the opening is
float slant(vec2 p, float y) { float d = texture2D(uLM, (p + uBase) / SPAN).a * 10.; if (d < .25) return 0.; float h = y + d * .13; return smoothstep(.15, .55, h) * (1. - smoothstep(3.05, 3.5, h)) * smoothstep(.25, .9, d) * exp(-d * .055) * gOut; }
const vec3 WINC = vec3(1.30, 1.32, 1.20);
// daylight that falls down through the round hole in a ceiling
float shaft(vec3 p) { float o = 0.; for (int i = 0; i < 2; i++) if (uHole[i].z > .5) o = max(o, smoothstep(uHole[i].z + .9, uHole[i].z - 1.2, distance(p.xz, uHole[i].xy))); return o * gOut * (p.y > CEIL ? .85 : .9 * exp((p.y - CEIL) * .10)); }
// is the sun here? q = the point, n steps on the way up
float sunAt(vec3 q) { if (q.y > CEIL - .02) return 0.; float t = (CEIL - q.y) / SUN.y; float o = smoothstep(.12, .95, plan(q.xz + SUN.xz * t).g) * gOut; if (o < .01) return 0.;
  #if NORMALS == 1
  const int N = 11;
  #else
  const int N = 6;
  #endif
  for (int i = 0; i < N; i++) { float k = (float(i) + .5) / float(N); vec3 r = q + SUN * t * k; float b = plan(r.xz).b; o *= 1. - .85 * smoothstep(.55, 1., b); if (r.y > 3.15) o *= 1. - smoothstep(.55, .68, b); if (o < .01) return 0.; } return o; }
float sunQuick(vec3 q) { return smoothstep(.12, .95, plan(q.xz + SUN.xz * (CEIL - q.y) / SUN.y).g) * gOut; }
// the sun once more, thrown up from the water onto walls and ceilings
vec3 glint(vec3 p, vec3 n) { float up = p.y - WATER; if (up < .02) return vec3(0.); vec2 w = p.xz + SUN.xz * up / SUN.y; vec4 a = plan(w); if (a.a < .02) return vec3(0.); float s = sunQuick(vec3(w.x, WATER, w.y)); if (s < .01) return vec3(0.); vec3 d = vec3(-SUN.x, SUN.y, -SUN.z); float c = caus(w * .62); return SUNC * s * smoothstep(.02, .10, a.a) * max(0., dot(n, -d)) * .42 * (.15 + c * c * .62); }
// how a tile looks from far away, with its light: for what is mirrored
vec3 far(vec3 h, vec3 d) { vec3 c = glaze(h.xz - d.xz * .4); float g = 1. - .13 * step(.93, fract(h.y * 5.)) - .10 * step(.93, fract((h.x + h.z) * 5.)); vec4 l = lightAt(h.xz - d.xz * .35); vec3 q = h - d * .12; float win = plan(h.xz + d.xz * .12).a; if (win > .955 && h.y > .30 && h.y < 3.46) return vec3(2.3, 2.45, 2.38) * gOut; return c * g * (WINC * slant(h.xz - d.xz * .35, h.y) * .8 + LAMP * soft(l.x) * .92 + SUNC * sunQuick(q) * .42 + glint(q, -normalize(vec3(d.x, 0., d.z))) * .8); }
vec3 skyc(vec2 p) { float c = texture2D(tW, p * .021 + uTime * .0011).g, e = texture2D(tW, p * .047 - uTime * .0007 + .4).g, d = smoothstep(.50, .78, c * .7 + e * .36); return mix(vec3(.46, .70, 1.05), vec3(1.18, 1.14, 1.08), d) * 1.35; }
// follow a mirrored ray through the room: walls, columns, arches, the ceiling and its openings
vec3 room(vec3 p, vec3 r) { r.y = max(r.y, .015); float tc = (CEIL - p.y) / r.y, t = .12, pt = 0., hl = max(length(r.xz), .05); bool hit = false; vec3 h = p;
  #if NORMALS == 1
  const int N = 16;
  #else
  const int N = 9;
  #endif
  for (int i = 0; i < N; i++) { h = p + r * t; if (h.y > CEIL) break; float b = plan(h.xz).b; if (b > .86 || (b > .62 && h.y > 3.15)) { hit = true; break; } pt = t; t += max(.16, (b > .5 ? .2 : mix(1.25, .26, smoothstep(.0, .42, b)))) / hl * (NORMALS == 1 ? 1. : 1.7); }
  if (hit) { float a = pt, b = t; for (int i = 0; i < 3; i++) { float m = (a + b) * .5; vec3 q = p + r * m; float s = plan(q.xz).b; if (s > .86 || (s > .62 && q.y > 3.15)) b = m; else a = m; } h = p + r * b; vec3 c = far(h, r); return mix(c, uHaze, 1. - exp(-b * .012)); }
  if (tc < t + 6.) { h = p + r * tc; vec4 q = plan(h.xz); vec4 l = lightAt(h.xz); vec3 c = glaze(h.xz) * (LAMP * (soft(l.x) * .55 + q.g * .3) + glint(vec3(h.x, CEIL - .01, h.z), vec3(0., -1., 0.)) * .8); return mix(c, skyc(h.xz + r.xz / r.y * 7.), smoothstep(.45, .75, q.r) * gOut); }
  return uHaze * .8; }
vec3 sunk(vec3 c, float y, vec3 V, float L, vec2 p, float s) { if (y > WATER) return c; float d = WATER - y, way = d * (1. + 1. / max(.30, abs(V.y))); if (cameraPosition.y < WATER) way = d * .6 + vD * .7; c *= exp(-way * vec3(.80, .125, .20)); return mix(c, vec3(.012, .150, .128) * (L + s * 1.6), 1. - exp(-way * .25)); }
vec2 rip(vec2 p) { return (texture2D(tW, p * .13 + uTime * vec2(.009, .012)).ba - .5) + (texture2D(tW, p.yx * .31 - uTime * vec2(.017, .011)).ba - .5) * .55; }
`;
export const HOLES = { value: [new T.Vector4(), new T.Vector4()] };
const u = t => ({ uHole: HOLES, tW: { value: waterTex() }, tM: { value: t.macro } });
// kinds: 0 wall, 2 underside of an arch, 8 floor, 9 the bottom of a basin, 10 its side, 11 the rim
export const tileMat = (t, round) => make({ d: round ? { ROUND: 1 } : {}, vs: round ? `varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vD; attribute float kind; varying float vK; varying vec2 vUv;
void main() { vL = position; vK = kind; vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normal; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }` : undefined, m: { side: T.DoubleSide }, u: u(t), fs: 'uniform sampler2D tM;\n#ifdef ROUND\nvarying vec2 vUv;\n#endif\n' + POOLF + /* glsl */`
void main() {
  vec3 n = normalize(vN), V = normalize(vP - cameraPosition); float y = vP.y; bool flat1 = abs(n.y) > .6; bool under = y < WATER - .01; vec3 tu = normalize(vec3(n.z, 0., -n.x) + vec3(1e-4, 0., 0.));
  #ifdef ROUND
  vec2 uv = vK > 7.5 && vK < 9.5 ? vL.xz : vUv; if (vK > 7.5 && vK < 9.5) tu = vec3(1., 0., 0.);
  #else
  vec2 uv = flat1 ? vL.xz : vec2(abs(n.x) > .5 ? vL.z * -sign(n.x) : vL.x * sign(n.z), y); if (flat1) tu = vec3(1., 0., 0.);
  #endif
  vec3 tv = flat1 ? vec3(0., 0., 1.) : vec3(0., 1., 0.);
  if (under && cameraPosition.y > WATER) { float k = (WATER - cameraPosition.y) / min(V.y, -.02); vec2 e = cameraPosition.xz + V.xz * k; uv += rip(e) * min(WATER - y, .9) * .40; }                           // the water bends what lies under it
  vec4 l = lightAt(vP.xz + n.xz * .12); vec4 pl = plan(vP.xz + n.xz * .12); float s = .2, w = .030; vec2 q = uv / s; vec2 id = floor(q + .0001); float fw = max(fwidth(q.x), fwidth(q.y)), away = smoothstep(.22, 1.0, fw), h = mix(hash12(mod(id, 512.) + floor(vK) * 3.), .5, away); vec2 f = fract(q); float g = max(ln(q.x + w * .5, w), ln(q.y + w * .5, w)); vec3 m = texture2D(tM, uv / 7.).rgb, m2 = texture2D(tM, uv / 1.9 + .3).rgb;
  vec3 col = glaze(vP.xz + n.xz * .4); if (vK > 1.5 && vK < 2.5) col *= .98; if (vK > 9.5 && vK < 10.5 && y > WATER - .28 && y < WATER + .07) col = mix(col, vec3(.10, .32, .33), .85);
  col *= .925 + .15 * h; col *= .92 + .14 * m.g; float grime = clamp(m.r * .9 + m2.g * .5 - .35, 0., 1.); col = mix(col, vec3(.285, .285, .235) * (.75 + .5 * m2.r), g * (.50 + .35 * grime)); col = mix(col, col * vec3(.80, .74, .55), smoothstep(.55, .95, m.b * .8 + m2.b * .4) * .45); if (!flat1) { col *= mix(vec3(1.), vec3(.86, .82, .68), smoothstep(.30, .0, abs(y - .02)) * (.35 + .65 * m2.g)); col *= mix(vec3(1.), vec3(.90, .87, .76), smoothstep(.35, .7, texture2D(tM, vec2(uv.x / 2.3, uv.y / 19.)).b) * .6); }
  if (vK > 12.5) { col = vec3(.80, .775, .69) * (.93 + .10 * m.g) * (.97 + .06 * m2.r); g = 0.; h = .5; f = vec2(.5); }          // smooth, painted plaster: the stair
  // every tile sits a little crooked, and its edges are rounded
  vec2 tilt = (vec2(h, fract(h * 17.3)) - .5) * .045 * (1. - away); vec2 ed = (smoothstep(.90, 1., f) - smoothstep(.10, .0, f)) * .30 * (1. - smoothstep(.02, .22, fw)); vec3 N = normalize(n + tu * (tilt.x + ed.x) + tv * (tilt.y + ed.y));
  float ao = 1. - (pl.b > .80 ? .5 : (pl.b > .6 ? .2 : pl.b * .95)); if (!flat1) { vec4 p2 = plan(vP.xz + n.xz * .62); ao = 1. - .75 * min(.5, p2.b > .55 ? .5 : p2.b); if (y > WATER) ao *= 1. - .34 * exp(-max(0., y) / .16); ao *= 1. - .30 * exp(-abs(CEIL - y) / .22); } if (n.y < -.5) ao *= .8; if (vK > 11.5 && vK < 12.5) ao = .9;
  float L = soft(l.x) * ao, sh = L * (.80 + .36 * dot(N.xz, l.yz) - .02 * N.y); if (n.y < -.5) sh = L * .62; vec3 E = LAMP * sh * 1.30;
  // warm light that comes back from where the sun lies on the floor
  vec2 lit = vP.xz + SUN.xz * (CEIL / SUN.y); E += vec3(1.0, .80, .52) * plan(lit).g * .22 * ao * (flat1 ? .5 : 1.) * gOut; float sn = max(0., dot(N, SUN)), S = 0.; vec3 sp = vP + n * .06; if (under) { float d = WATER - y; sp = vec3(vP.x + SUN.x / SUN.y * d * .55, WATER + .01, vP.z + SUN.z / SUN.y * d * .55); } if (dot(n, SUN) > 0.) { S = sunAt(sp); float cs = under ? mix(1., caus(flat1 ? vP.xz * 1.0 : vec2(uv.x, y * .8)), min(1., (WATER - y) * 3.)) : 1.; E += SUNC * S * sn * cs; }
  float sf = shaft(vP); if (sf > .01) E += vec3(1.05, 1.08, .98) * sf * (n.y > .5 ? .72 : (n.y < -.5 ? .10 : (y > CEIL ? .55 : .34)));
  float sl = slant(under ? vP.xz : vP.xz + n.xz * .16, max(y, 0.)); if (sl > .01) { if (!flat1) sl *= smoothstep(.06, .14, texture2D(uLM, (vP.xz + n.xz * .16 + uBase) / SPAN).a); float face = flat1 ? (n.y > 0. ? .20 : .10) : smoothstep(.05, .55, dot(N.xz, l.yz) / max(.25, length(l.yz))); E += WINC * sl * face * (under ? .6 * caus(vP.xz * .9) : 1.); }
  if (under) E += vec3(.55, .75, .66) * L * (caus(flat1 ? vP.xz * .8 : vec2(uv.x, y)) - .8) * .22; else if (!flat1 || n.y < 0.) { E += glint(vP, N); }
  vec3 c = col * E; if (!under) { float fr = .040 + .62 * pow(1. - abs(dot(V, N)), 5.); vec3 r = reflect(V, N); vec3 env = LAMP * L * mix(vec3(.30, .28, .20), vec3(.72, .70, .62), smoothstep(-.3, .5, r.y)); if (flat1 && n.y > 0.) { float t = (CEIL - y) / max(r.y, .05); vec2 hp = vP.xz + r.xz * t; if (t < 26.) { vec4 z = plan(hp); env = mix(env, vec3(1.45, 1.48, 1.5), z.g * gOut); } }
    c += env * fr * (1. - g * .85) * ao; float sg = pow(max(0., dot(r, SUN)), 160.); c += SUNC * S * sg * 1.5 * (1. - g); }
  c = sunk(c, y, V, L, vP.xz, S * .5); c += col * torch(vP, N); gl_FragColor = vec4(grain(finish(c, vD, vP, L), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}` });
export const poolCeil = t => make({ u: u(t), fs: 'uniform sampler2D tM;' + POOLF + /* glsl */`
void main() { for (int i = 0; i < 2; i++) if (distance(vP.xz, uHole[i].xy) < uHole[i].z) discard; vec4 l = lightAt(vP.xz); vec4 s = plan(vP.xz); vec3 m = texture2D(tM, vL.xz / 9.).rgb, V = normalize(vP - cameraPosition); vec2 q = vL.xz / .1; float fw = max(fwidth(q.x), fwidth(q.y)), away = smoothstep(.25, 1.1, fw), h = mix(hash12(floor(q)), .5, away), g = max(ln(q.x, .075), ln(q.y, .075)); vec3 col = glaze(vP.xz) * (.94 + .12 * h) * (.90 + .16 * m.g); col = mix(col, vec3(.42, .395, .32), g * .75); col = mix(col, col * vec3(.80, .74, .56), smoothstep(.6, .95, m.b) * .5);
  float ao = 1. - min(.5, s.b < .55 ? s.b * .9 : .1), L = soft(l.x); vec3 E = LAMP * (L * .74 + s.g * .16) * ao; E += vec3(1.0, .82, .56) * plan(vP.xz + SUN.xz * (CEIL / SUN.y)).g * .20 * gOut * ao; E += glint(vP - vec3(0., .01, 0.), vec3(0., -1., 0.)); E += vec3(.60, .85, .74) * L * max(0., caus(vL.xz * .45) - .7) * .05; vec3 c = col * E; float fr = .03 + .4 * pow(1. - abs(V.y), 5.); c += LAMP * L * vec3(.5, .52, .46) * fr * (1. - g); c += col * torch(vP, vec3(0., -1., 0.)); gl_FragColor = vec4(grain(finish(c, vD, vP, L), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}` });
export const waterMat = t => make({ u: u(t), fs: 'uniform sampler2D tM;' + POOLF + /* glsl */`
void main() { vec4 l = lightAt(vP.xz); float L = soft(l.x); vec3 V = normalize(vP - cameraPosition); float near = 1. / (1. + vD * .10); vec2 r = rip(vP.xz);
  if (cameraPosition.y < WATER) { vec3 N = normalize(vec3(r.x * .5, 1., r.y * .5)); float cs = abs(dot(V, N)), look = smoothstep(.62, .74, cs); vec3 o = refract(V, -N, 1.33); vec3 out1 = dot(o, o) > .1 ? room(vP + vec3(0., .02, 0.), normalize(o + vec3(0., .02, 0.))) : vec3(0.); vec3 c = mix(vec3(.02, .30, .26) * (L + .15), out1, look); gl_FragColor = vec4(finish(c, vD, vP, L), 1.); }
  else { vec3 N = normalize(vec3(r.x * .15 * near, 1., r.y * .15 * near)); float cs = max(0., dot(-V, N)), fr = .022 + .978 * pow(1. - cs, 5.); fr = min(1., fr * 1.5 + .015); vec3 R = reflect(V, N); vec3 e = room(vP + vec3(0., .01, 0.), R); float s = sunQuick(vP), sg = pow(max(0., dot(R, SUN)), 420.) * s; e += SUNC * sg * 5.; gl_FragColor = vec4(grain(finish(e, vD, vP, L), gl_FragCoord.xy), clamp(fr + sg, 0., 1.)); }
  #include <colorspace_fragment>
}`, m: { transparent: true, side: T.DoubleSide, depthWrite: false } });
export const SKY = 5.4; export const skyMat = t => make({ vs: /* glsl */`attribute vec4 lamp; attribute vec2 st; varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vD; varying float vK; varying vec2 vS; uniform float uCeil;
void main() { vec3 p = vec3(lamp.x, uCeil - .004, lamp.z) + vec3(position.x, 0., position.z) * ${(SKY + .12).toFixed(2)}; vS = st; vL = position * ${(SKY + .12).toFixed(2)}; vN = vec3(0., -1., 0.); vK = lamp.w; vP = (modelMatrix * vec4(p, 1.)).xyz; vec4 mv = modelViewMatrix * vec4(p, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,
  u: u(t), fs: 'uniform sampler2D tM; varying vec2 vS;' + POOLF + /* glsl */`
void main() { vec4 l = lightAt(vP.xz); vec3 V = normalize(vP - cameraPosition); const float W = ${(SKY / 2).toFixed(2)}, D = .60; vec2 a = abs(vL.xz); float up = max(.02, V.y); vec3 c; vec3 tile = glaze(vP.xz);
  if (max(a.x, a.y) > W) c = vec3(.62, .60, .54) * (.25 + soft(l.x) * .6);                                      // the frame
  else { vec2 dir = V.xz / up, k = (W - vL.xz * sign(dir)) / max(abs(dir), 1e-4); float t = min(k.x, k.y);
    if (t < D) { vec2 h = vL.xz + dir * t; bool sx = k.x < k.y; vec3 n = sx ? vec3(-sign(dir.x), 0., 0.) : vec3(0., 0., -sign(dir.y)); float tt = (D - t) / SUN.y; vec2 e = h + SUN.xz * tt; float s = smoothstep(W + .25, W - .45, max(abs(e.x), abs(e.y))) * max(0., dot(n, SUN)); vec2 p = vec2(sx ? h.y : h.x, t) / .1; c = tile * (1. - .4 * max(ln(p.x, .07), ln(p.y, .07))) * (vec3(.62, .74, .88) * mix(.55, 1.25, t / D) + SUNC * s); }
    else { c = skyc(vP.xz + dir * 7.); vec2 b = abs(fract((vL.xz + dir * D) / (W * 2. / 4.) + .5) - .5); float fr = smoothstep(.016, .026, min(b.x, b.y)); c = mix(vec3(.80, .79, .74) * .62, c * .92, fr); }           // glass in a thin frame
  } c *= mix(.12, 1., gOut); gl_FragColor = vec4(grain(finish(c, vD * .6, vP, 1.), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}`, m: { side: T.DoubleSide } });
