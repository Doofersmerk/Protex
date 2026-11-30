# PROTEX multiplayer server

A real WebSocket server (Node.js, **no dependencies**) that also serves the game page, so the
game and the server share one address and one origin. Nothing secret is stored in the HTML: the
server needs no keys or accounts.

## Files
| File | What it is |
|---|---|
| `server.js` | Rooms, room codes, players, pose relay, validation, reconnection, static hosting of `protex.html` |
| `protex.html` | The game (a copy of your project file; re-copy it after every game change) |
| `test_server.js` | 34 automated protocol checks using real WebSocket clients (`npm test`) |
| `package.json` | `npm start` shortcut |

## 1. Install
Install Node.js 18 or newer from nodejs.org. There are no packages to install (`npm install` is not needed).

## 2. Run it on your own computer
```
cd mp
node server.js
```
It prints the address (default `http://localhost:8080`). Health check: `/health`.

## 3. Let people on other networks connect (the part that makes it "online")
Players on different Wi-Fi networks need a public address with HTTPS. The Quest browser only
allows a secure `wss://` connection from an `https://` page, so use TLS.

**Easiest: a cloud host that runs Node and gives you HTTPS** (Render, Railway, Fly.io, Glitch, a VPS with Caddy/nginx).
1. Upload the whole `mp` folder (server.js, protex.html, package.json).
2. Build command: none. Start command: `node server.js` (or `npm start`).
3. The host sets `PORT` for you; the server reads it. Make sure WebSockets are enabled (they are by default on those hosts).
4. Open the `https://your-app.example.com` address on the Quest browser and on any other device. Everyone must open the **same address**.

**Quick test without a host:** run `node server.js`, then in a second terminal use a tunnel such as
`cloudflared tunnel --url http://localhost:8080` or `ngrok http 8080`. Share the `https://…` address it prints.

**Own VPS:** run `node server.js` (use pm2/systemd to keep it running) behind Caddy or nginx with a certificate, proxying to port 8080 with WebSocket upgrade headers.

## 4. Connecting the game to the server
Open the server's address in the headset browser. The page and the socket use the same host automatically, so there is nothing to edit.
To host the page elsewhere, add `?server=wss://your-server.example.com` to the page address.
(The copy published inside Claude's preview cannot open WebSockets, so multiplayer only works from your own host.)

## 5. Configuration (environment variables)
| Variable | Default | Meaning |
|---|---|---|
| `PORT` | 8080 | Port to listen on |
| `HOST` | 0.0.0.0 | Interface to bind |
| `MAX_PLAYERS` | 8 | Players per room (2–16) |
| `MAX_ROOMS` | 200 | Rooms at once |
| `MAX_CONNECTIONS` | 1000 | Open sockets at once |
| `TICK_HZ` | 15 | Snapshots sent per second (5–30) |
| `ALLOWED_ORIGINS` | any | Comma list of page origins allowed to connect, e.g. `https://my-game.example.com` |
| `GAME_FILE` | ./protex.html | Game page to serve |

## 6. Room codes
The server creates a random code when someone hosts and nobody picks it. A code is deleted when the room becomes empty.
Players join by typing the code on the in-game keyboard. A room refuses joins when it is full, when the game has already started
(closed), or when the name is already used in that room. The host presses START and END; if the host leaves, the host role passes to the next player.

## 7. In game (VR)
Walk to the lobby computer console. Tap HOST or JOIN with your paw, type your name (and the code) on the keyboard (A–Z, 0–9, Shift, Space, Backspace, Enter), and tap. 
Dropped players keep their seat for 30 s and rejoin automatically.

## Validation and limits
Messages over 8 KB are refused; head speed above 40 m/s is clamped; hands are held within 2.2 m of the head; positions are limited to ±300 m; idle sockets are closed after 45 s;
names are sanitised; one room per connection.

## Not yet synced (ready to add)
Monsters, objectives, doors and the elevator are not synced between players yet. Remote players are visual avatars only (they do not collide). The server's `room.phase` and event messages are the place to add them.
