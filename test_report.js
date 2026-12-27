// Reports (v319): a report needs one of three reasons, and the same player can be reported by the same player only once in 8 hours: whatever room or name, and after a restart of the server too. Real WebSocket clients, no browser.
const { spawn } = require('child_process');
const PORT = 18097, fs = require('fs'), os = require('os'), path = require('path');
const F = n => path.join(os.tmpdir(), 'protex_rep_' + n + '_' + process.pid + '.json'), files = { names: F('names'), bans: F('bans'), reports: F('reports'), mods: F('mods') };
let out = ''; const start = () => { const s = spawn(process.execPath, ['server.js'], { env: Object.assign({}, process.env, { PORT: String(PORT), NAMES_FILE: files.names, BANS_FILE: files.bans, REPORTS_FILE: files.reports, MODS_FILE: files.mods }), cwd: __dirname }); s.stdout.on('data', d => out += d); s.stderr.on('data', d => out += d); return s; };
const sleep = ms => new Promise(r => setTimeout(r, ms)); let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ok   ' + m); } else { fail++; console.log('  FAIL ' + m); } };
const dev = n => ('dev' + Buffer.from(n).toString('hex')).padEnd(24, '0').slice(0, 24);
async function client(name, d) { const c = { msgs: [], ws: new WebSocket('ws://127.0.0.1:' + PORT), dev: d || dev(name) }; await new Promise(r => c.ws.addEventListener('open', r)); c.ws.addEventListener('message', e => c.msgs.push(JSON.parse(e.data))); c.send = o => c.ws.send(JSON.stringify(o)); c.last = t => { for (let i = c.msgs.length - 1; i >= 0; i--) if (c.msgs[i].t === t) return c.msgs[i]; return null; }; return c; }
const list = () => { try { return JSON.parse(fs.readFileSync(files.reports, 'utf8')); } catch (e) { return []; } };
(async () => {
  const H = 3600000, now = Date.now(), rec = (h, by, of) => ({ id: 1, at: new Date(now - h * H).toISOString(), room: 'AAAA', by, byDev: dev(by), reported: of, reportedDev: dev(of), st: 'no' });
  fs.writeFileSync(files.reports, JSON.stringify([rec(7.5, 'Ann', 'Old'), rec(8.5, 'Ann', 'Older')]));
  let srv = start(); await sleep(900);
  const join = async (n, code, d) => { const c = await client(n, d); c.send(code ? { t: 'join', name: n, code, dev: c.dev } : { t: 'host', name: n, dev: c.dev }); await sleep(200); c.id = c.last('joined').id; c.code = c.last('joined').code; return c; };
  let A = await join('Ann'); let B = await join('Bob', A.code), O = await join('Old', A.code), O2 = await join('Older', A.code), D = await join('Dan', A.code);
  const rep = async (who, of, why) => { who.msgs.length = 0; who.send({ t: 'report', id: of.id, why }); await sleep(180); return who.last('reportres'); };
  const n0 = list().length; ok(!(await rep(A, B)) && !(await rep(A, B, 'ugly')) && list().length === n0, 'a report without one of the three reasons is not taken');
  let r = await rep(A, B, 'hate'); ok(r && r.ok && r.id === B.id, 'HATE SPEECH is taken'); ok(list().length === n0 + 1 && list().pop().why === 'hate' && list().pop().reported === 'Bob', 'and written down with the reason');
  r = await rep(A, B, 'toxic'); ok(r && r.ok === false && r.left > 7.99 * H && r.left <= 8 * H, 'the same player again, for another reason: refused, 8 hours to go'); ok(list().length === n0 + 1, 'nothing is written');
  r = await rep(D, B, 'cheat'); ok(r && r.ok, 'somebody else can report him'); r = await rep(A, D, 'toxic'); ok(r && r.ok, 'and he can report somebody else');
  r = await rep(A, O, 'cheat'); ok(r && r.ok === false && Math.abs(r.left - 0.5 * H) < 60000, 'reported 7 and a half hours ago: half an hour to go'); r = await rep(A, O2, 'cheat'); ok(r && r.ok, 'reported 8 and a half hours ago: taken');
  B.ws.close(); await sleep(300); const B2 = await join('Robert', A.code, B.dev); r = await rep(A, B2, 'cheat'); ok(r && r.ok === false, 'under another name he is still the same player');
  srv.kill(); await sleep(400); srv = start(); await sleep(900); A = await join('Ann'); const B3 = await join('Bob', A.code); r = await rep(A, B3, 'cheat'); ok(r && r.ok === false && r.left > 7.9 * H, 'the server remembers it after a restart');
  ok(srv.exitCode === null && !/error/i.test(out), 'the server ran without an error');
  console.log(pass + ' ok, ' + fail + ' fail'); srv.kill(); Object.values(files).forEach(f => { try { fs.unlinkSync(f); } catch (e) { /* none */ } }); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('CRASH', e, out.slice(-500)); process.exit(2); });
