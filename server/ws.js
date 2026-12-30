'use strict';
// WebSocket (RFC 6455) on a plain socket: text for messages, binary for poses, voices and worlds.
const crypto = require('crypto'); const MAX = 1 << 19;
class Conn {
  constructor(socket) { this.s = socket; this.parts = []; this.have = 0; this.frag = null; this.alive = true; this.seen = Date.now(); this.credit = 200; this.at = Date.now(); this.onText = this.onBin = this.onClose = null; socket.setNoDelay(true); socket.on('data', d => this.feed(d)); socket.on('close', () => this.dead()); socket.on('error', () => this.dead()); }
  dead() { if (!this.alive) return; this.alive = false; if (this.onClose) this.onClose(); }
  feed(d) {
    this.seen = Date.now(); this.buf = this.buf && this.buf.length ? Buffer.concat([this.buf, d]) : d; if (this.buf.length > MAX * 3) return this.close(1009);
    for (;;) {
      const b = this.buf; if (b.length < 2 || !this.alive) return; const fin = b[0] & 128, op = b[0] & 15; let len = b[1] & 127, o = 2; if (!(b[1] & 128)) return this.close(1002); if (len === 126) { if (b.length < 4) return; len = b.readUInt16BE(2); o = 4; } else if (len === 127) { if (b.length < 10) return; if (b.readUInt32BE(2)) return this.close(1009); len = b.readUInt32BE(6); o = 10; } if (len > MAX) return this.close(1009); if (b.length < o + 4 + len) return;
      const k = b.subarray(o, o + 4), p = Buffer.allocUnsafe(len); for (let i = 0; i < len; i++) p[i] = b[o + 4 + i] ^ k[i & 3]; this.buf = b.subarray(o + 4 + len); if (op === 8) return this.close(1000); if (op === 9) { this.raw(10, p); continue; } if (op === 10) continue; if (op === 1 || op === 2) this.frag = { op, l: [p], n: len }; else if (op === 0 && this.frag) { this.frag.l.push(p); this.frag.n += len; if (this.frag.n > MAX) return this.close(1009); } else continue;
      if (fin) { const f = this.frag; this.frag = null; const m = f.l.length > 1 ? Buffer.concat(f.l) : f.l[0]; if (f.op === 1) this.onText && this.onText(m.toString('utf8')); else this.onBin && this.onBin(m); }
    }
  }
  raw(op, p) { if (!this.alive || this.s.destroyed) return; const n = p.length; let h; if (n < 126) h = Buffer.from([128 | op, n]); else if (n < 65536) { h = Buffer.alloc(4); h[0] = 128 | op; h[1] = 126; h.writeUInt16BE(n, 2); } else { h = Buffer.alloc(10); h[0] = 128 | op; h[1] = 127; h.writeUInt32BE(n, 6); } this.s.cork(); this.s.write(h); this.s.write(p); this.s.uncork(); }
  send(o) { this.raw(1, Buffer.from(typeof o === 'string' ? o : JSON.stringify(o))); }
  bin(p, soft) { if (soft && this.s.writableLength > 65536) return; this.raw(2, p); }          // soft: may be left out for somebody whose line is full
  ping() { this.raw(9, Buffer.alloc(0)); }
  allow(n = 1) { const t = Date.now(); this.credit = Math.min(200, this.credit + (t - this.at) / 1000 * 110); this.at = t; if (this.credit < n) return false; this.credit -= n; return true; }
  close(c = 1000) { if (!this.alive) return; const p = Buffer.alloc(2); p.writeUInt16BE(c, 0); try { this.raw(8, p); } catch (e) { /* gone */ } this.alive = false; try { this.s.end(); } catch (e) { /* gone */ } const s = this.s; setTimeout(() => { try { s.destroy(); } catch (e) { /* gone */ } }, 1000); if (this.onClose) this.onClose(); }
}
exports.upgrade = (req, socket, open) => { const k = req.headers['sec-websocket-key']; if (!k || !/websocket/i.test(req.headers.upgrade || '')) { socket.destroy(); return; } const a = crypto.createHash('sha1').update(k + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64'); socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + a + '\r\n\r\n'); socket.setTimeout(0); open(new Conn(socket)); };
