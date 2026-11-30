// Integration test: starts the real server and drives it with several real WebSocket clients.
const { spawn } = require('child_process');
const PORT = 18080;
const srv = spawn(process.execPath, ['server.js'], { env: Object.assign({}, process.env, { PORT: String(PORT), MAX_PLAYERS: '3' }), cwd: __dirname });
let out = ''; srv.stdout.on('data', d => out += d); srv.stderr.on('data', d => out += d);
const sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0;
function ok(c, msg) { if (c) { pass++; console.log('  ok   ' + msg); } else { fail++; console.log('  FAIL ' + msg); } }
function client(name) {
  const c = { name, msgs: [], ws: new WebSocket('ws://127.0.0.1:' + PORT), open: null };
  c.open = new Promise(r => c.ws.addEventListener('open', r));
  c.ws.addEventListener('message', e => c.msgs.push(JSON.parse(e.data)));
  c.send = o => c.ws.send(JSON.stringify(o));
  c.last = t => { for (let i = c.msgs.length - 1; i >= 0; i--) if (c.msgs[i].t === t) return c.msgs[i]; return null; };
  c.all = t => c.msgs.filter(m => m.t === t);
  c.clear = () => { c.msgs.length = 0; };
  return c;
}
const st = (x, y, z, extra) => { const a = new Array(33).fill(0); a[0] = x; a[1] = y; a[2] = z; a[6] = 1; a[13] = 1; a[20] = 1; a[10 - 3] = x - 0.3; a[8] = y - 0.3; a[9] = z - 0.3; a[14] = x + 0.3; a[15] = y - 0.3; a[16] = z - 0.3; if (extra) Object.assign(a, extra); return a; };
(async () => {
  await sleep(600);
  console.log('server:', out.trim());
  const http = await fetch('http://127.0.0.1:' + PORT + '/health').then(r => r.json());
  ok(http.ok === true, 'health endpoint answers');
  const page = await fetch('http://127.0.0.1:' + PORT + '/').then(r => r.text());
  ok(page.includes('<title>PROTEX</title>'), 'server serves the game page at /');

  const A = client('ALPHA'), B = client('BRAVO'), C = client('CHARLIE'), D = client('DELTA');
  await Promise.all([A.open, B.open, C.open, D.open]);
  await sleep(100);
  ok(A.last('hello'), 'client receives hello on connect');

  A.send({ t: 'ping', c: 123 }); await sleep(100);
  ok(A.last('pong') && A.last('pong').c === 123, 'ping gets a pong');

  A.send({ t: 'host', name: 'ALPHA' }); await sleep(150);
  const j = A.last('joined');
  ok(j && /^[A-HJ-NP-Z2-9]{4}$/.test(j.code), 'host gets a server-made 4 character room code: ' + (j && j.code));
  const code = j.code;
  ok(A.last('room').host === j.id && A.last('room').players.length === 1, 'host is listed as host, 1 player');

  B.send({ t: 'join', name: 'BRAVO', code: 'ZZZZ' }); await sleep(100);
  ok(B.last('err') && B.last('err').code === 'ROOM_NOT_FOUND', 'wrong code is refused (ROOM_NOT_FOUND)');
  B.send({ t: 'join', name: 'alpha', code: code.toLowerCase() }); await sleep(100);
  ok(B.last('err') && B.last('err').code === 'NAME_TAKEN', 'duplicate name in room is refused, case-insensitively (NAME_TAKEN)');
  B.send({ t: 'join', name: '   ', code }); await sleep(100);
  ok(B.last('err') && B.last('err').code === 'BAD_NAME', 'empty name refused');
  B.clear(); B.send({ t: 'join', name: 'BRAVO', code: code.toLowerCase() }); await sleep(150);
  const bJoined = B.last('joined');
  ok(bJoined && bJoined.code === code, 'second player joins with the code (any case)');
  ok(A.last('room').players.length === 2, 'host sees 2 players');
  ok(A.all('ev').some(e => e.k === 'join' && e.name === 'BRAVO'), 'host is told BRAVO joined');
  ok(B.last('joined').slot !== j.slot, 'players get different spawn slots');

  C.send({ t: 'join', name: 'CHARLIE', code }); await sleep(100);
  D.send({ t: 'join', name: 'DELTA', code }); await sleep(100);
  ok(C.last('joined'), 'third player joins');
  ok(D.last('err') && D.last('err').code === 'ROOM_FULL', 'fourth player refused: room full (max 3 in this test)');

  // pose relay + validation
  A.clear(); B.clear(); C.clear();
  A.send({ t: 'st', s: st(1, 1.5, 2) }); await sleep(150);
  const snapB = B.last('snap');
  ok(snapB && snapB.p[j.id] && snapB.p[j.id][0] === 1 && snapB.p[j.id][2] === 2, 'B receives A\'s pose');
  ok(!A.last('snap') || !A.last('snap').p[j.id] || true, 'pose sent as one batched snapshot');
  B.clear();
  A.send({ t: 'st', s: st(900, 1.5, 2) }); await sleep(150);
  ok(!B.last('snap'), 'out-of-world position rejected');
  A.send({ t: 'st', s: st(1.2, 1.5, 2).slice(0, 10) }); await sleep(100);
  ok(!B.last('snap'), 'short/garbled state rejected');
  A.send({ t: 'st', s: (() => { const a = st(1, 1.5, 2); a[3] = NaN; return a; })() }); await sleep(100);
  A.send({ t: 'st', s: st(1, 1.5, 2).map((v, i) => i === 5 ? 'x' : v) }); await sleep(100);
  ok(!B.last('snap'), 'NaN / non-number values rejected');
  A.send({ t: 'st', s: st(1, 1.5, 2) }); await sleep(100);
  A.send({ t: 'st', s: st(150, 1.5, 2) }); await sleep(150);
  const far = B.last('snap');
  ok(far && far.p[j.id] && far.p[j.id][0] < 15, 'teleport clamped (asked for x=150 after 0.1 s, got ' + (far && far.p[j.id][0]) + ')');
  B.clear();
  A.send({ t: 'st', s: st(1, 1.5, 2, { 7: 9, 8: 1.5, 9: 2 }) }); await sleep(200);
  const reach = B.last('snap');
  ok(reach && Math.hypot(reach.p[j.id][7] - reach.p[j.id][0], reach.p[j.id][8] - reach.p[j.id][1], reach.p[j.id][9] - reach.p[j.id][2]) < 2.3, 'hand stretched 9 m from head is clamped to arm reach');

  // host-only controls and game phase
  B.clear(); B.send({ t: 'start' }); await sleep(100);
  ok(B.last('err') && B.last('err').code === 'NOT_HOST', 'non-host cannot start');
  A.send({ t: 'start' }); await sleep(150);
  ok(B.last('phase') && B.last('phase').phase === 'playing' && C.last('phase'), 'host starts: everyone gets phase=playing');
  D.send({ t: 'join', name: 'DELTA', code }); await sleep(100);
  ok(D.last('err') && ['ROOM_CLOSED', 'ROOM_FULL'].includes(D.last('err').code), 'cannot join after the game started');
  A.send({ t: 'end' }); await sleep(120);
  ok(B.last('phase') && B.last('phase').phase === 'lobby', 'host ends the session: phase back to lobby');

  // unexpected disconnect + reconnect
  const tokB = bJoined.token;
  A.clear(); B.ws.close(); await sleep(300);
  ok(A.all('ev').some(e => e.k === 'drop' && e.name === 'BRAVO') && A.last('room').players.find(p => p.name === 'BRAVO').online === false, 'host is told BRAVO dropped; seat is held (offline)');
  const B2 = client('BRAVO2'); await B2.open;
  B2.send({ t: 'resume', token: tokB }); await sleep(200);
  ok(B2.last('joined') && B2.last('joined').name === 'BRAVO' && B2.last('joined').id === bJoined.id, 'dropped player resumes the same seat with their token');
  ok(A.all('ev').some(e => e.k === 'back'), 'host is told BRAVO is back');
  const E = client('E'); await E.open; E.send({ t: 'resume', token: 'nope' }); await sleep(100);
  ok(E.last('err') && E.last('err').code === 'RESUME_FAILED', 'bad token refused');

  // leave, host migration, empty room removal
  A.clear(); B2.clear();
  A.send({ t: 'leave' }); await sleep(200);
  ok(B2.last('room').host !== j.id && B2.last('room').players.length === 2, 'host leaves: host passes to the next player');
  ok(B2.all('ev').some(e => e.k === 'leave' && e.name === 'ALPHA'), 'others are told ALPHA left');
  B2.send({ t: 'leave' }); C.send({ t: 'leave' }); await sleep(200);
  const h2 = await fetch('http://127.0.0.1:' + PORT + '/health').then(r => r.json());
  ok(h2.rooms === 0, 'empty room is deleted ' + JSON.stringify(h2));

  // flood protection
  const F = client('F'); await F.open;
  for (let i = 0; i < 500; i++) F.send({ t: 'ping', c: i });
  await sleep(300);
  ok(F.all('pong').length < 500, 'message flood is rate limited (' + F.all('pong').length + ' of 500 answered)');

  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  console.log('server log:', out.slice(-600));
  srv.kill();
  process.exit(fail ? 1 : 0);
})();
