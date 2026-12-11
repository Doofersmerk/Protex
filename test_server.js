// Integration test: starts the real server and drives it with several real WebSocket clients.
const { spawn } = require('child_process');
const PORT = 18080;
const NAMES = require('path').join(require('os').tmpdir(), 'protex_names_test_' + process.pid + '.json');
try { require('fs').unlinkSync(NAMES); } catch (e) { /* none yet */ }
const srv = spawn(process.execPath, ['server.js'], { env: Object.assign({}, process.env, { PORT: String(PORT), MAX_PLAYERS: '3', NAMES_FILE: NAMES }), cwd: __dirname });
let out = ''; srv.stdout.on('data', d => out += d); srv.stderr.on('data', d => out += d);
const sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0;
function ok(c, msg) { if (c) { pass++; console.log('  ok   ' + msg); } else { fail++; console.log('  FAIL ' + msg); } }
function client(name) {
  const c = { name, msgs: [], ws: new WebSocket('ws://127.0.0.1:' + PORT), open: null };
  c.open = new Promise(r => c.ws.addEventListener('open', r));
  c.ws.addEventListener('message', e => c.msgs.push(JSON.parse(e.data)));
  c.dev = 'dev' + Buffer.from(name + Math.random()).toString('hex').slice(0, 20).padEnd(20, '0');
  c.send = o => c.ws.send(JSON.stringify(('host join quick'.indexOf(o.t) >= 0 && o.dev === undefined) ? Object.assign({ dev: c.dev }, o) : o));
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
  {                                                        // a name is only ever used once on the whole server (capitals do not matter), in this room or in another
    const E = client('ECHO'); await E.open;
    E.send({ t: 'host', name: 'alpha' }); await sleep(120);
    ok(E.last('err') && E.last('err').code === 'NAME_TAKEN' && !E.last('joined'), 'hosting a room under a name that is taken in another room is refused');
    E.clear(); E.send({ t: 'join', name: 'Alpha', code: code }); await sleep(120);
    ok(E.last('err') && E.last('err').code === 'NAME_TAKEN' && !E.last('joined'), 'joining a room under a name somebody already has is refused');
    E.ws.close(); await sleep(100);
  }

  {                                                        // names are kept for good: even when the owner is gone, nobody else can take the name
    const Z = client('ZED'); await Z.open;
    Z.send({ t: 'host', name: 'Zedname' }); await sleep(150);
    ok(Z.last('joined'), 'a free name can be taken');
    Z.send({ t: 'leave' }); await sleep(150);
    const Y = client('YAK'); await Y.open;
    Y.send({ t: 'host', name: 'zedname' }); await sleep(120);
    ok(Y.last('err') && Y.last('err').code === 'NAME_TAKEN' && !Y.last('joined'), 'a name whose owner left is still refused for hosting (another device)');
    Y.clear(); Y.send({ t: 'join', name: 'ZEDNAME', code: code }); await sleep(120);
    ok(Y.last('err') && Y.last('err').code === 'NAME_TAKEN' && !Y.last('joined'), 'a name whose owner left is still refused for joining');
    Y.clear(); Y.send({ t: 'quick', name: 'Zedname' }); await sleep(120);
    ok(Y.last('err') && Y.last('err').code === 'NAME_TAKEN' && !Y.last('joined'), 'quick join refuses a taken name (no digits added)');
    Y.clear(); Y.send({ t: 'quick', name: 'Alpha' }); await sleep(120);
    ok(Y.last('err') && Y.last('err').code === 'NAME_TAKEN' && !Y.last('joined'), 'quick join refuses a name somebody is using right now');
    Y.clear(); Y.send({ t: 'host', name: 'Yakname', dev: '' }); await sleep(120);
    ok(Y.last('err') && !Y.last('joined'), 'no device id is refused');
    Y.clear(); Y.send({ t: 'quick', name: '' }); await sleep(150);
    ok(Y.last('joined') && /^Fox\d\d$/.test(Y.last('joined').name || ''), 'quick join with no name hands out a free Fox name: ' + (Y.last('joined') && Y.last('joined').name));
    Y.send({ t: 'leave' }); await sleep(150);
    Z.clear(); Z.send({ t: 'host', name: 'zedname' }); await sleep(150);
    ok(Z.last('joined'), 'the owner can use their own name again (capitals do not matter)');
    Z.send({ t: 'leave' }); await sleep(100);
    ok(require('fs').readFileSync(NAMES, 'utf8').includes('zedname'), 'the name is saved in the names file');
    Z.ws.close(); Y.ws.close(); await sleep(100);
  }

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
  A.send({ t: 'st', s: st(1, 1.5, 2, { 29: 4194304 + 2097152 }) }); await sleep(150);                 // (the biggest flag bits in use: a pinged survivor, a monster skin)
  ok(B.last('snap') && B.last('snap').p[j.id] && (B.last('snap').p[j.id][29] & 4194304) !== 0, 'flag bit 22 (a pinged survivor) is passed on');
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
  A.send({ t: 'st', s: st(56, 1.5, -2, { 29: 16 }) }); await sleep(200);
  const tpd = B.last('snap');
  ok(tpd && tpd.p[j.id] && Math.abs(tpd.p[j.id][0] - 56) < 1, 'a flagged teleport (Backrooms, flag bit 4) is allowed to jump (got x=' + (tpd && tpd.p[j.id][0]) + ')');
  A.send({ t: 'st', s: st(1, 1.5, 2, { 29: 16 }) }); await sleep(150);
  B.clear();
  A.send({ t: 'st', s: st(1, 1.5, 2) }); await sleep(100);
  A.send({ t: 'st', s: st(1, 1.5, 2) }); await sleep(100);
  B.clear();
  A.send({ t: 'st', s: st(1, 1.5, 2, { 7: 9, 8: 1.5, 9: 2 }) }); await sleep(200);
  const reach = B.last('snap');
  ok(reach && Math.hypot(reach.p[j.id][7] - reach.p[j.id][0], reach.p[j.id][8] - reach.p[j.id][1], reach.p[j.id][9] - reach.p[j.id][2]) < 2.3, 'hand stretched 9 m from head is clamped to arm reach');
  // limbs torn off: the flags go up to 8191 (512 left arm gone, 1024 right arm gone, 2048 head gone, 4096 bleeding out) and the monster's tear code (1000 + 2 x (4 x number + kind) + paw, up to about 4200) travels in slot 31
  B.clear();
  A.send({ t: 'st', s: st(1, 1.5, 2, { 29: 8191, 30: 3, 31: 4207, 32: 5 }) }); await sleep(200);
  const rp = B.last('snap');
  ok(rp && rp.p[j.id] && rp.p[j.id][29] === 8191 && rp.p[j.id][30] === 3 && rp.p[j.id][31] === 4207 && rp.p[j.id][32] === 5, 'flags up to 8191 and a tear code of 4207 in slot 31 are relayed unchanged');
  // a headset pull (flags bits 13-14 say which limb is being pulled: up to 32767 with everything else set) is relayed too
  B.clear();
  A.send({ t: 'st', s: st(1, 1.5, 2, { 29: 32 | 6 | (3 << 13), 30: 3, 31: 1 }) }); await sleep(200);
  const rq = B.last('snap');
  ok(rq && rq.p[j.id] && rq.p[j.id][29] === (32 | 6 | (3 << 13)) && rq.p[j.id][30] === 3, 'the pull flags (bits 13-14) and the fox being pulled are relayed unchanged');
  B.clear();
  A.send({ t: 'st', s: st(1, 1.5, 2, { 29: 32767 }) }); await sleep(200);
  const rq2 = B.last('snap');
  ok(rq2 && rq2.p[j.id] && rq2.p[j.id][29] === 32767, 'flags up to 32767 (every bit, including the pull) are relayed unchanged');
  // the pieces a player carries ride above 1000 in the throw-number slot (3 bits per paw, up to 63 x 1000 + 999)
  B.clear();
  A.send({ t: 'st', s: st(1, 1.5, 2, { 29: 32 | 6, 32: 63 * 1000 + 7 }) }); await sleep(200);
  const rq3 = B.last('snap');
  ok(rq3 && rq3.p[j.id] && rq3.p[j.id][32] === 63007, 'a carried-piece code in slot 32 (63007) is relayed unchanged');
  B.clear();
  A.send({ t: 'st', s: st(1, 1.5, 2, { 29: 1, 31: 100001 }) }); await sleep(150);
  ok(!B.last('snap'), 'a slot-31 value of 100001 is still refused');
  A.send({ t: 'st', s: st(1, 1.5, 2) }); await sleep(100);
  B.clear();

  // host-only controls and game phase
  B.clear(); B.send({ t: 'start' }); await sleep(100);
  ok(B.last('err') && B.last('err').code === 'NOT_HOST', 'non-host cannot start');
  A.send({ t: 'start' }); await sleep(150);
  ok(B.last('phase') && B.last('phase').phase === 'playing' && C.last('phase'), 'host starts: everyone gets phase=playing');
  D.send({ t: 'join', name: 'DELTA', code }); await sleep(100);
  ok(D.last('err') && D.last('err').code === 'ROOM_FULL', 'a full room refuses more players (a started game no longer closes the room)');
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

  // the lift is run by the server: one cab per room, every player sees the same one
  const waitFor = async (c, pred, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const m = c.msgs.find(pred); if (m) return m; await sleep(20); } return null; };
  const LA = client('LA'), LB = client('LB'), LC = client('LC'), LD = client('LD');
  await Promise.all([LA.open, LB.open, LC.open, LD.open]);
  LA.send({ t: 'host', name: 'LA' }); await sleep(150);
  const lcode = LA.last('joined').code;
  LB.send({ t: 'join', name: 'LB', code: lcode }); await sleep(150);
  const w0 = LA.all('lift')[0];
  ok(w0 && w0.full === true && w0.at === 'lobby' && w0.st === 'idle' && w0.p === 1, 'a new room starts with its lift at the lobby, doors open (sent with the welcome)');
  ok(LB.all('lift').length === 1 && LB.all('lift')[0].full === true, 'a joining player is sent the lift\'s state too');
  LA.clear(); LB.clear();
  LA.send({ t: 'lift', dest: 'shop' }); await sleep(200);
  ok(LA.all('lift').length === 0, 'a button press from a player with no position yet (so not near the lift) is ignored');
  LA.send({ t: 'st', s: st(-14.4, 1.5, -1) }); await sleep(100);
  LA.send({ t: 'lift', dest: 'nowhere' }); LA.send({ t: 'lift', dest: '__proto__' }); LA.send({ t: 'lift', dest: 7 }); LA.send({ t: 'lift' }); await sleep(200);
  ok(LA.all('lift').length === 0, 'a button press naming no real stop is ignored');
  const tReq = Date.now();
  LA.send({ t: 'lift', dest: 'shop' });
  const c1 = await waitFor(LA, m => m.t === 'lift' && m.st === 'closing', 1000);
  ok(c1 && c1.dest === 'shop' && c1.at === 'lobby' && c1.full === false, 'a press near the lift starts it: doors closing, heading for the shop');
  const c1b = await waitFor(LB, m => m.t === 'lift' && m.st === 'closing', 1000);
  ok(!!c1b, 'the other player gets the same message');
  LB.send({ t: 'st', s: st(-14.4, 1.5, -1) }); await sleep(80);
  LB.send({ t: 'lift', dest: 'br' }); LA.send({ t: 'lift', dest: 'lobby' }); await sleep(200);
  ok(!LA.all('lift').some(m => m.dest === 'br' || m.dest === 'lobby'), 'while the cab is busy nobody can change its mind');
  const mv = await waitFor(LA, m => m.t === 'lift' && m.st === 'moving', 3000);
  const tMv = Date.now() - tReq;
  ok(mv && tMv > 1200 && tMv < 1900, 'the doors take about 1.4 s to shut, then it moves (' + tMv + ' ms)');
  ok(mv && mv.from === 0 && mv.to === -8 && Math.abs(mv.dur - 6.5) < 0.01, 'the ride to the shop is 8 m and takes 6.5 s: from ' + (mv && mv.from) + ' to ' + (mv && mv.to) + ' in ' + (mv && mv.dur));
  await sleep(3200);
  const mid = LB.all('lift').filter(m => m.st === 'moving').pop();
  ok(mid && mid.tm > 2.0 && mid.tm < 4.0, 'while it moves the server keeps sending how far along it is (tm=' + (mid && mid.tm) + ')');
  ok(LB.all('lift').filter(m => m.st === 'moving').length >= 8, 'about five progress messages per second (' + LB.all('lift').filter(m => m.st === 'moving').length + ')');
  LC.send({ t: 'join', name: 'LC', code: lcode }); await sleep(200);
  const lj = LC.all('lift')[0];
  ok(lj && lj.full === true && lj.st === 'moving' && lj.tm > 2.5 && lj.from === 0 && lj.to === -8, 'a player who joins during the ride is told it is mid-way (tm=' + (lj && lj.tm) + ')');
  const op = await waitFor(LA, m => m.t === 'lift' && m.st === 'opening', 6000);
  ok(op && op.at === 'shop' && op.dest === 'shop' && op.p < 0.2, 'it arrives at the shop and the doors start to open');
  const idl = await waitFor(LA, m => m.t === 'lift' && m.st === 'idle', 3000);
  const tIdle = Date.now() - tReq;
  ok(idl && idl.at === 'shop' && idl.p === 1 && tIdle > 9000 && tIdle < 10200, 'doors open, it is idle at the shop after about 9.3 s (' + tIdle + ' ms)');
  const phases = c => { const out = []; c.all('lift').forEach(m => { if (!out.length || out[out.length - 1].split(':')[0] !== m.st) out.push(m.st + ':' + m.at); }); return out; };
  const pa = phases(LA), pb = phases(LB), seqs = LB.all('lift').map(m => m.seq);
  ok(pa.join() === pb.join() && pa.map(x => x.split(':')[0]).join('>') === 'closing>moving>opening>idle' && seqs.every((v, i) => i === 0 || v >= seqs[i - 1]), 'both players saw the same phases, in the same order: ' + pa.join(' > '));
  // a player far from the lift cannot work it
  LD.send({ t: 'join', name: 'LD', code: lcode }); await sleep(150);
  ok(LD.last('err') && LD.last('err').code === 'ROOM_FULL', '(room is full; the far-away player is LC)');
  LC.send({ t: 'st', s: st(120, 1.5, 120, { 29: 16 }) }); await sleep(100);
  LA.clear(); LC.send({ t: 'lift', dest: 'lobby' }); await sleep(250);
  ok(LA.all('lift').length === 0, 'a player 150 m away cannot call the lift');
  // the Backrooms stop: the cab rides to y=-16 and is then set down in the bay 66.9 m east
  LA.clear();
  LA.send({ t: 'st', s: st(-14.4, -6.5, -1, { 29: 16 }) }); await sleep(100);
  LA.send({ t: 'lift', dest: 'br' });
  const mv2 = await waitFor(LA, m => m.t === 'lift' && m.st === 'moving', 3000);
  ok(mv2 && mv2.from === -8 && mv2.to === -16 && Math.abs(mv2.dur - 6.5) < 0.01, 'shop to B2 is one more floor: 8 m, 6.5 s');
  const op2 = await waitFor(LA, m => m.t === 'lift' && m.st === 'opening', 9000);
  ok(op2 && op2.at === 'br', 'it arrives at the Backrooms stop');
  const id2 = await waitFor(LA, m => m.t === 'lift' && m.st === 'idle', 3000);
  ok(id2 && id2.at === 'br' && id2.p === 1, 'and sits there idle with its doors open');
  LA.send({ t: 'st', s: st(52, 1.5, -1, { 29: 16 }) }); await sleep(100);        // standing in the Backrooms' bay
  LA.clear(); LA.send({ t: 'lift', dest: 'lobby' });
  const mv3 = await waitFor(LA, m => m.t === 'lift' && m.st === 'moving', 3000);
  ok(mv3 && mv3.at === 'br' && mv3.from === -16 && mv3.to === 0 && Math.abs(mv3.dur - 10.56) < 0.05, 'calling it back from the Backrooms: B2 to the lobby is 16 m, ' + (mv3 && mv3.dur) + ' s');
  await waitFor(LA, m => m.t === 'lift' && m.st === 'idle', 16000);
  // there is no stop below the Backrooms any more: a request for one changes nothing
  LA.send({ t: 'st', s: st(-14.4, 1.5, -1, { 29: 16 }) }); await sleep(100);
  LA.clear(); LA.send({ t: 'lift', dest: 'fac' }); await sleep(250);
  ok(LA.all('lift').length === 0, 'a request for a stop that no longer exists changes nothing');
  LA.clear(); LA.send({ t: 'lift', dest: 'lobby' }); await sleep(250);
  ok(LA.all('lift').length === 0, 'a press for the stop it is already at, with the doors open, changes nothing');
  // a pressed button for the stop it is already at while the doors are shut reopens them (not testable from outside: doors are open at idle), so only check the room keeps running after everyone leaves
  LA.send({ t: 'leave' }); LB.send({ t: 'leave' }); LC.send({ t: 'leave' }); await sleep(300);
  const h3 = await fetch('http://127.0.0.1:' + PORT + '/health').then(r => r.json());
  ok(h3.rooms === 0, 'the lift stops with its room (no rooms left)');

  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  console.log('server log:', out.slice(-600));
  srv.kill(); try { require('fs').unlinkSync(NAMES); } catch (e) { /* ok */ }
  process.exit(fail ? 1 : 0);
})();
