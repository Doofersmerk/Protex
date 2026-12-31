'use strict';
// The web part: hands out the game's files (public/) with checks for changes, squeezed where that helps.
const fs = require('fs'), path = require('path'), zlib = require('zlib'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), PUB = path.join(ROOT, 'public');
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.jpg': 'image/jpeg', '.png': 'image/png', '.ogg': 'audio/ogg', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2', '.bin': 'application/octet-stream', '.tx': 'application/octet-stream' };
const EXTRA = { '/': 'public/index.html', '/index.html': 'public/index.html', '/manifest.webmanifest': 'manifest.webmanifest', '/updated': 'updated.html', '/sw.js': 'sw.js', '/privacy': 'privacy.html', '/support': 'support.html', '/icon-192.png': 'icon-192.png', '/icon-512.png': 'icon-512.png', '/icon-512-maskable.png': 'icon-512-maskable.png', '/.well-known/assetlinks.json': 'assetlinks.json' };
const files = new Map();
function find(url) { if (EXTRA[url]) return path.join(ROOT, EXTRA[url]); if (!/^\/[A-Za-z0-9_\-./]+$/.test(url) || url.includes('..')) return null; const f = path.join(PUB, url); return f.startsWith(PUB + path.sep) && TYPE[path.extname(f)] ? f : null; }
function load(f) {
  let st; try { st = fs.statSync(f); } catch (e) { return null; } if (!st.isFile()) return null; let c = files.get(f); if (c && c.m === st.mtimeMs) return c; const raw = fs.readFileSync(f), ext = path.extname(f); c = { m: st.mtimeMs, raw, type: TYPE[ext] || 'application/octet-stream', tag: '"' + crypto.createHash('sha1').update(raw).digest('hex').slice(0, 20) + '"', gz: null, br: null }; files.set(f, c);
  if (/\.(js|html|json|webmanifest|glb|bin)$/.test(f)) { c.gz = zlib.gzipSync(raw, { level: 6 }); zlib.brotliCompress(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 9, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: raw.length } }, (e, o) => { if (!e) c.br = o; }); } return c;
}
exports.serve = function (req, res) {
  let url; try { url = decodeURIComponent((req.url || '/').split('?')[0]); } catch (e) { url = '/?'; } if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); } const f = find(url), c = f && load(f); if (!c) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
  const h = { 'Content-Type': c.type, 'Cache-Control': 'no-cache', ETag: c.tag, Vary: 'Accept-Encoding', 'X-Content-Type-Options': 'nosniff' }; if (String(req.headers['if-none-match'] || '').includes(c.tag)) { res.writeHead(304, h); return res.end(); } const ae = String(req.headers['accept-encoding'] || ''); let b = c.raw; if (c.br && /\bbr\b/.test(ae)) { b = c.br; h['Content-Encoding'] = 'br'; } else if (c.gz && /\bgzip\b/.test(ae)) { b = c.gz; h['Content-Encoding'] = 'gzip'; } h['Content-Length'] = b.length; res.writeHead(200, h); res.end(req.method === 'HEAD' ? undefined : b);
};
