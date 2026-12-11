// A device that comes back under its own name (the page was left, or the connection dropped and its seat is still held) gets in; any other device is still refused.  Run: node test_rejoin.js
const { spawn } = require('child_process');
const PORT = 18081, NAMES = require('path').join(require('os').tmpdir(), 'protex_rejoin_' + process.pid + '.json');
try { require('fs').unlinkSync(NAMES); } catch (e) { /* none yet */ }
const srv = spawn(process.execPath, ['server.js'], { env: Object.assign({}, process.env, { PORT: String(PORT), NAMES_FILE: NAMES }), cwd: __dirname, stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0; const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } };
function client(dev) {
  const c = { msgs: [], ws: new WebSocket('ws://127.0.0.1:' + PORT), dev: dev };
  c.open = new Promise(r => c.ws.addEventListener('open', r)); c.closed = false; c.ws.addEventListener('close', () => { c.closed = true; });
  c.ws.addEventListener('message', e => c.msgs.push(JSON.parse(e.data)));
  c.send = o => c.ws.send(JSON.stringify(Object.assign({ dev: c.dev }, o)));
  c.last = t => { for (let i = c.msgs.length - 1; i >= 0; i--) if (c.msgs[i].t === t) return c.msgs[i]; return null; };
  return c;
}
const DEVA = 'aaaaaaaaaaaaaaaaaaaaaaaa', DEVB = 'bbbbbbbbbbbbbbbbbbbbbbbb';
(async () => {
  await sleep(700);
  // 1. connection dropped, seat still held
  let a = client(DEVA); await a.open; a.send({ t: 'host', name: 'Tester' }); await sleep(150); ok(a.last('joined'), 'first join');
  a.ws.close(); await sleep(150);
  let a2 = client(DEVA); await a2.open; a2.send({ t: 'host', name: 'Tester' }); await sleep(150);
  ok(a2.last('joined') && !a2.last('err'), 'same device gets its name back after a drop: ' + JSON.stringify(a2.last('err')));
  // 2. old page still connected
  let a3 = client(DEVA); await a3.open; a3.send({ t: 'quick', name: 'Tester' }); await sleep(150);
  ok(a3.last('joined') && !a3.last('err'), 'same device on a second page takes the name (quick join)');
  await sleep(100); ok(a2.closed, 'the old page was disconnected');
  // 3. another device
  let b = client(DEVB); await b.open; b.send({ t: 'host', name: 'Tester' }); await sleep(150);
  ok(b.last('err') && /belongs to somebody else/.test(b.last('err').msg) && !b.last('joined'), 'another device is still refused');
  // 4. join a room that has other people: the old seat is replaced, not doubled
  b.send({ t: 'host', name: 'Other' }); await sleep(150); const code = b.last('joined') && b.last('joined').code; ok(code, 'second device hosts a room');
  let a4 = client(DEVA); await a4.open; a4.send({ t: 'join', name: 'Tester', code: code }); await sleep(150);
  ok(a4.last('joined') && a4.last('room').players.filter(p => p.name === 'Tester').length === 1, 'join by code works and the name is in the room once');
  // 5. rejoining the room whose only player was the old seat: that room is gone, so it says so instead of leaving a ghost room
  let c = client('cccccccccccccccccccccccc'); await c.open; c.send({ t: 'host', name: 'Solo' }); await sleep(150); const solo = c.last('joined').code; c.ws.close(); await sleep(150);
  let c2 = client('cccccccccccccccccccccccc'); await c2.open; c2.send({ t: 'join', name: 'Solo', code: solo }); await sleep(150);
  ok(c2.last('err') && c2.last('err').code === 'ROOM_NOT_FOUND' && !c2.last('joined'), 'a room that only held the old seat is closed: ' + JSON.stringify(c2.last('err')));
  const health = await fetch('http://127.0.0.1:' + PORT + '/health').then(r => r.json()); ok(health.ok, 'server still fine');
  srv.kill(); try { require('fs').unlinkSync(NAMES); } catch (e) { /* ignore */ }
  console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
