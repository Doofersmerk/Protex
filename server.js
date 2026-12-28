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
 *   Real-money Neurochip packs (all off unless STRIPE_SECRET_KEY is set; these ARE secrets: set them in the host's environment, never in a file):
 *   STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET  from the Stripe dashboard (the webhook points at <PUBLIC_URL>/pay/hook, event checkout.session.completed)
 *   PUBLIC_URL       the site's own address, e.g. https://protex-test.onrender.com
 *   ORDERS_FILE      where paid orders are kept                (default ./orders.json)
 */
const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const PORT = +process.env.PORT || 8080;
const BOOT = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);   // (v248) one id for this run of the server: every deploy or restart is a new one, and the page reloads itself when it sees the id change
const BIND = process.env.HOST || '0.0.0.0';
const MAX_PLAYERS = Math.max(2, Math.min(16, +process.env.MAX_PLAYERS || 8));
const MAX_ROOMS = +process.env.MAX_ROOMS || 200;
const MAX_CONNECTIONS = +process.env.MAX_CONNECTIONS || 1000;
const TICK_HZ = Math.max(5, Math.min(30, +process.env.TICK_HZ || 15));
const ALLOWED = (process.env.ALLOWED_ORIGINS || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
const GAME_FILE = process.env.GAME_FILE || path.join(__dirname, 'protex.html');

const GHOST_MS = 30000;          // how long a dropped player's seat is held for reconnection
const AWAY_MS = 8000;            // the same, for a player whose headset session has ended: it leaves after this much silence
const IDLE_MS = 45000;           // a socket silent for this long is closed
const MAX_FRAME = 8192;          // biggest message we accept, in bytes
const MAX_SPEED = 40;            // metres per second a head may move before the server clamps it
const MAX_REACH = 2.2;           // metres a hand may be from the head
const WORLD = 700;               // everything must be within +-WORLD metres (the Poolrooms reach x = 353; the Mines' hall and cave lie between z = -288 and z = -560)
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
  allow() {                                                   // token bucket: 120 messages burst, 80 per second sustained (v322: a voice through the server is 17 more)
    const now = Date.now();
    this.tokens = Math.min(120, this.tokens + (now - this.tokenAt) / 1000 * 80);        // (v321: the one who runs the NPCs and the computer's monster sends his pose, theirs and his loose things: about 38 a second)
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
      return { id: p.id, name: p.name, ping: p.ping, color: p.color, slot: p.slot, online: !!p.conn, fur: p.fur || null, gear: p.gear || undefined, bowl: hasBowl(p) || undefined, title: hasTitle(p) || undefined, owner: hasOwner(p) || undefined, pet: (p.conn && p.pet) || undefined };
    })
  };
}
function broadcast(room, obj, exceptId) {
  const s = JSON.stringify(obj);
  room.players.forEach(function (p) { if (p.conn && p.id !== exceptId) p.conn.send(s); });
}
function sendRoom(room) { broadcast(room, roomInfo(room)); }
// names are unique across the whole server (not just a room), compared without caring about capitals: there is only ever one Tobxz
function nameTaken(nm) { return !!nameHolder(nm); }
function nameHolder(nm) { const l = String(nm).toLowerCase(); let h = null; rooms.forEach(function (rm) { rm.players.forEach(function (q) { if (q.name.toLowerCase() === l || (q.real && q.real.toLowerCase() === l)) h = q; }); }); return h; }      // (a disguised admin holds the name he shows and his own)
// the player's own old seat (a dropped connection still held for reconnection, or a page that was left open) is given up when the same device comes back under that name
function freeOwnSeat(held) {
  if (held.conn) { const c = held.conn; held.conn = null; c.player = null; try { c.close(4000); } catch (e) { /* already closed */ } }
  removePlayer(held, 'rejoined');
}

// Names are reserved for good: the first device that plays under a name keeps it, even when that player is offline or gone.
const NAMES_FILE = process.env.NAMES_FILE || path.join(__dirname, 'names.json');
const claimed = new Map();                                     // lower-case name -> device id of the one who owns it
try { const o = JSON.parse(fs.readFileSync(NAMES_FILE, 'utf8')); Object.keys(o).forEach(function (k) { if (typeof o[k] === 'string') claimed.set(k, o[k]); }); } catch (e) { /* no names file yet */ }
function saveNames() { try { const o = {}; claimed.forEach(function (v, k) { o[k] = v; }); fs.writeFileSync(NAMES_FILE, JSON.stringify(o)); } catch (e) { console.log('names file not saved:', e.message); } }
function cleanDev(raw) { const d = String(raw || ''); return /^[A-Za-z0-9]{16,64}$/.test(d) ? d : ''; }
// null when the name may be used by this device, otherwise the error text
function nameBlock(name, dev) {
  if (!dev) return 'Reload the game, then try again.';
  const l = name.toLowerCase(), owner = claimed.get(l);
  if (owner && owner !== dev) return 'That name belongs to somebody else. Pick another.';
  const held = nameHolder(name);
  if (held) { if (owner === dev) freeOwnSeat(held); else return 'Somebody is already playing with that name. Pick another.'; }
  return null;
}
function claimName(name, dev) { const l = name.toLowerCase(); if (!claimed.has(l)) { claimed.set(l, dev); saveNames(); } }
const REPORTS_FILE = process.env.REPORTS_FILE || path.join(__dirname, 'reports.json');
let reports = [], reportNo = 1;                                  // { id, at, room, by, byDev, reported, reportedDev, st: '' | 'ban' | 'no', mod }
try { const o = JSON.parse(fs.readFileSync(REPORTS_FILE, 'utf8')); if (Array.isArray(o)) reports = o.filter(function (r) { return r && typeof r === 'object'; }).slice(-500); } catch (e) { /* no reports file yet */ }
reports.forEach(function (r) { if (!Number.isInteger(r.id)) r.id = reportNo; reportNo = Math.max(reportNo, r.id + 1); });
function saveReports() { try { fs.writeFileSync(REPORTS_FILE, JSON.stringify(reports)); } catch (e) { console.log('reports file not saved:', e.message); } }
const REPORT_AGAIN = 8 * 3600000;                                 // (v319) the same player can be reported by the same player once in 8 hours
// when did this player (device, or name when there is none) last report that one, if it was less than 8 hours ago (0: not)
function lastReport(byDev, by, dev, name, now) {
  let last = 0;
  for (let i = reports.length - 1; i >= 0; i--) {
    const r = reports[i], at = Date.parse(r.at); if (!(now - at < REPORT_AGAIN)) continue;
    if ((byDev && r.byDev ? r.byDev === byDev : r.by === by) && (dev && r.reportedDev ? r.reportedDev === dev : r.reported === name) && at > last) last = at;
  }
  return last;
}
function addReport(r) {                                         // player reports (the newest 500 are kept)
  r.id = reportNo++; r.st = '';
  reports.push(r); if (reports.length > 500) reports.shift();
  console.log('REPORT', JSON.stringify(r));
  saveReports();
}
function err(conn, code, msg) { conn.send({ t: 'err', code: code, msg: msg }); }

/* ------------------------------------------------------------------ ADMINS: ban, kick and freeze
   Only the players named in ADMIN_NAMES (Tobxz, Textr, Brick, Meyahhh, Xlyric and Cosh) can use them, and only when this device is the one that owns that name (names are reserved for the first device that used them),
   so nobody else can get the menu by typing the name while the real Tobxz has been here. Every admin message is checked here again: the game only shows the menu to an admin, it decides nothing.
   Set ADMIN_DEVS (comma-separated device ids, written to the log when an admin joins) to also pin the menu to those devices: on a host whose disk is wiped on restart, names.json is wiped too
   and the first device to type "Tobxz" after that would own the name. */
const ADMIN_NAMES = (process.env.ADMIN_NAMES || 'Tobxz,Textr,Brick,Meyahhh,Xlyric,Cosh').split(',').map(function (s) { return s.trim().toLowerCase(); }).filter(Boolean);
const ADMIN_DEVS = (process.env.ADMIN_DEVS || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
function isAdmin(p) {
  if (!p || !p.dev) return false;
  const l = String(p.real || p.name).toLowerCase();                  // (the real name: a disguised admin is still the admin)
  if (ADMIN_NAMES.indexOf(l) < 0 || claimed.get(l) !== p.dev) return false;
  return ADMIN_DEVS.length === 0 || ADMIN_DEVS.indexOf(p.dev) >= 0;
}
// the Fish Bowl Helmet (an admin-only cosmetic): it is on only while the server says so, and only for somebody who is an admin right now.
// bowlWanted: the admin asked for it (what the WEAR / TAKE OFF row of his inventory shows); hasBowl: the others see it (a disguised admin does not wear it: the disguise hides every cosmetic)
// v237: a gift of Mines cash for the verified Tobxz (the name AND the device that owns it, the same check as the admin menu): the game adds it once per device (it remembers the id)
const GIFTS = { tobxz: [{ id: 'tobxz-99k', cash: 99000 }, { id: 'tobxz-5k', cash: 5000 }, { id: 'tobxz-2m', cash: 2000000 }, { id: 'tobxz-god', god: true }], textr: [{ id: 'textr-4k', cash: 4000 }, { id: 'textr-void-3', pick: 3, inv: true }, { id: 'textr-sun', bag: 3 }, { id: 'textr-luck5', pot: 1 }], brick: [{ id: 'brick-luck2', pot: 0 }, { id: 'brick-bramble', pet: 'bramble' }] };                          // (v267: a list; each one is added once per device, by its id; v279: { god: true } gives the God Pickaxe, in the chest)
function giftsFor(p) { const g = GIFTS[String((p && (p.real || p.name)) || '').toLowerCase()]; return g && isAdmin(p) ? g.map(function (x) { return x.god ? { id: x.id, god: true } : (x.cash ? { id: x.id, cash: x.cash } : { id: x.id, pick: x.pick, bag: x.bag, inv: x.inv, pot: x.pot, pet: x.pet }); }) : null; }
// v238: Sen, the monster that only Tobxz can play: told to the client in `joined` for the verified Tobxz (name + the device that owns it), nobody else (not the other moderators either)
function senFor(p) { return isAdmin(p) && String((p && (p.real || p.name)) || '').toLowerCase() === 'tobxz'; }
function bowlWanted(p) { return !!(p && p.bowl === true && isAdmin(p)); }
function hasBowl(p) { return bowlWanted(p) && !p.disguised; }
// the MODERATOR title (a picture above the name of a moderator, i.e. an admin, in the other players' view): same rules as the bowl.
// titleWanted: the moderator switched it on in his menu; hasTitle: the others see it (a disguised moderator has no title: the disguise is a stranger's name, and the title would give him away)
function titleWanted(p) { return !!(p && p.title === true && isAdmin(p)); }
function hasTitle(p) { return titleWanted(p) && !p.disguised; }
// the OWNER title (a picture above the name, for the verified Tobxz only: his name AND the device that owns it, the same check as Sen): ownerWanted is what his inventory row shows; hasOwner what the others see (not while disguised)
function ownerWanted(p) { return !!(p && p.owner === true && senFor(p)); }
function hasOwner(p) { return ownerWanted(p) && !p.disguised; }
const BANS_FILE = process.env.BANS_FILE || path.join(__dirname, 'bans.json');
const bans = new Map();                                        // device id -> { name, at, by }: a banned device cannot host, join or quick join (the name stays reserved to it)
try { const o = JSON.parse(fs.readFileSync(BANS_FILE, 'utf8')); Object.keys(o).forEach(function (k) { if (cleanDev(k) && o[k] && typeof o[k] === 'object') bans.set(k, o[k]); }); } catch (e) { /* no bans file yet */ }
function saveBans() { try { const o = {}; bans.forEach(function (v, k) { o[k] = v; }); fs.writeFileSync(BANS_FILE, JSON.stringify(o)); } catch (e) { console.log('bans file not saved:', e.message); } }
function isBanned(dev) { return !!dev && bans.has(dev); }
const frozenDevs = new Set();                                  // frozen devices stay frozen if the player leaves and comes back (until an admin unfreezes them or the server restarts)
function findPlayer(id) { let f = null; rooms.forEach(function (rm) { const q = rm.players.get(id); if (q) f = q; }); return f; }
const DIS_FIRST = ['Pixel', 'Nova', 'Rex', 'Ziggy', 'Milo', 'Juno', 'Echo', 'Atlas', 'Blaze', 'Cinder', 'Dusty', 'Fable', 'Ginger', 'Hazel', 'Indigo', 'Jasper', 'Koda', 'Luna', 'Maple', 'Nimbus', 'Onyx', 'Pepper', 'Quill', 'Rusty', 'Sage', 'Tango', 'Willow', 'Yuki', 'Bandit', 'Clover', 'Ember', 'Fizz', 'Gizmo', 'Mochi', 'Peanut', 'Scout'];
function disguiseName() {                                      // a believable callsign nobody has or owns
  for (let i = 0; i < 200; i++) {
    const nm = DIS_FIRST[Math.floor(Math.random() * DIS_FIRST.length)] + (10 + Math.floor(Math.random() * 90));
    if (!nameTaken(nm) && !claimed.has(nm.toLowerCase())) return nm;
  }
  return '';
}
function admList(admin) {                                      // everybody on the server, in every room, except the admin himself
  const a = [];
  rooms.forEach(function (rm) { rm.players.forEach(function (q) { if (q.id !== admin.id && a.length < 120) a.push({ id: q.id, name: q.name, room: rm.code, on: !!q.conn, fr: !!q.frozen }); }); });
  a.sort(function (x, y) { const l = x.name.toLowerCase(), r = y.name.toLowerCase(); return l < r ? -1 : l > r ? 1 : x.id - y.id; });
  return { t: 'admlist', players: a };
}

/* ------------------------------------------------------------------ THE STAFF ROOM (behind the STAFF ONLY door of the lobby)
   Moderators only: a pose inside it from anybody else is not taken. Its computer shows every report of the whole server and can ban the reported player's device from there (also when he is not
   playing), or let him back in. What the moderators look like (for the WALL OF MODS) is remembered from the last time each was seen. */
const STAFF = { x0: 6.75, x1: 16.7, z0: -17.2, z1: -10.95, y0: -1, y1: 3.4 };       // must match the room in protex.html
const MOD_NAMES = (process.env.ADMIN_NAMES || 'Tobxz,Textr,Brick,Meyahhh,Xlyric,Cosh').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
const MODS_FILE = process.env.MODS_FILE || path.join(__dirname, 'mods.json');
let modLook = {};                                               // name (small letters) -> { sp: 'fox' | 'cat' | 'bear', fur: [r, g, b] | null, c: '#rrggbb' }
try { const o = JSON.parse(fs.readFileSync(MODS_FILE, 'utf8')); if (o && typeof o === 'object') modLook = o; } catch (e) { /* no file yet */ }
function inStaff(s) { return s[0] > STAFF.x0 && s[0] < STAFF.x1 && s[2] > STAFF.z0 && s[2] < STAFF.z1 && s[1] > STAFF.y0 && s[1] < STAFF.y1; }
function seeMod(p) {
  if (!p.state || p.disguised || ((p.state[29] | 0) & 32)) return;                   // (a monster has no face of its own, and a disguise is not his)
  const v = p.state[32], bits = Math.round((v - Math.floor(v)) * 100), l = String(p.real).toLowerCase();
  const o = { sp: (bits & 4) && ((p.state[29] | 0) & 16777216) ? 'cham' : (bits & 4) ? 'cat' : ((p.state[29] | 0) & 16777216) ? 'bear' : 'fox', fur: p.fur || null, c: p.color };
  if (JSON.stringify(modLook[l]) === JSON.stringify(o)) return;
  modLook[l] = o;
  try { fs.writeFileSync(MODS_FILE, JSON.stringify(modLook)); } catch (e) { /* it is only the picture */ }
}
function cofNow(room) {                                          // the coffee machine as it is by now (the brewing goes on while nobody looks)
  const c = room && room.cof; if (!c) return undefined;
  const s = c.s.slice(), el = (Date.now() - c.at) / 1000;
  if (s[3] > 0) { const left = Math.max(0, s[3] - el), k = Math.min(1, el / s[3]); s[4] = Math.round((s[4] + (1 - s[4]) * k) * 100) / 100; s[3] = Math.round(left * 10) / 10; }
  return s;
}
function staffMsg(p) {
  let players = 0; const on = new Set();
  rooms.forEach(function (r) { r.players.forEach(function (q) { if (!q.conn) return; players++; if (isAdmin(q)) { seeMod(q); if (!q.disguised) on.add(String(q.real).toLowerCase()); } }); });
  const cnt = {}; reports.forEach(function (r) { const k = r.reportedDev || r.reported; cnt[k] = (cnt[k] || 0) + 1; });
  const open = reports.filter(function (r) { return !r.st; }).length;
  const row = function (r) { const q = r.reportedDev && playerOf(r.reportedDev); return { id: r.id, at: r.at, room: r.room, by: r.by, name: r.reported, n: cnt[r.reportedDev || r.reported], st: r.st || '', why: r.why || undefined, mod: r.mod || undefined, on: q ? q.room.code : undefined, dev: r.reportedDev ? undefined : 0 }; };
  const list = reports.filter(function (r) { return !r.st; }).slice(-60).reverse().map(row), done = reports.filter(function (r) { return r.st; }).slice(-60).reverse().map(row);
  return { t: 'staff', players: players, rooms: rooms.size, up: Math.round(process.uptime()), open: open, total: reports.length, bans: bans.size, list: list, done: done, cof: cofNow(p && p.room),
    mods: MOD_NAMES.map(function (n) { const l = n.toLowerCase(), o = modLook[l]; return { n: n, on: on.has(l), sp: o ? o.sp : undefined, fur: o ? o.fur : undefined, c: o ? o.c : undefined }; }) };
}
function playerOf(dev) { let f = null; rooms.forEach(function (r) { r.players.forEach(function (q) { if (q.dev === dev) f = q; }); }); return f; }
function staffAct(p, conn, m) {                                  // { k: 'repban' | 'repno' | 'repun', id }: ban the reported device, set the report aside, or take the ban back
  const r = reports.find(function (q) { return q.id === m.id; });
  const no = function (why) { conn.send({ t: 'staffres', ok: false, k: m.k, why: why, name: r ? r.reported : '' }); conn.send(staffMsg(p)); };
  if (!r) return no('gone');
  if (m.k === 'repban') {
    if (!r.reportedDev) return no('nodev');
    const nm = String(r.reported).toLowerCase(), q = playerOf(r.reportedDev);
    if (r.reportedDev === p.dev || (q && isAdmin(q)) || ADMIN_NAMES.some(function (n) { return claimed.get(n) === r.reportedDev; }) || (ADMIN_NAMES.indexOf(nm) >= 0 && claimed.get(nm) === r.reportedDev)) return no('mod');
    bans.set(r.reportedDev, { name: r.reported, at: new Date().toISOString(), by: p.real }); saveBans(); frozenDevs.delete(r.reportedDev);
    reports.forEach(function (x) { if (x.reportedDev === r.reportedDev && !x.st) { x.st = 'ban'; x.mod = p.real; } });
    console.log('ADMIN', p.real, 'banned', r.reported, 'from report', r.id);
    if (q) { if (q.conn) q.conn.send({ t: 'kicked', why: 'ban' }); removePlayer(q, 'banned'); }
  } else if (m.k === 'repno') { if (!r.st) { r.st = 'no'; r.mod = p.real; } }
  else {
    if (r.reportedDev && bans.has(r.reportedDev)) { bans.delete(r.reportedDev); saveBans(); console.log('ADMIN', p.real, 'unbanned', r.reported); }
    reports.forEach(function (x) { if (x === r || (x.reportedDev && x.reportedDev === r.reportedDev && x.st === 'ban')) { x.st = ''; x.mod = undefined; } });
  }
  saveReports();
  conn.send({ t: 'staffres', ok: true, k: m.k, name: r.reported });
  conn.send(staffMsg(p));
}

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

function addPlayer(room, conn, name, dev) {
  const p = {
    id: nextId++, name: name, real: name, disguised: false, dev: dev || '', frozen: !!(dev && frozenDevs.has(dev)), token: crypto.randomBytes(16).toString('hex'), conn: conn, room: room,
    color: freeColor(room), slot: freeSlot(room), ping: 0, joinedAt: Date.now(),
    state: null, stateAt: 0, dirty: false, ghostTimer: null
  };
  room.players.set(p.id, p);
  byToken.set(p.token, p);
  conn.player = p;
  return p;
}
// (v343) somebody new is a player who has not picked a name yet: he goes by a Fox name with two digits, which the game or this server made up. For as long as he stays he may pick his own (more than once: a slip of the paw can be put right)
const FOXNAME = /^fox ?\d{2}$/i;
function rename(p, raw) {
  const no = function (why) { if (p.conn) p.conn.send({ t: 'renamed', ok: false, why: why }); }, now = Date.now();
  if (!p.newb) return no('Your name is already picked.');
  if (p.nameAt && now - p.nameAt < 700) return no('Not so fast.'); p.nameAt = now;
  const name = cleanName(raw), l = name.toLowerCase(), old = p.name, lo = old.toLowerCase(); if (!name) return no('Pick a name (letters and numbers).');
  if (!p.dev) return no('Reload the game, then try again.'); if (ADMIN_NAMES.indexOf(l) >= 0 && claimed.get(l) !== p.dev) return no('That name belongs to somebody else. Pick another.');
  if (l !== lo) { const blk = nameBlock(name, p.dev); if (blk) return no(blk); }          // (his own seat holds the name he has: that is not somebody else)
  if (l !== lo && claimed.get(lo) === p.dev) { claimed.delete(lo); saveNames(); }          // (the one he had is free again)
  claimName(name, p.dev); p.name = p.real = name;
  p.conn.send({ t: 'renamed', ok: true, name: name });
  if (name !== old) { broadcast(p.room, { t: 'ev', k: 'name', name: name, was: old }, p.id); sendRoom(p.room); }
}
function welcome(p) {
  if (p.newb === undefined) p.newb = !p.disguised && FOXNAME.test(p.name);
  const adm = isAdmin(p);
  if (adm && !ADMIN_DEVS.length) console.log('ADMIN online:', p.real, 'device', p.dev, '(set ADMIN_DEVS to this to pin the admin menu to this device)');
  p.conn.send({ t: 'joined', id: p.id, token: p.token, name: p.name, newb: p.newb || undefined, code: p.room.code, color: p.color, slot: p.slot, admin: adm || undefined, gift: (adm && giftsFor(p) && giftsFor(p)[0]) || undefined, gifts: (adm && giftsFor(p)) || undefined, sen: (adm && senFor(p)) || undefined, dis: p.disguised || undefined, real: p.disguised ? p.real : undefined, bowl: bowlWanted(p) || undefined, title: titleWanted(p) || undefined, owner: ownerWanted(p) || undefined });
  if (p.frozen) p.conn.send({ t: 'freeze', on: true });
  p.conn.send(roomInfo(p.room));
  // everyone's last known state, so a newcomer sees the others at once
  const all = {};
  p.room.players.forEach(function (q) { if (q.state && q.id !== p.id) all[q.id] = q.state; });
  if (Object.keys(all).length) p.conn.send({ t: 'snap', p: all });
  p.conn.send(liftMsg(p.room.lift, true)); p.conn.send(liftMsg(p.room.lift2, true));
  p.room.players.forEach(function (q) { if (q.mim && q.id !== p.id) p.conn.send({ t: 'mim', id: q.id, k: q.mim.k, p: q.mim.p }); });       // (v326: who is a thing just now, for whoever comes in or comes back)
  p.conn.send(p.room.vote.snap());
  if (p.room.vote.st.round) { p.conn.send(roundMsg(p.room)); if (p.room.vote.st.round.npc) p.conn.send({ t: 'nb', b: p.room.vote.st.round.npc }); if (p.room.vote.st.round.am) p.conn.send({ t: 'am', s: p.room.vote.st.round.am }); }
  if (p.room.loo) p.conn.send({ t: 'dr', all: p.room.loo });
  if (p.room.loose && p.room.loose.size) p.conn.send({ t: 'lo', all: Array.from(p.room.loose, function (e) { const o = e[1]; return [e[0], o.ty, o.k, o.css, o.sp, o.src, o.s, o.rest, o.h, o.au]; }) });
}

/* ------------------------------------------------------------------ loose things (v321): organs, torn-off arms and heads, bodies
   The room's list of everything that lies about or is carried: id -> { ty, k, css, sp, src, s: where it is, rest, h: whose paw it is in (player * 2 + paw) or 0, au: who speaks for it, t }. The maker names it (the name starts
   with his number), one player speaks for each, a paw takes a thing only when no other paw has it, and whoever comes later gets the list. */
const LO_MAX = 260, LO_LEN = { 1: 10, 2: 14, 3: 27 }, LO_TTL = { 1: 70000, 2: 80000, 3: 210000 };
function loNums(a, n) { if (!Array.isArray(a) || a.length !== n) return null; const o = new Array(n); for (let i = 0; i < n; i++) { const v = a[i]; if (typeof v !== 'number' || !isFinite(v) || Math.abs(v) > WORLD) return null; o[i] = Math.round(v * 1000) / 1000; } return o; }
function loHeldBy(o, id) { return o.h > 0 && (o.h - o.h % 2) / 2 === id; }
function loOps(p, L0) {
  const L = p.room.loose || (p.room.loose = new Map()), out = [], now = Date.now();
  for (let i = 0; i < L0.length && i < 90; i++) {
    const q = L0[i]; if (!Array.isArray(q) || !Number.isSafeInteger(q[1])) continue; const id = q[1], o = L.get(id);
    if (q[0] === 'n') {
      const n = LO_LEN[q[2]], s = n && loNums(q[7], n); if (!s || o || Math.floor(id / 100000) !== p.id || !Number.isInteger(q[3]) || q[3] < 0 || q[3] > 15 || typeof q[6] !== 'string' || !/^[gtb]:[pbd]\d{1,15}(:[123])?$/.test(q[6])) continue;
      if (L.size >= LO_MAX) { let old = 0, ot = Infinity; L.forEach(function (e, k) { if (!e.h && e.t < ot) { ot = e.t; old = k; } }); if (!old) continue; L.delete(old); out.push(['x', old, 0]); }
      const css = typeof q[4] === 'string' && /^#[0-9a-f]{6}$/i.test(q[4]) ? q[4] : '#d9672a', sp = q[5] === 'cat' || q[5] === 'bear' || q[5] === 'cham' ? q[5] : 'fox';
      L.set(id, { ty: q[2], k: q[3], css: css, sp: sp, src: q[6], s: s, rest: 0, h: 0, au: p.id, t: now }); out.push(['n', id, q[2], q[3], css, sp, q[6], s]); continue;
    }
    if (!o) continue;
    if (q[0] === 'g') {
      const sl = q[2]; if (sl !== 0 && sl !== 1) continue; const h = p.id * 2 + sl; if (o.h && !loHeldBy(o, p.id)) { p.conn.send({ t: 'lo', f: (o.h - o.h % 2) / 2, o: [['g', id, o.h % 2]] }); continue; }          // (somebody else had it first: he is told who)
      L.forEach(function (e) { if (e.h === h) e.h = 0; }); o.h = h; o.au = p.id; o.rest = 0; o.t = now; out.push(['g', id, sl]);
    } else if (q[0] === 'd') { const s = loNums(q[2], LO_LEN[o.ty]); if (!s || !loHeldBy(o, p.id)) continue; o.h = 0; o.s = s; o.rest = 0; o.au = p.id; o.t = now; out.push(['d', id, p.id, s]); }
    else if (q[0] === 'u') { const s = loNums(q[3], LO_LEN[o.ty]); if (!s || o.au !== p.id || o.h) continue; o.s = s; o.rest = q[2] ? 1 : 0; out.push(['u', id, o.rest, s]); }
    else if (q[0] === 'x') { if (o.au !== p.id) continue; L.delete(id); out.push(['x', id, q[2] ? 1 : 0]); }
  }
  if (out.length) broadcast(p.room, { t: 'lo', f: p.id, o: out }, p.id);
}
/* ------------------------------------------------------------------ Null Station's washroom (v323): five doors [angle, speed, bolted, blows on the bolt (3: broken)], five lids [angle]. Whoever touches one says how it stands;
   it is passed on, and the last word is kept for whoever comes later. ops: ['d', which, angle, speed, bolted, blows], ['l', which, angle, speed], ['f', which] a flush, ['t', which, on] a tap */
function drOps(p, L) {
  const R = p.room, S = R.loo || (R.loo = { d: [0, 1, 2, 3, 4].map(function () { return [0, 0, 0, 0]; }), l: [0, 1.8, 1.8, 0, 1.8] }), out = [], f = function (v, m) { return typeof v === 'number' && isFinite(v) && Math.abs(v) <= m; };
  for (let i = 0; i < L.length && i < 24; i++) {
    const q = L[i]; if (!Array.isArray(q) || !Number.isInteger(q[1]) || q[1] < 0 || q[1] > 4) continue; const k = q[1];
    if (q[0] === 'd' && f(q[2], 2) && f(q[3], 10)) { const h = Number.isInteger(q[5]) && q[5] >= 0 && q[5] <= 3 ? Math.max(q[5], S.d[k][3]) : S.d[k][3], b = q[4] && h < 3 ? 1 : 0; S.d[k] = [q[2], 0, b, h]; out.push(['d', k, q[2], q[3], b, h]); }
    else if (q[0] === 'l' && f(q[2], 2) && f(q[3], 10)) { S.l[k] = q[2] > 0.9 ? 1.8 : 0; out.push(['l', k, q[2], q[3]]); }
    else if (q[0] === 'f') out.push(['f', k]); else if (q[0] === 't' && k < 3) out.push(['t', k, q[2] ? 1 : 0]);
  }
  if (out.length) broadcast(R, { t: 'dr', o: out }, p.id);
}
function loLeave(room, p) {                                  // he is gone: what he carried falls, and somebody else speaks for what still moves
  const L = room.loose; if (!L || !L.size) return; let nx = 0; room.players.forEach(function (q) { if (q.conn && q.id !== p.id && (!nx || q.id < nx)) nx = q.id; }); const out = [];
  L.forEach(function (o, id) { if (loHeldBy(o, p.id)) { o.h = 0; const s = p.state; if (s) { const dx = s[0] - o.s[0], dy = s[1] - 0.5 - o.s[1], dz = s[2] - o.s[2]; if (o.ty === 3) for (let i = 0; i < 24; i += 3) { o.s[i] += dx; o.s[i + 1] += dy; o.s[i + 2] += dz; } else { o.s[0] += dx; o.s[1] += dy; o.s[2] += dz; } o.s = o.s.map(function (v) { return Math.round(v * 1000) / 1000; }); } o.au = nx; o.rest = 0; out.push(['d', id, nx, o.s]); } else if (o.au === p.id) { o.au = nx; out.push(['a', id, nx]); } });
  if (out.length) broadcast(room, { t: 'lo', f: 0, o: out }, p.id);
}
setInterval(function () {                                    // what nobody has touched for a long time is forgotten
  const now = Date.now(); rooms.forEach(function (room) { const L = room.loose; if (!L || !L.size) return; const out = []; L.forEach(function (o, id) { if (!o.h && now - o.t > LO_TTL[o.ty]) { L.delete(id); out.push(['x', id, 0]); } }); if (out.length) broadcast(room, { t: 'lo', f: 0, o: out }); });
}, 2000);
function removePlayer(p, reason) {
  const room = p.room;
  if (!room || !room.players.has(p.id)) return;
  clearTimeout(p.ghostTimer);
  try { caveLeave(room, p); } catch (e) { /* the cave is optional */ }
  try { loLeave(room, p); } catch (e) { /* the loose things are optional */ }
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
function isAway(p) { return !!(p && p.state && ((p.state[29] | 0) & 8)); }       // the game said its headset session ended (the headset was switched off or taken out of VR) and has said nothing since
function dropConn(p) {              // socket died: hold the seat for GHOST_MS so the player can reconnect
  if (!p.room || !p.room.players.has(p.id)) return;
  if (isAway(p)) { removePlayer(p, 'headset off'); return; }      // a headset that was switched off leaves at once: nobody is coming back to this seat
  p.conn = null;
  try { caveLeave(p.room, p); } catch (e) { /* the cave is optional */ }
  try { loLeave(p.room, p); } catch (e) { /* the loose things are optional */ }
  p.ghostTimer = setTimeout(function () { removePlayer(p, 'timed out'); }, GHOST_MS);
  broadcast(p.room, { t: 'ev', k: 'drop', name: p.name });
  sendRoom(p.room);
}

/* ------------------------------------------------------------------ the Mines: everything in the cave is shared (v232) */
// Every pickaxe, bag, ore and map in the Mines, and every rock, is one entry in a list the server keeps for the room. The server does not run the physics:
// whoever lets a thing go simulates it and says where it is. What the server decides is WHO HOLDS IT: grabs are put in the order they arrive and the first one wins, so a thing
// in a paw (or on a back) is there on every screen, and taking it from somebody is just a grab. A rock's hit points live here, so two players who hit it together break it once.
// Wire format (all arrays): item [sid, kind, v, org, keeper, holder, hand, worn, sim, x, y, z, qx, qy, qz, qw, rest, ores]; kind 'p' pickaxe, 'b' bag, 'o' ore, 'm' map; v = tier or ore type.
const CAVE_ITEMS = 500, CAVE_ROCKS = 300, CAVE_BATCH = 60;
const SID_RE = /^[0-9]{1,6}\.[0-9]{1,9}$/;
function cnum(v, lim) { return typeof v === 'number' && isFinite(v) && Math.abs(v) <= lim; }
function r3(v) { return Math.round(v * 1000) / 1000; }
function caveOf(room, make) { if (!room.cave && make) room.cave = { items: new Map(), rocks: new Map(), who: new Set(), seeded: false }; return room.cave || null; }
function caveSend(room, c, obj, exceptId) {
  const s = JSON.stringify(obj);
  c.who.forEach(function (id) { if (id === exceptId) return; const q = room.players.get(id); if (q && q.conn) q.conn.send(s); });
}
function caveItemWire(it) { return [it.id, it.k, it.v, it.org, it.kp, it.hold, it.hand, it.w, it.sim, r3(it.x), r3(it.y), r3(it.z), it.q[0], it.q[1], it.q[2], it.q[3], it.r, it.o]; }
function caveOres(o) {                                           // the counts of ores in a bag: up to 48 whole numbers
  if (!Array.isArray(o) || o.length > 48) return null;
  const out = [];
  for (let i = 0; i < o.length; i++) { const n = o[i]; if (!Number.isInteger(n) || n < 0 || n > 9999) return null; out.push(n); }
  return out;
}
function caveQuat(a, i) {
  const q = [a[i], a[i + 1], a[i + 2], a[i + 3]];
  if (!q.every(function (v) { return cnum(v, 1.5); })) return null;
  const l = Math.hypot(q[0], q[1], q[2], q[3]);
  if (l < 0.5 || l > 1.5) return null;
  return q.map(function (v) { return r3(v / l); });
}
// a new thing, from an 'hi' list or a 'pu' op: [sid, kind, v, x, y, z, qx, qy, qz, qw, hand, worn, ores]; null when it is not valid
function caveNew(p, a) {
  if (!Array.isArray(a) || a.length < 13) return null;
  const sid = a[0], k = a[1], v = a[2], hand = a[10], w = a[11];
  if (typeof sid !== 'string' || !SID_RE.test(sid) || sid.split('.')[0] !== String(p.id)) return null;
  if (k !== 'p' && k !== 'b' && k !== 'o' && k !== 'm') return null;
  if (!Number.isInteger(v) || v < 0 || v > 40 || (hand !== -1 && hand !== 0 && hand !== 1) || !Number.isInteger(w) || w < 0 || w > 3 || (w === 1 && k !== 'b') || (w > 1 && k === 'b')) return null;          // (w: 0 not worn, 1 on the back, 2 and 3 on the belt (v326))
  if (!cnum(a[3], WORLD) || !cnum(a[4], WORLD) || !cnum(a[5], WORLD)) return null;
  const q = caveQuat(a, 6); if (!q) return null;
  const o = k === 'b' ? caveOres(a[12] || []) : null; if (k === 'b' && !o) return null;
  const held = hand >= 0 || w > 0;
  return { id: sid, k: k, v: v, org: p.id, kp: k === 'b' ? p.id : 0, hold: held ? p.id : 0, hand: hand, w: w, sim: p.id, x: a[3], y: a[4], z: a[5], q: q, r: 0, o: o };
}
function caveRoom(c, p, k, out) {                        // (v326) is there room for one more? An ore too many pushes out the oldest loose ore; a pickaxe, a bag or a map always finds room (they used to be refused when a lot of ore lay about, and then nobody saw them)
  let n = 0, old = null, all = null; c.items.forEach(function (q) { if (q.k === 'o' && !q.hold) { if (!all) all = q; if (q.org === p.id && !old) old = q; } if (q.org === p.id) n++; });
  const kick = function (q) { if (!q) return false; c.items.delete(q.id); out.push(['rm', q.id]); return true; };
  if (n > 260 && !kick(old)) return false;
  return c.items.size < CAVE_ITEMS || kick(all) || k !== 'o';
}
function caveHello(p, mine, olds) {
  const room = p.room;
  { const c0 = caveOf(room, false); if (c0 && c0.who.has(p.id)) caveLeave(room, p); }      // (a second hello from the same player, after a new connection: what he held before is gone)
  const c = caveOf(room, true), gen = !c.seeded; c.seeded = true;                           // (the first one in builds the rocks)
  c.who.add(p.id);
  const add = [];
  if (Array.isArray(olds)) olds.slice(0, 300).forEach(function (id) { const it = c.items.get(id); if (it && it.org === p.id && !it.hold) { c.items.delete(id); add.push(['rm', id]); } });          // (v326: his loose things from before the connection was lost: he tells them again under new names)
  if (Array.isArray(mine)) mine.slice(0, 8).forEach(function (a) {
    const it = caveNew(p, a); if (!it || c.items.has(it.id) || it.hold !== p.id || !caveRoom(c, p, it.k, add)) return;
    c.items.set(it.id, it); add.push(['pu'].concat(a));
  });
  const items = [], rocks = [];
  c.items.forEach(function (it) { if (it.k !== 'o' || it.hold) items.push(caveItemWire(it)); }); c.items.forEach(function (it) { if (it.k === 'o' && !it.hold) items.push(caveItemWire(it)); });
  c.rocks.forEach(function (r) { rocks.push(r.w); });
  if (p.conn) p.conn.send({ t: 'cvall', gen: gen, items: items, rocks: rocks, who: Array.from(c.who) });
  add.unshift(['jn', p.id]);
  caveSend(room, c, { t: 'cv', f: p.id, a: add }, p.id);
}
function caveLeave(room, p) {                            // p left the cave (or the connection died): what he held or wore is gone, the rest he let go of is looked after by the player with the lowest id
  const c = room && room.cave; if (!c || !c.who.has(p.id)) return;
  c.who.delete(p.id);
  const out = [['lv', p.id]];
  c.items.forEach(function (it, id) {
    if (it.hold === p.id || (it.k === 'b' && it.kp === p.id && !it.hold && it.org === p.id)) { c.items.delete(id); out.push(['rm', id]); }        // (what he held is gone; his own bag he left on the floor goes home with him)
    else if (it.k === 'b' && it.kp === p.id && !it.hold) it.kp = 0;                                                                        // (a bag he took from somebody and left lying about stays, and goes to whoever picks it up next, ores and all)
  });
  let heir = 0; c.who.forEach(function (id) { if (!heir || id < heir) heir = id; });
  if (!heir) { room.cave = null; return; }
  const ad = []; c.items.forEach(function (it) { if (it.sim === p.id) { it.sim = heir; ad.push(it.id); } });
  if (ad.length) out.push(['ad', heir, ad]);
  caveSend(room, c, { t: 'cv', f: p.id, a: out });
}
function caveOps(p, ops) {
  const room = p.room; if (!room) return;
  if (ops.length && Array.isArray(ops[0]) && ops[0][0] === 'hi') { caveHello(p, ops[0][1], ops[0][2]); return; }
  const c = caveOf(room, false); if (!c || !c.who.has(p.id)) return;
  const out = [], all = [];                                       // out: told to the others; all: told to everybody, the sender too
  for (let n = 0; n < ops.length; n++) {
    const a = ops[n]; if (!Array.isArray(a) || typeof a[0] !== 'string') continue;
    switch (a[0]) {
      case 'by': caveLeave(room, p); return;
      case 'pu': {                                                // a new thing (a pickaxe taken off the rack, an ore that flew out of a rock...)
        const it = caveNew(p, a.slice(1)); if (!it || c.items.has(it.id) || !caveRoom(c, p, it.k, all)) break;
        c.items.set(it.id, it); out.push(a);
        break;
      }
      case 'gr': {                                                // a grab: the first one that arrives holds it, whoever had it before lets go
        const it = c.items.get(a[1]); if (!it) { if (typeof a[1] === 'string' && p.conn) p.conn.send({ t: 'cv', f: 0, a: [['rm', a[1]]] }); break; }
        const hand = a[2] === 1 ? 1 : (a[2] === 0 ? 0 : -1), w = a[3] === 1 ? 1 : 0, exp = Number.isInteger(a[4]) ? a[4] : 0;        // exp: who the grabber saw holding it (0: nobody)
        if (hand < 0 && !w) break;
        if (it.org !== p.id && it.lo && it.lo.has(p.id) && !it.hold) it.org = p.id;                    // (v332: out of a Mother Lode's pile: the first one who takes it has it, and it is his from then on)
        if (it.org !== p.id) {                                      // (v260) nobody takes what is another player's: it stays where it is (in his paw, on his back, on the floor), and the grabber is told how things stand
          if (p.conn) p.conn.send({ t: 'cv', f: 0, a: [['rj', it.id, it.hold, it.hand, it.w, it.kp, it.o, r3(it.x), r3(it.y), r3(it.z), it.q[0], it.q[1], it.q[2], it.q[3]]] });
          break;
        }
        if (it.hold !== exp && it.hold !== p.id) {                  // somebody else got there first (a grab or a let go that arrived before this one): this grab is lost, and the grabber is told how things stand
          if (p.conn) p.conn.send({ t: 'cv', f: 0, a: [['rj', it.id, it.hold, it.hand, it.w, it.kp, it.o, r3(it.x), r3(it.y), r3(it.z), it.q[0], it.q[1], it.q[2], it.q[3]]] });
          break;
        }
        it.hold = p.id; it.hand = hand; it.w = w; it.sim = p.id; it.r = 0;
        if (it.k === 'b') it.kp = p.id;                           // the ores in a bag go with it
        if (it.lo) { it.lo = null; all.push(['ow', it.id, p.id, hand, w, it.kp, it.o, p.id]); } else all.push(['ow', it.id, p.id, hand, w, it.kp, it.o]);
        break;
      }
      case 'dr': {                                                // let go: from here it is simulated by the one who let go
        const it = c.items.get(a[1]); if (!it || it.hold !== p.id) break;
        if (!cnum(a[2], WORLD) || !cnum(a[3], WORLD) || !cnum(a[4], WORLD)) break;
        const q = caveQuat(a, 5); if (!q) break;
        it.hold = 0; it.hand = -1; it.w = 0; it.sim = p.id; it.r = 0; it.x = a[2]; it.y = a[3]; it.z = a[4]; it.q = q;
        out.push(['dr', it.id, r3(it.x), r3(it.y), r3(it.z), q[0], q[1], q[2], q[3]]);
        break;
      }
      case 'we': {                                                // a bag let go behind your back: it is on your back
        const it = c.items.get(a[1]); if (!it || it.hold !== p.id || it.k !== 'b') break;
        it.hand = -1; it.w = 1; out.push(['we', it.id]);
        break;
      }
      case 'bt': {                                                // (v326) hung on the belt (0 left, 1 right)
        const it = c.items.get(a[1]); if (!it || it.hold !== p.id || it.k === 'b') break;
        it.hand = -1; it.w = a[2] ? 3 : 2; out.push(['bt', it.id, a[2] ? 1 : 0]);
        break;
      }
      case 'ask': {                                               // (v326) a player whose screen does not have a thing (or has it wrong) asks what it is
        if (!Array.isArray(a[1]) || !p.conn) break; const l = [];
        a[1].slice(0, 60).forEach(function (id) { if (typeof id !== 'string') return; const it = c.items.get(id); l.push(it ? ['it'].concat(caveItemWire(it)) : ['rm', id]); });
        if (l.length) p.conn.send({ t: 'cv', f: -1, a: l });
        break;
      }
      case 'mv': {                                                // where the loose things this player simulates are now: [sid, x, y, z, rest, qx, qy, qz, qw] (no quaternion for an ore)
        if (!Array.isArray(a[1])) break;
        const rows = [];
        a[1].slice(0, CAVE_BATCH).forEach(function (r) {
          if (!Array.isArray(r)) return;
          const it = c.items.get(r[0]); if (!it || it.sim !== p.id || it.hold) return;
          if (!cnum(r[1], WORLD) || !cnum(r[2], WORLD) || !cnum(r[3], WORLD)) return;
          it.x = r[1]; it.y = r[2]; it.z = r[3]; it.r = r[4] ? 1 : 0;
          if (r.length >= 9) { const q = caveQuat(r, 5); if (q) it.q = q; }
          rows.push([it.id, r3(it.x), r3(it.y), r3(it.z), it.r].concat(r.length >= 9 ? it.q : []));
        });
        if (rows.length) out.push(['mv', rows]);
        break;
      }
      case 'rm': {                                                // gone: stored in a bag, sold, put back
        const it = c.items.get(a[1]); if (!it || (it.hold !== p.id && it.sim !== p.id && it.kp !== p.id)) break;
        c.items.delete(it.id); out.push(['rm', it.id]);
        break;
      }
      case 'bg': {                                                // what is in a bag, from the one whose bag it is now
        const it = c.items.get(a[1]); if (!it || it.k !== 'b' || it.kp !== p.id) break;
        const o = caveOres(a[2]); if (!o) break;
        it.o = o; out.push(['bg', it.id, o]);
        break;
      }
      case 'rp': {                                                // rocks: [id, x, y, z, scale, sx, sy, sz, turn, shape, hp, max]
        if (!Array.isArray(a[1])) break;
        const add = [];
        a[1].slice(0, 50).forEach(function (r) {
          if (!Array.isArray(r) || r.length < 12 || typeof r[0] !== 'string' || !SID_RE.test(r[0]) || r[0].split('.')[0] !== String(p.id) || c.rocks.has(r[0]) || c.rocks.size >= CAVE_ROCKS) return;
          for (let i = 1; i < 10; i++) if (!cnum(r[i], WORLD)) return;
          if (!Number.isInteger(r[9]) || r[9] < 0 || r[9] > 7 || !cnum(r[10], 8000) || !cnum(r[11], 8000) || r[11] < 1) return;
          const w = r.slice(0, 12).map(function (v, i) { return i === 0 ? v : r3(v); });
          c.rocks.set(w[0], { id: w[0], hp: w[10], w: w }); add.push(w);
        });
        if (add.length) out.push(['rp', add]);
        break;
      }
      case 'fm': if (cnum(a[1], WORLD) && cnum(a[2], WORLD) && cnum(a[3], 1000) && Number.isInteger(a[4]) && a[4] >= 0 && a[4] < 5 && cnum(a[5], WORLD) && cnum(a[6], WORLD) && cnum(a[7], WORLD)) out.push(['fm', a[1], a[2], a[3], a[4], p.id, a[5], a[6], a[7]]); break;          // (v333) where the Chained One of the ice caves is, told by the one who works it out
      case 'lo': {                                                // (v332) the ores that spilled out of a Mother Lode, told by the one who broke it: everybody who hit it may take them
        const L = c.lode; if (!L || L.p !== p.id || Date.now() - L.t > 15000 || !Array.isArray(a[1])) break;
        c.lode = null; const ids = a[1].slice(0, 14).filter(function (id) { const it = typeof id === 'string' ? c.items.get(id) : null; if (!it || it.k !== 'o' || it.org !== p.id || it.hold) return false; it.lo = L.who; return true; });
        if (ids.length) all.push(['lo', ids, Array.from(L.who)]);
        break;
      }
      case 'rh': {                                                // a hit on a rock: the server keeps the hit points, so a rock two players hit together breaks once
        const r = c.rocks.get(a[1]); if (!r || !cnum(a[2], 250) || a[2] <= 0) break;
        r.hp -= a[2]; if (r.w[4] > 1) (r.by = r.by || new Set()).add(p.id);                    // (v332: a Mother Lode, over 1 in size: who worked on it)
        if (r.hp <= 0) { if (r.by) c.lode = { p: p.id, who: r.by, t: Date.now() }; c.rocks.delete(r.id); all.push(['rb', r.id, p.id]); } else { r.w[10] = r.hp; all.push(['rh', r.id, r3(r.hp), p.id]); }
        break;
      }
    }
  }
  if (out.length) caveSend(room, c, { t: 'cv', f: p.id, a: out }, p.id);
  if (all.length) caveSend(room, c, { t: 'cv', f: p.id, a: all });
}

setInterval(function () {                                       // (v326) every 2.5 seconds: who holds what in the cave, so that a screen that missed something puts itself right
  rooms.forEach(function (room) {
    const c = room.cave; if (!c || !c.who.size) return; const l = []; c.items.forEach(function (it) { if (it.hold) l.push([it.id, it.hold, it.hand, it.w]); });
    caveSend(room, c, { t: 'cv', f: -1, a: [['hd', l]] });
  });
}, 2500);

/* ------------------------------------------------------------------ the lift (one cab per room, run here so every player sees the same one) */
// Stops: L1 the lobby (y 0), B1 the shop (y -8), B2 the Backrooms (the cab rides down to y -16 and is then set down in the Backrooms' own lift bay, 66.9 m east),
// The state machine is the same one the game used to run on each player's own screen: doors close (1.4 s), the cab moves (6.5 s per 8 m, eased), doors open (1.4 s).
const LIFT_Y = { lobby: 0, shop: -8, br: -16 };
const LIFT_BR_OX = 66.9, LIFT_DOOR_S = 1.4 / 1.2, LIFT_FLOOR_S = 6.5 / 1.2, LIFT_REACH = 16;   // (both lifts 20% faster)
const LIFT_B_DZ = 3.5;   // lift B (id 1) stands this far south of lift A; it only serves the lobby and the shop   // a request only counts from a player within 16 m of the cab or of one of its call buttons
function liftNew(id) {
  return { id: id || 0, at: 'lobby', dest: 'lobby', st: 'idle', p: 1, tm: 0, dur: 6.5, from: 0, to: 0, seq: 0, t0: Date.now(), sentAt: 0 };
}
function liftMsg(L, full) {
  const r = function (v) { return Math.round(v * 1000) / 1000; };
  return { t: 'lift', id: L.id, full: !!full, seq: L.seq, at: L.at, dest: L.dest, st: L.st, p: r(L.p), tm: r(L.tm), dur: r(L.dur), from: L.from, to: L.to };
}
function liftAnnounce(room, L) {                                // a phase change: tell everybody at once
  L.seq++; L.sentAt = Date.now();
  broadcast(room, liftMsg(L, false));
}
function liftCab(L) {                                           // where the cab is right now: [x, y, z] of its middle
  let ox = 0, y;
  if (L.st === 'moving') { const u = Math.min(1, L.tm / L.dur); y = L.from + (L.to - L.from) * (u * u * (3 - 2 * u)); }
  else if (L.at === 'br') { ox = LIFT_BR_OX; y = 0; }
  else y = LIFT_Y[L.at];
  return [-15.25 + ox, y + 1.4, -1 + L.id * LIFT_B_DZ];
}
function liftNear(room, p, L) {
  const s = p.state;
  if (!s) return false;
  const c = liftCab(L), bz = L.id ? -1 + LIFT_B_DZ + 1.87 : -3.05;
  const spots = [c, [-12.9, 1.25, bz], [-12.9, -6.75, bz]];
  if (!L.id) spots.push([-12.9 + LIFT_BR_OX, 1.25, -3.05]);
  for (let i = 0; i < spots.length; i++) if (Math.hypot(s[0] - spots[i][0], s[1] - spots[i][1], s[2] - spots[i][2]) <= LIFT_REACH) return true;
  return false;
}
function liftRequest(room, p, dest, id) {                       // a player pressed a button
  const L = id === 1 ? room.lift2 : room.lift;
  if (dest === 'br') return;                                     // (the Backrooms are gone)
  if (typeof dest !== 'string' || !Object.prototype.hasOwnProperty.call(LIFT_Y, dest)) return;
  if (L.st !== 'idle') return;                                  // the buttons are dead while the cab is busy
  if (!liftNear(room, p, L)) return;
  if (dest === L.at) { if (L.p < 1) { L.st = 'opening'; liftAnnounce(room, L); } return; }
  L.dest = dest; L.st = 'closing';
  liftAnnounce(room, L);
}
function liftStep(room, L, dt) {
  if (L.st === 'closing') {
    L.p = Math.max(0, L.p - dt / LIFT_DOOR_S);
    if (L.p <= 0) {
      L.st = 'moving'; L.tm = 0;
      L.from = LIFT_Y[L.at];                                    // leaving the Backrooms: the cab goes back into the shaft at its stop (B2)
      L.to = LIFT_Y[L.dest];
      L.dur = LIFT_FLOOR_S * Math.pow(Math.max(0.5, Math.abs(L.to - L.from) / 8), 0.7);
      liftAnnounce(room, L);
    }
  } else if (L.st === 'moving') {
    L.tm += dt;
    if (L.tm >= L.dur) { L.tm = L.dur; L.at = L.dest; L.st = 'opening'; L.p = 0; liftAnnounce(room, L); }
  } else if (L.st === 'opening') {
    L.p = Math.min(1, L.p + dt / LIFT_DOOR_S);
    if (L.p >= 1) { L.st = 'idle'; liftAnnounce(room, L); }
  }
}
setInterval(function () {
  const now = Date.now();
  rooms.forEach(function (room) {
    [room.lift, room.lift2].forEach(function (L) {
      const dt = Math.min(0.25, Math.max(0, (now - L.t0) / 1000));
      L.t0 = now;
      if (L.st === 'idle') return;
      liftStep(room, L, dt);
      if (L.st !== 'idle' && now - L.sentAt >= 200) { L.sentAt = now; broadcast(room, liftMsg(L, false)); }   // a steady correction while it runs
    });
  });
}, 50);


/* ------------------------------------------------------------------ the voting hall (north of the lobby): the queue, the votes and the rounds */
const VOTE_SCALE = Math.max(0.02, Math.min(1, +process.env.VOTE_SCALE || 1));   // (tests shorten every timer with this)
const HALL = { x0: -7.1, x1: 7.1, z0: -23.1, z1: -10.25, y0: -2, y1: 8 };     // a head inside this box is in the hall (and in the queue)
const ROUND_CAP = { kill: 360000, mon: 600000, ai: 600000 };           // round time limits in ms: KILL THE NPCS 6 minutes, 1 MONSTER 10 minutes minus 1 minute for every generator that runs (and then the monster wins: the foxes had to run the 5 generators)
function genCountOf(mask) { let n = 0; for (let i = 0; i < 5; i++) if (mask & (1 << i)) n++; return n; }
function genMode(r) { return !!r && (r.mode === 'mon' || r.mode === 'ai'); }                 // the modes with the 5 generators (1 MONSTER and AI MONSTER)
function roundCap(r) { return ROUND_CAP[r.mode] - (genMode(r) ? 60000 * genCountOf(r.gens | 0) : 0); }
/* ---- VOTE ENGINE (the same code runs in the server for a room and in the page when you play alone) ----
   Players standing in the voting hall form a queue (in the order they walked in). The map vote waits for the first vote; that
   starts a 12 s timer (or, when everybody in the hall picks the same map, it moves on at once); the most-voted map wins (a tie is drawn at random). Then the three game modes are offered (KILL THE NPCS,
   1 MONSTER and AI MONSTER; 1 MONSTER needs at least two players in the hall). The first mode vote starts its own 8 s timer. The round
   starts at once for everybody who is in the hall at that moment. */
function makeVote(env) {
  const S = env.scale || 1;
  const T_MAP = 12000 * S, T_MODE = 8000 * S, T_IDLE = 40000 * S, T_READY = 0;     // 12 s to vote for a map, 8 s for a mode, then the round starts at once
  const MAPS = ['forest', 'station', 'park'], MODES = ['kill', 'mon', 'ai'];
  const st = { ph: 'map', t0: 0, dur: 0, votes: {}, q: [], all: [], mapWin: null, modeWin: null, readyAt: 0, idleAt: 0, round: null, seq: 0, lastMon: 0 };
  let lastSig = '';
  function reset() { st.ph = 'map'; st.t0 = 0; st.dur = 0; st.votes = {}; st.mapWin = null; st.modeWin = null; st.readyAt = 0; st.idleAt = 0; st.round = null; }
  function kindOf() { return st.ph === 'map' ? 'map' : st.ph === 'mode' ? 'mode' : null; }
  function voted(kind) { let n = 0; for (const id in st.votes) if (st.votes[id][kind]) n++; return n; }
  function unanimous(kind) {                                                        // EVERYBODY in the game (not only the hall) has picked the very same option
    if (!st.all.length) return false;
    const first = st.votes[st.all[0]] && st.votes[st.all[0]][kind];
    if (!first) return false;
    return st.all.every(function (id) { return st.votes[id] && st.votes[id][kind] === first; });
  }
  function tally(kind) {
    const opts = kind === 'map' ? MAPS : MODES, c = {};
    opts.forEach(function (o) { c[o] = 0; });
    for (const id in st.votes) { const v = st.votes[id][kind]; if (v && c[v] !== undefined) c[v]++; }
    return c;
  }
  function pick(kind) {
    const c = tally(kind), opts = kind === 'map' ? MAPS : MODES;
    let best = -1, top = [];
    opts.forEach(function (o) { if (c[o] > best) { best = c[o]; top = [o]; } else if (c[o] === best) top.push(o); });
    return top[Math.floor(env.rand() * top.length) % top.length];
  }
  function setQueue(ids, all) {                                                      // ids: who stands in the hall (the round's players); all: everybody in the game (they all vote)
    all = all || ids;
    const same = ids.length === st.q.length && ids.every(function (v, i) { return v === st.q[i]; }) && all.length === st.all.length && all.every(function (v, i) { return v === st.all[i]; });
    if (same) return;
    st.q = ids.slice(); st.all = all.slice();
    const set = {};
    all.forEach(function (i) { set[i] = true; });
    for (const id in st.votes) if (!set[id]) delete st.votes[id];                 // somebody who leaves the game takes their vote with them
    if (st.ph === 'round') return;
    if (!ids.length && st.ph !== 'ready') { reset(); return; }                      // an empty hall starts over
    const k = kindOf();
    if (k && st.t0 && !voted(k)) { st.t0 = 0; st.dur = 0; st.idleAt = env.now(); }  // the last vote left: the timer waits for the next one
    if (st.ph === 'mode' && st.modeWin === null && ids.length < 2) { for (const id in st.votes) if (st.votes[id].mode === 'mon') delete st.votes[id].mode; }
  }
  function vote(id, kind, val) {
    if (st.ph === 'round' || st.ph === 'ready') return false;
    if (kind !== kindOf()) return false;
    if (st.all.indexOf(id) < 0) return false;                                          // anybody in the game may vote, in the hall or not
    if ((kind === 'map' ? MAPS : MODES).indexOf(val) < 0) return false;
    if (kind === 'mode' && val === 'mon' && st.q.length < 2) return false;           // 1 MONSTER needs two
    const v = st.votes[id] || (st.votes[id] = {});
    if (v[kind] === val) delete v[kind]; else v[kind] = val;                          // pressing the same button again takes the vote back
    if (!st.t0 && voted(kind)) { st.t0 = env.now(); st.dur = kind === 'map' ? T_MAP : T_MODE; }   // SOMEBODY voted: 12 s (map) / 8 s (mode)
    else if (st.t0 && !voted(kind)) { st.t0 = 0; st.dur = 0; st.idleAt = env.now(); }
    tick();                                                                           // (moves on at once when everybody agrees)
    return true;
  }
  function tick() {
    const now = env.now();
    if ((st.ph === 'map' || st.ph === 'mode') && !st.q.length && (st.t0 || st.ph === 'mode' || Object.keys(st.votes).length)) { reset(); st.idleAt = now; }   // an empty hall starts over
    if (st.ph === 'map' || st.ph === 'mode') {
      if (st.t0 && unanimous(st.ph)) st.dur = 0;                                    // everybody picked the same: no need to wait for the timer
      if (st.t0 && now - st.t0 >= st.dur) {
        if (st.ph === 'map') {
          st.mapWin = pick('map'); st.ph = 'mode'; st.t0 = 0; st.dur = 0; st.idleAt = now;
          for (const id in st.votes) delete st.votes[id].mode;
        } else {
          let w = pick('mode');
          if ((w === 'mon') && st.q.length < 2) w = 'kill';
          st.modeWin = w; st.ph = 'ready'; st.readyAt = now + T_READY; st.t0 = 0;
        }
      } else if (!st.t0 && st.ph === 'mode' && st.q.length && now - st.idleAt >= T_IDLE) {   // nobody picks a mode: the simple one
        st.modeWin = 'kill'; st.ph = 'ready'; st.readyAt = now + T_READY;
      }
    }
    if (st.ph === 'ready' && now >= st.readyAt) {                                    // (no countdown: the round starts in the same tick)
      let ids = st.q.slice();
      let mode = st.modeWin;
      if (!ids.length) { reset(); return; }
      if ((mode === 'mon') && ids.length < 2) mode = 'kill';
      let mon = 0;
      if (mode === 'mon') {                                    // the monster is chosen in turns: p1, p2, p3, then p1 again (the next player after the last monster; the lowest if there is none)
        const order = ids.slice().sort(function (a, b) { return a - b; });
        mon = order.find(function (id) { return id > st.lastMon; }) || order[0];
        st.lastMon = mon;
      }
      st.round = { map: st.mapWin, mode: mode, ids: ids, mon: mon, t0: now, gens: 0, gp: null };       // (gens: which of the 5 generators run, gp: where they stand)
      st.ph = 'round';
      st.votes = {};
      if (env.onRound) env.onRound(st.round);
    }
  }
  function endRound(why, who) {
    if (st.ph !== 'round') return;
    const r = st.round;
    reset();
    st.idleAt = env.now();
    if (env.onEnd) env.onEnd({ why: why, who: who || 0, map: r.map, mode: r.mode, ids: r.ids, mon: r.mon });
  }
  function snap() {
    const now = env.now();
    const v = {};
    for (const id in st.votes) v[id] = [st.votes[id].map || '', st.votes[id].mode || ''];
    let rem = 0;
    if (st.ph === 'ready') rem = Math.max(0, st.readyAt - now);
    else if (st.t0) rem = Math.max(0, st.dur - (now - st.t0));
    return {
      t: 'vote', ph: st.ph, rem: Math.round(rem / S), q: st.q.slice(), v: v, mapWin: st.mapWin, modeWin: st.modeWin,
      can: st.q.length >= 2, round: st.round ? { map: st.round.map, mode: st.round.mode, ids: st.round.ids, mon: st.round.mon, g: genCountOf(st.round.gens | 0), el: Math.round((now - st.round.t0) / S) } : null
    };
  }
  // true when a message is worth sending: something changed, or a running timer crossed into a new whole second
  function changed() {
    const s = snap();
    const sig = [s.ph, Math.ceil(s.rem / 1000), s.q.join(','), JSON.stringify(s.v), s.mapWin, s.modeWin, s.round ? s.round.el >> 10 : ''].join('|');
    if (sig === lastSig) return null;
    lastSig = sig;
    return s;
  }
  return { st: st, setQueue: setQueue, vote: vote, tick: tick, endRound: endRound, snap: snap, changed: changed, tally: tally, reset: reset, MAPS: MAPS, MODES: MODES };
}

function voteNew(room) {
  const V = makeVote({
    now: Date.now, rand: Math.random, scale: VOTE_SCALE,
    onRound: function (r) { room.loo = null; if (r.mode === 'kill' || r.mode === 'ai') r.own = pickOwner(room, r); broadcast(room, roundMsg(room)); },
    onEnd: function (e) { broadcast(room, { t: 'roundend', why: e.why, who: e.who, map: e.map, mode: e.mode, mon: e.mon }); }
  });
  return V;
}
/* KILL THE NPCS: the server owns the NPCs. It names one player in the round whose game walks them (the maps' walls live in the game, so that is where they can be moved),
   keeps their latest state, hands it to everybody else, decides who may do what to them, and ends the round itself when the last one is dead. If that player leaves or
   dies, the next one takes over from the state the server holds. */
const NPC_MAX = 16, NPC_ACTS = { hit: 1, carry: 1, drop: 1, fling: 1, rip: 1, spear: 1, snap: 1, crush: 1, eat: 1 };
function pickOwner(room, r) {
  const ok = function (id) { const q = room.players.get(id); return !!(q && q.conn && !(r.out && r.out[id])); };
  if (r.own && r.ids.indexOf(r.own) >= 0 && ok(r.own)) return r.own;
  for (let i = 0; i < r.ids.length; i++) if (ok(r.ids[i])) return r.ids[i];
  return 0;
}
function roundMsg(room) {
  const r = room.vote.st.round;
  return { t: 'round', map: r.map, mode: r.mode, ids: r.ids, mon: r.mon, own: r.own || 0, el: Math.round((Date.now() - r.t0) / VOTE_SCALE) };
}
function inHall(p) {
  const s = p.state;
  return !!(p.conn && s && s[0] > HALL.x0 && s[0] < HALL.x1 && s[2] > HALL.z0 && s[2] < HALL.z1 && s[1] > HALL.y0 && s[1] < HALL.y1);
}
function inRound(p) {
  const r = p.room.vote && p.room.vote.st.round;
  return !!(r && r.ids.indexOf(p.id) >= 0 && !(r.out && r.out[p.id]));      // (somebody who died and went back to the lobby is out of the round)
}
function voteStep(room) {
  const now = Date.now(), V = room.vote, ids = [], all = [];
  room.players.forEach(function (p) {
    if (p.conn) all.push(p.id);                                // everybody connected votes, wherever they stand
    if (inHall(p)) { if (!p.qAt) p.qAt = now; ids.push(p); } else p.qAt = 0;
  });
  ids.sort(function (a, b) { return a.qAt - b.qAt || a.id - b.id; });
  all.sort(function (a, b) { return a - b; });
  V.setQueue(ids.map(function (p) { return p.id; }), all);
  V.tick();
  const r = V.st.round;
  if (r) {                                                     // a round is on: is it over?
    const el = now - r.t0;
    const who = r.ids.map(function (i) { return room.players.get(i); }).filter(function (q) { return q && q.conn; });
    const isOut = function (q) { return !!(r.out && r.out[q.id]); };      // died, and was sent back to the lobby 5 s later
    if (r.mode === 'kill' || r.mode === 'ai') { const o = pickOwner(room, r); if (o !== r.own) { r.own = o; broadcast(room, { t: 'nown', id: o }); if (r.npc) broadcast(room, { t: 'nb', b: r.npc }); } }
    if (!who.length) V.endRound('empty');
    else if (r.mode === 'kill' && who.every(isOut)) V.endRound('allout');
    else if (genMode(r) && r.gens === 31) V.endRound('escaped', r.mon);                           // every generator runs: the foxes escape
    else if (el > roundCap(r) * VOTE_SCALE) V.endRound('time', (r.mode === 'mon') ? r.mon : 0);
    else if (r.mode === 'ai') {                                                                   // AI MONSTER: everybody is a fox; the monster is a program in each game. The round is lost when every fox is dead
      if (el > 5000 * VOTE_SCALE && who.every(function (q) { return isOut(q) || (q.state && (q.state[29] & 128)); })) V.endRound('monster', 0);
    }
    else if (r.mode === 'mon') {
      const mon = room.players.get(r.mon);
      const foxes = who.filter(function (q) { return q.id !== r.mon; });
      if (!mon || !mon.conn) V.endRound('monlost');
      else if (!foxes.length) V.endRound('foxesgone');
      else if (el > 5000 * VOTE_SCALE && foxes.every(function (q) { return isOut(q) || (q.state && (q.state[29] & 128)); })) V.endRound('monster', r.mon);
    }
  }
  const s = V.changed();
  if (s) broadcast(room, s);
}
setInterval(function () { rooms.forEach(voteStep); }, 250);

/* ------------------------------------------------------------------ state validation */
function num(v, lim) { return typeof v === 'number' && isFinite(v) && Math.abs(v) <= lim; }
// the pose flags in slot 29 are a bit field and the game keeps adding bits (bit 26 is the snapper, bit 27 is Sen's Darkness, v239). A pose with a flag above this limit is thrown away whole, so the player freezes on everybody else's screen:
// v239 shipped with the limit at 2^27 - 1 and Darkness (2^27) made the server drop every update. Keep this high; the client reads the flags with `| 0`, so 31 bits is the most that is safe to use.
const FLAG_MAX = 2147483647;                                          // (v316: bit 30 is the Hollow Maw; the client reads the flags with `| 0`, which is right up to here)
const STATE_LEN = 33;
// (v256) Darkness voice lines, rolled here so the whole room hears the same one: an erase kill plays line 1 with a 1 in 4 chance and line 2 with a 1 in 3 chance (never both); turning into Darkness plays line 3 with a 1 in 3 chance
const VOICE1_MS = 4200;                                                // line 1 ("Aren't you tired of fighting?") is 4.13 s long
function voiceRoll() {
  const r = Math.random();
  return r < 1 / 4 ? 1 : r < 1 / 4 + 1 / 3 ? 2 : 0;                    // the two can never come together (one voice at a time), so line 1 is exactly 1 in 4 and line 2 exactly 1 in 3
}
// state array: [0..2] head pos, [3..6] head quat, [7..9] left pos, [10..13] left quat, [14..16] right pos, [17..20] right quat,
//              [21] body yaw, [22] lean, [23..25] left curl, [26..28] right curl, [29] flags, [30..32] reserved
function validState(a, prev, dt) {
  if (!Array.isArray(a) || a.length !== STATE_LEN) return null;
  const s = new Array(STATE_LEN);
  for (let i = 0; i < STATE_LEN; i++) {
    const v = a[i];
    if (!num(v, i < 21 ? WORLD : (i === 29 ? FLAG_MAX : (i === 32 ? 1100000000 : (i >= 29 ? 100000 : 1000))))) return null;   // (slots 29..32 are flags and codes: the flags in slot 29 may use up to 30 bits (FLAG_MAX), a tear code up to about 4200; v319: slot 32 also tells which body or piece each paw carries, 20 bits above the thousands)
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
    const shy = (s[29] & 32) && (Math.round((s[32] - Math.floor(s[32])) * 100) & 96) === 96;          // (v341: the Shy Guy's arms are 2 m long)
    const far = shy || (s[29] & 335544320) === 335544320 ? MAX_REACH * 1.6 : (s[29] & 1140850688) === 1073741824 ? MAX_REACH * 1.33 : MAX_REACH;       // (v313: the Misplaced's arms are 45% longer)
    if (d > far) { const k = far / d; s[h] = s[0] + dx * k; s[h + 1] = s[1] + dy * k; s[h + 2] = s[2] + dz * k; }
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
    case 'mvo': {                                              // (v261) a monster's voice line (the monster's screen rolled the chance): only from a live monster, at most one every 1.5 s, told to the whole room
      if (!p || !p.room || !p.state || !((p.state[29] | 0) & 32) || ((p.state[29] | 0) & 128)) return;
      const k = m.k | 0; if (k < 1 || k > 3 || m.k !== k) return;
      const nw = Date.now(); if (p.mvAt && nw - p.mvAt < 1500) return; p.mvAt = nw;
      broadcast(p.room, { t: 'mvo', k: k, by: p.id });
      return;
    }
    case 'mim': {                                              // (v312) the Misplaced is a thing now (k: which, p: [x, y, z, turn]), or has come out of it (k: -1): only from a live monster of that kind, near where it stands; told to the others
      if (!p || !p.room || !p.state || !((p.state[29] | 0) & 32) && m.k !== -1) return;
      const k = m.k; if (!Number.isInteger(k) || k < -1 || k > 40) return;
      const nw = Date.now(); if (k >= 0 && p.mim && p.mim.k === k && p.mimAt && nw - p.mimAt < 300) return;
      if (k < 0) { if (!p.mim) return; p.mim = 0; broadcast(p.room, { t: 'mim', id: p.id, k: -1 }, p.id); return; }
      const q = m.p; if (((p.state[29] | 0) & 335544320) !== 335544320 || ((p.state[29] | 0) & 128)) return;
      if (!Array.isArray(q) || q.length !== 4 || !q.every(function (v) { return typeof v === 'number' && isFinite(v); }) || Math.abs(q[3]) > 100000) return;
      q[3] = Math.round(Math.atan2(Math.sin(q[3]), Math.cos(q[3])) * 100) / 100;          // (v326: somebody who has turned round many times is still allowed to be a thing)
      if (Math.hypot(q[0] - p.state[0], q[2] - p.state[2]) > 6 || Math.abs(q[1] - p.state[1]) > 5) return;
      p.mimAt = nw; p.mim = { k: k, p: q }; broadcast(p.room, { t: 'mim', id: p.id, k: k, p: q }, p.id);
      return;
    }
    case 'vc': {                                               // (v322) a voice that cannot go straight from headset to headset (two strict routers): { to: [who], q: number, d: up to 6 slices of Opus, base64 }. Passed on as it is, never kept; dropped for somebody whose line is full
      if (!p || !p.room || !Array.isArray(m.to) || m.to.length < 1 || m.to.length > 16 || !Array.isArray(m.d) || m.d.length < 1 || m.d.length > 6 || !m.d.every(function (v) { return typeof v === 'string' && v.length < 900; })) return;
      const o = JSON.stringify({ t: 'vc', f: p.id, q: m.q | 0, d: m.d }); new Set(m.to).forEach(function (i) { const q = Number.isInteger(i) && i !== p.id ? p.room.players.get(i) : null; if (q && q.conn) q.conn.send(o, true); });
      return;
    }
    case 'rtc': {                                              // voice chat set-up between two players of the same room (offers, answers): passed on as it is, never stored
      if (!p || !p.room || !Number.isInteger(m.to) || typeof m.d !== 'string' || m.d.length > 7000 || (m.k !== 'o' && m.k !== 'a')) return;
      const o = p.room.players.get(m.to);
      if (!o || !o.conn || o.id === p.id) return;
      o.conn.send({ t: 'rtc', f: p.id, k: m.k, d: m.d });
      return;
    }
    case 'pet': {                                              // (v280) Bramble: the state of a player's pet pet: { s: [mode, act, x, y, z, yaw, spd, slot, cs, happy] } or { s: null } when he is put away. Checked, kept for the ones who join later, and told to the others in the room
      if (!p || !p.room) return;
      let s = null;
      if (m.s !== null) {
        if (!Array.isArray(m.s) || m.s.length < 10 || m.s.length > 12 || !m.s.every(function (v) { return typeof v === 'number' && isFinite(v) && Math.abs(v) < 5000; })) return;
        s = m.s.map(function (v) { return Math.round(v * 1000) / 1000; });
        if (s[0] < 0 || s[0] > 4 || s[1] < 0 || s[1] > 9) return;
      }
      const nw = Date.now(); if (s && p.petAt && nw - p.petAt < 120) return; p.petAt = nw;
      if (s === null && !p.pet) return;
      p.pet = s || undefined;
      broadcast(p.room, { t: 'pet', id: p.id, s: s }, p.id);
      return;
    }
    case 'pp': {                                               // (v280) somebody pets your Bramble: told to his owner only (at most two a second from one player, the owner must have him out)
      if (!p || !p.room || !Number.isInteger(m.to) || m.to === p.id) return;
      const o = p.room.players.get(m.to);
      if (!o || !o.conn || !o.pet) return;
      const nw = Date.now(); if (p.ppAt && nw - p.ppAt < 450) return; p.ppAt = nw;
      o.conn.send({ t: 'pp', f: p.id });
      return;
    }
    case 'fur': {                                              // the fur colour a survivor picked in the shop: three levels 1 to 9 (red, green, blue), or none for the usual one
      if (!p) return;
      let f = null;
      if (Array.isArray(m.c) && m.c.length === 3 && m.c.every(function (v) { return Number.isInteger(v) && v >= 1 && v <= 9; })) f = m.c.slice();
      const g = Number.isInteger(m.g) && m.g >= 0 && m.g < 32 ? m.g : (p.gear || 0);                      // (v315: and what he wears: a bit each for the scarf, the headphones, the visor, the halo and the crown)
      if (((p.fur || null) === f || (p.fur && f && p.fur.join() === f.join())) && g === (p.gear || 0)) return;
      p.fur = f; p.gear = g; sendRoom(p.room);
      return;
    }
    case 'adm': {                                              // the admin menu: { k: 'list' } or { k: 'freeze' | 'kick' | 'ban', id } (anybody who is not an admin is ignored)
      if (!p || !isAdmin(p)) return;
      if (m.k === 'list') { conn.send(admList(p)); return; }
      if (m.k === 'staff') { conn.send(staffMsg(p)); return; }                                    // the staff room's computer, TV and wall ask for the news
      if (m.k === 'repban' || m.k === 'repno' || m.k === 'repun') { if (Number.isInteger(m.id)) staffAct(p, conn, m); return; }
      if (m.k === 'door') {                                                                     // he is at the staff door: it opens on every screen of his room
        const nw = Date.now(); if (!p.room || (p.doorAt && nw - p.doorAt < 600)) return; p.doorAt = nw;
        broadcast(p.room, { t: 'staffdoor' }, p.id); return;
      }
      if (m.k === 'mug') {                                                                      // what he holds of the coffee things: { h: 0 | 1 | -1 (nothing), l: how full 0..10, c: 0-5 a mug, 6 the scoop, 7 the jug, 8 the cream, 9 the pot, -1 nothing in this paw, q: how it is turned in his paw }
        if (!p.room || [0, 1, -1].indexOf(m.h) < 0 || !Number.isInteger(m.l) || m.l < 0 || m.l > 10 || !Number.isInteger(m.c) || m.c < -1 || m.c > 15) return;
        const q = Array.isArray(m.q) && m.q.length === 4 && m.q.every(function (v) { return typeof v === 'number' && v >= -1 && v <= 1; }) ? m.q.map(function (v) { return Math.round(v * 100) / 100; }) : undefined;
        const nw = Date.now(); if (m.h >= 0 && p.mugAt && nw - p.mugAt < 90) return; p.mugAt = nw;
        broadcast(p.room, { t: 'mug', id: p.id, h: m.h, l: m.l, c: m.c, q: q }, p.id); return;
      }
      if (m.k === 'cof') {                                                                      // the coffee machine of this room: [scoops of beans 0..2, water 0..1, cream 0..1, seconds left of the brewing, the pot 0..1]
        const s = m.s, top = [3, 1, 1, 600, 1, 4];
        if (!p.room || !Array.isArray(s) || (s.length !== 5 && s.length !== 6) || !s.every(function (v, i) { return typeof v === 'number' && v >= 0 && v <= top[i]; })) return;
        p.room.cof = { s: s.map(function (v) { return Math.round(v * 100) / 100; }), at: Date.now() };
        broadcast(p.room, { t: 'cof', s: p.room.cof.s }, p.id); return;
      }
      if (m.k === 'disguise') {                                // { k: 'disguise', on: true | false }: a random callsign for everybody else to see (and the real one back)
        if (typeof m.on !== 'boolean') return;
        if (m.on && !p.disguised) {
          const nm = disguiseName();
          if (!nm) { conn.send({ t: 'admres', k: 'disguise', ok: false, on: false, name: p.name }); return; }
          p.name = nm; p.disguised = true;
          console.log('ADMIN', p.real, 'disguised as', nm);
        } else if (!m.on && p.disguised) {
          p.name = p.real; p.disguised = false;
          console.log('ADMIN', p.real, 'is back');
        }
        sendRoom(p.room);
        conn.send({ t: 'admres', k: 'disguise', ok: true, on: p.disguised, name: p.name });
        return;
      }
      if (m.k === 'bowl') {                                    // { k: 'bowl', on: true | false }: put the Fish Bowl Helmet on or take it off (the roster tells everybody else)
        if (typeof m.on !== 'boolean') return;
        if ((p.bowl === true) !== m.on) { p.bowl = m.on; console.log('ADMIN', p.real, m.on ? 'put on' : 'took off', 'the Fish Bowl Helmet'); sendRoom(p.room); }
        conn.send({ t: 'admres', k: 'bowl', ok: true, on: p.bowl === true });
        return;
      }
      if (m.k === 'owner') {                                   // { k: 'owner', on: true | false }: the OWNER title above his name (only the verified Tobxz: any other admin is answered with no and nothing changes)
        if (typeof m.on !== 'boolean') return;
        if (!senFor(p)) { conn.send({ t: 'admres', k: 'owner', ok: false, on: false }); return; }
        if ((p.owner === true) !== m.on) { p.owner = m.on; console.log('ADMIN', p.real, m.on ? 'put on' : 'took off', 'the OWNER title'); sendRoom(p.room); }
        conn.send({ t: 'admres', k: 'owner', ok: true, on: p.owner === true });
        return;
      }
      if (m.k === 'title') {                                   // { k: 'title', on: true | false }: show the MODERATOR title above his name or hide it (the roster tells everybody else)
        if (typeof m.on !== 'boolean') return;
        if ((p.title === true) !== m.on) { p.title = m.on; console.log('ADMIN', p.real, m.on ? 'put on' : 'took off', 'the MODERATOR title'); sendRoom(p.room); }
        conn.send({ t: 'admres', k: 'title', ok: true, on: p.title === true });
        return;
      }
      if ((m.k !== 'freeze' && m.k !== 'kick' && m.k !== 'ban') || !Number.isInteger(m.id)) return;
      const t = findPlayer(m.id);
      if (!t || t.id === p.id || isAdmin(t)) { conn.send({ t: 'admres', k: m.k, ok: false, name: t ? t.name : '' }); conn.send(admList(p)); return; }
      const nm = t.name, tc = t.conn;
      if (m.k === 'freeze') {                                  // a second freeze lets them go again
        t.frozen = !t.frozen;
        if (t.dev) { if (t.frozen) frozenDevs.add(t.dev); else frozenDevs.delete(t.dev); }
        if (tc) tc.send({ t: 'freeze', on: t.frozen });
        console.log('ADMIN', p.real, t.frozen ? 'froze' : 'unfroze', nm, '(room ' + t.room.code + ')');
        conn.send({ t: 'admres', k: 'freeze', ok: true, name: nm, on: t.frozen });
      } else {
        if (m.k === 'ban') {
          if (!t.dev) { conn.send({ t: 'admres', k: 'ban', ok: false, name: nm }); return; }
          bans.set(t.dev, { name: nm, at: new Date().toISOString(), by: p.real }); saveBans();
        }
        if (t.dev) frozenDevs.delete(t.dev);
        console.log('ADMIN', p.real, m.k === 'ban' ? 'banned' : 'kicked', nm, '(room ' + t.room.code + ')');
        if (tc) tc.send({ t: 'kicked', why: m.k });
        removePlayer(t, m.k === 'ban' ? 'banned' : 'kicked');
        conn.send({ t: 'admres', k: m.k, ok: true, name: nm });
      }
      conn.send(admList(p));
      return;
    }
    case 'report': {                                           // a player reported another one from the shop's leaderboard: it is written to the log and to reports.json
      if (!p || !p.room) return;
      const t = p.room.players.get(m.id | 0);
      if (!t || t.id === p.id) return;
      if (['cheat', 'hate', 'toxic'].indexOf(m.why) < 0) return;                          // (v319: a report says why: CHEATING, HATE SPEECH or TOXICITY)
      const now = Date.now(), mine = (p.reports = (p.reports || []).filter(function (x) { return now - x.at < 3600000; }));
      const dBy = p.dev || claimed.get(String(p.name).toLowerCase()) || '', dOf = t.dev || claimed.get(String(t.name).toLowerCase()) || '';
      const last = lastReport(dBy, p.name, dOf, t.name, now);                             // (the same player only once in 8 hours, whatever name or room either of them has by then)
      if (last || mine.length >= 10) { conn.send({ t: 'reportres', id: t.id, ok: false, left: last ? REPORT_AGAIN - (now - last) : 0 }); return; }      // (and at most 10 an hour)
      mine.push({ id: t.id, at: now });
      addReport({ at: new Date(now).toISOString(), room: p.room.code, by: p.name, byDev: dBy, reported: t.name, reportedDev: dOf, why: m.why });
      conn.send({ t: 'reportres', id: t.id, ok: true });
      return;
    }
    case 'host': {
      if (p) return err(conn, 'ALREADY_IN_ROOM', 'Leave your current room first.');
      const name = cleanName(m.name);
      if (!name) return err(conn, 'BAD_NAME', 'Pick a name (letters, numbers, space, - or _).');
      const dev = cleanDev(m.dev);
      if (isBanned(dev)) return err(conn, 'BANNED', 'You are banned from this server.');
      const blk = nameBlock(name, dev);
      if (blk) return err(conn, 'NAME_TAKEN', blk);
      if (rooms.size >= MAX_ROOMS) return err(conn, 'SERVER_FULL', 'The server is full. Try again later.');
      const code = makeCode();
      if (!code) return err(conn, 'SERVER_FULL', 'Could not make a room code.');
      const room = { code: code, hostId: 0, phase: 'lobby', players: new Map(), createdAt: Date.now(), lift: liftNew(), lift2: liftNew(1) };
      room.vote = voteNew(room);
      rooms.set(code, room);
      claimName(name, dev);
      const np = addPlayer(room, conn, name, dev);
      room.hostId = np.id;
      welcome(np);
      return;
    }
    case 'quick': {                                            // QUICK JOIN: the room with the most people in it that still has space; a new room when nobody is here
      if (p) return err(conn, 'ALREADY_IN_ROOM', 'Leave your current room first.');
      const typed = cleanName(m.name), dev = cleanDev(m.dev);
      if (isBanned(dev)) return err(conn, 'BANNED', 'You are banned from this server.');
      let name = typed;
      if (typed) { const blk = nameBlock(typed, dev); if (blk) return err(conn, 'NAME_TAKEN', blk); claimName(typed, dev); }
      else {                                                   // no name typed: a free Fox name (not reserved)
        if (!dev) return err(conn, 'NAME_TAKEN', 'Reload the game, then try again.');
        for (let i = 0; i < 100; i++) { name = 'Fox' + (10 + Math.floor(Math.random() * 90)); if (!nameTaken(name) && !claimed.has(name.toLowerCase())) break; }
        if (nameTaken(name) || claimed.has(name.toLowerCase())) return err(conn, 'NAME_TAKEN', 'Could not find a free name. Pick one.');
      }
      let best = null, bestN = 0;
      rooms.forEach(function (rm) {
        let n = 0; rm.players.forEach(function (q) { if (q.conn) n++; });
        if (n > bestN && rm.players.size < MAX_PLAYERS) { best = rm; bestN = n; }
      });
      let room = best, fresh = false;
      if (!room) {
        if (rooms.size >= MAX_ROOMS) return err(conn, 'SERVER_FULL', 'The server is full. Try again later.');
        const code = makeCode();
        if (!code) return err(conn, 'SERVER_FULL', 'Could not make a room code.');
        room = { code: code, hostId: 0, phase: 'lobby', players: new Map(), createdAt: Date.now(), lift: liftNew(), lift2: liftNew(1) };
        room.vote = voteNew(room);
        rooms.set(code, room);
        fresh = true;
      }
      const np = addPlayer(room, conn, name, dev);
      if (fresh) room.hostId = np.id;
      welcome(np);
      if (!fresh) { broadcast(room, { t: 'ev', k: 'join', name: np.name }, np.id); sendRoom(room); }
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
      const dev = cleanDev(m.dev);
      if (isBanned(dev)) return err(conn, 'BANNED', 'You are banned from this server.');
      const blk = nameBlock(name, dev);
      if (blk) return err(conn, 'NAME_TAKEN', blk);
      if (rooms.get(code) !== room) return err(conn, 'ROOM_NOT_FOUND', 'No room with code ' + code + '.');     // (giving up the player's own old seat can have closed an empty room)
      claimName(name, dev);
      const np = addPlayer(room, conn, name, dev);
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
    case 'rename':
      if (p && p.room) rename(p, m.name);
      return;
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
    case 'out': {                                              // you died in a round and were sent back to the lobby: you are out of it
      const r = p && p.room.vote && p.room.vote.st.round;
      if (r && r.ids.indexOf(p.id) >= 0) { (r.out = r.out || {})[p.id] = true; voteStep(p.room); }
      return;
    }
    case 'er': {                                               // (v253) Darkness erases a survivor: only from somebody whose flags say Darkness (bit 27), within 35 m, never a monster or a dead one, one every half second; the whole room is told (and draws the shadow). (v256) The room's dice also pick a voice line; when it is line 1 ("Aren't you tired of fighting? Let me help you.") the erase waits until the line has been said
      if (!p || !p.room || !p.state) return;
      const isBot = Number.isInteger(m.bot) && m.bot >= 0 && m.bot < 64 && !Number.isInteger(m.id);      // an NPC fox (the server does not know where they stand: the game checks the 35 m)
      if (!isBot && !Number.isInteger(m.id)) return;
      const now = Date.now(), room = p.room;
      if (!((p.state[29] | 0) & 134217728) || (p.erAt && now - p.erAt < 500)) return;
      let q = null;
      if (!isBot) {
        q = room.players.get(m.id);
        if (!q || q === p || !q.state || ((q.state[29] | 0) & (128 | 32))) return;
        if (Math.hypot(p.state[0] - q.state[0], p.state[1] - q.state[1], p.state[2] - q.state[2]) > 37) return;
      }
      p.erAt = now;
      const msg = isBot ? { t: 'er', bot: m.bot, by: p.id } : { t: 'er', id: q.id, by: p.id };
      const vl = voiceRoll();
      if (vl === 1) {                                          // the line starts now, the erase lands when it ends (nobody can erase again before that)
        p.erAt = now + VOICE1_MS;
        broadcast(room, { t: 'vl', n: 1, by: p.id });
        setTimeout(function () {
          if (p.room !== room || room.players.get(p.id) !== p) return;                     // the eraser left
          if (q && (room.players.get(q.id) !== q || !q.state || ((q.state[29] | 0) & (128 | 32)))) return;       // the survivor left, died or became a monster meanwhile
          broadcast(room, msg);
        }, VOICE1_MS);
        return;
      }
      if (vl) msg.vl = vl;
      broadcast(room, msg);
      return;
    }
    case 'lift':                                               // a lift button was pressed: the server decides what the cab does
      if (p && !inRound(p)) liftRequest(p.room, p, m.dest, m.id === 1 ? 1 : 0);
      return;
    case 'vote':                                               // a button in the voting hall: { k: 'map' | 'mode', v: the option }
      if (p && typeof m.k === 'string' && typeof m.v === 'string') {
        p.room.vote.vote(p.id, m.k, m.v);
        const vs = p.room.vote.changed(); if (vs) broadcast(p.room, vs);          // everybody sees the new vote (or the next phase) at once
      }
      return;
    case 'gensp': {                                            // where the 5 generators stand: the first player to say wins, the rest use that
      if (!p) return;
      const r = p.room.vote.st.round;
      if (!r || !genMode(r) || r.gp || r.ids.indexOf(p.id) < 0 || !Array.isArray(m.p) || m.p.length !== 15 || !m.p.every(function (v) { return num(v, WORLD); })) return;
      r.gp = m.p.map(function (v) { return Math.round(v * 100) / 100; });
      broadcast(p.room, { t: 'gensp', p: r.gp });
      return;
    }
    case 'gen': {                                              // a fox has run generator i for long enough
      if (!p) return;
      const r = p.room.vote.st.round, i = m.i | 0;
      if (!r || !genMode(r) || !r.gp || r.ids.indexOf(p.id) < 0 || p.id === r.mon || (r.out && r.out[p.id]) || i < 0 || i > 4 || (p.state && (p.state[29] & 192))) return;
      if (r.gens & (1 << i)) return;
      r.gens |= 1 << i;
      broadcast(p.room, { t: 'gens', m: r.gens });
      return;
    }
    case 'nb': {                                               // the NPCs' state, from the player who runs them: [x, y, z, yaw, hits, dead, knocked out, flags, speed, who killed it, bleed] for each
      if (!p) return;
      const V = p.room.vote, r = V.st.round, now = Date.now();
      if (!r || (r.mode !== 'kill' && r.mode !== 'ai') || r.own !== p.id || !Array.isArray(m.b) || m.b.length < 1 || m.b.length > NPC_MAX) return;
      if (r.npcAt && now - r.npcAt < 40) return;
      const b = [];
      for (let i = 0; i < m.b.length; i++) {
        const q = m.b[i];
        if (!Array.isArray(q) || q.length !== 11 || !q.every(function (v) { return typeof v === 'number' && isFinite(v); }) || Math.abs(q[0]) > WORLD || Math.abs(q[1]) > WORLD || Math.abs(q[2]) > WORLD) return;
        b.push(q.map(function (v) { return Math.round(v * 1000) / 1000; }));
      }
      const was = r.npc;
      r.npc = b; r.npcAt = now;
      for (let i = 0; i < b.length; i++) if (b[i][5] > 0 && !(was && was[i] && was[i][5] > 0)) { const k = b[i][9] | 0; r.lastKid = r.ids.indexOf(k) >= 0 ? k : r.own; }   // who killed the latest one
      p.room.players.forEach(function (q) { if (q.conn && q.id !== p.id) q.conn.send({ t: 'nb', b: b }); });
      if (r.mode === 'kill' && b.every(function (q) { return q[5] > 0; })) {                                   // all of them dead for a moment: the server ends the round
        if (!r.npcAll) r.npcAll = now;
        if (now - r.npcAll > 800 * VOTE_SCALE && now - r.t0 > 3000 * VOTE_SCALE) V.endRound('npcs', r.lastKid || p.id);
      } else r.npcAll = 0;
      return;
    }
    case 'am': {                                               // (v321) the computer's monster, from the player whose game runs it: [x, z, y, yaw, mode, kind, step, reach, whom it holds, what it pretends to be, x, y, z, turn]
      if (!p) return; const r = p.room.vote.st.round, who = Array.isArray(m.s) ? m.s[8] : 0, s = Array.isArray(m.s) && Number.isSafeInteger(who) ? loNums(m.s.map(function (v, i) { return i === 8 ? 0 : v; }), 14) : null;
      if (!r || r.mode !== 'ai' || r.own !== p.id || !s || s[4] < 0 || s[4] > 8) return;
      s[8] = r.ids.indexOf(who) >= 0 ? who : 0; r.am = s; r.ids.forEach(function (i) { const q = p.room.players.get(i); if (q && q.conn && q.id !== p.id) q.conn.send({ t: 'am', s: s }); });
      return;
    }
    case 'dr': if (p && p.room && Array.isArray(m.o)) drOps(p, m.o); return;                       // (v323) the washroom's doors
    case 'lo': if (p && p.room && Array.isArray(m.o)) loOps(p, m.o); return;                       // (v321) organs, arms, heads, bodies: see the loose things
    case 'na': {                                               // somebody hits, holds, throws or tears an NPC: it goes to the player who runs them
      if (!p) return;
      const r = p.room.vote.st.round;
      if (!r || (r.mode !== 'kill' && r.mode !== 'ai') || !r.own || r.own === p.id || r.ids.indexOf(p.id) < 0 || (r.out && r.out[p.id]) || !NPC_ACTS[m.k] || !num(m.i, NPC_MAX) || m.i < 0) return;
      const o = p.room.players.get(r.own);
      if (!o || !o.conn) return;
      const a = { t: 'na', f: p.id, k: m.k, i: m.i | 0 };
      ['dx', 'dz', 'rm', 'x', 'y', 'z', 'vx', 'vy', 'vz', 'kind'].forEach(function (f) { if (num(m[f], WORLD)) a[f] = m[f]; });
      if (m.h) a.h = 1;
      o.conn.send(a);
      return;
    }
    case 'npcdone': {                                          // a player in a KILL THE NPCS round says every NPC on their screen is dead
      if (!p) return;
      const V = p.room.vote, r = V.st.round;
      if (r && r.mode === 'kill' && !r.npcAt && r.ids.indexOf(p.id) >= 0 && Date.now() - r.t0 > 3000 * VOTE_SCALE) V.endRound('npcs', p.id);     // (only for a game that does not report the NPCs to the server)
      return;
    }
    case 'cv': {                                               // the Mines' shared things (see the cave section): a list of operations
      if (!p || !p.room || !Array.isArray(m.a) || m.a.length > 120) return;
      caveOps(p, m.a);
      return;
    }
    case 'st': {                                               // a player's pose
      if (!p) return;
      const now = Date.now();
      const s = validState(m.s, p.state, (now - p.stateAt) / 1000);
      if (!s) { conn.strikes++; return; }
      if (inStaff(s) && !isAdmin(p)) return;                                       // (the staff room: moderators only)
      const wasDark = !p.state || ((p.state[29] | 0) & 134217728);                      // (v256) the moment the flags say Darkness: a 1 in 3 chance of the voice line "You all know the truth."
      p.state = s; p.stateAt = now; p.dirty = true;
      if (p.mim && p.room && (!((s[29] | 0) & 32) || ((s[29] | 0) & 128))) { p.mim = 0; broadcast(p.room, { t: 'mim', id: p.id, k: -1 }, p.id); }          // (v326: no longer the monster: no longer a thing)
      if (!wasDark && ((s[29] | 0) & 134217728) && p.room && Math.random() < 1 / 3) broadcast(p.room, { t: 'vl', n: 3 });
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
    if (now - c.lastSeen > (isAway(c.player) ? AWAY_MS : IDLE_MS)) { c.close(1001); return; }
    c.raw(0x9, Buffer.alloc(0));
  });
}, 15000);
setInterval(function () {                                       // refresh everyone's ping on the roster now and then
  rooms.forEach(function (room) { sendRoom(room); });
}, 4000);

/* ------------------------------------------------------------------ HTTP + upgrade */
// the page is read once, and kept as it is and packed (about a third of the size): packed with gzip at once, with brotli a moment later. Its ETag lets a headset that already has this version skip the download
let game = null;
function gameHtml() {
  try {
    const st = fs.statSync(GAME_FILE);
    if (!game || st.mtimeMs !== game.mtime) {
      const raw = fs.readFileSync(GAME_FILE), g = game = { mtime: st.mtimeMs, raw: raw, gz: zlib.gzipSync(raw, { level: 7 }), br: null, tag: crypto.createHash('sha1').update(raw).digest('hex').slice(0, 20) };
      zlib.brotliCompress(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 9, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: raw.length } }, function (e, out) { if (!e) g.br = out; });
    }
    return game;
  } catch (e) { return null; }
}
function sendGame(req, res, g) {
  const hdr = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache', 'ETag': '"' + g.tag + '"', 'Vary': 'Accept-Encoding', 'X-Content-Type-Options': 'nosniff' };
  if (String(req.headers['if-none-match'] || '').indexOf(g.tag) >= 0) { res.writeHead(304, hdr); return res.end(); }
  const ae = String(req.headers['accept-encoding'] || ''), br = g.br && /\bbr\b/.test(ae), gz = /\bgzip\b/.test(ae), body = br ? g.br : (gz ? g.gz : g.raw);
  if (br) hdr['Content-Encoding'] = 'br'; else if (gz) hdr['Content-Encoding'] = 'gzip';
  hdr['Content-Length'] = body.length; res.writeHead(200, hdr); res.end(req.method === 'HEAD' ? undefined : body);
}
const STATIC = {
  '/manifest.webmanifest': ['manifest.webmanifest', 'application/manifest+json', 'no-cache'],
  '/updated': ['updated.html', 'text/html; charset=utf-8', 'public, max-age=86400'],                       // (v330: where everybody ends up when the game is updated)
  '/sw.js': ['sw.js', 'application/javascript; charset=utf-8', 'no-cache'],
  '/three.min.js': ['three.min.js', 'application/javascript; charset=utf-8', 'public, max-age=604800'],     // (the 3D library, r128: used only when its own host does not answer)
  '/icon-192.png': ['icon-192.png', 'image/png'],
  '/icon-512.png': ['icon-512.png', 'image/png'],
  '/icon-512-maskable.png': ['icon-512-maskable.png', 'image/png'],
  '/darkness.mp3': ['darkness.mp3', 'audio/mpeg'],                 // (v250) the sound everyone hears while Sen is Darkness
  '/voice1.mp3': ['voice1.mp3', 'audio/mpeg'],                     // (v256) Darkness voice lines: 1 "Aren't you tired of fighting?" / 2 "You can't outrun the emptiness.." (erase kills) / 3 "You all know the truth." (turning into Darkness)
  '/voice2.mp3': ['voice2.mp3', 'audio/mpeg'],
  '/voice3.mp3': ['voice3.mp3', 'audio/mpeg'],
  '/wendigo_ping.mp3': ['wendigo_ping.mp3', 'audio/mpeg'],         // (v261) monster voice lines: the wendigo's hunt, the stalker's kill, the snapper's neck snap, and the shy guy's crying (a loop)
  '/stalker_kill.mp3': ['stalker_kill.mp3', 'audio/mpeg'],
  '/snapper_snap.mp3': ['snapper_snap.mp3', 'audio/mpeg'],
  '/shy_cry.mp3': ['shy_cry.mp3', 'audio/mpeg'],
  '/privacy': ['privacy.html', 'text/html; charset=utf-8'],
  '/.well-known/assetlinks.json': ['assetlinks.json', 'application/json', 'no-cache']
};
// ---- Real-money Neurochip packs (Stripe Checkout). Off unless STRIPE_SECRET_KEY is set. ----
// Flow: the ATM asks /pay/start (with the device id) -> the server makes an order and a Stripe Checkout session -> the player opens /pay/CODE on a phone and pays ->
// Stripe calls /pay/hook (signed) -> the order becomes paid -> the game polls /pay/status, adds the chips once and tells /pay/ack.
// Nothing here ever trusts the game: chips are only given for an order that Stripe's signed message said was paid, for the right amount.
const STRIPE_KEY = process.env.STRIPE_SECRET_KEY || '';
const STRIPE_HOOK = process.env.STRIPE_WEBHOOK_SECRET || '';
const STRIPE_API = (process.env.STRIPE_API || 'https://api.stripe.com').replace(/\/+$/, '');
const PUBLIC_URL = (process.env.PUBLIC_URL || '').replace(/\/+$/, '');
const ORDERS_FILE = process.env.ORDERS_FILE || path.join(__dirname, 'orders.json');
const PACKS = [{ chips: 140, cents: 299 }, { chips: 350, cents: 599 }, { chips: 710, cents: 999 }, { chips: 1350, cents: 1499 }];   // must match the ATM screen in protex.html
const orders = new Map();                                       // code -> { code, dev, pack, chips, cents, status: 'new'|'open'|'paid'|'done', sid, url, at, paidAt }
try { const o = JSON.parse(fs.readFileSync(ORDERS_FILE, 'utf8')); Object.keys(o).forEach(function (k) { orders.set(k, o[k]); }); } catch (e) { /* no orders yet */ }
let ordersTimer = null;
function saveOrders(now) {
  if (ordersTimer && !now) return;
  if (ordersTimer) clearTimeout(ordersTimer);
  const go = function () {
    ordersTimer = null;
    const now = Date.now();
    orders.forEach(function (o, k) { if (o.status === 'done' ? now - o.at > 30 * 864e5 : (o.status !== 'paid' && now - o.at > 2 * 864e5)) orders.delete(k); });
    try { const o = {}; orders.forEach(function (v, k) { o[k] = v; }); fs.writeFileSync(ORDERS_FILE, JSON.stringify(o)); } catch (e) { console.log('orders file not saved:', e.message); }
  };
  if (now) go(); else ordersTimer = setTimeout(go, 300);      // (a payment is written at once, the rest a moment later)
}
function newOrderCode() { const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; for (;;) { let c = ''; const b = crypto.randomBytes(6); for (let i = 0; i < 6; i++) c += A[b[i] % A.length]; if (!orders.has(c)) return c; } }
const payHits = new Map();                                      // ip -> [times]: at most 20 new payments an hour from one address
function payLimited(ip) { const now = Date.now(), a = (payHits.get(ip) || []).filter(function (t) { return now - t < 36e5; }); if (a.length >= 20) { payHits.set(ip, a); return true; } a.push(now); payHits.set(ip, a); return false; }
function readBody(req, max, cb) {
  const parts = []; let n = 0, dead = false;
  req.on('data', function (d) { if (dead) return; n += d.length; if (n > max) { dead = true; cb(null); req.destroy(); } else parts.push(d); });
  req.on('end', function () { if (!dead) cb(Buffer.concat(parts)); });
  req.on('error', function () { if (!dead) { dead = true; cb(null); } });
}
function sendJson(res, status, o) { res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(o)); }
function stripeCall(pathname, form, cb) {
  let u;
  try { u = new URL(STRIPE_API + pathname); } catch (e) { return cb(e); }
  const body = Object.keys(form).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(form[k]); }).join('&');
  const lib = u.protocol === 'http:' ? http : require('https');
  const r = lib.request({ hostname: u.hostname, port: u.port || undefined, path: u.pathname, method: 'POST', timeout: 15000,
    headers: { 'Authorization': 'Bearer ' + STRIPE_KEY, 'Content-Type': 'application/x-www-form-urlencoded', 'Content-Length': Buffer.byteLength(body) } }, function (rs) {
    const parts = []; rs.on('data', function (d) { parts.push(d); });
    rs.on('end', function () { let j = null; try { j = JSON.parse(Buffer.concat(parts).toString('utf8')); } catch (e) { /* not json */ } cb(rs.statusCode >= 200 && rs.statusCode < 300 && j ? null : new Error('stripe ' + rs.statusCode), j); });
  });
  r.on('timeout', function () { r.destroy(new Error('stripe timeout')); });
  r.on('error', function (e) { cb(e); });
  r.end(body);
}
// Stripe signs the raw body: header "t=<time>,v1=<hex>" where v1 = HMAC-SHA256(secret, t + "." + body)
function hookOk(raw, header) {
  if (!STRIPE_HOOK || !header) return false;
  let t = '', sigs = [];
  String(header).split(',').forEach(function (p) { const i = p.indexOf('='); if (i > 0) { const k = p.slice(0, i).trim(), v = p.slice(i + 1).trim(); if (k === 't') t = v; else if (k === 'v1') sigs.push(v); } });
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - +t) > 300) return false;
  const want = crypto.createHmac('sha256', STRIPE_HOOK).update(t + '.').update(raw).digest();
  return sigs.some(function (s) { const b = /^[0-9a-f]{64}$/i.test(s) ? Buffer.from(s, 'hex') : null; return b && crypto.timingSafeEqual(b, want); });
}
function payRoute(req, res, url) {
  const q = new URL(req.url, 'http://x').searchParams;
  if (url === '/pay/start' && req.method === 'POST') {
    if (!STRIPE_KEY || !PUBLIC_URL) return sendJson(res, 503, { error: 'off' }), true;
    const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
    readBody(req, 1024, function (buf) {
      let b = null; try { b = JSON.parse(buf ? buf.toString('utf8') : ''); } catch (e) { /* bad json */ }
      const dev = cleanDev(b && b.dev), pk = PACKS[b && b.pack | 0];
      if (!dev || !pk || !(b.pack >= 0)) return sendJson(res, 400, { error: 'bad' });
      if (payLimited(ip)) return sendJson(res, 429, { error: 'slow' });
      const code = newOrderCode(), o = { code: code, dev: dev, pack: b.pack | 0, chips: pk.chips, cents: pk.cents, status: 'new', sid: '', url: '', at: Date.now(), paidAt: 0 };
      orders.set(code, o);
      stripeCall('/v1/checkout/sessions', {
        'mode': 'payment', 'client_reference_id': code, 'metadata[order]': code,
        'success_url': PUBLIC_URL + '/pay/done', 'cancel_url': PUBLIC_URL + '/pay/done?cancel=1',
        'line_items[0][quantity]': '1', 'line_items[0][price_data][currency]': 'usd', 'line_items[0][price_data][unit_amount]': String(pk.cents),
        'line_items[0][price_data][product_data][name]': pk.chips + ' NEUROCHIPS (PROTEX)'
      }, function (e, j) {
        if (e || !j || !j.url || !j.id) { orders.delete(code); console.log('checkout not made:', e && e.message); return sendJson(res, 502, { error: 'stripe' }); }
        o.sid = String(j.id); o.url = String(j.url); o.status = 'open'; saveOrders();
        sendJson(res, 200, { code: code, link: PUBLIC_URL.replace(/^https?:\/\//, '') + '/pay/' + code, chips: pk.chips });
      });
    });
    return true;
  }
  if (url === '/pay/hook' && req.method === 'POST') {
    readBody(req, 65536, function (raw) {
      if (!raw || !hookOk(raw, req.headers['stripe-signature'])) return sendJson(res, 400, { error: 'signature' });
      let ev = null; try { ev = JSON.parse(raw.toString('utf8')); } catch (e) { /* ignore */ }
      const s = ev && ev.data && ev.data.object;
      if (ev && s && (ev.type === 'checkout.session.completed' || ev.type === 'checkout.session.async_payment_succeeded') && s.payment_status === 'paid') {
        const o = orders.get(String(s.client_reference_id || (s.metadata && s.metadata.order) || ''));
        if (o && o.sid === s.id && s.amount_total === o.cents && String(s.currency).toLowerCase() === 'usd' && o.status === 'open') { o.status = 'paid'; o.paidAt = Date.now(); saveOrders(true); }
      }
      sendJson(res, 200, { ok: true });
    });
    return true;
  }
  if (url === '/pay/status' || url === '/pay/ack') {
    const o = orders.get(String(q.get('code') || '').toUpperCase());
    if (!o || o.dev !== cleanDev(q.get('dev'))) return sendJson(res, 404, { error: 'none' }), true;
    if (url === '/pay/ack') { if (o.status === 'paid') { o.status = 'done'; saveOrders(); } return sendJson(res, 200, { ok: true }), true; }
    return sendJson(res, 200, { status: o.status, chips: o.chips }), true;
  }
  const m = /^\/pay\/([A-Za-z0-9]{6})$/.exec(url);
  if (m && req.method === 'GET') {
    const o = orders.get(m[1].toUpperCase());
    if (o && o.status === 'open' && o.url) { res.writeHead(302, { 'Location': o.url, 'Cache-Control': 'no-store' }); res.end(); return true; }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end('<!doctype html><title>PROTEX</title><body style="font:20px sans-serif;background:#111;color:#eee;padding:2em"><p>' + (o && (o.status === 'paid' || o.status === 'done') ? 'This order is already paid. Go back to the game: the chips arrive there.' : 'This payment code is not open any more. Start again at the ATM.') + '</p><p><a style="color:#e0b52a" href="/">BACK TO THE GAME</a></p>');
    return true;
  }
  if (url === '/pay/done') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end('<!doctype html><title>PROTEX</title><body style="font:20px sans-serif;background:#111;color:#eee;padding:2em"><p>' + (q.get('cancel') ? 'Payment cancelled. Nothing was charged.' : 'Thank you! Your Neurochips arrive in the game in a few seconds.') + '</p><p><a style="color:#e0b52a" href="/">BACK TO THE GAME</a></p>');
    return true;
  }
  return false;
}

const server = http.createServer(function (req, res) {
  const url = (req.url || '/').split('?')[0];
  if (url.indexOf('/pay/') === 0 && payRoute(req, res, url)) return;
  if (url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    let players = 0;
    rooms.forEach(function (r) { players += r.players.size; });
    return res.end(JSON.stringify({ ok: true, rooms: rooms.size, players: players, connections: conns.size, uptime: Math.round(process.uptime()) }));
  }
  if (url === '/' || url === '/index.html' || url === '/protex.html') {
    const g = gameHtml();
    if (!g) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('protex.html not found next to server.js (or set GAME_FILE).'); }
    return sendGame(req, res, g);
  }
  const asset = STATIC[url];
  if (asset) {                                                  // the web app files (manifest, icons, service worker, privacy page, the store link file)
    let body = null;
    try { body = fs.readFileSync(path.join(__dirname, asset[0])); } catch (e) { body = null; }
    if (body) {
      const hdr = { 'Content-Type': asset[1], 'Cache-Control': asset[2] || 'public, max-age=3600', 'Accept-Ranges': 'bytes' };
      const rg = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
      if (rg && (rg[1] || rg[2])) {                              // (v250) the sound is streamed, so the player may ask for a part of the file
        const a = rg[1] ? +rg[1] : Math.max(0, body.length - +rg[2]), z = Math.min(rg[1] && rg[2] ? +rg[2] : body.length - 1, body.length - 1);
        if (a > z) { res.writeHead(416, { 'Content-Range': 'bytes */' + body.length }); return res.end(); }
        hdr['Content-Range'] = 'bytes ' + a + '-' + z + '/' + body.length; hdr['Content-Length'] = z - a + 1;
        res.writeHead(206, hdr);
        return res.end(body.subarray(a, z + 1));
      }
      hdr['Content-Length'] = body.length;
      res.writeHead(200, hdr);
      return res.end(body);
    }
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
  conn.send({ t: 'hello', max: MAX_PLAYERS, tick: TICK_HZ, now: Date.now(), boot: BOOT });
});

gameHtml();                                                     // (read and packed before anybody asks)
server.listen(PORT, BIND, function () {
  console.log('PROTEX server on http://' + BIND + ':' + PORT + '  (rooms of up to ' + MAX_PLAYERS + ', ' + TICK_HZ + ' Hz)');
});
// (v327) a new version is put up: everybody is told three seconds ahead (what they carry in the Mines goes into their chests), then this server goes
let goingDown = false;
process.on('SIGTERM', function () { if (goingDown) return; goingDown = true; const s = JSON.stringify({ t: 'upd', s: 3 }); try { conns.forEach(function (c) { try { c.send(s); } catch (e) { /* gone */ } }); } catch (e) { /* nobody */ } setTimeout(function () { process.exit(0); }, conns.size ? 3000 : 50); });
process.on('uncaughtException', function (e) { console.error('unexpected error (the server goes on):', e && e.stack || e); if (e && (e.code === 'EADDRINUSE' || e.code === 'EACCES')) process.exit(1); });
