import * as T from 'three';
export const NAMES = ['wall_c', 'wall_n', 'wall_g', 'carpet_c', 'carpet_n', 'ceil_c', 'ceil_n', 'macro', 'lamp'];
export async function loadTextures(base, aniso, names = NAMES, onStep) {
  const out = {}; await Promise.all(names.map(async n => {
    const r = await fetch(base + n + '.jpg'); if (!r.ok) throw new Error('missing picture ' + n); const bmp = await createImageBitmap(await r.blob(), { imageOrientation: n.startsWith('props') ? 'none' : 'flipY', colorSpaceConversion: 'none' });
    const t = new T.Texture(bmp); t.flipY = false; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = aniso; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.colorSpace = /_c$|poster|cover/.test(n) ? T.SRGBColorSpace : T.NoColorSpace; if (n === 'lamp') t.wrapS = t.wrapT = T.ClampToEdgeWrapping; t.needsUpdate = true; out[n] = t; onStep && onStep(n);
  })); return out;
}
