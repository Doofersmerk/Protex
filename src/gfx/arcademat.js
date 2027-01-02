// The look of the ARCADE: black light on patterned carpet, tubes of coloured light and what they do to walls, ceilings and polished floors.
import * as T from 'three'; import { make } from './materials.js'; import { HOTH } from '../config.js'; import { HUE, CIRC, TOPS } from '../world/arcade.js';
export const ARCADE_TEX = ['arc_art_c', 'arc_scr_c', 'arc_car0_c', 'arc_car1_c', 'arc_mur_c', 'arc_sign'];
const v3 = c => `vec3(${c.map(v => v.toFixed(3)).join(', ')})`, HUES = `const vec3 HU[10] = vec3[10](${HUE.map(v3).join(', ')});`;
const COMMON = /* glsl */`uniform sampler2D tM; ${HUES}
vec3 hue(float i) { return HU[int(clamp(i + .5, 0., 9.))]; }
float rn(float n) { return fract(sin(n * 91.345) * 47453.545); }
// a tube that is dying: long steady, then a stutter
float flick(float f) { if (f < .5) return 1.; float t = uTime * (.7 + rn(f) * .5) + f * 13.7, a = floor(t * 14.), s = floor(t * .31); return rn(s + f) > .45 ? 1. : mix(.12, 1., step(.42, rn(a + f))); }
vec3 up(vec2 p, float soft) { vec3 t = texture2D(uSM, (p + uBase) / SPAN).rgb; return t * t * 2.2 * gOut; }          // the tubes over a place, from below
`;
const END = /* glsl */`
  vec3 c = col * LAMP * L * ao * shade * 1.55; c += (col + gloss * .04) * torch(vP, N); c += spec * gOut; c += glow * uPow; float LL = L + dot(glow, vec3(.3));
  gl_FragColor = vec4(grain(finish(c, vD, vP, min(1.5, LL)), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}`;
// what the walls of a place are made of; al: along the wall, y: height. Used for the walls of the plan (up to three metres) and for what is built on top of them
const SKIN = /* glsl */`
vec3 skin(float k, float al, float y, vec3 n, vec3 m, vec3 m2, inout vec3 N, inout float gloss, inout vec3 glow, sampler2D tW) {
  vec3 col = vec3(.02); vec3 tg = vec3(n.z, 0., -n.x);
  if (k < 40.5) { // space: midnight blue, a band of stars in black light paint
    col = vec3(.030, .032, .085) * (.7 + .6 * m.g); if (y < .95) { col = vec3(.016, .015, .030) * (.8 + .5 * m2.g); gloss = .35; float g = abs(fract(al / .6) - .5); if (g > .490) col *= .3; } if (abs(y - .97) < .022) { col = vec3(.25); gloss = .7; }
    vec2 u = vec2(al, y) / .42, id = floor(u); vec2 q = fract(u) - .5 + (vec2(hash12(id), hash12(id + 7.)) - .5) * .55; float h = hash12(id + 3.), r = length(q); float s = h > .62 && y > 1.05 ? smoothstep(.055, .030, r * (1. + .9 * abs(sin(atan(q.y, q.x) * 2.5)))) : 0.; glow += hue(floor(hash12(id + 9.) * 9.9)) * s * .26 * gOut; }
  else if (k < 41.5) { // rings: black paint over brick, one line that shines
    vec2 u = vec2(al + step(.5, fract(y / .30)) * .15, y) / vec2(.30, .15); vec2 e = (.5 - abs(fract(u) - .5)) * vec2(.30, .15); float mo = smoothstep(.010, .004, min(e.x, e.y)); col = mix(vec3(.030, .026, .034) * (.7 + .6 * hash12(floor(u))), vec3(.012), mo) * (.7 + .6 * m2.g); gloss = .16 * (1. - mo); N = normalize(n + (tg * (hash12(floor(u) + 2.) - .5) + vec3(0., hash12(floor(u) + 5.) - .5, 0.)) * .06);
    float w = y - 1.34 - .10 * sin(al * 1.7) - .05 * sin(al * 4.1 + 1.); glow += vec3(.10, .85, .60) * (exp(-w * w * 5200.) * .34 + exp(-w * w * 160.) * .02) * gOut; float w2 = w - .11; glow += vec3(.95, .12, .62) * (exp(-w2 * w2 * 5200.) * .26) * gOut; }
  else if (k < 42.5) { // food court: pale paint above a dark dado
    col = vec3(.46, .42, .46) * (.86 + .24 * m.g); if (y < .92) { col = vec3(.030, .028, .034) * (.8 + .4 * m2.g); gloss = .5; float g = abs(fract(al / 1.2) - .5); if (g > .4955) col *= .25; } if (abs(y - .94) < .030) { col = vec3(.34, .33, .35); gloss = .8; } if (y > 2.52 && y < 2.60) { col = vec3(.05); } }
  else if (k < 43.5) { // concourse: laminated panels, lilac and rose
    vec2 u = vec2(al, y) / vec2(1.2, 1.035); vec2 e = (.5 - abs(fract(u) - .5)) * vec2(1.2, 1.035); float h = hash12(floor(u) + 4.); col = mix(vec3(.50, .42, .50), vec3(.60, .46, .48), step(.62, h)) * (.90 + .16 * m.g); col *= 1. - .6 * smoothstep(.006, .003, min(e.x, e.y)); gloss = .45; if (y < .15) col = vec3(.05); }
  else if (k < 44.5) { // entrance: brown stone, ribs of shadow
    vec2 u = vec2(al + step(.5, fract(y / 1.24)) * .6, y) / vec2(1.2, .62); vec2 e = (.5 - abs(fract(u) - .5)) * vec2(1.2, .62); col = vec3(.34, .245, .19) * (.72 + .4 * m2.g) * (.90 + .16 * hash12(floor(u))); col *= 1. - .5 * smoothstep(.008, .003, min(e.x, e.y)); gloss = .35; }
  else if (k < 45.5) { // cinema: blue grey, a carpet halfway up
    col = vec3(.25, .245, .33) * (.86 + .24 * m.g); if (y < .82) { col = vec3(.045, .030, .080) * (.7 + .6 * m2.r); } if (abs(y - .84) < .022) { col = vec3(.40, .39, .42); gloss = .8; } if (y > 3.3) col *= .72; }
  else { // staff: painted block, a green stripe
    vec2 u = vec2(al + step(.5, fract(y / .40)) * .2, y) / vec2(.40, .20); vec2 e = (.5 - abs(fract(u) - .5)) * vec2(.40, .20); col = (y < 1.3 ? vec3(.17, .25, .21) : vec3(.50, .51, .45)) * (.80 + .3 * m.g); col *= 1. - .30 * smoothstep(.012, .004, min(e.x, e.y)); gloss = .25; if (abs(y - 1.3) < .02) col = vec3(.05, .08, .06); }
  return col; }`;
export function arcadeWall(t) { // the walls of the plan. kind: 36 the way out, 40 to 46 what is in front of them, 1 skirting, 2 undersides
  return make({ d: { ARCM: 1 }, u: { tM: { value: t.macro }, tW: { value: t.wall_c } }, fs: COMMON + 'uniform sampler2D tW;' + SKIN + /* glsl */`
void main() {
  vec3 n = normalize(vN), N = n; bool zx = abs(n.x) > .5; float al = zx ? vL.z : vL.x, y = vP.y, ao = 1. - .45 * exp(-y / .10), gloss = .1; vec4 l = lightAt(vP.xz + n.xz * .14); float L = l.x, k = floor(vK + .5), shade = 1.; vec3 glow = vec3(0.), spec = vec3(0.), col, V = normalize(vP - cameraPosition); vec3 m = texture2D(tM, vec2(al * .11 + (zx ? .3 : 0.), y * .13)).rgb, m2 = texture2D(tM, vec2(al, y) * .55).rgb;
  if (k > 35.5 && k < 36.5) { col = texture2D(tW, vec2(al, y) / 1.2).rgb * (.85 + .3 * m.g); }
  else if (k > 39.5) col = skin(k, al, y, n, m, m2, N, gloss, glow, tW); else if (k < 1.5 && k > .5) { col = vec3(.020, .019, .022); gloss = .5; } else if (k < .5) { col = vec3(.020, .018, .024); gloss = .9; /* the black pillars, mirror at eye height */ if (y > .9 && y < 2.3) { vec3 r = reflect(V, n); spec += lightAt(vP.xz + r.xz * 1.6).x * LAMP * .16 * (.8 + .4 * m2.g); } } else { col = vec3(.03); }
  // the ceiling's tubes on the wall: strong under the ceiling, and a sheen
  spec += up(vP.xz + n.xz * .5, 1.) * smoothstep(1.6, 3.1, y) * .20 * (col * 2.5 + gloss * .08); vec3 r = reflect(V, N); float fr = pow(1. - abs(dot(V, N)), 4.); spec += L * LAMP * gloss * (.03 + .35 * fr);
` + END });
}
export function arcadeTrim(t) { // everything that is built on the spot
  const rings = CIRC.map(([x, z, R, c]) => `vec4(${[x, z, R, c].map(v => v.toFixed(2)).join(', ')})`).join(', ');
  return make({ d: { ARCM: 1 }, vs: `varying vec3 vP, vL, vN; varying float vD, vK; attribute float kind; varying vec2 vUv; void main() { vL = position; vK = kind; vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normal; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,
    u: { tM: { value: t.macro }, tA: { value: t.arc_art_c }, tS: { value: t.arc_sign }, tC0: { value: t.arc_car0_c }, tC1: { value: t.arc_car1_c }, tU: { value: t.arc_mur_c }, tC: { value: t.carpet_c }, tW: { value: t.wall_c } }, fs: 'varying vec2 vUv;' + COMMON + 'uniform sampler2D tA, tS, tC0, tC1, tU, tC, tW;' + SKIN + /* glsl */`
const vec4 CI[8] = vec4[8](${rings});
float seg(vec2 p, vec2 a, vec2 b) { vec2 d = b - a, q = p - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)); }
float ln(float d, float w) { return smoothstep(w, w * .35, abs(d)); }
// the red sign over the way in, as the floor sees it. p: a point on its wall: along it, height
vec3 sign0(vec2 p, float s) { vec3 o = vec3(0.); vec2 u = vec2(p.x / 7.7 + .5, (p.y - 3.46) / 1.925); if (u.x > 0. && u.x < 1. && u.y > 0. && u.y < 1.) { vec3 t = texture2D(tS, vec2(u.x, .75 + u.y * .25), s).rgb; o += vec3(1.7, .30, .20) * t.r + vec3(1., .10, .06) * t.g * .9; }
  if (abs(p.x) < 8.4 && p.y > 3.5 && p.y < 5.9) { float r = abs(fract((p.y - 3.62) / .266 + .5) - .5) * .266; float side = abs(p.x) > 4.7 || p.y < 3.75 || p.y > 5.6 ? 1. : 0.; o += vec3(1., .16, .08) * exp(-r * r * 900. / (1. + s)) * side * .8; } for (float i = -1.5; i < 2.; i += 1.) { float d = abs(p.x - i * 3.6); if (p.y < 3. && d < .4) o += vec3(1., .84, .70) * exp(-d * d * 260. / (1. + s * .5)) * .8; } return o; }
void main() {
  vec3 n = normalize(vN), N; if (!gl_FrontFacing) n = -n; N = n; float k = floor(vK + .001), tn = floor(fract(vK + .001) * 10. + .1), gloss = .1, ao = 1., shade = 1.; vec4 l = lightAt(vP.xz + n.xz * .14); float L = l.x; vec2 u = vUv; vec3 col = vec3(.02), glow = vec3(0.), spec = vec3(0.), V = normalize(vP - cameraPosition), R; vec3 m = texture2D(tM, vP.xz * .083 + vP.y * .1).rgb, m2 = texture2D(tM, (abs(n.y) > .5 ? vP.xz : vec2(vP.x + vP.z, vP.y)) * .6).rgb; vec2 h; float t0 = max(.02, vP.y);
  if (k < .5) { col = vec3(.022, .020, .026) * (.8 + .5 * m2.g); gloss = .45; }                                                                             // black paint
  else if (k < 1.5) { col = vec3(.40, .40, .43) * (.7 + .4 * m2.g); gloss = 1.4; }                                                                             // steel
  else if (k < 3.5) { // the two carpets: what is drawn on them shines in black light
    bool sp = k < 2.5; vec3 q = sp ? texture2D(tC0, vP.xz / 3.1).rgb : texture2D(tC1, vP.xz / 4.6).rgb; float w = smoothstep(.50, .95, m.g + .3 * m.b); q = mix(q, vec3(dot(q, vec3(.33))) * .8, w * .45); col = q * 1.1 + (sp ? vec3(.016, .016, .085) : vec3(.016, .013, .017)); float uv = L * (gTint.b * 1.0 + gTint.r * .28); glow += q * q * (sp ? 1.35 : 1.7) * uv * 3.0 + q * .014 * gOut; col *= .85 + .3 * m2.g; col *= mix(1., .55, smoothstep(.66, .9, m.b * .8 + m2.b * .3)); gloss = 0.; }
  else if (k < 4.5) { // food court: small pinwheels of white and grey, polished by many shoes
    vec2 g = vP.xz / .30, f = fract(g); float d = step(f.x, .34) * step(f.y, .34), e = step(.34, f.x) * step(f.y, .34) * step(f.x, .67), a = step(f.x, .34) * step(.34, f.y) * step(f.y, .67); col = mix(vec3(.60, .57, .60), vec3(.16, .155, .18), max(d, max(e * .8, a * .8))); vec2 j = abs(fract(g * 3.) - .5); col *= 1. - .35 * smoothstep(.47, .495, max(j.x, j.y)); col *= .74 + .36 * m.g; gloss = .85; }
  else if (k < 5.5) { // concourse: tiles laid across, bands of rose, grey and blue
    mat2 rt = mat2(.7071, -.7071, .7071, .7071); vec2 q = rt * vP.xz, g = q / .30, id = floor(g); float b = mod(floor(id.x / 4.) + floor(id.y / 6.), 4.); float hh = hash12(id); col = b < .5 ? vec3(.62, .54, .56) : (b < 1.5 ? vec3(.50, .36, .38) : (b < 2.5 ? vec3(.24, .22, .27) : vec3(.44, .44, .54))); col = mix(col, vec3(.63, .57, .56), step(.60, hh) * .8) * (.88 + .16 * hash12(id + 5.)); vec2 e = abs(fract(g) - .5); col *= 1. - .45 * smoothstep(.478, .492, max(e.x, e.y)); col *= .78 + .32 * m.g; gloss = 1.1; N = normalize(n + (vec3(hash12(id + 2.), 0., hash12(id + 3.)) - .5) * .012); }
  else if (k < 6.5) { // entrance: a mosaic of small stones under old wax
    vec2 g = vP.xz / .10, id = floor(g); vec2 q = abs(fract(vP.xz / .8) - .5); float d = step(q.x + q.y, .30) + step(abs(q.x - q.y), .04); col = mix(vec3(.34, .22, .16), vec3(.17, .085, .060), clamp(d, 0., 1.)) * (.75 + .5 * hash12(id)); vec2 e = abs(fract(g) - .5); col *= 1. - .4 * smoothstep(.42, .48, max(e.x, e.y)); col *= .8 + .3 * m.g; gloss = 1.7; N = normalize(n + (vec3(m2.r, 0., m2.b) - .5) * .020 + (vec3(hash12(id), 0., hash12(id + 3.)) - .5) * .010); }
  else if (k < 7.5) { // cinema: pale terrazzo, dark red squares scattered in it
    vec2 g = vP.xz / .60, id = floor(g); float s = hash12(id + 11.); vec2 q = abs(fract(g) - .5); col = vec3(.50, .47, .48) * (.84 + .30 * hash12(floor(vP.xz / .018))) ; if (s > .82 && max(q.x, q.y) < .25) col = vec3(.22, .055, .060); col *= 1. - .30 * smoothstep(.488, .496, max(q.x, q.y)); col *= .8 + .3 * m.g; gloss = 1.05; }
  else if (k < 8.5) { // ceiling of the space halls: dark blue boards that shine a little
    vec2 g = vP.xz / .62, e = abs(fract(g) - .5); col = vec3(.022, .024, .060) * (.7 + .6 * hash12(floor(g))); float r = smoothstep(.478, .490, max(e.x, e.y)); col = mix(col, vec3(.06, .06, .09), r); vec3 q = up(vP.xz, 1.); spec += q * .10; R = reflect(V, n); vec4 fl = lightAt(vP.xz + R.xz / max(.08, -R.y) * 2.4); spec += fl.x * gTint * .035; }
  else if (k < 9.5) { col = vec3(.012, .012, .014) * (.6 + .8 * m2.g); spec += up(vP.xz, 1.) * .05; }                                                          // black, somewhere up there
  else if (k < 10.5) { // plaster: takes on every colour
    col = vec3(.50, .47, .50) * (.86 + .18 * m.g); vec2 g = vP.xz / 1.2, e = abs(fract(g) - .5); if (tn > .5) col *= 1. - .22 * smoothstep(.492, .497, max(e.x, e.y)); spec += up(vP.xz, 1.) * .55 * col; shade = .85; }
  else if (k < 11.5) { float f = flick(floor(u.x + .5)), c0 = .55 + .45 * abs(dot(V, n)); glow = (hue(tn) * 2.6 + vec3(.85) * c0) * f * u.y * gOut + vec3(.05) * (1. - u.y); col = vec3(.30); }                // a tube
  else if (k < 12.5) { // a face lit by a tube that runs along it; u.y: how far from the tube, u.x: does it burn
    col = vec3(.50, .46, .50) * (.88 + .16 * m.g); float d = u.y; vec3 hh = hue(tn); hh = mix(hh, hh * hh, .5); glow = hh * (.95 / (1. + d * d * 26.) + .22 / (1. + d * 1.6)) * u.x * gOut * (.88 + .16 * m.g); shade = .16; }
  else if (k < 13.5) { // a poster with light behind it (tn 0), or only paper (tn 1)
    vec3 q = texture2D(tA, u).rgb; if (tn < .5) { col = vec3(0.); glow = q * 1.10 * gOut + q * .02; gloss = .5; } else { col = q * .9; gloss = .12; } }
  else if (k < 14.5) { vec3 q = texture2D(tS, u).rgb; col = vec3(.022, .020, .026) * (.8 + .5 * m2.g) + q.b * .05; vec3 H = hue(tn); glow = (H * q.g * .85 + (H * 1.7 + vec3(.75)) * q.r) * gOut; glow *= smoothstep(.0, .06, max(q.g, q.r)); }          // letters of light
  else if (k < 15.5) { col = texture2D(tU, u).rgb * (.80 + .3 * m.g); gloss = .06; glow = col * .035 * gOut; }                                                    // a mural
  else if (k < 16.5) { // the mirrored ceiling of the cinema: the rings again, further up, and the floor upside down
    vec2 g = vP.xz / .60, id = floor(g), e = abs(fract(g) - .5); vec3 nn = normalize(n + (vec3(hash12(id), 0., hash12(id + 4.)) - .5) * .05); R = reflect(V, nn); vec2 q = vL.xz + R.xz / max(.10, -R.y) * .22 - V.xz * 0.; vec3 a = vec3(0.); vec2 cm = q - 24., ac = abs(cm); if (max(ac.x, ac.y) > 7.7) cm -= ac.x > ac.y ? vec2(sign(cm.x) * 15.4, 0.) : vec2(0., sign(cm.y) * 15.4); for (int i = 0; i < 8; i++) { float d = abs(length(cm - CI[i].xy) - CI[i].z); a += hue(CI[i].w) * (exp(-d * d * 2600.) * 1.8 + exp(-d * 9.) * .16); }
    float down = 5.2 / max(.12, -R.y); vec4 fl = lightAt(vP.xz + R.xz * min(down, 14.)); col = vec3(0.); glow = a * .62 * gOut + fl.x * gTint * vec3(.50, .47, .50) * .34; glow *= 1. - .75 * smoothstep(.484, .494, max(e.x, e.y)); }
  else if (k < 17.5) { col = (tn < .5 ? vec3(.36, .35, .41) : (tn < 1.5 ? vec3(.60, .56, .58) : (tn < 2.5 ? vec3(.40, .29, .22) : vec3(.05, .05, .06)))) * (.86 + .22 * m2.g); gloss = tn < .5 ? 1.0 : .4; ao = 1. - .4 * exp(-vP.y / .12); spec += up(vP.xz + n.xz * 1.2, 1.) * .35 * (.1 + col); }          // columns
  else if (k < 18.5) { col = vec3(.075, .078, .085) * (.7 + .6 * m2.g); gloss = .5; float w = sin(u.x * 46.); N = normalize(n + vec3(0., 0., 0.) + w * .2 * vec3(n.z, 0., -n.x)); }                                    // ducts
  else if (k < 19.5) { vec3 q = texture2D(tS, vec2(u.x * .5, .125 + u.y * .125)).rgb; col = vec3(.09, .008, .006); glow = mix(vec3(.12, .003, .0), vec3(2.0, .30, .16), q.r) * max(gOut, .5); }                 // EXIT
  else if (k < 20.5) { col = skin(40. + tn, abs(n.x) > .5 ? vL.z : vL.x, vP.y, n, m, m2, N, gloss, glow, tW); }                                            // the walls above three metres
  else if (k < 21.5) { col = vec3(.03); gloss = 1.; R = reflect(V, normalize(n + (m2 - .5) * .05)); vec4 fl = lightAt(vP.xz + R.xz * 2.2); spec = fl.x * gTint * .55 * (.8 + .4 * m.g) + up(vP.xz + R.xz * 1.5, 1.) * .4; glow += hue(1.) * exp(-u.y * 3.) * .10 * u.x; }       // slanted mirrors
  else if (k < 22.5) { col = texture2D(tC, u).rgb; gloss = 0.; } else if (k < 23.5) { col = vec3(.55, .54, .47) * (.8 + .3 * m.g); vec2 g = vP.xz / .6, e = abs(fract(g) - .5); col *= 1. - .5 * smoothstep(.478, .49, max(e.x, e.y)); }          // the way out; the staff's ceiling
  else if (k > 25.5) { // a shop that has its shutter down
    float y = u.y / .085, f = fract(y); col = vec3(.20, .20, .215) * (.70 + .45 * m2.g) * (.62 + .55 * f); N = normalize(n + vec3(0., (f - .5) * 1.1, 0.)); gloss = .55; col *= mix(1., .55, smoothstep(.70, .92, m.b * .7 + m2.r * .4)); if (abs(fract(u.x / 1.6) - .5) > .485) col *= .5; }
  else if (k < 24.5) { glow = hue(tn) * 1.5 * u.y * gOut; col = vec3(.4); }                                                                                      // a lamp glass
  else { col = vec3(.30, .30, .31) * (.7 + .4 * m2.g); vec2 g = vP.xz / .30, e = abs(fract(g) - .5); col *= 1. - .3 * smoothstep(.47, .49, max(e.x, e.y)); gloss = .4; }   // staff floor
  if (n.y > .7 && gloss > .7 && k > 3.5 && k < 7.5) { // polished floors: what hangs above, and what stands at their edges
    R = reflect(V, N); float fr = .035 + .75 * pow(1. - max(0., -dot(V, N)), 4.); float H = k < 4.5 ? 3.4 : (k < 5.5 ? 3.9 : (k < 6.5 ? 6.8 : 5.1)); float t = H / max(.05, R.y); vec2 q = vP.xz + R.xz * min(t, 26.); spec += up(q, 1.) * fr * gloss * 2.0 * smoothstep(30., 8., t); vec4 fl = lightAt(vP.xz + R.xz * 1.4); spec += fl.x * gTint * fr * gloss * .42; lightAt(vP.xz);
    if (k > 5.5 && k < 6.5) { float tz = R.z < 0. ? (vL.z - .34) / max(1e-3, -R.z) : (47.86 - vL.z) / max(1e-3, R.z); vec2 p = vec2(vL.x + R.x * tz - 24., R.y * tz); p.x *= R.z < 0. ? 1. : -1.; p += (m2.rg - .5) * vec2(.02, .09) * min(tz, 20.) * .10; float so = clamp(tz * .055, 0., 2.2); spec += sign0(p, so) * (.10 + 1.1 * fr) * .95; } }
  else if (gloss > .3 && n.y < .7) { R = reflect(V, N); float fr = pow(1. - abs(dot(V, N)), 4.); spec += L * gTint * gloss * (.025 + .35 * fr); }
  gTint = vec3(1.); L = lightAt(vP.xz + n.xz * .14).x;
` + END, m: { side: T.DoubleSide } });
}
// a soft shine round every tube: a ribbon that always turns to the eye
export function haloMat() {
  return make({ d: { ARCM: 1 }, vs: `attribute vec3 to; attribute vec3 at; varying vec3 vP, vL, vN, vC; varying float vD, vK, vF, vS; varying vec2 vUv; void main() { vC = at; vUv = uv; vK = 0.; vN = vec3(0., 1., 0.); vL = position; vec4 w = modelMatrix * vec4(position, 1.); vec3 e = cameraPosition - w.xyz; vec3 s = cross(normalize(to), normalize(e)); vS = smoothstep(.34, .86, length(s)); s = s / max(.001, length(s)); float r = .20 + .016 * min(20., length(e)); vec3 off = s * uv.x * r + normalize(to) * uv.y * r * .55; w.xyz += off; vP = w.xyz; vF = at.z; vec4 mv = modelViewMatrix * vec4(position, 1.); mv.xyz += mat3(modelViewMatrix) * off; vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fs: 'varying vec2 vUv; varying vec3 vC; varying float vF, vS;' + COMMON + /* glsl */`void main() { lightAt(vP.xz); float d = length(vUv); float a = exp(-d * d * 4.5) * .40 + exp(-d * d * 90.) * .5; a *= smoothstep(1., .7, d) * vS; float f = 1. - exp(-pow(vD * uFog.x, 1.7)); gl_FragColor = vec4(hue(floor(vC.x + .5)) * a * flick(floor(vC.y + .5)) * gOut * (1. - .8 * f) * smoothstep(46., 34., vD), 1.);
  #include <colorspace_fragment>
}`, m: { transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide } });
}
// the machines: a plain body for those further away, and the pictures on all of them. art: 0 side, 1 marquee, 2 screen, 3 panel and front, 4 coin door, 5 body, 6 trim, 7 playfield, 8 head of a pinball machine
export function machineMat(t) {
  return make({ d: { ARCM: 1 }, vs: `attribute float art; attribute vec4 im; varying vec3 vP, vL, vN; varying float vD, vK; varying vec4 vI; varying vec2 vUv; void main() { vL = position; vUv = uv; vK = art; vI = im; vec4 p = instanceMatrix * vec4(position, 1.); vec4 w = modelMatrix * p; vP = w.xyz; vN = mat3(instanceMatrix) * normal; vec4 mv = modelViewMatrix * p; vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,
    u: { tM: { value: t.macro }, tA: { value: t.arc_art_c }, tG: { value: t.arc_scr_c }, tPlay: { value: null }, uPlay: { value: -1 } }, fs: 'varying vec2 vUv; varying vec4 vI;' + COMMON + /* glsl */`uniform sampler2D tA, tG, tPlay; uniform float uPlay;
void main() {
  vec3 n = normalize(vN), N = n, V = normalize(vP - cameraPosition); if (!gl_FrontFacing) n = -n; float g = floor(vI.x + .5), on = floor(vI.y + .5), k = floor(vK + .5), sd = floor(vI.z + .5), gloss = .3, ao = mix(.45, 1., smoothstep(0., .5, vP.y)), shade = 1.; vec4 l = lightAt(vP.xz + n.xz * .16); float L = l.x; vec3 col = vec3(.022, .021, .025), glow = vec3(0.), spec = vec3(0.); vec2 u = vUv, a; float live = on > 1.5 ? mix(.10, 1., step(.30, rn(floor(uTime * 11.) + sd))) * step(.25, rn(floor(uTime * .4) + sd)) : on; vec3 m = texture2D(tM, vL.zy * .7 + sd * .13).rgb;
  float gx = mod(g, 8.), gy = floor(g / 8.);
  if (k < .5) { a = vec2((gx + u.x) / 8., 1. - (gy + 1. - u.y) * .25); col = texture2D(tA, a).rgb * (.80 + .25 * m.g); col = mix(col, vec3(.10), smoothstep(.80, .95, m.b)); glow = col * L * gTint.b * .16; gloss = .25; }
  else if (k < 1.5) { vec2 o = g < 7.5 ? vec2(.5 + mod(g, 2.) * .25, .25 + floor(g / 2.) * .0625) : vec2((g - 8.) * .25, .5); a = vec2(o.x + u.x * .25, 1. - (o.y + (1. - u.y) * .0625)); vec3 q = texture2D(tA, a).rgb; float tb = .72 + .5 * exp(-pow((u.y - .5) * 2.4, 2.)); col = q * .25; glow = q * tb * 1.35 * live; gloss = .5; }
  else if (k < 2.5) { // the picture: rows of dots on bent glass, a bar that wanders, now and then a jump
    vec2 c = u - .5; c *= 1. + dot(c, c) * .16; float ed = max(abs(c.x), abs(c.y)); vec2 q = c + .5; vec3 p; if (uPlay > -.5 && abs(uPlay - sd) < .5) { vec2 e = (q - .5) * 1.13 + .5; p = texture2D(tPlay, clamp(e, 0., 1.)).rgb * step(abs(e.x - .5), .5) * step(abs(e.y - .5), .5); } else { float f = floor(uTime * (1.3 + rn(sd) * .7) + sd * 3.); float fr = mod(f, 7.); fr = fr > 4.5 ? 3. : mod(fr, 3.); q.y = fract(q.y + step(.985, rn(floor(uTime * 3.) + sd)) * .37); float i = g * 4. + fr; vec2 o = vec2(mod(i, 8.), floor(i / 8.)); p = texture2D(tG, vec2((o.x + clamp(q.x, .01, .99)) / 8., 1. - (o.y + 1. - clamp(q.y, .01, .99)) * .15625)).rgb; }
    float near = smoothstep(7., 1.5, vD); p *= mix(1., .72 + .40 * abs(sin(q.y * 160. * 3.1416 * .5)), near); p *= 1. + .16 * smoothstep(.08, .0, abs(fract(q.y - uTime * .07) - .5)); p += vec3(.002, .0025, .005); p *= smoothstep(.505, .485, ed); col = vec3(.006); glow = p * 1.55 * (uPlay > -.5 && abs(uPlay - sd) < .5 ? 1. : live) + vec3(.004); gloss = 1.3; }
  else if (k < 3.5) { vec2 o = vec2(mod(g, 8.) / 8., .5625 + floor(g / 8.) * .0625); a = vec2(o.x + u.x * .125, 1. - (o.y + (1. - u.y) * .0625)); col = texture2D(tA, a).rgb * (.7 + .3 * m.g); gloss = .5; ao = 1.; }
  else if (k < 4.5) { a = vec2(.5 + u.x * .125, 1. - (.625 + (1. - u.y) * .0625)); vec3 q = texture2D(tA, a).rgb; col = q; glow = q * smoothstep(.35, .7, q.r - q.g) * .9 * live; }
  else if (k < 5.5) { col *= .7 + .6 * m.g; } else if (k < 6.5) { col = vec3(.36, .36, .37); gloss = .8; }
  else if (k < 7.5) { a = vec2((gx + u.x) / 8., 1. - (gy + 1. - u.y) * .25); vec3 q = texture2D(tA, a).rgb; col = q * .6; vec2 c = u * vec2(5., 9.), id = floor(c); vec2 f = fract(c) - .5; float r = length(f), b = step(.62, hash12(id + sd)); float bl = step(.5, rn(floor(uTime * 2.5 + hash12(id) * 9.) + hash12(id) * 31.)); vec3 lc = hue(floor(hash12(id + 5.) * 6.9)); glow = (q * .30 + lc * b * bl * (smoothstep(.16, .10, r) * 1.6 + exp(-r * 7.) * .35)) * live; gloss = 1.; }
  else if (k > 8.5) { vec4 b = g < 7.5 ? vec4(g * .125 + .001, .1255, .123, .186) : (g < 8.5 ? vec4(.752, .002, .246, .121) : vec4(.502, .021, .246, .052)); vec3 q = texture2D(tA, b.xy + u * b.zw).rgb; col = q * .12; glow = q * 1.05 * live; gloss = .5; }
  else { a = vec2(mod(g, 4.) * .125 + u.x * .125, 1. - (.875 + (1. - u.y) * .125)); vec3 q = texture2D(tA, a).rgb; col = q * .2; glow = q * 1.15 * live; gloss = .6; }
  vec3 R = reflect(V, n); float fr = pow(1. - abs(dot(V, n)), 4.); spec += L * gTint * gloss * (.03 + .4 * fr) + up(vP.xz + R.xz * 1.5, 1.) * gloss * step(.05, R.y) * (.03 + .25 * fr); L = lightAt(vP.xz + n.xz * .16).x;
` + END });
}
