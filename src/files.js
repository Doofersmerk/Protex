// Every picture, model and sound is asked for with its own fingerprint (tools/build.mjs puts them in), so the headset keeps it and never asks again until it changes.
// src/boot.js has already asked for what the start needs; those answers are taken over here.
const V = __FILES__, F = window.fetch.bind(window), B = window.BOOT || {}, pre = B.pre || {}, get = B.get || F; B.mark && B.mark('code');
window.fetch = (u, o) => { let p = ''; try { const a = new URL(typeof u === 'string' ? u : u.url, location.href); if (a.origin === location.origin) p = a.pathname.slice(1); } catch (e) { /* as it is */ } const v = V[p]; if (!v) return F(u, o); const a = '/' + p + '?v=' + v, q = pre[a]; if (q) { delete pre[a]; return q.then(r => r.ok ? r : F(a), () => F(a)); } return get(a).catch(() => F(a)); };
// files of older versions are thrown away, once the game stands
export const tidy = () => B.tidy ? B.tidy(Object.entries(V).map(([p, v]) => '/' + p + '?v=' + v)).catch(() => {}) : 0;
