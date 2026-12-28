// the server's side of Null Station's washroom: node test_bath.js
const { spawn } = require('child_process'); const path = require('path'), fs = require('fs'), os = require('os'); const PORT = 18098;
const F = n => path.join(os.tmpdir(), 'protex_ba_' + n + '_' + process.pid + '.json'), files = { NAMES_FILE: F('names'), BANS_FILE: F('bans'), REPORTS_FILE: F('reports'), MODS_FILE: F('mods') };
const open = () => new Promise(r => { const w = new WebSocket('ws://127.0.0.1:' + PORT), o = { got: [], send: m => w.send(JSON.stringify(m)), close: () => w.close() }; w.addEventListener('message', e => o.got.push(JSON.parse(e.data))); w.addEventListener('open', () => r(o)); });
const wait = ms => new Promise(r => setTimeout(r, ms)); let ok = 0, bad = 0; const T = (n, c, x) => { c ? ok++ : bad++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' ' + JSON.stringify(x))); };
const ops = w => w.got.filter(m => m.t === 'dr' && m.o).reduce((a, m) => a.concat(m.o), []);
(async () => {
  const srv = spawn(process.execPath, [path.join(__dirname, 'server.js')], { env: Object.assign({}, process.env, { PORT: String(PORT) }, files), stdio: 'ignore', cwd: __dirname }); await wait(1200);
  try {
    const u = Date.now() % 1e6, dev = c => ('devbath' + c + u + '00000000000000000000').slice(0, 20), A = await open(), B = await open(); A.send({ t: 'host', name: 'Ba' + u, dev: dev('a') }); await wait(300); const code = A.got.find(m => m.t === 'joined').code; B.send({ t: 'join', name: 'Bb' + u, code: code, dev: dev('b') }); await wait(300);
    A.send({ t: 'dr', o: [['d', 1, 0.8, 2.5, 0, 0], ['f', 2], ['l', 0, 1.8, 0], ['t', 1, 1]] }); await wait(150); let o = ops(B); T('a door, a flush, a lid and a tap reach the others', o.length === 4 && o[0][2] === 0.8 && o[0][3] === 2.5, o); T('not the one who said it', ops(A).length === 0);
    B.got.length = 0; A.send({ t: 'dr', o: [['d', 7, 0, 0, 0, 0], ['d', 1, 99, 0, 0, 0], ['d', 1, 'x', 0, 0, 0], ['t', 4, 1], ['z', 1], 5, null] }); await wait(150); T('nonsense is dropped', ops(B).length === 0, ops(B));
    A.send({ t: 'dr', o: [['d', 3, 0, 0, 1, 2]] }); await wait(100); B.send({ t: 'dr', o: [['d', 3, 0, 0, 1, 3]] }); await wait(150); o = ops(A); T('the third blow breaks the bolt', o.length === 1 && o[0][4] === 0 && o[0][5] === 3, o); B.got.length = 0; A.send({ t: 'dr', o: [['d', 3, 0, 0, 1, 0], ['d', 4, 0, 0, 1, 0]] }); await wait(150); o = ops(B); T('and it stays broken', o[0][4] === 0 && o[0][5] === 3 && o[1][4] === 1, o);
    const C = await open(); C.send({ t: 'join', name: 'Bc' + u, code: code, dev: dev('c') }); await wait(300); const all = C.got.find(m => m.t === 'dr' && m.all); T('whoever comes later is told how it all stands', all && all.all.d[4][2] === 1 && all.all.d[3][3] === 3 && all.all.l[0] === 1.8, all); A.close(); B.close(); C.close();
  } finally { srv.kill(); for (const k in files) { try { fs.unlinkSync(files[k]); } catch (e) { /* not there */ } } } console.log(ok + ' passed, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('CRASH', e); process.exit(2); });
