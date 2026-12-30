// The look of Level 37: glazed tile, warm water, light that wanders over everything, and windows in the ceiling with a sky behind them that has never been outside.
import * as T from 'three'; import { make } from './materials.js'; import { WATER } from '../world/pool.js';
// one small picture made at the start: caustics, clouds, and the slope of the ripples in two channels. It repeats without a seam
let WT = null; export function waterTex() {
  if (WT) return WT; const N = 256, D = new Uint8Array(N * N * 4), R = (s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; })(4711), pts = [...Array(26)].map(() => [R() * N, R() * N]), wr = d => { d = Math.abs(d); return Math.min(d, N - d); };
  const val = (n, s) => { const G = [...Array(n * n)].map(() => R()); return (x, y) => { const u = x / N * n, v = y / N * n, i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g), q = (p, r) => G[((r % n + n) % n) * n + (p % n + n) % n]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; }; }, oc = [4, 8, 16, 32, 64].map(n => val(n)), wv = [6, 11, 19].map(n => val(n)), hh = new Float32Array(N * N), cl = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let a = 1e9, b = 1e9; const wx = x + 9 * Math.sin(y / N * 6.283 * 2) + 5 * Math.sin(x / N * 6.283 * 3), wy = y + 9 * Math.sin(x / N * 6.283 * 2 + 1); for (const p of pts) { const d = Math.hypot(wr(((wx - p[0]) % N + N) % N), wr(((wy - p[1]) % N + N) % N)); if (d < a) { b = a; a = d; } else if (d < b) b = d; } const i = y * N + x; D[i * 4] = Math.round(255 * Math.pow(Math.max(0, 1 - (b - a) / 15), 2.4)); let c = 0, k = .5; for (const f of oc) { c += f(x, y) * k; k *= .5; } cl[i] = c; hh[i] = wv[0](x, y) * .6 + wv[1](x, y) * .3 + wv[2](x, y) * .12; }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, q = (a, b) => hh[((b + N) % N) * N + (a + N) % N]; D[i * 4 + 1] = Math.round(255 * Math.min(1, Math.max(0, (cl[i] - .30) / .42))); D[i * 4 + 2] = Math.round(127.5 + 127.5 * Math.max(-1, Math.min(1, (q(x + 1, y) - q(x - 1, y)) * 9))); D[i * 4 + 3] = Math.round(127.5 + 127.5 * Math.max(-1, Math.min(1, (q(x, y + 1) - q(x, y - 1)) * 9))); }
  WT = new T.DataTexture(D, N, N, T.RGBAFormat); WT.wrapS = WT.wrapT = T.RepeatWrapping; WT.magFilter = T.LinearFilter; WT.minFilter = T.LinearMipmapLinearFilter; WT.generateMipmaps = true; WT.anisotropy = 4; WT.needsUpdate = true; return WT;
}
export const POOLF = /* glsl */`uniform sampler2D tW; const float WATER = ${WATER.toFixed(3)};
float ln(float x, float w) { float f = max(fwidth(x), .002), a = x - f * .5, b = x + f * .5; return clamp((floor(b) * w + min(fract(b), w) - floor(a) * w - min(fract(a), w)) / f, 0., 1.); }
float caus(vec2 p) { return min(texture2D(tW, p * .21 + uTime * vec2(.011, .016)).r, texture2D(tW, p.yx * .17 + .37 - uTime * vec2(.014, -.008)).r); }
float soft(float L) { return .40 * gOut + L * .92; }                 // so much white tile: light gets everywhere
vec4 hall(vec2 p) { vec2 c = mod(floor((p - .3) / 16.), 61.); return vec4(hash12(c + 7.), hash12(c + 19.3), hash12(c + 41.7), hash12(c + 3.1)); }
vec3 pastel(float h) { return h < .24 ? vec3(.38, .80, .84) : (h < .46 ? vec3(.98, .50, .62) : (h < .64 ? vec3(.46, .84, .58) : (h < .82 ? vec3(.62, .52, .95) : vec3(.98, .82, .38)))); }
vec3 sunk(vec3 c, float y, vec3 V, float L, vec2 p) { if (y > WATER) return c; float d = WATER - y, way = d * (1. + 1. / max(.22, abs(V.y))); if (cameraPosition.y < WATER) way = d * .6 + vD * .55; c *= 1. + caus(p) * 1.9 * smoothstep(0., .25, d); c *= exp(-way * vec3(.50, .085, .075)); return mix(c, vec3(.13, .60, .62) * L, 1. - exp(-way * .20)); }
`;
const u = t => ({ tW: { value: waterTex() }, tM: { value: t.macro } });
export const tileMat = t => make({ m: { side: T.DoubleSide }, u: u(t), fs: 'uniform sampler2D tM;' + POOLF + /* glsl */`
void main() {
  vec3 n = normalize(vN); float y = vP.y; bool flat1 = abs(n.y) > .5; float along = abs(n.x) > .5 ? vL.z * -sign(n.x) : vL.x * sign(n.z); vec2 uv = flat1 ? vL.xz : vec2(along, y); vec4 l = lightAt(vP.xz + n.xz * .1); vec4 H4 = hall(vP.xz + n.xz * .4); float L = soft(l.x); vec3 T1 = pastel(H4.x), V = normalize(vP - cameraPosition); bool basin = vK > 8.5;
  float s = basin ? .1 : .2; vec2 q = uv / s, id = floor(q + .0001); float far = smoothstep(.25, 1.1, max(fwidth(q.x), fwidth(q.y))), h = mix(hash12(id + floor(vK) * 3.), .5, far), g = max(ln(q.x + .5 * (basin ? .07 : .035), basin ? .07 : .035), ln(q.y + .5 * (basin ? .07 : .035), basin ? .07 : .035)); vec3 m = texture2D(tM, uv / 9. + H4.xy).rgb;
  vec3 col = mix(vec3(.90, .905, .885), T1, .07);
  if (basin) { col = mix(vec3(.40, .74, .78), vec3(.62, .88, .88), h); if (H4.y > .72) col = mix(col, T1 * (.8 + .3 * h), .6); }
  else if (vK > 7.5) { float ch = mix(mod(id.x + id.y, 2.), .5, far); if (H4.z < .30) col = mix(col, T1, ch * .62); else if (H4.z < .42) { vec2 b = floor(uv / .8); col = mix(col, T1, mix(mod(b.x + b.y, 2.), .5, far * .3) * .5); } }
  else if (flat1) col *= .96;
  else { float r = id.y; if (H4.y < .34) { float b = step(5.5, r) * step(r, 6.5) + step(18.5, r); col = mix(col, T1, b * .72); } else if (H4.y < .62) col = mix(col, T1, step(r, 5.5) * .55 + .72 * step(5.5, r) * step(r, 6.5)); else if (H4.y < .80) col = mix(col, T1, .50); else { float ch = mix(mod(id.x + r, 2.), .5, far); col = mix(col, T1, step(4.5, r) * step(r, 6.5) * ch * .7); } }
  col *= .955 + .09 * h; col *= .93 + .12 * m.g; col = mix(col, vec3(.50, .55, .54) * (.9 + .2 * m.b), g * (basin ? .55 : .62)); float old = smoothstep(.62, .85, m.r * .6 + m.b * .5) * smoothstep(1.1, 0., abs(y - .1)); col = mix(col, col * vec3(.84, .86, .72), old * .6);
  vec3 N = n; vec2 tilt = (vec2(h, fract(h * 17.3)) - .5) * .05 * (1. - far); if (flat1) N = normalize(n + vec3(tilt.x, 0., tilt.y)); else N = normalize(n + vec3(n.z * tilt.x, tilt.y, -n.x * tilt.x));
  float sh = L * (.60 + .55 * dot(N.xz, l.yz) + .30 * N.y); if (n.y < -.5) sh = L * .55; if (!flat1) { sh *= mix(1., .90, smoothstep(2.4, 4.05, y)) * (1. - .22 * exp(-abs(CEIL - y) / .20)); if (y > WATER) sh *= 1. - .20 * exp(-max(0., y) / .10); }
  float ca = caus(flat1 ? vL.xz : vec2(along, y * 1.3)); vec3 c = col * LAMP * sh * 1.42; if (!flat1 && y > WATER) c += LAMP * vec3(.75, 1., 1.) * L * ca * .16 * exp(-max(0., y) * .55); if (n.y < -.5) c += LAMP * vec3(.75, 1., 1.) * L * ca * .16;
  if (y > WATER) { float fr = .035 + .55 * pow(1. - abs(dot(V, N)), 5.); c += (mirror(vP, V, N, .22) * 1.3 + vec3(.50, .60, .62) * L * .55 * (1. - g)) * fr * (1. - g * .7); } c = sunk(c, y, V, L, flat1 ? vP.xz : vec2(along, y * 1.3)); c += col * torch(vP, N);
  gl_FragColor = vec4(grain(finish(c, vD, vP, L), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}` });
export const poolCeil = t => make({ u: u(t), fs: 'uniform sampler2D tM;' + POOLF + /* glsl */`
void main() { vec4 l = lightAt(vP.xz); vec2 s = lampAt(vP.xz); vec3 m = texture2D(tM, vL.xz / 12.).rgb, V = normalize(vP - cameraPosition); vec3 col = vec3(.86, .87, .86) * (.90 + .16 * m.g); vec2 q = vL.xz / 1.6; float g = max(ln(q.x + .004, .008), ln(q.y + .004, .008)); col *= 1. - g * .25; vec3 T1 = pastel(hall(vP.xz).x); col = mix(col, T1, .20);
  float L = soft(l.x); vec3 c = col * LAMP * (L * .80 + s.g * .35) * 1.25; c += LAMP * vec3(.70, 1., 1.) * L * caus(vL.xz * .7) * .16; c += col * torch(vP, vec3(0., -1., 0.)); gl_FragColor = vec4(grain(finish(c, vD, vP, l.x), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}` });
export const waterMat = t => make({ u: u(t), fs: 'uniform sampler2D tM;' + POOLF + /* glsl */`
void main() { vec4 l = lightAt(vP.xz); float L = soft(l.x); vec3 V = normalize(vP - cameraPosition); float near = exp(-vD * .07); vec2 r = (texture2D(tW, vL.xz * .11 + uTime * vec2(.010, .013)).ba - .5) + (texture2D(tW, vL.zx * .27 - uTime * vec2(.021, .012)).ba - .5) * .7; vec3 N = normalize(vec3(r.x * .42 * near, 1., r.y * .42 * near));
  if (cameraPosition.y < WATER) { float w = caus(vL.xz * .8 + r * .5); vec3 c = mix(vec3(.30, .78, .80), vec3(.95, 1., 1.), w * .8 + .1) * LAMP * L * (.7 + lampAt(vP.xz + V.xz * 3.).g); gl_FragColor = vec4(finish(c, vD, vP, L), mix(.55, .92, smoothstep(.75, .3, abs(V.y)))); }
  else { float cs = max(0., dot(-V, N)), fr = .025 + .90 * pow(1. - cs, 5.); vec3 sky = vec3(.66, .76, .78) * L * .92; vec3 R = mirror(vP, V, N, .12) * 1.8 + sky; float a = clamp(fr * 1.05 + .10, 0., 1.); vec3 body = vec3(.24, .72, .74) * LAMP * L * .9; float sp = pow(max(0., R.x - sky.x), 1.5); vec3 c = mix(body, R, clamp(fr / a, 0., 1.)); c += vec3(1.) * sp * .25; gl_FragColor = vec4(grain(finish(c, vD, vP, L), gl_FragCoord.xy), clamp(a + sp * .3, 0., .97)); }
  #include <colorspace_fragment>
}`, m: { transparent: true, side: T.DoubleSide, depthWrite: false } });
export const SKY = 2.8; export const skyMat = t => make({ vs: /* glsl */`attribute vec4 lamp; attribute vec2 st; varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vD; varying float vK; varying vec2 vS; uniform float uCeil;
void main() { vec3 p = vec3(lamp.x, uCeil - .004, lamp.z) + vec3(position.x, 0., position.z) * ${SKY.toFixed(1)}; vS = st; vL = position * ${SKY.toFixed(1)}; vN = vec3(0., -1., 0.); vK = lamp.w; vP = (modelMatrix * vec4(p, 1.)).xyz; vec4 mv = modelViewMatrix * vec4(p, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,
  u: u(t), fs: 'uniform sampler2D tM; varying vec2 vS;' + POOLF + /* glsl */`
void main() { vec4 l = lightAt(vP.xz); vec3 V = normalize(vP - cameraPosition); float W = ${(SKY / 2 - .10).toFixed(2)}, D = .38; vec2 a = abs(vL.xz); float up = max(.02, V.y); vec3 c; vec4 h = hall(vP.xz); bool night = vS.y < .5; float on = vS.x < .5 ? 0. : 1.;
  if (max(a.x, a.y) > W) c = vec3(.86, .88, .86) * (.35 + l.x * .8);                                      // the frame
  else { vec2 dir = V.xz / up, tx = (sign(dir) * W - vL.xz) / (abs(dir) + 1e-4) * sign(dir) * sign(dir + 1e-5); vec2 k = (W - vL.xz * sign(dir)) / max(abs(dir), 1e-4); float t = min(k.x, k.y);
    vec3 top = h.w < .45 ? vec3(.42, .68, .98) : (h.w < .72 ? vec3(.98, .62, .70) : vec3(.70, .62, .98)), low = h.w < .45 ? vec3(.86, .95, 1.) : (h.w < .72 ? vec3(1., .86, .66) : vec3(1., .80, .90)); if (night) { top = vec3(.05, .05, .16); low = vec3(.16, .11, .30); }
    if (t < D) { float f = t / D; c = vec3(.90, .91, .90) * mix(.55, 1.15, f) * mix(low, vec3(1.), .5); vec2 p = vec2((k.x < k.y ? vL.z + dir.y * t : vL.x + dir.x * t), t) / .2; c *= 1. - .3 * max(ln(p.x, .05), ln(p.y, .05)); if (night) c *= .22; }
    else { vec2 p = vP.xz + dir * 7.; float cl = texture2D(tW, p * .021 + uTime * .0011).g, c2 = texture2D(tW, p * .047 - uTime * .0007 + .4).g, d = smoothstep(.50, .74, cl * .7 + c2 * .36), sd = texture2D(tW, (p + vec2(1.1, .7)) * .021 + uTime * .0011).g; c = mix(mix(top, low, smoothstep(.2, .8, texture2D(tW, p * .006).g)), mix(vec3(1.), low * .86, smoothstep(.45, .8, sd) * .8), d * (night ? .25 : 1.)); if (night) { vec2 q = p * 3.; float s = hash12(floor(q)); c += vec3(1., .96, .86) * step(.985, s) * smoothstep(.35, .05, length(fract(q) - .5)) * 1.6; } c *= 1.12; }
  } c *= mix(.12, 1., gOut) * mix(.35, 1., on); gl_FragColor = vec4(finish(c, vD * .45, vP, 1.), 1.);
  #include <colorspace_fragment>
}`, m: { side: T.DoubleSide } });
