'use strict';
/*
 * Hollow Reality: the server. No dependencies (Node 18+).
 *   server/web.js     the game's files
 *   server/ws.js      WebSocket
 *   server/social.js  people, friends, open worlds, and the wire between players
 *   server/smp.js     the SMP: worlds that live on this server (rules: server/realm.cjs, built from src/server/realm.js)
 *   server/made.js    what people have built and sent out: the list, ratings, reports (rules: server/making.cjs, built from src/server/making.js)
 *   server/handover.js with an update the old server gives the SMP to the new one (HANDOVER_KEY)
 * DATA_DIR (default /var/data if a disk hangs there, else ./data): where the SMP worlds and the list of people are kept. Without a disk that stays, both are gone with every update, unless HANDOVER_KEY is set; and even then when the machine dies by itself
 * PORT (default 8080), HOST (default 0.0.0.0)
 */
const http = require('http'), web = require('./server/web.js'), ws = require('./server/ws.js'), hand = require('./server/handover.js'); let social = null, smp = null, made = null;      // these two read what is kept as soon as they are loaded: only after the server before this one has been asked
const crypto = require('crypto'), fs = require('fs'), path = require('path'); let BUILD = ''; try { BUILD = crypto.createHash('sha1').update(fs.readFileSync(path.join(__dirname, 'public/game.js'))).update(fs.readFileSync(path.join(__dirname, 'public/worker.js'))).digest('hex').slice(0, 12); } catch (e) { /* not built */ }
const PORT = +process.env.PORT || 8080, BIND = process.env.HOST || '0.0.0.0', BOOT = Date.now().toString(36); let played = 0;        // when a headset last asked how things are: whoever plays alone does so every half minute
const server = http.createServer((req, res) => { if ((req.url || '').split('?')[0] === '/health') { if (req.headers['sec-fetch-dest']) played = Date.now(); res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); return res.end(JSON.stringify({ ok: true, build: BUILD, boot: BOOT, uptime: Math.round(process.uptime()), hand: hand.on, ...(hand.soon() ? { soon: hand.soon() } : {}), ...social.stats() })); } if (hand.give(req, res, { busy: () => Math.max(conns.size, Date.now() - played < 75000 ? 1 : 0), save: async () => { await smp.write(); social.keep(); made.keep(); }, freeze: async () => { await smp.stop(); social.keep(); made.keep(); }, away: () => { for (const c of conns) c.close(1012); } })) return; if (made && made.serve(req, res, hand.moved())) return; web.serve(req, res); });
const conns = new Set(); server.on('upgrade', (req, socket) => { if ((req.url || '').split('?')[0] !== '/ws' || conns.size > 1200 || hand.moved()) { socket.destroy(); return; } ws.upgrade(req, socket, c => { conns.add(c); c.s.on('close', () => conns.delete(c)); social.open(c); }); }); setInterval(() => social && social.beat(conns), 15000);
// told to stop, as with every update: first everything that is going on in the SMP worlds is written down
let ending = false; const end = async (why, code) => { if (ending) return; ending = true; console.log('Stopping: ' + why); if (!smp) process.exit(code); try { await smp.stop(); } catch (e) { console.error(e); } try { social.keep(); made && made.keep(); } catch (e) { console.error(e); } for (const c of conns) c.close(1012); server.close(); setTimeout(() => process.exit(code), 300); };
process.on('SIGTERM', () => end('SIGTERM', 0)); process.on('SIGINT', () => end('SIGINT', 0)); process.on('uncaughtException', e => { console.error('CRASH', e); try { smp && smp.panic(); } catch (x) { console.error(x); } process.exit(1); }); process.on('unhandledRejection', e => console.error('REJECTED', e));
hand.take().catch(e => { console.error('Handover', e); }).then(() => { if (ending) return; social = require('./server/social.js'); smp = require('./server/smp.js'); made = require('./server/made.js'); server.listen(PORT, BIND, () => { console.log('Hollow Reality on http://' + BIND + ':' + PORT); web.warm(); }); });
