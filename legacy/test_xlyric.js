// Xlyric is a moderator (the admin menu) but not Sen: that stays Tobxz's alone. Real WebSocket clients, no browser.
const { spawn } = require('child_process');
const PORT = 18083, fs = require('fs'), os = require('os'), path = require('path');
const T = { names: path.join(os.tmpdir(), 'protex_xl_names_' + process.pid + '.json'), bans: path.join(os.tmpdir(), 'protex_xl_bans_' + process.pid + '.json') };
const srv = spawn(process.execPath, ['server.js'], { env: Object.assign({}, process.env, { PORT: String(PORT), NAMES_FILE: T.names, BANS_FILE: T.bans }), cwd: __dirname });
let out = ''; srv.stdout.on('data', d => out += d); srv.stderr.on('data', d => out += d);
const sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ok   ' + m); } else { fail++; console.log('  FAIL ' + m); } };
function client(name) {
  const c = { name, msgs: [], ws: new WebSocket('ws://127.0.0.1:' + PORT) };
  c.open = new Promise(r => c.ws.addEventListener('open', r));
  c.ws.addEventListener('message', e => c.msgs.push(JSON.parse(e.data)));
  c.dev = 'dev' + Buffer.from(name + Math.random()).toString('hex').slice(0, 20).padEnd(20, '0');
  c.send = o => c.ws.send(JSON.stringify(('host join quick'.indexOf(o.t) >= 0 && o.dev === undefined) ? Object.assign({ dev: c.dev }, o) : o));
  c.last = t => { for (let i = c.msgs.length - 1; i >= 0; i--) if (c.msgs[i].t === t) return c.msgs[i]; return null; };
  c.clear = () => { c.msgs.length = 0; };
  return c;
}
(async () => {
  await sleep(700);
  const C = {}; for (const n of ['Xlyric', 'Tobxz', 'Plain']) { C[n] = client(n); await C[n].open; }
  C.Xlyric.send({ t: 'host', name: 'Xlyric' }); await sleep(200);
  const code = C.Xlyric.last('joined').code;
  for (const n of ['Tobxz', 'Plain']) { C[n].send({ t: 'join', name: n, code }); await sleep(200); }
  for (const n of ['Xlyric', 'Tobxz', 'Plain']) C[n].id = C[n].last('joined').id;
  const jx = C.Xlyric.last('joined'), jt = C.Tobxz.last('joined');
  ok(jx.admin === true, 'Xlyric is told he is an admin (the mod menu)');
  ok(jx.sen !== true && !jx.gift, 'and gets no Sen and no Tobxz gift');
  ok(jt.admin === true && jt.sen === true, 'Tobxz still has Sen');
  ok(C.Plain.last('joined').admin !== true, 'a plain player is not an admin');
  const X = client('imp'); await X.open; X.send({ t: 'join', name: 'xlyric', code }); await sleep(200);
  ok(X.last('err') && X.last('err').code === 'NAME_TAKEN' && !X.last('joined'), 'another device cannot play as Xlyric (capitals do not matter)');
  C.Xlyric.clear(); C.Xlyric.send({ t: 'adm', k: 'list' }); await sleep(200);
  const l = C.Xlyric.last('admlist'); ok(l && l.players.length === 2, 'Xlyric gets the player list');
  C.Xlyric.clear(); C.Xlyric.send({ t: 'adm', k: 'freeze', id: C.Plain.id }); await sleep(250);
  const rs = C.Xlyric.last('admres'); ok(rs && rs.ok === true, 'Xlyric can freeze a plain player');
  C.Xlyric.clear(); C.Xlyric.send({ t: 'adm', k: 'kick', id: C.Tobxz.id }); await sleep(250);
  const rk = C.Xlyric.last('admres'); ok(rk && rk.ok === false && !C.Tobxz.last('kicked'), 'but not another admin');
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  if (fail) console.log('server log:', out.slice(-600));
  srv.kill(); for (const f of [T.names, T.bans]) { try { fs.unlinkSync(f); } catch (e) { /* ok */ } }
  process.exit(fail ? 1 : 0);
})();
