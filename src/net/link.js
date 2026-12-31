// The line to the server: who I am, who my friends are, what is open. The headset keeps the list of friends itself and brings it along each time.
const STORE = 'hr.person', V = 1, ABC = 'abcdefghjkmnpqrstuvwxyz23456789'; const rnd = n => { const a = new Uint8Array(n); crypto.getRandomValues(a); return [...a].map(v => v.toString(16).padStart(2, '0')).join(''); };
// my number, worked out here the way the server does (server/social.js: idOf, tagOf), so that it is known without a line too
const number = async key => { const E = new TextEncoder(), h = new Uint8Array(await crypto.subtle.digest('SHA-256', E.encode('hollow reality ' + key))); let s = ''; for (let i = 0; i < 12; i++) s += ABC[h[i] % ABC.length]; const t = new DataView(await crypto.subtle.digest('SHA-1', E.encode(s))); return String(1000 + t.getUint32(0) % 9000); };
export class Link {
  constructor() { this.st = 'off'; this.view = { friends: [], worlds: [], asks: [], asked: [], blocked: [] }; this.id = null; this.tag = ''; this.subs = {}; this.tries = 0; this.want = false; try { this.me = JSON.parse(localStorage.getItem(STORE) || 'null'); } catch (e) { this.me = null; } if (!this.me || !this.me.key) this.me = { key: rnd(20), name: '', friends: [], asked: [], blocked: [] }; this.no = ''; number(this.me.key).then(n => { this.no = n; }).catch(() => {}); }
  keep() { try { localStorage.setItem(STORE, JSON.stringify(this.me)); } catch (e) { /* a private window: only until it is closed */ } }
  on(t, f) { this.subs[t] = f; return this; } emit(t, m) { const f = this.subs[t]; if (f) f(m); }
  get up() { return this.st === 'up'; }
  setName(n) { n = String(n || '').replace(/\s+/g, ' ').trim().slice(0, 16); if (n.length < 2) return false; this.me.name = n; this.keep(); if (this.up) this.send({ t: 'name', name: n }); return true; }
  open() { this.want = true; if (this.ws || !this.me.name) return; this.st = 'opening'; this.emit('state'); const u = (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws'; let ws; try { ws = this.ws = new WebSocket(u); } catch (e) { this.lost(); return; } ws.binaryType = 'arraybuffer'; const late = setTimeout(() => { if (ws.readyState !== 1) ws.close(); }, 20000);
    ws.onopen = () => { clearTimeout(late); const m = this.me; ws.send(JSON.stringify({ t: 'hi', v: V, key: m.key, name: m.name, friends: m.friends, asked: m.asked, blocked: m.blocked })); }; ws.onclose = () => { clearTimeout(late); if (this.ws === ws) this.lost(); }; ws.onerror = () => {}; ws.onmessage = e => { if (typeof e.data !== 'string') { this.emit('bin', new Uint8Array(e.data)); return; } let m; try { m = JSON.parse(e.data); } catch (x) { return; } this.got(m); };
  }
  lost() { const was = this.st; this.ws = null; this.st = 'off'; this.emit('state'); if (was === 'up') this.emit('down'); if (this.want && !this.stop) { const w = Math.min(15000, 800 * Math.pow(1.7, this.tries++)); clearTimeout(this.re); this.re = setTimeout(() => this.open(), w + Math.random() * 400); } }
  close() { this.want = false; clearTimeout(this.re); if (this.ws) { const w = this.ws; this.ws = null; w.onclose = null; w.close(); } this.st = 'off'; this.emit('state'); }
  send(o) { if (this.ws && this.ws.readyState === 1) { this.ws.send(JSON.stringify(o)); return true; } return false; }
  bin(b, soft) { const w = this.ws; if (!w || w.readyState !== 1 || (soft && w.bufferedAmount > 32768)) return false; w.send(b); return true; }
  got(m) {
    const F = this.me; switch (m.t) {
      case 'me': this.id = m.id; this.tag = m.tag; if (m.name && m.name !== F.name) { F.name = m.name; this.keep(); } this.st = 'up'; this.tries = 0; this.stop = null; this.emit('state'); this.emit('up'); break;
      case 'view': this.view = m; { const f = new Map(F.friends); let ch = false; for (const q of m.friends) if (f.get(q.id) !== q.name) { f.set(q.id, q.name); ch = true; } if (ch) { F.friends = [...f]; this.keep(); } } this.emit('view'); break;
      case 'name': F.name = m.name; this.keep(); this.emit('state'); break;
      case 'new': F.friends = F.friends.filter(q => q[0] !== m.id).concat([[m.id, m.name]]); F.asked = F.asked.filter(q => q !== m.id); this.keep(); this.emit('new', m); break;
      case 'lost': F.friends = F.friends.filter(q => q[0] !== m.id); this.keep(); break; case 'asked': if (!F.asked.includes(m.id)) F.asked.push(m.id); this.keep(); this.emit('note', { text: m.name + ' was asked.' }); break; case 'refused': F.asked = F.asked.filter(q => q !== m.id); this.keep(); break;
      case 'old': this.stop = 'old'; this.emit('state'); break; case 'else': this.stop = 'else'; this.emit('state'); this.emit('else'); break;
      default: this.emit(m.t, m);
    }
  }
  undo(id) { this.me.asked = this.me.asked.filter(q => q !== id); this.keep(); this.send({ t: 'undo', id }); }
  block(id) { if (!this.me.blocked.includes(id)) this.me.blocked.push(id); this.keep(); this.send({ t: 'block', id }); } unblock(id) { this.me.blocked = this.me.blocked.filter(q => q !== id); this.keep(); this.send({ t: 'unblock', id }); }
}
