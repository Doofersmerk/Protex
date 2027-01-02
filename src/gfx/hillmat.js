// The look of Level 94: a sky with a sun that moves, grass on hills, painted boards, and the air between them.
import * as T from 'three'; import { make } from './materials.js'; import { HILZ } from '../config.js';
// how a place outside is lit: light from the sun or the moon, light from the whole sky, warm light from lamps
const LIT = /* glsl */`
vec3 hill(vec3 col, vec3 n, vec3 p, float near, out float L, out float sunny) {
  vec4 m = near > .5 ? texture2D(uLM, (p.xz + n.xz * .22 + uBase) / SPAN) : vec4(.7072, .5, .5, 0.); float s = m.r * m.r * 2., f = m.a * m.a * 2. * uDay.y; sunny = smoothstep(.40, .70, s);
  vec3 amb = mix(uSkyB, uSkyA, .5 + .5 * n.y) * (.46 + .36 * n.y) + uSunC * .05; float nl = max(0., dot(n, uSun)); vec3 o = (amb * s * mix(1.5, 1., sunny) + uSunC * nl * sunny) * uDay.x + vec3(1.05, .66, .33) * f * (.62 + .30 * n.y) + vec3(.0016, .0020, .0032); L = max(o.r, max(o.g, o.b)); return col * o; }
`;
export const skyMat9 = () => make({ vs: 'varying vec3 vP, vL, vN; varying float vD, vK; void main() { vL = position; vN = normal; vK = 0.; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vD = 1.; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_Position.z = gl_Position.w * .99999; }', fs: /* glsl */`uniform sampler2D tM; uniform float uHour;
void main() { vec3 d = normalize(vL); vec3 c = skyOf(d); float night = 1. - uDay.w, up = max(d.y, 0.);
  if (d.y > .0) { vec2 q = d.xz / (d.y + .18); float t = uTime * .0016; float a = texture2D(tM, q * .11 + t).g, b = texture2D(tM, q * vec2(.31, .62) - t * 1.7).r, e = texture2D(tM, q * .83 + .4).b; float e2 = texture2D(tM, q * 1.9 - .2).g, cl = smoothstep(.44, .86, a * .50 + b * .28 + e * .16 + e2 * .08) * smoothstep(.02, .30, d.y); cl *= cl * (3. - 2. * cl); vec3 w = mix(uSkyB * 1.05, vec3(1.0, .99, .96) * max(uSunC.r, .30 * uSkyB.b + .02), .62); w += uSunC * pow(max(0., dot(d, uSun)), 10.) * .8 * uDay.x; c = mix(c, w, cl * .80); // torn, thin cloud
    if (night > .02) { vec3 g = floor(d * 170.), r = fract(d * 170.) - .5; float h = hash12(g.xy + g.z * 17.3), s = step(.9972, h) * smoothstep(.30, .05, length(r)) * (.35 + .65 * hash12(g.yz)) * (.75 + .25 * sin(uTime * (1. + 3. * h) + h * 90.)); c += vec3(.75, .82, 1.) * s * night * (1. - cl) * smoothstep(.03, .25, d.y) * .9; } }
  float sd = dot(d, uSun); c += uSunC * (smoothstep(.99935, .99975, sd) * 7. * uDay.w + smoothstep(.9990, .9993, sd) * night * 2.4 * (.75 + .25 * texture2D(tM, d.xy * 9.).g)) * smoothstep(-.02, .03, d.y);
  c *= uGrade.x * 1.22; c = c * (1. + c * .09) / (1. + c * .55); float y = dot(c, vec3(.3, .59, .11)); c = mix(vec3(y), c, 1.12 * uGrade.z * (1. - .55 * uMind)); c = max(mix(vec3(.18), c, uGrade.y), 0.); if (uFilm.x > .5) c = film(c, cameraPosition + d * 90.); gl_FragColor = vec4(grain(c, gl_FragCoord.xy), 1.); void0(up);
  #include <colorspace_fragment>
}`.replace('void0(up);', '').replace(', up = max(d.y, 0.)', ''), m: { side: T.BackSide, depthWrite: false }, u: {} });
// grass and roads. rd: how far it is to the middle of the two nearest roads, each way
export const groundMat = (tex, near) => make({ vs: 'attribute vec2 rd; varying vec2 vR; varying vec3 vP, vL, vN; varying float vD, vK; void main() { vL = position; vN = normal; vK = 0.; vR = rd; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }', fs: /* glsl */`varying vec2 vR; uniform sampler2D tM;${LIT}
void main() { vec3 n = normalize(vN); vec2 p = vP.xz; float dist = length(vP - cameraPosition), d = min(abs(vR.x), abs(vR.y)); vec3 m0 = texture2D(tM, p * .021).rgb, m1 = texture2D(tM, p * .17 + .3).rgb, m2 = texture2D(tM, p * 1.37).rgb; float fine = smoothstep(26., 4., dist);
  // mown in bands that follow the hill
  float h = vP.y * 1.18 + (m0.g - .5) * .55 + (m1.r - .5) * .05, w = fwidth(h), band = mix(smoothstep(.5 - .18 - w, .5 + .18 + w, abs(fract(h) - .5) * 2.), .5, smoothstep(.25, .9, w)); vec3 g = mix(vec3(.080, .165, .020), vec3(.130, .245, .032), band); g = mix(g, vec3(.200, .255, .050), smoothstep(.50, .78, m0.r * .6 + m1.b * .4) * .45); g *= .86 + .28 * m1.g; g *= mix(1., .58 + .84 * m2.g, .35 + .65 * fine);
  vec3 N = normalize(n + vec3(m2.r - .5, 0., m2.b - .5) * .35 * fine); vec3 c = g;
  #ifdef NEAR
  vec4 k = texture2D(uSM, (p + uBase) / SPAN); vec3 dirt = mix(vec3(.300, .225, .130), vec3(.400, .310, .195), m1.g) * (.72 + .5 * m2.g); float pw = smoothstep(.30, .62, k.b + (m2.r - .5) * .5); c = mix(c, dirt, pw); c = mix(c, dirt * .62, k.a * .75 * smoothstep(.3, .6, m2.g + .25)); N = normalize(mix(N, n, max(pw, .4)));
  #endif
  // the road: old asphalt, sand washed over its edges
  float e = d + (m1.r - .5) * .55 + (m2.g - .5) * .16, rd = smoothstep(2.82, 2.60, e), sh = smoothstep(3.45, 2.75, e + (m1.b - .5) * .5); vec3 sand = vec3(.400, .330, .225) * (.78 + .4 * m2.g); c = mix(c, sand, sh); vec3 as = vec3(.205, .190, .175) * (.70 + .36 * m1.g + .30 * m2.g * (.4 + .6 * fine)); as = mix(as, as * 1.25, smoothstep(.9, 0., abs(abs(d) - 1.15))); as *= 1. - .30 * smoothstep(.016, .0, abs(texture2D(tM, p * .021 + .7).g - .46)) * fine; c = mix(c, as, rd); N = mix(N, n, rd);
  #ifdef NEAR
  float ne = 1.;
  #else
  float ne = 0.;
  #endif
  float L, s; vec3 o = hill(c, normalize(N), vP, ne, L, s); vec3 V = normalize(vP - cameraPosition); o += uSunC * uDay.x * s * (1. - sh) * vec3(.17, .23, .04) * pow(max(0., dot(V, uSun)), 3.) * (.4 + .6 * band); // light through the blades when one looks into the sun
  o += c * torch(vP, N); gl_FragColor = vec4(grain(finish(o, dist, vP, L), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}`, d: near ? { NEAR: 1 } : {}, u: { tM: { value: tex.macro } } });
// houses, fences, trees: the kind says what it is made of (K in world/hillgeo.js)
export const stuffMat = (tex, near) => make({ fs: /* glsl */`uniform sampler2D tM; uniform float uLife;${LIT}
vec3 tone(float t) { return t < .5 ? vec3(.80, .70, .50) : t < 1.5 ? vec3(.84, .80, .70) : t < 2.5 ? vec3(.62, .68, .66) : t < 3.5 ? vec3(.80, .62, .48) : vec3(.72, .74, .58); }
void main() { vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; float k = floor(vK + .01), t = floor((vK - k) * 8. + .5), dist = length(vP - cameraPosition), fine = smoothstep(30., 6., dist), rough = .8; vec3 a = abs(n); vec2 uv = a.y > .6 ? vP.xz : (a.x > a.z ? vP.zy : vP.xy); vec3 m1 = texture2D(tM, uv * .23).rgb, m2 = texture2D(tM, uv * 1.9 + .2).rgb, c = vec3(.5), N = n, em = vec3(0.);
  if (k < .5) { float y = vP.y / .17, f = fract(y); c = tone(t) * (.86 + .22 * m1.g); c *= mix(1., .62 + .38 * smoothstep(.0, .13, f), fine * .8 + .2 * step(dist, 60.)); c *= .93 + .12 * hash12(vec2(floor(y), floor(uv.x / 2.4 + hash12(vec2(floor(y), 3.))))); float pe = smoothstep(.62, .80, m1.r * .55 + m2.b * .55); c = mix(c, vec3(.34, .29, .23) * (.7 + .6 * m2.g), pe * .8 * fine); N = normalize(n + vec3(0., -.25, 0.) * smoothstep(.2, .0, f) * fine); }   // boards, painted once
  else if (k < 1.5) { c = vec3(.86, .84, .78) * (.86 + .2 * m1.g); c = mix(c, vec3(.42, .36, .28), smoothstep(.66, .82, m2.b * .5 + m1.r * .5) * .7 * fine); rough = .55; }
  else if (k < 2.5) { vec2 q = vec2((a.x > .05 ? vP.z : vP.x) / .30, vP.y / .165); vec3 h3 = vec3(0.); float r = floor(q.y); q.x += r * .5; vec2 f = fract(q); float h = hash12(vec2(floor(q.x), r)); vec3 b = t < .5 ? vec3(.300, .120, .085) : t < 1.5 ? vec3(.235, .150, .105) : vec3(.190, .165, .150); c = b * (.72 + .6 * h * fine + .30 * m1.g) * mix(1., (.55 + .45 * smoothstep(0., .22, f.y)) * (.70 + .30 * smoothstep(.0, .07, f.x)), fine * .9 + .1); rough = .9; h3 *= 0.; }
  else if (k < 4.5) { float b = (a.y > .6 ? vP.x : uv.x) / .14, h = hash12(vec2(floor(b), 7.)); c = mix(vec3(.30, .185, .095), vec3(.40, .26, .14), h) * (.72 + .5 * texture2D(tM, vec2(vP.x * 3.1, vP.z * .5) + h).g) * (.62 + .38 * smoothstep(0., .05, fract(b))); rough = .42; }
  else if (k < 5.5) { vec3 b = t < .5 ? vec3(.62, .60, .44) : t < 1.5 ? vec3(.60, .52, .47) : t < 2.5 ? vec3(.46, .55, .53) : t < 3.5 ? vec3(.66, .58, .40) : vec3(.55, .52, .58); float s = smoothstep(.30, .36, abs(fract(uv.x / .24) - .5)); vec2 q = vec2(fract(uv.x / .24) - .5, fract(uv.y / .30 + floor(uv.x / .24) * .5) - .5); float fl = smoothstep(.13, .09, length(q * vec2(1., 1.25))) * fine; c = b * (.90 + .10 * s) * (.84 + .28 * m1.g); c = mix(c, b * vec3(.66, .58, .52), fl * .7); c = mix(c, c * vec3(.62, .52, .38), smoothstep(.58, .76, m1.b) * .6); }   // wallpaper with small flowers
  else if (k < 6.5) { c = vec3(.80, .78, .71) * (.85 + .22 * m1.g); c = mix(c, vec3(.52, .42, .26), smoothstep(.63, .78, m1.r) * .55); }
  else if (k < 7.5) { c = (t < .5 ? vec3(.40, .065, .050) : t < 1.5 ? vec3(.10, .17, .20) : t < 2.5 ? vec3(.86, .84, .78) : vec3(.15, .20, .12)) * (.8 + .3 * m1.g); rough = .4; }
  else if (k < 8.5) c = vec3(.40, .385, .355) * (.62 + .5 * m1.g + .28 * m2.g);
  else if (k < 9.5) { c = vec3(.84, .83, .79) * (.78 + .28 * m1.g); if (t > 3.5) { float r = fract((a.x > a.z ? vP.z : vP.x) / .144); if (dist < 190. && r > mix(.56, .80, smoothstep(40., 150., dist)) && abs(fract((vP.y) * .0) - 0.) < 1.) { if (dist < 110.) discard; } } else { c = mix(c, vec3(.36, .31, .25) * (.7 + .5 * m2.g), smoothstep(.55, .74, m2.b * .55 + m1.r * .5) * .8 * fine); } }
  else if (k < 10.5) c = vec3(.20, .145, .095) * (.55 + .9 * texture2D(tM, uv * vec2(3.3, .7)).g);
  else if (k < 11.5) { vec3 q3 = a * a; vec3 l1 = texture2D(tM, vP.zy * .62).rgb * q3.x + texture2D(tM, vP.xz * .62).rgb * q3.y + texture2D(tM, vP.xy * .62).rgb * q3.z, l2 = texture2D(tM, vP.zy * 2.3).rgb * q3.x + texture2D(tM, vP.xz * 2.3).rgb * q3.y + texture2D(tM, vP.xy * 2.3).rgb * q3.z; float s = l1.g * .62 + l2.r * .38; c = mix(vec3(.022, .060, .010), t > .5 && t < 1.5 ? vec3(.120, .200, .030) : vec3(.100, .215, .030), smoothstep(.34, .64, s)); N = normalize(n + (l1 - .5) * 1.7 + (l2 - .5) * 1.1 * fine); c *= .50 + .62 * smoothstep(-.9, .5, n.y); em = uSunC * uDay.x * vec3(.10, .15, .02) * pow(max(0., dot(normalize(vP - cameraPosition), uSun)), 4.) * smoothstep(.45, .65, s); }
  else if (k < 12.5) { c = vec3(.72, .76, .80) * (.82 + .25 * m1.g); c = mix(c, vec3(.33, .17, .08), smoothstep(.60, .78, m1.r * .7 + m2.b * .3) * .8); rough = .4; }
  else if (k < 13.5) { c = t > .5 ? vec3(.55, .03, .025) : vec3(.56, .035, .030); c *= .8 + .3 * m1.g; if (t > .5) { em = vec3(1.1, .05, .03) * (.25 + .75 * uDay.y) * .5; vec2 q = vec2(vP.z, vP.y); } rough = .35; }
  else if (k < 14.5) { c = vec3(.34, .36, .37) * (.7 + .5 * m1.g); rough = .45; }
  else if (k < 15.5) { c = vec3(.012, .013, .016); rough = .08; }
  else if (k < 16.5) { c = vec3(.70, .66, .55) * (.85 + .2 * m1.g); rough = .5; }
  else if (k < 17.5) { c = vec3(.45, .46, .47); rough = .25; }
  else if (k < 18.5) { c = vec3(.22, .30, .42) * (.75 + .4 * m1.g); rough = .35; }
  else if (k < 19.5) { c = vec3(.02); em = vec3(1.25, .74, .32) * uDay.y * (.8 + .2 * m1.g); rough = .1; }
  else if (k < 20.5) { c = (t < 2.5 ? vec3(.36, .30, .25) : vec3(.28, .31, .29)) * (.72 + .5 * texture2D(tM, vP.xz * 2.7).g); }
  else if (k < 21.5) c = vec3(.030, .026, .022) * (.7 + .6 * m1.g); else { c = vec3(.80, .80, .76) * (.9 + .12 * m1.g); rough = .3; }
  #ifdef NEAR
  float ne = 1.;
  #else
  float ne = 0.;
  #endif
  float L, s; vec3 o = hill(c, N, vP, ne, L, s); vec3 V = normalize(vP - cameraPosition), R = reflect(V, N); float fr = .03 + .5 * pow(1. - max(0., -dot(V, N)), 5.); o += (s * skyOf(normalize(vec3(R.x, abs(R.y) + .02, R.z))) * .8 + uSunC * uDay.x * s * pow(max(0., dot(R, uSun)), 40.) * 2.) * fr * (1. - rough) * 1.3; o += em; o += c * torch(vP, N); gl_FragColor = vec4(grain(finish(o, dist, vP, max(L, dot(em, vec3(.3)))), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}`, d: near ? { NEAR: 1 } : {}, m: { side: near ? T.DoubleSide : T.FrontSide }, u: { tM: { value: tex.macro } } });
// panes: dark from outside by day, and at night one sees in where somebody left a lamp on
export const paneMat = tex => make({ fs: /* glsl */`uniform sampler2D tM;${LIT}
void main() { vec3 n = normalize(vN), V = normalize(vP - cameraPosition); bool outer = dot(V, n) < 0.; if (!outer) n = -n; float dist = length(vP - cameraPosition), fr = pow(1. - max(0., -dot(V, n)), 4.), m = texture2D(tM, vec2(vP.x + vP.z, vP.y) * .9).g; vec3 R = reflect(V, n), sky = skyOf(normalize(vec3(R.x, abs(R.y) + .01, R.z))) * uDay.x; float al; vec3 c; if (outer) { al = mix(.42 + .30 * uDay.w, 1., smoothstep(14., 42., dist)); al = max(al, fr); c = vec3(.010, .011, .014) + sky * (.07 + .6 * fr) * (.8 + .4 * m); if (vK > .5) { float g = uDay.y; c += vec3(1.15, .68, .30) * g * (.30 + .55 * smoothstep(10., 42., dist)); al = mix(al, max(.30, al), g); } } else { al = .07 + .35 * fr; c = sky * .25; } c += vec3(.02) * torch(vP, n); gl_FragColor = vec4(grain(finish(c, dist, vP, max(c.r, .02)), gl_FragCoord.xy), al);
  #include <colorspace_fragment>
}`, m: { transparent: true, depthWrite: false, side: T.DoubleSide }, u: { tM: { value: tex.macro } } });
// grass one walks through. at: where a tuft stands and how it differs
export const bladeMat = tex => make({ vs: /* glsl */`attribute vec4 at; attribute float turn; uniform float uTime9; uniform vec3 uEye9; uniform sampler2D tM9; varying vec3 vP, vL, vN; varying float vD, vK, vT; varying vec3 vC; void main() { float s = .62 + .75 * fract(at.w * 7.31), c = cos(turn), q = sin(turn); vec3 p = position * vec3(1., s, 1.); p.xz = vec2(c * p.x + q * p.z, c * p.z - q * p.x); vec4 g = modelMatrix * vec4(at.xyz, 1.); float d = distance(g.xz, uEye9.xz), k = smoothstep(9.2, 6.4, d); p *= k; float b = position.y * position.y * 22.; p.x += (sin(uTime9 * 1.7 + g.x * .7 + g.z * .4) * .035 + sin(uTime9 * 4.1 + at.w * 40.) * .012) * b; p.z += cos(uTime9 * 1.3 + g.z * .6) * .022 * b; vec2 e = g.xz - uEye9.xz; float el = max(length(e), .01); p.xz += e / el * smoothstep(.55, .1, el) * b * .25; vec3 o = at.xyz + p; vL = position; vT = clamp(position.y / .17, 0., 1.); vN = normalize(vec3(0., 1., 0.)); vK = at.w; vec4 w = modelMatrix * vec4(o, 1.); vP = w.xyz; vec3 m0 = texture2D(tM9, g.xz * .021).rgb; vC = vec3(fract(at.w * 3.7), m0.r, 0.); vec4 mv = modelViewMatrix * vec4(o, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`, fs: /* glsl */`varying float vT; varying vec3 vC;${LIT}
void main() { vec3 n = vec3(0., 1., 0.); vec3 c = mix(vec3(.050, .110, .012), mix(vec3(.170, .320, .045), vec3(.290, .340, .075), vC.y * vC.x), vT) * (.8 + .4 * vC.x); float L, s; vec3 o = hill(c, n, vP, 1., L, s); vec3 V = normalize(vP - cameraPosition); o += uSunC * uDay.x * s * vec3(.26, .34, .06) * vT * pow(max(0., dot(V, uSun)), 3.); o += c * torch(vP, n); gl_FragColor = vec4(finish(o, vD, vP, L), 1.);
  #include <colorspace_fragment>
}`, u: { uTime9: { value: 0 }, uEye9: { value: new T.Vector3() }, tM9: { value: tex.macro } }, m: { side: T.DoubleSide } });
void HILZ;
