// The player's own settings. Kept on the headset; every world also remembers the ones it was last played with.
import { PRESETS } from './config.js';
export const DEFAULTS = {
  look: '', film: 0, move: 'smooth', turn: 'snap', snap: 45, turnSpeed: 110, speed: 1, vignette: 0.5, left: false, sprintHold: false, jump: true, crouchButton: true,
  hud: 'watch', simple: false, reach: true, toggleGrab: false, flash: true, blood: true, effects: true, warn: true, text: 1, milestones: true, opening: true, line: true, notes: false,
  music: true, vol: { master: 0.9, music: 0.8, env: 0.8, fx: 0.9, ui: 0.7, voice: 1 }, haptics: 1, mic: true, invPause: true,
  gfx: 'quest', auto: true, scale: 0.9, view: 2, rd: 48, sd: 16, shade: 1, tex: 1, fog: 1, brightness: 1, contrast: 1, colour: 1, grain: 1, halo: 1, hz: 72
};
export const S = structuredClone(DEFAULTS); const subs = [];
export function onSettings(f) { subs.push(f); }
export function changed(k) { subs.forEach(f => f(k)); clearTimeout(changed.t); changed.t = setTimeout(() => { try { localStorage.setItem('hr.settings', JSON.stringify(S)); } catch (e) { /* private window: they last until it is closed */ } }, 300); }
export function merge(o) { if (!o) return; for (const k in DEFAULTS) if (k in o && typeof o[k] === typeof DEFAULTS[k]) S[k] = typeof DEFAULTS[k] === 'object' ? { ...DEFAULTS[k], ...o[k] } : o[k]; }
export function preset(k) { const p = PRESETS[k]; if (!p) return; Object.assign(S, { gfx: k, scale: p.scale, view: p.view, rd: p.rd, sd: p.sd, shade: p.normal, tex: p.tex, halo: p.probe }); changed('gfx'); }
try { merge(JSON.parse(localStorage.getItem('hr.settings') || 'null')); } catch (e) { /* damaged settings: the defaults are used */ }
