// The Misplaced on the server: who may say 'I am a thing now', what is passed on, and what is not. Real WebSocket clients, no browser.
const { spawn } = require('child_process');
const PORT = 18087, fs = require('fs'), os = require('os'), path = require('path');
const F = n => path.join(os.tmpdir(), 'protex_mim_' + n + '_' + process.pid + '.json'), files = { names: F('names'), bans: F('bans'), reports: F('reports'), mods: F('mods') };
const srv = spawn(process.execPath, ['server.js'], { env: Object.assign({}, process.env, { PORT: String(PORT), NAMES_FILE: files.names, BANS_FILE: files.bans, REPORTS_FILE: files.reports, MODS_FILE: files.mods }), cwd: __dirname });
let out = ''; srv.stdout.on('data', d => out += d); srv.stderr.on('data', d => out += d);
const sleep = ms => new Promise(r => setTimeout(r, ms)); let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ok   ' + m); } else { fail++; console.log('  FAIL ' + m); } };
function client(name, dev) {
  const c = { name, msgs: [], closed: false, ws: new WebSocket('ws://127.0.0.1:' + PORT) }; c.open = new Promise(r => c.ws.addEventListener('open', r)); c.ws.addEventListener('close', () => { c.closed = true; }); c.ws.addEventListener('message', e => c.msgs.push(JSON.parse(e.data)));
  c.dev = dev || 'dev' + Buffer.from(name + Math.random()).toString('hex').slice(0, 20).padEnd(20, '0');
  c.send = o => c.ws.send(JSON.stringify(('host join quick'.indexOf(o.t) >= 0 && o.dev === undefined) ? Object.assign({ dev: c.dev }, o) : o));
  c.last = t => { for (let i = c.msgs.length - 1; i >= 0; i--) if (c.msgs[i].t === t) return c.msgs[i]; return null; }; c.clear = () => { c.msgs.length = 0; }; return c;
}
const st = (x, y, z, extra) => { const a = new Array(33).fill(0); a[0] = x; a[1] = y; a[2] = z; a[6] = 1; a[13] = 1; a[20] = 1; a[10 - 3] = x - 0.3; a[8] = y - 0.3; a[9] = z - 0.3; a[14] = x + 0.3; a[15] = y - 0.3; a[16] = z - 0.3; if (extra) Object.assign(a, extra); return a; };
(async () => {
  await sleep(900); const C = {}; for (const n of ['Mist', 'Foxy', 'Snap']) { C[n] = client(n); await C[n].open; }
  C.Mist.send({ t: 'host', name: 'Mist' }); await sleep(200); const A = C.Mist.last('joined').code; C.Foxy.send({ t: 'join', name: 'Foxy', code: A }); C.Snap.send({ t: 'join', name: 'Snap', code: A }); await sleep(250); for (const n in C) C[n].id = C[n].last('joined').id;
  const MIS = 32 | 335544320, say = async (n, fl, m, x) => { C[n].send({ t: 'st', s: st(x === undefined ? 1 : x, 1.2, 2, { 29: fl }) }); await sleep(120); C.Foxy.clear(); C.Mist.clear(); C[n].send(Object.assign({ t: 'mim' }, m)); await sleep(160); return C.Foxy.last('mim'); }; let r;
  r = await say('Mist', MIS, { k: 2, p: [1, 0, 2, 1.57] }); ok(r && r.id === C.Mist.id && r.k === 2 && r.p[3] === 1.57, 'the Misplaced becomes a thing: the others are told'); ok(!C.Mist.last('mim'), 'it is not told itself');
  await sleep(320); r = await say('Mist', MIS, { k: -1 }); ok(r && r.k === -1, 'and that it has come out'); r = await say('Mist', MIS, { k: -1 }); ok(!r, 'but only once');
  await sleep(320); r = await say('Mist', MIS, { k: 2, p: [30, 0, 2, 0] }); ok(!r, 'not far away from where it stands'); r = await say('Mist', MIS, { k: 41, p: [1, 0, 2, 0] }); ok(!r, 'only the things there are'); await sleep(320); r = await say('Mist', MIS, { k: 12, p: [1, 0, 2, 0] }); ok(r && r.k === 12, 'also the things of the round maps'); r = await say('Mist', MIS, { k: 1, p: [1, 0, 'x', 0] }); ok(!r, 'only numbers'); r = await say('Mist', MIS, { k: 1, p: [1, 0, 2] }); ok(!r, 'all four of them');
  r = await say('Snap', 32 | 67108864, { k: 1, p: [1, 0, 2, 0] }); ok(!r, 'another monster cannot'); r = await say('Snap', 0, { k: 1, p: [1, 0, 2, 0] }); ok(!r, 'and no fox'); r = await say('Snap', MIS | 128, { k: 1, p: [1, 0, 2, 0] }); ok(!r, 'and no dead one');
  C.Mist.send({ t: 'st', s: st(1, 1.2, 2, { 29: MIS }) }); await sleep(320); C.Foxy.clear(); for (let i = 0; i < 12; i++) C.Mist.send({ t: 'mim', k: 1, p: [1, 0, 2, 0] }); await sleep(250); ok(C.Foxy.msgs.filter(m => m.t === 'mim').length === 1, 'a dozen at once count as one');
  // (v326) whoever comes in later, or comes back, is told at once; and whoever is no longer the monster is no longer a thing
  await sleep(320); r = await say('Mist', MIS, { k: 3, p: [1, 0, 2, 17.27876] }); ok(r && r.k === 3 && Math.abs(r.p[3] + 1.57) < 0.01, 'somebody who has turned round many times can be a thing too');
  C.Snap.send({ t: 'leave' }); await sleep(150); C.Late = client('Late'); await C.Late.open; C.Late.send({ t: 'join', name: 'Late', code: A }); await sleep(250); r = C.Late.last('mim'); ok(r && r.id === C.Mist.id && r.k === 3 && r.p.length === 4, 'somebody who comes in later is told at once that he is a thing');
  C.Foxy.clear(); C.Mist.send({ t: 'st', s: st(1, 1.2, 2, { 29: 0 }) }); await sleep(200); r = C.Foxy.last('mim'); ok(r && r.k === -1, 'he is not the monster any more: the others are told that he is no thing any more');
  console.log(pass + ' ok, ' + fail + ' fail'); srv.kill(); for (const k in files) { try { fs.unlinkSync(files[k]); } catch (e) { /* not there */ } } process.exit(fail ? 1 : 0);
})().catch(e => { console.log('CRASH ' + e.stack + out.slice(-400)); srv.kill(); process.exit(2); });
