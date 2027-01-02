'use strict';
/*
 * From one server to the next. With every update a place like Render starts a new machine, and for a moment the old one still answers under the same address. Before the new server opens
 * it asks the old one for the SMP and the list of people. The old one lets nobody in any more, writes everything down, hands it over and sends everybody away; they come back to the new one.
 * Three minutes before that it says that it is there: whoever is playing is told, everything is saved, and a copy is taken along, in case the old one should break in the meantime.
 *   HANDOVER_KEY  a secret both know (24 signs or more, in the settings of the service). Without it nothing is asked and nothing is given
 *   HANDOVER_URL  where the old one answers; on Render that is known (RENDER_EXTERNAL_URL)
 * This helps with updates only. If the machine dies by itself there is nobody left to ask: only a disk helps then (server/disk.js).
 */
const fs = require('fs'), path = require('path'), zlib = require('zlib'), crypto = require('crypto'), disk = require('./disk.js');
const KEY = process.env.HANDOVER_KEY || '', URL_ = (process.env.HANDOVER_URL || process.env.RENDER_EXTERNAL_URL || '').replace(/\/+$/, ''), able = KEY.length >= 24, WHERE = '/handover', MOST = 96 * 1048576, BACK = +process.env.HANDOVER_BACK || 90000, SOON = process.env.HANDOVER_SOON ? +process.env.HANDOVER_SOON : 180000;
const NAME = /^(people\.json|reports\.json|made\/list\.json|made\/[a-z0-9]{8,14}\.(gz|jpg)|smp\/s[a-z0-9]{9}(\.json|\.[01]\.gz|\.day-\d{1,7}\.gz))$/, sign = (w, t, n) => crypto.createHmac('sha256', KEY).update(w + ' ' + t + ' ' + n).digest('hex');
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
exports.on = able && !!URL_; exports.able = able;
// ---- what there is, in one parcel, and back again
function parcel() { const L = [], add = n => { if (NAME.test(n)) try { L.push([n, fs.readFileSync(path.join(disk.DIR, n)).toString('base64')]); } catch (e) { /* not there */ } }; add('people.json'); add('reports.json'); try { for (const f of fs.readdirSync(path.join(disk.DIR, 'smp')).sort()) add('smp/' + f); } catch (e) { /* none */ } try { for (const f of fs.readdirSync(path.join(disk.DIR, 'made')).sort()) add('made/' + f); } catch (e) { /* nobody has sent anything out yet */ } const b = Buffer.from(JSON.stringify({ v: 1, files: L })); return Buffer.concat([crypto.createHash('sha256').update(b).digest(), zlib.gzipSync(b, { level: 1 })]); }
function unpack(p) {
  const b = zlib.gunzipSync(p.subarray(32), { maxOutputLength: MOST * 2 }); if (!same(p.subarray(0, 32).toString('hex'), crypto.createHash('sha256').update(b).digest('hex'))) throw new Error('damaged on the way'); const o = JSON.parse(b.toString('utf8')); if (o.v !== 1 || !Array.isArray(o.files)) throw new Error('not a parcel'); const L = o.files.filter(f => Array.isArray(f) && NAME.test(f[0]) && typeof f[1] === 'string').map(([n, s]) => [n, Buffer.from(s, 'base64')]);
  for (const [n, d] of L) if (n.endsWith('.gz')) JSON.parse(zlib.gunzipSync(d).toString('utf8')); else if (n !== 'reports.json' && !n.endsWith('.jpg')) JSON.parse(d.toString('utf8'));       // every world is opened once before anything is written
  const S = L.filter(f => /^smp\/s[a-z0-9]{9}\.json$/.test(f[0])).length; if (!S) throw new Error('no world in it'); fs.mkdirSync(path.join(disk.DIR, 'smp'), { recursive: true }); fs.mkdirSync(path.join(disk.DIR, 'made'), { recursive: true }); L.sort((a, c) => /\.json$/.test(a[0]) - /\.json$/.test(c[0])); for (const [n, d] of L) { const f = path.join(disk.DIR, n); fs.writeFileSync(f + '.new', d); fs.renameSync(f + '.new', f); } return S;
}
// ---- the new one: asked before anything else is loaded. Whatever goes wrong, the server starts
exports.take = async () => {
  if (!exports.on) return false; try { if (fs.readdirSync(path.join(disk.DIR, 'smp')).some(f => /^s[a-z0-9]{9}\.json$/.test(f))) return false; } catch (e) { /* nothing here: that is why one asks */ }
  const ask = (w, h = {}) => { const t = String(Date.now()), n = crypto.randomBytes(12).toString('hex'); return fetch(URL_ + w, { method: 'POST', headers: { 'x-time': t, 'x-once': n, 'x-sign': sign(w, t, n), ...h }, signal: AbortSignal.timeout(25000), redirect: 'error' }); }, load = async r => { const L = []; let m = 0; for await (const c of r.body) { m += c.length; if (m > MOST) throw new Error('too much'); L.push(Buffer.from(c)); } return Buffer.concat(L); };
  let copy = null; try { const r = await ask(WHERE + '/soon', { 'x-wait': String(SOON) }); if (r.ok) { const t1 = Date.now(), n = +r.headers.get('x-people') || 0; copy = await load(r); console.log('Handover: the server before this one has saved everything' + (n ? ' and tells those who play. Taking over in ' + Math.round(SOON / 1000) + ' seconds' : '. Nobody is playing')); if (n) await new Promise(q => setTimeout(q, Math.max(0, SOON - (Date.now() - t1)))); } else { console.log('Handover: the server before this one has nothing to give (' + r.status + ')'); if (r.status < 500) return false; } } catch (e) { console.error('Handover: ' + e.message); }
  for (let i = 0; i < 3; i++) { const t0 = Date.now(); try {
    const r = await ask(WHERE); if (r.status === 404 || r.status === 405 || r.status === 403) { i = 9; throw new Error('not given (' + r.status + ')'); } if (!r.ok) throw new Error('status ' + r.status);
    const b = await load(r), m = b.length, k = unpack(b); console.log('Handover: ' + k + ' SMP world' + (k > 1 ? 's' : '') + ' taken over, ' + Math.round(m / 1024) + ' KB in ' + (Date.now() - t0) + ' ms'); return true;
  } catch (e) { console.error('Handover: ' + e.message + (e.cause ? ' (' + (e.cause.code || e.cause.message) + ')' : '')); if (i < 2) await new Promise(q => setTimeout(q, 1500)); } } if (copy) try { const k = unpack(copy); console.log('Handover: ' + k + ' SMP world from the copy made ' + Math.round(SOON / 1000) + ' seconds before'); return true; } catch (e) { console.error('Handover: ' + e.message); } return false;
};
// ---- the old one. o: { save: writes everything down and goes on, busy: how many play, freeze: writes everything down for the last time, away: sends everybody off }
let moved = 0, at = 0; const seen = new Map(); exports.moved = () => moved > Date.now();
// in how many seconds it happens, 0: nothing is coming
exports.soon = () => at && Date.now() < at + 45000 ? Math.max(1, Math.round((at - Date.now()) / 1000)) : 0;
exports.give = (req, res, o) => {
  const w = (req.url || '').split('?')[0]; if (w !== WHERE && w !== WHERE + '/soon' || !able) return false; const no = c => { res.writeHead(c, { 'Cache-Control': 'no-store' }); res.end(); return true; }; if (req.method !== 'POST') return no(404); const t = String(req.headers['x-time'] || ''), n = String(req.headers['x-once'] || ''), now = Date.now(); for (const [k, v] of seen) if (now - v > 600000) seen.delete(k);
  if (!/^\d{13}$/.test(t) || !/^[0-9a-f]{24}$/.test(n) || Math.abs(now - t) > 120000 || seen.has(n) || !same(req.headers['x-sign'] || '', sign(w, t, n))) return no(404); seen.set(n, now); req.resume(); const send = (b, h) => { res.writeHead(200, { 'Content-Type': 'application/octet-stream', 'Content-Length': b.length, 'Cache-Control': 'no-store, no-transform', ...h }); res.end(b); };
  if (w !== WHERE) { (async () => { try { const n = o.busy(); if (n) at = now + Math.max(0, Math.min(600000, +req.headers['x-wait'] || 0)); await o.save(); send(parcel(), { 'x-people': String(n) }); console.log('Handover: a new server is there. ' + (n ? 'Those who play are told' : 'Nobody is playing')); } catch (e) { console.error('Handover', e); if (!res.headersSent) res.writeHead(500); res.end(); } })(); return true; }
  moved = now + BACK; at = 0;
  // nobody gets in from here on. Should the new one never open, this one goes on after a while
  (async () => { try { await o.freeze(); const b = parcel(); send(b); console.log('Handover: given to the next server, ' + Math.round(b.length / 1024) + ' KB'); } catch (e) { console.error('Handover', e); moved = 0; if (!res.headersSent) { res.writeHead(500); } res.end(); } o.away(); })(); return true;
};
