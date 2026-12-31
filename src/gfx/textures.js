import * as T from 'three';
export const NAMES = ['wall_c', 'wall_n', 'wall_g', 'carpet_c', 'carpet_n', 'ceil_c', 'ceil_n', 'macro', 'lamp']; const PLAIN = new Set(['macro', 'lamp', 'ho_num', 'arc_sign', 'ground_a', 'ground_b']);
const ASTC = { 4: T.RGBA_ASTC_4x4_Format, 5: T.RGBA_ASTC_5x5_Format, 6: T.RGBA_ASTC_6x6_Format, 8: T.RGBA_ASTC_8x8_Format }; let astc = false, R = null;
// can this headset take them ready packed? A tiny one is tried first; if the chip complains in any way, the ordinary pictures are used
export function pictures(renderer) { R = renderer;
  try { if (!renderer.extensions.get('WEBGL_compressed_texture_astc')) return astc = false; const gl = renderer.getContext(); while (gl.getError()); for (const [k, c] of [[5, 1], [6, 1], [5, 0], [6, 0]]) { const t = new T.CompressedTexture([{ data: new Uint8Array(16), width: k, height: k }], k, k, ASTC[k], T.UnsignedByteType); t.colorSpace = c ? T.SRGBColorSpace : T.NoColorSpace; t.minFilter = T.LinearFilter; t.needsUpdate = true; renderer.initTexture(t); const e = gl.getError(); t.dispose(); if (e) return astc = false; } astc = true; } catch (e) { astc = false; } return astc;
}
const get = async u => { for (let i = 0; ; i++) { try { const r = await fetch(u); if (r.ok) return r; if (i > 2) throw new Error('missing picture ' + u); } catch (e) { if (i > 2) throw e; } await new Promise(q => setTimeout(q, 600 * (i + 1))); } };
// one picture: as the chip keeps it where that is possible, unpacked otherwise. What has been handed to the graphics chip is not kept a second time
export async function picture(base, n, o = {}) {
  let t, b = null; if (astc && !PLAIN.has(n)) { try { b = await (await get(base + n + '.tx')).arrayBuffer(); if (new TextDecoder().decode(new Uint8Array(b, 0, 4)) !== 'HRTX') b = null; } catch (e) { b = null; } }
  if (b) {
    const v = new DataView(b), W = v.getUint32(4, true), H = v.getUint32(8, true), k = v.getUint32(12, true), L = v.getUint32(16, true), M = []; let p = 20; for (let i = 0; i < L; i++) { const s = v.getUint32(p, true); M.push({ data: new Uint8Array(b, p + 4, s), width: Math.max(1, W >> i), height: Math.max(1, H >> i) }); p += 4 + s; } t = new T.CompressedTexture(M, W, H, ASTC[k], T.UnsignedByteType); t.minFilter = L > 1 ? T.LinearMipmapLinearFilter : T.LinearFilter; t.magFilter = T.LinearFilter; t.onUpdate = () => { for (const m of t.mipmaps) m.data = null; };
  } else { const bmp = await createImageBitmap(await (await get(base + n + (n === 'decals' ? '.png' : '.jpg'))).blob(), { imageOrientation: n.startsWith('props') ? 'none' : 'flipY', colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); t = new T.Texture(bmp); t.flipY = false; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; if (n !== 'macro') t.onUpdate = () => { bmp.close(); }; }
  t.wrapS = t.wrapT = o.clamp || n === 'lamp' ? T.ClampToEdgeWrapping : T.RepeatWrapping; t.anisotropy = o.aniso || 1; t.colorSpace = /_c$|decals/.test(n) ? T.SRGBColorSpace : T.NoColorSpace; t.needsUpdate = true; if (R && n !== 'macro') try { R.initTexture(t); } catch (e) { /* at the first picture, then */ } return t;
}
export async function loadTextures(base, aniso, names = NAMES, onStep) { const out = {}; await Promise.all(names.map(async n => { out[n] = await picture(base, n, { aniso }); onStep && onStep(n); })); return out; }
