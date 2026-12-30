// Keeps the game going when a part of it stumbles, and remembers what was happening in case the headset closes the page.
const KEY = 'hr.alive'; export const Dog = {
  errs: new Map(), last: null, t: 0, say: null, note: '',
  // one part of a frame. If it fails, the others still run, and the next frame comes
  run(name, f) { try { f(); } catch (e) { this.err(name, e); } },
  err(name, e) { const m = name + ': ' + (e && e.message || e), n = (this.errs.get(m) || 0) + 1; if (this.errs.size > 30 && n === 1) return; this.errs.set(m, n); if (n === 1) { console.error(name, e); const s = String(e && e.stack || '').split('\n').slice(1, 3).map(l => l.trim().replace(/https?:\/\/[^/]+/, '')).join(' < '); this.last = (m + ' ' + s).slice(0, 300); this.at = 0; this.say && this.say('Small error in ' + m.slice(0, 60)); } },
  read() { let o = null; try { o = JSON.parse(localStorage.getItem(KEY) || 'null'); localStorage.removeItem(KEY); } catch (e) { /* nothing kept */ } return o; },
  beat(info, force) { const n = performance.now(); if (!force && n - this.t < 3000) return; this.t = n; try { localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), up: Math.round(n / 1000), err: this.last || undefined, note: this.note || undefined, ...info() })); } catch (e) { /* full or private */ } },
  end() { try { localStorage.removeItem(KEY); } catch (e) { /* nothing kept */ } }
};
