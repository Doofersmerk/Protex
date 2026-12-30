'use strict';
/*
 * Hollow Reality: the server. No dependencies (Node 18+).
 *   server/web.js   the game's files
 * PORT (default 8080), HOST (default 0.0.0.0)
 */
const http = require('http'), web = require('./server/web.js');
const crypto = require('crypto'), fs = require('fs'), path = require('path'); let BUILD = ''; try { BUILD = crypto.createHash('sha1').update(fs.readFileSync(path.join(__dirname, 'public/game.js'))).update(fs.readFileSync(path.join(__dirname, 'public/worker.js'))).digest('hex').slice(0, 12); } catch (e) { /* not built */ }
const PORT = +process.env.PORT || 8080, BIND = process.env.HOST || '0.0.0.0', BOOT = Date.now().toString(36);
const server = http.createServer((req, res) => { if ((req.url || '').split('?')[0] === '/health') { res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); return res.end(JSON.stringify({ ok: true, build: BUILD, boot: BOOT, uptime: Math.round(process.uptime()) })); } web.serve(req, res); });
server.listen(PORT, BIND, () => console.log('Hollow Reality on http://' + BIND + ':' + PORT));
