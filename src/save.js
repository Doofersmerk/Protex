// Saves. Every world is kept twice, written in turn, each copy with a check sum: if the headset dies in the middle of writing, the copy before it is still whole.
const DB = 'hollow-reality'; let db = null, dbp = null, mem = null;
function open() { if (dbp) return dbp; dbp = new Promise(res => { let q; try { q = indexedDB.open(DB, 1); } catch (e) { mem = new Map(); return res(null); } q.onupgradeneeded = () => { const d = q.result; if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv'); }; q.onsuccess = () => { db = q.result; db.onversionchange = () => db.close(); db.onclose = () => { dbp = null; }; res(db); }; q.onerror = q.onblocked = () => { mem = mem || new Map(); res(null); }; }); return dbp; }
function tx(mode, f) { return open().then(d => new Promise((res, rej) => { if (!d) { try { res(f(null)); } catch (e) { rej(e); } return; } let out; const t = d.transaction('kv', mode, mode === 'readwrite' ? { durability: 'strict' } : undefined), q = f(t.objectStore('kv')); if (q) q.onsuccess = () => { out = q.result; }; t.oncomplete = () => res(out); t.onerror = t.onabort = () => rej(t.error || new Error('storage')); })); }
export const kv = {
  get: k => open().then(() => mem ? mem.get(k) : tx('readonly', s => s.get(k))), set: (k, v) => open().then(() => { if (mem) { mem.set(k, structuredClone(v)); return; } return tx('readwrite', s => s.put(v, k)); }), del: k => open().then(() => { if (mem) { mem.delete(k); return; } return tx('readwrite', s => s.delete(k)); }),
  keys: () => open().then(() => mem ? [...mem.keys()] : tx('readonly', s => s.getAllKeys()))
};
export const volatile_ = () => !!mem;
export function sum(s) { let a = 1, b = 0; for (let i = 0; i < s.length; i++) { a = (a + s.charCodeAt(i)) % 65521; b = (b + a) % 65521; } return ((b << 16) | a) >>> 0; }
const FORMAT = 1;
export async function writeWorld(key, data) { const head = (await kv.get(key + '#n')) || 0, n = head + 1, body = JSON.stringify(data); await kv.set(key + '#' + (n % 2), { n, f: FORMAT, c: sum(body), body }); const back = await kv.get(key + '#' + (n % 2)); if (!back || back.c !== sum(back.body)) throw new Error('The save could not be read back.'); await kv.set(key + '#n', n); return n; }
export async function readWorld(key) { const L = []; for (const i of [0, 1]) { const r = await kv.get(key + '#' + i).catch(() => null); if (!r) continue; try { if (r.c !== sum(r.body)) throw new Error('sum'); L.push({ n: r.n, d: upgrade(JSON.parse(r.body), r.f) }); } catch (e) { L.damaged = true; } } L.sort((a, b) => b.n - a.n); return L.length ? { data: L[0].d, repaired: !!L.damaged } : (L.damaged ? { data: null, repaired: false, broken: true } : null); }
export async function deleteWorld(key) { for (const e of ['#0', '#1', '#n', '#pic']) await kv.del(key + e); }
function upgrade(d) { return d; }
export const setPicture = (key, blob) => kv.set(key + '#pic', blob), getPicture = key => kv.get(key + '#pic');
export const SLOTS = 6; export const slotKey = i => 'solo:' + i; export const newWorldKey = () => 'world:' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
export async function listWorlds() { const k = await kv.keys(), ids = [...new Set(k.filter(s => String(s).startsWith('world:')).map(s => s.split('#')[0]))], out = []; for (const id of ids) { const r = await readWorld(id); if (r) out.push({ key: id, ...r }); } return out.sort((a, b) => ((b.data && b.data.played) || 0) - ((a.data && a.data.played) || 0)); }
