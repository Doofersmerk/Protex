// The look of Level 0. One small set of shaders: baked light from the chunk maps, normal and roughness maps, contact shade, lamps mirrored in damp carpet, haze, and the grade of an old camera.
import * as T from 'three';
import { CH, CHM, H, PX } from '../config.js';
export const RING = 7;                                                            // chunks per side of the light atlas (it wraps round)
export const U = {
  uLM: { value: null }, uSM: { value: null }, uSpan: { value: RING * CHM }, uAir9: { value: new T.Vector4(.20, .17, .10, .30) }, uShine9: { value: 1 }, uTime: { value: 0 }, uFlick: { value: 1 }, uOut: { value: new T.Vector4(0, 0, 1, 1) }, uPow: { value: 1 }, uLine: { value: 1 }, uBase: { value: new T.Vector2() },
  uGrade: { value: new T.Vector4(1, 1, 1, 0) },          // brightness, contrast, colour, grain
  uFog: { value: new T.Vector2(0.021, 1) }, uFar: { value: new T.Vector2(48, 1) }, uLn: { value: 0 }, uLp: { value: [0, 1, 2, 3].map(() => new T.Vector4()) }, uLd: { value: [0, 1, 2, 3].map(() => new T.Vector4()) }, uLc: { value: [0, 1, 2, 3].map(() => new T.Vector4()) }, uLb: { value: [0, 1, 2, 3].map(() => new T.Vector4()) }, uLs: { value: null }, uLa: { value: [0, 1, 2, 3].map(() => new T.Vector3(0, 1, .05)) }, uMind: { value: 0 }, uHall: { value: [new T.Vector4(), new T.Vector4()] },
  uLamp: { value: new T.Vector3(1, .955, .74) }, uHaze: { value: new T.Vector3(.150, .132, .052) }, uEdge: { value: new T.Vector3(.075, .066, .026) }, uCast: { value: new T.Vector3(1.02, 1, .93) }, uCeil: { value: H }, uSoft: { value: 0 }, uNeon: { value: 0 }          // colour of the light, the haze, what is at the end of sight, the film, and how high the ceiling is: another level sets others
};
// under the open sky. uDay: how strong the sun (or moon) is, how strong the lamps, 1 if this place has a sky at all, 1 by day and 0 at night. Where the sun stands, its colour, the sky above and at the edge
Object.assign(U, { uDay: { value: new T.Vector4(1, 1, 0, 1) }, uSun: { value: new T.Vector3(.3, .8, .5).normalize() }, uSunC: { value: new T.Vector3(1, .96, .86) }, uSkyA: { value: new T.Vector3(.16, .36, .72) }, uSkyB: { value: new T.Vector3(.62, .78, .92) } });
// two places at once: U is the one the player is in, U2 the one behind a portal. Each has its own light, air and colours; the clock and the grade are the same for both
U.uGate = { value: new T.Vector4(1, 0, 0, 0) }; U.uOb = { value: new T.Vector4() };          // how the eye is moved to look into the other place; the plane of the portal, nothing in front of it is drawn
// the world as a drunk sees it: bent round the head (a plain matrix, so nothing comes apart at the seams), and the film it is taken on (which, how strong, how bright just now)
U.uWarp = { value: new T.Matrix3() }; U.uMid = { value: new T.Vector4(0, 0, 0, 0) }; U.uFilm = { value: new T.Vector4(0, 1, 1, 0) };
// while it is bent, more than usual may come into sight from the side
const head9 = new T.Vector3(), seen = T.Frustum.prototype.intersectsSphere; T.Frustum.prototype.intersectsSphere = function (s) { if (!U.uWarp.bent) return seen.call(this, s); const r = s.radius; s.radius = r + .42 * s.center.distanceTo(head9.copy(U.uMid.value)); const o = seen.call(this, s); s.radius = r; return o; };
U.uHole = { value: [new T.Vector4(), new T.Vector4()] };
export const EACH = ['uLM', 'uSM', 'uSpan', 'uAir9', 'uOut', 'uFog', 'uLn', 'uLamp', 'uHaze', 'uEdge', 'uCast', 'uCeil', 'uSoft', 'uNeon', 'uFlick', 'uHall', 'uGate', 'uOb', 'uHole', 'uDay']; const again = () => { const o = { ...U }; for (const k of EACH) { const v = U[k].value; o[k] = { value: Array.isArray(v) ? v.map(q => q.clone()) : v && v.clone ? v.clone() : v }; } return o; }; export const U2 = again(), U3 = again();          // U3: what a camera on a wall sees
export const own = (m, set) => { for (const k of EACH) if (m.uniforms[k]) m.uniforms[k] = set[k]; };
export function trade() { for (const k of EACH) { if (k === 'uGate' || k === 'uOb') continue; const v = U[k].value; U[k].value = U2[k].value; U2[k].value = v; } }
const EYE = 'uniform vec4 uGate; vec3 eyeAt() { vec3 c = cameraPosition; return vec3(uGate.x * c.x + uGate.y * c.z + uGate.z, c.y, uGate.x * c.z - uGate.y * c.x + uGate.w); }\n#define cameraPosition eyeAt()\n';
export const COMMON = EYE + /* glsl */`
uniform sampler2D uLM, uSM; uniform float uTime, uFlick, uMind; uniform vec4 uOut, uGrade; uniform vec2 uFog, uBase, uFar; uniform vec4 uAir9; uniform float uShine9; uniform int uLn; uniform vec4 uLp[4], uLd[4], uLc[4], uLb[4]; uniform vec3 uLa[4]; uniform sampler2D uLs; uniform vec3 uLamp, uHaze, uEdge, uCast; uniform float uCeil, uSoft, uNeon, uPow; uniform vec4 uFilm;
vec3 gTint = vec3(1.); uniform vec4 uDay; uniform vec3 uSun, uSunC, uSkyA, uSkyB;
vec3 skyOf(vec3 d) { float y = max(d.y, 0.), s = max(0., dot(d, uSun)); vec3 c = mix(uSkyB, uSkyA, pow(y, mix(.42, .55, smoothstep(.1, .5, uSun.y)))); c += uSunC * uDay.x * (pow(s, 5.) * .13 + pow(s, 40.) * .22) * mix(1., .5, y); return c; }
#define LAMP (uLamp * gTint)
#define CEIL uCeil
uniform float uSpan;          // how many metres the map of the light is wide: a built place has a larger one
#define SPAN uSpan
float gOut;
vec4 lightAt(vec2 p) { vec4 l = texture2D(uLM, (p + uBase) / SPAN); gOut = uPow * mix(uOut.w, 1., smoothstep(uOut.z * .75, uOut.z, distance(p, uOut.xy))); // uPow: 0 from midnight to six, when nothing in here has power
  if (uDay.z > .5) { gOut = 1.; float s = l.r * l.r * 2. * uDay.x, f = l.a * l.a * 2. * uDay.y; vec3 k = (mix(uSkyB, uSkyA, .5) * .55 + uSunC * .62) * s + vec3(1.05, .66, .33) * f + vec3(.0016, .0020, .0032); float m = max(k.r, max(k.g, k.b)); gTint = k / m; return vec4(m, 0., 0., 1.); }
  if (uNeon > .5) { // coloured light: the map holds red, green and blue
    vec3 k = l.rgb * l.rgb * 2. * gOut + vec3(.0062, .0048, .0100) * mix(.10, 1., uPow); float m = max(k.r, max(k.g, k.b)); gTint = k / m;
    #ifdef ARCM
    return vec4(m, 0., 0., 1.);
    #else
    vec3 a1 = texture2D(uLM, (p + vec2(.5, 0.) + uBase) / SPAN).rgb, a2 = texture2D(uLM, (p + vec2(0., .5) + uBase) / SPAN).rgb; vec3 l0 = l.rgb * l.rgb; vec2 d = vec2(dot(a1 * a1 - l0, vec3(2.)), dot(a2 * a2 - l0, vec3(2.))) / (m + .02); return vec4(m, clamp(d * 2.2, -.8, .8), 1.);
    #endif
  } float a = l.r * l.r * 2., f = l.a * l.a * 2. * uFlick; vec4 o = vec4(max(0., a + f - .012) * gOut + .012 * mix(.10, 1., uPow), (l.gb - .498) * 2., 1.);
  #ifndef POOLS
  // in the pools everything that is not tile (hands, things, people) gets the same soft light as the room: daylight from all sides, from the windows, and from the roof
  if (uSoft > .5) { float d = l.a * 10., up = texture2D(uSM, (p + vec2(4.45, 3.17) + uBase) / SPAN).g; o.x = gOut * (.46 + 1.05 * o.x / (1. + .35 * o.x) + step(.25, d) * exp(-d * .055) * .34 + smoothstep(.12, .95, up) * .42); o.yz *= .62; }
  #endif
  return o; }
vec2 lampAt(vec2 p) { return texture2D(uSM, (p + uBase) / SPAN).rg; }
float hash12(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 mirror(vec3 p, vec3 v, vec3 n, float rough) { vec3 r = reflect(v, n); if (r.y < .06) return vec3(0.); vec2 h = p.xz + r.xz * (CEIL - p.y) / r.y; if (uNeon > .5) { vec3 t = texture2D(uSM, (h + uBase) / SPAN).rgb; return t * t * 1.6 * gOut * smoothstep(9., 2., distance(h, p.xz)) * (1.2 - rough); } vec2 s = lampAt(h); float k = rough < .5 ? mix(s.r, s.g, rough * 2.) : s.g; return LAMP * k * gOut * smoothstep(9., 2., distance(h, p.xz)); }
// torches and glow sticks. A torch: a bright middle, the even disc of its mirror round that, and a wide faint ring of light that misses the mirror; or light to all sides. Walls throw shadows
vec3 torch(vec3 p, vec3 n) {
  vec3 o = vec3(0.); if (uLn < 1) return o;
  for (int i = 0; i < 4; i++) {
    if (i >= uLn) break; vec3 d = uLp[i].xyz - p; float l2 = dot(d, d), s = 1., k = uLd[i].w; bool beam = k > .5 && k < 1.5;
    if (uLb[i].w > .001) { vec3 b = uLb[i].xyz - p; float r2 = dot(b, b); if (r2 < 14.) o += uLc[i].rgb * vec3(1., .90, .66) * uLb[i].w * max(0., dot(n, b) * inversesqrt(r2 + .01) * .72 + .28) / (.55 + r2) * smoothstep(14., 3., r2); } // what the beam falls on sends some of it back into the room
    if (beam && l2 < 1.2) { float q = 1. - l2 / 1.2; o += uLc[i].rgb * uLp[i].w * q * q * (.12 + .07 * n.y); } // and some onto the hand that holds it
    if (l2 > 256.) continue; float l = sqrt(l2); d /= max(l, .001);
    if (beam) { float x = 1. - dot(-d, uLd[i].xyz); if (x > .29) continue; s = .52 * exp(-x * 150.) + .30 * smoothstep(.072, .014, x) + .050 * smoothstep(.29, .10, x); }
    else if (k > 1.5) { s = smoothstep(.15, .95, dot(-d, uLd[i].xyz)); s *= s; if (s < .0005) continue; }
    float h = length(p.xz - uLp[i].xz), a = clamp((fract(atan(-d.z, -d.x) * .1591549 - uLa[i].x + .5) - .5) * uLa[i].y + .5, .002, .998) * 256. - .5, f = fract(a), q = floor(a), sa = abs(dot(n.xz, d.xz)) / max(.001, length(d.xz)), e = h - .06 - h * .008 - min(.9, step(.3, dot(n.xz, n.xz)) * h * uLa[i].z * sqrt(max(0., 1. - sa * sa)) / max(.04, sa)); /* light that only skims a wall: more play, or the wall throws stripes on itself */
    float t0 = texture2D(uLs, vec2((q + .5) / 256., uLc[i].w)).r, t1 = texture2D(uLs, vec2((q + 1.5) / 256., uLc[i].w)).r, sh = mix(smoothstep(-.08, .02, t0 - e), smoothstep(-.08, .02, t1 - e), f);
    float w = max(0., dot(n, d)); o += uLc[i].rgb * (uLp[i].w * s * sh * (k > .5 ? (w * .94 + .06) * 13.5 / (1. + l2 * .55) * smoothstep(256., 120., l2) : (w * .75 + .25) * 1.6 / (.16 + l2 * 1.15) * smoothstep(9., 4., l)));
  } return o / (1. + .26 * max(o.r, max(o.g, o.b))); }                                            // an eye (and a tape) that is not blinded by it
// the filters in the settings. All of them are done here, while painting: a headset has no time for a second pass
vec3 film(vec3 c, vec3 p) {
  vec3 d = normalize(p - cameraPosition); d = vec3(uGate.x * d.x - uGate.y * d.z, d.y, uGate.x * d.z + uGate.y * d.x); float mid = dot(d, -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2])), y = dot(c, vec3(.3, .59, .11)), T0 = uTime, m = uFilm.x; vec3 o = c;
  if (m < 1.5) { /* an old home video, seen again after years: warm light, tired colours, blacks that have gone soft and brown, everything bright glows a little, and the sun gets into the lens */
    o = mix(vec3(y), o, .80); o = mix(o * vec3(.92, 1.02, 1.10), o * vec3(1.17, 1.01, .78), smoothstep(.02, .55, y)); o = o * .84 + vec3(.052, .036, .027); float g = smoothstep(.30, 1.0, y); o += vec3(.34, .21, .10) * g * g; o += vec3(.030, .020, .010) * smoothstep(1., 18., length(p - cameraPosition));
    float a = T0 * .11; vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); vec2 q = vec2(dot(d, r), dot(d, u)); float leak = exp(-2.6 * length(q - vec2(-.95 + .10 * sin(a), .55 + .16 * sin(a * 1.7)))) * (.70 + .30 * sin(a * 2.3)); o += vec3(.46, .17, .045) * leak; o *= mix(vec3(.60, .47, .38), vec3(1.05), smoothstep(.52, .93, mid));
  } else if (m < 2.5) { /* a camcorder: cold, hard, the colour not quite where it belongs, a torn line that wanders up the picture */
    o = mix(vec3(y), o, 1.30); o = (o - .10) * 1.18 + .10; o *= vec3(.92, 1.0, 1.10); float e = asin(clamp(d.y, -1., 1.)), b = fract(T0 * .09) * 2.6 - 1.3, k = smoothstep(.055, .0, abs(e - b)); o += k * (hash12(vec2(floor(e * 260.), floor(T0 * 30.) + floor(d.x * 34.))) - .35) * .22; o += (hash12(vec2(floor(e * 300.), floor(T0 * 24.))) - .5) * .030; o = max(o, 0.) + vec3(.006, .008, .014); o *= mix(.70, 1., smoothstep(.55, .85, mid));
  } else if (m < 3.5) { /* a reel from an attic: brown, scratched, the lamp of the projector is not steady */
    float g = pow(max(y, 0.) * 1.18, .92); o = g * vec3(1.10, .90, .64) + vec3(.026, .018, .010); vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); float x = dot(d, r), n = floor(T0 * 11.), s = hash12(vec2(n, 3.)) * 1.4 - .7; o += step(hash12(vec2(n, 9.)), .22) * smoothstep(.0022, .0, abs(x - s - .004 * sin(d.y * 9.))) * .22; o *= mix(vec3(.22, .17, .12), vec3(1.), smoothstep(.55, .90, mid));
  } else if (m < 4.5) { float g = clamp((y - .13) * 1.45 + .115, 0., 2.); o = vec3(g) * mix(.55, 1.04, smoothstep(.50, .90, mid)); }
  else { /* a dream: pink and violet, no edges */ o = mix(vec3(y), o, .72); o = mix(o * vec3(.86, .82, 1.30) + vec3(.030, .016, .050), o * vec3(1.22, .92, 1.06), smoothstep(.03, .60, y)); float g = smoothstep(.22, .95, y); o += vec3(.30, .15, .26) * g * g; o = mix(o, vec3(.42, .27, .44), .30 * smoothstep(2., 24., length(p - cameraPosition))); o *= mix(vec3(.62, .50, .74), vec3(1.05), smoothstep(.52, .92, mid)); }
  return max(o, 0.) * uFilm.z; }
vec3 finish(vec3 c, float dist, vec3 p, float L) {
  if (dist < 55.) dist = length(p - cameraPosition);                                       // exact: between the corners of a big floor the given one is too large
  #ifndef POOLS
  if (uSoft > .5 && p.y < -.13) { float dp = -.13 - p.y, way = cameraPosition.y < -.13 ? dp * .6 + dist * .7 : dp * (1. + 1. / max(.30, abs(normalize(p - cameraPosition).y))); c = mix(c * exp(-way * vec3(.80, .125, .20)), vec3(.012, .150, .128) * L, 1. - exp(-way * .25)); }          // what is under water
  #endif
  if (uDay.z > .5) { float f = 1. - exp(-pow(dist * uFog.x * (1. + uMind * .9) * (1. + uFog.y * exp(-max(0., p.y) * .17)), 1.35)); vec3 d = normalize(p - cameraPosition); c = mix(c, skyOf(normalize(vec3(d.x, max(.012, d.y * .6), d.z))), f); c += c * smoothstep(.55, 1.8, dot(c, vec3(.3, .59, .11))) * uAir9.w * uShine9; }
  else { float f = 1. - exp(-pow(dist * uFog.x * uFar.y * (1. + uMind * .9), 1.7)); f = clamp(f * uFog.y, 0., 1.); float dk = mix(.006, 1., uPow); vec3 haze = uHaze * mix(.55, 1., gOut) * dk; c = mix(c, haze * (.35 + .65 * min(1., L * 1.4)), f); c = mix(c, uEdge * mix(.55, 1., gOut) * dk, smoothstep(uFar.x * .80, uFar.x * .985, dist));
  float g = min(L * L, 2.2) * gOut; c += uAir9.rgb * gTint * uShine9 * g * dist / (dist + 9.) * (1. - .8 * smoothstep(uFar.x * .5, uFar.x, dist)); c += c * smoothstep(.45, 1.7, dot(c, vec3(.3, .59, .11))) * uAir9.w * uShine9; }          // what is bright shines into the air before it, and into the lens
  c *= uGrade.x * 1.22; c = c * (1. + c * .09) / (1. + c * .55);                               // shoulder of old tape
  float y = dot(c, vec3(.3, .59, .11)); c = mix(vec3(y), c, 1.12 * uGrade.z * (1. - .55 * uMind)); c = mix(vec3(.18), c, uGrade.y); c = max(c, 0.); c.rgb = c * uCast + vec3(.0030, .0032, .0016) * mix(.25, 1., uDay.z > .5 ? 1. : uPow); if (uFilm.x > .5) c = film(c, p);
  return c; }
vec3 grain(vec3 c, vec2 fc) { return c + (hash12(fc + fract(uTime) * 61.) - .5) * uGrade.w * (1. - .62 * uNeon) * mix(.30, 1., uPow) * (.30 + .70 * smoothstep(0., .14, max(c.r, c.g))); }
`;
const VERT = /* glsl */`
varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vD; attribute float kind; varying float vK;
void main() { vL = position; vK = kind; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normal; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`;
const HEADF = /* glsl */`precision highp float; varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vD; varying float vK;` + COMMON;

const mats = []; export const setDefine = (k, v) => mats.forEach(m => { if (m.defines[k] !== v) { m.defines[k] = v; m.needsUpdate = true; } });
const CUT = /gl_Position = projectionMatrix \* (\w+);/, vert = s => (s.includes('cameraPosition') ? EYE : '') + (CUT.test(s) ? 'uniform vec4 uOb, uMid; uniform mat3 uWarp;\n' + s.replace(CUT, (a, v) => a + ' if (uMid.w > .5) { mat3 V9 = mat3(viewMatrix); vec3 e9 = (viewMatrix * vec4(uMid.xyz, 1.)).xyz; gl_Position = projectionMatrix * vec4(e9 + V9 * (uWarp * ((' + v + '.xyz - e9) * V9)), 1.); } if (abs(uOb.x) + abs(uOb.y) > .5) { vec3 gn = mat3(viewMatrix) * vec3(uOb.x, 0., uOb.y); gl_Position.z = .9 * (dot(gn, ' + v + '.xyz) - dot(gn, (viewMatrix * vec4(uOb.z, 1.2, uOb.w, 1.)).xyz)) - gl_Position.w; }') : s);
export function make(o) { const m = new T.ShaderMaterial({ vertexShader: vert(o.vs || VERT), fragmentShader: HEADF + o.fs, uniforms: { ...U, ...o.u }, defines: { NORMALS: 1, ...(o.fs.includes('const vec3 SUN = ') ? { POOLS: 1 } : {}), ...o.d }, ...o.m }); mats.push(m); return m; }

export function wallMat(t, dmg, tall) {
  const u = { tC: { value: t.wall_c }, tN: { value: t.wall_n }, tG: { value: t.wall_g }, tM: { value: t.macro } }, fs = /* glsl */`uniform sampler2D tC, tN, tG, tM;
void main() {
  vec3 n = normalize(vN); float y = vL.y; vec2 tg = vec2(n.z, -n.x); float along = abs(n.x) > .5 ? vL.z * -sign(n.x) : vL.x * sign(n.z); float plane = mod((abs(n.x) > .5 ? vL.x : vL.z) + .01, 24.) - .01;
  vec3 smp = vP + n * .1; vec4 l = lightAt(smp.xz); float L = l.x; vec3 col; float rough = .85, sheen = 0.; vec3 N = n;
  #ifdef TALL
  L = max(L, .42 * gOut);
  #endif
  vec3 V = normalize(vP - cameraPosition); float shade;
  if (vK < .5) {
    vec2 uv = vec2(along, y) / 1.2; col = texture2D(tC, uv).rgb; vec4 mac = texture2D(tM, vec2(along * .0833 + plane * .37, plane * .291 + y * .05)); vec4 mac2 = texture2D(tM, vec2(along * .4167 - plane * .13, y * .31 + plane * .7));
    vec3 g = texture2D(tG, vec2(along / 4.8 + floor(plane * 5. + .5) * .273, 1. - (y > 2.7 ? 1.3 : y) / 2.7)).rgb;
    float wet = smoothstep(.35, .75, mac.g + mac.r * .5), dirt = g.r * (.30 + .9 * mac.g) + mac2.g * .10, ring = g.g * smoothstep(.47, .66, mac.g * .7 + mac.b * .45);
    col *= mix(vec3(1.), vec3(.60, .55, .44), clamp(dirt * .62, 0., 1.)); col *= mix(vec3(1.), vec3(.66, .50, .28), clamp(ring * .42, 0., 1.)); col *= mix(vec3(1.), vec3(.5, .44, .36), g.b * .32); col *= .90 + .2 * mac2.g;
    #if NORMALS == 1
    vec3 nm = texture2D(tN, uv).rgb; vec2 q = (nm.rg - .5) * 2.; N = normalize(n + vec3(tg.x, 0., tg.y) * q.x * .8 - vec3(0., 1., 0.) * -q.y * .8); rough = nm.b;
    #endif
  } else if (vK < 1.5) { col = vec3(.30, .245, .125) * (.8 + .4 * texture2D(tM, vec2(along * .41, plane)).g); rough = .45; float s = texture2D(tG, vec2(along / 2.4, .9)).b; col *= 1. - .5 * s; col *= smoothstep(-.02, .035, y) * .55 + .45; }
  else if (vK < 2.5) { col = texture2D(tC, vL.xz / 1.2).rgb * .82; }
  else if (vK < 3.5) { vec4 mac = texture2D(tM, vec2(along * .9 + plane, y * .7)); col = vec3(.47, .435, .35) * (.84 + .28 * mac.g); float sx = abs(fract(along / .8 + .5) - .5) * .8, sy = abs(fract(y / .3 + .5) - .5) * .3, jo = smoothstep(.030, .024, sx); col = mix(col, vec3(.62, .60, .53) * (.9 + .2 * mac.r), jo * .75); float sc = smoothstep(.012, .008, length(vec2(abs(fract(along / .4 + .25) - .5) * .4 - .0, sy))); col = mix(col, vec3(.64, .62, .55), sc * .8); rough = .95; }
  else if (vK < 4.5) { vec4 mac = texture2D(tM, vec2(along * .7, y * .8 + plane)); float w = sin(along * 62.); col = vec3(.21, .215, .20) * (.8 + .4 * mac.g) * (.86 + .14 * w); col = mix(col, vec3(.20, .11, .06), smoothstep(.45, .8, mac.b + mac.r * .4) * .8); N = normalize(n + vec3(tg.x, 0., tg.y) * cos(along * 62.) * .5); rough = .4; float sx = abs(fract(along / .8 + .5) - .5) * .8; col *= mix(1., .5, smoothstep(.006, .002, sx)); }
  else if (vK > 5.5) { vec4 mac = texture2D(tM, vec2(along * .5 + plane, y * .5)), m3 = texture2D(tM, vec2(along * 1.3, y * 4.3 + plane)); float b = fract(y / .165), h = hash12(vec2(floor(y / .165), floor(along / 2.3 + floor(y / .165) * .37) + plane)); col = mix(vec3(.50, .49, .42), vec3(.42, .42, .37), h) * (.84 + .3 * mac.g); col = mix(col, vec3(.21, .165, .105), smoothstep(.60, .72, m3.b * .5 + mac.b * .55)); col *= .50 + .50 * smoothstep(.0, .10, b); N = normalize(n + vec3(0., -.28 * smoothstep(.2, .0, b), 0.)); rough = .7; }
  else { vec4 mac = texture2D(tM, vec2(along * 2.1, y * 1.7)); float e = abs(fract(along * 5.) - .5); col = mix(vec3(.60, .58, .52), vec3(.50, .36, .20) * (.8 + .4 * texture2D(tM, vec2(along * 6., y * .4)).g), step(e, .42)); col *= .8 + .35 * mac.g; rough = .95; }
  #ifdef DMG
  vec2 mm = texture2D(tMask, vMu).rg; float jag = (texture2D(tM, vL.xy * 1.9 + vL.zx * 1.7).g - .5) * .34 + (hash12(floor(vec2(along, y) * 260.)) - .5) * .10; float hp = mm.r + jag * (1. - mm.r) * 1.6;
  if (vK < .5 && !(vIn > .5)) { if (hp < .43) discard; float px = 1. / 1024.; vec2 gd = vec2(texture2D(tMask, vMu + vec2(px, 0.)).r - texture2D(tMask, vMu - vec2(px, 0.)).r, texture2D(tMask, vMu + vec2(0., px)).r - texture2D(tMask, vMu - vec2(0., px)).r); N = normalize(N - vec3(tg.x, 0., tg.y) * gd.x * 1.6 - vec3(0., gd.y * 1.6, 0.)); float bare = smoothstep(.70, .60, hp); vec3 paper = vec3(.40, .33, .22), gy = vec3(.74, .72, .66) * (.85 + .3 * hash12(floor(vec2(along, y) * 420.))); col = mix(col, mix(paper, gy, smoothstep(.60, .50, hp)), bare); col *= 1. - .30 * smoothstep(.98, .80, hp) * smoothstep(.62, .74, hp); }
  else if (vIn > .5) { if (vIn < 1.5) { if (hp < .43) discard; vec4 mac = texture2D(tM, vec2(along * .9, y * .7)); col = vec3(.42, .355, .26) * (.75 + .4 * mac.g); rough = .95; } else { vec4 mac = texture2D(tM, vec2(along * 1.7, y * 1.9)); col = vec3(.33, .32, .285) * (.62 + .8 * mac.g) * (.85 + .3 * hash12(floor(vec2(along, y) * 90.))); rough = .95; } }
  col = mix(col, vec3(.16, .012, .008) * (.7 + .6 * hash12(floor(vec2(along, y) * 300.))), clamp(mm.g * 1.25 - .1, 0., .92));
  #endif
  float dirl = dot(N.xz, l.yz); shade = L * (.60 + .62 * dirl + .26 * N.y);
  shade *= (1. - .40 * exp(-y / .11)) * (1. - .34 * exp(-abs(CEIL - y) / (y > CEIL ? .05 : .16))) * mix(1., .86, smoothstep(1.7, 2.7, y)) * (1. - .10 * smoothstep(1.2, 0., y));
  vec3 bounceTint = mix(vec3(1.), vec3(1.05, .93, .66), smoothstep(1.4, 0., y) * .7);
  vec3 c = col * LAMP * bounceTint * shade * 1.42;
  float fres = pow(1. - abs(dot(V, N)), 4.); c += LAMP * L * fres * .075 * (1. - rough * .6);
  if (vK > .5 && vK < 1.5) c += mirror(vP, V, N, .5) * .05;
  c += col * torch(vP, N);
  gl_FragColor = vec4(grain(finish(c, vD, vP, L), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}`;
  if (!dmg) return make({ u, fs, d: tall ? { TALL: 1 } : {} });
  return make({ u: { ...u, tMask: { value: dmg } }, d: { DMG: 1 }, m: { side: T.DoubleSide }, vs: VERT.replace('void main() {', 'attribute vec3 mu; varying vec2 vMu; varying float vIn; void main() { vMu = mu.xy; vIn = mu.z;'), fs: 'uniform sampler2D tMask; varying vec2 vMu; varying float vIn;' + fs });
}
export function floorMat(t) {
  return make({ u: { tC: { value: t.carpet_c }, tN: { value: t.carpet_n }, tM: { value: t.macro } }, fs: /* glsl */`uniform sampler2D tC, tN, tM;
void main() {
  vec4 l = lightAt(vP.xz); float L = l.x; vec2 uv = vL.xz; vec3 col = texture2D(tC, uv).rgb; vec3 m = texture2D(tM, uv / 12.).rgb, m2 = texture2D(tM, uv.yx / 4. + .31).rgb; float far = smoothstep(5., 22., vD);
  col = mix(col, col * (.80 + .4 * texture2D(tC, uv * .125).g * 3.), .5 * (1. - far) + .2); vec3 N = vec3(0., 1., 0.);
  #if NORMALS == 1
  vec2 q = (texture2D(tN, uv).rg - .5) * 2. * (1. - far); N = normalize(vec3(q.x, 1., q.y));
  #endif
  float damp = clamp(m.r * 1.15 + m2.r * .25 - .36, 0., 1.), stain = clamp(m.b * .8 + m2.b * .45 - .22, 0., 1.);
  col *= mix(1., .58, damp * .8); col *= mix(vec3(1.), vec3(.60, .48, .35), stain * .55); col *= .86 + .28 * m.g; col *= mix(1., .90 + .2 * m2.g, .8);
  float shade = L * (.90 + .75 * dot(N.xz, l.yz)); vec3 c = col * LAMP * shade * 1.42; vec3 V = normalize(vP - cameraPosition);
  float fres = .02 + .30 * pow(1. - max(0., -V.y), 5.); c += mirror(vP, V, normalize(mix(vec3(0., 1., 0.), N, .22)), mix(.9, .25, damp)) * (fres * (.25 + 2.2 * damp) + .035 * damp) * L;
  c += col * torch(vP, N); gl_FragColor = vec4(grain(finish(c, vD, vP, L), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}` });
}
export function ceilMat(t, high) {
  return make({ d: high ? { HIGH: 1 } : {}, u: { tC: { value: t.ceil_c }, tN: { value: t.ceil_n }, tM: { value: t.macro } }, fs: /* glsl */`uniform sampler2D tC, tN, tM; uniform vec4 uHall[2];
void main() {
  #ifndef HIGH
  for (int i = 0; i < 2; i++) { vec4 q = uHall[i]; if (vP.x > q.x && vP.z > q.y && vP.x < q.z && vP.z < q.w) discard; }
  #endif
  vec4 l = lightAt(vP.xz); float L = l.x; vec2 uv = vL.xz / 1.2;
  #ifdef HIGH
  L = max(L, .62 * gOut);
  #endif
  vec3 col = texture2D(tC, uv).rgb; vec2 tile = floor(vL.xz / .6); float h = hash12(mod(tile, 40.) + 3.1); vec3 m = texture2D(tM, vL.xz / 12. + .17).rgb, m2 = texture2D(tM, vL.zx / 3. + h * .7).rgb;
  float st = clamp(m2.b * 1.3 * step(.80, h) + m.b * .75, 0., 1.); col *= mix(vec3(1.), vec3(.60, .44, .24), st * .5); col *= .90 + .16 * fract(h * 7.7) - .12 * step(.93, fract(h * 13.3)); vec3 N = vec3(0., -1., 0.);
  #if NORMALS == 1
  vec2 q = (texture2D(tN, uv).rg - .5) * 2.; N = normalize(vec3(q.x, -1., q.y));
  #endif
  vec2 s = lampAt(vP.xz); float shade = L * (.46 + .5 * dot(N.xz, l.yz)) + s.g * .30 * gOut; vec3 c = col * LAMP * vec3(1.02, .95, .74) * shade * 1.15; vec3 V = normalize(vP - cameraPosition);
  c += col * torch(vP, N); gl_FragColor = vec4(grain(finish(c, vD, vP, L), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}` });
}
// lamps: one instanced quad each, instance colour = strength, state
export function lampMat(t) {
  return make({ u: { tM: { value: t.macro } }, vs: /* glsl */`attribute vec4 lamp; attribute vec2 st; varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vD; varying float vK; varying vec2 vS;
void main() { vec3 p = vec3(lamp.x, ${(H - 0.006).toFixed(3)} + lamp.y, lamp.z) + vec3(position.x * 1.2, 0., position.z * .6) * (1. + step(1., lamp.y)); vS = st; vL = position; vN = vec3(0., -1., 0.); vec3 o = (modelMatrix * vec4(lamp.xyz, 1.)).xyz; vK = fract(sin(dot(floor(o.xz * 5. + .5), vec2(12.9898, 78.233))) * 4375.85); vP = (modelMatrix * vec4(p, 1.)).xyz; vec4 mv = modelViewMatrix * vec4(p, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,
    // a fitting for two tubes, sunk into the ceiling: a painted frame with its latches, a cover of ribbed plastic, and behind that the tubes, which move when one walks under them. The broken ones have burnt out, lost their cover or a tube, or have a hole in them
    fs: /* glsl */`uniform sampler2D tM; varying vec2 vS;
float ridge(vec2 p, vec2 a, vec2 b) { vec2 q = p - a, e = b - a; return length(q - e * clamp(dot(q, e) / dot(e, e), 0., 1.)); }
void main() { vec2 m = vL.xz * vec2(1.2, .6); vec2 a = vec2(.6, .3) - abs(m); float e = min(a.x, a.y), fw = fwidth(m.x) + fwidth(m.y); vec4 l = lightAt(vP.xz); vec3 V = normalize(vP - cameraPosition), amb = LAMP * (.05 * mix(.02, 1., uPow) + l.x * .62), c; float st = floor(vS.x + .5), h = vK, h2 = fract(h * 29.3); bool dead = st < .5, half1 = st > 1.5 && st < 2.5, bad = st > 2.5; float on = dead ? 0. : (half1 ? .34 : (bad ? uFlick * .97 + .02 : 1.)); on *= vS.y * mix(.04 * uPow, 1., gOut); vec3 mac = texture2D(tM, m * .9 + h * 7.).rgb, K = vec3(1.02, .985, .80);
  float side = h > .5 ? 1. : -1.; bool bare = dead && fract(h * 13.7) < .42; vec2 in9 = V.xz / max(.22, abs(V.y)), t = m + in9 * .038, back = m + in9 * .085;          // where the eye meets the tubes, and the tray behind them
  if (e < .024) { // the frame: a bevel, mitred corners, and two latches on the one long side that it hangs open from
    float b = smoothstep(.024, .018, e), mit = smoothstep(fw * .8 + .0006, .0, abs(a.x - a.y)) * step(max(a.x, a.y), .026); c = vec3(.70, .69, .62) * amb * (.80 + .22 * mac.g) * mix(.35, 1., b) * mix(1., .72, smoothstep(.006, .0, e)) * (a.x < a.y ? .93 : 1.) * (1. - .45 * mit);
    vec2 q = vec2(abs(abs(m.x) - .36), m.y * side - .288); float la = smoothstep(.0025, .0, max(q.x - .020, abs(q.y) - .0075)); c = mix(c, vec3(.52, .51, .47) * amb * (q.y > .004 ? .55 : 1.1), la); c = mix(c, vec3(.30, .17, .08) * amb, smoothstep(.62, .80, mac.b + .25 * mac.r) * .55); c += K * on * .26 * b; }
  else if (bare) { // no cover: a white tray that goes up into the ceiling, the box for the wires, and two dead tubes, or one and an empty pair of sockets
    vec2 w = vec2(.576, .276); bool wall = abs(back.x) > w.x || abs(back.y) > w.y; vec2 B = clamp(back, -w, w); float y = abs(B.y), deep = wall ? .62 : 1.; c = vec3(.74, .73, .67) * amb * deep * (y < .045 ? 1.02 : mix(.52, .86, smoothstep(.05, .27, y))) * (.80 + .28 * mac.g); c *= 1. - .55 * smoothstep(.010, .0, abs(y - .048)) - .30 * smoothstep(.05, .0, w.x - abs(B.x)); c = mix(c, vec3(.16, .10, .05) * amb, smoothstep(.60, .82, mac.r * .6 + mac.b * .6) * .6);
    if (y < .045) { float lb = smoothstep(.002, .0, max(abs(B.x + .12) - .07, y - .024)); c = mix(c, vec3(.78, .76, .66) * amb * (1. - .5 * step(.62, fract(B.y * 130.)) * step(abs(B.x + .12), .055)), lb); c *= 1. - .6 * smoothstep(.006, .003, abs(length(vec2(abs(B.x) - .42, B.y)) - .004)); }          // its label, and a screw at each end
    bool lost = h2 > .45; float s1 = sign(t.y), d = abs(abs(t.y) - .145), sd = abs(abs(back.y) - .145); bool here = !(lost && s1 * side > 0.); if (here) c *= 1. - .45 * smoothstep(.055, .014, sd) * step(.05, y);          // the shadow it throws on the tray
    if (abs(t.x) > .535 && d < .027) c = vec3(.66, .65, .60) * amb * (.55 + .35 * smoothstep(.027, .012, d)) * (1. - .7 * smoothstep(.006, .003, abs(abs(t.y) - .145 - .0)) * step(.548, abs(t.x)) * (here ? 0. : 1.));          // sockets
    else if (here && d < .0185) { float q = d / .0185, sh = sqrt(1. - q * q), en = smoothstep(.40, .525, abs(t.x)); vec3 tb = vec3(.84, .84, .80) * (.34 + .66 * sh); tb = mix(tb, vec3(.085, .070, .060) * (.5 + .7 * sh), en * .95); if (abs(t.x) > .518) tb = vec3(.50, .49, .45) * (.35 + .8 * sh); c = tb * amb * 1.10 + LAMP * l.x * .16 * smoothstep(.86, 1., sh) * (1. - en); } }
  else { // ribbed plastic: little pyramids, each throws the tube a little to its own side; soft from further away
    vec2 p = m / .0125, g2 = fract(p) - .5, f = abs(g2) * 2.; float fine = 1. - smoothstep(.2, .9, fw / .0125), rel = (max(f.x, f.y) - .66) * fine; t += sign(g2) * .0075 * fine; float d = abs(abs(t.y) - .145), ends = smoothstep(.565, .46, abs(t.x)), lit = half1 ? smoothstep(-.10, .09, t.y * side) : 1., core = exp(-d * d / .00085) * ends, wide = exp(-d * d / .0085) * ends;
    vec3 pl = vec3(.74, .715, .60) * (.93 + .12 * mac.g); float rim = 1. - .34 * smoothstep(.055, .0, e - .024), old = smoothstep(.50, .9, mac.r * .7 + mac.b * .5), burnt = exp(-d * d / .0014) * exp(-pow((abs(t.x) - .49) / .050, 2.));
    vec3 off = pl * amb * rim * (1. + rel * .24) * (1. - .16 * core) * (1. - (dead ? .72 : .46) * burnt) * (1. - .10 * smoothstep(.05, .035, abs(t.y))); off = mix(off, off * vec3(.82, .72, .48), old * .6); if (dead) off *= .84;
    if (half1) K = mix(vec3(1.0, .88, .66), vec3(1.15, .50, .20), smoothstep(.30, .52, abs(t.x))); if (bad) K = mix(K, vec3(1.25, .55, .20), (1. - uFlick) * smoothstep(.34, .50, abs(t.x)));          // one that will not start glows at its ends
    float dust = smoothstep(.045, .0, a.y - .024) * (.35 + .65 * mac.g) * .5 + smoothstep(.06, .0, a.x - .024) * .25; c = off * (1. - .35 * dust) + K * on * rim * (1. + rel * .20) * (1. - .28 * dust) * mix(vec3(1.), vec3(1., .90, .66), old * .55) * (lit * (.46 + .52 * wide + 1.35 * core - .10 * smoothstep(.05, .03, abs(t.y))) * (half1 ? 1.6 : 1.) + (1. - lit) * .16);
    if (bad) c += K * .30 * (1. - uFlick) * burnt * vS.y * gOut;
    if (dead && h2 < .62) { // something has hit it: cracks that run to the frame, and a piece that is missing
      vec2 o = vec2(mix(-.36, .36, fract(h * 53.1)), mix(-.09, .09, fract(h * 71.7))), q = m - o; float an = atan(q.y, q.x), rr = length(q), ja = .055 + .030 * sin(an * 3. + h * 40.) + .018 * sin(an * 7. + h * 90.); float r9 = 9.; for (int i = 0; i < 5; i++) { float A = float(i) * 1.2566 + h * 6. + .5 * sin(float(i) * 2.7 + h * 50.); vec2 k1 = o + vec2(cos(A), sin(A)) * .13, k2 = k1 + vec2(cos(A + .5 * sin(h * 77. + float(i) * 1.9)), sin(A + .5 * sin(h * 77. + float(i) * 1.9))) * .42; r9 = min(r9, min(ridge(m, o, k1), ridge(m, k1, k2))); }
      float cr = smoothstep(.0011 + fw * .6, .0, r9); c = mix(c, c * .35 + amb * .10, cr * .85); c += amb * .55 * smoothstep(.0032 + fw, .0016, r9) * (1. - cr) * .5; if (rr < ja) { float td = abs(abs(t.y) - .145), q2 = td / .0185; vec3 ins = vec3(.60, .59, .54) * amb * .34 * (.7 + .4 * mac.g); if (q2 < 1.) ins = mix(vec3(.80, .80, .76), vec3(.10, .085, .07), smoothstep(.40, .50, abs(t.x))) * (.3 + .6 * sqrt(1. - q2 * q2)) * amb * .8; c = ins; c += amb * .75 * smoothstep(.0045, .001, ja - rr); } }
    vec2 bc = floor(m / .06), bf = fract(m / .06) - .5; float bh = hash12(bc + floor(h * 97.)); vec2 bo = vec2(fract(bh * 37.), fract(bh * 91.)) - .5; float bug = smoothstep(.060, .030, length((bf - bo * .7) * vec2(1., 1.5))) * step(.86, bh) * smoothstep(.10, .03, min(a.x, a.y) - .024 + (bh - .95) * 1.2); c *= 1. - .74 * bug; }
  c *= mix(.78, 1., abs(V.y)); c += vec3(.74, .72, .62) * mix(1., .30, uPow) * torch(vP, vec3(0., -1., 0.)); gl_FragColor = vec4(finish(c, vD * mix(1., .72, min(1., on)), vP, l.x), 1.);
  #include <colorspace_fragment>
}`, m: { side: T.DoubleSide } });
}
// the same under the openings in the roof of the pools: daylight that stands in the damp air
export function skyHalo() {
  return make({ vs: /* glsl */`attribute vec4 lamp; attribute vec2 st; varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vD; varying float vK; varying vec3 vH; uniform float uPow, uCeil, uShine9;
void main() { vec4 c = modelViewMatrix * vec4(lamp.x, uCeil - .95, lamp.z, 1.); float d = length(c.xyz); vL = position; vN = vec3(0.); vK = 0.; vD = d; vP = (modelMatrix * vec4(lamp.x, uCeil - .95, lamp.z, 1.)).xyz; vec4 q = c; q.xyz *= 1. - min(1.2, d * .15) / max(d, .01); q.xy += position.xz * vec2(9.5, 5.6) * (1. + d * .012); gl_Position = projectionMatrix * q; float k9 = smoothstep(.60, .34, (vP.y - cameraPosition.y) / max(d, .1)) * uPow * uShine9 * smoothstep(2., 7., d) * (1. - smoothstep(34., 50., d)) * .30; vH = vec3(1., 1.06, .98) * k9; if (k9 < .004) gl_Position = vec4(0., 0., -9., 1.); }`,
    fs: /* glsl */`varying vec3 vH;
void main() { float a = max(0., 1. - length(vL.xz) * 2.); gl_FragColor = vec4(vH * a * a, 1.); }`, m: { transparent: true, depthWrite: false, blending: T.AdditiveBlending } });
}
// and round the lamps of the hotel. at: where one hangs, and how large it is
export function lampGlow() {
  return make({ vs: /* glsl */`attribute vec4 at; varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vD; varying float vK; varying vec3 vH; uniform float uPow, uShine9; uniform vec4 uOut;
void main() { vec4 c = modelViewMatrix * vec4(at.xyz, 1.); float d = length(c.xyz); vL = position; vN = vec3(0.); vK = 0.; vD = d; vP = (modelMatrix * vec4(at.xyz, 1.)).xyz; vec4 q = c; q.xyz *= 1. - min(.30, d * .1) / max(d, .01); q.xy += position.xz * at.w * (1. + d * .03); gl_Position = projectionMatrix * q; float k9 = uPow * uShine9 * mix(uOut.w, 1., smoothstep(uOut.z * .75, uOut.z, distance(vP.xz, uOut.xy))) * smoothstep(.5, 1.6, d) * (1. - smoothstep(24., 46., d)) * .42; vH = vec3(1., .70, .36) * k9; if (k9 < .004) gl_Position = vec4(0., 0., -9., 1.); }`,
    fs: /* glsl */`varying vec3 vH;
void main() { float a = max(0., 1. - length(vL.xz) * 2.); gl_FragColor = vec4(vH * a * a * (.55 + .45 * a), 1.); }`, m: { transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide } });
}
// the veil a cheap lens puts round a bright lamp
export function haloMat() {
  return make({ vs: /* glsl */`attribute vec4 lamp; attribute vec2 st; varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vD; varying float vK; varying vec3 vH; uniform float uHalo, uFlick, uPow; uniform vec4 uOut; uniform vec3 uLamp;
void main() { vec4 c = modelViewMatrix * vec4(lamp.x, ${(H - 0.10).toFixed(3)} + lamp.y, lamp.z, 1.); float d = length(c.xyz); float s = (1.30 + d * .048) * uHalo; vL = position; vN = vec3(0.); vK = 0.; vD = d; vP = (modelMatrix * vec4(lamp.x, 2.6, lamp.z, 1.)).xyz; vec4 q = c; q.xyz *= 1. - min(.35, d * .1) / max(d, .01); q.xy += position.xz * vec2(2.3, 1.25) * s; gl_Position = projectionMatrix * q; float out9 = uPow * mix(uOut.w, 1., smoothstep(uOut.z * .75, uOut.z, distance(vP.xz, uOut.xy))), k9 = smoothstep(.40, .20, (vP.y - cameraPosition.y) / max(d, .1)) * /* right overhead it would be cut off by the ceiling */ (st.x < 1.5 ? 1. : (st.x < 2.5 ? .3 : uFlick)) * st.y * out9 * smoothstep(.6, 2.2, d) * (1. - smoothstep(20., 44., d) * .8) * .36; vH = uLamp * vec3(1., .97, .82) * k9; if (st.x < .5 || k9 < .004) gl_Position = vec4(0., 0., -9., 1.); }`,
    fs: /* glsl */`varying vec3 vH;
void main() { float a = max(0., 1. - length(vL.xz) * 2.); gl_FragColor = vec4(vH * (a * a * (.86 + .14 * a)), 1.); }`,
    u: { uHalo: { value: 1 } }, m: { transparent: true, depthWrite: false, blending: T.AdditiveBlending } });
}
