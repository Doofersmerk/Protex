// The admin menu on the server: who is an admin, what an admin can do (and cannot), with real WebSocket clients and no browser.
const { spawn } = require('child_process');
const PORT = 18081, fs = require('fs'), os = require('os'), path = require('path');
const T = { names: path.join(os.tmpdir(), 'protex_adm_names_' + process.pid + '.json'), bans: path.join(os.tmpdir(), 'protex_adm_bans_' + process.pid + '.json') };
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
  const names = ['Tobxz', 'Textr', 'Brick', 'Plain'], C = {};
  for (const n of names) { C[n] = client(n); await C[n].open; }
  C.Tobxz.send({ t: 'host', name: 'Tobxz' }); await sleep(200);
  const code = C.Tobxz.last('joined').code;
  for (const n of ['Textr', 'Brick', 'Plain']) { C[n].send({ t: 'join', name: n, code }); await sleep(200); }
  for (const n of names) C[n].id = C[n].last('joined').id;
  ok(['Tobxz', 'Textr', 'Brick'].every(n => C[n].last('joined').admin === true), 'Tobxz, Textr and Brick are told they are admins');
  ok(C.Plain.last('joined').admin !== true, 'a player with any other name is not');
  // an impostor from another device cannot use an admin name (it belongs to the first device)
  const X = client('imp'); await X.open; X.send({ t: 'join', name: 'brick', code }); await sleep(200);
  ok(X.last('err') && X.last('err').code === 'NAME_TAKEN' && !X.last('joined'), 'another device cannot play as Brick');
  const Y = client('imp2'); await Y.open; Y.send({ t: 'host', name: 'TEXTR' }); await sleep(200);
  ok(Y.last('err') && Y.last('err').code === 'NAME_TAKEN' && !Y.last('joined'), 'nor as Textr (capitals do not matter)');
  // the list: everybody but the asker, and every one of them can ask
  for (const n of ['Tobxz', 'Textr', 'Brick']) {
    C[n].clear(); C[n].send({ t: 'adm', k: 'list' }); await sleep(150);
    const l = C[n].last('admlist');
    ok(l && l.players.length === 3 && !l.players.some(q => q.id === C[n].id), n + ' gets the list of the other three');
  }
  C.Plain.clear(); C.Plain.send({ t: 'adm', k: 'list' }); C.Plain.send({ t: 'adm', k: 'kick', id: C.Brick.id }); await sleep(200);
  ok(!C.Plain.last('admlist') && !C.Plain.last('admres') && !C.Brick.last('kicked'), 'a plain player gets no answer, and kicks nobody');
  // admins cannot touch each other, themselves, or a missing player
  C.Textr.clear(); C.Textr.send({ t: 'adm', k: 'ban', id: C.Brick.id }); C.Textr.send({ t: 'adm', k: 'kick', id: C.Tobxz.id }); C.Textr.send({ t: 'adm', k: 'freeze', id: C.Textr.id }); await sleep(250);
  const rs = C.Textr.msgs.filter(m => m.t === 'admres');
  ok(rs.length === 3 && rs.every(r => r.ok === false), 'an admin cannot ban, kick or freeze another admin or himself');
  ok(!C.Brick.last('kicked') && !C.Tobxz.last('kicked') && !fs.existsSync(T.bans), 'nothing happened to them (and nobody was banned)');
  // what they can do to a plain player
  C.Textr.clear(); C.Plain.clear(); C.Textr.send({ t: 'adm', k: 'freeze', id: C.Plain.id }); await sleep(200);
  ok(C.Plain.last('freeze') && C.Plain.last('freeze').on === true && C.Textr.last('admres').ok, 'Textr freezes a player');
  C.Brick.clear(); C.Plain.clear(); C.Brick.send({ t: 'adm', k: 'freeze', id: C.Plain.id }); await sleep(200);
  ok(C.Plain.last('freeze') && C.Plain.last('freeze').on === false, 'and Brick lets him go again');
  // disguise: a new name for the others, still an admin
  C.Brick.clear(); C.Tobxz.clear(); C.Brick.send({ t: 'adm', k: 'disguise', on: true }); await sleep(250);
  const dr = C.Brick.last('admres'), room = C.Tobxz.last('room');
  ok(dr && dr.ok && dr.on && /^[A-Za-z]+\d\d$/.test(dr.name) && room.players.some(q => q.id === C.Brick.id && q.name === dr.name) && !room.players.some(q => q.name === 'Brick'), 'Brick disguises: the room shows ' + (dr && dr.name) + ' and no Brick');
  C.Brick.clear(); C.Brick.send({ t: 'adm', k: 'list' }); await sleep(150);
  ok(C.Brick.last('admlist'), 'a disguised admin is still an admin');
  const Z = client('imp3'); await Z.open; Z.send({ t: 'join', name: 'Brick', code }); await sleep(200);
  ok(Z.last('err') && !Z.last('joined'), 'nobody can take his real name while he is disguised');
  C.Brick.clear(); C.Brick.send({ t: 'adm', k: 'disguise', on: false }); await sleep(200);
  ok(C.Brick.last('admres').name === 'Brick' && C.Tobxz.last('room').players.some(q => q.id === C.Brick.id && q.name === 'Brick'), 'and the second request puts Brick back');
  // kick and ban a plain player
  C.Tobxz.clear(); C.Plain.clear(); C.Tobxz.send({ t: 'adm', k: 'ban', id: C.Plain.id }); await sleep(250);
  ok(C.Plain.last('kicked') && C.Plain.last('kicked').why === 'ban' && C.Tobxz.last('admres').ok, 'Tobxz bans a player (he is told)');
  const bans = JSON.parse(fs.readFileSync(T.bans, 'utf8'));
  ok(Object.keys(bans).length === 1 && Object.values(bans)[0].name === 'Plain' && Object.values(bans)[0].by === 'Tobxz', 'the ban is written down');
  C.Plain.clear(); C.Plain.send({ t: 'join', name: 'Plain', code }); await sleep(200);
  ok(C.Plain.last('err') && C.Plain.last('err').code === 'BANNED' && !C.Plain.last('joined'), 'a banned device cannot join again');
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  if (fail) console.log('server log:', out.slice(-600));
  srv.kill(); for (const f of [T.names, T.bans]) { try { fs.unlinkSync(f); } catch (e) { /* ok */ } }
  process.exit(fail ? 1 : 0);
})();
