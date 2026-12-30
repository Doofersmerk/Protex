// Keeps the chunks round the player: asks the workers for them, puts light into the atlas and walls into the scene, and throws away what is far behind. Memory stays the same however far one walks.
import * as T from 'three';
import { CH, CHM, PX, H, HEAD, HALF, OPEN, WALL, LINTEL, LOW } from '../config.js';
import { RING, U, wallMat, floorMat, ceilMat, lampMat, haloMat } from '../gfx/materials.js';
const mod = (a, n) => ((a % n) + n) % n, key = (x, z) => x + ',' + z;
export class World {
  constructor(o) {
    Object.assign(this, { seed: 1, opt: {}, view: 2, onChunk: null, onDrop: null }, o); this.chunks = new Map(); this.pending = new Map(); this.job = 0; this.queue = []; this.root = new T.Group(); this.scene.add(this.root);
    const S = RING * CH, tex = (f, n) => { const t = new T.DataTexture(new Uint8Array(S * S * n), S, S, f, T.UnsignedByteType); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = t.magFilter = T.LinearFilter; t.generateMipmaps = false; t.unpackAlignment = 1; t.needsUpdate = true; return t; };
    this.lm = tex(T.RGBAFormat, 4); this.sm = tex(T.RGFormat, 2); U.uLM.value = this.lm; U.uSM.value = this.sm;
    const t = this.textures; this.m = { wall: wallMat(t), floor: floorMat(t), ceil: ceilMat(t), lamp: lampMat(t), halo: haloMat() };
    const flat = (y, up) => { const g = new T.BufferGeometry(), R = CHM * 3.5, n = 7, p = [], k = [], i = []; for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) { const a = -R + x * CHM + CHM / 2, b = -R + z * CHM + CHM / 2, s = p.length / 3; p.push(a, y, b, a + CHM, y, b, a + CHM, y, b + CHM, a, y, b + CHM); k.push(0, 0, 0, 0); if (up) i.push(s, s + 2, s + 1, s, s + 3, s + 2); else i.push(s, s + 1, s + 2, s, s + 2, s + 3); } g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(p.map((_, q) => q % 3 === 1 ? (up ? 1 : -1) : 0), 3)); g.setAttribute('kind', new T.Float32BufferAttribute(k, 1)); g.setIndex(i); return g; };
    this.floor = new T.Mesh(flat(0, true), this.m.floor); this.ceil = new T.Mesh(flat(H, false), this.m.ceil); for (const q of [this.floor, this.ceil]) { q.frustumCulled = false; q.renderOrder = 2; this.root.add(q); }
    this.maxLamps = 2600; const lg = new T.InstancedBufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute([-.5, 0, -.5, .5, 0, -.5, .5, 0, .5, -.5, 0, .5], 3)); lg.setIndex([0, 1, 2, 0, 2, 3]); this.lampA = new T.InstancedBufferAttribute(new Float32Array(this.maxLamps * 4), 4); this.lampS = new T.InstancedBufferAttribute(new Float32Array(this.maxLamps * 2), 2); lg.setAttribute('lamp', this.lampA); lg.setAttribute('st', this.lampS); lg.instanceCount = 0; this.lampG = lg;
    this.lampM = new T.Mesh(lg, this.m.lamp); this.haloM = new T.Mesh(lg, this.m.halo); this.lampM.frustumCulled = this.haloM.frustumCulled = false; this.lampM.renderOrder = 1; this.haloM.renderOrder = 60; this.root.add(this.lampM, this.haloM);
    this.workers = []; const n = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 4) - 2)); for (let i = 0; i < n; i++) { const w = new Worker(this.workerUrl); w.busy = 0; w.onmessage = e => this.done(w, e.data); w.onerror = e => { this.error = e.message; console.error('worker', e.message); }; this.workers.push(w); }
    this.center = null; this.ready = [];
  }
  setSeed(seed, opt) { this.clear(); this.seed = seed; this.opt = opt || {}; this.center = null; this.workers.forEach(w => w.postMessage({ t: 'reset' })); }
  clear() { for (const c of [...this.chunks.values()]) this.drop(c); this.pending.clear(); this.queue = []; this.ready = []; this.job += 1000000; }
  need(cx, cz) { const L = [], v = this.view; for (let z = -v; z <= v; z++) for (let x = -v; x <= v; x++) L.push([cx + x, cz + z, Math.max(Math.abs(x), Math.abs(z)) + (x * x + z * z) * .01]); return L.sort((a, b) => a[2] - b[2]); }
  update(x, z, dirx = 0, dirz = 0) {                                             // once per frame
    const cx = Math.floor(x / CHM), cz = Math.floor(z / CHM), far = this.view;
    if (!this.center || this.center[0] !== cx || this.center[1] !== cz) {
      this.center = [cx, cz]; this.queue = this.need(cx, cz).filter(q => !this.chunks.has(key(q[0], q[1])) && !this.pending.has(key(q[0], q[1]))); for (const c of [...this.chunks.values()]) if (Math.max(Math.abs(c.cx - cx), Math.abs(c.cz - cz)) > far + (far < 3 ? 1 : 0)) this.drop(c);
      const p = [(cx + .5) * CHM, 0, (cz + .5) * CHM]; this.floor.position.set(...p); this.ceil.position.set(...p); this.lampDirty = true;
    }
    for (const w of this.workers) while (w.busy < 2 && this.queue.length) { const q = this.queue.shift(), k = key(q[0], q[1]); if (this.chunks.has(k) || this.pending.has(k)) continue; const j = ++this.job; this.pending.set(k, j); w.busy++; w.postMessage({ t: 'chunk', job: j, seed: this.seed, cx: q[0], cz: q[1], opt: this.opt }); }
    if (this.ready.length) this.put(this.ready.shift()); if (this.lampDirty) this.fillLamps();
  }
  done(w, c) { w.busy--; const k = key(c.cx, c.cz); if (this.pending.get(k) !== c.job) return; if (c.err) { console.error(c.err); this.error = c.err; this.pending.delete(k); return; } this.ready.push(c); }
  put(c) {
    const k = key(c.cx, c.cz); if (this.pending.get(k) !== c.job) return; this.pending.delete(k); const ct = this.center; if (ct && Math.max(Math.abs(c.cx - ct[0]), Math.abs(c.cz - ct[1])) > this.view + 1) return;
    const X = mod(c.cx, RING) * CH, Z = mod(c.cz, RING) * CH; this.sub(this.lm, c.lm, 4, X, Z); this.sub(this.sm, c.sm, 2, X, Z); c.lm = c.sm = null;
    const g = new T.BufferGeometry(), n = c.mesh.nor.length / 4, kd = new Uint8Array(n * 4); for (let i = 0; i < n; i++) kd[i * 4] = c.mesh.nor[i * 4 + 3]; g.setAttribute('position', new T.BufferAttribute(c.mesh.pos, 3)); g.setAttribute('normal', new T.InterleavedBufferAttribute(new T.InterleavedBuffer(c.mesh.nor, 4), 3, 0, true)); g.setAttribute('kind', new T.InterleavedBufferAttribute(new T.InterleavedBuffer(kd, 4), 1, 0, false)); g.setIndex(new T.BufferAttribute(c.mesh.idx, 1));
    g.boundingSphere = new T.Sphere(new T.Vector3(CHM / 2, H / 2, CHM / 2), CHM * .72); c.walls = new T.Mesh(g, this.m.wall); c.walls.position.set(c.cx * CHM, 0, c.cz * CHM); c.walls.matrixAutoUpdate = false; c.walls.updateMatrix(); c.walls.renderOrder = 0; this.root.add(c.walls); c.mesh = null; this.chunks.set(k, c); this.lampDirty = true; this.onChunk && this.onChunk(c);
  }
  sub(tex, data, n, x, z) { const S = RING * CH, D = tex.image.data; for (let j = 0; j < CH; j++) D.set(data.subarray(j * CH * n, (j + 1) * CH * n), ((z + j) * S + x) * n); const r = this.renderer, p = r.properties.get(tex); if (p && p.__webglTexture) { const gl = r.getContext(); r.state.activeTexture(gl.TEXTURE0); r.state.bindTexture(gl.TEXTURE_2D, p.__webglTexture); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.pixelStorei(gl.UNPACK_ROW_LENGTH, 0); gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0); gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, 0); gl.texSubImage2D(gl.TEXTURE_2D, 0, x, z, CH, CH, n === 4 ? gl.RGBA : gl.RG, gl.UNSIGNED_BYTE, data); } else tex.needsUpdate = true; }
  fillLamps() { this.lampDirty = false; const c0 = this.center, L = [...this.chunks.values()].sort((a, b) => Math.hypot(a.cx - c0[0], a.cz - c0[1]) - Math.hypot(b.cx - c0[0], b.cz - c0[1])), ox = c0[0] * CHM, oz = c0[1] * CHM; this.lampM.position.set(ox, 0, oz); this.haloM.position.set(ox, 0, oz); let n = 0; const A = this.lampA.array, S = this.lampS.array; for (const c of L) for (let i = 0; i < c.lamps.length && n < this.maxLamps; i += 4) { A[n * 4] = c.lamps[i] + c.cx * CHM - ox; A[n * 4 + 1] = 0; A[n * 4 + 2] = c.lamps[i + 1] + c.cz * CHM - oz; A[n * 4 + 3] = (i / 4) % 2; S[n * 2] = c.lamps[i + 2]; S[n * 2 + 1] = c.lamps[i + 3]; n++; } this.lampG.instanceCount = n; this.lampA.needsUpdate = this.lampS.needsUpdate = true; }
  drop(c) { this.onDrop && this.onDrop(c); this.root.remove(c.walls); c.walls.geometry.dispose(); this.chunks.delete(key(c.cx, c.cz)); this.lampDirty = true; }
  chunkAt(x, z) { return this.chunks.get(key(Math.floor(x / CHM), Math.floor(z / CHM))); }
  px(x, z) { const c = this.chunkAt(x, z); if (!c) return WALL; return c.mask[Math.min(CH - 1, Math.floor((z - c.cz * CHM) / PX)) * CH + Math.min(CH - 1, Math.floor((x - c.cx * CHM) / PX))]; }
  solid(x, z, y0, y1) { const v = this.px(x, z); return v === WALL || (v === LINTEL && y1 > HEAD) || (v === LOW && y0 < HALF); }
  light(x, z) { const S = RING * CH, i = (mod(Math.floor(z / PX), S) * S + mod(Math.floor(x / PX), S)) * 4, D = this.lm.image.data, a = D[i] / 255, f = D[i + 3] / 255, o = U.uOut.value, k = Math.hypot(x - o.x, z - o.y) < o.z ? o.w : 1; return (a * a * 2 + f * f * 2 * U.uFlick.value) * k; }
  get loaded() { return this.queue.length === 0 && this.pending.size === 0 && this.ready.length === 0; }
}
