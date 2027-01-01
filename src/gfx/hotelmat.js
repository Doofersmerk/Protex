// The look of Level 5: silk panels in cream walls, deep carpets, gilt, red marble, painted beams, and warm lamps with their star of shadows on the ceiling.
import * as T from 'three'; import { make } from './materials.js'; import { HOTH, HTALL } from '../config.js';
export const HOTEL_TEX = ['ho_hall_c', 'ho_lob_c', 'ho_room', 'ho_dam', 'ho_orn_c', 'ho_mar_c', 'ho_num'];
const HEAD2 = (2.1 * HTALL).toFixed(3), TOP2 = HOTH.toFixed(3);
const COMMON = /* glsl */`uniform sampler2D tM, tD, tR;
const vec3 CREAM = vec3(.72, .60, .40), GILT = vec3(.62, .40, .13), SILK = vec3(.235, .013, .014), WOOD = vec3(.115, .048, .022);
float line(float d, float w) { return smoothstep(w, w * .35, abs(d)); }
// a moulding along the edge of a rectangle: d is how far inside; gives colour of the frame and a tilt
vec2 frame(vec2 p, vec2 h, out vec2 dir) { vec2 q = h - abs(p); float d = min(q.x, q.y); dir = q.x < q.y ? vec2(-sign(p.x), 0.) : vec2(0., -sign(p.y)); float t = d / .055; float on = step(0., d) * step(d, .055); float tilt = on * (t < .25 ? 1. : t < .5 ? -.35 : t < .75 ? .55 : -1.); return vec2(on, tilt); }
vec3 wood(vec2 u, float s) { vec3 a = texture2D(tM, u * vec2(.35, 3.1) + s).rgb, b = texture2D(tM, u * vec2(1.3, 11.) + s * 2.).rgb; return WOOD * (.55 + .9 * a.g) * (.8 + .45 * b.r) * (1. + .5 * sin(u.y * 60. + a.r * 14. + u.x * 2.) * .28); }
vec3 roomTone(float t) { return t < .5 ? vec3(.30, .085, .060) : (t < 1.5 ? vec3(.115, .165, .105) : (t < 2.5 ? vec3(.36, .27, .125) : vec3(.090, .125, .175))); }
vec3 roomGold(float t) { return t < .5 ? vec3(.44, .22, .11) : (t < 1.5 ? vec3(.27, .27, .13) : (t < 2.5 ? vec3(.50, .40, .22) : vec3(.24, .26, .25))); }
`;
const END = /* glsl */`
  float dirl = dot(N.xz, l.yz); float hi = smoothstep(3.0, 3.4, vP.y); L = mix(L, max(L, .50 * gOut), hi);
  float sh = L * (.62 + .55 * dirl + .30 * N.y + hi * .10); sh = max(sh, L * .20) * ao; vec3 V = normalize(vP - cameraPosition);
  vec3 c = col * LAMP * mix(vec3(1.), vec3(1.10, .88, .70), max(0., -n.y) + .35 * (1. - abs(n.y))) * sh * 1.50; float fr = pow(1. - abs(dot(V, N)), 4.);
  c = mix(c, c * .35 + col * LAMP * L * (.35 + 1.5 * pow(max(0., .5 + .5 * dot(reflect(V, N), normalize(vec3(l.y, .55, l.z)))), 6.)), metal); c += mirror(vP, V, N, rough) * (gloss * (.06 + .7 * fr)) * L; c += LAMP * L * fr * .05 * gloss; c += glow * uPow;
  c += (col + gloss * .04) * torch(vP, N); gl_FragColor = vec4(grain(finish(c, vD, vP, L), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}`;
// the walls of the plan. kind: 30 + what is in front of them; rooms 40 + their colour
export function hotelWall(t) {
  return make({ u: { tM: { value: t.macro }, tD: { value: t.ho_dam }, tR: { value: t.ho_orn_c }, tW: { value: t.wall_c }, tA: { value: t.ho_mar_c } }, fs: COMMON + /* glsl */`uniform sampler2D tW, tA;
void main() {
  vec3 n = normalize(vN), N = n; vec3 tg = vec3(n.z, 0., -n.x); bool zx = abs(n.x) > .5; float al = zx ? vL.z : vL.x, y = vP.y; vec4 l = lightAt(vP.xz + n.xz * .12); float L = l.x, rough = .7, gloss = .12, metal = 0., ao = 1.; vec3 col, glow = vec3(0.); vec3 m = texture2D(tM, vec2(al * .11 + (zx ? .3 : 0.), y * .13)).rgb, m2 = texture2D(tM, vec2(al, y) * .55).rgb; float k = floor(vK + .5); float nx = zx ? -n.x : n.z; // reading direction
  ao = (1. - .34 * exp(-y / .13)) * (1. - .30 * exp(-abs(${TOP2} - y) / .16));
  if (k < 1.5 && k > .5) { col = CREAM * (.86 + .2 * m2.g); gloss = .25; }
  else if (k < 2.5 && k > 1.5) col = CREAM * .8;
  else if (k > 39.5) { // a guest room: wainscot, paper, picture rail
    float tn = k - 40.; vec3 A = roomTone(tn), G = roomGold(tn); if (y < .92) { float b = .92 - y; float p = mod(al + .1, .8) - .4; vec2 d; vec2 f = frame(vec2(p, y - .48), vec2(.32, .30), d); col = (tn > 1.5 && tn < 2.5 ? CREAM : wood(vec2(y * 2., al), .2) * 1.7) * (.9 + .15 * m2.g); N = normalize(n + (tg * d.x + vec3(0., d.y, 0.)) * f.y * .7); gloss = .3; rough = .4; if (b < .05) { col *= 1.25; N = normalize(n + vec3(0., b < .02 ? .8 : -.5, 0.)); } }
    else { vec3 dm = texture2D(tD, vec2(al, y) / 1.2).rgb; float v = dm.g; col = mix(A, G, v * .8) * (.82 + .36 * dm.b); float pw = abs(fract(al / .55) - .5); col *= 1. - .10 * smoothstep(.492, .5, pw); col = mix(col, col * vec3(.72, .62, .45), smoothstep(.55, .85, m.r * .7 + m.b * .5) * .6); gloss = v * .25; rough = .55; if (abs(y - 2.62) < .025) { col = CREAM * .95; N = normalize(n + vec3(0., (y - 2.62) * 30., 0.)); } if (y > 2.645) col = CREAM * .92; }
  } else if (k > 32.5 && k < 33.5) { // bath: white tiles, a black line, paint above
    if (y < 1.52) { vec2 g = vec2(al + step(.5, fract(y / .15)) * .075, y) / vec2(.15, .075); vec2 e = (.5 - abs(fract(g) - .5)) * vec2(.15, .075); float gr = smoothstep(.0022, .0010, min(e.x, e.y)); float h = hash12(floor(g) + 3.); col = vec3(.74, .72, .64) * (.90 + .12 * h); if (y > 1.44) col = vec3(.03, .035, .03); col = mix(col, vec3(.42, .38, .30), gr); rough = .12; gloss = 1.; N = normalize(n + (tg * (fract(h * 7.) - .5) + vec3(0., fract(h * 13.) - .5, 0.)) * .02); } else { col = vec3(.52, .56, .46) * (.84 + .25 * m.g); col = mix(col, col * vec3(.7, .6, .42), smoothstep(.6, .9, m.b + m2.r * .3) * .7); }
  } else if (k > 35.5 && k < 36.5) { col = texture2D(tW, vec2(al, y) / 1.2).rgb * (.85 + .3 * m.g); gloss = .0; }  // the way out: the old yellow paper
  else if (k > 33.5 && k < 34.5) { // lobby: stone below, blocks of pale stone above
    if (y < 1.05) { vec2 d; vec2 f = frame(vec2(mod(al + .8, 1.6) - .8, y - .56), vec2(.68, .34), d); col = texture2D(tA, vec2(al, y) * .55).rgb * (f.x > .5 ? vec3(.9, .8, .6) : vec3(.95)); if (f.x > .5) { col = GILT; metal = .8; } N = normalize(n + (tg * d.x + vec3(0., d.y, 0.)) * f.y * .6); gloss = .8; rough = .2; if (y > .98) { col = WOOD * 1.6; } }
    else { vec2 g = vec2(al + step(.5, fract(y / .84)) * .6, y) / vec2(1.2, .42); vec2 e = (.5 - abs(fract(g) - .5)) * vec2(1.2, .42); float h = hash12(floor(g)); col = vec3(.60, .49, .31) * (.84 + .2 * h) * (.78 + .4 * m2.g); float j = smoothstep(.010, .003, min(e.x, e.y)); col *= 1. - .45 * j; }
  } else if (k > 34.5 && k < 35.5) { // the ballroom: ivory, sage panels, much gold
    float p = mod(al + 1.2, 2.4) - 1.2; vec2 d, d2; vec2 f = frame(vec2(p, y - 1.92), vec2(.86, .92), d), g = frame(vec2(p, y - .52), vec2(.86, .30), d2); col = vec3(.70, .62, .46) * (.88 + .18 * m2.g); vec3 dm = texture2D(tD, vec2(p, y) / 1.3 + .5).rgb; if (abs(p) < .80 && abs(y - 1.92) < .86) { col = mix(vec3(.20, .27, .20), vec3(.30, .36, .25), dm.r) * (.8 + .4 * dm.b); gloss = .2 + dm.r * .3; } if (f.x + g.x > .5) { col = GILT * 1.15; metal = 1.; N = normalize(n + (tg * (f.x > .5 ? d.x : d2.x) + vec3(0., f.x > .5 ? d.y : d2.y, 0.)) * (f.y + g.y) * .8); gloss = .6; } if (abs(y - .92) < .03) { col = GILT; metal = 1.; }
  } else if (k > 37.5 && k < 38.5) { // inside a lift: walnut and gilt
    float p = mod(al + .1, .8) - .4; vec2 d; vec2 f = frame(vec2(p, y - 1.25), vec2(.34, 1.05), d); col = wood(vec2(y, al), .6) * 2.0; N = normalize(n + (tg * d.x + vec3(0., d.y, 0.)) * f.y * .7); if (f.x > .5) { col = GILT; metal = 1.; } gloss = .7; rough = .2;
  } else if (k > 36.5 && k < 37.5) { // the lounge: panelled in dark wood, green cloth above
    if (y < 1.75) { float p = mod(al + .6, 1.2) - .6; vec2 d; vec2 f = frame(vec2(p, y - .92), vec2(.48, .70), d); col = wood(vec2(y, al), .37 + floor((al + .6) / 1.2) * .13) * 1.5; N = normalize(n + (tg * d.x + vec3(0., d.y, 0.)) * f.y * .8); gloss = .55; rough = .3; if (y > 1.68) { col *= 1.3; N = normalize(n + vec3(0., y > 1.72 ? .7 : -.4, 0.)); } } else { vec3 dm = texture2D(tD, vec2(al, y) / 1.2).rgb; col = mix(vec3(.030, .075, .045), vec3(.065, .125, .065), dm.r) * (.75 + .5 * dm.b); }
  } else { // the corridors: cream, red silk in frames, a door every 4.8 metres
    float p = mod(al, 4.8), c0; vec2 q, h; if (k > 31.5 && k < 32.5) { q = vec2(zx ? mod(al, 24.) - 12.1 : mod(al, 4.8) - 2.5, y - 1.60); h = vec2(.92, 1.02); if ((zx && abs(q.x) > 1.4) || (!zx && abs(q.x) > 1.4)) q.x = 9.; } else if (zx) { p = mod(al + 2.4, 4.8) - 2.4; q = vec2(p, y - 1.60); h = vec2(.86, 1.02); } else { c0 = p < 2.5 ? 1.05 : 3.95; q = vec2(p - c0, y - 1.60); h = vec2(.56, 1.02); } vec2 d; vec2 f = frame(q, h, d); vec3 dm = texture2D(tD, vec2(q.x, y) / .74 + vec2(.5, .1)).rgb;
    col = CREAM * (.80 + .26 * m.g) * (.92 + .14 * m2.r); col = mix(col, col * vec3(.80, .68, .45), smoothstep(.52, .85, m.b * .7 + m2.b * .4) * .55); vec2 ins = h - abs(q); float inside = min(ins.x, ins.y); if (inside > .055) { col = mix(SILK, SILK * 1.32 + vec3(.012, .003, .0), dm.r * .85) * (.50 + .62 * dm.b) * (.80 + .35 * m2.g); gloss = .25 + .5 * dm.r; rough = .45; ao *= 1. - .4 * exp(-(inside - .055) / .05); N = normalize(n + vec3(0., (dm.r - .5) * .06, 0.)); } if (f.x > .5) { col = mix(CREAM * 1.12, GILT, step(.55, abs(f.y - .55) < .01 ? 1. : 0.)); N = normalize(n + (tg * d.x + vec3(0., d.y, 0.)) * f.y * .85); gloss = .35; }
    if (y < .36) { vec2 d2; vec2 f2 = frame(vec2(q.x, y - .24), vec2(h.x, .10), d2); }
  }
` + END });
}
// everything else that is built on the spot
export function hotelTrim(t) {
  return make({ vs: `varying vec3 vP, vL, vN; varying float vD, vK; attribute float kind; varying vec2 vUv; void main() { vL = position; vK = kind; vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normal; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,
    u: { tM: { value: t.macro }, tD: { value: t.ho_dam }, tR: { value: t.ho_orn_c }, tH: { value: t.ho_hall_c }, tB: { value: t.ho_lob_c }, tA: { value: t.ho_mar_c }, tF: { value: t.ho_room }, tC: { value: t.carpet_c }, tN: { value: t.ho_num } }, fs: 'varying vec2 vUv;' + COMMON + /* glsl */`uniform sampler2D tH, tB, tA, tF, tC, tN;
void main() {
  vec3 n = normalize(vN), N; if (!gl_FrontFacing) n = -n; N = n; vec4 l = lightAt(vP.xz + n.xz * .12); float L = l.x, rough = .7, gloss = .1, metal = 0., ao = 1.; vec3 col, glow = vec3(0.); float k = floor(vK + .001), tn = floor(fract(vK + .001) * 10. + .1); vec2 u = vUv; vec3 m = texture2D(tM, vP.xz * .083 + vP.y * .1).rgb, m2 = texture2D(tM, (abs(n.y) > .5 ? vP.xz : vec2(vP.x + vP.z, vP.y)) * .6).rgb;
  if (k < .5) { col = CREAM * (.88 + .16 * m2.g); gloss = .22; }
  else if (k < 1.5) { col = GILT * (.75 + .5 * m2.g); metal = 1.; gloss = .7; rough = .3; }
  else if (k < 3.5) { // carpets: worn along the middle, where people walked
    vec3 V0 = normalize(vP - cameraPosition); if (k < 2.5) { col = texture2D(tH, u / .94).rgb; float w = smoothstep(.55, .9, m.g + .25 * m.b); col = mix(col, vec3(dot(col, vec3(.33))) * vec3(1.1, .85, .6), w * .35); } else { vec3 q = texture2D(tF, u / .9).rgb; vec3 A = tn < .5 ? vec3(.17, .030, .026) : (tn < 1.5 ? vec3(.045, .085, .055) : (tn < 2.5 ? vec3(.20, .11, .045) : vec3(.045, .06, .11))); col = A * (.45 + .95 * q.r); col = mix(col, roomGold(tn) * .85, q.g * .75); col = mix(col, vec3(.36, .27, .14), q.b * .6); }
    col *= .82 + .3 * m.g; col *= mix(vec3(1.), vec3(.55, .45, .34), smoothstep(.62, .9, m.b * .8 + m2.b * .35) * .7); rough = 1.; gloss = 0.; col *= 1. + .35 * pow(1. - abs(V0.y), 3.); }
  else if (k < 4.5) { vec2 g = u / .10; vec2 e = abs(fract(g) - .5); float dg = max(e.x + e.y, 0.); bool sq = mod(floor(g.x + .5) + floor(g.y + .5), 2.) > .5; vec2 q = abs(fract(g + .5) - .5); float blk = step(q.x + q.y, .20); float gr = smoothstep(.485, .5, max(e.x, e.y)) ; col = mix(vec3(.70, .68, .60), vec3(.03, .03, .03), blk); col = mix(col, vec3(.38, .34, .27), gr * (1. - blk)); col *= .85 + .25 * m2.g; gloss = .9; rough = .15; }
  else if (k < 5.5) { col = texture2D(tB, u / 1.5).rgb * (.84 + .28 * m.g); gloss = 0.; }
  else if (k < 6.5) { vec2 g = u / .075; float a = floor(g.x + g.y), b = floor(g.x - g.y); vec2 p = u * 1.; float cx = floor(p.x / .45), s = mod(cx, 2.) < .5 ? 1. : -1.; float v = p.y / .09 + s * (fract(p.x / .45)) * 5.; float id = floor(v); float h = hash12(vec2(id, cx)); vec2 wv = vec2(fract(p.x / .45) + h, fract(v)); col = mix(vec3(.30, .145, .055), vec3(.42, .23, .095), h) * (.72 + .5 * texture2D(tM, vec2(p.x * 2.2 + h, v * .23)).g); float e = min(min(fract(v), 1. - fract(v)) * .09, min(fract(p.x / .45), 1. - fract(p.x / .45)) * .45); col *= .55 + .45 * smoothstep(.0, .004, e); gloss = .9; rough = .22 + .3 * m.b; }
  else if (k < 7.5) { // the corridor ceiling: a star of shadows round each lamp
    vec2 c = vec2(mod(u.x, 4.8) - 2.5, u.y); float r = length(c), a = atan(c.y, c.x); float st = sin(a * 14.) * .5 + sin(a * 23. + 1.) * .3 + sin(a * 9. + 2.) * .4; vec2 d; vec2 f = frame(vec2(mod(u.x, 4.8) - 2.5, u.y), vec2(1.95, 1.02), d); col = CREAM * (.86 + .16 * m.g); N = normalize(n + vec3(d.x, 0., d.y) * f.y * .7); glow = LAMP * col * (.95 / (1. + r * r * 2.6)) * (.70 + .22 * st * smoothstep(.15, .6, r) * smoothstep(2.6, .8, r)) * gOut * smoothstep(.02, .3, l.x); col = mix(col, col * vec3(.72, .55, .34), smoothstep(.62, .85, m.b) * .6); }
  else if (k < 8.5) { col = wood(u, tn * .17 + .1) * (1. + tn * .25); gloss = .5; rough = .3; }
  else if (k < 9.5) { col = texture2D(tA, u * .42).rgb; gloss = 1.; rough = .12; }
  else if (k < 10.5) { col = texture2D(tR, vec2(u.x / 2.4, 1. - u.y * .25)).rgb; gloss = .1; }
  else if (k < 11.5) { float on = gOut * smoothstep(.02, .10, l.x); vec3 V = normalize(vP - cameraPosition); float f = abs(dot(V, n)); col = vec3(.80, .66, .42); glow = vec3(1.5, 1.12, .58) * (.55 + .75 * f) * mix(.03, 1., on); }
  else if (k < 12.5) { col = vec3(.52, .33, .12) * (.7 + .5 * m2.g); metal = 1.; gloss = 1.; rough = .2; }
  else if (k < 13.5) { col = texture2D(tC, u).rgb; gloss = 0.; }
  else if (k < 14.5) { vec2 g = u / .6; vec2 e = (.5 - abs(fract(g) - .5)) * .6; float h = mod(floor(g.x) + floor(g.y), 2.); col = mix(vec3(.60, .50, .34), texture2D(tA, u * .5).rgb * .8, h) * (.82 + .3 * m2.g); col *= 1. - .5 * smoothstep(.004, .001, min(e.x, e.y)); gloss = 1.1; rough = .10; }
  else if (k < 15.5) { vec3 q = texture2D(tF, vec2(u.x, u.y) / .5).rgb; col = mix(vec3(.24, .030, .022) * (.6 + .7 * q.r), vec3(.55, .40, .18), max(q.g * .8, q.b * .7)); float e = min(u.y, .5 - u.y); col = mix(col, vec3(.05, .055, .025), smoothstep(.035, .028, e)); }
  else if (k < 16.5) { float d = texture2D(tN, vec2(u.x, .5 + u.y * .5)).r; col = mix(vec3(.48, .31, .11), vec3(.03, .02, .01), smoothstep(.35, .65, d)); metal = 1. - smoothstep(.35, .65, d); gloss = .8; rough = .3; }
  else if (k < 17.5) { vec3 dm = texture2D(tD, vP.xz / 2.4).rgb; col = vec3(.52, .30, .075) * (.75 + .5 * m.g) * (.85 + .3 * dm.b); col = mix(col, vec3(.30, .16, .05), dm.g * .35); }
  else if (k < 18.5) { float r = length(u); col = CREAM * (.88 + .16 * m.g); float ro = smoothstep(.42, .40, r) * (.5 + .5 * sin(atan(u.y, u.x) * 12.)); N = normalize(n + vec3(u.x, 0., u.y) * (sin(r * 60.) * .8 * smoothstep(.46, .40, r))); col = mix(col, col * vec3(.7, .56, .36), smoothstep(.6, .85, m.b) * .7); }
  else if (k < 19.5) { col = texture2D(tR, vec2(u.x / 4.8, 1. - (.4375 + u.y * .25))).rgb * .92; }
  else if (k < 20.5) { float d = smoothstep(.35, .6, texture2D(tN, vec2(u.x, .5 + u.y * .5)).r); col = vec3(.10, .008, .006); glow = mix(vec3(.10, .002, .0), vec3(2.2, .14, .05), d) * gOut; }
  else if (k < 21.5) { col = vec3(.030, .026, .022) * (.7 + .7 * m2.g); gloss = .5; rough = .4; }
  else if (k < 22.5) { col = vec3(.74, .66, .48); }
  else if (k < 23.5) { col = texture2D(tR, vec2(u.x / 1.2, 1. - (.25 + u.y * .125))).rgb; gloss = .25; }
  else if (k < 24.5) { col = texture2D(tR, vec2(u.x / .8, 1. - (.375 + u.y * .0625))).rgb; metal = .5; gloss = .5; }
  else if (k > 25.5) { float d = smoothstep(.30, .62, texture2D(tN, vec2(u.x, u.y * .5)).r); col = vec3(.02, .018, .014); glow = mix(vec3(.012, .008, .002), vec3(1.9, 1.32, .52), d) * max(gOut, .30); gloss = .3; }
  else { col = vec3(.24, .018, .016) * (.6 + .6 * texture2D(tD, u / 1.15).b); gloss = .3; float w = sin(u.x * 42. + sin(u.y * 1.4) * .8); N = normalize(n + vec3(n.z, 0., -n.x) * w * .7); ao *= .55 + .45 * (w * .5 + .5); }  // velvet, hanging in folds
` + END, m: { side: T.DoubleSide } });
}
