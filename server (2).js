'use strict';
/*
 * PROTEX multiplayer server.
 *
 * One file, no npm dependencies (Node 18+). It does three jobs on one port:
 *   1. serves the game page (protex.html, also reachable as /) so the page and the WebSocket share an origin,
 *   2. speaks WebSocket (RFC 6455, implemented here) at the same address,
 *   3. keeps the rooms: codes, usernames, host, start/end, player state relay, ping, reconnection.
 *
 * Configuration (environment variables, none are secrets):
 *   PORT             port to listen on                        (default 8080)
 *   HOST             address to bind                          (default 0.0.0.0)
 *   MAX_PLAYERS      players per room, 2..16                  (default 8)
 *   MAX_ROOMS        rooms at once                            (default 200)
 *   MAX_CONNECTIONS  sockets at once                          (default 1000)
 *   ALLOWED_ORIGINS  comma list of Origin values allowed for WebSockets, e.g. https://play.example.com
 *                    (default: any origin, since the server holds no private data)
 *   GAME_FILE        path of the game page                    (default ./protex.html next to this file)
 *   TICK_HZ          how often player state is broadcast      (default 15)
 */
const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const PORT = +process.env.PORT || 8080;
const BIND = process.env.HOST || '0.0.0.0';
const MAX_PLAYERS = Math.max(2, Math.min(16, +process.env.MAX_PLAYERS || 8));
const MAX_ROOMS = +process.env.MAX_ROOMS || 200;
const MAX_CONNECTIONS = +process.env.MAX_CONNECTIONS || 1000;
const TICK_HZ = Math.max(5, Math.min(30, +process.env.TICK_HZ || 15));
const ALLOWED = (process.env.ALLOWED_ORIGINS || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
const GAME_FILE = process.env.GAME_FILE || path.join(__dirname, 'protex.html');

const GHOST_MS = 30000;          // how long a dropped player's seat is held for reconnection
const IDLE_MS = 45000;           // a socket silent for this long is closed
const MAX_FRAME = 8192;          // biggest message we accept, in bytes
const MAX_SPEED = 40;            // metres per second a head may move before the server clamps it
const MAX_REACH = 2.2;           // metres a hand may be from the head
const WORLD = 300;               // everything must be within +-WORLD metres
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // no I, O, 0 or 1: easy to read out loud
const COLORS = ['#d9672a', '#3f8fd9', '#58b85c', '#c25bd0', '#e0b52a', '#d94a4a', '#38b8b0', '#9a9aa6'];

/* ------------------------------------------------------------------ WebSocket framing */
const GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';

class Conn {
  constructor(socket) {
    this.socket = socket;
    this.buf = Buffer.alloc(0);
    this.frag = null;            // pieces of a fragmented message
    this.alive = true;
    this.lastSeen = Date.now();
    this.player = null;          // set once the connection has joined a room
    this.tokens = 40;            // message budget (refilled over time)
    this.tokenAt = Date.now();
    this.strikes = 0;
    this.onmessage = null;
    this.onclose = null;
    const self = this;
    socket.on('data', function (d) { self.feed(d); });
    socket.on('close', function () { self.dead(); });
    socket.on('error', function () { self.dead(); });
    socket.setNoDelay(true);
  }
  dead() {
    if (!this.alive) return;
    this.alive = false;
    if (this.onclose) this.onclose();
  }
  feed(d) {
    this.lastSeen = Date.now();
    this.buf = this.buf.length ? Buffer.concat([this.buf, d]) : d;
    if (this.buf.length > MAX_FRAME * 4) return this.close(1009);
    for (;;) {
      const b = this.buf;
      if (b.length < 2) return;
      const fin = (b[0] & 0x80) !== 0, op = b[0] & 0x0f, masked = (b[1] & 0x80) !== 0;
      let len = b[1] & 0x7f, off = 2;
      if (!masked) return this.close(1002);                // clients must mask
      if (len === 126) { if (b.length < 4) return; len = b.readUInt16BE(2); off = 4; }
      else if (len === 127) { if (b.length < 10) return; const hi = b.readUInt32BE(2); if (hi) return this.close(1009); len = b.readUInt32BE(6); off = 10; }
      if (len > MAX_FRAME) return this.close(1009);
      if (b.length < off + 4 + len) return;
      const mask = b.subarray(off, off + 4);
      const payload = Buffer.allocUnsafe(len);
      for (let i = 0; i < len; i++) payload[i] = b[off + 4 + i] ^ mask[i & 3];
      this.buf = b.subarray(off + 4 + len);
      if (op === 0x8) return this.close(1000);
      if (op === 0x9) { this.raw(0xA, payload); continue; }
      if (op === 0xA) continue;
      if (op === 0x1 || op === 0x0) {
        if (op === 0x1) this.frag = [payload]; else if (this.frag) this.frag.push(payload); else continue;
        if (fin) {
          const msg = Buffer.concat(this.frag).toString('utf8');
          this.frag = null;
          if (this.onmessage) this.onmessage(msg);
        }
      }
    }
  }
  raw(op, payload) {
    if (!this.alive || this.socket.destroyed) return;
    const n = payload.length;
    let head;
    if (n < 126) head = Buffer.from([0x80 | op, n]);
    else if (n < 65536) { head = Buffer.alloc(4); head[0] = 0x80 | op; head[1] = 126; head.writeUInt16BE(n, 2); }
    else { head = Buffer.alloc(10); head[0] = 0x80 | op; head[1] = 127; head.writeUInt32BE(n, 6); }
    this.socket.write(Buffer.concat([head, payload]));
  }
  send(obj, droppable) {
    if (!this.alive) return;
    if (droppable && this.socket.writableLength > 262144) return;   // slow client: skip state, never queue it up
    this.raw(0x1, Buffer.from(typeof obj === 'string' ? obj : JSON.stringify(obj)));
  }
  close(code) {
    if (!this.alive) return;
    try { const p = Buffer.alloc(2); p.writeUInt16BE(code || 1000, 0); this.raw(0x8, p); } catch (e) { /* ignore */ }
    this.alive = false;
    try { this.socket.end(); } catch (e) { /* ignore */ }
    const s = this.socket;
    setTimeout(function () { try { s.destroy(); } catch (e) { /* ignore */ } }, 1000);
    if (this.onclose) this.onclose();
  }
  allow() {                                                   // token bucket: 40 messages burst, 30 per second sustained
    const now = Date.now();
    this.tokens = Math.min(40, this.tokens + (now - this.tokenAt) / 1000 * 30);
    this.tokenAt = now;
    if (this.tokens < 1) { this.strikes++; return false; }
    this.tokens -= 1;
    return true;
  }
}

/* ------------------------------------------------------------------ rooms */
const rooms = new Map();        // code -> room
const byToken = new Map();      // token -> player
let nextId = 1;
const conns = new Set();

function makeCode() {
  for (let tries = 0; tries < 200; tries++) {
    let c = '';
    const r = crypto.randomBytes(4);
    for (let i = 0; i < 4; i++) c += CODE_CHARS[r[i] % CODE_CHARS.length];
    if (!rooms.has(c)) return c;
  }
  return null;
}
function cleanName(raw) {
  if (typeof raw !== 'string') return '';
  return raw.replace(/[^A-Za-z0-9 _-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 12);
}
function roomInfo(room) {
  return {
    t: 'room', code: room.code, phase: room.phase, host: room.hostId, max: MAX_PLAYERS,
    players: Array.from(room.players.values()).map(function (p) {
      return { id: p.id, name: p.name, ping: p.ping, color: p.color, slot: p.slot, online: !!p.conn };
    })
  };
}
function broadcast(room, obj, exceptId) {
  const s = JSON.stringify(obj);
  room.players.forEach(function (p) { if (p.conn && p.id !== exceptId) p.conn.send(s); });
}
function sendRoom(room) { broadcast(room, roomInfo(room)); }
function err(conn, code, msg) { conn.send({ t: 'err', code: code, msg: msg }); }

function freeSlot(room) {
  const used = new Set();
  room.players.forEach(function (p) { used.add(p.slot); });
  for (let i = 0; i < 16; i++) if (!used.has(i)) return i;
  return 0;
}
function freeColor(room) {
  const used = new Set();
  room.players.forEach(function (p) { used.add(p.color); });
  for (let i = 0; i < COLORS.length; i++) if (!used.has(COLORS[i])) return COLORS[i];
  return COLORS[room.players.size % COLORS.length];
}

function addPlayer(room, conn, name) {
  const p = {
    id: nextId++, name: name, token: crypto.randomBytes(16).toString('hex'), conn: conn, room: room,
    color: freeColor(room), slot: freeSlot(room), ping: 0, joinedAt: Date.now(),
    state: null, stateAt: 0, dirty: false, ghostTimer: null
  };
  room.players.set(p.id, p);
  byToken.set(p.token, p);
  conn.player = p;
  return p;
}
function welcome(p) {
  p.conn.send({ t: 'joined', id: p.id, token: p.token, name: p.name, code: p.room.code, color: p.color, slot: p.slot });
  p.conn.send(roomInfo(p.room));
  // everyone's last known state, so a newcomer sees the others at once
  const all = {};
  p.room.players.forEach(function (q) { if (q.state && q.id !== p.id) all[q.id] = q.state; });
  if (Object.keys(all).length) p.conn.send({ t: 'snap', p: all });
  p.conn.send(liftMsg(p.room.lift, true));
}

function removePlayer(p, reason) {
  const room = p.room;
  if (!room || !room.players.has(p.id)) return;
  clearTimeout(p.ghostTimer);
  room.players.delete(p.id);
  byToken.delete(p.token);
  if (p.conn) { p.conn.player = null; }
  p.conn = null;
  if (room.players.size === 0) { rooms.delete(room.code); return; }
  if (room.hostId === p.id) {
    const next = Array.from(room.players.values()).sort(function (a, b) { return a.joinedAt - b.joinedAt; })[0];
    room.hostId = next.id;
    broadcast(room, { t: 'ev', k: 'host', name: next.name });
  }
  broadcast(room, { t: 'ev', k: 'leave', name: p.name, why: reason || 'left' });
  sendRoom(room);
}
function dropConn(p) {              // socket died: hold the seat for GHOST_MS so the player can reconnect
  if (!p.room || !p.room.players.has(p.id)) return;
  p.conn = null;
  p.ghostTimer = setTimeout(function () { removePlayer(p, 'timed out'); }, GHOST_MS);
  broadcast(p.room, { t: 'ev', k: 'drop', name: p.name });
  sendRoom(p.room);
}

/* ------------------------------------------------------------------ the lift (one cab per room, run here so every player sees the same one) */
// Stops: L1 the lobby (y 0), B1 the shop (y -8), B2 the Backrooms (the cab rides down to y -16 and is then set down in the Backrooms' own lift bay, 66.9 m east),
// B3 the factory (the cab rides down to y -24 and is then set down in the factory's freight-lift bay, 127.1 m east).
// The state machine is the same one the game used to run on each player's own screen: doors close (1.4 s), the cab moves (6.5 s per 8 m, eased), doors open (1.4 s).
const LIFT_Y = { lobby: 0, shop: -8, br: -16, fac: -24 };
const LIFT_BR_OX = 66.9, LIFT_FAC_OX = 127.1, LIFT_DOOR_S = 1.4, LIFT_REACH = 16;   // a request only counts from a player within 16 m of the cab or of one of its call buttons
function liftNew() {
  return { at: 'lobby', dest: 'lobby', st: 'idle', p: 1, tm: 0, dur: 6.5, from: 0, to: 0, seq: 0, t0: Date.now(), sentAt: 0 };
}
function liftMsg(L, full) {
  const r = function (v) { return Math.round(v * 1000) / 1000; };
  return { t: 'lift', full: !!full, seq: L.seq, at: L.at, dest: L.dest, st: L.st, p: r(L.p), tm: r(L.tm), dur: r(L.dur), from: L.from, to: L.to };
}
function liftAnnounce(room) {                                   // a phase change: tell everybody at once
  const L = room.lift;
  L.seq++; L.sentAt = Date.now();
  broadcast(room, liftMsg(L, false));
}
function liftCab(L) {                                           // where the cab is right now: [x, y, z] of its middle
  let ox = 0, y;
  if (L.st === 'moving') { const u = Math.min(1, L.tm / L.dur); y = L.from + (L.to - L.from) * (u * u * (3 - 2 * u)); }
  else if (L.at === 'br') { ox = LIFT_BR_OX; y = 0; }
  else if (L.at === 'fac') { ox = LIFT_FAC_OX; y = 0; }
  else y = LIFT_Y[L.at];
  return [-15.25 + ox, y + 1.4, -1];
}
function liftNear(room, p) {
  const s = p.state;
  if (!s) return false;
  const L = room.lift, c = liftCab(L);
  const spots = [c, [-12.9, 1.25, -3.05], [-12.9, -6.75, -3.05], [-12.9 + LIFT_BR_OX, 1.25, -3.05], [-12.9 + LIFT_FAC_OX, 1.25, -3.05]];
  for (let i = 0; i < spots.length; i++) if (Math.hypot(s[0] - spots[i][0], s[1] - spots[i][1], s[2] - spots[i][2]) <= LIFT_REACH) return true;
  return false;
}
function liftRequest(room, p, dest) {                           // a player pressed a button
  const L = room.lift;
  if (typeof dest !== 'string' || !Object.prototype.hasOwnProperty.call(LIFT_Y, dest)) return;
  if (L.st !== 'idle') return;                                  // the buttons are dead while the cab is busy
  if (!liftNear(room, p)) return;
  if (dest === L.at) { if (L.p < 1) { L.st = 'opening'; liftAnnounce(room); } return; }
  L.dest = dest; L.st = 'closing';
  liftAnnounce(room);
}
function liftStep(room, dt) {
  const L = room.lift;
  if (L.st === 'closing') {
    L.p = Math.max(0, L.p - dt / LIFT_DOOR_S);
    if (L.p <= 0) {
      L.st = 'moving'; L.tm = 0;
      L.from = LIFT_Y[L.at];                                    // leaving the Backrooms or the factory: the cab goes back into the shaft at its stop (B2 or B3)
      L.to = LIFT_Y[L.dest];
      L.dur = 6.5 * Math.pow(Math.max(0.5, Math.abs(L.to - L.from) / 8), 0.7);
      liftAnnounce(room);
    }
  } else if (L.st === 'moving') {
    L.tm += dt;
    if (L.tm >= L.dur) { L.tm = L.dur; L.at = L.dest; L.st = 'opening'; L.p = 0; liftAnnounce(room); }
  } else if (L.st === 'opening') {
    L.p = Math.min(1, L.p + dt / LIFT_DOOR_S);
    if (L.p >= 1) { L.st = 'idle'; liftAnnounce(room); }
  }
}
setInterval(function () {
  const now = Date.now();
  rooms.forEach(function (room) {
    const L = room.lift;
    const dt = Math.min(0.25, Math.max(0, (now - L.t0) / 1000));
    L.t0 = now;
    if (L.st === 'idle') return;
    liftStep(room, dt);
    if (L.st !== 'idle' && now - L.sentAt >= 200) { L.sentAt = now; broadcast(room, liftMsg(L, false)); }   // a steady correction while it runs
  });
}, 50);

/* ------------------------------------------------------------------ state validation */
function num(v, lim) { return typeof v === 'number' && isFinite(v) && Math.abs(v) <= lim; }
const STATE_LEN = 33;
// state array: [0..2] head pos, [3..6] head quat, [7..9] left pos, [10..13] left quat, [14..16] right pos, [17..20] right quat,
//              [21] body yaw, [22] lean, [23..25] left curl, [26..28] right curl, [29] flags, [30..32] reserved
function validState(a, prev, dt) {
  if (!Array.isArray(a) || a.length !== STATE_LEN) return null;
  const s = new Array(STATE_LEN);
  for (let i = 0; i < STATE_LEN; i++) {
    const v = a[i];
    if (!num(v, i < 21 ? WORLD : (i >= 29 ? 100000 : 1000))) return null;   // (slots 29..32 are flags and codes: flags go up to 8191, a tear code up to about 4200)
    s[i] = Math.round(v * 1000) / 1000;
  }
  for (const q of [3, 10, 17]) {                              // normalise quaternions, reject zero ones
    const l = Math.hypot(s[q], s[q + 1], s[q + 2], s[q + 3]);
    if (l < 0.5 || l > 1.5) return null;
    for (let k = 0; k < 4; k++) s[q + k] = Math.round(s[q + k] / l * 1000) / 1000;
  }
  for (let i = 23; i < 29; i++) s[i] = Math.max(0, Math.min(1, s[i]));
  s[29] = s[29] | 0;
  if (prev && !(s[29] & 16)) {                                 // no teleporting: clamp how far the head may move per update (flag bit 4 = a deliberate teleport, e.g. into the Backrooms)
    const lim = MAX_SPEED * Math.min(0.5, Math.max(dt, 0.02));   // (a long silence never earns more than half a second of travel)
    const dx = s[0] - prev[0], dy = s[1] - prev[1], dz = s[2] - prev[2];
    const d = Math.hypot(dx, dy, dz);
    if (d > lim) { const k = lim / d; s[0] = prev[0] + dx * k; s[1] = prev[1] + dy * k; s[2] = prev[2] + dz * k; }
  }
  for (const h of [7, 14]) {                                   // hands stay within arm's reach of the head
    const dx = s[h] - s[0], dy = s[h + 1] - s[1], dz = s[h + 2] - s[2];
    const d = Math.hypot(dx, dy, dz);
    if (d > MAX_REACH) { const k = MAX_REACH / d; s[h] = s[0] + dx * k; s[h + 1] = s[1] + dy * k; s[h + 2] = s[2] + dz * k; }
  }
  return s;
}

/* ------------------------------------------------------------------ message handling */
function handle(conn, text) {
  if (text.length > MAX_FRAME) return;
  if (!conn.allow()) { if (conn.strikes > 200) conn.close(1008); return; }
  let m;
  try { m = JSON.parse(text); } catch (e) { return; }
  if (!m || typeof m.t !== 'string') return;
  const p = conn.player;

  switch (m.t) {
    case 'ping':                                               // the client measures round-trip time with this
      conn.send({ t: 'pong', c: m.c });
      return;
    case 'rtt':
      if (p && num(m.ms, 10000)) p.ping = Math.round(m.ms);
      return;
    case 'host': {
      if (p) return err(conn, 'ALREADY_IN_ROOM', 'Leave your current room first.');
      const name = cleanName(m.name);
      if (!name) return err(conn, 'BAD_NAME', 'Pick a name (letters, numbers, space, - or _).');
      if (rooms.size >= MAX_ROOMS) return err(conn, 'SERVER_FULL', 'The server is full. Try again later.');
      const code = makeCode();
      if (!code) return err(conn, 'SERVER_FULL', 'Could not make a room code.');
      const room = { code: code, hostId: 0, phase: 'lobby', players: new Map(), createdAt: Date.now(), lift: liftNew() };
      rooms.set(code, room);
      const np = addPlayer(room, conn, name);
      room.hostId = np.id;
      welcome(np);
      return;
    }
    case 'join': {
      if (p) return err(conn, 'ALREADY_IN_ROOM', 'Leave your current room first.');
      const name = cleanName(m.name);
      if (!name) return err(conn, 'BAD_NAME', 'Pick a name (letters, numbers, space, - or _).');
      const code = String(m.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
      const room = rooms.get(code);
      if (!room) return err(conn, 'ROOM_NOT_FOUND', 'No room with code ' + (code || '????') + '.');
      if (room.players.size >= MAX_PLAYERS) return err(conn, 'ROOM_FULL', 'That room is full.');
      const lower = name.toLowerCase();
      let dup = false;
      room.players.forEach(function (q) { if (q.name.toLowerCase() === lower) dup = true; });
      if (dup) return err(conn, 'NAME_TAKEN', 'Someone in that room already uses that name.');
      const np = addPlayer(room, conn, name);
      welcome(np);
      broadcast(room, { t: 'ev', k: 'join', name: np.name }, np.id);
      sendRoom(room);
      return;
    }
    case 'resume': {                                           // reconnect to a held seat
      const q = typeof m.token === 'string' ? byToken.get(m.token) : null;
      if (!q || !q.room.players.has(q.id)) return err(conn, 'RESUME_FAILED', 'That session has expired.');
      if (q.conn && q.conn !== conn) { const old = q.conn; q.conn = null; old.player = null; old.close(4000); }
      clearTimeout(q.ghostTimer);
      q.conn = conn; conn.player = q;
      welcome(q);
      broadcast(q.room, { t: 'ev', k: 'back', name: q.name }, q.id);
      sendRoom(q.room);
      return;
    }
    case 'leave':
      if (p) removePlayer(p, 'left');
      conn.send({ t: 'left' });
      return;
    case 'start': case 'end': {
      if (!p) return;
      const room = p.room;
      if (room.hostId !== p.id) return err(conn, 'NOT_HOST', 'Only the host can do that.');
      if (m.t === 'start') {
        if (room.phase === 'playing') return;
        room.phase = 'playing';
      } else {
        if (room.phase === 'lobby') return;
        room.phase = 'lobby';
      }
      broadcast(room, { t: 'phase', phase: room.phase });
      sendRoom(room);
      return;
    }
    case 'lift':                                               // a lift button was pressed: the server decides what the cab does
      if (p) liftRequest(p.room, p, m.dest);
      return;
    case 'st': {                                               // a player's pose
      if (!p) return;
      const now = Date.now();
      const s = validState(m.s, p.state, (now - p.stateAt) / 1000);
      if (!s) { conn.strikes++; return; }
      p.state = s; p.stateAt = now; p.dirty = true;
      return;
    }
  }
}

/* ------------------------------------------------------------------ broadcast loop (one message per room per tick) */
setInterval(function () {
  rooms.forEach(function (room) {
    let any = false;
    const out = {};
    room.players.forEach(function (p) { if (p.dirty && p.state) { out[p.id] = p.state; p.dirty = false; any = true; } });
    if (any) broadcast(room, { t: 'snap', p: out });
  });
}, Math.round(1000 / TICK_HZ));

setInterval(function () {                                       // keep-alive and dead-socket sweep
  const now = Date.now();
  conns.forEach(function (c) {
    if (now - c.lastSeen > IDLE_MS) { c.close(1001); return; }
    c.raw(0x9, Buffer.alloc(0));
  });
}, 15000);
setInterval(function () {                                       // refresh everyone's ping on the roster now and then
  rooms.forEach(function (room) { sendRoom(room); });
}, 4000);

/* ------------------------------------------------------------------ HTTP + upgrade */
let gameCache = null, gameMtime = 0;
function gameHtml() {
  try {
    const st = fs.statSync(GAME_FILE);
    if (!gameCache || st.mtimeMs !== gameMtime) { gameCache = fs.readFileSync(GAME_FILE); gameMtime = st.mtimeMs; }
    return gameCache;
  } catch (e) { return null; }
}
const server = http.createServer(function (req, res) {
  const url = (req.url || '/').split('?')[0];
  if (url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    let players = 0;
    rooms.forEach(function (r) { players += r.players.size; });
    return res.end(JSON.stringify({ ok: true, rooms: rooms.size, players: players, connections: conns.size, uptime: Math.round(process.uptime()) }));
  }
  if (url === '/' || url === '/index.html' || url === '/protex.html') {
    const html = gameHtml();
    if (!html) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('protex.html not found next to server.js (or set GAME_FILE).'); }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
    return res.end(html);
  }
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});
server.on('upgrade', function (req, socket) {
  const key = req.headers['sec-websocket-key'];
  const origin = req.headers.origin;
  if (!key || String(req.headers.upgrade).toLowerCase() !== 'websocket' || conns.size >= MAX_CONNECTIONS ||
      (ALLOWED.length && (!origin || ALLOWED.indexOf(origin) < 0))) {
    socket.write('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');
    return socket.destroy();
  }
  const accept = crypto.createHash('sha1').update(key + GUID).digest('base64');
  socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + accept + '\r\n\r\n');
  const conn = new Conn(socket);
  conns.add(conn);
  conn.onmessage = function (t) { try { handle(conn, t); } catch (e) { console.error('handler error', e); } };
  conn.onclose = function () {
    conns.delete(conn);
    const p = conn.player;
    if (p && p.conn === conn) dropConn(p);
  };
  conn.send({ t: 'hello', max: MAX_PLAYERS, tick: TICK_HZ, now: Date.now() });
});

server.listen(PORT, BIND, function () {
  console.log('PROTEX server on http://' + BIND + ':' + PORT + '  (rooms of up to ' + MAX_PLAYERS + ', ' + TICK_HZ + ' Hz)');
});
process.on('SIGTERM', function () { process.exit(0); });
