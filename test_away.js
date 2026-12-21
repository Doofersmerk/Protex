// A headset that is switched off (the game said its VR session ended) leaves the room at once; a normal dropped connection still keeps its seat
const { spawn } = require('child_process');
const PORT = 18082, os = require('os'), path = require('path'), fs = require('fs');
const NAMES = path.join(os.tmpdir(), 'protex_away_' + process.pid + '.json');
const srv = spawn(process.execPath, ['server.js'], { env: Object.assign({}, process.env, { PORT: String(PORT), NAMES_FILE: NAMES }), cwd: __dirname });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0; const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + m); };
function client(n) { const c = { msgs: [], ws: new WebSocket('ws://127.0.0.1:' + PORT), dev: 'dev' + Buffer.from(n + Math.random()).toString('hex').slice(0, 20).padEnd(20, '0') }; c.open = new Promise(r => c.ws.addEventListener('open', r)); c.ws.addEventListener('message', e => c.msgs.push(JSON.parse(e.data))); c.send = o => c.ws.send(JSON.stringify(('host join'.indexOf(o.t) >= 0) ? Object.assign({ dev: c.dev }, o) : o)); c.last = t => { for (let i = c.msgs.length - 1; i >= 0; i--) if (c.msgs[i].t === t) return c.msgs[i]; return null; }; return c; }
const st = (flags) => { const a = new Array(33).fill(0); a[1] = 1.6; a[6] = 1; a[13] = 1; a[20] = 1; a[29] = flags; return a; };
(async () => {
  await sleep(700);
  const A = client('a'), B = client('b'), C = client('c'); await Promise.all([A.open, B.open, C.open]);
  A.send({ t: 'host', name: 'Aaa' }); await sleep(200); const code = A.last('joined').code;
  B.send({ t: 'join', name: 'Bbb', code }); C.send({ t: 'join', name: 'Ccc', code }); await sleep(300);
  const n = () => A.last('room').players.length;
  ok(n() === 3, 'three players');
  B.send({ t: 'st', s: st(0) }); C.send({ t: 'st', s: st(0) }); await sleep(150);
  C.ws.close(); await sleep(300);                                  // a plain dropped connection: the seat is held
  ok(n() === 3 && A.last('room').players.find(p => p.name === 'Ccc').online === false, 'a dropped connection keeps its seat for a while');
  B.send({ t: 'st', s: st(8) }); await sleep(150); B.ws.close(); await sleep(300);   // the game says the headset session ended, then the socket goes
  ok(n() === 2 && !A.last('room').players.some(p => p.name === 'Bbb'), 'a headset that was switched off leaves the room at once');
  console.log('\n' + pass + ' passed, ' + fail + ' failed'); srv.kill(); try { fs.unlinkSync(NAMES); } catch (e) { } process.exit(fail ? 1 : 0);
})();
