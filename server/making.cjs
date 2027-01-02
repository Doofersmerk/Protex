var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/server/making.js
var making_exports = {};
__export(making_exports, {
  LIM: () => LIM,
  check: () => check,
  clean: () => clean,
  total: () => total
});
module.exports = __toCommonJS(making_exports);

// src/make/shapes.js
var PI = Math.PI;
var TAU = PI * 2;
var sin = Math.sin;
var cos = Math.cos;
var piece = (v, f, s = 0) => ({ v, f, s });
function pull(P, ax, a, b, s = 0) {
  let area = 0;
  P.forEach((p, i) => {
    const q = P[(i + 1) % P.length];
    area += p[0] * q[1] - q[0] * p[1];
  });
  if (area < 0) P = [...P].reverse();
  const n = P.length, at = (p, t) => ax === "y" ? [p[0], t, -p[1]] : ax === "x" ? [t, p[1], -p[0]] : [p[0], p[1], t], v = [...P.map((p) => at(p, a)), ...P.map((p) => at(p, b))], f = [];
  f.push(P.map((_, i) => n + i));
  f.push(P.map((_, i) => n - 1 - i));
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    f.push([i, j, n + j, n + i]);
  }
  return piece(v, f, s);
}
var bx = (x0, y0, z0, x1, y1, z1) => pull([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], "z", z0, z1);
var ngon = (n, r = 0.5, t = 0, rz = r) => Array.from({ length: n }, (_, i) => [cos(t + i / n * TAU) * r, sin(t + i / n * TAU) * rz]);
function cone(n, r0, r1, y0, y1, s = 1, t = 0, dx = 0) {
  const v = [], f = [], R2 = (r, y, o) => {
    for (let i = 0; i < n; i++) v.push([cos(t + i / n * TAU) * r + o, y, sin(t + i / n * TAU) * r]);
  };
  R2(r0, y0, 0);
  if (r1 > 0) R2(r1, y1, dx);
  else v.push([dx, y1, 0]);
  f.push(Array.from({ length: n }, (_, i) => i));
  if (r1 > 0) f.push(Array.from({ length: n }, (_, i) => 2 * n - 1 - i));
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    f.push(r1 > 0 ? [j, i, n + i, n + j] : [j, i, n]);
  }
  return piece(v, f, s);
}
function ball(n, m, y0 = -0.5, y1 = 0.5) {
  const v = [], f = [], a = [], t0 = Math.asin(Math.max(-1, y0 * 2)), t1 = Math.asin(Math.min(1, y1 * 2));
  for (let j = 0; j <= m; j++) {
    const t = t0 + (t1 - t0) * j / m, r = cos(t) * 0.5, y = sin(t) * 0.5;
    if (r < 1e-4) {
      a.push([v.length]);
      v.push([0, y, 0]);
    } else {
      a.push(Array.from({ length: n }, (_, i) => v.length + i));
      for (let i = 0; i < n; i++) v.push([cos(i / n * TAU) * r, y, sin(i / n * TAU) * r]);
    }
  }
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
    const k = (i + 1) % n, A = a[j], B = a[j + 1];
    if (A.length === 1) f.push([A[0], B[i], B[k]]);
    else if (B.length === 1) f.push([A[k], A[i], B[0]]);
    else f.push([A[k], A[i], B[i], B[k]]);
  }
  if (a[0].length > 1) f.push([...a[0]]);
  if (a[m].length > 1) f.push([...a[m]].reverse());
  return piece(v, f, 1);
}
var arc = (r0, r1, t0, t1, n, ax, a, b, sx = 1, sy = 1, ox = 0, oy = 0) => Array.from({ length: n }, (_, i) => {
  const p = t0 + (t1 - t0) * i / n, q = t0 + (t1 - t0) * (i + 1) / n;
  return pull([[cos(p) * r0 * sx + ox, sin(p) * r0 * sy + oy], [cos(p) * r1 * sx + ox, sin(p) * r1 * sy + oy], [cos(q) * r1 * sx + ox, sin(q) * r1 * sy + oy], [cos(q) * r0 * sx + ox, sin(q) * r0 * sy + oy]], ax, a, b, 2);
});
var hull = (v, f) => piece(v, f);
var many = (L, ax, a, b) => L.map((P) => pull(P, ax, a, b));
var R4 = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
var steps = (n, open) => Array.from({ length: n }, (_, i) => bx(-0.5, open ? -0.5 + (i + 1) / n - Math.min(0.06, 0.8 / n) : -0.5, 0.5 - (i + 1) / n, 0.5, -0.5 + (i + 1) / n, 0.5 - i / n));
var tube = (n, r0, r1, a, b) => arc(r0, r1, 0, TAU, n, "y", a, b);
var move = (P, x, y, z, k = 1) => ({ ...P, v: P.v.map((p) => [p[0] * k + x, p[1] * k + y, p[2] * k + z]) });
var sz = (P, a, b, c) => ({ ...P, v: P.v.map((p) => [p[0] * a, p[1] * b, p[2] * c]) });
var torus = (n, m, R2, r) => {
  const o = [];
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU, b = (i + 1) / n * TAU, v = [];
    for (const t of [a, b]) for (let j = 0; j < m; j++) {
      const q = j / m * TAU, e = R2 + cos(q) * r;
      v.push([cos(t) * e, sin(q) * 0.5, sin(t) * e]);
    }
    const f = [Array.from({ length: m }, (_, j) => j), Array.from({ length: m }, (_, j) => 2 * m - 1 - j)];
    for (let j = 0; j < m; j++) {
      const k = (j + 1) % m;
      f.push([k, j, m + j, m + k]);
    }
    o.push(piece(v, f, 2));
  }
  return o;
};
function fit(L) {
  const lo = [9, 9, 9], hi = [-9, -9, -9];
  for (const p of L) for (const v of p.v) for (let i = 0; i < 3; i++) {
    lo[i] = Math.min(lo[i], v[i]);
    hi[i] = Math.max(hi[i], v[i]);
  }
  for (const p of L) p.v = p.v.map((v) => v.map((c, i) => (c - lo[i]) / (hi[i] - lo[i]) - 0.5));
  return L;
}
var S = {};
var add = (k, n, c, size, parts, o = {}) => {
  S[k] = { k, n, c, size, parts: fit(parts.map(right)), ...o };
};
function right(p) {
  const m = [0, 1, 2].map((i) => p.v.reduce((a, q) => a + q[i], 0) / p.v.length);
  p.f = p.f.map((f) => {
    const [a, b, c] = f.map((i) => p.v[i]);
    let nx = 0, ny = 0, nz = 0;
    f.forEach((i, j) => {
      const q = p.v[i], r = p.v[f[(j + 1) % f.length]];
      nx += (q[1] - r[1]) * (q[2] + r[2]);
      ny += (q[2] - r[2]) * (q[0] + r[0]);
      nz += (q[0] - r[0]) * (q[1] + r[1]);
    });
    void b;
    void c;
    return nx * (a[0] - m[0]) + ny * (a[1] - m[1]) + nz * (a[2] - m[2]) < 0 ? [...f].reverse() : f;
  });
  return p;
}
var H1 = 2.7;
add("wall", "Wall", "Walls", [3, H1, 0.2], [bx(-0.5, -0.5, -0.5, 0.5, 0.5, 0.5)]);
add("wallthin", "Thin wall", "Walls", [3, H1, 0.08], [bx(-0.5, -0.5, -0.5, 0.5, 0.5, 0.5)]);
add("wallhalf", "Half wall", "Walls", [3, 1.04, 0.2], [bx(-0.5, -0.5, -0.5, 0.5, 0.5, 0.5)]);
add("doorway", "Wall with a doorway", "Walls", [3, H1, 0.2], [bx(-0.5, -0.5, -0.5, -0.18, 0.5, 0.5), bx(0.18, -0.5, -0.5, 0.5, 0.5, 0.5), bx(-0.18, 0.28, -0.5, 0.18, 0.5, 0.5)]);
add("opening", "Wall with a wide opening", "Walls", [4, H1, 0.2], [bx(-0.5, -0.5, -0.5, -0.36, 0.5, 0.5), bx(0.36, -0.5, -0.5, 0.5, 0.5, 0.5), bx(-0.36, 0.3, -0.5, 0.36, 0.5, 0.5)]);
add("window", "Wall with a window", "Walls", [3, H1, 0.2], [bx(-0.5, -0.5, -0.5, -0.22, 0.5, 0.5), bx(0.22, -0.5, -0.5, 0.5, 0.5, 0.5), bx(-0.22, -0.5, -0.5, 0.22, -0.16, 0.5), bx(-0.22, 0.24, -0.5, 0.22, 0.5, 0.5)]);
add("windows3", "Wall with three slits", "Walls", [3, H1, 0.2], [bx(-0.5, -0.5, -0.5, 0.5, 0.05, 0.5), bx(-0.5, 0.32, -0.5, 0.5, 0.5, 0.5), ...[-0.5, -0.22, 0.06, 0.34].map((x, i) => bx(x, 0.05, -0.5, x + 0.16, 0.32, 0.5))]);
add("archwall", "Wall with an arch", "Walls", [3, H1, 0.25], [bx(-0.5, -0.5, -0.5, -0.22, 0.5, 0.5), bx(0.22, -0.5, -0.5, 0.5, 0.5, 0.5), ...Array.from({ length: 8 }, (_, i) => {
  const a = PI - PI * i / 8, b = PI - PI * (i + 1) / 8, X = [cos(a) * 0.22, cos(b) * 0.22], Y = [0.06 + sin(a) * 0.24, 0.06 + sin(b) * 0.24];
  return pull([[X[0], Y[0]], [X[1], Y[1]], [X[1], 0.5], [X[0], 0.5]], "z", -0.5, 0.5, 0);
})]);
add("curve", "Curved wall, a quarter", "Walls", [3, H1, 3], arc(0.933, 1, 0, PI / 2, 10, "y", -0.5, 0.5, 1, 1, -0.5, -0.5));
add("halfround", "Curved wall, a half", "Walls", [4, H1, 2], arc(0.45, 0.5, 0, PI, 16, "y", -0.5, 0.5, 1, 2, 0, -0.5));
add("roundroom", "Round room", "Walls", [5, H1, 5], arc(0.465, 0.5, 0.22, TAU - 0.22, 22, "y", -0.5, 0.5));
add("corner", "Corner", "Walls", [2, H1, 2], [bx(-0.5, -0.5, -0.5, 0.5, 0.5, -0.4), bx(-0.5, -0.5, -0.4, -0.4, 0.5, 0.5)]);
add("tee", "T of walls", "Walls", [3, H1, 1.6], [bx(-0.5, -0.5, -0.5, 0.5, 0.5, -0.375), bx(-0.033, -0.5, -0.375, 0.033, 0.5, 0.5)]);
add("cross", "Cross of walls", "Walls", [3, H1, 3], [bx(-0.5, -0.5, -0.033, 0.5, 0.5, 0.033), bx(-0.033, -0.5, -0.5, 0.033, 0.5, -0.033), bx(-0.033, -0.5, 0.033, 0.033, 0.5, 0.5)]);
add("nook", "Three walls", "Walls", [2.4, H1, 2], [bx(-0.5, -0.5, -0.5, 0.5, 0.5, -0.4), bx(-0.5, -0.5, -0.4, -0.417, 0.5, 0.5), bx(0.417, -0.5, -0.4, 0.5, 0.5, 0.5)]);
add("zig", "Zigzag wall", "Walls", [4, H1, 1], Array.from({ length: 4 }, (_, i) => {
  const a = -0.5 + i / 4, b = a + 0.25, u = i % 2;
  return pull([[a, u ? 0.4 : -0.5], [a, u ? 0.5 : -0.4], [b, u ? -0.4 : 0.5], [b, u ? -0.5 : 0.4]].map((p) => p), "y", -0.5, 0.5);
}));
add("slant", "Wall cut off at an angle", "Walls", [3, H1, 0.2], [pull([[-0.5, -0.5], [0.5, -0.5], [0.5, -0.1], [-0.5, 0.5]], "z", -0.5, 0.5)]);
add("battle", "Wall with teeth", "Walls", [3, 1.6, 0.25], [bx(-0.5, -0.5, -0.5, 0.5, 0.2, 0.5), ...[-0.5, -0.125, 0.25].map((x) => bx(x, 0.2, -0.5, x + 0.25, 0.5, 0.5))]);
add("bars", "Bars", "Walls", [2, H1, 0.08], [bx(-0.5, -0.5, -0.5, 0.5, -0.46, 0.5), bx(-0.5, 0.46, -0.5, 0.5, 0.5, 0.5), ...Array.from({ length: 9 }, (_, i) => bx(-0.5 + i * 0.121, -0.46, -0.3, -0.47 + i * 0.121, 0.46, 0.3))]);
add("fence", "Fence", "Walls", [2.4, 1.1, 0.1], [...[-0.5, -0.02, 0.46].map((x) => bx(x, -0.5, -0.5, x + 0.04, 0.5, 0.5)), ...[-0.28, 0.02, 0.34].map((y) => bx(-0.5, y, -0.2, 0.5, y + 0.09, 0.2))]);
add("rail", "Railing", "Walls", [2, 1, 0.06], [bx(-0.5, 0.43, -0.5, 0.5, 0.5, 0.5), bx(-0.5, -0.05, -0.25, 0.5, 0, 0.25), ...[-0.5, -0.02, 0.46].map((x) => bx(x, -0.5, -0.4, x + 0.04, 0.43, 0.4))]);
add("floor", "Floor", "Floors", [4, 0.1, 4], [bx(-0.5, -0.5, -0.5, 0.5, 0.5, 0.5)]);
add("ceil", "Ceiling", "Floors", [4, 0.1, 4], [bx(-0.5, -0.5, -0.5, 0.5, 0.5, 0.5)], { top: 1 });
add("tri", "Three-cornered floor", "Floors", [3, 0.1, 3], [pull([[-0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]], "y", -0.5, 0.5)]);
add("disc", "Round floor", "Floors", [3, 0.1, 3], [pull(ngon(28), "y", -0.5, 0.5, 1)]);
add("hexfloor", "Six-cornered floor", "Floors", [3, 0.1, 2.6], [pull(ngon(6, 0.5, 0, 0.5 / 0.866 * 0.866), "y", -0.5, 0.5)]);
add("ringfloor", "Floor with a round hole", "Floors", [4, 0.1, 4], arc(0.27, 0.5, 0, TAU, 20, "y", -0.5, 0.5));
add("holefloor", "Floor with a square hole", "Floors", [4, 0.1, 4], [bx(-0.5, -0.5, -0.5, 0.5, 0.5, -0.2), bx(-0.5, -0.5, 0.2, 0.5, 0.5, 0.5), bx(-0.5, -0.5, -0.2, -0.2, 0.5, 0.2), bx(0.2, -0.5, -0.2, 0.5, 0.5, 0.2)]);
add("grate", "Grating", "Floors", [2, 0.06, 2], [bx(-0.5, -0.5, -0.5, 0.5, 0.5, -0.46), bx(-0.5, -0.5, 0.46, 0.5, 0.5, 0.5), ...Array.from({ length: 10 }, (_, i) => bx(-0.5 + i * 0.1056, -0.5, -0.46, -0.45 + i * 0.1056, 0.5, 0.46))]);
add("ramp", "Ramp", "Floors", [2, 1.2, 4], [pull([[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5]], "x", -0.5, 0.5)]);
add("rampthin", "Ramp, open underneath", "Floors", [2, 1.2, 4], [pull([[-0.5, -0.5], [-0.46, -0.5], [0.5, 0.42], [0.5, 0.5]], "x", -0.5, 0.5)]);
add("stairs", "Stairs", "Floors", [1.6, 2.8, 4], steps(14));
add("stairsopen", "Stairs, open underneath", "Floors", [1.4, 2.8, 4], steps(14, 1));
add("steps3", "Three steps", "Floors", [2, 0.6, 0.9], steps(3));
add("spiral", "Spiral stairs", "Floors", [3, 3, 3], [pull(ngon(12, 0.06), "y", -0.5, 0.5, 1), ...Array.from({ length: 16 }, (_, i) => {
  const a = i / 16 * TAU * 0.94, b = a + TAU / 16 * 1.02, y = -0.5 + (i + 1) / 16;
  return pull([[cos(a) * 0.05, sin(a) * 0.05], [cos(a) * 0.5, sin(a) * 0.5], [cos(b) * 0.5, sin(b) * 0.5], [cos(b) * 0.05, sin(b) * 0.05]], "y", y - 0.03, y);
})]);
add("ladder", "Ladder", "Floors", [0.5, 2.8, 0.08], [bx(-0.5, -0.5, -0.5, -0.4, 0.5, 0.5), bx(0.4, -0.5, -0.5, 0.5, 0.5, 0.5), ...Array.from({ length: 9 }, (_, i) => bx(-0.4, -0.44 + i * 0.108, -0.3, 0.4, -0.425 + i * 0.108, 0.3))], { climb: 1 });
add("cube", "Block", "Blocks", [1, 1, 1], [bx(-0.5, -0.5, -0.5, 0.5, 0.5, 0.5)]);
add("wedge", "Wedge", "Blocks", [1, 1, 1], [pull([[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5]], "x", -0.5, 0.5)]);
add("cwedge", "Corner wedge", "Blocks", [1, 1, 1], [hull([[-0.5, -0.5, -0.5], [0.5, -0.5, -0.5], [0.5, -0.5, 0.5], [-0.5, -0.5, 0.5], [-0.5, 0.5, -0.5]], [[0, 1, 2, 3], [0, 4, 1], [1, 4, 2], [2, 4, 3], [3, 4, 0]])]);
add("cylinder", "Cylinder", "Blocks", [1, 1, 1], [pull(ngon(24), "y", -0.5, 0.5, 1)]);
add("halfcyl", "Half cylinder", "Blocks", [1, 1, 0.5], [pull([...Array.from({ length: 13 }, (_, i) => [cos(i / 12 * PI) * 0.5, sin(i / 12 * PI) - 0.5])], "y", -0.5, 0.5, 1)]);
add("quarter", "Quarter cylinder", "Blocks", [1, 1, 1], [pull([[-0.5, -0.5], ...Array.from({ length: 9 }, (_, i) => [cos(i / 8 * PI / 2) - 0.5, sin(i / 8 * PI / 2) - 0.5])], "y", -0.5, 0.5, 1)]);
add("fillet", "Hollow corner", "Blocks", [1, 1, 1], Array.from({ length: 6 }, (_, i) => {
  const a = PI + PI / 2 * i / 6, b = PI + PI / 2 * (i + 1) / 6;
  return pull([[-0.5, -0.5], [cos(a) + 0.5, sin(a) + 0.5], [cos(b) + 0.5, sin(b) + 0.5]], "y", -0.5, 0.5);
}));
add("ball", "Ball", "Blocks", [1, 1, 1], [ball(20, 12)]);
add("dome", "Dome", "Blocks", [1, 0.5, 1], [sz(move(ball(20, 6, 0, 0.5), 0, -0.25, 0), 1, 2, 1)]);
add("cone", "Cone", "Blocks", [1, 1, 1], [cone(24, 0.5, 0, -0.5, 0.5)]);
add("frustum", "Cone, cut off", "Blocks", [1, 1, 1], [cone(24, 0.5, 0.28, -0.5, 0.5)]);
add("pyramid", "Pyramid", "Blocks", [1, 1, 1], [cone(4, 0.7071, 0, -0.5, 0.5, 0, PI / 4)]);
add("pyramidcut", "Pyramid, cut off", "Blocks", [1, 0.6, 1], [cone(4, 0.7071, 0.42, -0.5, 0.5, 0, PI / 4)]);
add("prism3", "Three-sided prism", "Blocks", [1, 1, 0.87], [pull(ngon(3, 0.577, PI / 2, 0.577).map(([x, y]) => [x, y / 0.87 - 0.165]), "y", -0.5, 0.5)]);
add("prism5", "Five-sided prism", "Blocks", [1, 1, 1], [pull(ngon(5, 0.5, PI / 2), "y", -0.5, 0.5)]);
add("prism6", "Six-sided prism", "Blocks", [1, 1, 1], [pull(ngon(6), "y", -0.5, 0.5)]);
add("prism8", "Eight-sided prism", "Blocks", [1, 1, 1], [pull(ngon(8, 0.541, PI / 8), "y", -0.5, 0.5)]);
add("tetra", "Tetrahedron", "Blocks", [1, 1, 1], [cone(3, 0.5, 0, -0.5, 0.5, 0, PI / 2)]);
add("octa", "Octahedron", "Blocks", [1, 1, 1], [hull([[0.5, 0, 0], [-0.5, 0, 0], [0, 0.5, 0], [0, -0.5, 0], [0, 0, 0.5], [0, 0, -0.5]], [[0, 2, 4], [4, 2, 1], [1, 2, 5], [5, 2, 0], [4, 3, 0], [1, 3, 4], [5, 3, 1], [0, 3, 5]])]);
add("gem", "Cut stone", "Blocks", [0.8, 1, 0.8], [cone(8, 0.5, 0.3, 0.15, 0.5, 0), cone(8, 0.5, 1e-3, 0.15, -0.5, 0)]);
add("chamfer", "Block with cut edges", "Blocks", [1, 1, 1], [pull([[-0.5, -0.38], [-0.38, -0.5], [0.38, -0.5], [0.5, -0.38], [0.5, 0.38], [0.38, 0.5], [-0.38, 0.5], [-0.5, 0.38]], "y", -0.5, 0.5)]);
add("slab", "Leaning block", "Blocks", [1, 1, 1], [pull([[-0.5, -0.5], [0.15, -0.5], [0.5, 0.5], [-0.15, 0.5]], "z", -0.5, 0.5)]);
add("trapez", "Trapezium", "Blocks", [1.4, 0.8, 1], [pull([[-0.5, -0.5], [0.5, -0.5], [0.28, 0.5], [-0.28, 0.5]], "z", -0.5, 0.5)]);
add("roof", "Roof", "Blocks", [3, 1, 4], [pull([[-0.5, -0.5], [0.5, -0.5], [0, 0.5]], "z", -0.5, 0.5)]);
add("capsule", "Pill", "Blocks", [0.6, 1.4, 0.6], [pull(ngon(18), "y", -0.286, 0.286, 1), { ...sz(ball(18, 5, 0, 0.5), 1, 0.428, 1), v: sz(ball(18, 5, 0, 0.5), 1, 0.428, 1).v.map((p) => [p[0], p[1] + 0.286, p[2]]) }, { ...ball(18, 5, -0.5, 0), v: ball(18, 5, -0.5, 0).v.map((p) => [p[0], p[1] * 0.428 - 0.286, p[2]]) }]);
add("tube", "Tube", "Bent", [1, 1, 1], tube(20, 0.4, 0.5, -0.5, 0.5));
add("tunnel", "Tunnel", "Bent", [3, H1, 4], [bx(-0.5, -0.5, -0.5, -0.44, 0.02, 0.5), bx(0.44, -0.5, -0.5, 0.5, 0.02, 0.5), ...arc(0.44, 0.5, 0, PI, 14, "z", -0.5, 0.5, 1, 0.96, 0, 0.02)]);
add("arch", "Arch", "Bent", [3, H1, 0.6], [bx(-0.5, -0.5, -0.5, -0.36, 0, 0.5), bx(0.36, -0.5, -0.5, 0.5, 0, 0.5), ...arc(0.36, 0.5, 0, PI, 12, "z", -0.5, 0.5)]);
add("halfpipe", "Half pipe", "Bent", [3, 1.5, 4], arc(0.44, 0.5, PI, TAU, 14, "z", -0.5, 0.5, 1, 2, 0, 0.5));
add("torus", "Ring", "Bent", [1.4, 0.28, 1.4], torus(20, 10, 0.4, 0.1));
add("elbow", "Pipe bend", "Bent", [0.8, 0.25, 0.8], arc(0.69, 1, 0, PI / 2, 8, "y", -0.5, 0.5, 1, 1, -0.5, -0.5));
add("pipe", "Pipe", "Bent", [0.2, 0.2, 3], [{ ...pull(ngon(14), "z", -0.5, 0.5, 1) }]);
add("bridge", "Arched bridge", "Bent", [2, 0.8, 5], Array.from({ length: 12 }, (_, i) => {
  const a = -0.5 + i / 12, b = a + 1 / 12, h = (t) => cos(t * PI) * 0.8 - 0.5;
  return pull([[a, h(a) + 0], [b, h(b) + 0], [b, h(b) + 0.2], [a, h(a) + 0.2]], "x", -0.5, 0.5);
}));
add("dish", "Basin", "Bent", [3, 0.8, 3], [pull(ngon(20), "y", -0.5, -0.4, 1), ...tube(20, 0.44, 0.5, -0.4, 0.5)]);
add("hollow", "Box without a top", "Bent", [1.2, 1, 1.2], [bx(-0.5, -0.5, -0.5, 0.5, -0.42, 0.5), bx(-0.5, -0.42, -0.5, 0.5, 0.5, -0.42), bx(-0.5, -0.42, 0.42, 0.5, 0.5, 0.5), bx(-0.5, -0.42, -0.42, -0.42, 0.5, 0.42), bx(0.42, -0.42, -0.42, 0.5, 0.5, 0.42)]);
add("frame", "Frame", "Bent", [1.2, 1.2, 0.12], [bx(-0.5, -0.5, -0.5, 0.5, -0.38, 0.5), bx(-0.5, 0.38, -0.5, 0.5, 0.5, 0.5), bx(-0.5, -0.38, -0.5, -0.38, 0.38, 0.5), bx(0.38, -0.38, -0.5, 0.5, 0.38, 0.5)]);
add("cage", "Cage", "Bent", [1.4, 1.4, 1.4], [...[[-0.5, -0.5], [0.44, -0.5], [-0.5, 0.44], [0.44, 0.44]].map(([x, z]) => bx(x, -0.5, z, x + 0.06, 0.5, z + 0.06)), ...[-0.5, 0.44].flatMap((y) => [[-0.5], [0.44]].flatMap(([t]) => [bx(-0.44, y, t, 0.44, y + 0.06, t + 0.06), bx(t, y, -0.44, t + 0.06, y + 0.06, 0.44)]))]);
add("elle", "L", "Outlines", [1, 1, 1], many([R4(-0.5, -0.5, -0.1, 0.5), R4(-0.1, -0.5, 0.5, -0.1)], "z", -0.5, 0.5));
add("you", "U", "Outlines", [1, 1, 1], many([R4(-0.5, -0.5, 0.5, -0.18), R4(-0.5, -0.18, -0.2, 0.5), R4(0.2, -0.18, 0.5, 0.5)], "z", -0.5, 0.5));
add("plus", "Plus", "Outlines", [1, 1, 1], many([R4(-0.5, -0.17, 0.5, 0.17), R4(-0.17, 0.17, 0.17, 0.5), R4(-0.17, -0.5, 0.17, -0.17)], "z", -0.5, 0.5));
add("tblock", "T", "Outlines", [1, 1, 1], many([R4(-0.5, 0.18, 0.5, 0.5), R4(-0.17, -0.5, 0.17, 0.18)], "z", -0.5, 0.5));
add("zblock", "Z", "Outlines", [1, 1, 1], many([R4(-0.5, 0.18, 0.2, 0.5), R4(-0.17, -0.18, 0.17, 0.18), R4(-0.2, -0.5, 0.5, -0.18)], "z", -0.5, 0.5));
add("star", "Star", "Outlines", [1, 1, 0.2], [pull(ngon(5, 0.2, -PI / 2), "z", -0.5, 0.5), ...Array.from({ length: 5 }, (_, i) => {
  const a = PI / 2 + i / 5 * TAU, w = PI / 5;
  return pull([[cos(a - w) * 0.2, sin(a - w) * 0.2], [cos(a) * 0.5, sin(a) * 0.5], [cos(a + w) * 0.2, sin(a + w) * 0.2]], "z", -0.5, 0.5);
})]);
add("arrow", "Arrow", "Outlines", [1, 0.6, 0.1], many([R4(-0.5, -0.18, 0.1, 0.18), [[0.1, -0.5], [0.5, 0], [0.1, 0.5]]], "z", -0.5, 0.5));
add("gear", "Cog", "Outlines", [1, 1, 0.2], [pull(ngon(20, 0.39), "z", -0.5, 0.5, 1), ...Array.from({ length: 10 }, (_, i) => {
  const a = i / 10 * TAU, w = 0.13;
  return pull([[cos(a - w) * 0.375, sin(a - w) * 0.375], [cos(a - w * 0.7) * 0.5, sin(a - w * 0.7) * 0.5], [cos(a + w * 0.7) * 0.5, sin(a + w * 0.7) * 0.5], [cos(a + w) * 0.375, sin(a + w) * 0.375]], "z", -0.5, 0.5);
})]);
add("moon", "Crescent", "Outlines", [0.7, 1, 0.2], Array.from({ length: 12 }, (_, i) => {
  const t = -PI / 2 + PI * i / 12, u = t + PI / 12, o = (a) => [cos(a) - 0.5, sin(a) * 0.5], n = (a) => [cos(a) * 0.55 - 0.5, sin(a) * 0.5];
  return pull([n(t), o(t), o(u), n(u)].filter((p, j, L) => !j || Math.hypot(p[0] - L[j - 1][0], p[1] - L[j - 1][1]) > 1e-4), "z", -0.5, 0.5);
}));
add("pillar", "Square pillar", "Pillars", [0.4, H1, 0.4], [bx(-0.5, -0.5, -0.5, 0.5, 0.5, 0.5)]);
add("column", "Round pillar", "Pillars", [0.45, H1, 0.45], [pull(ngon(20), "y", -0.5, 0.5, 1)]);
add("classic", "Pillar with a foot and a head", "Pillars", [0.7, H1, 0.7], [bx(-0.5, -0.5, -0.5, 0.5, -0.45, 0.5), cone(20, 0.44, 0.34, -0.45, -0.4, 1), pull(ngon(18, 0.34), "y", -0.4, 0.42, 1), cone(20, 0.34, 0.46, 0.42, 0.46, 1), bx(-0.5, 0.46, -0.5, 0.5, 0.5, 0.5)]);
add("ibeam", "Steel girder", "Pillars", [0.3, 0.3, 3], [bx(-0.5, -0.5, -0.5, 0.5, -0.38, 0.5), bx(-0.5, 0.38, -0.5, 0.5, 0.5, 0.5), bx(-0.07, -0.38, -0.5, 0.07, 0.38, 0.5)]);
add("beam", "Beam", "Pillars", [0.2, 0.2, 3], [bx(-0.5, -0.5, -0.5, 0.5, 0.5, 0.5)]);
add("buttress", "Buttress", "Pillars", [0.4, H1, 1.2], [pull([[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [0.2, 0.5]], "x", -0.5, 0.5)]);
add("brace", "Diagonal brace", "Pillars", [0.15, 2, 2], [pull([[-0.5, -0.5], [-0.39, -0.5], [0.5, 0.39], [0.5, 0.5], [0.39, 0.5], [-0.5, -0.39]], "x", -0.5, 0.5)]);
add("truss", "Lattice girder", "Pillars", [0.3, 0.5, 3], [bx(-0.5, 0.42, -0.5, 0.5, 0.5, 0.5), bx(-0.5, -0.5, -0.5, 0.5, -0.42, 0.5), ...Array.from({ length: 6 }, (_, i) => {
  const a = -0.5 + i / 6, b = a + 1 / 6, u = i % 2;
  return pull(u ? [[a, 0.42], [a + 0.02, 0.42], [b, -0.42], [b - 0.02, -0.42]] : [[a, -0.42], [a + 0.02, -0.42], [b, 0.42], [b - 0.02, 0.42]], "x", -0.25, 0.25);
})]);
var SHAPES = S;

// src/config.js
var PX = 0.2;
var CH = 120;
var BL = 240;
var CHM = CH * PX;
var BLM = BL * PX;
var H = 2.7;
var POOLB = 120;
var POOLZ = POOLB * BLM;
var HOTB = -120;
var HOTZ = (HOTB + 1) * BLM;
var HTALL = 1.15;
var HOTH = H * HTALL;
var ARCB = -190;
var ARCZ = ARCB * BLM;
var HILB = 200;
var HILZ = HILB * BLM;

// src/build/wood.js
var WOODS = [
  { id: "oak", name: "Oak", c: [[196, 154, 100], [138, 98, 56]], k: [0.9, 0.5, 0.5, 0], say: "Light brown, straight grain. Older than the wallpaper." },
  { id: "spruce", name: "Spruce", c: [[124, 84, 52], [78, 48, 30]], k: [1, 0.5, 0.9, 0], say: "Dark brown with a little red in it, and knots." },
  { id: "birch", name: "Birch", c: [[226, 208, 170], [200, 174, 130]], k: [0.55, 0.35, 0, 1], say: "Pale as cream, with short dark dashes." },
  { id: "darkoak", name: "Dark oak", c: [[78, 52, 30], [42, 27, 15]], k: [0.9, 0.6, 0.3, 0], say: "Nearly black. Heavy for its size." },
  { id: "jungle", name: "Jungle", c: [[182, 124, 84], [138, 86, 54]], k: [0.7, 0.7, 0.3, 0], say: "Warm orange-brown. It smells of rain." },
  { id: "acacia", name: "Acacia", c: [[196, 104, 50], [146, 70, 32]], k: [0.9, 0.45, 0.3, 0], say: "Orange, all the way through." },
  { id: "cherry", name: "Cherry", c: [[228, 178, 166], [194, 134, 126]], k: [0.7, 0.4, 0.25, 0], say: "Soft pink. Somebody put this inside a wall." },
  { id: "mangrove", name: "Mangrove", c: [[126, 50, 40], [82, 28, 24]], k: [0.8, 0.6, 0.35, 0], say: "Deep red-brown. It has stood in water." }
];
var WBASE = ["stud", "plank", "wbeam", "wpanel", "wdeco", "batten"];
var isW = new Set(WBASE);
var kindOf = (b, w) => w > 0 && w < 8 && isW.has(b) ? b + "_" + WOODS[w].id : b;
var ALIAS = new Map(WBASE.flatMap((b) => WOODS.map((_, w) => [kindOf(b, w), { b, w }])));
var WHAT = {
  stud: { n: "stud", kg: 0.9, stack: 12, tool: "bash", t: "Out of a wall. A saw bench makes planks of it." },
  plank: { n: "planks", kg: 0.45, stack: 24, tool: "bash", t: "Sawn and ready. For walls, floors and roofs." },
  wbeam: { n: "beam", kg: 1.8, stack: 8, tool: "bash", t: "Squared off. For what has to hold something up." },
  wpanel: { n: "panel", kg: 0.8, stack: 16, t: "Planks joined edge to edge." },
  wdeco: { n: "carved panel", kg: 0.9, stack: 12, t: "A frame and a rosette. For a wall one wants to look at." },
  batten: { n: "battens", kg: 0.2, stack: 30, tool: "bash", t: "Thin strips, tied together." }
};
var entry = (b, w) => ({ name: WOODS[w].name + " " + WHAT[b].n, kg: WHAT[b].kg, stack: WHAT[b].stack, raw: 1, ...WHAT[b].tool ? { tool: WHAT[b].tool } : {}, text: WOODS[w].say + " " + WHAT[b].t });
var OAKSTUD = entry("stud", 0);
var WOODITEMS = Object.fromEntries(WBASE.flatMap((b) => WOODS.map((_, w) => [kindOf(b, w), entry(b, w)])).filter(([k]) => k !== "stud"));

// src/build/materials.js
var SALVAGE = {
  // entries for ITEMS
  drywall: { name: "Drywall", kg: 0.5, stack: 20, raw: 1, eat: { hunger: 4, bites: 4, thirst: -5 }, text: "A broken piece of gypsum board, still yellow on one side. You could bite into it. More than two would kill you." },
  stud: OAKSTUD,
  scrap: { name: "Scrap metal", kg: 0.35, stack: 30, raw: 1, tool: "bash", text: "Brackets, a junction box, a piece of track." },
  wire: { name: "Wire", kg: 0.12, stack: 30, raw: 1, text: "Copper, cloth-covered. Dead, as far as you can tell." },
  insul: { name: "Insulation", kg: 0.1, stack: 24, raw: 1, text: "It itches. It is also the softest thing in here." },
  nails: { name: "Nails", kg: 0.05, stack: 100, raw: 1, text: "A handful, some straight." },
  concrete: { name: "Concrete", kg: 0.8, stack: 12, raw: 1, tool: "bash", text: "From inside a pillar." },
  fabricr: { name: "Cloth", kg: 0.15, stack: 24, raw: 1, text: "Cut from a couch or a mattress." },
  tile: { name: "Tile", kg: 0.25, stack: 50, raw: 1, text: "Glazed, cream, twenty centimetres. Still a little warm." },
  hammer: { name: "Hammer", kg: 0.6, stack: 1, tier: "rare", tool: "hammer", text: "Goes through a wall better than you do." },
  crowbar: { name: "Crowbar", kg: 1.1, stack: 1, tier: "veryrare", tool: "hammer", text: "Takes a wall apart." }
};
var RAW = ["drywall", "stud", "scrap", "wire", "insul", "nails", "concrete", "fabricr", "tile", ...Object.keys(WOODITEMS)];
var PW = 4;
var PWm = PW * PX;

// src/items.js
var ITEMS = {
  ...SALVAGE,
  bar: { name: "Oat bar", kg: 0.06, stack: 10, tier: "common", eat: { hunger: 13, bites: 3, thirst: -1 }, text: "Oats and molasses. The date on the wrapper has rubbed off." },
  crackers: { name: "Soda crackers", kg: 0.45, stack: 4, tier: "uncommon", eat: { hunger: 34, bites: 12, thirst: -7 }, text: "Four stacks in waxed paper. Dry, filling, makes you thirsty." },
  can_beans: { name: "Baked beans", kg: 0.48, stack: 4, tier: "uncommon", eat: { hunger: 30, bites: 6, thirst: 3 }, open: true, text: "Pull ring. Cold beans are still beans." },
  can_peaches: { name: "Sliced peaches", kg: 0.48, stack: 4, tier: "uncommon", eat: { hunger: 21, bites: 6, thirst: 11 }, open: true, text: "In light syrup. The syrup counts as a drink." },
  can_soup: { name: "Vegetable soup", kg: 0.46, stack: 4, tier: "uncommon", eat: { hunger: 23, bites: 6, thirst: 13 }, open: true, text: "Ready to eat, it says. It does not say when." },
  ration: { name: "Unmarked ration", kg: 0.38, stack: 4, tier: "rare", eat: { hunger: 46, bites: 6, thirst: 0, sanity: -4 }, open: true, text: "A plain tin, five zeros. It tastes like something you ate as a child." },
  fruit: { name: "Dried fruit", kg: 0.17, stack: 6, tier: "common", eat: { hunger: 20, bites: 6, thirst: -3 }, text: "Apricots and raisins, a little hard." },
  cookies: { name: "Butter cookies", kg: 0.25, stack: 6, tier: "common", eat: { hunger: 22, bites: 9, thirst: -4, sanity: 3 }, text: "Nana Dell never existed. The cookies are good." },
  crisps: { name: "Corn crisps", kg: 0.05, stack: 8, tier: "common", eat: { hunger: 9, bites: 5, thirst: -4 }, text: "Mostly salt and air." },
  apple: { name: "Apple", kg: 0.17, stack: 6, tier: "veryrare", eat: { hunger: 11, bites: 5, thirst: 7, sanity: 8 }, spoils: 72, text: "Fresh. There is no tree within any distance you can imagine." },
  water: { name: "Bottled water", kg: 0.52, stack: 4, tier: "common", drink: { ml: 500, thirst: 34, sips: 8 }, refill: true, text: "Half a litre. The seal is unbroken." },
  almond: { name: "Almond water", kg: 0.42, stack: 4, tier: "rare", drink: { ml: 355, thirst: 30, sips: 6, sanity: 9, hunger: 4 }, text: "Sweet, faintly of vanilla. It calms you down and nobody knows why." },
  jug: { name: "Water jug", kg: 4, stack: 1, tier: "rare", drink: { ml: 3780, thirst: 257, sips: 60 }, refill: true, text: "A gallon. Heavy enough that you have to decide." },
  syringe: { name: "Adrenaline syringe", kg: 0.05, stack: 1, jab: 1, text: "One dose. Never two in a row." },
  aid: { name: "First aid tin", kg: 0.3, stack: 3, tier: "rare", heal: { health: 35, condition: 12, uses: 3 }, text: "Gauze, tape, six pads." },
  notebook: { name: "Notebook", kg: 0.25, stack: 1, tier: "uncommon", tool: "notebook", text: "Write, draw, glue photographs in, tear pages out. With a pencil or chalk in your pocket it also draws a map of where you have been." },
  pencil: { name: "Pencil", kg: 0.01, stack: 6, tier: "uncommon", tool: "pencil", text: "Hold it to a notebook page or a wall." },
  chalk: { name: "Chalk", kg: 0.02, stack: 8, tier: "uncommon", tool: "chalk", text: "Marks walls. Marks stay." },
  compass: { name: "Compass", kg: 0.09, stack: 1, tier: "rare", tool: "compass", text: "It does not point north. In Level 0 it points to the steel door. Tap it on a lodestone and it points there. Trigger: how far." },
  map: { name: "Drawn map", kg: 0.01, stack: 1, tier: "veryrare", tool: "map", text: "Somebody measured the rooms round this spot." },
  note: { name: "Note", kg: 5e-3, stack: 1, tier: "uncommon", tool: "note", text: "Handwriting that is not yours." },
  coin: { name: "Quarter", kg: 6e-3, stack: 40, tier: "uncommon", tool: "coin", text: "For the machines. 1974, all of them." },
  watch: { name: "Digital watch", kg: 0.04, stack: 1, tier: "veryrare", wear: "wrist", text: "Still running, and it agrees with nothing. Pull the trigger to put it on, or hold it to your other wrist." },
  satchel: { name: "Leather satchel", kg: 0.9, stack: 1, tier: "rare", pack: { slots: 18, carry: 28 }, text: "Eighteen more places, and it takes the weight off your hands. Hold it over your shoulder to wear it." },
  torch: { name: "Flashlight", kg: 0.55, stack: 1, tier: "uncommon", tool: "torch", burn: 2700, text: "Two cells, forty-five minutes. Trigger: on and off. Hold a battery to it to fill it up." },
  battery: { name: "Battery", kg: 0.14, stack: 4, tier: "uncommon", tool: "battery", text: "Size D. Hold it to a flashlight." },
  glow: { name: "Glow stick", kg: 0.03, stack: 6, tier: "uncommon", tool: "glow", burn: 900, text: "Trigger: snap it. Fifteen minutes of green light, and it cannot be stopped. Leave them behind you, or throw them ahead." },
  camera: { name: "Instant camera", kg: 0.6, stack: 1, tier: "veryrare", tool: "camera", text: "Trigger: take a picture. Ten to a pack. Look at them well afterwards." },
  photo: { name: "Photo", kg: 4e-3, stack: 1, tool: "photo", text: "Hold it to a wall and let go: it stays there." },
  banana: { name: "Banana", kg: 0.14, stack: 6, eat: { hunger: 14, bites: 4, thirst: 1, sanity: 2 }, spoils: 60, text: "Yellow, with a few spots. Pull at the stem." },
  orange: { name: "Orange", kg: 0.18, stack: 6, eat: { hunger: 11, bites: 5, thirst: 12, sanity: 4 }, spoils: 120, text: "It smells of a kitchen in winter. Peel it." },
  donut: { name: "Doughnut", kg: 0.07, stack: 6, eat: { hunger: 16, bites: 4, thirst: -3, sanity: 6 }, spoils: 48, text: "Pink icing. Somebody baked this today, whatever today is." },
  muffin: { name: "Blueberry muffin", kg: 0.11, stack: 6, eat: { hunger: 19, bites: 5, thirst: -3, sanity: 4 }, spoils: 72, text: "Still a little warm. The lights are the only thing here that gives off heat." },
  sandw: { name: "Egg sandwich", kg: 0.19, stack: 3, eat: { hunger: 33, bites: 7, thirst: 1, sanity: 4 }, spoils: 48, text: "Eat within forty-eight hours of now. It does not say which now." },
  bread: { name: "Loaf of bread", kg: 0.5, stack: 2, eat: { hunger: 48, bites: 12, thirst: -8 }, spoils: 120, text: "Twelve slices. The ends count." },
  slice: { name: "Slice of bread", kg: 0.04, stack: 1, eat: { hunger: 4, bites: 3, thirst: -0.7 }, spoils: 120, text: "White, soft, not much to it." },
  noodles: { name: "Cup noodles", kg: 0.09, stack: 4, eat: { hunger: 27, bites: 6, thirst: 8 }, open: true, text: "Add hot water, or do not. Somebody already did." },
  can_tuna: { name: "Tuna", kg: 0.19, stack: 6, eat: { hunger: 24, bites: 5, thirst: 2 }, open: true, text: "Pull ring. In water, which counts." },
  can_ravioli: { name: "Ravioli", kg: 0.48, stack: 4, eat: { hunger: 34, bites: 6, thirst: 5 }, open: true, text: "In meat sauce. Cold, and better than it should be." },
  pbutter: { name: "Peanut butter", kg: 0.51, stack: 2, eat: { hunger: 62, bites: 14, thirst: -12 }, open: false, text: "Crunchy. The best thing to carry, for what it weighs." },
  jar_lid: { name: "Jar lid", kg: 0.02, stack: 20, text: "Red." },
  jerky: { name: "Beef jerky", kg: 0.09, stack: 6, eat: { hunger: 28, bites: 8, thirst: -9 }, text: "Smoked and peppered. It never goes bad. It was never good." },
  jerkys: { name: "Strip of jerky", kg: 0.011, stack: 1, eat: { hunger: 3.5, bites: 2, thirst: -1.1 }, text: "Hard work." },
  pretzels: { name: "Pretzels", kg: 0.14, stack: 6, eat: { hunger: 20, bites: 9, thirst: -7 }, text: "More salt than pretzel." },
  pretzel: { name: "Pretzel", kg: 0.015, stack: 1, eat: { hunger: 2.2, bites: 2, thirst: -0.8 }, text: "Three holes. Always three." },
  cereal: { name: "Moon Loops", kg: 0.35, stack: 2, eat: { hunger: 40, bites: 12, thirst: -6, sanity: 5 }, text: "Cereal that never sets. The prize inside is more cereal." },
  cheese: { name: "Wedge of cheese", kg: 0.22, stack: 4, eat: { hunger: 32, bites: 6, thirst: -3, sanity: 3 }, spoils: 240, text: "In red wax. It will outlast you." },
  pizza: { name: "Slice of pizza", kg: 0.15, stack: 3, eat: { hunger: 26, bites: 6, thirst: -4, sanity: 5 }, spoils: 40, text: "Pepperoni. From the food court, still warm, and there is no oven." },
  radio: { name: "Transistor radio", kg: 0.62, stack: 1, only: "Level 0", tool: "odd", text: "Trigger: on and off. Mostly static. It gets loud when something comes near." },
  spirit: { name: "Spirit level", kg: 0.34, stack: 1, only: "Level 0", tool: "odd", text: "The bubble leans to where a portal has opened. Trigger: how far." },
  exitl: { name: "Exit sign", kg: 1.1, stack: 1, only: "Level 0", tool: "odd", burn: 1e9, text: "Trigger: on and off. A green lamp that never runs out. Not an exit." },
  duck: { name: "Rubber duck", kg: 0.06, stack: 1, only: "the pools", tool: "odd", text: "Trigger: squeak. It floats. It has seen everything down there." },
  goggles: { name: "Swimming goggles", kg: 0.05, stack: 1, only: "the pools", tool: "odd", text: "Trigger: put them on. Under water you see as far as above it." },
  shell: { name: "Sea shell", kg: 0.21, stack: 1, only: "the pools", tool: "odd", text: "Hold it to your ear and listen for a while. It calms you." },
  globe: { name: "Snow globe", kg: 0.45, stack: 1, only: "the hotel", tool: "odd", text: "A house, three trees, and weather. Shake it." },
  perfume: { name: "Perfume", kg: 0.3, stack: 1, only: "the hotel", tool: "odd", text: "Eau de Nuit. Trigger: spray. For a minute what hunts you cannot find you. Twelve sprays." },
  slippers: { name: "Hotel slippers", kg: 0.25, stack: 1, only: "the hotel", tool: "odd", text: "Trigger: put them on. Nobody hears you walk, not even when you run." },
  plush: { name: "Lumen the moth", kg: 0.18, stack: 1, only: "the ARCADE", tool: "odd", text: "A prize nobody came back for. Hold it to your chest. It helps." },
  yoyo: { name: "Yo-yo", kg: 0.06, stack: 1, only: "the ARCADE", tool: "odd", text: "Trigger: let it go. Trigger again: it comes back." },
  blaster: { name: "Foam blaster", kg: 0.4, stack: 1, only: "the ARCADE", tool: "odd", text: "Trigger: shoot. Six darts; push them in at the front again. What walks at night does not like it." },
  dart: { name: "Foam dart", kg: 4e-3, stack: 12, text: "It goes into the front of a foam blaster." },
  wchime: { name: "Wind chime", kg: 0.35, stack: 1, only: "the hills", tool: "odd", text: "Trigger: ring it. It also rings by itself when something tall is near, wind or no wind." },
  gnome: { name: "Garden gnome", kg: 0.9, stack: 1, only: "the hills", tool: "odd", text: "Put it down and look away. At night it does not look at you, it looks at what you should look at." },
  baseball: { name: "Baseball", kg: 0.145, stack: 1, only: "the hills", tool: "odd", text: "Throw it. Whatever listens goes to see what that was." },
  water_cap: { name: "Bottle cap", kg: 2e-3, stack: 6, text: "Fits a water bottle." },
  almond_cap: { name: "Metal cap", kg: 3e-3, stack: 20, text: "Smells of vanilla." },
  jug_cap: { name: "Jug cap", kg: 5e-3, stack: 20, text: "Fits a water jug." },
  lid: { name: "Tin lid", kg: 8e-3, stack: 20, text: "Sharp edge. No use for it." },
  cracker: { name: "Cracker", kg: 6e-3, stack: 1, eat: { hunger: 2.9, bites: 2, thirst: -0.6 }, text: "One of forty-eight." },
  cookie: { name: "Butter cookie", kg: 0.014, stack: 1, eat: { hunger: 2.5, bites: 2, thirst: -0.4, sanity: 0.3 }, text: "A little stale, still good." },
  chip: { name: "Corn crisp", kg: 3e-3, stack: 1, eat: { hunger: 1.8, bites: 1, thirst: -0.8 }, text: "Salt." },
  apricot: { name: "Dried apricot", kg: 0.01, stack: 1, eat: { hunger: 3.4, bites: 2, thirst: -0.5 }, text: "Chewy." },
  gauze: { name: "Bandage", kg: 0.03, stack: 1, wrap: { health: 35, condition: 12 }, text: "Lay the end on your knuckles or your arm, go round three times, and pull the roll away. After 20 minutes grab it and pull it off: healed." },
  fuse: { name: "Main fuse", kg: 0.32, stack: 1, tool: "way", text: "Sixty amps. It goes between the two clips on the panel by the steel door." },
  valve: { name: "Brass wheel", kg: 1.9, stack: 1, tool: "way", text: "Wet and heavy. It fits a square spindle, somewhere." },
  mkey: { name: "Master key", kg: 0.12, stack: 1, tool: "way", text: "An M on the bow. It opens nothing in the hotel." },
  gtoken: { name: "Golden token", kg: 0.03, stack: 1, tool: "way", text: "ONE WAY, it says. No machine in the arcade takes it." },
  bknob: { name: "Brass doorknob", kg: 0.28, stack: 1, tool: "way", text: "From number 94. Cold, and worn by one hand. It belongs to a heavier door." },
  hkey: { name: "Room key", kg: 0.09, stack: 1, tool: "key", text: "Brass, with the number of the room on the fob. Hold it to the lock." },
  bell: { name: "Reception bell", kg: 0.22, stack: 1, tool: "bell", text: "Trigger: ring it. Somebody always came, once." },
  candle: { name: "Silver candlestick", kg: 0.5, stack: 1, tool: "candle", burn: 5400, text: "Trigger: light it, or put it out. An hour and a half of warm light." },
  mbox: { name: "Music box", kg: 0.35, stack: 1, tool: "mbox", text: "Trigger: let it play. It takes the edge off." },
  champ: { name: "Champagne", kg: 1.3, stack: 1, drink: { ml: 750, thirst: 22, sips: 12, sanity: 5, tipsy: 84 }, text: "Still cold, and nobody knows why. Your legs will notice." },
  beer: { name: "Beer", kg: 0.55, stack: 4, drink: { ml: 330, thirst: 11, sips: 6, hunger: 3, tipsy: 26 }, text: "House beer. One is fine. After three the corridor is not straight any more." },
  choco: { name: "Box of chocolates", kg: 0.3, stack: 2, eat: { hunger: 30, bites: 12, thirst: -5, sanity: 14 }, text: "Twelve, with a gold ribbon. With the compliments of the house." },
  bonbon: { name: "Chocolate", kg: 0.012, stack: 12, eat: { hunger: 2.6, bites: 1, thirst: -0.4, sanity: 1.4 }, text: "From the pillow of somebody who did not come." },
  champ_cap: { name: "Champagne cork", kg: 6e-3, stack: 20, text: "It hit the ceiling." },
  beer_cap: { name: "Crown cap", kg: 3e-3, stack: 20, text: "Red, a little bent." },
  trunk: { name: "Travelling case", kg: 2.4, stack: 1, pack: { slots: 30, carry: 70 }, text: "A porter\u2019s case with shoulder straps. Thirty places, and room for seventy kilos." },
  pistol: { name: "Pistol", kg: 1.05, stack: 1, tool: "gun", text: "Put together from what was left of another one. It holds seven. Everything in these halls hears it." },
  mag: { name: "Pistol magazine", kg: 0.09, stack: 1, tool: "ammo", text: "Takes seven rounds. Push them in from the top, then push it up into the grip." },
  round: { name: "Pistol round", kg: 0.012, stack: 24, tier: "veryrare", tool: "ammo", text: "Brass, a little green at the rim. Nobody makes these any more, except you." },
  gunparts: { name: "Old gun parts", kg: 0.6, stack: 2, tier: "veryrare", tool: "part", text: "A frame, a barrel and a spring in an oily rag. Somebody took it apart and never came back. At a workbench it could be a pistol again." },
  pack: { name: "Canvas rucksack", kg: 1.4, stack: 1, tier: "veryrare", pack: { slots: 30, carry: 45 }, text: "Thirty places, room for forty-five kilos. Hold it over your shoulder to wear it." },
  cords: { name: "Cord compass", kg: 0.14, stack: 1, tier: "rare", tool: "cords", text: "No needle: it shows where you are. X and Z across the floor, Y is the height. Trigger: it remembers this spot, and shows how far away it is." },
  ...WOODITEMS
};

// src/furniture.js
var F = {
  desk: { w: 1.4, h: 0.75, d: 0.7, block: 1, top: [[-0.45, 0.752, 0.05], [0, 0.752, -0.1], [0.4, 0.752, 0.08]], drawers: { model: "desk_drawer", at: [[0.45, 0.6, 0.33], [0.45, 0.42, 0.33], [0.45, 0.245, 0.33]], out: 0.36, in: [0, -0.055, -0.17] }, sound: "drawer" },
  cabinet: { w: 0.46, h: 1.32, d: 0.62, block: 1, top: [[0, 1.322, 0]], drawers: { model: "cabinet_drawer", at: [[0, 1.143, 0.3], [0, 0.828, 0.3], [0, 0.513, 0.3], [0, 0.198, 0.3]], out: 0.46, in: [0, -0.115, -0.2] }, sound: "drawer" },
  locker: { w: 0.9, h: 1.86, d: 0.45, block: 1, top: [], doors: { model: "locker_door", at: [[-0.445, 0.955, 0.225, 1], [0.445, 0.955, 0.225, -1]], max: 1.9 }, shelves: [[-0.2, 0.468, 0], [0.2, 0.468, 0.02], [-0.2, 0.888, 0.02], [0.2, 0.888, 0], [-0.18, 1.308, 0], [0.2, 1.308, 0], [0, 0.072, 0]], store: 24, at: [0, 1, 0.1], sound: "locker" },
  shelf: { w: 1, h: 1.8, d: 0.42, block: 1, shelves: [[-0.3, 0.525, 0], [0.05, 0.525, 0.03], [0.33, 0.525, 0], [-0.3, 0.945, 0], [0.1, 0.945, 0.04], [0.35, 0.945, 0], [-0.25, 1.365, 0], [0.2, 1.365, 0.02], [-0.2, 0.105, 0], [0.25, 0.105, 0]], openShelf: true, store: 10, at: [0, 0.98, 0.2], show: [[-0.3, 0.53], [0, 0.53], [0.3, 0.53], [-0.3, 0.95], [0, 0.95], [0.3, 0.95], [-0.3, 1.37], [0, 1.37], [0.3, 1.37], [0, 0.11]] },
  box: { w: 0.46, h: 0.3, d: 0.34, block: 1, flaps: "box_open", shelves: [[-0.11, 0.01, 0], [0.1, 0.01, 0.05], [0.08, 0.01, -0.07]], sound: "box" },
  vending: { w: 0.94, h: 1.82, d: 0.8, block: 1, vend: { slot: [0.385, 1.36, 0.395], keys: [0.33, 1.18, 0.39], tray: [-0.14, 0.27, 0.42] }, hum: "fridge" },
  cooler: { w: 0.31, h: 1.38, d: 0.31, block: 1, tap: { at: [-0.06, 0.78, 0.2], ml: 9500 }, extra: [["cooler_bottle", 0, 0.94, 0]] },
  fountain: { w: 0.42, h: 0.95, d: 0.34, block: 1, wall: 1, tap: { at: [0, 0.86, 0.35], jet: [0.03, 0.97, 0.12], ml: 12e3 }, hum: "fridge" },
  couch: { w: 1.95, h: 0.8, d: 0.82, block: 1, low: 0.44, sit: [[-0.43, 0.46, 0.1], [0.43, 0.46, 0.1]], rest: 0.85, lie: [0, 0.46, 0.05] },
  mattress: { w: 0.92, h: 0.2, d: 1.9, low: 0.2, sit: [[0, 0.2, 0.5]], rest: 1, lie: [0, 0.2, 0] },
  chair: { w: 0.46, h: 0.86, d: 0.5, block: 1, low: 0.52, sit: [[0, 0.52, 0.02]], rest: 0.6 },
  bin: { w: 0.3, h: 0.33, d: 0.3, block: 1 },
  sign: { w: 0.3, h: 0.62, d: 0.34, block: 1 },
  phone: { w: 0.24, h: 0.13, d: 0.24, phone: 1 },
  boombox: { w: 0.44, h: 0.3, d: 0.13 },
  panel: { w: 0.4, h: 0.6, d: 0.1, wall: 1, y: 1.45, breaker: 1, supply: 6, doors: { model: "panel_door", at: [[-0.195, 0, 0.1, 1]], max: 2.1 } },
  clock: { w: 0.3, h: 0.3, d: 0.05, wall: 1, y: 2.12 },
  outlet: { w: 0.08, h: 0.12, d: 0.01, wall: 1, y: 0.36 },
  vent: { w: 0.6, h: 0.3, d: 0.02, wall: 1, y: 2.42 },
  exit: { w: 0.34, h: 0.24, d: 0.05, y: 2.695 },
  tile_bad: { w: 0.6, h: 0.03, d: 0.6 },
  papers: { w: 0.5, h: 0.02, d: 0.5 },
  wires: { w: 0.1, h: 0.8, d: 0.1, y: 2.75 },
  c_chair: { w: 0.46, h: 0.95, d: 0.46, block: 1, low: 0.47, sit: [[0, 0.47, 0.02]], rest: 0.55 },
  c_armchair: { w: 0.82, h: 0.95, d: 0.8, block: 1, low: 0.47, sit: [[0, 0.47, 0.05]], rest: 0.8 },
  c_couch: { w: 1.82, h: 0.95, d: 0.84, block: 1, low: 0.47, sit: [[-0.42, 0.47, 0.05], [0.42, 0.47, 0.05]], rest: 0.92 },
  c_bed: { w: 0.98, h: 0.95, d: 2, block: 1, low: 0.47, sit: [[0, 0.47, 0.45]], rest: 1.12 },
  c_bed2: { w: 1.54, h: 0.95, d: 2, block: 1, low: 0.47, sit: [[-0.36, 0.47, 0.45], [0.36, 0.47, 0.45]], rest: 1.12 },
  c_table: { w: 1.2, h: 0.755, d: 0.72, block: 1 },
  c_desk: { w: 1.3, h: 0.755, d: 0.6, block: 1, store: 18, at: [0.4, 0.55, 0.28] },
  c_nightstand: { w: 0.44, h: 0.52, d: 0.38, block: 1, store: 12, at: [0, 0.36, 0.18] },
  c_workbench: { w: 1.5, h: 0.885, d: 0.74, block: 1, store: 18, at: [0, 0.3, 0.33], bench: 1 },
  c_crate: { w: 0.62, h: 0.47, d: 0.42, block: 1, store: 30, at: [0, 0.47, 0.2], lid: { k: "c_crate_lid", at: [0, 0.462, -0.205], a: -1.75 } },
  // single: nothing is stacked in it, each thing has a place of its own
  c_chest: { w: 0.98, h: 0.55, d: 0.6, block: 1, store: 86, single: 1, at: [0, 0.47, 0.28], lid: { k: "c_chest_lid", at: [0, 0.42, -0.264], a: -1.2 } },
  c_bookshelf: { w: 0.88, h: 1.9, d: 0.28, block: 1, store: 10, at: [0, 1, 0.14], show: [[-0.24, 0.46], [0.02, 0.46], [0.26, 0.46], [-0.24, 0.82], [0.02, 0.82], [0.26, 0.82], [-0.24, 1.18], [0.02, 1.18], [0.26, 1.18], [0, 1.54]] },
  c_shelf: { w: 1.18, h: 1.8, d: 0.46, block: 1, store: 12, at: [0, 0.98, 0.22], show: [[-0.38, 0.22], [-0.13, 0.22], [0.13, 0.22], [0.38, 0.22], [-0.38, 0.74], [-0.13, 0.74], [0.13, 0.74], [0.38, 0.74], [-0.38, 1.26], [-0.13, 1.26], [0.13, 1.26], [0.38, 1.26]] },
  c_cabinet: { w: 0.94, h: 0.92, d: 0.5, block: 1, store: 24, doors: { model: "c_cabinet_door", at: [[-0.435, 0.46, 0.222, 1], [0.435, 0.46, 0.222, -1]], max: 1.9 }, at: [0, 0.5, 0.1], sound: "locker" },
  c_barrel: { w: 0.58, h: 0.88, d: 0.58, block: 1, tap: { at: [0, 0.14, 0.34], ml: 6e4 }, fill: { y0: 0.6, y1: 0.95, r: 0.27 } },
  // the purifier: poured into the funnel (fill), it comes out of the tap clean. jet: where the water leaves it. tray: where a bottle stands under it
  c_pure: { w: 0.34, h: 1.1, d: 0.34, block: 1, tap: { at: [0, 0.545, 0.206], jet: [0, 0.459, 0.244], ml: 6e3, clean: 1 }, fill: { y0: 0.97, y1: 1.16, r: 0.185 }, jar: [0.4735, 0.238], tray: [0, 0.1872, 0.244] },
  c_lode: { w: 0.32, h: 0.34, d: 0.28, block: 1, low: 0.32, lode: 1 },
  c_lamp: { w: 0.3, h: 1.6, d: 0.3, block: 1, lamp: { units: 1, w: 0.62, y: 1.48 } },
  c_cam: { w: 0.14, h: 0.24, d: 0.3, wall: 1, y: 2.2 },
  c_mon: { w: 0.52, h: 0.44, d: 0.25, wall: 1, y: 1.5, mon: 1 },
  c_lampw: { w: 0.16, h: 0.3, d: 0.2, wall: 1, y: 1.85, lamp: { units: 1, w: 0.5, y: 1.75, z: 0.12 } },
  c_lampc: { w: 0.3, h: 0.36, d: 0.3, y: 2.698, hang: 1, lamp: { units: 2, w: 1, y: 2.38 } },
  c_picture: { w: 0.52, h: 0.52, d: 0.03, wall: 1, y: 1.6 },
  c_plant: { w: 0.24, h: 0.7, d: 0.24, block: 1 },
  c_tiles: { w: 1.2, h: 0.016, d: 1.2 },
  c_tilew: { w: 1.2, h: 2.4, d: 0.016, wall: 1, y: 1.2 },
  c_tbench: { w: 1.4, h: 0.44, d: 0.48, block: 1, low: 0.44, sit: [[-0.35, 0.44, 0.04], [0.35, 0.44, 0.04]], rest: 0.55 },
  c_tub: { w: 1.62, h: 0.52, d: 0.92, block: 1, low: 0.52, sit: [[-0.25, 0.14, 0]], rest: 0.95, liq: "c_tub_l" },
  c_tlight: { w: 0.32, h: 0.95, d: 0.32, block: 1, lamp: { units: 1, w: 0.72, y: 0.9 } },
  c_rug: { w: 1.5, h: 0.02, d: 1 },
  c_floor: { w: 1.2, h: 0.1, d: 1.2, deck: 1 },
  c_ceil: { w: 1.2, h: 0.08, d: 1.2, hang: 1, up: 1 },
  // of wood (build/wood.js)
  w_wall: { w: 0.8, h: 2.7, d: 0.2 },
  w_walll: { w: 2.4, h: 2.7, d: 0.2 },
  w_half: { w: 0.8, h: 1.04, d: 0.2 },
  w_pillar: { w: 0.2, h: 2.7, d: 0.2 },
  w_beam: { w: 2.4, h: 0.19, d: 0.16, hang: 1, y: 2.698 },
  w_ceil: { w: 1.2, h: 0.08, d: 1.2, hang: 1, up: 1 },
  w_roof: { w: 1.2, h: 0.72, d: 1.2, hang: 1, up: 1 },
  w_panel: { w: 0.8, h: 1.2, d: 0.03, wall: 1, y: 0.98 },
  w_saw: { w: 1, h: 0.84, d: 0.68, block: 1, saw: 1 },
  c_stairs: { w: 0.8, h: 0.92, d: 1.3, steps: [[-0.48, 0.18], [-0.24, 0.36], [0, 0.54], [0.24, 0.72], [0.48, 0.9]] },
  c_window: { w: 0.8, h: 2.7, d: 0.2 },
  c_doorframe: { w: 1, h: 2.1, d: 0.22, frame: 1 },
  c_door: { w: 0.9, h: 2.05, d: 0.05, swing: 1, leaf: "c_door", alone: 1 },
  door: { w: 1, h: 2.1, d: 0.24, y: 0, swing: 1, leaf: "door", casing: "doorframe" },
  pdoor: { w: 1.1, h: 2.14, d: 0.2, swing: 1, lim: 1, own: 1, posts: [[-0.505, -0.044], [0.505, -0.044]] },
  // the ARCADE
  a_door: { w: 1, h: 2.4, d: 0.2, swing: 1, leaf: "a_door", tall: 2.33 },
  a_table: { w: 0.8, h: 0.75, d: 0.8, block: 1, top: [[0, 0.75, 0]] },
  a_chair: { w: 0.52, h: 0.82, d: 0.52, block: 1, low: 0.455, sit: [[0, 0.455, 0.02]], rest: 0.55 },
  a_bin: { w: 0.66, h: 1.14, d: 0.6, block: 1 },
  a_kiosk: { w: 1.18, h: 1.1, d: 0.7, block: 1 },
  a_bench: { w: 1.76, h: 0.455, d: 0.44, block: 1, low: 0.455, sit: [[-0.4, 0.455, 0], [0.4, 0.455, 0]], rest: 0.6 },
  a_plant: { w: 0.66, h: 0.54, d: 0.66, block: 1 },
  a_totem: { w: 0.72, h: 1.92, d: 0.34, block: 1, ad: 1, pic: [[-1, 0.57, 0.855, 0, 1.24, 0.1085, 0], [-1, 0.57, 0.855, 0, 1.24, -0.1085, 1]] },
  w_exit: { w: 2.5, h: 2.6, d: 0.34, wall: 1, way: 1 },
  a_claw: { w: 0.86, h: 1.96, d: 0.9, block: 1, lit: 1, pic: [[10, 0.78, 0.165, 0, 1.84, 0.4405, 0]] },
  a_hock: { w: 1.22, h: 0.86, d: 2.2, block: 1 },
  a_change: { w: 0.56, h: 1.68, d: 0.46, block: 1, change: 1, pic: [[8, 0.44, 0.22, 0, 1.48, 0.2425, 0]] },
  a_prize: { w: 1.7, h: 1.03, d: 0.58, block: 1, top: [[0, 1.03, 0]], prize: 1 },
  a_stool: { w: 0.36, h: 0.72, d: 0.36, block: 1, low: 0.72, sit: [[0, 0.72, 0]], rest: 0.4 },
  a_esc: { w: 1.3, h: 1.02, d: 2.2, esc: 1 },
  // Level 5
  h_door: { w: 1, h: 2.4, d: 0.2, swing: 1, leaf: "h_door", tall: 2.33 },
  h_shut: { w: 1, h: 2.4, d: 0.1, fake: 1 },
  h_call: { w: 0.1, h: 0.22, d: 0.03, call: 1 },
  h_bed: { w: 1.9, h: 0.75, d: 2.16, block: 1, low: 0.64, sit: [[-0.5, 0.64, 0.4], [0.5, 0.64, 0.4]], rest: 1.35, lie: [0, 0.64, 0] },
  h_night: { w: 0.5, h: 0.62, d: 0.39, block: 1, top: [[0.13, 0.622, 0.05]], drawers: { model: "h_night_dr", at: [[0, 0.485, 0.178]], out: 0.26, in: [0, -0.055, -0.13] }, sound: "drawer" },
  h_lamp: { w: 0.33, h: 0.55, d: 0.33, lit: 1 },
  h_ward: { w: 1.3, h: 2.16, d: 0.6, block: 1, top: [], doors: { model: "h_ward_door", at: [[-0.61, 1.06, 0.285, 1], [0.61, 1.06, 0.285, -1]], max: 1.8 }, shelves: [[-0.35, 0.115, 0], [0.1, 0.115, 0.05], [0.4, 0.115, 0], [0, 1.735, 0], [-0.4, 1.735, 0.05]], store: 30, at: [0, 1, 0.1], sound: "locker" },
  h_desk: { w: 1.24, h: 0.765, d: 0.58, block: 1, top: [[-0.35, 0.766, 0.05], [0.35, 0.766, 0], [0, 0.766, -0.1]], drawers: { model: "h_desk_dr", at: [[0, 0.66, 0.245]], out: 0.3, in: [0, -0.04, -0.16] }, sound: "drawer" },
  h_wing: { w: 0.8, h: 1.17, d: 0.72, block: 1, low: 0.49, sit: [[0, 0.49, 0.08]], rest: 0.85 },
  h_sofa: { w: 1.96, h: 0.98, d: 0.84, block: 1, low: 0.5, sit: [[-0.5, 0.5, 0.08], [0.5, 0.5, 0.08]], rest: 0.95, lie: [0, 0.5, 0.05] },
  h_chair: { w: 0.42, h: 0.94, d: 0.45, block: 1, low: 0.52, sit: [[0, 0.52, 0.02]], rest: 0.6 },
  h_center: { w: 1.32, h: 0.77, d: 1.32, block: 1 },
  h_palm: { w: 0.46, h: 0.46, d: 0.46, block: 1 },
  h_recep: { w: 2.46, h: 1.1, d: 0.72, block: 1, top: [[0.6, 1.1, 0.1], [-0.15, 1.1, 0.12], [0.95, 1.1, 0]] },
  h_keys: { w: 1.74, h: 1.4, d: 0.25, wall: 1, y: 1.72 },
  h_art1: { w: 1.05, h: 0.82, d: 0.07, wall: 1, y: 1.75 },
  h_art2: { w: 1, h: 0.8, d: 0.07, wall: 1, y: 1.75 },
  h_art3: { w: 0.86, h: 0.7, d: 0.07, wall: 1, y: 1.75 },
  h_clock: { w: 0.52, h: 2.28, d: 0.32, block: 1 },
  h_bath: { w: 1.72, h: 0.63, d: 0.8, block: 1, low: 0.6, sit: [[0.1, 0.2, 0]], rest: 0.75 },
  h_sink: { w: 0.6, h: 0.92, d: 0.52, block: 1, tap: { at: [0, 0.93, -0.04], ml: 4e4 } },
  h_wc: { w: 0.4, h: 0.46, d: 0.62, block: 1, low: 0.46, sit: [[0, 0.46, 0.05]], rest: 0.3 },
  h_piano: { w: 1.5, h: 1, d: 1.85, block: 1, keys: 1 },
  h_book: { w: 1.24, h: 2.5, d: 0.4, block: 1 },
  h_fire: { w: 1.62, h: 1.11, d: 0.42, block: 1, lit: 1 },
  h_cart: { w: 1.16, h: 1.7, d: 0.62, block: 1 },
  h_btable: { w: 1.25, h: 0.75, d: 1.25, block: 1, lit: 1 },
  h_coffee: { w: 1.1, h: 0.46, d: 0.62, block: 1, top: [[0, 0.464, 0.1]] }
};

// src/make/data.js
var LIM = { levels: 12, obj: 7e3, total: 16e3, lights: 64, props: 150, monsters: 3, side: 220, high: 30, text: 160, bytes: 4e6, channels: 24, goals: 8 };
var MATS = [["Wallpaper", "wall"], ["Old carpet", "carpet"], ["Ceiling board", "ceil"], ["Plaster", "plaster"], ["Concrete", "concrete"], ["Brick", "brick"], ["White tiles", "tile"], ["Dark tiles", "tiled"], ["Wood", "wood"], ["Floorboards", "boards"], ["Parquet", "parquet"], ["Marble", "marble"], ["Steel", "steel"], ["Rust", "rust"], ["Tread plate", "tread"], ["Red wallpaper", "damask"], ["Red carpet", "redcar"], ["Checkered", "check"], ["Cloth", "cloth"], ["Asphalt", "asphalt"], ["Earth", "earth"], ["Grass", "grass"], ["Flesh", "flesh"], ["Plain", "plain"]];
var KEYS = [["Red", 12728874], ["Blue", 3104708], ["Green", 3971654], ["Yellow", 14726698], ["White", 15262938], ["Purple", 8537520], ["Orange", 14710826], ["Black", 2763310]];
var ch = (k, l) => [k, l, "ch", 0];
var num = (k, l, d, a, b, s) => [k, l, "num", d, a, b, s];
var pick = (k, l, d, L) => [k, l, "pick", d, L];
var on = (k, l, d) => [k, l, "on", d ? 1 : 0];
var text = (k, l, d = "") => [k, l, "text", d];
var col = (k, l, d) => [k, l, "color", d];
var keyOf = [["", "None"], ...KEYS.map((q, i) => [String(i), q[0]])];
var SOUNDS = [["hum", "Hum of lamps"], ["buzz", "Buzz"], ["drone", "Dark drone"], ["air", "Air"], ["fridge", "Machine"], ["waltz", "Old waltz"], ["arc_mall", "Mall music"], ["sea", "Sea"], ["gau_breath", "Breathing"], ["dim_breath", "Something big"], ["far_steps", "Steps, once"], ["far_door", "A door, once"], ["far_voice", "A voice, once"], ["bell", "Bell, once"], ["powerdown", "Power going out, once"], ["gau_call", "A scream, once"]];
var MON = [pick("ai", "What it does", "hunt", [["hunt", "Hunts"], ["patrol", "Patrols"], ["guard", "Guards this place"], ["wait", "Waits, then hunts"], ["calm", "Only walks about"]]), num("speed", "Speed", 1, 0.4, 1.6, 0.1), num("ear", "Hearing", 1, 0, 2, 0.1), num("eye", "Sight, metres", 15, 2, 30, 1), num("hp", "Health", 130, 20, 600, 10), num("leash", "Stays within, metres (0: no limit)", 0, 0, 60, 5), pick("path", "Patrol points", "A", ["A", "B", "C", "D"].map((q) => [q, q])), pick("spawn", "Comes", "start", [["start", "At the start"], ["ch", "When its wire is on"], ["time", "After a while"]]), num("after", "After, seconds", 30, 5, 600, 5), ch("ch", "Its wire"), on("back", "Comes back after it was beaten", 1), ch("out", "Turns on when beaten")];
var GEAR = {
  spawn: { n: "Start", c: "Ways", s: [0.9, 0.06, 0.9], flat: 1, pass: 1, tip: "Players begin here. With several, each takes the next one.", f: [] },
  check: { n: "Checkpoint", c: "Ways", s: [1.2, 0.06, 1.2], flat: 1, pass: 1, tip: "Whoever steps on it comes back here.", f: [on("heal", "Heals too", 1), ch("out", "Turns on")] },
  exit: { n: "Exit", c: "Ways", s: [1.1, 2.2, 0.3], pass: 1, tip: "Leads to another level, or ends it all.", f: [["to", "Leads to", "level", "end"], pick("at", "Arrives at", "start", [["start", "Start"], ["A", "Pad A"], ["B", "Pad B"], ["C", "Pad C"], ["D", "Pad D"]]), on("goals", "Only when every goal is done"), pick("key", "Needs a key", "", keyOf), ch("ch", "Only when its wire is on"), pick("who", "Takes", "each", [["each", "Whoever walks in"], ["all", "Everybody at once"]]), pick("fx", "Going over", "fade", [["fade", "Dark"], ["white", "Bright"], ["fall", "Falling"], ["cut", "At once"]]), text("say", "Words while going")] },
  pad: { n: "Teleport pad", c: "Ways", s: [1, 0.08, 1], flat: 1, pass: 1, tip: "Two pads with the same letter belong together. Exits can arrive at one.", f: [pick("id", "Letter", "A", ["A", "B", "C", "D"].map((q) => [q, q])), on("go", "Teleports", 1), ch("ch", "Only when its wire is on")] },
  door: { n: "Door", c: "Ways", s: [1, 2.1, 0.1], tip: "Opens by hand, with a key, or by a wire.", f: [pick("how", "Opens", "hand", [["hand", "By hand"], ["key", "With a key"], ["ch", "By its wire"]]), pick("key", "Which key", "0", keyOf.slice(1)), ch("ch", "Its wire"), pick("way", "Moves", "turn", [["turn", "Turns"], ["side", "Slides"], ["up", "Goes up"]]), num("shut", "Shuts after, seconds (0: never)", 0, 0, 60, 1), ch("out", "Turns on when open")], shape: "wall", m: 8 },
  lift: { n: "Moving platform", c: "Ways", s: [2, 0.2, 2], tip: "Goes there and back. It carries whoever stands on it.", f: [num("dx", "Sideways, metres", 0, -20, 20, 0.5), num("dy", "Up, metres", 2.7, -20, 20, 0.1), num("dz", "Along, metres", 0, -20, 20, 0.5), num("secs", "Seconds for one way", 4, 1, 60, 1), num("hold", "Waits, seconds", 2, 0, 60, 1), pick("run", "Runs", "loop", [["loop", "All the time"], ["ch", "While its wire is on"], ["stand", "When somebody stands on it"]]), ch("ch", "Its wire")], shape: "cube", m: 14 },
  key: { n: "Key", c: "Puzzles", s: [0.24, 0.12, 0.12], pass: 1, tip: "Walk up and take it.", f: [pick("key", "Colour", "0", keyOf.slice(1)), on("all", "Everybody has it then", 1)] },
  button: { n: "Button", c: "Puzzles", s: [0.2, 0.2, 0.12], pass: 1, tip: "Press it with your hand.", f: [ch("out", "Its wire"), pick("how", "It", "flip", [["flip", "Turns on, then off"], ["once", "Turns on for good"], ["hold", "Is on for a while"]]), num("secs", "For seconds", 5, 1, 120, 1), ch("ch", "Only when this wire is on")] },
  plate: { n: "Pressure plate", c: "Puzzles", s: [1, 0.06, 1], flat: 1, pass: 1, tip: "On while somebody stands on it.", f: [ch("out", "Its wire"), on("stay", "Stays on"), num("need", "How many people", 1, 1, 8, 1)] },
  keypad: { n: "Number lock", c: "Puzzles", s: [0.3, 0.4, 0.08], pass: 1, tip: "The right number turns its wire on.", f: [text("code", "Number", "1234"), ch("out", "Its wire")] },
  logic: { n: "Logic", c: "Puzzles", s: [0.3, 0.3, 0.3], pass: 1, hide: 1, tip: "Nobody sees it when playing. It listens to two wires and turns on a third.", f: [pick("op", "On when", "and", [["and", "Both are on"], ["or", "One of them is on"], ["not", "The first is off"], ["xor", "Only one is on"], ["wait", "The first was on for a while"], ["count", "The first went on so often"], ["tick", "On and off, again and again"], ["rand", "By chance, when the first goes on"]]), ch("a", "First wire"), ch("b", "Second wire"), num("n", "Seconds, or how often", 3, 1, 120, 1), ch("out", "Turns on")] },
  zone: { n: "Trigger", c: "Triggers", s: [3, 2.4, 3], zone: 1, pass: 1, hide: 1, tip: "Something happens when a player walks in.", f: [ch("out", "Turns on"), pick("how", "For", "once", [["once", "Good"], ["in", "As long as somebody is in it"]]), text("say", "Words that appear"), ["snd", "Sound", "sound", ""], ch("ch", "Only when this wire is on")] },
  harm: { n: "Danger", c: "Triggers", s: [3, 1, 3], zone: 1, pass: 1, tip: "Hurts, kills or heals whoever is in it.", f: [num("hp", "Health each second (minus hurts)", -20, -100, 50, 5), on("kill", "Kills at once"), ch("ch", "Only when this wire is on"), col("col", "Colour", 11545114), on("see", "One can see it", 1)] },
  gold: { n: "Thing to collect", c: "Goals", s: [0.3, 0.3, 0.3], pass: 1, tip: "For the goal \u201CCollect\u201D.", f: [pick("set", "Group", "A", ["A", "B", "C", "D"].map((q) => [q, q])), col("col", "Colour", 15253578), ch("out", "Turns on when taken")] },
  item: { n: "Item", c: "Goals", s: [0.3, 0.3, 0.3], pass: 1, tip: "Food, water, tools, weapons: everything the game has.", f: [["item", "Which", "item", "torch"], num("c", "How many", 1, 1, 24, 1), num("back", "Comes back after, seconds (0: never)", 0, 0, 600, 10)] },
  sign: { n: "Sign", c: "Look", s: [1.2, 0.5, 0.04], pass: 1, tip: "Your own words on a wall.", f: [text("say", "Words", "EXIT"), col("col", "Letters", 15788240), col("bg", "Board", 2762272), on("lit", "Glows")] },
  prop: { n: "Furniture", c: "Furniture", s: [1, 1, 1], tip: "It only stands there: its doors and drawers do not open.", f: [["what", "Which", "furn", "chair"]] },
  lamp: { n: "Lamp", c: "Look", s: [1.2, 0.08, 0.6], pass: 1, tip: "Light. Walls throw shadows.", f: [pick("look", "Kind", "panel", [["panel", "Panel"], ["tube", "Tube"], ["bulb", "Bulb"], ["none", "Light only"]]), col("col", "Colour", 16773320), num("pow", "Brightness", 1, 0.1, 3, 0.1), num("r", "Reaches, metres", 8, 2, 16, 0.5), pick("flick", "It", "", [["", "Is steady"], ["a", "Flickers a little"], ["b", "Is broken"], ["c", "Pulses"]]), ch("ch", "Its wire (none: always on)")] },
  sound: { n: "Sound", c: "Look", s: [0.3, 0.3, 0.3], pass: 1, hide: 1, tip: "Heard from here.", f: [["snd", "Which", "sound", "hum"], num("vol", "Loudness", 0.7, 0.1, 1.5, 0.1), num("r", "Reaches, metres", 10, 2, 40, 1), ch("ch", "Its wire (none: always on)")] },
  gaunt: { n: "The Gaunt", c: "Monsters", s: [0.7, 2.3, 0.7], pass: 1, mon: 1, tip: "Hears steps, runs, climbs, throws, breaks doors.", f: [...MON, on("doors", "Breaks doors", 1), on("throw", "Throws things", 1), pick("hit", "When it has you", "kill", [["kill", "It kills"], ["hurt", "It only hurts"]])] },
  dimmer: { n: "The Dimmer", c: "Monsters", s: [1.4, 1.3, 2.2], pass: 1, mon: 1, one: 1, tip: "Drawn to light and noise. Lamps go out around it. One in a level.", f: MON },
  point: { n: "Patrol point", c: "Monsters", s: [0.5, 0.06, 0.5], flat: 1, pass: 1, hide: 1, tip: "Monsters that patrol go from 1 to 2 to 3.", f: [pick("path", "Path", "A", ["A", "B", "C", "D"].map((q) => [q, q])), num("n", "Number", 1, 1, 24, 1), num("hold", "Waits here, seconds", 2, 0, 60, 1)] }
};
var FURN = { chair: "Office chair", desk: "Desk", cabinet: "File cabinet", locker: "Locker", shelf: "Steel shelf", box: "Box", vending: "Vending machine", cooler: "Water cooler", fountain: "Drinking fountain", couch: "Old couch", mattress: "Mattress", bin: "Bin", sign: "Wet floor sign", phone: "Telephone", boombox: "Tape player", clock: "Wall clock", vent: "Vent", outlet: "Socket", papers: "Papers", c_chair: "Wooden chair", c_armchair: "Armchair", c_couch: "Couch", c_bed: "Bed", c_bed2: "Double bed", c_table: "Table", c_desk: "Wooden desk", c_nightstand: "Nightstand", c_workbench: "Workbench", c_crate: "Crate", c_chest: "Chest", c_bookshelf: "Bookshelf", c_shelf: "Wooden shelf", c_cabinet: "Cupboard", c_barrel: "Barrel", c_lamp: "Standing lamp", c_picture: "Picture", c_plant: "Plant", c_tub: "Bathtub", c_rug: "Rug", h_bed: "Hotel bed", h_night: "Hotel nightstand", h_ward: "Wardrobe", h_desk: "Writing desk", h_wing: "Wing chair", h_sofa: "Hotel sofa", h_chair: "Hotel chair", h_center: "Round table", h_palm: "Palm", h_recep: "Front desk", h_art1: "Painting, large", h_art2: "Painting", h_art3: "Painting, small", h_clock: "Grandfather clock", h_bath: "Hotel bathtub", h_sink: "Sink", h_wc: "Toilet", h_piano: "Piano", h_book: "Bookcase", h_fire: "Fireplace", h_cart: "Luggage cart", h_coffee: "Coffee table", a_table: "Food court table", a_chair: "Food court chair", a_bin: "Mall bin", a_bench: "Mall bench", a_plant: "Mall plant", a_claw: "Claw machine", a_prize: "Prize counter", a_stool: "Arcade stool", a_totem: "Mall sign" };
for (const k in FURN) if (!F[k]) delete FURN[k];
var furnSize = (k) => [F[k].w, F[k].h, F[k].d];
var isGear = (k) => Object.prototype.hasOwnProperty.call(GEAR, k);
var isShape = (k) => Object.prototype.hasOwnProperty.call(SHAPES, k);
var ENV = { amb: 0.22, ambc: 16773328, haze: 2762e3, sky: 1315079, fog: 1, snd: "hum", snda: 0.25, w: 32, d: 32, ground: 1, gm: 1, gc: 16777215, flick: 0, tmp: 1 };
var RULES = { lives: 0, back: "check", hurt: 1, needs: 0, sprint: 1, torch: 1, pvp: 0, time: 0, health: 100, intro: "", outro: "", goals: [] };
var GOALS = { collect: ["Collect", "set"], wire: ["Turn on a wire", "ch"], level: ["Reach a level", "level"], last: ["Survive, seconds", "n"], beat: ["Beat the monsters", "n"] };
var N = (v, a, b, d = 0) => {
  v = +v;
  return Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : d;
};
var R = (v, k = 1e4) => Math.round(v * k) / k;
var str = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\ufeff]/g, " ").slice(0, n);
var own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
var color = (v, d) => Number.isInteger(v) && v >= 0 && v <= 16777215 ? v : d;
var ID = /^[a-z0-9]{1,14}$/;
function setting(f, v) {
  const [, , t, d, a, b] = f;
  switch (t) {
    case "ch":
      return Math.round(N(v, 0, LIM.channels));
    case "num":
      return R(N(v, a, b, d), 100);
    case "pick":
      return a.some((q) => q[0] === v) ? v : d;
    case "on":
      return v ? 1 : 0;
    case "text":
      return str(v == null ? d : v, LIM.text);
    case "color":
      return color(v, d);
    case "furn":
      return typeof v === "string" && own(FURN, v) ? v : d;
    case "item":
      return typeof v === "string" && own(ITEMS, v) ? v : d;
    case "level":
      return v === "end" || ID.test(v || "") ? v : "end";
    case "sound":
      return v === "" || SOUNDS.some((q) => q[0] === v) ? v : d;
  }
  return d;
}
var gearOf = (k, g = {}) => Object.fromEntries(GEAR[k].f.map((f) => [f[0], setting(f, g && own(g, f[0]) ? g[f[0]] : f[3])]));
function cleanObj(o) {
  if (!o || typeof o !== "object" || typeof o.k !== "string" || !(isGear(o.k) || isShape(o.k)) || !ID.test(o.i || "")) return null;
  const vec = (a, n, lo, hi) => Array.isArray(a) && a.length === n && a.every(Number.isFinite) ? a.map((v) => R(N(v, lo, hi))) : null, p = vec(o.p, 3, -110, 110), s = vec(o.s, 3, 0.02, 220);
  let q = vec(o.q, 4, -1, 1);
  if (!p || !s || !q) return null;
  const l = Math.hypot(...q);
  if (l < 0.1) return null;
  q = q.map((v) => R(v / l, 1e5));
  p[1] = N(p[1], -20, LIM.high);
  const r = { i: o.i, k: o.k, p, q, s, m: Math.round(N(o.m, 0, MATS.length - 1)), c: color(o.c, 16777215), v: Math.round(N(o.v, 0, 1e9)) };
  if (["s", "l", "g"].includes(o.f)) r.f = o.f;
  if (o.t != null && +o.t !== 1) r.t = R(N(o.t, 0.1, 10, 1), 100);
  if (o.by) r.by = str(o.by, 24);
  if (o.z) r.z = 1;
  if (o.fl) r.fl = 1;
  if (o.nc) r.nc = 1;
  if (o.w) {
    r.w = Math.round(N(o.w, 0, LIM.channels));
    r.wm = o.wm === "on" ? "on" : "off";
  }
  if (ID.test(o.gr || "")) r.gr = o.gr;
  if (o.k === "ceil" && o.li) {
    r.li = 1;
    r.lc = color(o.lc, 16773320);
    r.lp = R(N(o.lp, 0.1, 3, 1), 100);
    r.ls = R(N(o.ls, 1.6, 12, 2.6), 100);
  }
  if (isGear(o.k)) {
    r.g = gearOf(o.k, o.g);
    const G = GEAR[o.k];
    if (o.k === "prop") r.s = furnSize(r.g.what);
    else if (!G.zone && !G.shape) r.s = r.s.map((v, i) => R(Math.max(G.s[i] * 0.5, Math.min(G.s[i] * 4, v))));
  }
  return r;
}
function cleanEnv(e) {
  const E = ENV, o = { ...E };
  if (!e || typeof e !== "object") return o;
  o.amb = R(N(e.amb, 0, 1, E.amb), 100);
  for (const k of ["ambc", "haze", "sky", "gc"]) o[k] = color(e[k], E[k]);
  o.fog = R(N(e.fog, 0, 4, 1), 100);
  o.snd = SOUNDS.some((q) => q[0] === e.snd) || e.snd === "" ? e.snd : E.snd;
  o.snda = R(N(e.snda, 0, 1, E.snda), 100);
  o.w = Math.round(N(e.w, 6, LIM.side, E.w));
  o.d = Math.round(N(e.d, 6, LIM.side, E.d));
  o.ground = e.ground === 0 ? 0 : 1;
  o.gm = Math.round(N(e.gm, 0, MATS.length - 1, 1));
  o.flick = R(N(e.flick, 0, 1), 100);
  o.tmp = [0, 1, 2].includes(e.tmp) ? e.tmp : 1;
  return o;
}
function cleanRules(r) {
  const D = RULES, o = { ...D, goals: [] };
  if (!r || typeof r !== "object") return o;
  o.lives = Math.round(N(r.lives, 0, 20));
  o.back = ["check", "start"].includes(r.back) ? r.back : "check";
  for (const k of ["hurt", "needs", "sprint", "torch", "pvp"]) o[k] = own(r, k) ? r[k] ? 1 : 0 : D[k];
  o.time = Math.round(N(r.time, 0, 7200));
  o.health = Math.round(N(r.health, 10, 100, 100));
  o.intro = str(r.intro, 240);
  o.outro = str(r.outro, 240);
  if (Array.isArray(r.goals)) o.goals = r.goals.slice(0, LIM.goals).filter((g) => g && own(GOALS, g.t)).map((g) => ({ t: g.t, say: str(g.say, 60), ...g.t === "collect" ? { set: "ABCD".includes(g.set) && g.set ? g.set : "A" } : g.t === "wire" ? { ch: Math.round(N(g.ch, 1, LIM.channels, 1)) } : g.t === "level" ? { level: ID.test(g.level || "") ? g.level : "" } : { n: Math.round(N(g.n, 1, 3600, g.t === "last" ? 60 : 1)) } }));
  return o;
}
function cleanLevel(l, left = LIM.total) {
  if (!l || typeof l !== "object" || !ID.test(l.id || "")) return null;
  const o = { id: l.id, at: Math.round(N(l.at, 0, 63)), n: str(l.n, 30) || "Level", env: cleanEnv(l.env), obj: {} };
  let n = 0;
  for (const k of Object.keys(l.obj || {})) {
    if (n >= LIM.obj || n >= left) break;
    const q = cleanObj(l.obj[k]);
    if (q && q.i === k) {
      o.obj[k] = q;
      n++;
    }
  }
  return o;
}
function clean(c) {
  if (!c || typeof c !== "object" || !c.levels || typeof c.levels !== "object") return null;
  const o = { v: 1, id: ID.test(c.id || "") ? c.id : newId(), name: str(c.name, 40) || "My Backrooms", about: str(c.about, 400), by: str(c.by, 24), byName: str(c.byName, 24), made: N(c.made, 0, 1e15, Date.now()), changed: N(c.changed, 0, 1e15, Date.now()), levels: {}, order: [], rules: cleanRules(c.rules), nid: Math.round(N(c.nid, 1, 1e9, 1)), rev: Math.round(N(c.rev, 0, 1e9)) };
  let left = LIM.total;
  for (const id of (Array.isArray(c.order) ? c.order : Object.keys(c.levels)).slice(0, LIM.levels)) {
    const l = own(c.levels, id) && !o.levels[id] ? cleanLevel(c.levels[id], left) : null;
    if (l && l.id === id) {
      o.levels[id] = l;
      o.order.push(id);
      left -= Object.keys(l.obj).length;
    }
  }
  if (!o.order.length) return null;
  for (const l of o.order) for (const q of Object.values(o.levels[l].obj)) if (q.g && q.g.to && q.g.to !== "end" && !o.levels[q.g.to]) q.g.to = "end";
  {
    const used = /* @__PURE__ */ new Set();
    for (const k of o.order) {
      const l = o.levels[k];
      while (used.has(l.at)) l.at = (l.at + 1) % 64;
      used.add(l.at);
    }
  }
  if (c.from) o.from = str(c.from, 14);
  if (c.pub) o.pub = str(c.pub, 14);
  if (c.pubv) o.pubv = Math.round(N(c.pubv, 0, 1e6));
  if (c.ed && typeof c.ed === "object") {
    o.ed = {};
    for (const k of Object.keys(c.ed).slice(0, 60)) if (/^[a-z0-9]{6,24}$/.test(k) && ["edit", "look"].includes(c.ed[k])) o.ed[k] = c.ed[k];
  }
  o.open = c.open === "edit" ? "edit" : "look";
  return o;
}
var newId = (n = 10) => {
  let s = "";
  for (let i = 0; i < n; i++) s += "abcdefghijkmnpqrstuvwxyz23456789"[Math.floor(Math.random() * 32)];
  return s;
};
var count = (l) => Object.keys(l.obj).length;
var total = (c) => c.order.reduce((a, k) => a + count(c.levels[k]), 0);
function check(c) {
  const L = [];
  const first = c.levels[c.order[0]];
  let end = false;
  const reach = /* @__PURE__ */ new Set([c.order[0]]), Q = [c.order[0]];
  while (Q.length) for (const o of Object.values(c.levels[Q.shift()].obj)) if (o.k === "exit") {
    if (o.g.to === "end") end = true;
    else if (c.levels[o.g.to] && !reach.has(o.g.to)) {
      reach.add(o.g.to);
      Q.push(o.g.to);
    }
  }
  if (!Object.values(first.obj).some((o) => o.k === "spawn")) L.push(["bad", first.n + " has no Start."]);
  if (!end) L.push(["bad", "No exit ends it. Set an Exit to \u201CThe end\u201D."]);
  for (const id of c.order) {
    const l = c.levels[id], O = Object.values(l.obj);
    if (!reach.has(id)) L.push(["warn", "Nothing leads to " + l.n + "."]);
    if (id !== c.order[0] && !O.some((o) => o.k === "spawn" || o.k === "pad")) L.push(["bad", l.n + " has no Start."]);
    const outs = new Set(O.flatMap((o) => o.g && o.g.out ? [o.g.out] : [])), keys = new Set(c.order.flatMap((k) => Object.values(c.levels[k].obj)).filter((o) => o.k === "key").map((o) => o.g.key));
    for (const o of O) {
      if (!o.g) continue;
      const n = GEAR[o.k].n + " in " + l.n;
      if ((o.k === "door" && o.g.how === "key" || o.k === "exit" && o.g.key) && !keys.has(o.g.key)) L.push(["bad", n + " needs a key that is nowhere."]);
      const w = o.k === "door" ? o.g.how === "ch" ? o.g.ch : 0 : ["exit", "pad", "harm"].includes(o.k) ? o.g.ch : 0;
      if (w && !outs.has(w)) L.push([o.k === "exit" ? "bad" : "warn", n + " waits for wire " + w + ", which nothing turns on."]);
      if (o.k === "door" && o.g.how === "ch" && !o.g.ch) L.push(["warn", n + " has no wire."]);
      if (GEAR[o.k].mon && o.g.ai === "patrol" && !O.some((p) => p.k === "point" && p.g.path === o.g.path)) L.push(["warn", n + " has no patrol points."]);
    }
  }
  for (const g of c.rules.goals) if (g.t === "collect" && !c.order.some((k) => Object.values(c.levels[k].obj).some((o) => o.k === "gold" && o.g.set === g.set))) L.push(["bad", "There is nothing to collect in group " + g.set + "."]);
  return L;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  LIM,
  check,
  clean,
  total
});
