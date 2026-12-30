// The body: the headset moves freely in the room, the floor under it is moved with the sticks. Walls stop the head as well as the feet, and the view is never turned or shaken by the game.
import * as T from 'three'; import { PLAYER, PX, CHM, CH, WALL, LOW, LINTEL, HEAD, HALF } from './config.js'; import { S } from './settings.js'; import { A } from './audio.js';
const V = new T.Vector3(), Q = new T.Quaternion(), E = new T.Euler(), UP = new T.Vector3(0, 1, 0);
export class Player {
  constructor(o) { Object.assign(this, o); this.rig = new T.Group(); this.scene.add(this.rig); this.rig.add(this.camera); this.head = new T.Vector3(0, 1.6, 0); this.last = null; this.y = 0; this.vy = 0; this.air = false; this.sprinting = false; this.crouched = 0; this.crouchOn = false; this.moving = 0; this.stepAt = 0; this.sit = null; this.sitY = 0; this.turnReady = true; this.dist = 0; this.boxes = () => []; this.frozen = false; this.fade = 0; this.fadeTo = 0; this.makeVeil(); }
  makeVeil() {
    const m = new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, side: T.BackSide, uniforms: { f: { value: 0 }, v: { value: 0 }, c: { value: new T.Color(0, 0, 0) } }, vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec3 p; uniform float f, v; uniform vec3 c; void main(){ vec3 d = normalize(p); float a = acos(clamp(-d.z, -1., 1.)); float k = smoothstep(1.15 - v * .72, 1.35 - v * .52, a) * step(.01, v); gl_FragColor = vec4(c, max(f, k)); }' });
    this.veil = new T.Mesh(new T.SphereGeometry(.28, 24, 16), m); this.veil.renderOrder = 999; this.veil.frustumCulled = false; this.camera.add(this.veil);
  }
  get yaw() { E.setFromQuaternion(this.camera.getWorldQuaternion(Q), 'YXZ'); return E.y; }
  headNow() { return this.camera.getWorldPosition(this.head); }
  place(x, z, yaw) { this.rig.updateMatrixWorld(true); if (yaw != null) { this.rig.rotation.y += yaw - this.yaw; this.rig.updateMatrixWorld(true); } this.headNow(); this.rig.position.x += x - this.head.x; this.rig.position.z += z - this.head.z; this.y = 0; this.vy = 0; this.sit = null; this.sitY = 0; this.rig.updateMatrixWorld(true); this.headNow(); this.last = { x, z }; }
  // a round body against the plan and the furniture: pushed out of whatever it touches
  push(x, z, r, y0, y1) {
    const w = this.world; for (let it = 0; it < 4; it++) {
      let bx = 0, bz = 0, bd = 0; const i0 = Math.floor((x - r) / PX), i1 = Math.floor((x + r) / PX), j0 = Math.floor((z - r) / PX), j1 = Math.floor((z + r) / PX);
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { if (!w.solid((i + .5) * PX, (j + .5) * PX, y0, y1)) continue; const cx = Math.max(i * PX, Math.min(x, (i + 1) * PX)), cz = Math.max(j * PX, Math.min(z, (j + 1) * PX)), dx = x - cx, dz = z - cz, d = Math.hypot(dx, dz); if (d < r) { const p = r - d; if (p > bd) { bd = p; if (d > 1e-5) { bx = dx / d * p; bz = dz / d * p; } else { bx = x - (i + .5) * PX > 0 ? p : -p; bz = 0; } } } }
      for (const b of this.boxes(x, z)) { if (y0 >= b.h - .02 || y1 <= b.y || (b.low && b.h - (y0 - .12) < .27)) continue; const c = b.c, s = b.s, lx = (x - b.x) * c - (z - b.z) * s, lz = (x - b.x) * s + (z - b.z) * c, cx = Math.max(-b.w, Math.min(lx, b.w)), cz = Math.max(-b.d, Math.min(lz, b.d)); let dx = lx - cx, dz = lz - cz, d = Math.hypot(dx, dz), p = r - d; if (p <= 0) continue; if (d < 1e-5) { const ax = b.w - Math.abs(lx), az = b.d - Math.abs(lz); if (ax < az) { dx = Math.sign(lx || 1); dz = 0; p = r + ax; } else { dx = 0; dz = Math.sign(lz || 1); p = r + az; } } else { dx /= d; dz /= d; } if (p > bd) { bd = p; bx = (dx * c + dz * s) * p; bz = (-dx * s + dz * c) * p; } }
      if (bd < 1e-4) break; x += bx; z += bz;
    } return [x, z];
  }
  slide(x0, z0, x1, z1, r, y0, y1) { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, z1 - z0) / .08)); let x = x0, z = z0; for (let i = 0; i < n; i++) [x, z] = this.push(x + (x1 - x0) / n, z + (z1 - z0) / n, r, y0, y1); return [x, z]; }
  free(x, z, r = .24) { const p = this.push(x, z, r, .05, 1.6); return Math.hypot(p[0] - x, p[1] - z) < .012; }
  clearLine(x0, z0, x1, z1, y = 1.2) { const d = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.ceil(d / .08)); for (let i = 1; i < n; i++) if (this.world.solid(x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n, y - .02, y + .02)) return false; return true; }
  turnBy(a) { this.rig.updateMatrixWorld(true); this.headNow(); const hx = this.head.x, hz = this.head.z; this.rig.rotation.y += a; this.rig.updateMatrixWorld(true); this.headNow(); this.rig.position.x += hx - this.head.x; this.rig.position.z += hz - this.head.z; this.rig.updateMatrixWorld(true); }
  update(dt, inp, body) {
    this.rig.updateMatrixWorld(true); this.headNow(); const h = this.head, mv = inp.mover, tn = inp.turner; let wantX = 0, wantZ = 0; const seatedUp = S.seated ? .42 : 0;
    this.moving = 0; const can = !this.frozen && !this.menu;
    if (can) {                                                                    // turning
      if (this.noTurn) { /* the stick turns what is being built */ } else if (S.turn === 'smooth') { if (tn.sx) this.turnBy(-tn.sx * S.turnSpeed * Math.PI / 180 * dt); } else if (S.turn === 'snap') { if (Math.abs(tn.sx) > .6) { if (this.turnReady) { this.turnReady = false; this.turnBy(-Math.sign(tn.sx) * S.snap * Math.PI / 180); } } else if (Math.abs(tn.sx) < .3) this.turnReady = true; }
      let sx = mv.sx, sy = mv.sy, m = Math.min(1, Math.hypot(sx, sy)); if (this.sit) { if (m > .5) this.stand(); m = 0; }
      if (S.sprintHold) this.sprinting = mv.b.stick && m > .5; else { if (mv.hit('stick')) this.sprinting = !this.sprinting; if (m < .35) this.sprinting = false; }
      if (this.sprinting && !(body && body.canSprint())) this.sprinting = false; if (S.crouchButton && tn.hit('stick')) this.crouchOn = !this.crouchOn; if (this.sprinting) this.crouchOn = false;
      if (S.jump && !this.air && !this.sit && tn.hit('a') && (!body || body.jump())) { this.vy = PLAYER.jump; this.air = true; }
      if (m > 0 && S.move === 'smooth') { const y = this.yaw, sp = (this.sprinting ? PLAYER.sprint : (this.crouched > .5 || h.y - this.rig.position.y < 1.1 && !S.seated ? PLAYER.crouch : PLAYER.walk)) * S.speed * (body ? body.pace() : 1); const c = Math.cos(y), s = Math.sin(y); wantX = (sx * c + sy * s) * sp * dt; wantZ = (-sx * s + sy * c) * sp * dt; this.moving = m * sp; }
    }
    // the head may have walked by itself: first from where it was to where it is now, then with the stick
    const y0 = this.y + .12, y1 = Math.max(this.y + 1, Math.min(h.y + .1, this.y + 2.05)), r = PLAYER.radius; if (!this.last) this.last = { x: h.x, z: h.z }; let nx, nz;
    if (this.sit) { nx = this.sit.x + (h.x - this.sit.hx); nz = this.sit.z + (h.z - this.sit.hz); nx = h.x; nz = h.z; } else if (Math.hypot(h.x - this.last.x, h.z - this.last.z) > 1.2) [nx, nz] = this.push(this.last.x, this.last.z, r, y0, y1); else { [nx, nz] = this.slide(this.last.x, this.last.z, h.x, h.z, .14, y0, y1);[nx, nz] = this.slide(nx, nz, nx + wantX, nz + wantZ, r, y0, y1); }
    this.rig.position.x += nx - h.x; this.rig.position.z += nz - h.z; const went = Math.hypot(nx - this.last.x, nz - this.last.z); this.last = { x: nx, z: nz }; if (!this.frozen) this.dist += went;
    if (this.air) { this.vy -= PLAYER.gravity * dt; this.y += this.vy * dt; const fl = this.ground(nx, nz, this.y); if (this.y <= fl && this.vy < 0) { this.y = fl; this.vy = 0; this.air = false; this.foot(nx, nz, 1.2); } }
    else { const fl = this.sit ? 0 : this.ground(nx, nz, this.y); if (fl < this.y - .02) { this.air = true; } else this.y += (fl - this.y) * Math.min(1, dt * 12); }
    this.crouched += ((this.crouchOn ? 1 : 0) - this.crouched) * Math.min(1, dt * 9); if (this.sit) { const want = this.sit.y + .74 - (h.y - this.rig.position.y); this.sitY += (Math.min(0, want) - this.sitY) * Math.min(1, dt * 4); } else this.sitY += -this.sitY * Math.min(1, dt * 5);
    this.rig.position.y = this.y + seatedUp + S.height - this.crouched * .62 + this.sitY + (this.lieY || 0); if ((this.world.px(nx, nz) === LINTEL || this.world.px(nx, nz) === 8) && h.y > HEAD - .1) this.rig.position.y -= h.y - (HEAD - .1);
    if (this.moving > .2 && went > 0 && !this.air) { this.stepAt += went; const L = this.sprinting ? 1.25 : (this.crouched > .5 ? .55 : .74); if (this.stepAt > L) { this.stepAt = 0; this.foot(nx, nz, this.sprinting ? 1 : (this.crouched > .5 ? .3 : .6)); } } else if (went > 0 && !this.moving) { this.stepAt += went; if (this.stepAt > .7) { this.stepAt = 0; this.foot(nx, nz, .35); } }
    const u = this.veil.material.uniforms, wantV = S.vignette > 0 && this.moving > .1 && S.move === 'smooth' ? S.vignette * Math.min(1, .45 + this.moving / PLAYER.sprint) : (S.vignette > 0 && S.turn === 'smooth' && can && Math.abs(tn.sx) > .1 ? S.vignette * .8 : 0); u.v.value += (wantV - u.v.value) * Math.min(1, dt * 7); if (u.v.value < .01) u.v.value = 0; this.fade += Math.sign(this.fadeTo - this.fade) * Math.min(Math.abs(this.fadeTo - this.fade), dt * (this.fadeSpeed || 2.4)); u.f.value = this.fade; this.veil.visible = u.v.value > 0 || this.fade > 0;
    this.rig.updateMatrixWorld(true); this.headNow();
  }
  ground(x, z, y) { let g = 0; for (const b of this.boxes(x, z)) { if (!b.low || b.h > y + .3) continue; const lx = (x - b.x) * b.c - (z - b.z) * b.s, lz = (x - b.x) * b.s + (z - b.z) * b.c; if (Math.abs(lx) < b.w && Math.abs(lz) < b.d) g = Math.max(g, b.h); } return g; }
  foot(x, z, g) { const wet = this.damp ? this.damp(x, z) : 0; if (wet > .55 && Math.random() < .8) A.any('wet', 4, { gain: .32 * g }); else A.any('step', 8, { gain: .42 * g }); this.onStep && this.onStep(x, z, g); }
  sitOn(p) { this.sit = { ...p, hx: this.head.x, hz: this.head.z }; this.rig.position.x += p.x - this.head.x; this.rig.position.z += p.z - this.head.z; this.rig.updateMatrixWorld(true); this.headNow(); this.last = { x: p.x, z: p.z }; this.crouchOn = false; this.y = 0; }
  stand() { const s = this.sit; if (!s) return; this.sit = null; const p = s.out || { x: s.x, z: s.z }; this.rig.position.x += p.x - this.head.x; this.rig.position.z += p.z - this.head.z; this.last = { x: p.x, z: p.z }; this.rig.updateMatrixWorld(true); this.onStand && this.onStand(); }
  black(to = 1, speed = 2.4) { this.fadeTo = to; this.fadeSpeed = speed; return new Promise(r => { const t = setInterval(() => { if (Math.abs(this.fade - to) < .01 || this.fadeTo !== to) { clearInterval(t); r(); } }, 16); }); }
}
