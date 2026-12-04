// Voting hall: queue, 12 s map timer, 8 s mode timer, map winner, mode vote, 1 MONSTER needing two players, round and its end.
// Run: node test_vote.js   (the server is started with VOTE_SCALE=0.1, so every timer is a tenth of its real length)
const { spawn } = require('child_process');
const PORT = 18081;
const srv = spawn(process.execPath, ['server.js'], { env: Object.assign({}, process.env, { PORT: String(PORT), MAX_PLAYERS: '4', VOTE_SCALE: '0.1' }), cwd: __dirname });
let out = ''; srv.stdout.on('data', d => out += d); srv.stderr.on('data', d => out += d);
const sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0;
function ok(c, msg) { if (c) { pass++; console.log('  ok   ' + msg); } else { fail++; console.log('  FAIL ' + msg); } }
function client(name) {
  const c = { name, msgs: [], ws: new WebSocket('ws://127.0.0.1:' + PORT), open: null, pos: [0, 1.2, 5], flags: 0 };
  c.open = new Promise(r => c.ws.addEventListener('open', r));
  c.ws.addEventListener('message', e => c.msgs.push(JSON.parse(e.data)));
  c.send = o => c.ws.send(JSON.stringify(o));
  c.last = t => { for (let i = c.msgs.length - 1; i >= 0; i--) if (c.msgs[i].t === t) return c.msgs[i]; return null; };
  c.all = t => c.msgs.filter(m => m.t === t);
  c.clear = () => { c.msgs.length = 0; };
  c.at = (x, y, z, f) => { c.pos = [x, y, z]; c.flags = f || 0; c.pose(); };
  c.pose = () => { const a = new Array(33).fill(0); a[0] = c.pos[0]; a[1] = c.pos[1]; a[2] = c.pos[2]; a[6] = 1; a[13] = 1; a[20] = 1; a[7] = c.pos[0] - 0.3; a[8] = c.pos[1] - 0.3; a[9] = c.pos[2] - 0.3; a[14] = c.pos[0] + 0.3; a[15] = c.pos[1] - 0.3; a[16] = c.pos[2] - 0.3; a[29] = c.flags | 16; c.send({ t: 'st', s: a }); };
  return c;
}
(async () => {
  await sleep(600);
  const A = client('ALPHA'), B = client('BRAVO'), C = client('CHARLIE');
  await Promise.all([A.open, B.open, C.open]);
  A.send({ t: 'host', name: 'ALPHA' }); await sleep(150);
  const code = A.last('joined').code, ida = A.last('joined').id;
  B.send({ t: 'join', name: 'BRAVO', code }); C.send({ t: 'join', name: 'CHARLIE', code }); await sleep(200);
  const idb = B.last('joined').id, idc = C.last('joined').id;
  ok(A.last('vote') && A.last('vote').ph === 'map', 'a joiner gets the vote state (phase map)');
  A.at(0, 1.2, 5); B.at(0, 1.2, 6); C.at(2, 1.2, 5); await sleep(400);
  ok(A.last('vote').q.length === 0, 'nobody in the lobby: queue is empty');
  // an empty hall has no vote going: whatever is cast then is dropped
  A.send({ t: 'vote', k: 'map', v: 'br' }); await sleep(300);
  ok(!A.last('vote').v[ida], 'a vote while nobody is in the hall is dropped (the vote starts over)');
  // A walks in, then B: queue order
  A.at(0, 1.2, -15); await sleep(400);
  B.at(1, 1.2, -16); await sleep(400);
  ok(JSON.stringify(A.last('vote').q) === JSON.stringify([ida, idb]), 'queue lists players in the order they walked in');
  ok(A.last('vote').can === true, '1 MONSTER is available with two in the hall');
  C.at(-2, 1.2, -14); await sleep(400);
  // mode vote before map vote is refused
  A.send({ t: 'vote', k: 'mode', v: 'kill' }); await sleep(300);
  ok(!A.last('vote').v[ida] || !A.last('vote').v[ida][1], 'mode votes are refused during the map vote');
  ok(A.last('vote').rem === 0, 'no timer until somebody votes');
  A.send({ t: 'vote', k: 'map', v: 'fac' }); await sleep(300);
  let v = A.last('vote');
  ok(v.rem > 0 && v.rem <= 12000, 'first vote starts the 12 s timer (' + v.rem + ' ms)');
  B.send({ t: 'vote', k: 'map', v: 'pool' }); await sleep(100);
  B.send({ t: 'vote', k: 'map', v: 'fac' }); await sleep(300);
  v = B.last('vote');
  ok(v.v[ida][0] === 'fac' && v.v[idb][0] === 'fac', 'both votes are counted');
  // C walks out again: leaving removes the vote
  C.send({ t: 'vote', k: 'map', v: 'br' }); await sleep(300);
  ok(C.last('vote').v[idc][0] === 'br', 'third player votes');
  C.at(2, 1.2, 5); await sleep(450);
  ok(A.last('vote').v[idc] && A.last('vote').v[idc][0] === 'br', 'a player who walks out of the hall keeps their vote (everybody in the game votes, in the hall or not)');
  await sleep(2000);
  v = A.last('vote');
  ok(v.ph === 'mode' && v.mapWin === 'fac', 'after the timer the most-voted map wins (' + v.ph + ' ' + v.mapWin + ')');
  // modes
  A.send({ t: 'vote', k: 'mode', v: 'mon' }); await sleep(300);
  v = A.last('vote');
  ok(v.rem > 0 && v.rem <= 8000, 'the first mode vote starts its own 8 s timer (' + v.rem + ' ms)');
  B.send({ t: 'vote', k: 'mode', v: 'mon' }); await sleep(2300);
  v = A.last('vote');
  ok(v.ph === 'round' && v.modeWin === 'mon', 'mode picked by the timer: 1 MONSTER, and the round starts at once, no countdown (' + v.ph + ' ' + v.modeWin + ')');
  await sleep(1000);
  const r = A.last('round');
  ok(r && r.map === 'fac' && r.mode === 'mon' && r.ids.length === 2 && (r.mon === ida || r.mon === idb), 'round starts with the map, the mode and one monster chosen among the queue');
  ok(B.last('round') && !C.last('round') === false, 'everybody gets the round message');
  // the round: foxes all dead -> monster wins
  const mon = r.mon === ida ? A : B, fox = r.mon === ida ? B : A;
  mon.at(150, 0, 0, 32); fox.at(150, 0, 3); await sleep(800);
  ok(!A.last('roundend'), 'round keeps going while the fox lives');
  fox.at(150, 0.1, 3, 128); await sleep(1500);
  const e = A.last('roundend');
  ok(e && e.why === 'monster' && e.who === r.mon, 'monster wins when every fox is dead (' + (e && e.why) + ')');
  ok(A.last('vote').ph === 'map', 'after the round the vote starts over');
  // everybody IN THE GAME picks the same: the vote moves on at once (the real timers here are 1.2 s and 0.8 s). C stands in the lobby and votes from there.
  A.at(0, 1.2, -15); B.at(1, 1.2, -16); C.at(2, 1.2, 5); await sleep(500);
  ok(A.last('vote').ph === 'map' && A.last('vote').q.length === 2, 'two in the hall, one in the lobby: a fresh map vote');
  A.send({ t: 'vote', k: 'map', v: 'br' }); await sleep(150);
  ok(A.last('vote').ph === 'map', 'one of three has voted: the vote waits');
  B.send({ t: 'vote', k: 'map', v: 'br' }); await sleep(150);
  ok(A.last('vote').ph === 'map', 'both in the hall agree but the one in the lobby has not voted: it waits');
  C.send({ t: 'vote', k: 'map', v: 'br' }); await sleep(150);
  ok(A.last('vote').ph === 'mode' && A.last('vote').mapWin === 'br', 'the player in the lobby votes too: all three agree, the mode vote opens at once');
  A.send({ t: 'vote', k: 'mode', v: 'kill' }); B.send({ t: 'vote', k: 'mode', v: 'mon' }); C.send({ t: 'vote', k: 'mode', v: 'kill' }); await sleep(250);
  ok(A.last('vote').ph === 'mode', 'different modes: the vote waits for the timer');
  B.send({ t: 'vote', k: 'mode', v: 'kill' }); await sleep(350);
  ok(A.last('vote').ph === 'round' && A.last('round') && A.last('round').mode === 'kill' && A.last('round').ids.length === 2, 'all three pick the same mode: the round starts at once, for the two in the hall');
  A.at(56, 0, -1); await sleep(300); A.send({ t: 'npcdone' }); await sleep(400);
  ok(A.last('vote').ph === 'map', 'round over: the vote starts again');
  // solo: 1 MONSTER cannot win with one player
  A.at(0, 1.2, -15); B.at(0, 1.2, 5); await sleep(500);
  ok(A.last('vote').can === false, '1 MONSTER is not available with one player in the hall');
  A.send({ t: 'vote', k: 'map', v: 'br' }); await sleep(300);
  ok(A.last('vote').ph === 'map', 'alone in the hall, but the other two in the game have not voted: it waits');
  B.send({ t: 'vote', k: 'map', v: 'br' }); C.send({ t: 'vote', k: 'map', v: 'br' }); await sleep(300);
  ok(A.last('vote').ph === 'mode', 'everybody in the game has voted: the mode vote opens at once');
  A.send({ t: 'vote', k: 'mode', v: 'mon' }); await sleep(300);
  v = A.last('vote');
  ok(!v.v[ida] || !v.v[ida][1], 'a vote for 1 MONSTER is refused with one player');
  A.send({ t: 'vote', k: 'mode', v: 'kill' }); B.send({ t: 'vote', k: 'mode', v: 'kill' }); C.send({ t: 'vote', k: 'mode', v: 'kill' }); await sleep(500);
  const r2 = A.last('round');
  ok(r2 && r2.mode === 'kill' && r2.map === 'br' && r2.ids.length === 1 && r2.mon === 0, 'KILL THE NPCS round starts (' + JSON.stringify(r2) + ')');
  A.at(56, 0, -1); await sleep(300);
  A.send({ t: 'npcdone' }); await sleep(300);
  ok(A.last('roundend') && A.last('roundend').why === 'npcs' && A.last('roundend').who === ida, 'first player to clear the NPCs ends the round');
  // ---- dying in a round: the client sends 'out' 5 s after a death (it is back in the lobby), and the server counts that player as out
  async function startRound(mode) {
    A.at(0, 1.2, -15); B.at(1, 1.2, -16); C.at(2, 1.2, 5); await sleep(500);
    for (const c of [A, B, C]) c.send({ t: 'vote', k: 'map', v: 'br' }); await sleep(250);
    for (const c of [A, B, C]) c.send({ t: 'vote', k: 'mode', v: mode }); await sleep(450);
    const rd = A.last('round'); A.clear();                  // (forget the old messages: the checks below look for a fresh 'roundend')
    return rd;
  }
  let rr = await startRound('mon');
  ok(rr && rr.mode === 'mon' && rr.ids.length === 2, 'a 1 MONSTER round with two players starts');
  const mon2 = rr.mon === ida ? A : B, fox2 = rr.mon === ida ? B : A;
  mon2.at(150, 0, 0, 32); fox2.at(150, 0, 3, 0); await sleep(6200);
  ok(!A.last('roundend'), 'the fox is alive: the round goes on');
  fox2.send({ t: 'out' }); await sleep(600);
  ok(A.last('roundend') && A.last('roundend').why === 'monster' && A.last('roundend').who === rr.mon, 'the fox died and went back to the lobby (its flags are normal again): the monster still wins');
  rr = await startRound('kill');
  ok(rr && rr.mode === 'kill' && rr.ids.length === 2, 'a KILL THE NPCS round with two players starts');
  A.at(56, 0, -1); B.at(56, 0, -3); await sleep(300);
  A.send({ t: 'out' }); await sleep(600);
  ok(!A.last('roundend'), 'one player went back to the lobby: the other one keeps playing');
  C.send({ t: 'out' }); await sleep(400);
  ok(!A.last('roundend'), 'somebody who is not in the round cannot knock it out');
  B.send({ t: 'out' }); await sleep(600);
  ok(A.last('roundend') && A.last('roundend').why === 'allout', 'everybody in the round is out: it ends (' + (A.last('roundend') && A.last('roundend').why) + ')');
  // the 1 MONSTER time limit is 3 minutes (180 s; here x0.1 = 18 s)
  rr = await startRound('mon');
  ok(rr && rr.mode === 'mon', 'another 1 MONSTER round starts');
  const t0 = Date.now(), mon3 = rr.mon === ida ? A : B, fox3 = rr.mon === ida ? B : A;
  mon3.at(150, 0, 0, 32); fox3.at(150, 0, 3, 0);
  await sleep(15500);
  ok(!A.last('roundend'), 'still running after 15 s (the cap is 18 s here)');
  await sleep(4000);
  const te = A.last('roundend');
  ok(te && te.why === 'time' && te.who === 'foxes' && Date.now() - t0 < 20500, 'time is up after 3 minutes (18 s scaled): the foxes win (' + (te && te.why) + ')');
  // ---- the monster is chosen in turns: p1, p2, p3, p1, ... (everybody stands in the hall here)
  const mons = [];
  for (let i = 0; i < 4; i++) {
    A.at(0, 1.2, -15, 0); B.at(1, 1.2, -16, 0); C.at(2, 1.2, -15.5, 0); await sleep(500);
    for (const c of [A, B, C]) c.send({ t: 'vote', k: 'map', v: 'br' }); await sleep(250);
    for (const c of [A, B, C]) c.send({ t: 'vote', k: 'mode', v: 'mon' }); await sleep(450);
    const rd = A.last('round'); A.clear();
    mons.push(rd && rd.mon);
    if (!rd || rd.mode !== 'mon') break;
    const byId = { [ida]: A, [idb]: B, [idc]: C };
    for (const id of [ida, idb, idc]) if (id !== rd.mon) byId[id].at(byId[id].pos[0], byId[id].pos[1], byId[id].pos[2], 128);   // the foxes die: the round ends
    await sleep(1400);
    for (const c of [A, B, C]) c.at(c.pos[0], c.pos[1], c.pos[2], 0);
  }
  const ord = [ida, idb, idc].sort((a, b) => a - b);
  ok(mons.length === 4 && mons.every((m, i) => m === ord[(ord.indexOf(mons[0]) + i) % 3]) && new Set(mons.slice(0, 3)).size === 3, 'the monster goes round in turns: ' + mons.join(', ') + ' (players ' + ord.join(', ') + ')');
  // ---- the SHAPESHIFTER mode (the middle plinth): needs two players, a monster chosen like in 1 MONSTER, 3 minutes, the foxes win if any is alive
  A.at(0, 1.2, -15, 0); B.at(1, 1.2, -16, 0); C.at(2, 1.2, 5, 0); await sleep(500);
  for (const c of [A, B, C]) c.send({ t: 'vote', k: 'map', v: 'br' }); await sleep(250);
  for (const c of [A, B, C]) c.send({ t: 'vote', k: 'mode', v: 'shape' }); await sleep(450);
  const sh = A.last('round'); A.clear();
  ok(sh && sh.mode === 'shape' && sh.ids.length === 2 && (sh.mon === ida || sh.mon === idb), 'a SHAPESHIFTER round starts with two players in the hall and one of them is the shapeshifter');
  const shM = sh.mon === ida ? A : B, shF = sh.mon === ida ? B : A;
  shM.at(150, 0, 0, 0); shF.at(150, 0, 3, 0); await sleep(6200);
  ok(!A.last('roundend'), 'the fox is alive: the round goes on');
  shF.send({ t: 'out' }); await sleep(600);
  ok(A.last('roundend') && A.last('roundend').why === 'monster' && A.last('roundend').who === sh.mon && A.last('roundend').mode === 'shape', 'every fox is dead: the shapeshifter wins');
  A.at(0, 1.2, -15, 0); B.at(1, 1.2, 5, 0); C.at(2, 1.2, 5, 0); await sleep(500);
  for (const c of [A, B, C]) c.send({ t: 'vote', k: 'map', v: 'br' }); await sleep(250);
  for (const c of [A, B, C]) c.send({ t: 'vote', k: 'mode', v: 'shape' }); await sleep(450);
  const sh1 = A.last('round'); A.clear();
  ok(!sh1 || sh1.mode === 'kill', 'one player alone in the hall: the SHAPESHIFTER vote is refused (it becomes KILL THE NPCS)');
  A.send({ t: 'out' }); B.send({ t: 'out' }); C.send({ t: 'out' }); await sleep(900); A.clear();
  A.at(0, 1.2, -15, 0); B.at(1, 1.2, -16, 0); C.at(2, 1.2, 5, 0); await sleep(500);
  for (const c of [A, B, C]) c.send({ t: 'vote', k: 'map', v: 'br' }); await sleep(250);
  for (const c of [A, B, C]) c.send({ t: 'vote', k: 'mode', v: 'shape' }); await sleep(450);
  const sh2 = A.last('round'); A.clear();
  ok(sh2 && sh2.mode === 'shape', 'another SHAPESHIFTER round starts');
  const t1 = Date.now();
  A.at(150, 0, 0, 0); B.at(150, 0, 3, 0); await sleep(15500);
  ok(!A.last('roundend'), 'still running after 15 s (the cap is 18 s here)');
  await sleep(4000);
  const se = A.last('roundend');
  ok(se && se.why === 'time' && se.who === 'foxes' && se.mode === 'shape' && Date.now() - t1 < 20500, 'time is up after 3 minutes (18 s scaled): the foxes win (' + (se && se.why) + ')');
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  srv.kill(); process.exit(fail ? 1 : 0);
})();
