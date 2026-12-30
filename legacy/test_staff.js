// The staff room on the server: reports from every room, banning, dismissing and undoing from its computer, the door, the mugs, and that nobody but a moderator gets any of it. Real WebSocket clients, no browser.
const { spawn } = require('child_process');
const PORT = 18083, fs = require('fs'), os = require('os'), path = require('path');
const F = n => path.join(os.tmpdir(), 'protex_stf_' + n + '_' + process.pid + '.json'), files = { names: F('names'), bans: F('bans'), reports: F('reports'), mods: F('mods') };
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
  await sleep(900); const C = {}; for (const n of ['Tobxz', 'Textr', 'Good', 'Bad', 'Worse', 'Fine']) { C[n] = client(n); await C[n].open; }
  C.Tobxz.send({ t: 'host', name: 'Tobxz' }); await sleep(200); const A = C.Tobxz.last('joined').code; C.Textr.send({ t: 'join', name: 'Textr', code: A }); C.Good.send({ t: 'join', name: 'Good', code: A }); await sleep(200); C.Bad.send({ t: 'join', name: 'Bad', code: A }); await sleep(200);
  C.Worse.send({ t: 'host', name: 'Worse' }); await sleep(200); const B = C.Worse.last('joined').code; C.Fine.send({ t: 'join', name: 'Fine', code: B }); await sleep(200); for (const n in C) C[n].id = C[n].last('joined').id;
  ok(A !== B, 'two rooms: ' + A + ' and ' + B);
  C.Good.send({ t: 'report', id: C.Bad.id, why: 'cheat' }); await sleep(200); C.Fine.send({ t: 'report', id: C.Worse.id, why: 'toxic' }); await sleep(200);
  C.Tobxz.clear(); C.Tobxz.send({ t: 'adm', k: 'staff' }); await sleep(200); let s = C.Tobxz.last('staff');
  ok(s && s.open === 2 && s.list.length === 2, 'the computer lists the reports of both rooms'); ok(s && s.list.some(r => r.name === 'Bad' && r.by === 'Good' && r.room === A) && s.list.some(r => r.name === 'Worse' && r.by === 'Fine' && r.room === B), 'with the name, who reported it, and the room'); ok(s && s.list.find(r => r.name === 'Bad').why === 'cheat' && s.list.find(r => r.name === 'Worse').why === 'toxic', 'and why');
  ok(s && s.players === 6 && s.rooms === 2, 'and how many play in how many rooms'); ok(s && s.mods.length >= 5 && s.mods.find(m => m.n === 'Tobxz').on === true && s.mods.find(m => m.n === 'Textr').on === true && s.mods.find(m => m.n === 'Brick').on === false, 'the wall of mods gets every moderator, and who is on');
  // nobody else
  for (const k of ['staff', 'door']) C.Good.send({ t: 'adm', k }); C.Good.send({ t: 'adm', k: 'repban', id: s.list[0].id }); C.Good.send({ t: 'adm', k: 'mug', h: 0, l: 5, c: 1 }); C.Tobxz.clear(); await sleep(250);
  ok(!C.Good.last('staff') && !C.Good.last('staffres') && !C.Tobxz.last('staffdoor') && !C.Tobxz.last('mug') && !fs.existsSync(files.bans), 'a plain player gets no list, opens no door, holds no mug, and bans nobody');
  // the door and the mug are shown to the room
  C.Good.clear(); C.Textr.send({ t: 'adm', k: 'door' }); C.Textr.send({ t: 'adm', k: 'mug', h: 1, l: 7, c: 2 }); await sleep(200); ok(!!C.Good.last('staffdoor'), 'the others see the door open'); ok(C.Good.last('mug') && C.Good.last('mug').id === C.Textr.id && C.Good.last('mug').l === 7, 'and his mug'); C.Good.clear(); C.Textr.send({ t: 'adm', k: 'mug', h: 'x', l: 1e9, c: -4 }); await sleep(150); const mg = C.Good.last('mug'); ok(!mg || (mg.l >= 0 && mg.l <= 10 && mg.c >= 0 && [-1, 0, 1].includes(mg.h)), 'nonsense about a mug is made harmless');
  // the coffee machine: shared by the room, kept by the server, and it goes on brewing by itself
  C.Good.clear(); C.Tobxz.clear(); C.Textr.send({ t: 'adm', k: 'cof', s: [2, 1, 1, 180, 0] }); await sleep(1200); ok(C.Tobxz.last('cof') && C.Tobxz.last('cof').s[3] === 180, 'the other moderator sees the coffee machine start'); C.Tobxz.send({ t: 'adm', k: 'staff' }); await sleep(200); const cf = C.Tobxz.last('staff').cof; ok(cf && cf[3] < 179.2 && cf[3] > 176 && cf[4] > 0, 'whoever comes in later is told how far it is: ' + JSON.stringify(cf));
  C.Tobxz.clear(); [[9, 1, 1, 1, 1], [1, 1], 'x', [1, null, 1, 1, 1], [1, 1, 1, -4, 1]].forEach(v => C.Textr.send({ t: 'adm', k: 'cof', s: v })); C.Good.send({ t: 'adm', k: 'cof', s: [0, 0, 0, 0, 1] }); await sleep(250); ok(!C.Tobxz.last('cof'), 'nonsense about it, or a plain player, changes nothing');
  C.Good.clear(); C.Textr.send({ t: 'adm', k: 'mug', h: 1, l: 9, c: 9, q: [0, 0.5, 0, 0.87] }); await sleep(200); C.Textr.send({ t: 'adm', k: 'mug', h: 1, l: 0, c: -1 }); await sleep(200); const mm = C.Good.msgs.filter(m => m.t === 'mug'); ok(mm.length === 2 && mm[0].c === 9 && mm[0].q.length === 4 && mm[1].c === -1, 'the pot in his paw, turned as he holds it, and gone again');
  // ban from the computer: a player in another room
  const w = s.list.find(r => r.name === 'Worse'), b = s.list.find(r => r.name === 'Bad'); C.Textr.clear(); C.Textr.send({ t: 'adm', k: 'repban', id: w.id }); await sleep(400);
  ok(C.Textr.last('staffres') && C.Textr.last('staffres').ok === true, 'BAN on the report of somebody in another room'); ok(!!C.Worse.last('kicked') || C.Worse.closed, 'he is put out at once'); s = C.Textr.last('staff'); ok(s && s.open === 1 && s.done.some(r => r.id === w.id && r.st === 'ban' && r.mod === 'Textr'), 'the report moves to HANDLED with the moderator\'s name');
  const W2 = client('Worse', C.Worse.dev); await W2.open; W2.send({ t: 'host', name: 'Worse2' }); await sleep(250); ok(!W2.last('joined'), 'he cannot come back under another name');
  C.Tobxz.clear(); C.Tobxz.send({ t: 'adm', k: 'repun', id: w.id }); await sleep(300); ok(C.Tobxz.last('staffres') && C.Tobxz.last('staffres').ok, 'UNDO'); const W3 = client('Worse', C.Worse.dev); await W3.open; W3.send({ t: 'host', name: 'Worse' }); await sleep(250); ok(!!W3.last('joined'), 'and he may play again');
  C.Tobxz.clear(); C.Tobxz.send({ t: 'adm', k: 'repno', id: b.id }); await sleep(250); s = C.Tobxz.last('staff'); ok(s && s.done.some(r => r.id === b.id && r.st === 'no') && !C.Bad.last('kicked'), 'DISMISS: nothing happens to him'); C.Tobxz.clear(); C.Tobxz.send({ t: 'adm', k: 'repban', id: 99999 }); await sleep(200); ok(C.Tobxz.last('staffres') && C.Tobxz.last('staffres').ok === false && C.Tobxz.last('staffres').why === 'gone', 'a report that is not there: a plain answer');
  // a moderator who is reported cannot be banned
  C.Good.send({ t: 'report', id: C.Textr.id, why: 'hate' }); await sleep(250); C.Tobxz.clear(); C.Tobxz.send({ t: 'adm', k: 'staff' }); await sleep(200); const m = C.Tobxz.last('staff').list.find(r => r.name === 'Textr'); if (m) { C.Tobxz.clear(); C.Tobxz.send({ t: 'adm', k: 'repban', id: m.id }); await sleep(250); ok(C.Tobxz.last('staffres') && C.Tobxz.last('staffres').ok === false && !C.Textr.last('kicked'), 'a moderator cannot be banned by a report'); } else ok(true, 'a report against a moderator is not listed');
  // a player who says he stands in the staff room is not believed, a moderator is
  const where = id => { for (let i = C.Tobxz.msgs.length - 1; i >= 0; i--) { const m = C.Tobxz.msgs[i]; if (m.t === 'snap' && m.p[id]) return m.p[id]; } return null; };
  C.Good.send({ t: 'st', s: st(8.5, 1.2, -9, { 29: 16 }) }); C.Textr.send({ t: 'st', s: st(8.5, 1.2, -9, { 29: 16 }) }); await sleep(200); C.Good.send({ t: 'st', s: st(9, 1.2, -13, { 29: 16 }) }); C.Textr.send({ t: 'st', s: st(9, 1.2, -13, { 29: 16 }) }); await sleep(250);
  ok(where(C.Good.id) && where(C.Good.id)[2] === -9, 'a plain player who claims to stand in the staff room is not shown there'); ok(where(C.Textr.id) && where(C.Textr.id)[2] === -13, 'a moderator is');
  ok(srv.exitCode === null && !/error/i.test(out), 'the server ran without an error' + (/error/i.test(out) ? ': ' + out.slice(0, 300) : ''));
  console.log(pass + ' ok, ' + fail + ' fail'); srv.kill(); Object.values(files).forEach(f => { try { fs.unlinkSync(f); } catch (e) { /* none */ } }); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('CRASH', e, out.slice(-500)); srv.kill(); process.exit(2); });
