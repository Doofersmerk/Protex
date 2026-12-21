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
  // the Fish Bowl Helmet: an admin-only cosmetic. The server puts it on the roster; a plain player can not ask for it, and a disguised admin does not wear it
  C.Plain.clear(); C.Tobxz.clear(); C.Plain.send({ t: 'adm', k: 'bowl', on: true }); await sleep(250);
  ok(!C.Plain.last('admres') && !C.Tobxz.last('room'), 'a plain player asking for the bowl gets no answer and changes nothing');
  C.Tobxz.clear(); C.Plain.clear(); C.Tobxz.send({ t: 'adm', k: 'bowl', on: 'yes' }); C.Tobxz.send({ t: 'adm', k: 'bowl' }); await sleep(200);
  ok(!C.Tobxz.last('admres') && !C.Plain.last('room'), 'a bowl request that is not true or false is ignored');
  C.Tobxz.clear(); C.Plain.clear(); C.Textr.clear(); C.Tobxz.send({ t: 'adm', k: 'bowl', on: true }); await sleep(250);
  const br = C.Tobxz.last('admres'), rr = C.Plain.last('room');
  ok(br && br.k === 'bowl' && br.ok === true && br.on === true, 'Tobxz puts the bowl on and is told so');
  ok(rr && rr.players.filter(q => q.bowl).map(q => q.name).join() === 'Tobxz', 'the roster everybody gets says Tobxz wears it and nobody else does');
  C.Tobxz.clear(); C.Plain.clear(); C.Tobxz.send({ t: 'adm', k: 'bowl', on: true }); await sleep(150);
  ok(C.Tobxz.last('admres').on === true && !C.Plain.last('room'), 'asking again changes nothing (no new roster)');
  C.Textr.clear(); C.Textr.send({ t: 'adm', k: 'bowl', on: true }); await sleep(200);
  ok(C.Plain.last('room').players.filter(q => q.bowl).map(q => q.name).sort().join() === 'Textr,Tobxz', 'every admin can wear it, each on his own');
  C.Textr.clear(); C.Textr.send({ t: 'adm', k: 'bowl', on: false }); await sleep(200);
  ok(C.Textr.last('admres').on === false && C.Plain.last('room').players.filter(q => q.bowl).map(q => q.name).join() === 'Tobxz', 'and take it off whenever he wants');
  C.Tobxz.clear(); C.Plain.clear(); C.Tobxz.send({ t: 'adm', k: 'disguise', on: true }); await sleep(250);
  ok(C.Plain.last('room').players.every(q => !q.bowl), 'a disguised admin does not show the bowl (the disguise hides his cosmetics)');
  ok(C.Tobxz.last('admres').ok, 'the disguise itself worked');
  C.Tobxz.clear(); C.Tobxz.send({ t: 'adm', k: 'disguise', on: false }); await sleep(250);
  ok(C.Plain.last('room').players.filter(q => q.bowl).map(q => q.name).join() === 'Tobxz', 'and the bowl is back the moment he is himself again');
  // a plain player's own message can not put a bowl on anybody, whatever else it carries
  C.Plain.clear(); C.Plain.send({ t: 'adm', k: 'bowl', on: true, id: C.Plain.id, bowl: true }); C.Plain.send({ t: 'fur', c: [1, 2, 3], bowl: true }); C.Plain.send({ t: 'st', s: new Array(33).fill(0), bowl: true }); await sleep(250);
  ok(C.Brick.last('room').players.filter(q => q.bowl).map(q => q.name).join() === 'Tobxz', 'nothing a plain player sends makes a bowl appear');
  // the MODERATOR title: the same rules (only an admin, only true or false, roster-driven, hidden while disguised, independent of the bowl)
  C.Plain.clear(); C.Tobxz.clear(); C.Plain.send({ t: 'adm', k: 'title', on: true }); await sleep(250);
  ok(!C.Plain.last('admres') && !C.Tobxz.last('room'), 'a plain player asking for the title gets no answer and changes nothing');
  C.Tobxz.clear(); C.Plain.clear(); C.Tobxz.send({ t: 'adm', k: 'title', on: 'yes' }); C.Tobxz.send({ t: 'adm', k: 'title' }); await sleep(200);
  ok(!C.Tobxz.last('admres') && !C.Plain.last('room'), 'a title request that is not true or false is ignored');
  C.Tobxz.clear(); C.Plain.clear(); C.Tobxz.send({ t: 'adm', k: 'title', on: true }); await sleep(250);
  const tr = C.Tobxz.last('admres'), tq = C.Plain.last('room');
  ok(tr && tr.k === 'title' && tr.ok === true && tr.on === true, 'Tobxz puts the title on and is told so');
  ok(tq && tq.players.filter(q => q.title).map(q => q.name).join() === 'Tobxz', 'the roster everybody gets says Tobxz has the title and nobody else does');
  ok(tq && tq.players.filter(q => q.bowl).map(q => q.name).join() === 'Tobxz', 'the bowl is still on (the two are separate)');
  C.Tobxz.clear(); C.Plain.clear(); C.Tobxz.send({ t: 'adm', k: 'title', on: true }); await sleep(150);
  ok(C.Tobxz.last('admres').on === true && !C.Plain.last('room'), 'asking again changes nothing (no new roster)');
  C.Textr.clear(); C.Brick.clear(); C.Textr.send({ t: 'adm', k: 'title', on: true }); C.Brick.send({ t: 'adm', k: 'title', on: true }); await sleep(250);
  ok(C.Plain.last('room').players.filter(q => q.title).map(q => q.name).sort().join() === 'Brick,Textr,Tobxz', 'every moderator can have it, each on his own');
  C.Textr.clear(); C.Textr.send({ t: 'adm', k: 'title', on: false }); await sleep(200);
  ok(C.Textr.last('admres').on === false && C.Plain.last('room').players.filter(q => q.title).map(q => q.name).sort().join() === 'Brick,Tobxz', 'and take it off whenever he wants');
  C.Brick.clear(); C.Brick.send({ t: 'adm', k: 'title', on: false }); await sleep(200);
  C.Tobxz.clear(); C.Plain.clear(); C.Tobxz.send({ t: 'adm', k: 'disguise', on: true }); await sleep(250);
  ok(C.Plain.last('room').players.every(q => !q.title), 'a disguised moderator has no title (it would give him away)');
  ok(C.Tobxz.last('admres').ok, 'the disguise itself worked');
  C.Tobxz.clear(); C.Tobxz.send({ t: 'adm', k: 'disguise', on: false }); await sleep(250);
  ok(C.Plain.last('room').players.filter(q => q.title).map(q => q.name).join() === 'Tobxz', 'and the title is back the moment he is himself again');
  C.Plain.clear(); C.Plain.send({ t: 'adm', k: 'title', on: true, id: C.Plain.id, title: true }); C.Plain.send({ t: 'fur', c: [1, 2, 3], title: true }); C.Plain.send({ t: 'st', s: new Array(33).fill(0), title: true }); await sleep(250);
  ok(C.Brick.last('room').players.filter(q => q.title).map(q => q.name).join() === 'Tobxz', 'nothing a plain player sends makes a title appear');
  // kick and ban a plain player
  C.Tobxz.clear(); C.Plain.clear(); C.Tobxz.send({ t: 'adm', k: 'ban', id: C.Plain.id }); await sleep(250);
  ok(C.Plain.last('kicked') && C.Plain.last('kicked').why === 'ban' && C.Tobxz.last('admres').ok, 'Tobxz bans a player (he is told)');
  const bans = JSON.parse(fs.readFileSync(T.bans, 'utf8'));
  ok(Object.keys(bans).length === 1 && Object.values(bans)[0].name === 'Plain' && Object.values(bans)[0].by === 'Tobxz', 'the ban is written down');
  C.Plain.clear(); C.Plain.send({ t: 'join', name: 'Plain', code }); await sleep(200);
  ok(C.Plain.last('err') && C.Plain.last('err').code === 'BANNED' && !C.Plain.last('joined'), 'a banned device cannot join again');
  // leaving and coming back as the same admin (a new seat): the bowl is off until the game asks for it again
  const T2 = client('Tobxz'); T2.dev = C.Tobxz.dev; await T2.open; C.Tobxz.send({ t: 'leave' }); await sleep(250);
  T2.send({ t: 'join', name: 'Tobxz', code }); await sleep(250);
  ok(T2.last('joined') && T2.last('joined').admin === true && T2.last('joined').bowl !== true, 'a new seat starts without the bowl (the game sends its remembered choice again)');
  ok(T2.last('joined').title !== true, 'and without the title either (the game sends its remembered choice again)');
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  if (fail) console.log('server log:', out.slice(-600));
  srv.kill(); for (const f of [T.names, T.bans]) { try { fs.unlinkSync(f); } catch (e) { /* ok */ } }
  process.exit(fail ? 1 : 0);
})();
