// The first two seconds. This sits inside the page itself: it asks for the headset at once and draws a small room of Level 0 round the player, with the name on the wall and how far the loading is.
// The room stands still while the head moves. The game (game.js, some 40 MB with its pictures) comes in behind it and takes over the same canvas and the same session. Nothing here may need another file.
(() => {
  const $ = id => document.getElementById(id), q = new URLSearchParams(location.search), xr = navigator.xr, app = q.has('official') || matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches;
  const B = window.BOOT = { v: 1, on: false, session: null, early: null, p: 0, text: 'Loading', first: 0, tick: null, reset: null }; let show = 0, canvas = null, gl = null, U = null, vao, tex, layer, ref, org = null, floor = 0, drawn = '', fade = 0, to = 1, gone = null, last = 0, started = false;
  B.FEAT = { optionalFeatures: ['local-floor', 'bounded-floor'] };
  // ---- the game itself. When the line is dead it tries again and says so
  const load = () => { if (started) return; started = true; const go = n => { const s = document.createElement('script'); s.src = 'game.js' + (n ? '?again=' + n : ''); s.onerror = () => { s.remove(); B.text = 'No connection. Trying again'; const e = $('e'); if (e) e.textContent = B.text + '.'; setTimeout(() => go(n + 1), 3000); }; s.onload = () => { if (/^No conn/.test(B.text)) B.text = 'Loading'; const e = $('e'); if (n && e) e.textContent = ''; }; document.body.appendChild(s); }; go(0); };
  B.progress = v => { B.p = Math.max(B.p, Math.min(1, v)); };
  const VS = `#version 300 es
precision highp float; in vec3 a; uniform mat4 P, V; uniform vec4 O; out vec3 w;
void main() { w = a * vec3(3.6, 1.36, 3.6) + vec3(0., 1.36, 0.); vec3 p = w; float c = cos(O.w), s = sin(O.w); p.xz = vec2(c * p.x + s * p.z, -s * p.x + c * p.z); gl_Position = P * V * vec4(p + O.xyz, 1.); }`;
  const FS = `#version 300 es
precision highp float; in vec3 w; uniform sampler2D T; uniform float F, G, t; out vec4 o;
float h(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
void main() {
  vec3 q = abs((w - vec3(0., 1.36, 0.)) / vec3(3.6, 1.36, 3.6)), c, N; float lit = 0.; vec2 lp = vec2(w.x, w.z + 1.5); float lamp = step(abs(lp.x), .3) * step(abs(lp.y), .6);
  if (q.y > q.x && q.y > q.z) { if (w.y < 1.) { c = vec3(.30, .235, .095) * (.62 + .5 * n(w.xz * 90.) * n(w.xz * 23.) + .35 * n(w.xz * 2.1)); N = vec3(0, 1, 0); } else { vec2 g = abs(fract(w.xz / .6) - .5); c = vec3(.50, .46, .33) * (.86 + .2 * h(floor(w.xz * 130.))) * mix(.55, 1., smoothstep(.5, .485, max(g.x, g.y))); lit = lamp; N = vec3(0, -1, 0); } }
  else { float u = q.x > q.z ? w.z : w.x; N = q.x > q.z ? vec3(-sign(w.x), 0, 0) : vec3(0, 0, -sign(w.z)); float s = abs(fract(u * 5.) - .5); c = vec3(.58, .475, .175) * (.93 + .07 * smoothstep(.2, .24, s)) * (.94 + .06 * smoothstep(.40, .44, abs(fract(w.y * 9. + s * 1.2) - .5) * 2.)) * (.84 + .26 * n(vec2(u, w.y) * 1.7)) * mix(.62, 1., smoothstep(0., .9, w.y)); if (w.y < .11) c = vec3(.27, .215, .10) * (.7 + .3 * smoothstep(.11, .095, w.y)); }
  float d = length(w - vec3(0., 2.6, -1.5)), a = .10 + 1.5 * max(0., .25 + .75 * dot(N, normalize(vec3(0., 2.6, -1.5) - w))) / (1. + d * d * .55); c *= a * vec3(1.10, 1., .62) * .92 * (.985 + .015 * sin(t * 50.)); c = mix(c, vec3(1.7, 1.62, 1.3), lit);
  if (w.z < -3.55 && w.y > .11) { vec2 u = vec2(w.x / 3.5 + .5, 1. - (w.y - .62) / 1.75); if (u.x > 0. && u.x < 1. && u.y > 0. && u.y < 1.) c = mix(c, vec3(.022, .018, .010), texture(T, u).a * .97 * (.86 + .14 * n(w.xy * 60.)));
    vec2 b = vec2(w.x + 1.5, w.y - 1.12); if (b.x > -.012 && b.x < 3.012 && b.y > -.012 && b.y < .062) { float in_ = step(0., b.x) * step(b.x, 3.) * step(0., b.y) * step(b.y, .05); c = mix(vec3(.022, .018, .010), b.x < 3. * G ? vec3(.022, .018, .010) : c * .72, in_); } }
  c *= F; c += (h(gl_FragCoord.xy + fract(t) * 91.) - .5) * .018 * F; o = vec4(pow(max(c, 0.), vec3(1. / 2.2)), 1.);
}`;
  // the letters on the wall
  const paint = () => { const k = document.createElement('canvas'); k.width = 1024; k.height = 512; const x = k.getContext('2d'); x.fillStyle = '#000'; x.textBaseline = 'alphabetic'; let s = 168; const T = 'HOLLOW REALITY'; do { x.font = '600 ' + s + 'px AN,"Arial Narrow",Arial,sans-serif'; s -= 4; } while (x.measureText(T).width > 878); x.fillText(T, 72, 210); x.font = '46px SE,"Courier New",monospace'; x.fillText(B.text + (/[.]$/.test(B.text) ? '' : '...'), 74, 306); drawn = B.text; gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, k); gl.generateMipmap(gl.TEXTURE_2D); };
  const ready = () => {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('boot: ' + gl.getProgramInfoLog(p)); U = { p }; for (const k of ['P', 'V', 'O', 'T', 'F', 'G', 't']) U[k] = gl.getUniformLocation(p, k);
    const v = []; for (const [i, j, k] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]]) for (const s of [-1, 1]) for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { const r = [0, 0, 0]; r[i] = s; r[j] = a; r[k] = b; v.push(...r); } vao = gl.createVertexArray(); gl.bindVertexArray(vao); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
    tex = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); paint();
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('600 90px AN', 'HOLLOW'), document.fonts.load('38px SE', 'Load')]).then(() => { drawn = ''; }).catch(() => {});
  };
  const frame = (now, f) => {
    const s = f.session; if (!B.on || s !== B.session || s.renderState.baseLayer !== layer) { B.on = false; return; } s.requestAnimationFrame(frame); const dt = Math.min(.1, (now - last) / 1000 || .014); last = now; const pose = f.getViewerPose(ref);
    if (B.tick) { try { B.tick(now, f); } catch (e) { console.error(e); } if (!B.on) return; }
    if (!pose) return; const v0 = pose.transform; if (!org) { const o = v0.orientation, yaw = Math.atan2(2 * (o.w * o.y + o.x * o.z), 1 - 2 * (o.y * o.y + o.x * o.x)); org = [v0.position.x, floor === null ? v0.position.y - 1.6 : 0, v0.position.z, yaw]; }
    show += (B.p - show) * Math.min(1, dt * 5); fade += Math.sign(to - fade) * Math.min(Math.abs(to - fade), dt * (to ? 2.5 : 5));
    gl.bindFramebuffer(gl.FRAMEBUFFER, layer.framebuffer); for (const c of [gl.DEPTH_TEST, gl.BLEND, gl.CULL_FACE, gl.SCISSOR_TEST, gl.STENCIL_TEST, gl.POLYGON_OFFSET_FILL, gl.SAMPLE_ALPHA_TO_COVERAGE]) gl.disable(c); gl.colorMask(true, true, true, true); gl.activeTexture(gl.TEXTURE0); if (drawn !== B.text) paint(); gl.useProgram(U.p); gl.bindVertexArray(vao); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(U.T, 0); gl.uniform1f(U.F, fade); gl.uniform1f(U.G, show); gl.uniform1f(U.t, (now / 1000) % 100); gl.uniform4f(U.O, ...org);
    for (const v of pose.views) { const r = layer.getViewport(v); if (!r) continue; gl.viewport(r.x, r.y, r.width, r.height); gl.uniformMatrix4fv(U.P, false, v.projectionMatrix); gl.uniformMatrix4fv(U.V, false, v.transform.inverse.matrix); gl.drawArrays(gl.TRIANGLES, 0, 36); }
    gl.bindVertexArray(null); if (B.reset) B.reset(); if (!B.first) { B.first = performance.now(); setTimeout(load, 0); } if (gone && fade <= .001) { const g = gone; gone = null; g(); }
  };
  const begin = async s => {
    B.session = s; s.addEventListener('end', () => { if (B.session === s) { B.session = null; B.on = false; if (gone) { gone(); gone = null; } const g = $('go'); if (!B.taken && g) { g.disabled = false; g.textContent = 'Go in'; } } }); if (gl.getContextAttributes().xrCompatible !== true) await gl.makeXRCompatible(); if (!U) ready(); org = null; fade = 0; to = 1; last = 0;
    try { ref = await s.requestReferenceSpace('local-floor'); floor = 0; } catch (e) { ref = await s.requestReferenceSpace('local'); floor = null; } if (B.taken || B.session !== s) return; layer = new XRWebGLLayer(s, gl); s.updateRenderState({ baseLayer: layer, depthNear: .05, depthFar: 60 }); B.on = true; s.requestAnimationFrame(frame);
  };
  // ask for the headset; the room stands as soon as it says yes. Resolves with the session, or null
  B.ask = () => B.early = xr.requestSession('immersive-vr', B.FEAT).then(s => { begin(s).catch(e => { console.error(e); B.on = false; load(); }); return s; }, e => { B.why = e.message || e.name; load(); return null; });
  // the game is ready to draw: darken, then let go. The last black picture stays until the game's own first one
  B.leave = () => new Promise(r => { if (!B.on) return r(); to = 0; gone = r; setTimeout(() => { if (gone === r) { gone = null; r(); } }, 900); }); B.stop = () => { B.on = false; };
  try { if (xr) { canvas = document.createElement('canvas'); gl = canvas.getContext('webgl2', { alpha: false, depth: true, stencil: true, antialias: true, powerPreference: 'high-performance', xrCompatible: true }); } } catch (e) { gl = null; } if (gl) { B.canvas = canvas; B.gl = gl; }
  if (gl && app) { B.ask(); setTimeout(load, 1800); } else { load(); if (gl) xr.isSessionSupported('immersive-vr').then(ok => { const g = $('go'); if (!ok || !g || B.taken) return; B.open = true; g.disabled = false; g.textContent = 'Go in'; g.onclick = () => { g.disabled = true; g.textContent = 'Loading'; B.ask().then(s => { if (!s) { g.disabled = false; g.textContent = 'Go in'; const e = $('e'); if (e) e.textContent = 'The headset said no: ' + B.why; } }); }; }).catch(() => {}); }
})();
