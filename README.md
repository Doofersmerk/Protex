# PROTEX multiplayer server

A real WebSocket server (Node.js, **no dependencies**) that also serves the game page, so the
game and the server share one address and one origin. Nothing secret is stored in the HTML: the
server needs no keys or accounts.

## Files
| File | What it is |
|---|---|
| `server.js` | Rooms, room codes, players, pose relay, validation, reconnection, **the lift (one per room)**, **the voting hall vote and rounds**, static hosting of `protex.html` |
| `protex.html` | The game (a copy of your project file; re-copy it after every game change) |
| `test_server.js` | 65 automated protocol checks using real WebSocket clients, 28 of them for the lift (`npm test`; it takes about 90 seconds because it waits for real rides) |
| `test_vote.js` | 43 checks for the voting hall (queue, 12 s map timer, 8 s mode timer, map and mode vote, 1 MONSTER needs 2, rounds); runs with `VOTE_SCALE=0.1` on its own port |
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
(A copy opened inside a sandboxed preview cannot open WebSockets, so multiplayer only works from your own host.)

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
| `VOTE_SCALE` | 1 | Multiplies every voting-hall timer (12 s map vote, 8 s mode vote, 40 s idle, round caps). Only for testing, e.g. `0.1` |

## 6. Room codes
The server creates a random code when someone hosts and nobody picks it. A code is deleted when the room becomes empty.
Players join by typing the code on the in-game keyboard. A room refuses joins when it is full, when the game has already started
(closed), or when the name is already used in that room. The host presses START and END; if the host leaves, the host role passes to the next player.

## 7. In game (VR)
Walk to the lobby computer console. Tap HOST or JOIN with your paw, type your name (and the code) on the keyboard (A–Z, 0–9, Shift, Space, Backspace, Enter), and tap. 
Dropped players keep their seat for 30 s and rejoin automatically.

### Playing on a computer (Chromebook, laptop)
Press **Play on computer** on the start screen: no headset needed, and computer players share rooms with VR players.
W A S D walk, the mouse looks (the pointer is captured; Esc lets go and opens the pause panel), Space jumps (hold it against a low ledge to climb it),
**Q** is the sprint ability, **F** turns you into the monster. (The Backrooms are reached by the lift, see below; there is no teleport key any more.) A left click punches with the right paw and a right click punches with the left paw (**E** is the headlight, see below):
aim the cross-hair at a lift button or at the console's screen and keys to press them. If the browser refuses to capture the mouse, hold the right mouse button and drag to look (the arrow keys also turn the view).

**Settings:** press **M**, or click the three-lines button in the top-right corner (main menu and computer mode), to open the settings menu. It has five sliders and two tick boxes, saved in the browser so they stay across updates:
- **Field of view** (computer only, 50 to 110, default 88). Hidden in the Quest browser, where the headset sets its own view.
- **Saturation** (0 to 200 %, default 100) and **Contrast** (50 to 150 %, default 100), on a computer and in the headset. They are applied inside the 3D drawing code, so they work in VR too.
- **Controller vibration** (tick box, on by default). Untick it and the controllers stop buzzing (touching a surface, pressing a lift button or a settings slider in the headset, landing a punch).
- **Blood** (tick box under a *Gore* heading, on by default). Untick it and there is **no blood anywhere on your screen**, but limbs still come off (see "Blood off" under "Tearing a fox apart"). It is your own setting: it only changes what you see, never what other players see or what happens in the game.
- **Sounds: Music** and **SFX** (each 50 to 300 %, default 100), on a computer and in the headset. *Music* is the lift music in the lobby; *SFX* is everything else you hear: the monster's shriek and growl, punches, footsteps (yours and other players'), the heartbeat of the sprint, the key clicks, and the hum, rumble, clanks, Backrooms buzz and breathing in the background.
  All sound goes through one soft limiter at the very end, so a loud setting cannot crackle: up to 80 % of full volume nothing is changed, and above that peaks are rounded off so they never pass full scale. That means the very loudest sounds (the heartbeat, a punch next to a footstep) are already close to full scale at 100 %, so 300 % makes them fuller but not much louder; quieter sounds (distant footsteps, key clicks, the music, the ambience) get the whole boost.

On a computer, opening the settings holds the game still and closing them carries on. The arrow keys move a selected slider.

**Settings inside the headset:** the page's menu cannot be seen in VR, so **click the left thumbstick in** (press the stick down) to open a panel that floats about 0.85 m in front of your face (click it again to put it away). B on the right controller is the headlight now, and the headset's own three-line menu button cannot be used because the system keeps it and never passes it to a web page.
It has the saturation, contrast, **music and SFX** sliders (no field of view; the headset sets that), a **BLOOD ON / OFF button** and a CLOSE button. The panel is taller than before (about 0.9 m) to fit them. **Poke the BLOOD row with a paw to flip it** (once per poke: pull the paw back out before the next poke); the same setting as the page's Blood box. **Touch a slider with a paw and slide the paw sideways**; the paw buzzes when it touches. Pushing past the end of
a track stops at the minimum or maximum, and values near the original setting snap back to exactly 100 % (88 for the field of view). The panel holds still while a paw is on it and drifts after you if you walk or turn away.
It uses the same saved values as the page's menu, so a change made in either place shows in the other.

### Grabbing as the monster
As the monster you can grab a **fox** (never another monster) and restrain it. In a headset, squeeze the **grip** of a paw that is next to a fox (a full fist, grip and trigger, works too; after about 0.15 s with the paw not mid-thrust it grabs). Let go of the grip to drop it, or **throw** it by letting go of the grip in the middle of a forward flick of the paw; it flies the way you are looking. (The trigger does nothing while you hold someone.)
On a computer, aim the cross-hair at a fox and **press G**: the right paw reaches out and holds it. Press **G** again to let go, or press **C** to throw it the way you are looking. (G is a toggle, so you do not have to keep it down. No hint pops up over a fox any more.)
(Clicking and E no longer grab.) A restrained fox cannot walk, jump, climb, sprint, change form or open the Backrooms: its head is held at your paw until you let go. A thrown fox flies off in the direction
the monster was facing and then plays normally. Changing back, or going to / leaving the Backrooms, also lets go. The grab rides on the pose messages every player already sends
(pose slots 30 to 32: which player you hold, in which paw, and the number of the throw that is happening), so it needs no server change.

**Throw power (computer):** while you are a monster a slider above the sprint bar shows the **throw power**, from **0.7x to 1.7x** (1.0x to start). Press the **left arrow** to take 0.1 off and the **right arrow** to add 0.1 (one step per press; as a fox the arrows still turn the view, and a monster turns with the mouse). The power scales the whole throw (speed and lift) of a held fox, an AI fox or a severed limb (**C**). It travels in the throw number (slot 32: 45 x step + number from 1 to 44; step 0 to 10 is the slider, 11 to 21 the same while raging) so the thrown fox flies the same way on its own screen; no server change.

**Limp ragdolls:** a knocked-out or dead fox is no longer one fixed lying pose. Every arm is a physics chain (shoulder pinned to the body, an elbow and a paw): gravity pulls it down, it swings and trails when the body is knocked back, thrown, carried or swung round by a monster, and it rests on and slides over the floor, walls and crates (the game's own collision boxes). The arms are a little stiff (they hang nearly straight and swing rather than fold up). **The torso and head are ragdolls too:** the chest, the hips, the head and a point out at the chest's side are loose points joined by a spine, a neck and a rigid triangle, so the torso is a real rigid body: it tumbles, twists and turns in the air, flops, slides and comes to rest on the floor, walls and crates lying on whichever side or back it lands, and the shoulders (where the arms hang from) move with it; the head swings on the end of the neck, and on a computer your own view lolls with how you are moving. The fingers go slack. The head can bend on its neck but never folds down into the body, and the arms keep their joints (the shoulder is followed smoothly, and an arm snaps back to its exact bone lengths) even when the body is thrown or dragged fast. **A fox that is thrown (a player or an AI fox) goes ragdoll for the whole flight** (everyone sees it: a flag in the pose), and gets back to normal after it lands. It is the same for other players, the AI foxes and your own paws on a computer (a headset keeps tracking your controllers as before). When the fox gets up the limbs ease back into the normal pose. It is only drawing: nothing in the network, the server or the rules changes.

**Rage (monster only):** press **Q** on a computer (**Y**, left controller, in a headset) as a monster to go into a **rage for 20 seconds**, then a **60 second cooldown** (it also ends, and the cooldown starts, if you change back into a fox). The bar above shows RAGE READY / RAGE 19.4s / RAGE RECHARGING 42s, the view gets a deep, dark blood-red frame (the sprint's is bright red) and the fast heartbeat. While it lasts everything is **doubled**: walking and push speed, jump height (twice as high), how far you can grab and punch, the throw power (on top of the slider), and your punches throw a fox back twice as far and **count as two punches**. On a computer, **T** then tears off **both arms and the head of the held fox at once** (a headset still tears one limb at a time). It travels in the pose: **bit 32768 of the pose flags** (`s[29]`) says the monster is raging (everyone can see it, and the punched fox uses it for the double knock-back), and a tear-everything is a tear code with the limb number 0 in slot 31 (the victim takes both arms and the head, and reports them in its own flags as usual). No server change: the flag stays well under the slot limit of 100000.


**Throwing a fox into another fox:** a thrown fox is a weapon for about 1.5 seconds. If its head or body reaches another fox (a player or one of the AI foxes) within about 80 cm, **the thrown fox dies** (as after a fifth punch: back at the spawn after 5 s) and **the fox it hit is knocked out like by a punch**: knocked back away from the thrown one, out for 3 s, and it counts as one of that fox's five punches (the fifth kills). A thrown AI fox does the same to what it hits. A throw into empty space hurts nobody, and monsters are never hit. It needs no server change: the thrown fox tells the one it hit through its own pose (slot 30 = who was hit, slot 31 = 5000 + the number of the hit, for 0.8 s) and the hit fox applies the knock-out to itself, once per hit number.
**A knocked-out fox can be grabbed too** (a player or an AI fox; a dead one cannot). It hangs limp from the paw and, if its 3 seconds run out while you hold it, it is simply a restrained fox again. An AI fox is carried by the paw but **cannot be dragged through a wall**: it stops at the wall (and slips out of the paw if you pull it far round a corner).
**No delay for the monster:** the monster's own screen draws a grabbed player in its paw straight away (it used to wait for the network: the player had to hear about the grab, be pulled to the paw, and report back, about a second on a slow connection), and eases it back to where it really is when let go.

### Punching as the monster (computer only)

**In a headset, hold grip and trigger together (make a fist) and thrust the paw into a fox's body**; the paw buzzes when it lands, and it counts the same as an R punch (half a second between punches per paw). A slow push, or grip or trigger alone, does not punch. After a punch, or a throw, the held-down fist does not grab until you let go of the grip. Press **R** as the monster to punch (left and right paw take turns; left or right click also punch). A fox that gets hit is knocked back and **ragdolls for 3 seconds**, then gets back up. Punches keep counting while it is down, and each one restarts the 3 seconds. The **5th punch kills it**: it stays down for 5 seconds, then respawns at the lobby spawn with its punch count back at 0. While knocked out a fox cannot walk, jump, change form or open the Backrooms. Monsters cannot be punched. **You can punch the fox you are holding** (see below). The AI foxes in the Backrooms can be punched too.

**Falling over and getting up (players):** a knocked-out player now lies on the ground in a headset too (it used to be drawn under the floor, about 0.5 to 0.9 m down depending on how tall you stand, because the virtual ground is above the rig's origin), and other players see it fall over and get up over 0.6 s instead of snapping.
**The AI foxes and walls:** the foxes' movement is now done in small steps (8 cm at most), so a punch, a throw or a held paw can never carry one through a wall, and one that is somehow found inside a wall is put back where it last stood.

Technical: no server change. A punch uses the same pose slots as a grab: `s[30]` = target id, `s[31]` = paw (bit 0) + 2 x punch number, and new `s[29]` flags 64 (knocked out) and 128 (dead) show the lying pose to everyone. The victim counts each punch number once.

### Sounds: transformation, punches and monster footsteps
- **Transformation:** turning into the monster plays a **shriek**: a rising, cracking scream with a dissonant second voice, a fast shiver in its volume, a rasping breath and a low rumble underneath, echoing away (about 1.6 s). Turning back still uses the short growl.
- **Punch:** a **flesh thud** (a deep body hit, a meaty knock, a short skin slap and a faint wet squelch), heard by the puncher and by the one who is hit.
- **Footsteps:** one **heavy stomp each time a paw lands**, so the sound lines up with what you see. On a computer it plays at the landing of the walking paw in the walk animation; in a headset it plays when a paw hits the ground (harder landings are louder; a paw bouncing on the ground does not thump again for a moment).
  It is a deep boom, a punchy thud and a very short impact click in a big hall; it contains no long burst of noise (that sounded like rustling grass).
  Other players' monsters are heard too, quieter and panned toward where they are, fading out at about 26 m, and in step with their paws: each footfall flips **bit 256 of the pose flags** (`s[29]`), which every client plays when it sees it. Standing still, flying, being thrown, riding the lift and walking as a fox are silent.
Everything is generated in the browser; there are no sound files.

### The lift is run by the server
In a room the lift is **server-sided**: the server keeps one cab per room and decides everything about it (when the doors shut, the ride, where the cab is, when the doors open), and every player's screen just follows. Before, each player ran their own copy of the lift on their own computer, so the cab could be in a different place (or doing something different) on each player's screen; now there is one cab and everyone sees the same one.
- **Pressing a button** (a cab button or a call button) only *asks*: the page sends `{t:'lift', dest:'lobby'|'shop'|'br'|'fac'}` and the server starts the cab if it is idle (buttons do nothing while the cab is busy) and if the player is within 16 m of the cab or of a call button. The doors start to shut when the server's message arrives, which is a moment after the press.
- **The server's clock**: doors shut in 1.4 s, the cab moves (6.5 s per 8 m, eased: lobby to shop 6.5 s, shop to B2 6.5 s, lobby to B2 about 10.6 s, lobby to B3 about 14 s), the doors open in 1.4 s. It sends every change at once and, while the cab runs, a progress message five times a second so nobody drifts. A player who joins, or reconnects, is sent the current state with the welcome (so a late joiner sees the cab where it really is, even in the middle of a ride).
- **Who rides** is still decided on each player's own screen at the moment the doors have shut: you ride if you are standing in the cab then. Rides, and the way into and out of the Backrooms (B2), work the same as before. **If someone else calls the cab while you are standing in it, you are taken along**, as in a real shared lift.
- **If you are thrown out of the cab mid-ride** (you died and came back at the spawn, or a new session started and everyone is gathered at the spawn), the cab lets go of you instead of lifting you through the ceiling.
- **Alone (no room) or in a sandboxed preview** the page runs the same lift by itself exactly as before. If you leave a room (or lose the server for good) during a ride, the page finishes that ride by itself.
- This needs the new `server.js` as well as the new `protex.html`: with an old server in a room the lift would not move at all.

### The headlight
A lamp on your head: **B on the right controller** in a headset, **E** on a computer (the controller buzzes and there is a small click; it starts off every time you start playing, and the left stick click opens the settings now). It lights a cone straight ahead of your eyes, about 20 m long, with a soft edge, in every room; in the lit rooms it only brightens what it points at a little, and in the Backrooms' **dark zones** it is the only way to see.
Only you see its light (it is not sent to other players). It is made in the same shader hook the saturation and contrast settings use (a few lines at the end of every built-in material's fragment shader, after the fog), because the Backrooms are drawn unlit and a real three.js light would not touch them.

### The Backrooms are a lift floor
The lift now has a third stop below the shop: **B2, the Backrooms**. The cab has three buttons on its back panel (up to the lobby, down to the shop, and the new **▼ B2 BACKROOMS** at the bottom); the display reads L1 / B1 / B2 and the ride to B2 from the lobby takes about 10 seconds.
The maze cannot sit under the lobby, so the shaft is deepened to 16 m and, when the cab reaches the bottom with the doors shut, it is set down in a lift bay built into the maze (the doors open onto the halls); the lift's buttons bring you back the same way.
**The maze is now 84 m x 112 m** (it was 56 m x 56 m: about three times the floor area, 21 x 28 cells of 4 m), with more dividing walls, six closed rooms and about 130 pillars; the lift bay and the arrival point are where they were, and every part of it can be reached on foot (checked by a flood fill in `harness_br.js`). Its collision boxes are in the physics list only while someone is inside, as the factory's are.
**Dark zones:** nine stretches of the maze, 8 to 16 m across, have their lights out (the panels are gone from them). Each is nearly black inside (6 % light) and the light fades back in over the 5 m around it, so you see a dark patch coming. None is within 22 m of the arrival point and they are at least 10 m apart, so there is always a lit way round. About a quarter of the maze is dark. The light level is a small texture laid over the maze (one texel every half metre) that the shader reads; the fog goes dark with it, and other players' avatars and the AI foxes are dark in a zone too unless your headlight is on them.
Walls, pillars and lights around the bay are carved out so the doors are never blocked, and the AI foxes never wander into it. A "B2 LIFT" call button beside the maze doors calls the cab if it is away.
The old teleport (**A** on the right controller, **B** on a computer) has been removed. In the multiplayer pose the arrival still uses the same teleport flag, so other players see the monster appear with the same effect, and no server change is needed.

### The factory is the fourth lift floor (B3)
Below the Backrooms there is now a fourth stop, **B3, the abandoned PROTEX plant**. The cab's back panel has a fourth button, **▼ B3 FACTORY**, beside the B2 one; the display reads L1 / B1 / B2 / B3, and the lobby-to-B3 ride is 24 m, about 14 seconds. The shaft is deepened again and, as at B2, the cab is set down in a lift bay (127.1 m east of the lobby) when the doors have shut; a "CALL THE LIFT" button beside its doors fetches the cab if it is away.
- **Size**: the factory is 80 m x 80 m on the floor (the Backrooms are now 84 m x 112 m, with the pitfalls hall in them) and its ceiling is 8.4 m high (the Backrooms' is 2.8 m, so 3x as tall), with a steel roof, skylights and a catwalk deck.
- **Rooms**: the goods-in hall (where the lift is), the main assembly hall (press line, conveyors, overhead crane, robot cells, catwalks and the foreman's control cabin), warehouse A and warehouse B (racking and loading docks), the boiler house, a fenced chemical store, the machine shop, the foundry, the canteen and kitchen, lockers and showers, toilets, the offices (manager's office and meeting room), an archive and a server room, joined by corridors and a stair up to the catwalk deck. Every room has its own props, signs, stains, pipes, cables and lights (a few flicker, a few are dead).
- **Nothing runs while nobody is in it**: the factory's 760-odd collision boxes are taken out of the physics list until you arrive and put back when you leave, so the lobby, shop and Backrooms are not slowed down.
- **The server needs the new `server.js`**: the stop `fac` is part of the protocol (`LIFT_Y.fac = -24`, call-button spot at x = 114.2), and the new `test_server.js` checks the 24 m ride, the arrival, the call buttons from the Backrooms and from the factory bay, and that nothing changes when you press the stop you are already at.
- Not synced between players beyond the lift and the usual pose messages (the factory has no monsters of its own yet).
- **Fixes, details and hitboxes (v51)**:
  - *Signs*: after the map is built every wall sign is snapped flush onto the wall face behind it (114 of 136 are flush; the others are meant to hang from the roof or sit over a door). Five signs that faced into the machine they were meant to label (press bay x3, boiler house x2), the machine shop sign half hidden behind a door lintel, a welding sign floating 4 m from anything, a sign straddling a doorway and a toolbox label are fixed. Eight new signs: COLLAPSED, PEDESTRIAN, NIGHT SHIFT, SPILL KIT, QUARANTINE, CCTV, LOST PROPERTY and SHIFT CHANGE.
  - *Hitboxes*: free-standing props that had none (the pallet loads, the ingot stack, the control boxes on top of machines) are now solid, and everything new has a hitbox. All rooms and doors were checked to still be reachable with a body 1 m wide.
  - *New details*: forklifts, pallet walls, a skip, a generator, barricades with tape, workshop machines (CNC, bandsaw, compressor), benches and tool walls, canteen and locker fittings, a pump skid, valve manifold and hose reel, spill kits, a quench tank, CCTV cameras, and blood stains, footprints, scrawled writing and handprints on the floors and walls.
  - *Blood setting*: the red parts (floor blood, blood writing, handprints) follow the Blood setting and are hidden when it is off. `server.js` is unchanged.
- **Tidy-up of things that made no sense (v52)**: the parcel conveyor and the stretch wrapper in the goods-in bay by the spawn (they connected to nothing), the six cubes thrown down at random in the main assembly-hall lane and a cloth-covered lump in that lane are gone, the big plain green block in the lane is now a red tool chest with drawers and handles, and the pale daylight discs on the floor are puddles. After that, every plain wrapped-load pallet block (the stepped pallet walls in the goods-in bay and the loads in the halls, warehouses and docks) was removed from the whole map; bare pallets are still there. `server.js` is unchanged.
- **Stairs (v54)**: the two staircases up to the catwalk were 21 solid blocks with a 20 cm riser each, more than the feet (a 25 cm ball) can roll over, so the body caught on every step (in computer mode the only way up was to hop, a kick on every step) and the 8 cm side walls were thin enough for a fast paw to pass through. The drawn steps are unchanged, but the collision is now a smooth ramp of 7.5 cm slabs along the pitch line (starting 22 cm before the first riser, flat on the deck), and the side walls are 34 cm thick, extended outwards so the inner faces stay where they were. The movement and climbing code itself is not touched. `server.js` is unchanged.
- **Stairs, second pass (v55)**: the drawn treads flickered because the top of each tread plate and the top of the box under it were in the same plane, so their two colours fought each other (the box is now 6 cm lower). The assembly-line belt that ended 35 cm from the foot of the south staircase is shortened to end 2 m clear of it, and the belt that ran alongside the first 3 m of the north staircase starts 2.6 m from it. `server.js` is unchanged.

### Shop and cosmetics (v56)
- **Shop bays:** the **tie** and **suit** display bays are gone from the shop (there was never a glasses item). The **top hat** bay is still there, empty. The middle bay now shows the **candy cane** turning on its plinth.
- **Candy cane (free):** a big red and white candy cane worn on the back. In the shop computer open **INVENTORY**, then **COSMETICS**, and touch **CANDY CANE  FREE  WEAR** (touch it again to take it off). What you wear is saved in this browser. It is only worn in the fox form.
- **It has no collision:** it never blocks you, your paws or anyone else. It can be grabbed: **headset:** reach behind you and squeeze the grip of a paw next to it, hold the grip to keep it, let go and it goes back on your back. **Computer:** it just stays on your back (it cannot be grabbed or taken off). It also goes back on the back if you are knocked out, held by a monster, or the paw holding it is torn off.
- **Other players see it**, on your back and in your paw. It is carried in a small fraction of slot 32 of the pose (0.01 on the back, 0.02 in the left paw, 0.03 in the right paw), so `server.js` is unchanged.
- The other cosmetics are not made yet.

### The cat (v58)
- **A second survivor:** a tabby **cat** with the fox's body (arms, paws and white chest) and a cat's head: rounder face, short pale muzzle, upright ears with pink insides, big yellow-green eyes with slit pupils, a pink nose and whiskers. Its coat is a grey-brown tabby whatever your player colour is. It is **free**.
- **Choosing it:** in the shop computer open **INVENTORY**, then **SURVIVORS**, and touch **CAT** (or **FOX** to go back). The choice is saved in this browser and other players see it. The monster form is the same for everyone.
- **The cat's ability is a medkit.** The same key and button as the fox's sprint (**Q** on a computer, **Y** on the left controller): the cat pulls a medkit out into a free paw (the right paw first), and **holds it out until you press the button again** (there is no timer; the bar says MEDKIT OUT), then puts it away. **There is no cooldown for the cat**: it can take the medkit out again at once. The medkit is put away by itself if you change character, turn into the monster, are grabbed or are knocked out. It is about 30 % bigger than the first version and has a painted case (off-white with scuffs and rivets, a red cross with a white edge, FIRST AID, and dark latches). The cat does **not** run faster, and there is no red sprint frame or heartbeat. The medkit only comes out for now: it does nothing else yet. Other players see it in your paw.
- It is carried in the same small fraction of slot 32 of the pose as the candy cane (0.04 = cat, 0.08 = medkit out, 0.16 = in the right paw), so `server.js` is unchanged.

### Tearing a fox apart (monster only, gore)
While the monster **holds a fox** (see "Grabbing as the monster") it can tear the fox's limbs off. It is cartoon-fox horror-game gore: blood, flying parts, screams, nothing more.
**Blood off:** the **Blood** setting (the page's settings, or the BLOOD button in the headset panel) takes **all the blood out** of what you see while arms and heads **still come off**: the torn-off piece flies, bounces, rolls and can be picked up as before, and the stump, the raw flesh and splinter of bone at the tear, the sounds and the screams are the same. What goes: the spray of droplets, the splats on walls and floors, the pools under a body, the blood on your view, the red smears on stumps, on the torn-off pieces and on a fox's chest, and the little flesh chunks that bounce about. The dark red frame that closes in while you bleed out stays (it is a warning, not blood). Turning blood off wipes what is already on screen; turning it back on only affects what is torn after that. Each player has their own setting.
**Computer:** while you hold a fox, **Z** tears off its **left arm**, **X** its **right arm** and **V** its **head** (clicking no longer tears; **F** is the only key that changes form, and **Q** the only key that starts the rage).

**Headset: you really grab and pull.** There is no button for tearing any more. One paw holds the fox (grip, as before). **Squeeze the grip of your other paw while it is on one of the fox's arms** (or on its **body**, to tear off the **head**: the paw that holds the fox holds its head) and **pull away**:
- the arm (or, for the head, the whole body on a long thin neck) **stretches after your paw** and everybody sees it,
- both controllers **rumble harder and harder** the further you pull (the free paw most; a short click when the grip catches; respects the "vibration" setting),
- at about **35 cm of stretch the limb tears off** with the usual gore,
- let go of the grip early and it **snaps back**, nothing is torn; letting go of the paw that holds the fox ends the pull too,
- after a tear, let go of the grip and squeeze again to grab the next limb (so you cannot tear a second one by accident).
Which limb you grip is simply the one your paw is on (the arm line from the shoulder to the paw, or the body); a limb that is already gone cannot be gripped.
- **The stump:** a torn-off arm is not ripped out at the shoulder any more. The **upper arm stays on the body as a stump (about 20 cm) and the red, ragged wound is at its end** (flesh, a splinter of bone, blood-soaked fur above the tear), which is also where the blood spurts from. The part that flies off is the rest of the arm (elbow, forearm and paw). You see your own stump too when you look down.
- **One arm torn off:** that paw is gone for good (this life): in a headset it disappears and is not tracked as a hand, on a computer it cannot press, punch or grab. The fox keeps bleeding from the stump, walks a bit slower (85 %) and cannot be grabbed by that paw.
- **Both arms torn off:** no paws at all, the fox can only crawl (55 % of its walking pace, a lower jump, no ledge climbing), cannot change into the monster, and **bleeds out in 15 seconds**: a counter ("BLEEDING OUT 12s") runs on the screen, a dark red edge closes in and the fox dies when it reaches zero. Being let go of does not stop it.
- **Head torn off:** the fox **dies at once**; the head flies off, a fountain of blood sprays from the neck and a pool forms.
- **The spine comes out with the head (v64):** a torn-off head takes its **spine** with it, a bloody chain of vertebrae that hangs below it. Carried, the head is held by its crown and the spine dangles; lying on the floor, the spine lays itself out flat. **The spine has jiggle physics (v66):** once it is out of the body it is a chain of points hanging from the neck, so it swings and lags behind the head, whips when the head is thrown, and drags and settles on the floor and walls (it is left alone a few seconds after the head lies still, and far from you it just hangs). The white bone splinters at the stumps and torn ends, and the white chunks, are gone: the wounds are raw red flesh and sinew only.
- Every tear makes the part fly (it tumbles, bounces and leaves blood on the walls and floor), sprays blood in a fan from the stump, throws chunks, splatters walls, floors and ceiling with blood splats that stay for a good while, leaves a pool where the fox dies, and puts blood on the camera of the one who is torn apart. The stump keeps spurting while the fox lives. The wet rip, a bone crack and a squelch are played for everyone near, and the fox screams (a short, cut-off scream for the head).
- **Dying and coming back:** a fox that dies of this lies on the floor about 7 seconds, then comes back at the spawn whole again (arms, head and blood all reset), like after a punch death. Other players see the torn fox: missing arms with red stumps, bloody chest, a neck stump and no head, and a "NO ARMS" / "BLEEDING OUT" name tag.
- **The AI foxes in the Backrooms** can be torn apart too (they bleed out as well, then come back).
- Needs a **tearing hand free**: only while you are holding a fox; a short cool-down (0.4 s) between tears; the same arm cannot be torn twice.
- **The server needs the new `server.js` as well as the new `protex.html`.** An old server refuses pose values above 1000 in slots 21 and up, and the new pose flags go up to 32767 (the pull adds bits 13-14).

Technical: nothing new is sent as a message; it rides on the pose. `s[29]` flags add **512** (left arm gone), **1024** (right arm gone), **2048** (head gone) and **4096** (bleeding out) to the old ones (1 sprint, 2/4 hands, 8 left VR, 16 teleport, 32 monster, 64 knocked out, 128 dead, 256 footstep). The monster says what it tore in `s[31]` as `1000 + 2 x (4 x number + kind) + paw` (number 1 to 400, kind 1 left arm, 2 right arm, 3 head) for 0.8 s; the held fox (the victim) applies it once per number and reports what it lost in its own flags, so every screen draws the same thing (the victim decides; the monster cannot kill by lying). **The pull** adds bits 13 and 14 of the monster's own flags (value 1 = pulling the left arm, 2 = the right arm, 3 = the head; `8192 x value`) while it is pulling; with slot 30 (which fox it holds) and slot 31 (which paw holds it) every other screen can draw that fox's arm, or its body, stretched toward the monster's free paw, and thin out its neck. The tear itself still goes through the code in slot 31, so the held fox still decides for itself. The server accepts values up to 100000 in slots 29 to 32 (`test_server.js` checks that flags 8191 and 32767 and the code 4207 are relayed unchanged and that 100001 is refused).

### Picking up severed limbs (monster and fox)
An arm or head that has been torn off lies where it fell (for about 40 seconds, then it fades) and **anyone can pick it up**: the monster and the fox alike.
- **Headset:** squeeze the **grip** of a paw that is next to it (within about 26 cm; the monster's size makes it a bit more). Let go of the grip to **drop** it, or let go in the middle of a **flick of the paw** to **throw** it (it keeps the paw's speed). A paw next to a *fox* still grabs the fox first, and a paw that has just pulled a limb off does not snatch the pieces until you let go of the grip.
- **Computer:** point the cross-hair at the piece (the hint says **G: PICK UP**) and press **G**: the free paw (right first) reaches out and takes it, as for a fox. **G** again drops it, **C** throws it the way you are looking. While the monster holds a fox in one paw, the other paw can still take a piece.
- Each paw holds one piece, so **two at once** works (an arm in one paw and a head in the other). A held arm **hangs from the paw** by its torn end (or by its paw end, if that is where you took hold), **swings** as you move and **keeps dripping blood**; a head hangs by its neck.
- You let go of whatever you hold when you are knocked out, when a monster grabs you, or when that paw is torn off.
- **Other players see it** hang from your paw and fall (or fly) when you let go. Pieces are only decoration: each player's own screen simulates the pieces lying about, so when somebody picks one up it vanishes from the nearest spot on everybody else's floor.
- It rides on the pose too: slot 32 (the throw number, 1 to 999) now also carries what you hold, **above 1000**: 3 bits for the left paw and 3 for the right (the low 2 bits are 1 left arm, 2 right arm, 3 head; the third bit means it hangs by its paw end). The server already accepts that (it takes values up to 100000 in the later slots), so **no new `server.js` is needed beyond the one from the tearing update**.

### The fox model
The fox is modelled after the reference 3D model you sent: a broad head with a long pointed muzzle, a black nose, amber eyes, big upright ears (white fur inside with a dark brown rim, orange and dark brown at the back and tips), **white cheeks, chin and throat**, an orange face and neck; an **egg-shaped body with a long white chest patch**; **long, thick orange arms** that end in orange paws. **No tail and no legs** (the reference has none). It is built from shapes in the code, not from an image or a model file, so the game is still one `protex.html` with no extra files. Your chosen colour (the colour picker) tints the fur everywhere; the white stays white. The monster form is still black fur with a grey chest patch. Torn-off arms and heads, stumps and blood stains use the same new shapes.

### The pitfalls hall
In the Backrooms, to your left as you step out of the lift (its near wall is 10 m away, its middle 22 m), is a hall of **6 x 6 square pits** like the photo: a 24 m x 24 m room with a doorway in the middle of each side, inside it 36 pits (2.83 m across, **2.88 m deep**) with 1 m ledges between them and round them. The ledges are floor level and the pit walls are plain walls. **A pit has no floor you can stand on**: what looks like its bottom is bright water far below, and when you fall through it you drop into the Poolrooms (next section). A plain black door on the hall's north wall is only for show. No dark zones, dividing walls or pillars are built in or within 3 m of the hall. The AI foxes keep off the pits.

### The Poolrooms (down the pits)
Falling through the bottom of any pit drops you out of the ceiling of the Poolrooms' **great hall**, above the same spot of its big pool, and you keep falling (and keep your speed) until you hit the water and the pool floor. It is a second kind of Backrooms: **white-tiled halls lit dimly** (the tiles are plain white, drawn one by one with bevels, hairline cracks and a little grime; no colour in them anywhere). The darkness comes from the lighting, not from the surfaces: the air is a dim neutral haze, there is only a low ambient light, and each ceiling lamp throws a soft pool of light on the tiles and the water below it, so the halls go dark between the lamps (the headlight, B/E, lights what you point it at as everywhere else). Full of water that ripples and catches the light, with a faint electric hum instead of the Backrooms' buzz.
- **Layout**: 64 m x 64 m, nine rooms in three rows, far to the east of the factory. The great hall (6.4 m high) is in the middle with a 22 m x 22 m pool and a 3 m deck round it; the other eight rooms (4.2 m high) each have their own pools: two long lap pools in the north room, a pool with four pillars standing in it in the south room, two long pools in the east room, one in the west room and one in each corner room. 11 pools in all, every pool 1.1 m deep. Every room is joined to its neighbours by doorways (6 m wide into the great hall, 4 m elsewhere).
- **The ceiling holes**: the pits of the pitfall hall come out of the great hall's ceiling. The ceiling has **36 square holes** in the same 6 x 6 pattern as the pits (2.83 m across), each the top of a white-tiled shaft 3.5 m tall that ends in water (you see its underside, rippling, from below). Fall through a pit and you come out of the matching hole and drop 8 m into the pool with your speed. The holes are 6.4 m up, out of reach from the deck, but if you ever do rise past the water at the top of a shaft you come out on the ledge beside the matching pit in the Backrooms.
- **Water**: it is a shader: travelling ripples, a mirror-like sheen at a slant, glints, light patterns (caustics) wobbling on the pool floors and ceilings, and a darker underside when you look up from below. The pits' bottoms in the Backrooms use a brighter version of it. It is only for show. You wade through it (you can walk across the pools and climb out of any of them the usual way: on a computer face the wall and hold **W** and **Space**, in a headset pull on the pool's wall with your paws). With your head under the water the view goes dim and murky.
- **The way out** is hidden: a **small plain door** (0.72 m wide, 1.55 m tall, pale grey like the walls, with no light on it and no glow on the floor, only a tiny dim EXIT plate over it) in the far corner of the **north-west corner room**, in its north wall 2.4 m from the west wall. Walk up to it (within about a metre) and you are back in the Backrooms, just outside the pitfall hall's south doorway. (It used to be a big lit green door in the north room; that one is gone.) The lift is not reachable from here. If you are killed, the game restarts as usual.
- Nothing else is changed: gravity, climbing and your controllers work as everywhere else. The AI foxes stay in the Backrooms (a fox you were carrying is dropped when you fall). The server needed no change: the Poolrooms sit inside its 300 m world limit, so other players still see you move there.

### AI foxes in the Backrooms
Eight AI foxes (BOT ONE to BOT EIGHT) wander the Backrooms so the grab can be tried alone: two start near the arrival point and the others further out (about 8 to 20 m, 14 to 26 m, 20 to 34 m, 26 to 42 m, 34 to 52 m and 40 to 60 m away), so they are spread over the bigger maze. They run on each player's own screen (they are not shared), only exist inside the Backrooms, and can be grabbed, thrown, punched and torn apart like any fox.
**They keep off the pits** (next section): a fox on the ground treats a pit's edge like a wall, none starts beside one, and one that is flung or carried over a pit and let go comes down on the ledge it last stood on.
**A fox with both arms torn off cannot walk** (it has nothing to swing): it stands where it is until it bleeds out after 15 s (one arm gone does not stop it). It can still be pushed, grabbed, thrown and punched.

### The voting hall (Christmas lounge behind the lobby door)
The big door under the PROTEX sign in the lobby **opens by itself** (two leaves slide apart, a lamp turns from red to green) when you or another player walk up to it, and leads into a small, cosy Christmas **VOTING HALL** (13 m x 11.5 m, much smaller than the lobby), laid out like this (door at the bottom):
- a red runner and a **rope lane** (brass posts, velvet ropes) run from the door to the north wall and swell round the **big Christmas tree** in the middle: that is the queue lane;
- the **fireplace** (stone chimney, mantel with stockings and candles, two armchairs, a cocoa table, a lamp on a side table) is on the **west** wall;
- the **three vote plinths** (gift boxes with a snow-globe, a big VOTE button and a hanging sign) stand in a column on the **east** wall, in front of three snowy windows; the QUEUE board and the VOTE board hang on the north wall, and a round timer ornament hangs over the lane;
- a coat bench and a cocoa and cookie table by the door, candy-cane pillars, nutcrackers, a snowman and a sleigh.
- the three windows show **one night panorama** (a single moon over the middle window, aurora, mountains, pines, a lit cabin and a lamp post) with snow that falls past the glass; over the fireplace hangs a large oil painting (a cabin at dusk) in a gilded frame with a picture light; there is also a bookshelf with antlers above it, a grandfather clock with a swinging pendulum, wall sconces and two framed samplers by the door.

**Performance (Quest):** the lobby's animated screens (the terminal and the security monitors) and its dust are only redrawn while the lobby can be seen (not from the hall, the shop or the maps), every texture is uploaded before play so none hitches when it first comes into view, an avatar's pose no longer allocates objects each frame, and a glow sprite (string-light halo, spark, dust) can never grow larger than 16 % of the screen height however close it is to your face (that overdraw was the heaviest thing in the hall).

**A punch is a fist (computer):** when you punch with R as the monster, the paw closes into a fist (all fingers and the thumb curl, the knuckles lead) while it is thrown out and held, and opens again as it comes back. A click that presses a button or grabs keeps the pointing finger. (`pw_fist.js`)

**The Factory: details and hitboxes:** about 200 new detail props (cable trays, ducts with flanges and hatches, sprinkler mains with heads, a monorail and hoist over the docks, door frames with EXIT and FIRE ASSEMBLY signs over every doorway, hall columns with base plates, extinguishers and placards, hydraulic power packs, a tool-crib cage, a scissor lift, zebra crossings, goods-in conveyor and wrapper, office clutter, warehouse dock lights, bollards and balers, boiler gauges and lagging, a locker-room shoe rack and sinks, canteen fridge and hood, machine-shop pillar drill, grinder and bar-stock rack, foundry ingots and ladle stand, floor drains, manholes, puddles and floor text). **Hitboxes:** everything solid up in the roof (trusses, ducts, pipes, the crane, lamps) and the props on the floor now blocks you, your paws and a thrown fox. Most of it comes from an automatic pass that gives a box to every substantial hanging or standing object that does not already have one; the catwalk rails are solid (with the stair mouths left open) and the stairs have solid sides. The staircase hand rails follow the same height line and two bars as the catwalk rails and end exactly where the deck rail begins (the first staircase also has a closing rail at the west end of the deck). A barrel and a cable drum that overlapped the second staircase were moved. Nothing that was reachable on foot before is now sealed off (checked with a flood fill). (`pw_factory.js`)

**Punching the fox in your paw:** while one paw holds a fox (G on a computer, a grip squeeze in a headset), the **other paw can punch it**. Computer: press **R** (the free paw swings at the held fox; the hint line shows `R: PUNCH`). Headset: make a fist with the free paw (grip and trigger) and thrust it at the held fox; grip alone with the trigger up still starts a tear. A punch counts like any other (a raging monster's counts twice, half a second between punches): the fox **stays in your paw** and goes limp ("KNOCKED OUT n/5", the 3 seconds start again with each punch) instead of being knocked away, and the **fifth punch kills it** and lets go of it. It works on other players and on the AI foxes in the Backrooms and the Factory. (`pw_heldpunch.js`; no server change: the punch is told in the existing pose slot, as 20000 + paw + 2 x the punch number.)

**Thrown AI foxes stay under the ceiling:** a fox that is thrown (or knocked) upward used to fly through the Backrooms ceiling, and its ears showed above it. Its head is now tested against the ceiling the whole time it rises: it bumps the ceiling, stops going up and falls back down. This is the same for every map that has AI foxes. (`pw_ceiling.js`)

**Thrown foxes tumble:** a thrown fox (an AI fox, or another player) used to fly with its head and arms flopping while its body hung stiffly under the head. Now, while it is in the air, its torso turns over as a rigid body about the way it is flying (faster for a harder throw), the chest hangs from the head along the torso, and the head and arms ride along. The tumble stops the moment the body touches something. A knocked-out fox lying on the floor does not spin. (`pw_tumble.js`)

**Settings on a computer:** a **Mouse sensitivity** slider, 0 to 100, default **20** (20 is the speed it always had; 100 is five times as fast; 0 is the slowest, not frozen). It is saved in the browser. The **Controller vibration** option is no longer shown on a computer (it is still there in the headset browser's settings, and the controllers vibrate by default). (`pw_sens.js`, `pw_vib.js`)

**The map is fixed during a round:** the pits of the Backrooms do not drop you into the Poolrooms, and the Poolrooms' exit door and shafts do not take you to the Backrooms (the lift was already locked); falling into a pit or walking into the exit door puts you back at the start of the round's map. Outside a round (free roam) they work as before. (`pw_roundlock.js`) The Poolrooms' great hall had four doorways whose openings reached up to its 6.4 m ceiling, past the 4.2 m ceilings of the rooms beyond, so you saw the empty dark above them; they are now closed over the doorways.

**One paw, one thing:** a paw holds either a fox or a severed limb, never both. A paw with a limb in it cannot take a fox (squeeze or G), a paw holding a fox cannot pick up a limb, and a paw carrying a limb cannot start pulling a part off the fox you hold; the other paw is still free. (`pw_samehand.js`)

**Pulling a head (headset):** squeezing the free paw on the head (or its neck) grips it, and **the head stays exactly where it is, and the fox stops shaking in your paw, until you pull**: from then on the head follows how far the paw moves from the spot where it gripped, the neck stretches, and at 0.35 m it tears off (the body stays in the other paw). Let go and the head eases back. `test_headpull` is `pw_headpull.js` in the test folder.

**Grabbing grabs the middle of the torso:** the grab reaches anywhere along a fox's body (from just under the head down to the hips), not just its head, and a held fox (a bot or another player) is carried with its torso in your paw and its head above it, so the free paw can reach the head to tear it off. A knocked-out fox hangs from the paw with its arms dangling, instead of lying on the floor under your hand.
- **Lighting and effects:** the room is lit like a cabin at night. While you are inside the room light is dimmed and warmed (it fades in as you step through the door and is put back exactly when you leave or a round starts). The fireplace gives a flickering orange light and a glow on the floor, the tree and a lamp add their own warm lights, every bulb has a soft halo, sparks rise from the fire and dust drifts in the warm air. It is only drawn while you are near it or inside.
- **Monster form is locked** from the moment you walk in (you are turned back into a fox) and **comes back when you walk out** (F / X / the VR gesture say so in a toast while inside).
- **Queue:** everybody standing in the hall is in the queue, in the order they walked in. The QUEUE board shows the order, who has voted and your own place; the hall status board shows the phase.
- **Step 1, vote for a map:** BACKROOMS, POOL ROOMS or FACTORY. Each has a plinth with a snow-globe and a big VOTE button (touch it with a hand in VR; click it on a computer). Press the same button again to take your vote back. **The first vote starts a 12 s timer (unless everybody already agrees)** (the round timer ornament above the room counts down); when it ends the map with the most votes wins (a tie is drawn at random).
- **Step 2, vote for a mode:** **KILL THE NPCS** or **1 MONSTER** (1 MONSTER needs at least **2 players in the hall**; it is greyed out otherwise). The first mode vote starts its own **8 s** timer. If nobody votes for 40 s, KILL THE NPCS is used. **The round starts the instant the mode vote ends** (there is no countdown any more).
- Anybody who walks out takes their vote with them; an empty hall starts over. People who walk in after the round has started wait for the next round.
- **KILL THE NPCS:** everybody in the round is a monster on the chosen map, hunting the 8 AI foxes (on your own screen). First to kill them all ends the round (6 min limit).
- **1 MONSTER:** the server picks one of the players to be the monster; the others stay foxes. Dead foxes stay dead; the monster wins when all foxes are dead, the foxes win after 4 min. No AI foxes.
- **SHAPESHIFTER (v74):** removed in v113 (the wendigo is the shapeshifter now, see below).
- The lift is off for the people in a round. When the round ends everybody is returned to the hall as a fox.
- **Online** the server runs the vote (`makeVote` in `server.js`, the same engine the page uses on its own when you play alone). Messages: client -> server `{t:'vote',k:'map'|'mode',v}` and `{t:'npcdone'}`; server -> client `vote` (snapshot: `ph, rem, q, v, mapWin, modeWin, can, round`), `round {map,mode,ids,mon,el}` and `roundend {why,who,map,mode,mon}`. **After updating you must redeploy the server** (`server.js` changed); alone/offline the page runs the same vote locally.
- Tests: `node test_vote.js` (server only, 50 checks).

## Gravity
Gravity is now 1.08 times 9.8 m/s² (it was 0.9), 20 % stronger. Falls are quicker and jumps are a little lower; nothing else about movement or climbing was changed.

## Validation and limits
Messages over 8 KB are refused; head speed above 40 m/s is clamped; hands are held within 2.2 m of the head; positions are limited to ±300 m; idle sockets are closed after 45 s;
names are sanitised; one room per connection.

**Faster voting:** the map vote now lasts **12 s** (it was 20 s) and the mode vote **8 s** (it was 20 s), and the round starts the moment the mode vote ends (the 6 s "GET READY" countdown is gone). This changes `server.js` (the vote engine), so a hosted room needs the new `server.js` deployed; the page has the same engine for playing alone.

**Everybody agrees, skip the wait:** when **every player** (see the next note) has voted for the **same** map (or the same mode), the vote moves on **at once** instead of waiting for the 12 s / 8 s timer: the map vote goes to the mode vote, and the mode vote starts the round. If even one player picked something else, or has not voted yet, the timer runs as before; if a player walks out and the rest all agree, it moves on too. Alone in the hall, your one vote is everybody, so each vote goes straight through. This is in the vote engine, so `server.js` changed again (redeploy the room server).

**Everybody in the game votes:** the vote now counts **every player in the room**, not just the people standing in the voting hall. The server accepts a vote from anyone, and the vote only skips ahead early when **all of them** (hall or lobby) have picked the same map or mode; otherwise the 12 s / 8 s timer runs. A vote stays when its player walks out of the hall and goes only when they leave the game. The **round itself still starts for the players standing in the hall** (and 1 MONSTER still needs two of them there); the vote starts over when the hall is empty. The buttons are still the plinths in the hall, so a player in the lobby has to walk in to press one. `server.js` changed (redeploy the room server); the server also sends the new vote state the moment a vote comes in.

**Voting hall hitboxes:** the props in the hall that had no collision are solid now: the **armchair** in the north-west corner (seat, both arms and the back), the whole **bookshelf** (it was only its two side panels), the **bench** by the door (its body, not just the top of the seat), the wooden **trim** either side of the doorway, the **top of the grandfather clock**, the **jar and lamp on the table** by the door, the **upper tiers of the Christmas tree** (the old solid stopped at 2.4 m), the **chandelier** and the ceiling's **cross beams**. The doorway, the runner, the front of every vote plinth and the middle of the hall stay open (`pw_hallhit.js` checks all of it). `server.js` did not change for this.

**Hall hitboxes trimmed:** the two **nutcrackers** by the door had one tall block (1.8 m high and a flat top); they now follow the figure: a body block (0.8 m wide, 1.0 m high: legs, coat and arms) and a narrow head-and-hat column up to 1.66 m. The **chandelier**'s hitbox is now its ring (open in the middle) and the **tree's upper tiers** are stepped to the shape of the tiers, instead of plain blocks. `server.js` did not change.

**Hall: the armchairs and the stockings in detail:** the two red armchairs by the fire (the hall's "couches") now have a winged, buttoned back with a rolled top, rolled arms with brass studs down the front, a piped seat cushion, a fringed skirt, four turned legs, a tasselled cushion, and one has a green tartan throw over its arm while the other has a cream knitted pillow. The six stockings on the mantel are knitted now: striped legs with diamonds, heel and toe patches, fluffy cuffs with a name tag, a loop on a gold hook, and something peeking out of each (a candy cane, a wrapped gift or a sprig of holly). The chairs' backs and arms are solid too (`pw_hallhit.js`). `server.js` did not change.

**Settings in categories:** the settings window (M, or the three-lines button) has four tabs so it is not crowded: **Audio** (Music, SFX), **Gameplay** (Mouse sensitivity on a computer; Controller vibration in a headset browser), **Graphics** (Field of view on a computer, Saturation, Contrast) and **Gore** (Blood). It opens on Audio and keeps the tab you were on while the page is open. The left and right arrow keys, Home and End move between the tabs when one is selected, and on a phone the four tabs wrap into two rows. Nothing about how the settings work or are saved changed; the panel inside the headset is the same as before. `server.js` did not change (`pw_cats.js` checks the tabs).

**1 MONSTER time limit and dying in a round:** a **1 MONSTER** round now lasts at most **3 minutes** (it was 4); when the time is up the foxes win. (KILL THE NPCS keeps its 6 minutes.) And when you **die in a round** (a fifth punch, a thrown body, a torn-off head, bleeding out) you stay down for **5 seconds** (a torn-off head used to take 7) and are then sent **back to the lobby (the voting hall)** as a fox, in either mode; the round goes on without you. The client tells the server with `{t:'out'}`; the server counts that player as out of the round: in 1 MONSTER the monster wins once every fox is dead or out, and in KILL THE NPCS the round ends (`allout`) when every player is out (a solo player's round simply ends). Somebody who is out can use the lobby lift again. Outside a round a death still just respawns you at the spawn point. **`server.js` changed: redeploy it on Render.**

**Lower code console:** the service terminal next to the spawn (the keyboard and screen where you pick a callsign and host or join a room) is **0.3 m lower**: the desk is 0.48 m high instead of 0.78 m, the keyboard sits at about 0.65 m and the screen is centred at about 1.3 m, so both are easy to reach in a headset. Its collision follows. Nothing else changed (`server.js` is untouched by this one).

**Smaller console keyboard:** the console's keyboard is 10% smaller (0.99 m x 0.45 m instead of 1.1 m x 0.5 m); the keys and the pressing area shrink with it.

**Smaller keyboard buttons:** each key on the console keyboard is another 10% smaller (centred in its cell, so there are slightly wider gaps); the keyboard itself keeps its size, and the pressing area of each key shrinks with it.

**Smaller console screen:** the screen above the console keyboard (callsign, HOST A ROOM, JOIN A ROOM) is **20% smaller** (0.88 m x 0.495 m instead of 1.1 m x 0.619 m) and sits a little lower, so its buttons are closer together and easier to reach.

**No lift buttons for the Backrooms and the Factory:** the cab's **B2 (Backrooms)** and **B3 (Factory)** buttons are gone, together with their short plate, labels and collision; the cab panel now has only the **L1 (lobby)** and **B1 (shop)** buttons. The maps are reached through the voting hall (the lift still rides there when a round starts), and the "call the lift" buttons inside the Backrooms and the Factory still bring you back. `server.js` is unchanged (it still accepts those destinations).

**The monster is chosen in turns:** in a 1 MONSTER round the monster is no longer picked at random. It goes round the players of the round in order of player number: **p1, p2, p3, then p1 again**. The server (and the solo engine) remembers who was the monster last and the next round takes the next player after them (by number) among those standing in the hall; if nobody has a higher number it wraps to the lowest. If only some players are in the hall, those players take turns in the same order. **`server.js` changed: redeploy it on Render.**

**Shop inventory screen:** a **big touch screen (2.5 m wide)** is mounted on the shop's east wall, just north of the mirror and under the PROTEX SHOP sign, with two tabs along the top, **SHOP** (the old standby text) and **INVENTORY**. The inventory has four sub-tabs: **COSMETICS** (for your fox), **MONSTER SKINS** (for your monster), **MONSTERS** (extra monsters to play as) and **SURVIVORS** (extra survivors to play as). The only item so far is the free candy cane (see "Shop and cosmetics (v56)"), which is listed under **COSMETICS**; **SURVIVORS** lists the fox and the free cat; the other two say "NOTHING OWNED YET, OWNED : 0" for now; it is the place where owned things will be listed once currency and items exist. You touch the tabs with a paw in a headset, or aim the cross-hair at one and punch it on a computer (like the keyboard console in the lobby). The little computer on the desk keeps its old standby screen. `server.js` is unchanged.

**Monster camera TV in the voting hall:** the floating camera is gone from the shop. There is now a **TV on the back wall of the voting hall**, between the QUEUE and ROUND boards (gold frame, red recording light; the small wreath that hung there was removed to make room). While a round is running and you are in the hall (for example, you died and were sent back after 5 seconds), it shows **what the monster sees**: the picture is drawn from the monster's head, in the map being played (Backrooms, Factory or Pool Rooms), with a "MONSTER CAM: NAME" bar along the bottom. In KILL THE NPCS there is no monster, so it follows the first other player who is still alive on the map ("LIVE: NAME"). With no round, or nobody to follow, it shows a static "NO SIGNAL" screen. It is redrawn about 10 times a second and **only while a round is on, you are in the hall and the TV is in view**; the map is switched on for that one picture and hidden again, so nothing changes for the players in the hall. This is an in-game camera, not the LIV app (LIV needs a Unity or Unreal plugin, which a browser game cannot use). `server.js` is unchanged.

**Torn-off limbs on real players stick:** a bug report said that in a headset a limb torn off a real player looked torn off for the monster but came straight back and the player did not bleed out or die. The fox is told about a tear through the monster's pose (slot 31), so the monster now keeps that message for **1.6 s** (it was 0.8 s) and then **checks the fox's own pose**: if the fox has not reported the lost arm or head after about 1.3 s, the monster says it again (up to 3 times). The fox also no longer drops the message if the monster looked far away for one moment. This is checked with a test where the fox deliberately misses the first message. `server.js` is unchanged.

**Tendons:** every wound now has a few thin, pinkish, stringy tendons hanging out of it: the arm stumps on a body, the neck stump, the torn-off arm lying about and the torn-off head. Each one is a short chain of three thin segments that bends a little more each time, so it droops like wet sinew. They are tiny (a few thin cylinders per wound) and only drawn where there is a wound. `server.js` is unchanged.

## Not yet synced (ready to add)
Monsters, objectives and doors are not synced between players yet (the elevator is: the server runs it). Remote players are visual avatars only (they do not collide). The server's `room.phase` and event messages are the place to add them.

**Stretching tendons:** while a monster is pulling a limb off a fox, the limb visibly comes away. For an arm, its shoulder end separates from the body as you pull (the gap opens gradually, up to about 14 cm), leaving a red wound on the body and raw flesh with a splinter of bone on the arm's torn end, joined by twelve tendons (some thick and ropey, some thin) plus a few dripping blood strings, all attached at both ends. They start slack and bulging, then pull straight and thin as the stretch grows, and vanish when the limb tears off or snaps back. A head pull gets the same tendons along the neck. Blood gushes from the wound in time with a heartbeat the whole time, harder the further it stretches, and bits of flesh fly off near the end (none of the red parts or the blood are drawn with blood turned off). Only drawn while a pull is happening. `server.js` is unchanged.

## Installable web app and the Quest store package (v61)
- **Web app files.** `manifest.webmanifest`, `sw.js` (passes everything to the network, caches nothing), the three `icon-*.png` files (made from the loading-screen logo) and `privacy.html` (served at `/privacy`) are served by `server.js`. `assetlinks.json` is served at `/.well-known/assetlinks.json`; it ties the game's address to the signed Quest app (package `com.doofersmerk.protex`).
- **Quest APK, built in the cloud.** `.github/workflows/build-apk.yml` ("Build Quest APK" in the Actions tab) packages the hosted game with Bubblewrap and attaches the signed APK to the run. It needs two repository secrets, `KEYSTORE_B64` and `KEYSTORE_PASSWORD` (the signing key, which must stay the same for every update and must never be committed), and asks for the host name, the app mode (`2D` or `immersive`) and a version number to raise on every store upload.
- **Store listing text** is in `STORE_LISTING.md`.
- **The official game (v62).** Add `?official` to the address (the store app's start address and the launch link do) and the game is VR only: no "Play on computer" button, no keyboard help text, no computer mode, no M key for the settings, and a browser without VR is told it is a VR game. The logo loading screen stays for at least 4 seconds. Without `?official` the page is as before (computer mode still works for testing and for friends on a PC). Share `https://YOUR-GAME-HOST/?official` for the launch.
- **No menu, straight into VR (v63).** In the official game the menu panel is never shown: when the logo screen is done the game starts the VR session by itself. A browser may refuse that until someone presses something; then one big ENTER VR button is shown over the lobby (and again after leaving VR). A browser without a headset only shows the "VR game" message. The Quest build workflow now defaults to the `immersive` app mode. The room, name and joining are done at the console in the lobby.

## Quick join and the 1 MONSTER countdown (v65)
- **Joining the game puts you straight into a room with people in it.** The page connects and sends `quick`: the server puts you in the room with the **most people** that still has space, or opens a **new room** when nobody is here. A callsign is made for you when you have none (`Fox` + two digits); if somebody in that room already uses your name, two digits are added. Leaving a room yourself (the menu's leave) does **not** drop you back in; a lost connection tries again. Pages opened with `?debug` or `?solo` do not do this (`?debug&autojoin` forces it, for tests).
- **The 1 MONSTER round counts DOWN from 3:00** (what you see in the round and on the voting hall's board, which then says LEFT). KILL THE NPCS still counts up. The server ends a 1 MONSTER round at 3:00 as before.
- **The server needs the new `server.js`** (the `quick` message); the page alone does nothing without it.

## Slow tear (v67) and a stiffer spine (v68)
- **P (computer) is a toggle for tearing slowly (v67):** while you hold a fox as the monster, press **P** and its next limb is pulled off slowly: every limb takes **2.5 seconds**, everyone sees it stretch, and the order is left arm, right arm, then the head. Press **P** again to stop: the limb snaps back and nothing is torn off. Z, X and V still tear at once.
- **The slow tear pulls, it does not stretch (v69 to v71):** with P the limb is drawn a few centimetres toward you from where it hangs and kept there (it no longer creeps longer as the tear goes on), shakes harder and harder, strains and bleeds, and then comes off. (A headset pull still stretches to 35 cm.)
- **The torn-out spine is stiffer (v68):** it still swings and drags, but it settles quickly and no longer whips about.

## More gore and bruises (v72)
- **More gore:** a torn-off arm or head sprays about 1.7 times as much blood and throws about 1.8 times as many chunks of flesh, leaves more splatter on the walls and floor around it (and a pool of blood under an arm as well as the head, a bigger one under the head), and the stumps bleed harder and for longer. The caps on blood drops, splats, chunks and pools were raised to hold it (blood off still takes all of it out).
- **Bruises:** a fox gets purple, blue and green-yellow bruises on its belly and on its face (forehead, around the eyes, cheeks). They come up as it is thrown, knocked out, killed or has a limb torn off, a few at a time (the more it is battered, the more bruises and the darker), and they fade over a few minutes. Every bruise is laid point by point on the body or the skull itself, so it wraps around the curve instead of sitting flat. Everyone sees them (they follow the same flags as the rest of the gore, nothing new is sent); they are not blood, so the blood setting does not remove them.

## The cat's medkit puts an arm back on (v73)
- **How:** as the cat, hold a torn-off **arm** in one paw (G on a computer, a squeeze of the grip in a headset), take the medkit out in the other paw with the ability button (Q on a computer, Y in a headset), stand next to the fox that lost that arm (within about 2 m), and press the ability button again: the arm goes back on. The fox has its arm again (everyone sees it and the stump is gone), it stops bleeding out if it was bleeding, the arm in your paw is used up, and the medkit stays out. With no matching fox close enough, or no arm in the other paw, the button puts the medkit away as before.
- **Whose arm:** the arm has to be the one that fox lost: the same side (left or right) and the same fox colour. It works on players and on the AI foxes.
- **Not the head:** a torn-off head cannot be put back (that would bring dead foxes back), only arms.
- **How it travels:** the cat's pose carries the fox's number and the arm in slots 30 and 31 (31 = 7000 + 10 x the number of the heal + 1 for the left arm or 2 for the right), no new server is needed. The fox that gets its arm back clears it itself; everyone else drops the piece the cat held.

## SHAPESHIFTER, the third mode (v74, removed in v113)
- **Voting:** the voting hall's mode vote now has three plinths: KILL THE NPCS, 1 MONSTER and **SHAPESHIFTER** (the middle one, with a half fox, half monster face). Like 1 MONSTER it needs at least **2 players in the hall** (it is greyed out otherwise and a lone vote for it becomes KILL THE NPCS).
- **The round:** the server picks one player to be the shapeshifter, in turns like 1 MONSTER, and the rest are foxes. There are no AI foxes. The round lasts **3 minutes**; **the foxes win if any fox is still alive** when the time is up, and the shapeshifter wins if everybody is dead first.
- **The disguise:** the shapeshifter starts the round **as a fox that looks like another player**: that player's fur colour, name tag, the cat look (if they play the cat) and their candy cane. On every other screen it is a normal fox with somebody else's name above it. Each time it turns back into a fox it picks somebody new to look like (not the same one twice in a row when there is a choice). Nothing on a screen gives it away: the hall's TV says LIVE CAM instead of naming the monster, the board does not mark it, and the end message is the first time anyone is told who it was.
- **Showing the monster:** the shapeshifter changes shape with the usual form button (**X** or **F** on a computer, the form gesture in a headset). Changing is possible every **4 seconds** (the bar says SHAPE IN n). As the monster it grabs, punches and tears exactly as in 1 MONSTER; foxes (and the cat) do not have a form button in a round.
- **How it travels:** while it looks like somebody, the shapeshifter's pose carries who in slots 30 and 31 (31 = 9000 + that player's number) and the other screens do the rest; the server only needs the new mode (it keeps the 3 minute cap and names the foxes as the winners on time). **After updating you must redeploy the server** (`server.js` changed).
- Tests: `node test_vote.js` (a round starts with two in the hall, ends when all foxes are out, is refused with one, and ends on time with a fox win), `pw_shape.js`, `pw_shape_real.js`.

## The Stalker, a second monster (v75)
- **Choosing it:** in the shop computer open **INVENTORY**, then the **MONSTERS** tab (the third one), and touch **THE STALKER** (or **THE MONSTER** to go back). It is free, the choice is saved in this browser, and it is used in every round where you are the monster, and when you turn into the monster by yourself. In the SHAPESHIFTER mode it only shows when the shapeshifter shows the monster.
- **What it looks like:** a tall, gaunt thing with a small, long, pale face (black eyes, a long nose, a wide toothy grin) in a tangled bundle of black hair with long strands down to the shoulders, on a very long, thick black neck. Black fuzz sits on its shoulders; its ribcage is bare and pink with a belt of wound cord, a thin black waist and ragged black shorts with a spike at each hip. **It has no legs.** Its arms are thin and wound with cord, with a black knot at the elbow and a black cuff at the wrist. The **left hand is a human hand** (its fingers close and open like the monster's paw does). The **right arm goes on past the wrist as a long black spike, as long as the arm itself**, in line with the forearm. (The spike is only to look at: grabbing, punching and tearing work from the same place as before.)
- **How it moves:** the head sways and now and then snaps to one side. It is bigger than a fox (the usual monster size), and its body hangs lower under its head than the monster's does, so the neck is long.
- **Other players see it** through one more bit of the small fraction in slot 32 of the pose (32; the candy cane and cat bits are 1, 2, 4, 8 and 16), so `server.js` is unchanged by it. Test: `pw_stalker.js`.


## Phantom Teleport, the Stalker's ability (v76)
- **What it does:** the Stalker has no rage. Its ability button (**Q** on a computer, **Y** on the left controller in a headset) does the **Phantom Teleport** instead: it blinks **10.5 m straight ahead**, along the floor in the way you are looking (look up or down and it still goes level), and **five thin red lines** are left hanging along the path it came by, at different heights and a little apart: bright where it landed, fading to black behind; they hang there for **1.8 seconds** (full strength for the first 0.55 s, then they fade out). The ability bar reads **PHANTOM TELEPORT READY**, then **PHANTOM TELEPORT n s** while it recharges, and the computer key line says Q is the phantom teleport for this monster. The plain monster keeps its rage and the fox keeps the sprint.
- **Cooldown:** **8 seconds**, counted from the blink. It starts again at zero in a new session.
- **Walls:** the blink never passes through anything. It uses the same three body spheres as walking (feet, chest and head, at the monster's size) and stops **0.15 m short of the first thing in the way**; anything the body would bump into counts, a step or ledge of more than a few centimetres included. With less than about 1.2 m of room it does nothing and the cooldown is **not** used. You can blink off a ledge or over a gap (you land, or fall, where you end up). It does nothing while restrained or knocked out. Whatever the paws were holding on to is let go, as in the game's other teleports, and **a fox (or AI fox) in the monster's grip is let go** too (on the fox's own screen a holder that is suddenly that far away lets go anyway, so both sides agree).
- **How others see it:** the pose update that carries the jump has the "teleported" bit (bit 4) set, which `server.js` already lets through its head-speed limit (the lift and the maps use it), so **the server is unchanged**. Another screen recognises a blink as that bit, the monster bit and the Stalker bit together with a hop of 1.8 m up to the blink distance plus 1.5 m along the floor; it draws the five lines along the way it went and keeps the avatar where it was until the new place is due, so it appears there and does not slide across the room.
- **Tuning:** `DIST` (10.5 m), `COOL` (8 s) and `LIFE` (1.8 s, how long the lines last) are at the top of the `Phantom` module in `protex.html`.
- Test: `pw_phantom.js` (the distance, the cooldown, the stop at walls, the headset branch, the lines and how long they last, and a second player seeing the lines and the new place, and a held fox being let go).

## The Stalker in a headset (v77)
- **The body stays above the floor.** In a headset the head is only 0.68 m above the virtual floor (seated mode), and the Stalker's tall ribcage and shorts used to hang about 48 cm below it, into the floor. Now the body is kept so that its lowest point stands at least 6 cm up when you stand upright: the neck is shortened first (down to 12 cm), then the body is squashed from the bottom up (about half its height at full size). Where there is room (a computer, or the monster at a smaller size) nothing changes. Other players see the same: their screen finds the floor under the Stalker's head and fits the body the same way (`Stalker.room`).
- **The spike points where the paw points.** The right arm's spike used to carry on from the forearm, which at rest points up and down. It now points the way the paw does (the controller's forward), so holding the controller normally points it straight ahead. It is the same on every screen, because it follows the paw's pose.
- Tuning: `BOT`, `DROP_MIN` and `GAP` in `Stalker.room` (`protex.html`).
- Test: `pw_stalker_vr.js` (the body against the floor at the headset's height and at a computer's, looking in several directions, the spike against the paw, and a friend's view of both).

## Grabbing a running player (v78)

Every screen draws the other players about a quarter of a second behind where they really are. When a fox and a monster both run, the monster could grab a fox that the fox's own screen thought was several metres away. The fox's screen then refused the hold, so he kept running while the monster saw him in its paw, and when the monster let go he jumped back to where he really was.

Now a fox is held when the paw is drawn up to 12 m from him on his own screen, and he is pulled in from there. If a hold is never taken up (the fox really stays more than 12 m from the paw), the monster lets go after 2 seconds, so nobody keeps holding a picture of a player who is running about.

## The Stalker's spike (v79)

The spike on the right arm followed the controller's grip, which on a Quest controller points well above where you point, so held normally it stuck up or sideways. It also went straight through floors and walls (a metre long, a long way under the floor when the arm hangs low).

Now the spike follows the controller's pointing ray, measured on the controller itself every frame, and (it used to stop at the floor and at walls; since v84 it does not, see below). On a computer nothing changes.

Both of the Stalker's hands are spikes now, the same size (the left one used to be a human hand).

## The Stalker's spike does not move you (v81, taken back)

For a short while the Stalker's hands and spikes pushed the player out of walls in the headset, like the arms do. With a spike a metre long that moved the player about, made the player vibrate and could push the player out of the map, so it is out again. (The spike is no longer shortened at floors and walls either, since v84.)

## The Stalker pierces and cannot grab (v82)

The Stalker can no longer grab: no fox, and no severed piece, in a headset or on a computer (G does nothing for it).

Its spikes pierce instead. In a headset, hold grip and trigger and thrust a spike along its own length: a fox anywhere along the spike is hit, not just one next to the hand. A hit from a Stalker kills the fox at once (the same as a fifth punch: the fox is down for 5 seconds and comes back at the spawn). Other monsters still need five punches.

## Stuck on the spike (v83)

A fox pierced by a Stalker's spike dies at once as before, but now its body hangs on the spike (about half way along it) and it cannot come back until the Stalker pushes it off: thrust the other spike at the stuck fox (or click with the other paw on a computer) and it falls free, and its 5 seconds begin. The same spike cannot push it off, and the Stalker cannot pierce another fox while one is stuck. A phantom teleport also shakes it off. While a fox is stuck its respawn clock waits.

## Full-length spike, a real impale, and the Quest frame rate (v84)

The Stalker's spikes are always their full length. They no longer shorten at the floor or at walls (and the game no longer tests them against the map every frame).

A pierced fox now has the spike through its chest: its head hangs 0.3 m above the spike and the body drapes below it, instead of being held by the head. Everything else about being stuck is as before (dies at once, stuck until the other spike pushes it off, clock waits, teleporting shakes it off).

Frame rate in the headset: every light costs every pixel it could reach even when it reaches nothing. In the Backrooms, the Factory and the Poolrooms none of the lobby's lights reach anything, so all of them are switched off there. In the lobby the hall's three lights (fire, tree, lamp) are off while the hall is hidden, and on in the hall and in the menu view. All three shader variants are built while the game loads, so switching costs no hitch. A test renders the same frame both ways and checks that not one pixel differs. The headset picture is also drawn at 90% of its size (about a fifth fewer pixels).

## Five generators, to escape (v85)

In the 1 MONSTER mode, on every map, five generators stand around the map. The foxes escape by running all five: put a paw on a generator and keep it there for 7 seconds (the controller buzzes while you do; take the paw off and the bar drains slowly). A pillar of light on top shows how far along it is (red and short, amber and taller while it runs, green when it runs) and is seen from every side. When all five run, the foxes escape and win at once; everybody goes back to the lobby. The monster cannot run them, and neither can a fox that is down, dead or held.

The clock for these two modes is 5 minutes (it was 3) and when it runs out the foxes did not escape, so the monster wins (it used to be the foxes). KILL THE NPCS has no generators.

The five spots are picked by the first player's game and the server tells everybody the same ones, so they stand in the same places for everyone. They are spread round the map, kept clear on all sides, away from where the foxes arrive and from the lift, and never in a closet or on an island. Each is solid (a box on the map) until the round ends. The HUD shows how many are running.


## Falling through thin floors, a bleeding spike, and the generators (v86 to v88)

Falling through a raised floor (v86). The Factory's catwalks are 12 to 15 cm thick. When a sphere's centre ended up inside a thin box, the game pushed it out by the nearest face, which for a slab is the far side about as often as the near one. A paw pinned under a deck and pulled up hard drags the whole body down 0.4 m in one step, the feet land inside the slab, and out the bottom you went. Now the push-out is told where the sphere came from: one that was above a slab and is now at or past its top is put back on top of it, however far it moved, and one that was under it goes back under. A sphere that starts inside a thin slab is pushed out on the side the body is on. Arms and torso hanging below the floor you stand on can no longer push you down through it. Nothing is teleported and no movement is limited. Tested with the Stalker standing on 10, 12 and 15 cm decks with the paws slammed into them at up to 5 times a second at 30, 36 and 72 frames a second.

A fox on a spike bleeds (v87). The moment the spike goes through, blood sprays out of the back and the front and splashes whatever is near; then it keeps running out of the wound and dripping off the spike, the spike itself is red from the chest outward, the fox's chest is stained, and a pool spreads under it. All of it is drawn from the spike's own position every frame, so it moves with the spike and stops when the spike lets go. Everybody sees the same wound, the stalker included. With BLOOD OFF in the settings none of the red is drawn.

Generators (v88). Same size, same box you cannot walk through, same panel, bar, pillar and 7 seconds. New: a painted, rusted and scratched body with seams, rivets, louvres and a stencil; angle-iron corners, bolts, copper pipes with flanges, a hose, cables on the floor and loose wires hanging out of an open junction box; a toggle row, an emergency button and two gauges whose needles move; three indicator lights and a wire that sparks now and then; a vent with a turning fan; an engine that shakes (more while it runs); a little exhaust smoke and a glow on the floor while it runs; a shadow under it. The details are merged into a few meshes and none of it is animated further than 40 m away.

## A pulled head that stretched, and the stalker's spike on NPCs (v89)

- **Pulled head.** When one paw holds a fox and the other pulls its head, the head now follows only how far the pulling paw has moved against the body. Before, when both paws moved together (walking, turning), the head moved by the paw's motion and by the body's motion, so it stretched away from the paw.
- **Spike on NPCs.** The stalker's spike now goes through AI foxes like it does through players: dead at once, hanging on the spike (they do not come back while stuck), and the other spike pushes them off. Before, it only knocked them back like a normal punch.
- **Stalker torso seen by others.** In a headset the head is only 0.68 m above the floor, so the stalker's body was squashed to half height under its big head. It now keeps its full size and leans back a little (at most 40 degrees); what ends up under the floor is the hips.
- **Scarier stalker face.** Only the painted face changed: hollow slanted black eyes in bruised red sockets, heavy brows, dark veins over the temples, a mouth stretched almost to the ears and full of needle teeth, cracks from its corners, and red drool. The head, hair and animation are the same.

## KILL THE NPCS: the server owns the NPCs (v90)

Everybody in a KILL THE NPCS round now sees the same NPCs in the same places.

- The server names one player in the round whose game walks the NPCs (the maps' walls are in the game, so that is where they can be moved). That game reports them to the server about 7 times a second, and the server hands the state to everybody else, who only show it.
- Punches, grabs, spears, throws and tears from any other player are sent to the server, which passes them to the player who walks the NPCs; the result comes back to everybody in the next update.
- The server decides when the round is won: when the state it holds has every NPC dead, it ends the round for everyone and credits the player who killed the last one.
- If the player who walks the NPCs leaves or dies, the server picks the next one, who carries on from the state the server holds.
- Playing alone (offline) and free roam in the Backrooms work as before.
- **3 seconds before the lobby.** When the last NPC or the last fox is killed (any mode), everybody stays in the map for 3 seconds, with the win message showing, before they are sent back to the lobby.

## A whole arm comes off, and a cat's pieces are cat-coloured (v91)

- **A pulled arm comes off whole, at the shoulder.** The arm stretches out from the shoulder, and when it tears the whole arm goes with it (upper arm, elbow, forearm and paw). Only a short socket is left on the body, with the red wound at the shoulder. Before, the upper arm stayed on the body and only the forearm flew off.
- **A cat's torn-off arm or head is cat fur, not fox.** The torn piece, the blood spray and the chunks used the fox colour of the player; they now use the fur the player is really wearing (a cat's grey-brown, or a dyed fur).

## Fur colour for survivors (v92)

- **INVENTORY, SURVIVORS** now has three rows of buttons, **R**, **G** and **B**, each from 1 to 9 (1 is none of that colour, 9 is all of it), so a fox or a cat can have almost any fur colour. A swatch shows the colour, and **USUAL FUR** goes back to the normal coat.
- Each survivor keeps its own colour (the fox and the cat are set separately: pick the survivor first, then the colour). It is saved in this browser.
- Everybody sees it: the body, arms, paws and the head are painted in the picked colour on other players' screens, and torn-off arms and heads are that colour too. The server passes the colour along with the player list, so players who join later see it as well.
- Survivors only: monsters keep their own look.
- Fixed on the way: a cat's torn-off arm could not be put back by the cat's medkit because the piece and the cat were matched by different colours.

## COLOR category and SKINS (v93)

- The fur colour buttons moved to their own **COLOR** page in the shop inventory (R, G, B, 1 to 9). It sets **one colour for every survivor** (fox and cat), and **USUAL FUR** puts the normal coats back. The SURVIVORS page is the plain list again.
- **MONSTER SKINS** is now **SKINS**. Opening it shows two buttons, **SURVIVOR** and **MONSTER** (nothing owned yet on either).

## Blood on the screen stays until you wipe it (v94)

- Blood on your screen no longer fades by itself. **In a headset**, move a paw across your face (in front of it, close) to wipe it off. **On a computer**, hold **B**.

## Bruises go when the round ends (v95)

- The bruises on foxes (players and AI foxes) are cleared when a round ends and everybody goes back to the lobby, so the next round starts clean.

## Backrooms performance (v96)

- **The lobby, lift shaft, shop and hall are not drawn while you are in the Backrooms.** You cannot see them from there, but their big pieces were still being sent to the graphics chip every frame (about a quarter of the Backrooms' draw calls, and a third of its triangles at the start).
- **Foxes far away have no fingers drawn.** Past 7 m (back to normal inside 5 m) a fox's paws are drawn without fingers: 12 draw calls less per paw, which matters with the AI foxes in the Backrooms.
- Measured in a test browser at the Backrooms start: 271 draw calls and 65,000 triangles before, 149 and 43,000 after. I have not measured on a Quest.

## Lower render resolution (v97)

- The headset picture is now drawn at 0.75 of the headset's default size (it was 0.9). It is a little softer and a good deal cheaper for the graphics chip. To change it, edit `setFramebufferScaleFactor` near the top of the script.

## Render distance, held spine, voice chat, settings (v98)
- Render resolution is back to 0.9. In the Backrooms the view distance is cut to 70 m (160 m elsewhere).
- A pulled-off head held still no longer makes the spine wobble: small hand movements carry the whole spine along and the paw speed is smoothed.
- Proximity voice chat: every player hears everyone near them, from their direction, fading out with distance (silent past about 24 m). The server only passes the connection offers on (`rtc`). MIC ON/OFF is in the VR settings panel (and the page settings). With the mic off you still hear others.
- The VR settings panel opens with a click of either thumbstick.

## ATM (v99)
- An ATM in the shop (east wall, south of the mirror). Its screen lists how many NEUROCHIPS, CORE SHARDS and PEPPERMINTS you hold. It also sells PEPPERMINTS: touch BUY 1 FOR 20 NEUROCHIPS or BUY 10 FOR 1 CORE SHARD. Nothing gives them out yet. They are saved on the device twice (localStorage `protex_wallet` and an IndexedDB copy, saved when they change and when the page closes; the newest copy wins; the browser is asked to keep the data).

## Leaderboard (v100)
- An empty leaderboard screen on the shop's east wall (north end), with columns for rank, NAME (the changeable name), META NAME (the fixed name, to be filled once Meta accounts exist) and SCORE. It shows no entries yet.

## Levels (v101)
- Every round you play gives 75 XP, plus 10 XP for each generator you ran. Level 1 needs 100 XP, level 2 needs 115, level 3 needs 130 (15 more each level); extra XP carries over. The end-of-round message shows the XP and a level up. Every level gives 1 Core Shard. Everybody starts with 250 Neurochips, 3 Core Shards and 0 Peppermints (given once, also to a wallet saved before). Your level and XP are on the shop leaderboard screen, and are saved with the wallet (both device copies). A round you leave by disconnecting gives nothing.

## Shop speed and controller buzz (v102)
- The ATM is built from a few merged meshes instead of about fifty, which cuts the shop's draw cost a lot. The mirror is drawn once for both eyes in the headset (the left eye's picture is shown to both), at its full size, with a shorter view distance (40 m, which only drops things too far to matter).
- A paw resting on the ground no longer buzzes the controller over and over: the touch buzz fires at most once every 0.4 s per hand.
- Inside the shop room the lobby and the hall above it are left out of the frame (and out of the mirror's), because the ceiling hides them; the two lobby lamps still light the shop, and the lift shaft and the room's edges still draw everything, so nothing looks different. The mirror view goes from about 395 to 277 draw calls.

## Candy cane price (v103)
- The candy cane now costs 200 Neurochips (the plate over its bay says so). Touch it on the SKINS terminal's first tab to buy it once; it is then yours to WEAR or TAKE OFF for free, and buying it wears it. Not enough Neurochips shows a short message and takes nothing. Owning it is saved with the wallet (both device copies). A cane worn from the free days is not worn until bought.

## Top hat (v104)
- A new cosmetic on the terminal's COSMETICS tab: the TOP HAT, 150 Neurochips, bought once like the candy cane (the cane and the hat can be worn together). It is a black felt hat with a rolled brim, a red satin band with gold pinstripes and a gold buckle, and it sits on a fox's or a cat's head. You can see it on yourself in the shop mirror; other players see it on your head (it rides in the pose, bit 64 of the small fraction in slot 32, so the server is unchanged). A monster does not wear it, and a shapeshifter that copies you wears yours. The shop bay with the TOP HAT plate now shows it turning on its plinth. Owning it is saved with the wallet.
- Every cosmetic you do not own yet has a TRY ON button next to its buy button on the COSMETICS tab (STOP TRY switches it off). It puts the hat or the cane on you so you can look at it in the shop mirror. Nothing is charged, other players do not see it, it is not saved, and it ends when you leave the shop or buy the item.

## New shop layout (v105)
- The shop is laid out like the sketch: a row of ten cosmetic display bays along the whole north wall (the top hat and the candy cane in the first two from the west, eight empty ones), the lift stays on the west wall with the Inventory and Shop terminal on that wall south of it, and the east wall has the leaderboard (across from the lift, under the PROTEX SHOP sign), then the mirror, then the ATM. The middle of the room is open. The row's boxes and spotlight cones are merged into a few meshes and its name plates are one strip, so it draws fewer things than the two old bays did. The computer nook behind the south wall is unchanged.
- The spotlights over the cosmetic bays are gone. The ten stands are more detailed: a foot and a step, corner posts, a sunk front panel with amber trim and a small brass plaque, a collar, a cap and a dark pad for the item. They are still part of the merged row mesh.
- The yellow plaque on a stand now shows the item's price in Neurochips (it says OWNED once you own it). The name plate over each bay shows just the name.

## Daily quests (v106)
- A banner hangs on the east wall of the lobby, in place of the old commissary sign, with three daily quests: an easy, a medium and a hard one, each a different kind. The kinds are metres walked, rounds played and generators run. The harder the quest, the more Neurochips it pays: easy 15, medium 20 to 22, hard 35 to 40 (for example walk 1000 m pays 20, walk 3000 m pays 35). Progress and the reward show on the banner, with the time until new quests.
- The same three quests for everybody on a given day; the day changes at midnight on the device. A finished quest pays its Neurochips straight into the wallet (and shows a message; at the end of a round the message is added to the round-over text). Walking counts how far your body moves with the swing (a lift ride or a teleport is not counted). Progress is kept in this browser.

## Hat fit and buying in the SHOP tab (v107)
- The top hat rests on the head, level and set back toward the crown of the skull. While it is worn, the top of the head is cut off flat along the hat's brim (on you in the mirror and on other players), so no fur pokes through the hat. Only the ears poke through. Taking the hat off puts the head back exactly as it was.
- Cosmetics are now bought (and tried on) in the SHOP tab of the terminal. The INVENTORY tab, under COSMETICS, lists only what you own, with WEAR / TAKE OFF.

## Bandage on a reattached arm (v108)
- When a cat puts a torn-off arm back on a fox, the arm now has a cream bandage wrapped round the top of the arm, at the shoulder. Everyone sees it (on you, on other players and on the practice foxes). It stays until the round is over or the arm is torn off again.
- It travels in the pose flags (bit 17 for the left arm, bit 18 for the right), so the server now accepts flags up to 22 bits in that slot.

## Six kinds of daily quest, new ones at 5 PM Central (v109)
- There are now six kinds of quest, each with an easy, a medium and a hard goal: walk (metres), play rounds, run generators, use your ability, time spent in rounds, and cast votes.
- The reward depends on the difficulty: easy 15, medium 20 to 22, hard 35 to 40 Neurochips.
- Every day at 5 PM Central time (Chicago, winter and summer time included) a random easy, a random medium and a random hard quest are picked: three different kinds out of the six, the same for every player. The banner counts down to the next 5 PM. On the two days a year the clocks change the countdown can be an hour off.
- Using the ability counts at most once every 8 s, and a vote at most once every 15 s, so tapping a button over and over does not farm them. Progress from before this change is cleared once.

## Voting hall door top, no more overlap (v110)
- The big PROTEX lettering above the voting hall door overlapped the VOTING HALL plate and its wreaths. The lettering is now smaller and sits above the plate; the plate and wreaths sit just above the door header, so nothing overlaps.

## The Wendigo, a third monster (v111)
- New free monster **THE WENDIGO**, picked in the terminal under INVENTORY, MONSTERS (the list is a little tighter so three rows fit). It plays exactly like the default monster (grab, tear, rage); only the look is different. Everyone in the match sees it, and your choice is remembered.
- Head: a weathered stag skull (cracked, stained bone, deep eye sockets with small flickering embers, long muzzle with two open nose slits, bare cheekbones, hide only on the back of the skull), a hinged lower jaw full of fangs that works and now and then gapes wide, a red mouth with a lolling tongue and swinging drool, torn ears that flick, and big branching antlers growing from rough burrs, with a mane of matted fur down the neck.
- Body: a starved chest with a sunken breastbone, eight bare ribs, collarbones, shoulder blades and spine knobs, hip bones, a belt of ragged hide with bone charms, and fur over the shoulders and spine.
- Arms: long, thin and grey, with knobbed joints, a bone spur on each elbow, matted fur tufts, bone rings at the wrists, and longer clawed fingers than the default monster's.
- Everything is merged into a few meshes per material so it stays light on the headset; the wendigo's head and body are only built the first time someone plays it. Other players see it through bit 64 of the small fraction of pose slot 32 (a monster never sends the hat bit, which uses the same value).

## The Wendigo's stats and its Hunter ability (v112)
- The wendigo always has 20% longer arms (reach, grab range and punch range, for you and in how others see its arms) and moves 1.2x faster than the default monster.
- Its ability is **HUNTER** (same key and button as the default monster's rage, same 60 s cooldown): every survivor shows through the walls as a red ring for the first 5 s, and for 15 s it moves 1.6x, throws 3x as hard and punches 4x as hard (a hunting wendigo's punch counts as four hits, so two punches knock a survivor out for good, and it throws them four times as hard).
- The default monster's rage is unchanged (20 s, 2x speed, throw and punch, and more reach). The bar and the key line show HUNTER for the wendigo.

## The wendigo is the shapeshifter (v113)
- The **SHAPESHIFTER mode is gone** from the game and the server: the mode vote has two choices (KILL THE NPCS and 1 MONSTER) and the middle plinth stays down in it.
- **THE WENDIGO becomes the shapeshifter.** Holding a fox, press the ability (**Q**, or **Y** on the left controller): the fox is let go and the wendigo **looks exactly like it**, for you and for everyone: its fur colour, fox or cat look, candy cane, top hat and name tag (the same trick the old mode used, so other players see it live: if the fox changes its cane or hat, so does the copy).
- While it wears a body it is a fox: no form change, no grabbing. Press the ability again and it **bursts out** (blood on the lens and a spray) and is the wendigo again. Players watching see the same burst.
- Holding a fox is the only time the ability is not HUNTER. Bots (the AI foxes) cannot be taken.
- `test_vote.js`: the removed mode's checks are replaced by one that a vote for it starts no round.

## The Hunter ping shows whole bodies (v114)
- During the 5 second ping, every survivor is drawn as a solid red figure that shows through walls, so you can see their arms and which way they face.
- A small ring still floats above each head. When the ping ends their normal look comes back.

## The factory map is removed (v115)
- The map vote now has two choices, BACKROOMS and POOL ROOMS, on the left and right plinths; the middle plinth stays down (as in the mode vote).
- The factory itself is gone from the game: its building, the lift stop below the Backrooms (B3) and its call button. The lift shaft ends at the Backrooms stop (B2) again.
- `server.js` no longer accepts the factory as a map or a lift stop. `test_server.js` and `test_vote.js` are updated to match.

## The Backrooms ceiling is 20% taller (v116)
- The halls are now 3.36 m high (they were 2.8 m). The walls, the ceiling, its collision and the light panels all follow; the wallpaper is stretched up so it looks as it did.

## Chairs in the Backrooms walls, and a darker Backrooms (v117)
- 5 to 8 chairs (wooden, school, folding and office ones, in different colours) are pushed into the Backrooms' walls and pillars **at a diagonal**: each is turned 35 to 60 degrees from the wall, so a corner or a side is inside it. About half stand on the floor, some lean over, and some are tipped up high on the wall. They are solid (your paws can hold on to them) and are one extra draw call. (The first version had 100; the number was cut to 5 to 8.)
- The Backrooms are 15% darker: everything drawn there (halls, lights, players) is multiplied by 0.85.

## A casino in the Backrooms, and generators spread out (v118)
- The Backrooms have a casino: a skinny room, 5 m across and 15.7 m long, with a 3 m doorway in one short wall, put where the fewest walls and pillars have to be taken out for it (the walls that cross it are cut back to its own walls; it stays 3 m from the other rooms, the pitfalls hall and the lift bay and 8 m from the arrival point). No dark zone reaches it and no chairs are pushed into its walls. It has the normal Backrooms wallpaper and carpet.
- Along one long wall is a dark wood bar: a back unit with three shelves of bottles, a low cabinet, a counter with a foot rail, and six chrome stools with black seats. Both ends of the bar are open, so you can walk round behind it. Nearer the doorway is one long oval card table as in the picture: a thick dark padded rail round a green top (with an oval line, betting circles, chips and cards), on a dark apron and a big dark base. Everything is solid. The furniture is one merged mesh plus the table top.
- Generators (1 MONSTER mode) are spread out: each one is placed as far as possible from the arrival point and from the generators already placed (with a little randomness), instead of anywhere with a minimum gap. In the Backrooms five generators end up at least 38 m apart (about 88 m on average), in the Pool Rooms at least 24 m.

## The Pool Rooms are 1.7 times bigger (v119)
- The Pool Rooms' floor plan is drawn 1.7 times bigger: the map was 108.8 m x 108.8 m (it was 64 m x 64 m; see the next section for the extra rooms). Every room, pool, doorway and pillar position grows with it; the heights (4.2 m rooms, 6.4 m great hall), the wall thickness, the water and the pool depth stay as they were.
- The 36 holes in the great hall's ceiling are the same size and in the same place relative to the middle of the great hall, so falling from a Backrooms pit still drops you into the hole above the same spot of the big pool; the great hall's ceiling just has a wider solid rim round them. The exit door is still 2.4 m in from the west wall of the north-west corner room.
- The lamps keep their spacing (one every 6 m in the rooms, and round the great hall's rim), so there are more of them and the light looks as it did. In 1 MONSTER mode the generators are spread over the bigger map (at least 45 m apart, about 100 m on average).

## Seven more Pool Rooms rooms (v120)
- The Pool Rooms have 16 rooms instead of 9: a fourth column on the east side and a fourth row on the south side were added (3 + 3 + the corner room = 7 new rooms), each 18 m x 18 m of plan (30.6 m after the 1.7x), every neighbour joined by a 4 m (6.8 m) doorway like the rest. The new rooms have one or two pools each, and the new south-middle room has a pool with four pillars standing in it, like the old south room.
- The map is now 139.4 m x 139.4 m. The great hall, the spawn, the 36 holes and the exit door are where they were (the new rooms are added to the east and south), and the lamps are one every 6 m as before. In 1 MONSTER mode the five generators are at least 58 m apart on this map (about 125 m on average).

## Becoming someone: a 30 s cooldown, a real takeover, and NPCs (v121)
- After the wendigo bursts out of a body (or the round ends) it has to wait **30 seconds** before it can become somebody again. Pressing the ability while holding a fox inside that time does nothing but say how many seconds are left, and the key line shows `Q: BECOME THEM IN nS`.
- The wendigo now **is** the body it wears. The fox it took is **frozen** (it cannot move or act, the tag says POSSESSED), its head is pulled to the wendigo's head so it **sees out of the wendigo's eyes**, and its own avatar is not drawn for anybody while it is worn (so there is one fox, the wendigo, and it cannot be grabbed). When the wendigo bursts out, the fox is free where it stands. If the wendigo leaves or the round ends, the fox is free after a moment.
- Your own head follows the wendigo's head in a headset; it does not turn your view, so you look wherever you are facing, from where the wendigo is.
- **NPCs can be worn too.** Holding an NPC fox and pressing the ability makes the wendigo look like it (its colour and its name) and the NPC is hidden, frozen inside the wendigo, until the wendigo bursts out and the NPC drops there. Other players see the wendigo as that NPC.
- Slot 31 of the pose says whom the wendigo wears: 9000 + a player's id, or 9100 + an NPC's number. The server is unchanged.

## The body explodes when the wendigo bursts out (v122)
- When the wendigo bursts out of a body (the ability pressed again), the body **explodes**: both arms and the head fly off at the wendigo's head, with the blood spray and the sound of a tear, and the fox is dead (the head kills it, the same as a torn-off head). Every player sees the limbs fly, because the torn-limb flags in the pose play it on their screen too.
- Worn NPCs explode the same way: both arms and the head come off, and the NPC is down for 7 s and then back whole, as after any torn-off head.
- Ending the possession any other way (the round ends, the wearer leaves) does not blow anything up.

## Static and audio cutting out (v123)
- Sound could turn to static, cut out completely and come back about 15 seconds later, mostly in busy moments. I cannot hear the game or run a headset here, so these are changes aimed at the likely causes, checked in a desktop browser only:
- **A budget for the heavy sounds.** A burst of action (a body blowing up is a shriek, three tears and three screams in the same instant, on every screen) asked for far more sounds at once than a headset's audio thread keeps up with. The synthesised sounds now have a cost and a length; one that would go over the budget is not played, and the same sound twice within 60 ms is one sound. The first sounds of a burst (the shriek, an arm tear, the head tear, a scream) still play.
- **The game brings the audio back by itself.** If the browser stops the sound context (the audio cutting out), the game restarts it within a second, for the game's sounds and for the voice chat, instead of waiting for something else to wake it.
- **The fades end at exactly silent.** The lobby music, the Backrooms buzz and the monster's breathing fade by easing towards zero, which never gets there and ends up in the very slow range of tiny numbers a phone's processor handles badly. They now snap to zero once inaudible, and no music notes are made while the music is faded out (they were being made all the time in the Backrooms and the shop).

## 35% more blood (v124)
- All blood is 35% more: about a third more droplets in every spray (a droplet has a twin one time in three), a third more flesh chunks, blood stains that cover 35% more floor and wall, and pools that spread 35% wider in area. The room for droplets, stains and chunks was raised by the same amount so the extra blood does not push older blood out sooner.

## The shop tab has the inventory's tabs (v125)
- On the shop computer, the SHOP tab now has the same five sub-tabs as INVENTORY: COSMETICS, SKINS (with SURVIVOR and MONSTER), MONSTERS, SURVIVORS and COLOR. What you buy in a sub-tab of the shop is used in the matching sub-tab of INVENTORY, the way the cosmetics already worked (COSMETICS in the shop sells the candy cane and the top hat with BUY and TRY ON; WEAR stays in INVENTORY).
- Nothing is priced in the other four yet (every monster, survivor and fur colour that exists is free and already in INVENTORY, and there are no skins), so those four show NOTHING FOR SALE YET until something is added to them.

## Prices for the monsters, the cat and the cosmetics (v126)
- Nothing is free any more except **the monster and the fox**, which are always yours. **The stalker costs 15 Core Shards, the wendigo 25 Core Shards, the cat 5 Core Shards and 50 Neurochips**, bought in the SHOP tab (MONSTERS and SURVIVORS sub-tabs) and picked in INVENTORY, which now lists only what you own (DEFAULT for the monster and the fox, BOUGHT for the rest).
- **The candy cane now costs 150 Neurochips and 20 Peppermints** (it was 200 Neurochips). The top hat stays 150 Neurochips. What a player already bought (cane, hat) stays theirs, and the price check takes everything the price asks for or nothing. Not enough shows which currency is short.
- What you buy is saved in the wallet with the cane and the hat (both device copies). A stalker, wendigo or cat picked before this change is not yours until bought: you start as the monster and the fox.
- **A player whose callsign is Tobxz pays nothing**: everything shows FREE and the BUY button takes nothing. (The callsign is read when buying, and it is a name a player types, so anyone can type it.)
- Fur colour stays free for everybody, as it was.

## Names are unique on the whole server (v127)
- A callsign can only be used by one player at a time on the whole server, in any room, with capitals ignored (so there is only one Tobxz). Hosting or joining a room under a name somebody already has is refused with "Somebody is already playing with that name. Pick another." QUICK JOIN does not refuse: it adds two digits to the name (Tobxz becomes Tobxz42).
- A player who is in a game gets the free prices of Tobxz only if the server gave them the name Tobxz. A seat held for a player who dropped keeps its name until it is given up, so nobody can take it meanwhile. Outside a game (alone) there is no server to check, so the name typed is used. Nothing stops somebody taking the name Tobxz when that player is not online.
- `server.js` changed (the name check); `test_server.js` has two new checks (66 in all).

## Names are kept for good, and every way in refuses a taken name (v128)
- **The first device that plays under a callsign keeps it for good.** Nobody else can host, join or quick join with that name, even when its owner is offline or has left; capitals are ignored. The same device can use its own name again. A name already in use right now is refused too, so one name is never in two places.
- **QUICK JOIN refuses a taken name** (it no longer adds two digits). If no name was ever picked, the server gives a free Fox name that is not reserved.
- The game keeps a random device id in the browser (`protex_dev`) and sends it with host, join and quick join; the server saves `name -> device id` in `names.json` (path set with `NAMES_FILE`). Clearing the browser data or a new headset makes a new device id, so that player can no longer use their old name. There are no accounts.
- On a free Render server the disk is wiped on restart or redeploy, so `names.json` goes with it and every name is free again until a persistent disk is added.
- `server.js` changed (name claims), `protex.html` sends the device id, `test_server.js` has new checks (75 in all). `names.json` is in `.gitignore`.

## The black suit (v129)
- A new cosmetic, **BLACK SUIT**, in the shop (COSMETICS tab, 150 Neurochips) with its own stand in the shop row, shown with the top hat and the candy cane. It is jacket and tie as **one item**: you buy it, try it on in the mirror, and wear or take it off in INVENTORY, COSMETICS like the others.
- It is made to match the top hat: black felt (the same weave), a **red satin tie with gold pinstripes** (the hat band), a **gold tie bar, gold buttons, a gold lapel pin and a gold line round the waist** (the hat's buckle and rings), satin lapels, a white shirt and collar, and a red pocket square.
- **It covers the whole torso**, from the collar to the bottom of the body, with the V open at the front for the shirt and the tie. **The sleeves cover the arms up to the wrist** and end in a white cuff with a gold line; the paw stays fur.
- Other players see it too: bit 19 (524288) of the pose flags, so the server is unchanged. A monster does not wear it, a wendigo that takes a body wears it, and blood stains on the chest are moved out over the jacket.
- What you buy is saved in the wallet (`suit`) with the other items. The price was not given, so it is 150 Neurochips like the top hat (one number, `PRICE.suit` and the cost in the cosmetics list). The Tobxz rule (everything free) applies to it.
- The inventory list is a little tighter when all three cosmetics are owned, so it fits the screen.

## Shop stands moved, suit 175 (v130)
- The stands in the shop row are now: **TOP HAT, then BLACK SUIT next to it**, and the **CANDY CANE at the far end of the row**, the last stand, next to the leaderboard wall. The stands between are empty.
- **The black suit costs 175 Neurochips** (it was 150). The price is in the cosmetics list and in `PRICE.suit`.

## EXCLUSIVE under the candy cane (v131)
- The word **EXCLUSIVE** is written under the candy cane in three places: the **name sign on its stand** in the shop, its row in the **shop terminal** (COSMETICS tab, both while it can be bought and after it is owned), and its row in the **inventory terminal** (COSMETICS). It is a `sub` text on the cosmetic (`Cosmetics.list`) and a second line on the stand sign (`BAYS`).

## The Santa hat (v132)
- A new cosmetic, **SANTA HAT**, **100 Neurochips + 30 Peppermints** (`PRICE.santa`, saved in the wallet as `santa`). It has its own stand next to the suit (TOP HAT, BLACK SUIT, SANTA HAT, then the empty stands, and the candy cane at the far end), a row in the shop COSMETICS tab (with TRY ON) and in INVENTORY.
- Shape: a round red dome over the head, a thick white fur band, and a floppy tail that flops back and to the side and hangs down with a white pom-pom at the end (like a real floppy Santa hat). It cuts the top of the head off under it, like the top hat.
- **It cannot be worn together with the top hat**: putting one on (or buying it, or trying it on in the mirror) takes the other off.
- Other players see it: bit 20 (1048576) of the pose flags, so the server is unchanged; a wendigo that takes a body wears it too.
- The price plates on the stands now show the Peppermints too (the candy cane plate said only 150 Neurochips; it now says 150 CHIPS + 20 PEPPERMINTS).
- With four cosmetics the shop rows are a little tighter, and the inventory shows more than three in two columns, so everything fits the screen.

## Santa hat: bigger, stand next to the candy cane (v133)
- The Santa hat is 30% bigger (a little wider than the top hat's brim) on the head and on its stand.
- Its stand is now **next to the candy cane** at the far end of the row (second to last stand). The suit stays next to the top hat.

## EXCLUSIVE on the Santa hat too (v134)
- The Santa hat now says **EXCLUSIVE** like the candy cane, in the same three places: its stand sign, its row in the shop terminal and its row in the inventory terminal.

## The Krampus skin for the stalker (v135)
- This is the first **monster skin**. The skins tabs had only said "nothing for sale yet", so there is now a small skin system: **SHOP → SKINS → MONSTER** sells it (**KRAMPUS, for the stalker: 10 Core Shards**, `PRICE.krampus`, saved in the wallet as `krampus`), and **INVENTORY → SKINS → MONSTER** has **USUAL LOOK** and **KRAMPUS** to pick from (the pick is kept on the device, `protex_mskin`). It shows whenever you play the stalker, and other players see it: bit 21 (2097152) of the pose flags, only meaningful while in stalker form, so the server is unchanged. Changing the skin rebuilds the look at once.
- The look: a **very dark navy blue** goat-demon with a chunky build, glowing amber goat eyes with flat pupils, a fanged snout, a long red tongue, a goat beard, a shaggy navy mane, pointed ears and **great ribbed horns that come out through a floppy Santa hat**. It wears a **red Santa coat** with a white fur front, buttons, collar and hem, a wide black belt with a gold buckle, a bundle of birch twigs at the hip and a little tail. The arms are **thick red sleeves with white fur cuffs**, an iron manacle and a chain at each wrist, and the **spikes (and the spurs at the elbows) are wound with red and white candy cane stripes**.
- **Chunkier**: the body is wider and deeper, the arms thicker, the head and neck bigger than the usual stalker's. The body still fits between the head and the floor.
- **No fingers**: the Krampus's paws show nothing. (Another player's stalker had its toes drawn every frame even though the paw is hidden; for the Krampus they stay hidden.)
- Everything is made once and shared by all the stalkers on the screen. Nothing about how the stalker plays changed (the spike's reach and hitbox are the same).

## Krampus costs 200 Peppermints, new ATM rates (v136)
- **The Krampus skin now costs 200 Peppermints** (it was 10 Core Shards): `PRICE.krampus = { pep: 200 }`. The shop row reads "KRAMPUS  FOR THE STALKER  200 PEPPERMINTS  BUY", and a missing amount says NOT ENOUGH PEPPERMINTS.
- **The ATM sells Peppermints at new rates:** **5 Peppermints for 1 Core Shard** and **10 Peppermints for 50 Neurochips** (it was 1 for 20 Neurochips and 10 for 1 Core Shard). The two buttons are the `BUY` list next to the ATM screen code. So 200 Peppermints is 40 Core Shards or 1000 Neurochips (or a mix), and the candy cane (20 Peppermints) and the Santa hat (30) are priced in the same Peppermints.

## ATM: BUY NEUROCHIPS tab (v137)
- The ATM screen now has two tabs at the top: **EXCHANGE** (the wallet and the two Peppermint buttons, as before) and **BUY NEUROCHIPS** ("PAY WITH REAL MONEY").
- The BUY tab lists four packs (`PACKS`, next to the ATM screen code): **140 Neurochips for $2.99**, **350 for $5.99**, **710 for $9.99** and **1350 for $14.99**, the last one in gold with **BEST OFFER!** under it.
- **Real payments are not connected yet.** Pressing a pack gives nothing and the screen says **PAYMENTS NOT SET UP YET**; no Neurochips are added and nothing is charged. The packs are the buttons `vpack0` to `vpack3` in `vend.press`, which is where a verified purchase would credit the chips once a payment provider exists.

## Paying real money for Neurochips (v138)
- The BUY NEUROCHIPS packs now work through **Stripe Checkout**, but only once the server has a Stripe key. **Until then nothing changes: a pack says PAYMENTS NOT SET UP YET and gives nothing.**
- How a payment goes: pressing a pack asks the server (`POST /pay/start`, with the device id) for an order. The ATM then shows a short link, `<site>/pay/CODE`, which the player opens **on a phone** and pays on Stripe's page. Stripe tells the server (`POST /pay/hook`, signed), the order becomes paid, and the game, which asks `/pay/status` every 4 seconds (every 20 s for an order left open with BACK), **adds the chips once** and confirms with `/pay/ack`. The game never decides that a payment happened: only the server's "paid" answer, which comes from Stripe's signed message for the right amount, adds chips. A chip pack is never added twice (the server marks the order done, and the device also remembers the codes it already paid out).
- The server code is the `Real-money Neurochip packs` block in `server.js` (no new packages). The prices are `PACKS` there and must match `PACKS` in `protex.html`. Orders are kept in `orders.json` (`ORDERS_FILE`, not in git); a paid order is written at once. An order that was never paid is dropped after 2 days, a finished one after 30. At most 20 new payments an hour per address.
- To turn it on, set these in the host's environment (they are secrets, never put them in a file in the repo): `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` (the webhook in the Stripe dashboard points at `<site>/pay/hook` and sends `checkout.session.completed`) and `PUBLIC_URL` (the site's own address, for example `https://protex-test.onrender.com`).
- Not handled: refunds and chargebacks do not take chips back. Wallets still live on the device, so a player who clears the game's data loses chips they bought; that needs accounts, which do not exist yet. On a host whose disk is wiped at every deploy, a paid order that the game has not collected yet could be lost.
- `test_pay.js` tests the server side against a fake Stripe (50 checks). The game side was checked in a browser against the same fake.

## The pack button opens the payment page (v139)
- Pressing a Neurochip pack now also **opens the payment page by itself** (`window.open` of `<site>/pay/CODE`, which goes on to Stripe) as soon as the server has made the order, so a player on the Quest can pay in the headset's browser without a phone. The ATM still shows the link ("IF THE PAGE DID NOT OPEN, GO TO ...") for a phone or when the headset blocks the new page. Nothing opens when payments are not set up or the order failed.
- After paying, the player goes back to the game page; the game keeps asking the server and adds the chips there (an order stays in the device's saved list until it is collected).
- Not tried on a real Quest: whether the Quest browser leaves VR when the page opens, and whether the game returns to VR by itself, is not known yet.

## A much shorter ATM (v140)
- The ATM is **0.6 m shorter** (about 1.3 m tall, it was 1.9 m). The head (screen, buttons, fascia with the deposit slot, keypad and card reader, and the ATM sign) keeps its size and sits lower, with the screen centre about 0.9 m above the floor (it was 1.5 m); the lower cabinet with the cash slot and the locked door is squeezed to fit under it. The footprint and the place against the wall did not change, and the collision box is the shorter one too. `CUT` and `TY` next to the ATM model code set this.

## The payment page when the headset blocks new pages (v141)
- On the Quest, a page opened from inside VR (`window.open`) did not show up. Now, when the browser gives no new page, the game **ends VR and takes this same page to `<site>/pay/CODE`** (which goes on to Stripe). The order is saved on the device, so when the player is back in the game the chips are collected: the game checks 2.5 s after it loads, and again whenever the page becomes visible again, as well as every 4 s while the pay screen is up (every 20 s for an order left open).
- The page Stripe returns to (`/pay/done`), and the page for an order that is already paid or closed, now have a **BACK TO THE GAME** link.
- Leaving the game page means leaving a multiplayer room; the player joins again afterwards. When a new page does open, the game stays where it is as before.
- Not tried on a real Quest.

## "Name is taken" after leaving the game (v142)
- After a page was left (for example the game leaving VR for the payment page), the server kept that player's seat for 30 s and then refused the same player's name with "Somebody is already playing with that name". Now **a device that comes back under the name it owns gets in at once**: its old seat (held after a drop, or a page still open) is given up (`freeOwnSeat`, next to `nameBlock` in `server.js`). Any other device is still refused. Joining by code checks that the room still exists after the old seat is given up (a room that held only that seat is closed, so it answers "no room").
- `test_rejoin.js` tests it (9 checks); `test_server.js` and `test_vote.js` still pass.

## Stand-still ping, Poolrooms wall fall-out, more for the static (v143)
- **Stand still as a survivor for 20 seconds and you are pinged for 5 seconds.** While pinged, monsters see you through walls (a mark and a red figure, the same look as the wendigo's ping), whether or not their own ability is on. It only counts in a round, for a survivor who is not knocked out or dead. Moving more than half a metre starts the 20 seconds over, and after a ping the next one needs another 20 seconds of standing still. The pinged survivor is shown nothing. The flag is bit 22 (4194304) of the pose flags, so `server.js` now accepts 23 bits in that slot (it threw away the whole pose of anyone with bit 22 set); `test_server.js` has a check for it (76 in all).
- **Falling out of the map in the Poolrooms.** I could not reproduce the punch itself (it needs a headset). The likely way out is a hard punch or one long frame carrying you through a 0.3 m wall, and outside the building there is nothing to stand on. The Poolrooms now remember the last place you were inside the map, and if you are ever outside its walls or far under the floor you are put back there with your speed cleared (in a round with nowhere recorded yet, back to the round's start). It does not change how walls or punching work.
- **Static in the sound, more changes aimed at the likely causes (not heard here).** Voice chat placed every voice with a 3D (HRTF) panner, the most expensive panner there is, one per player; it now uses the plain left/right one (voices still come from their side and fade with distance). Each heavy synthesised sound (thud, thump, tear, scream) used to build its own limiter; they now share one, so a burst makes one instead of a dozen. When ten sounds overlap at once the mix is quieter than before (a single sound sounds the same). Checked by rendering the sounds offline: one limiter, no broken samples.

## Bigger sound buffer against the static (v144)
- The static was there before voice chat existed, so the voice change in v143 was not the cause (it stays, it is lighter). The game's sound context is now opened with `latencyHint: 'playback'`: a bigger audio buffer, which is what stops crackle and static when the headset is busy drawing. The price is that sounds can come a little later (a punch's thud by a fraction of a second). I cannot hear it here; if it fixes the static but the delay bothers, `'balanced'` is the middle setting (one word in `Ambience.start`).

## The default monster's rage: 1.5x for 10 seconds, 45 second cooldown (v145)
- The default monster's rage works as before (same button, same things made stronger) but is weaker and shorter: **1.5x instead of 2x** on walking and push speed, jump height, how far you can grab and punch, throw power and punch power; it lasts **10 seconds** (was 20) and the cooldown is **45 seconds** (was 60). This replaces the numbers in the v-sections above that say 20 s, 60 s and doubled.
- A raging punch now counts **1.5 punches** and throws 1.5x as far (it counted two). The knocked-out tag can show a half, such as KNOCKED OUT 1.5/5.
- The wendigo's HUNTER is unchanged (15 s, 60 s cooldown); it used to share the rage's cooldown number and now keeps its own 60 s. The stalker is unchanged.
- "Rework the monster entirely" was read as these numbers only; its look and its other abilities are untouched.

## A new look for the default monster (v146)
- The default monster is redrawn to be scary. **Head:** a long black skull with a snout, a heavy brow, two big horns sweeping back (and two small ones), a crest of spines down the back of the head and spines at the jaw hinge, deep sockets with red burning eyes and slit pupils that flare now and then, and a real lower jaw hanging open on rows of needle teeth with two fangs, a dark red tongue and drool. The jaw chatters, trembles, and now and then stretches wide open; the head still twitches and snaps as before. **Chest:** the grey patch is now a cage of bare ribs with a breastbone and wet wounds on dark flesh. Arms and paws are as they were (black, long fingers, claws).
- It is only a look: size, hitboxes, abilities and network data are unchanged, and everybody sees the new head (yours is hidden from you as before, as is the fox's). The old painted pale face and its code are gone. The wendigo and the stalker are untouched.
- Checked in renders from the front, side and with the jaw wide open. Not seen on a headset.

## Real 3D ribs and scaled arms for the default monster (v147)
- **The ribcage is now real geometry.** The flat painted ribs are gone; the chest is a dark, wet, veined cavity with a breastbone, two collar bones and six pairs of bone ribs that stand out of it and curve round the sides (the lower pairs shorter). All of the bones are one mesh, so it costs one more draw.
- **The arms are covered in black scales**: each scale overlaps the row above it and has a dull sheen along its lower edge. The shoulders and elbows are scaled too. Paws are as they were.
- Both are only shown while the default monster is the form (yours and the one other players see). The fox, the stalker and the wendigo get their own arms back exactly as before (checked in a test that goes through each form and back).

## The default monster's body in the colour of its face (v148)
- The ribcage and the scales are gone (they replace what v147 added). The monster's **body, neck, arms and paws are one skin, the same charred dark leather as its face**, made of the face's own material so the colours match exactly. The pale chest patch is gone. The skin was made a plain dark charcoal (it was a little reddish and read as purple).
- Only for the default monster, yours and the one others see. The fox, the stalker and the wendigo get their own look back exactly as before (tested through each form and back).

## The ATM takes you to the payment page (v149)
- Buying Neurochips opened the payment page in a new browser page, which the headset can open quietly behind the game, so nothing showed and VR was just ended. The new page is no longer used.
- Now the ATM says **TAKING YOU TO THE PAYMENT PAGE...** for a moment, then ends VR, and as soon as VR has really ended **this page goes to the payment page** (if VR is slow to end it goes anyway after a few seconds; outside VR it goes straight away).
- A big green **PAY NOW** button with the link written under it is also put on the page itself. If the jump is ever blocked, it is there when VR ends; tap it to go to the payment page. It goes away on its own once the payment is collected or the order is closed, and has a CLOSE button.
- The order is still saved on the device, so when you come back to the game the Neurochips are collected as before (the payment page has its BACK TO THE GAME link).
- Tested in a browser with a stand-in for VR (the page goes after VR ends, goes anyway if VR never reports the end, and still goes if VR throws errors). Not tested on a headset.

## The ATM no longer ends VR (v150)
- v149 ended VR from code and sent the page to the payment page. On the headset, ending VR from code minimizes the browser (and leaving the page from VR can crash it), so the player landed in the Quest home with nothing in front of them. A new page cannot be opened from a poke at the ATM either, because the browser needs a real tap for that.
- So the game now **stays in VR and never leaves the page by itself**. After you pick a pack, the ATM says: *press the Meta button, open Browser, then tap the green PAY NOW button*, and shows the link, the price and the Neurochips for anyone who would rather pay on a phone.
- The page itself holds the big green **PAY NOW** button (with the link written under it). It is there when you open the Browser from the Meta menu, and it goes away once the payment is collected or the order is closed.
- Nothing else changed: the order is saved on the device and the Neurochips arrive in the game after paying, as before.
- Tested in a browser with a stand-in for VR (VR is never ended, the page never leaves, nothing is opened, PAY NOW is on the page). Not tested on a headset.

## A permissions screen before the game starts (v151)
- When the game has loaded, and before it goes into VR, a **BEFORE YOU PLAY** screen asks for the two things the game needs: the **microphone** (voice chat) and **storage** (keeps your Neurochips, level, settings and any open payment on the headset).
- Press **ALLOW** and say yes to what the headset asks. Each line shows WAITING, ASKING..., ALLOWED or BLOCKED. When both are allowed the button turns into **CONTINUE**; that is the tap that starts the game.
- If one is blocked, the line says so and says how to fix it (the microphone: the Quest settings, the permissions of this app; storage: let the site keep its data), and the button becomes **TRY AGAIN**. There is no way past the screen without both.
- It is skipped on later visits while the browser still says the microphone is allowed and the saved flag is still there (so it comes back by itself if either is taken away).
- Storage is counted as allowed when the game can really save (the browser's "keep this data for good" request is also made, but its answer does not block the game, since the browser decides that one by itself).
- The test address (`?debug`) skips the screen, unless `&gate` is added.
- Tested in a browser with stand-ins for the permissions: already allowed (no screen), first visit (ALLOW then CONTINUE), microphone blocked then allowed, storage blocked then allowed, test address skipping. Not tested on a headset.

## The Quest app now declares the microphone (v152)
- The Quest app (built by `.github/workflows/build-apk.yml`) listed no permissions at all, so the Quest's own settings for the app (hold the game in the library, then Settings) had no **Microphone** switch to turn on, and the voice chat could not be allowed there.
- The build now has a step, "Declare the microphone", that adds the microphone permission (`RECORD_AUDIO`, plus a "microphone not required" feature line so the app can still be installed without one) to the generated Android manifest before the app is built and signed. It checks first, so running it twice adds nothing twice.
- It only takes effect in a **new APK**: run "Build Quest APK" again (use the `test` branch, raise the version number by 1) and install or upload that build. The game page itself did not change.
- Meta reviews the microphone permission for store releases (voice chat is a permitted use). Storage has no switch of its own: the game saves inside its own web storage, which needs no Android permission.
- Not checked on a headset: whether the switch shows up and whether the browser then lets the game use the microphone.

## A Permissions page inside the game's own settings (v153)
- The page's settings (the menu button) have a new **Permissions** tab, and the settings panel inside the headset (left thumbstick click) has a **PERMISSIONS** button next to CLOSE that opens a permissions page (BACK returns to the settings).
- Both show **MICROPHONE** and **STORAGE** as ALLOWED, BLOCKED, ASKING... or NOT ASKED, as the browser says right now, with a button (the page) or a poke (the headset) to ask again or check again. When something is blocked, the line below says how to turn it back on.
- This is the game's own view of the permissions. The switches in the Quest's settings for the app come from the app build (v152). The settings tab strip now wraps onto a second line when five tabs do not fit.
- Tested in a browser with stand-ins for the permissions (blocked, asked again, allowed, taken away; the headset page's buttons hit on both pages). Not tested on a headset.

## A new monster: THE SHY GUY (v154)
- **How you get it:** a new line in the shop (SHOP, MONSTERS) for **25 core shards**, then SELECT it in INVENTORY, MONSTERS (the inventory rows are a little tighter now that there are four monsters).
- **Its look:** a tall stooped figure in a dusty grey-brown shroud with a long pointed cowl, pale hands, and a cracked porcelain mask for a face (tiny black eye holes, tear streaks, a thin stitched mouth). While its ability is on the mask splits down the middle and it glows ember-red from inside. Others see the same look, and see the mask open and close.
- **Its numbers:** arms 15% longer than the usual monster's; 85% slower than the usual monster (it moves at 0.15 of the usual monster's speed); it **cannot punch** until its ability is on (grabbing is unchanged).
- **VIOLENT VISUAL** (the usual ability button): it can only be started while a survivor is looking at its face. "Looking" means its face is anywhere inside their view (65 degrees either side of where they look, so even at the very edge), turned towards them, within 60 m, with no wall between. It is checked at the moment the button is pressed. The display says WAITING FOR A WITNESS until somebody looks, then VIOLENT VISUAL READY; pressing it with nobody looking only buzzes the controller.
- **While it lasts (60 s, then a 10 s wait):** 2.3x the usual monster's speed, 70% more gravity (heavier: harder to jump, faster to run), and the usual rage bonus doubled (reach, grab range, throws and punches are 2x instead of 1.5x).
- Other players treat its punches and throws as 2x as well. The wendigo, the stalker and the usual monster are unchanged.
- Also fixed: a saved choice of the wendigo (or the shy guy) was dropped on the next start, because the wallet was read one monster at a time and the choice was cleared while the later ones were still being read.
- Tested in a browser with a second player: the shop and inventory (buying, selecting, still selected after a reload), the numbers above, no ability with nobody looking, the looking check (in front, off to the side, behind, too far, a wall in between), no punch until the ability is on, the other player seeing the look and the open mask, and the other monsters unchanged. Not tested on a headset.

## The Shy Guy's new look: a charred lava monster (v155)
- The robed, masked look of v154 is gone. The Shy Guy is now a **charred, lava-covered monster**: a tall, skinny, hunched body of blackened burnt crust with glowing orange and red cracks running through it like molten lava, no legs and no clothes (the body tapers into one long smooth point instead), long thin arms with long claw-like fingers, a small bald head with deep sunken eyes that glow orange, and a dark cracked mouth with a glowing slit in it. Small embers lift off its body.
- While its ability is on, the lava runs hotter and brighter, the eyes and the mouth flare, the embers come off faster and the head shakes. Each player's Shy Guy glows by its own ability, and other players see all of it.
- Nothing about how it plays changed: the same stats, the same Violent Visual ability, the same shop line.
- The arm length is still the 15% you asked for (the arms look thin and long, but their reach is set by the number, not by the model).
- Tested in a browser with a second player (the same checks as before, plus the new look appearing and disappearing correctly when switching monsters, and the glow following the ability). Not tested on a headset.

## NPC foxes count as someone looking at the Shy Guy (v156)
- The Shy Guy's ability check (VIOLENT VISUAL) now counts the NPC foxes too, not only other players. An NPC counts when its face points towards the Shy Guy's face (anywhere inside 65 degrees of the way it is facing, so even at the edge), the Shy Guy's face is turned towards it, it is within 60 m and there is no wall between. A knocked-out or held NPC does not count, and neither does one looking at its back.
- The ability still needs the button to be pressed; it is not started by itself. With an NPC looking, the display changes from WAITING FOR A WITNESS to VIOLENT VISUAL READY.
- Tested in a browser in the Backrooms with a real NPC: it sees the face from the front, not when facing away, off to the side, knocked out or behind; and pressing the button with only the NPC looking starts the ability with its numbers. Not tested on a headset.

## The headset app no longer waits on the permission screen (v157)
- In the headset app (the address with `?official`), the "BEFORE YOU PLAY" screen is no longer shown and nothing waits on it. The app goes straight into VR. It still asks for the microphone and for storage in the background, and the Permissions page inside the game can ask again.
- If the permission step is slow or never answers, the app now goes into VR after 4 seconds anyway.
- The normal browser flow keeps the permission screen as before.
- Tested in a browser (permission checks, 17 pass, including the app case). Not tested on a Quest.

## Shy Guy red flash, stronger gravity, Wendigo arms 5% (v158)
- **Red flash when the Shy Guy's ability becomes ready** (someone, or an NPC, is looking at its face): the Shy Guy's screen flashes red for 0.6 seconds. It flashes again each time the ability becomes ready again.
- **No red effect while the Shy Guy's ability is on.** The red edge of the screen that other monsters get during their ability is gone for the Shy Guy. Other monsters are unchanged.
- **Stronger gravity during the Shy Guy's ability:** 2.5x (was 1.7x).
- **The Wendigo's arms are 5% longer** than normal (was 20%). Reach, grab range, punch range and how other players see its arms all follow this number. Its speed (1.2x) is unchanged.
- Field of view 70 during the ability is not included: in a headset the field of view is set by the headset and the game cannot change it.
- Tested in a browser (flash length, no red while on, the numbers, Wendigo and normal rage unchanged). Not tested on a Quest.

## The Shy Guy's skin is light gray and partly wrinkly (v159)
- The Shy Guy's skin is now **light gray** instead of burnt black, with darker and paler blotches and dry patches.
- **Wrinkles** (long wavy folds with a dark crease and a pale lip) cover only a few patches of the skin; the rest stays smooth.
- It keeps its glowing orange cracks (fewer than before), glowing eyes, embers and its ability glow. The crack count was lowered so the gray shows.
- The ribs, sockets, mouth and lumps are dark gray instead of black.
- Tested in a browser (the Shy Guy checks, 27 pass, and pictures of the calm and the ability look). Not tested on a Quest.

## The Shy Guy: no lava, fewer wrinkles (v160)
- The lava is gone: no glowing cracks on the skin, no embers, and no glow in the mouth (the mouth is dark now).
- The skin is plain light gray. The wrinkles now cover only two small patches and are fainter.
- The eyes still glow orange, flare while the ability is on, and the head still shakes. The skin gets a little paler during the ability.
- Nothing else changed (stats, ability, shop).
- Tested in a browser (Shy Guy checks and pictures of the calm and ability look). Not tested on a Quest.

## The Shy Guy: white eyes, no chest lines (v161)
- The Shy Guy's eyes are now completely white (they used to glow orange). They still swell while its ability is on.
- The big black lines on its chest (the ribs) are gone.
- Tested in a browser (Shy Guy checks and pictures). Not tested on a Quest.

## The Shy Guy: smaller shoulder balls (v162)
- The ball at each of the Shy Guy's shoulders is 40% smaller (0.6 of its old size). It only applies while you are the Shy Guy, and others see it the same way. Other forms and the normal monster are unchanged.
- Tested in a browser (size ratio 0.6, back to normal after switching, Shy Guy checks 27 pass). Not tested on a Quest.

## The Shy Guy's jaw opens down to its neck (v163)
- When the Shy Guy's ability starts, its **jaw snaps open all the way down to the neck**. The lower jaw is its own part now, hinged under the ears. It gets longer as it opens, and the mouth turns into a long dark throat with the lower teeth hanging at the bottom.
- **Animations:** the jaw springs open and overshoots a little before it settles. While open it shudders fast, slowly gapes wider and narrower, and the head is thrown back a bit. When the ability ends the jaw closes again and the small mouth is back.
- Other players see the same jaw movement on your Shy Guy.
- Tested in a browser (jaw overshoot, open to the neck, keeps moving, closes, plus the Shy Guy checks, 27 pass). Not tested on a Quest.

## The Shy Guy's teeth are yellow and inside the mouth (v164)
- The teeth are now **yellow**.
- They used to sit loose: the old teeth were fixed to the face and to the jaw, so when the jaw swung open they stayed behind or floated under the mouth. Now there is one ring of uneven teeth set right on the edge of the mouth, all pointing in. The ring follows the mouth as it opens and closes, and the teeth get longer and thicker when the jaw is open.
- Tested in a browser (Shy Guy checks 27 pass, jaw checks 6 pass, pictures of the calm and open mouth). Not tested on a Quest.

## The Shy Guy shows its teeth when the mouth is neutral (v165)
- When the ability is off, the Shy Guy's mouth now hangs a little open, so you can see a ring of big, bright yellow teeth. The teeth were there before, but with the mouth shut they were tiny and hidden inside the thin slit.
- The teeth are longer, thicker and a brighter yellow (there are 20 instead of 24, so each one reads on its own). The jaw still snaps open to the neck while the ability is on and closes back to this neutral mouth afterwards.
- Tested in a browser (jaw checks 6 pass, Shy Guy checks 27 pass, pictures of the neutral mouth). Not tested on a Quest.

## The Shy Guy has no teeth until the ability starts (v166)
- With the ability off, the Shy Guy's mouth is shut again and **no teeth show**. This replaces v165, where the mouth hung open and the teeth were shown all the time.
- When the ability starts and the jaw snaps open, the yellow teeth appear around the mouth. When the ability ends, the jaw closes and the teeth go.
- Tested in a browser (jaw checks 7 pass, including no teeth when calm and teeth when open; Shy Guy checks 27 pass). Not tested on a Quest.

## The Shy Guy: fewer, smaller, whiter teeth (v167)
- The teeth that show while the ability is on: 12 instead of 20, about a third smaller, and a paler, whiter yellow.
- Nothing else changed (still no teeth until the ability starts).
- Tested in a browser (jaw checks 7 pass, Shy Guy checks 27 pass). Not tested on a Quest.

## Map clipping pass (v168)
I scanned the whole map for faces that sit on the same plane (they flicker), and for signs that are buried inside walls, then looked at the named spots. Fixed:
- **Lobby, above the PROTEX / Voting Hall sign:** the north hall's roof had its south face on the same plane as the lobby's north wall, so the cream roof band flickered against the grey wall above the sign. The roof now stops 2 cm inside the wall.
- **ATM sign (shop):** the "ATM" plate was on the same plane as the front of the dark cap, so it was hidden, and it was also taller than the cap. It is now in front of the cap and fits it (22 cm x 5.5 cm).
- **Elevator, lobby floor:** the cab's side panels ended on the same plane as the shaft walls at the doorway, giving flickering strips on both sides of the door. The panels are now 2 cm shorter.
- **Elevator, shop floor:** the dark box in the shop doorway had its top on the same plane as the shop floor (a flickering stripe at the threshold) and its underside on the same plane as the header above the door. Both moved by 5 mm.
- **Shop, COMPUTER sign:** it was 15 cm inside the wall, so it never showed. It is now on the wall above the computer.
- Left alone: small things under a centimetre inside the cab and decals set 2 to 5 mm in front of a wall, which are on purpose and do not flicker at normal distances.
- Tested in a browser (scan shows none of these left, pictures of each spot, the lift rides down and back up). Not tested on a Quest.

## Shy Guy hands: no paws, no claws (v169)
- The Shy Guy's hands are plain hands now: the dark paw pad and the claws on the fingertips are gone, the palm is slimmer, and the fingers are thinner (and still long). Other players see the same.
- Every other form keeps its paws and claws, and the Shy Guy's hands go back to normal paws when you switch monsters.
- Tested in a browser (pad and claws hidden for the Shy Guy, back for the normal monster, pictures of the hand, Shy Guy checks 27 pass). Not tested on a Quest.

## Shy Guy: smaller wrist (v170)
- The ball at the Shy Guy's wrist is 20% smaller (0.8 of its old size). Only while you are the Shy Guy; others see it the same. Other forms are unchanged.
- Tested in a browser (size ratio 0.8, back to normal after switching). Not tested on a Quest.

## Exit door behind the spawn, more detail (v171)
The sealed main entrance door (south wall of the lobby, behind where you spawn) has more on it now. Only looks changed; it is still solid and sealed.
- Each leaf has a framed wired-glass panel: a steel frame with rivets and a wire mesh over the glass.
- A panic bar across each leaf, latch plates by the middle, and a top rail.
- Rust runs, scratches and chipped paint on both leaves.
- A threshold plate with grip slots on the floor, and a "MAIN ENTRANCE" plate on the header.
- A small card reader (with a red light and keypad) and its cable on the wall beside the door.
- Tested in a browser (pictures from far and close, no errors, scan for buried or same-plane parts). Not tested on a Quest.

## Exit door: planks removed (v172)
- The two crossed planks over the sealed entrance door (south wall of the lobby) are gone. The horizontal bar with the nails and the padlock is still there.
- Only looks changed. Tested in a browser (picture of the door, no errors). Not tested on a Quest.

## 1 MONSTER: 10 minutes, minus 1 per generator; the clock flashes (v173)
- The 1 MONSTER round now lasts **10 minutes** (it was 5). Every generator the foxes get running takes **1 minute** off what is left, so with 3 running the round is over after 7 minutes in all. (With all 5 running the foxes have escaped anyway.) When time runs out the monster wins, as before.
- The server keeps the clock, so everyone gets the same limit. The lobby board's clock for a round in progress uses the same count.
- The clock in the top banner no longer stays on screen in 1 MONSTER. It shows for 5 seconds at the start of every minute of the countdown (10:00, 9:00, 8:00, and so on), and the rest of the time the banner only shows the generators (and, for the monster, the foxes left). KILL THE NPCS is unchanged: its clock still shows all the time.
- **Fix found while testing:** the server refused any position past 300 m, and the Pool map reaches x = 353. On the Pool map that meant the generator spots were refused (so generators could not be run in an online round) and players far on the east side were not sent to others. The limit is now 400 m.
- Tested with the server running at a fifth of the normal time: with 3 generators running the round ended at the shortened time on both maps (Backrooms and Pool), the server reports the generator count, and the clock shows for 5 s of each minute. Not tested on a Quest.

## Wendigo wearing a body: the head matches the person (v174)
- When a wendigo wears a fox (or an NPC), other players saw the body in that person's colour but the head in the **wendigo's own** colour whenever that person had the plain default coat (no custom fur). The head now uses the same colour as the body, so it matches the person. When the wendigo bursts out, the head goes back to the wendigo's own colour.
- Tested in a browser with two players: the wendigo wore a fox, the fox's screen showed the head in the fox's colour (not the wendigo's), and after the burst it showed the wendigo's colour again. Not tested on a Quest.

## Shop leaderboard: mute, block and report (v175)
The leaderboard on the east wall of the shop (across from the lift) used to be an empty list. It now lists the players in your room, and has three buttons for the one you pick.
- **How to use it:** touch a player's name with a paw (the row lights up), then touch **MUTE**, **BLOCK** or **REPORT**. Touching your own name gives no buttons. Outside a room the board says NOT IN A ROOM.
- **MUTE:** you do not hear that player's voice. Touch UNMUTE to undo it.
- **BLOCK:** you do not hear them, and they are not drawn on your screen, so you cannot see, grab or punch them. Touch UNBLOCK to undo it. (They can still see and hit you: it only changes your screen.)
- **REPORT:** needs two touches (the first changes the button to TOUCH AGAIN, so a stray touch does not send one). The server writes it to its log (a line starting `REPORT`) and to `reports.json` next to `server.js` (the newest 500): the time, the room, who reported, who was reported, and each one's device id. The same player can be reported once per room by you, and the server accepts 10 reports an hour from one player and one per target every 10 minutes. Reports are only recorded; nothing happens to the reported player by itself.
- Mutes and blocks are saved on your device by the player's name (a name belongs to one device), so they still apply when that player turns up in another room.
- The META NAME column is still a placeholder (`--`); the SCORE column became STATUS (YOU, MUTED, BLOCKED, REPORTED).
- Tested in a browser with two players (list, select, mute, unmute, block hides the avatar and removes it from grab targets, unblock, two-touch report written to `reports.json`, buttons off after a report, where the buttons sit on the wall, picture of the board; the ATM and lift checks still pass). Voice muting was not tested with a real voice call. Not tested on a Quest.

## Daily quests also pay XP (v176)
- Finishing a daily quest now gives XP as well as the Neurochips: **easy 65 XP, medium 100 XP, hard 150 XP**. The XP counts like any other (levels, and the Core Shard you get for each level). If it takes you up a level, the message says LEVEL UP.
- The quest banner on the lobby's east wall shows the XP under the Neurochips for each quest (for example `+15 NEUROCHIPS`, `+65 XP`). The Neurochip rewards are unchanged.
- A quest still pays once a day; doing more of it afterwards pays nothing.
- Tested in a browser (all three tiers pay the right XP and Neurochips, level-ups give their Core Shard, a finished quest pays nothing twice, picture of the banner; the old quest checks still pass). Not tested on a Quest.

## Pipe taken off the PROTEX sign (v177)
- The thick orange pipe that ran across the lobby's north wall, in front of the PROTEX sign and the VOTING HALL plate, is gone (its hanger rods and its hitbox went with it). The thinner grey pipe under the sign is still there.
- Checked with renders from the spawn and from the middle of the lobby: the sign reads clearly. Not tested on a Quest.

## Gray block removed from the lobby dais (v178)
- The small gray block that sat on the white pad to the left of the lobby terminal (a prop with its own hitbox) is gone. Nothing else on the dais changed.
- Checked with a render from in front of the dais. Not tested on a Quest.

## Lobby terminal stand in more detail (v179)
- The stand under the lobby's central computer now has: a dark skirt round the foot, a steel top trim, yellow bands, rivets, two framed access panels (handles, hinges, screws) with a slatted vent between them, a name plate (TERMINAL 01, STAFF ACCESS ONLY) with red / amber / green status lamps, slotted vents on both sides, cables running up the right side and across the dais floor, and rust streaks and scuffs on the front.
- All of it is thin decoration with no hitboxes, so the stand's size and collision are unchanged.
- Checked with renders from the front and both sides, and the quest test still passes (15). Not tested on a Quest.

## The lobby computer shows real information (v180)
- The screen on the lobby's central computer used to show made-up lines (aux power, sectors online, a last login of 14 months ago). It now shows your own numbers: **OPERATOR** (your name), **LEVEL**, **NEUROCHIPS**, **LAST LOGIN**, **TIME PLAYED**, **THIS SESSION** and **OPERATORS ONLINE** (players in your room, or OFFLINE).
- **LAST LOGIN** is when you were last in the game before this visit, in words (FIRST LOGIN, JUST NOW, 12 MINUTES AGO, 3 HOURS AGO, 2 DAYS AGO, 3 MONTHS AGO). **TIME PLAYED** adds up all the time the game has been open and visible; **THIS SESSION** counts from when you opened it.
- Both are kept on the device in `protex_played` (saved every 15 seconds and when the game is closed or hidden), so they carry over between visits but not between devices.
- Tested in a browser with a seeded save (3 hours ago, 75 minutes played): the screen read 3 HOURS AGO and 1 H 15 M, the total kept counting, no page errors. Not tested on a Quest.

## Shy Guy: 70% slower, 3.5x gravity (v181)
- The Shy Guy's normal speed is now **70% slower** than the usual monster (it moves at 0.30 of its speed, was 0.15 = 85% slower). Its ability speed (2.3x) is unchanged.
- While its ability is on, the gravity is now **3.5x** (was 2.5x).
- Tested in a browser with the Shy Guy test (26 of 27 passed; the one miss was an old check that expected the ability to be 14x the slow speed, which is now about 7.7x; the check was updated). Not tested on a Quest.

## Shy Guy: 5 second windup with a rising scream (v182)
- Pressing the Shy Guy's ability (it still needs a survivor looking at its face at the moment you press) no longer starts VIOLENT VISUAL at once. It starts a **5 second windup**, and the 60 seconds of the ability begin when the windup ends.
- **While it winds up the Shy Guy cannot move** (no pushing off things, no walking; gravity still pulls) and the screen reads `SCREAMING 3.2s`.
- **The scream is a retro, 8-bit style shriek** (two crunchy tones that jump in pitch). At 0 s it is barely audible; it climbs in loudness, pitch and brightness until, at 5 s, it is as loud as the game allows. For the Shy Guy it goes from almost nothing to full. For everyone else it also **carries further as it grows**: about 7 m at the start, about 107 m at the end (roughly half of the big maps), quieter the further away you are, panned to where it comes from.
- Other players learn about it from a new pose flag, bit 23 (8388608); each player's game plays the scream from how long the flag has been on. The server now accepts flags up to 24 bits (it used to refuse bit 23, which would have dropped the player's updates).
- Changing back to a fox, being grabbed or being knocked out during the windup cancels it: the ability is not used and no cooldown starts.
- Blocked players are still silent for you (a blocked player is not drawn and their scream is not played).
- Tested in a browser with two players (new test: the windup starts instead of the ability, cancelling by changing back, frozen even while holding W, the other player gets the flag and hears it start quiet, only get louder and end loud, the ability then starts for its 60 s, no page errors: 19 passed). The older Shy Guy tests were updated to wait out the windup and pass (27, 5, 11). `pw_shysh` (an arm-size check unrelated to this) fails on and off on this slow test machine, also on the previous version. The sound itself is synthesised and was not listened to; not tested on a Quest.

## Sprint no longer makes you bounce (v183)
- The Sprint boost (the fox's speed ability, 1.8 against the usual 1.2) multiplied **everything** a paw push gave you, including the up-and-down part. Each paw landing on the ground therefore launched you about 1.5 times higher than usual, which is the bounce.
- While Sprint is on, the **up-and-down part of each push is now kept at the normal strength**; only the forward and sideways part gets the boost. Running is as fast as before, but the hops are no bigger than when you are not sprinting (a jump pushed off the ground with both arms is the same height with or without Sprint).
- Nothing else changed (the cat's medkit, the monsters' abilities and normal movement are untouched).
- Tested only in a browser simulation of paw strokes, which showed the sprint hops about twice as high as normal before the change and no higher than normal in most runs after it; the simulation is rough, so how it feels is not confirmed. Not tested on a Quest.

## Wendigo 30 Core Shards, Shy Guy torso half as long (v184)
- Shop prices: **the wendigo now costs 30 Core Shards** (was 25). **The Shy Guy costs 25 Core Shards** (it already did). The stalker is still 15.
- The **Shy Guy's torso is half as long**: the tapering body that hangs from its shoulders (the hump, the ridge of knobs down its back and the long point where legs would be) is half the length it was; the width, the shoulders, the head and the arms are unchanged. The shoulder blades moved up with it. This is only how it looks; nothing about hitboxes or speed changed.
- Checked with renders of another player's Shy Guy from the side and a three-quarter view (no page errors). Not tested on a Quest.

## Shy Guy torso no longer looks like a ghost (v185)
- The torso was a smooth sheet that narrowed to a point, which read as a ghost. It is now a short **skeletal trunk**: hunched shoulders, a deeper ribcage with **six rib ridges** (dark gaps) across the front, a narrow waist, then **a bony pelvis with hip points** and a blunt end. The long curled point is gone. The spine knobs run down the back as before.
- Still half the length it was before v184. Only how it looks changed; no hitboxes or speeds.
- Checked with renders from the front, side and three-quarter views; the Shy Guy jaw and paw tests pass. Not tested on a Quest.

## Shy Guy runs instead of bouncing (v186)
- While the Shy Guy's ability is on (2.3x speed), the **up-and-down part of each paw push is kept at the strength it has without the boost** (0.3 of the usual monster's); only the forward and sideways part gets the speed. The boost now turns into running, not hopping. (The v183 change kept the fox's Sprint at the normal strength; that was not enough for the Shy Guy, whose normal strength is much lower than the usual 1.2.)
- Climbing and jumping while it runs are as strong as when it walks.
- Tested in a browser by simulating paw strokes with the ability on: the hop dropped from about 3 to 4 m to about 0.1 to 0.8 m while it still covered 6 to 7 m in 2 seconds (about the same ground as before). The simulation is rough, so how it feels is not confirmed. Not tested on a Quest.

## Shy Guy costs 40 Core Shards (v187)
- Shop prices: **Shy Guy 40 Core Shards** (was 25), wendigo 30, stalker 15. Nothing else changed.
- Not tested on a Quest.

## New survivor: Bear (v188)
- A third survivor, **Bear**, next to the fox and the cat. He is a brown grizzly: a big round head with **small round ears**, a **long tan muzzle** with a dark nose and mouth line, small dark eyes, a **tan belly patch** and a brown neck and coat, and no tail. The coat is the usual coat colour; the fur colour picker in the shop colours him like the others (the muzzle and belly follow it).
- **Shop:** SURVIVORS lists the bear for **5 Core Shards + 50 Neurochips** (the same price as the cat; free for the name Tobxz). Once bought he shows in the inventory under SURVIVORS with the fox and the cat: touch BEAR to be him. The list of three is a little tighter so all rows fit on the screen. The choice is saved on the device.
- **He plays like the fox:** Q is the Sprint, same speed and cooldown. He has no new ability. The cat still has its medkit.
- **Other players** see the bear's head, tan belly and neck through a new pose flag, bit 24 (16777216; the server now accepts flags up to 25 bits). A top hat or Santa hat sits on him like on the others (the round ears stay out of the hat's cut, like the fox's and the cat's). A wendigo that takes a bear's body looks like the bear.
- Fixed while adding him: when the game started, owned survivors were checked in a fixed order, and a saved Bear (or any survivor listed after one you own) could be reset to the fox. A survivor is now only reset when that very survivor is not owned.
- Tested in a browser with two players (new test: both are for sale, buying takes the right price, the inventory lists fox, cat and bear with every row on screen, selecting saves it and survives a reload, the other player sees the bear head and tan belly and no fox head, Sprint works and the flag is sent, switching back to the fox or the cat changes the look for the other player, no page errors: 25 passed). Two more browser tests: a picked fur colour repaints his head, coat and belly for the other player and resetting it puts the brown back (7 passed), and a wendigo that takes a bear's body looks like the bear and is itself again afterwards (22 passed, the same checks as the cat version). The possession, permissions, quests and safety tests still pass. Checked with renders from the front, side and three-quarter views, with and without a top hat. Not tested on a Quest.

## A wendigo wearing a body can no longer be torn apart by other monsters (v189)
- When a wendigo ate a body (the ability that makes it look like the fox it grabbed), it looked like a normal fox to the other monsters, so they could grab it, punch it and tear its arms and head off. A wendigo wearing a body is a monster, so **it is no longer something another monster can grab, punch, throw an NPC at or tear**. On the other monster's screen it is simply not a target, the same way the body being worn is already hidden and untouchable.
- As a second layer, **the wearer's own game ignores a hold, punch, thrown hit, tear or heal** that still arrives from another player (for example one that was sent a moment before the change). The burst-out still works exactly as before, and the wendigo is itself again afterwards.
- Foxes and the NPC foxes are targeted as before. Only a wendigo that is wearing a body is left out.
- Tested in a browser with two players (new test: a wendigo grabs a fox and wears it; on the other screen it is no longer a target; a tear and a punch sent to the wearer do nothing; the burst-out still works; no page errors: 10 passed). The same test on the previous build fails 3 of the 10 (the worn wendigo was a target and the tear and punch killed it). The wendigo take-a-body tests (22 passed, with a cat and with a bear as the body) still pass. The older grab, punch, tear and heal tests were already failing on the previous build (they no longer match the current game), so they are not a useful check. Not tested on a Quest.

## Bear can punch his way out of a monster's grip, costs 15 Core Shards, wears a white bandana (v190)
- **Fighting out of a grip:** when a monster grabs the Bear, he can hit the monster's arm to break free. It takes **15 hits**. A hit counts when his punch lands on the arm that holds him (the area from the monster's paw up to its shoulder). Each hit thuds, buzzes the controller and shows **FIGHT BACK n / 15**; the 15th shows **YOU BROKE FREE**. A message tells him he can do this the moment he is grabbed.
- **In a headset:** make a fist (grip and trigger together) and throw it at the arm, fast enough (a real punch, not a slow touch). Each hand can count one hit every 0.2 s. **On a computer:** press R. Slow touches, a fist that is not near the arm, and a thrust without a fist count for nothing.
- **After breaking free** the monster lets go and he cannot be grabbed again for **2 seconds** (a new pose flag, bit 25 = 33554432, so other players' games leave him out as a target; the server now accepts flags up to 26 bits). The count starts over each time he is grabbed, and when a different monster takes him.
- **Only the Bear:** the fox, the cat, a monster, and a player who is being worn, thrown or torn do not get this. His punch does not hurt the monster.
- **Price:** the Bear now costs **15 Core Shards** (no Neurochips). He was 5 Core Shards + 50 Neurochips.
- **Look:** a **white bandana is wrapped around the knuckles of his right paw**: three cloth wraps with a knot on the back of the hand and two short loose ends. It shows on the Bear only, on his right paw only, on your own paw and on other players' screens.
- Tested in a browser with two players (new test: a wendigo grabs the Bear; a fast fist far from the arm, a slow fist at the arm and a thrust without a fist do nothing; one fast fist at the arm counts one hit; with 14 hits he is still held; the 15th frees him; the monster lets go; he cannot be grabbed again until the 2 seconds are over, then he can; being grabbed again starts the count at 0; R counts a hit on a computer; a fox in the same grip cannot do any of it; no page errors: 27 passed). The shop test passes with the new price (25 passed). Also passing: Bear fur, wendigo takes a bear's body, worn-wendigo safety, possess, possess head, permissions, quest and safety tests. Renders of the Bear's paws show the bandana on the right paw only. The headset punch is simulated (the hand speed and fist buttons are faked), so how it feels in a real headset is not confirmed. Not tested on a Quest.

## Bear's escape is headset only (v191)
- The **R key no longer punches a monster's arm for a held Bear** on a computer. The Bear breaks free of a grip only with a fist thrown at the arm in the headset (as described in v190: 15 hits, 2 seconds without being grabbed after). R still punches for a monster, as before. The rest of v190 (15 Core Shards, the white bandana, the pose flag) is unchanged.
- Tested in a browser with two players (the v190 escape test, with the computer-key checks replaced by one that R does nothing for a held Bear: the fast fist at the arm still counts, 14 hits keep him held, the 15th frees him, the monster lets go, 2 seconds without being grabbed, the count starts over on a new grab, a fox cannot do it, no page errors). The same build also passes the shop and Bear look tests, the wendigo-takes-a-body tests, the worn-wendigo safety test, the possess tests, and the permissions, quest and safety tests. Not tested on a Quest.

## Voting hall: the framed cards by the door no longer shimmer (v192)
- **The cause:** the picture of each small framed card beside the hall door (the JOY card on the right as you walk in, the NOEL card on the left) sat at exactly the same depth as the gold mat behind it, so the two fought and flickered, and from the side the card looked cut in half. The picture is now 7 mm in front of the mat.
- **Same kind of fault on the cocoa table (right of the door):** the red table runner had the same top height as the table top, and the white cloth ended flush with the wooden top at both ends. The runner now sits 3 mm above the top and the cloth overhangs 2 cm at each end.
- Checked by rendering the hall from the entrance, from the side and from close to the JOY card before and after: the card was broken before and reads JOY with its trees after, no page errors. Nothing else changed. Not tested on a Quest.

## Monster punch and grip hitboxes are smaller (v193)
- **Punch:** a monster's punch used to land if the paw's line passed within 0.5 m of a fox's head or of a point 0.28 m below it (a fox's head is about 0.2 m across), so it hit foxes that were clearly beside the paw. It now has to pass within 0.3 m. A punch aimed at the head or body still lands (a punch 0.2 m off the head lands; 0.4 m or more to the side misses).
- **Grip (headset):** squeezing the grip took a fox when the paw was within 0.6 x the monster's size of its body (0.9 m at size 1.5, more while raging). It is now 0.4 x size (0.6 m at size 1.5). The next-to-a-fox check that keeps a button press from also triggering the grab uses the same new distance. The reach of the arm and the computer grab are unchanged.
- Tested in a browser with two players (new test: punches 0.45 m and 0.4 m to the side miss and one 0.2 m off the head lands; a paw 0.75 m from the body takes nothing and one 0.3 m away takes the fox; the old build fails the three checks that changed; no page errors: 8 passed). Bear escape, wendigo-takes-a-body, worn-wendigo safety, possess, permissions, quest and safety tests all still pass. Not tested on a Quest, so how the new sizes feel in a headset is not confirmed. They are the two numbers `PUNCH_R` and `GRAB_R` if they need a tweak.

## One AI monster for testing the Bear (v194)
- **What it is:** one fox-shaped AI monster that **hunts the nearest player, grabs them, waits 5 seconds, then kills them**. It is the only monster while it is on, so you can test the Bear's escape. It walks at 3.4 m/s and rushes at 4.6 m/s when it is close, goes round furniture and walls, and grabs from 1.7 m.
- **The 5 seconds:** the grab holds you for 5 seconds. A Bear who hits the arm 15 times (headset fist, as in v190) breaks free early: the monster staggers for 3 seconds and cannot grab again for 3 seconds. If you are not freed in 5 seconds you die (the normal death and respawn).
- **Only on the test site:** it runs on a test address (`protex-test...`) or when the page address has `?ai`. `?noai` turns it off even there. **The real site and the store app do not get it.** If this change is ever moved to the main build, decide first whether it should stay switched off there.
- **Local to each player:** every player's own game runs its own copy of the monster, so two players on the test site each have their own. It is not sent over the network.
- Tested in a browser (new test: the monster starts hunting, grabs, holds for about 5 s, kills, lets go, the player respawns; a held Bear is freed by 15 simulated fist hits and the monster staggers; `?noai` is off; no page errors: 16 passed, 0 failed). The old tests (Bear fight, hitboxes, worn bodies, possession, permissions, Quest controls, safety) still pass. Not tested on a Quest.

## The Poolrooms, rebuilt from the plan (v195)
- **New layout, drawn from the plan you sent.** The whole map is rebuilt on a 1.5 m grid (90 x 81 cells, 1,939 floor cells, about 135 x 120 m): the **start room** on the east side with the start deck, the water strip and an X on the floor where you start, a **funnel** from it into the **great hall** (36 x 51 m), the **bath wing** in the north-west with the hot-water tubs, the **long arcade** at the west end with the exit door, the **rotunda**, the **central block** with the river corridor, the channel and four small rooms, the **pillar room** (4 x 7 columns) in the north-east, the passage to the **east rooms**, and **three dark tiled rooms**.
- **Look, taken from your two photos:** cream small-square tiles on every wall, round tiled columns, arches and barrel vaults, shallow translucent green water over a cracked teal tile floor (the water is ankle deep everywhere: the floor is at the same height in the whole map), pale green haze, warm daylight patches and bright skylight strips in the vaults, lunette windows at the hall ends, tide marks and stains low on the walls. The dark rooms are dark and thick with gloom (the fog closes in as you go in and clears as you come out).
- **Walls go all the way up to the ceiling (your fix):** the hall's cross walls (the + in the plan) and its arched fins used to stop short; they now rise to meet the vault, and the long walls reach the springing of the vault. Every other wall already ended at its room's ceiling; where two rooms with different ceiling heights meet there is a tiled panel in between.
- **Corners are tiled (your fix):** the end of every wall (a doorway's side, a wall that stops, an outside corner) and the ends of the arched walls now have tile on them, so no bare grey faces show. Checked by looking at outside corners in the central block, the hall, the pillar room and the arcade.
- **Walking:** every floor cell can be walked to from the start except the insides of the hot tubs (new test checks it with a 0.3 m sphere at three heights): the four small rooms in the central block have doorways, and the two tubs in the wing's niche were moved so that they no longer close it.
- **Rounds and bots:** the five generators go on free floor and are spread out (closest pair 35 m in the test), and the arrival places for players and foxes are free floor. Falling in from the pit hall in the Backrooms lands you in the start room under the shaft; the exit door at the west end of the arcade takes you back to the Backrooms.
- **Size:** about 25,500 triangles for the whole map (22,900 before the wall changes), the same shader tricks as before (a light map instead of real lights).
- **My readings of the plan (tell me if any is wrong):** the white circles are hot tubs; the blue "hot door" is the exit door at the west end of the arcade; the three red marks are the dark tiled rooms; the blue areas are the water in the halls.
- Tested in a browser (new test: it builds without page errors; 1,939 floor cells, 25,554 triangles; the hall's 72 cross walls and 180 fin pieces reach the vault; the start spot is free and you stay on the floor; every room, the dark rooms, rotunda and pillar room can be walked to and the exit door too; generators and arrival places are on free floor; falling in lands under the shaft; the exit door works; no page errors: 20 passed, 0 failed). The older tests (AI monster, Bear fight, hitboxes, worn bodies, possession, permissions, Quest controls, safety) were run again. **Not tested on a Quest.** The frame rate on a Quest is not measured here.

## AI MONSTER is now a game mode, not a lobby monster (v196)
- **Gone from the lobby and the voting hall.** v194 put the AI monster in the lobby and the hall of the test site. It is now only in a round of its own mode, on the round's map. The `?ai` / `?noai` switches and the "test site only" check are gone.
- **The mode:** when you vote the mode there are now three plinths: KILL THE NPCS (left), **AI MONSTER (middle, new)** and 1 MONSTER (right). The new one works with one player (1 MONSTER still needs two).
- **How a round goes:** everybody is a fox (your survivor works: Bear and so on). The 8 AI foxes are on the map too. After about 4 seconds the one AI monster appears far from you (about 26 to 44 m) and hunts the nearest of you and the AI foxes, a little keener on you. It finds its way round the walls (a path over a grid of the map: the walls, the generators and the pits are taken from the map's own collision boxes; the search runs in slices over several frames, so a long way costs no frame). A fox it reaches is killed. You it grabs (from 1.7 m): it holds you for 5 seconds, then it kills you. A Bear who hits its arm 15 times breaks free; it staggers for 3 seconds and cannot grab again for 3 seconds.
- **How it ends:** you win when all 5 generators run (hold a paw on each, the same as 1 MONSTER). The clock is 10 minutes minus 1 minute for every generator that runs; at zero the monster wins. If every player is dead the monster wins. Dying sends you back to the lobby as in the other modes.
- **Online:** the server (server.js changed: please deploy it with the page) offers the third mode, shares the generators between the players, adds up the generator clock and ends the round on escape, on time or when everybody is dead. **The monster itself and the AI foxes run in each player's own game**: in a room with two players each of them has their own monster that hunts only them (and their own AI foxes). Nobody sees another player's monster. Making one shared monster would need the server to walk it; say if you want that.
- **Not in the main build:** this is on the `test` branch only. The mode will be in whatever build has this code, so decide when moving to `main`.
- Tested in a browser: new test `pw_aimon` (37 passed): no monster in the lobby or in the voting hall; three plinths with the right labels; the vote starts the round on the Backrooms; 8 AI foxes and 5 generators; the monster arrives 26 m away with a path round the walls; it kills a fox near it; it walks 25 m round the walls, grabs and holds you; the Bear punches free and it staggers; it holds 5 s and kills; you are sent to the lobby and it is gone; the same on the Poolrooms; all 5 generators end the round. New test `pw_aionline` (24 passed): two players through the real server vote it, both get an AI MONSTER round with no player monster, both see the generators in the same places, the generators are shared, escaping and everybody dying end the round. The older tests (Bear fight, hitboxes, worn bodies, possession, permissions, Quest controls, safety, Poolrooms) were run again. **Not tested on a Quest.**

## Poolrooms back to the old map (v197)
- The Poolrooms are the old map again, exactly as in v192 to v194. The v195 rebuild is taken out of the game but stays in the history (commit 39e13bf).
- The AI MONSTER round still works on the old map: it starts on dry floor away from you, finds a path to you with the pathfinder, and wades through the pools (it sinks into the water and climbs out at the edge) so it can reach you even when you stand in one.
- Tested in a browser: pw_aimon 37 passed (including the AI monster hunting in the Poolrooms), pw_aionline 24, pw_bearfight 26, pw_safety 16, pw_hitbox 8, pw_wornsafe 10, pw_possbear 22, pw_poss 22, pw_perm 17, pw_quest 15; 0 failed.

## Admin menu: ban, kick, freeze (v198)
- **Who:** only the player named **Tobxz**, and only on the device that owns that name (names are kept for the first device that used them), gets the menu. The server decides: it tells the game "you are an admin" when you join, and it checks it again on every admin order, so a changed page or a hand-made message from anybody else does nothing. Another device cannot use the name Tobxz while the real one owns it ("That name belongs to somebody else").
- **Open it:** press **A on the right controller** (A again puts it away). A red ADMIN panel floats in front of you like the settings panel; poke it with a paw. It only appears in a room, only for an admin.
- **Use it:** poke **FREEZE**, **KICK** or **BAN**. Then **everybody on the server** is listed (every room, with the room code; the admin himself is not in the list, 8 names a page with PREV / NEXT). Poke a name and the option is done to that player.
  - **FREEZE:** one poke freezes them (they cannot walk or push off things, their head is held in place, their view goes blue with FROZEN written in it); poke them again to let them go. They stay frozen if they leave and come back, until an admin lets them go or the server restarts.
  - **KICK:** the first poke only *marks* the name (it turns orange and reads POKE AGAIN: KICK); poke the **same name** again (the paw has to come out and go in again, and at least a third of a second must have passed) and they are sent out of their room with "YOU WERE KICKED BY AN ADMIN". They do not rejoin by themselves, but they can join again.
  - **BAN:** the same two pokes, and their **device** is banned: removed from the room, and it can no longer host, join or quick join on this server (it also fails under another name). Bans are saved in `bans.json` (path set with `BANS_FILE`) and survive a restart of the server; to lift one, delete its line from that file.
  - A poke on a different name moves the mark to that name (nothing happens to the first one); a mark that is not followed up goes away after 6 seconds; the list does not change under a paw (names that join or leave while the paw is over a name wait until it moves off); the admin cannot kick, ban or freeze himself or another admin.
- **Server:** `server.js` changed (the `adm` message, `freeze` / `kicked` / `admlist` / `admres` replies, `BANNED` error). Deploy it with the page.
- **Settings for the server:** `ADMIN_NAMES` (default `Tobxz,Textr,Brick`, comma separated) and `ADMIN_DEVS` (optional: device ids; when set, the menu only works on those devices). The server log prints `ADMIN online: Tobxz device <id>` when an admin joins; put that id in `ADMIN_DEVS` to pin the menu to your headset.
- **Read this:** on a host whose disk is wiped when it restarts (the free Render plan), `names.json` and `bans.json` are wiped too. Then the name Tobxz is free again, and the first device that types it after a restart would get the menu, and all bans are gone. Setting `ADMIN_DEVS` closes the first problem; a persistent disk closes both.
- Only the headset (and the computer mode for freezing) is handled: the menu is opened with a controller, there is no keyboard key for it.
- Tested in a browser with four players in two rooms (and a fifth, who tried the name Tobxz): new test `pw_admin` (50 passed): only Tobxz is an admin; another device cannot take the name; a player who is not an admin gets no answer to admin orders and nothing happens; A opens and closes the menu; the three buttons are poked with a real paw; the list holds everybody on the server (including the other room) and not the admin; freeze and unfreeze (also after leaving and coming back, and the held head); kick and ban need two pokes on the same name (a mark, a mark moved to another name, two pokes in a flash, a mark that runs out); the kicked player is told and does not rejoin by himself but can join again; the banned device cannot host, join or quick join, not even under another name, and the ban is saved and still holds after the server restarts; the admin cannot ban himself, bad ids do nothing; `ADMIN_DEVS` pins the menu to a device. All the older browser tests still pass (pw_aimon 37, pw_aionline 24, pw_bearfight 26, pw_safety 16, pw_hitbox 8, pw_wornsafe 10, pw_possbear 22, pw_poss 22, pw_perm 17, pw_quest 15), and the server tests `test_server` (76), `test_rejoin` (9). (`test_vote` has 2 old failures that were already there before this change: its "time is up" and "goes round in turns" checks do not know the AI MONSTER mode yet.)

## Admin menu: DISGUISE (v199)
- A fourth button in the admin menu (A on the right controller): **DISGUISE**. Poke it and you get a **random name** (a callsign like Hazel42 that nobody has or owns), a **random skin tone** (a random fur colour) and **random cosmetics** (candy cane, top hat, black suit, Santa hat: at least one, never both hats). The other players see all of it: the name tag, the coat and the cosmetics. The button turns purple and says ON and the name you are wearing. Poke it again and everything goes back: the name, the coat, the cosmetics.
- It is only a layer on top of you: your saved fur colour and cosmetics are never changed or saved, so closing the game in a disguise cannot leave you stuck in one. If the page is opened again (or a lost connection comes back) the server and the game compare notes: the same disguise stays when the game still knows it, and it is taken off when the game lost it.
- You stay the admin (the server keeps your real name for that, and for the free prices), the real name is held as well so nobody can take it, and the disguise name cannot be taken by another player while you wear it. The ban list says who banned (your real name), whatever you are wearing.
- `server.js` changed (the `adm` message `disguise`, `dis` / `real` in `joined`): deploy it with the page. The skin tone and cosmetics go out with the pose and the fur message the game already sends, so they need no change on the server.
- Tested in a browser (`pw_admin`, 69 passed, now with DISGUISE): the button is there; one poke gives a new name (the others see it and no Tobxz), a random skin tone and cosmetics on his own avatar (and the skin tone reaches the others); the menu still works while disguised; nobody else can take the name he wears; a lost connection comes back to the same seat still in disguise; the second poke puts back the name, the coat and the cosmetics exactly as they were; nothing is saved in the browser; reloading the page in a disguise brings the seat back as Tobxz. Older browser tests still pass (pw_aimon 37, pw_aionline 24, pw_bearfight 26, pw_safety 16, pw_hitbox 8, pw_wornsafe 10, pw_possbear 22, pw_poss 22, pw_perm 17, pw_quest 15) and `test_server` (76), `test_rejoin` (9). (pw_aimon's pool check sometimes saw the AI monster already eating an AI fox instead of walking; it now accepts both.)

## Admin menu for Textr and Brick (v200)
- **Textr** and **Brick** now get the admin menu too (the same one as Tobxz: A on the right controller, FREEZE, KICK, BAN, DISGUISE). The default of `ADMIN_NAMES` is `Tobxz,Textr,Brick`; the same rules hold for each name: it must be the device that owns the name, and the name cannot be used by anybody else. Admins cannot kick, ban or freeze each other or themselves. The free shop prices are still only Tobxz's.
- **Do this soon:** a name is owned by the first device that plays under it on this server. If Textr or Brick have not played on the live server yet (or the server's disk was wiped, see the warning above), the first person to type that name would own it and get the menu. Both should join the live server once now, and then `ADMIN_DEVS` (the device ids, comma separated, written to the server log when each of them joins) can pin the menu to their devices for good.
- New test `test_admin.js` (19 passed, no browser: real WebSocket clients against the real server): the three admins are told they are admins and a player with another name is not; another device cannot use their names (capitals do not matter); everybody gets the list of the others; a plain player's admin orders do nothing; admins cannot hit each other or themselves; freeze and let go; disguise (a new name, still an admin, the real name cannot be taken, back again); ban a player, written down, and the banned device cannot join again.

## Headset off means leave (v201)
- When a headset is switched off (or taken out of VR), the game says its VR session ended (the "away" flag the server already got). The server now removes that player from the room **at once** when the connection goes, and when the connection stays open but silent it closes it after 8 seconds (`AWAY_MS`) instead of 45, and then removes the seat. A connection that drops without that flag (bad wifi) still keeps its seat for 30 seconds so the player can come back.
- Only `server.js` changed (deploy it). New test `test_away.js` (3 passed). Not tried on a real headset: if a headset that is switched off never gets to tell the game its session ended, it still leaves after the usual 45 s of silence plus the 30 s hold.

## Fish Bowl Helmet: an admin-only cosmetic in the inventory (v202)
- **What it is:** a big clear glass bowl round the whole head (like an astronaut helmet), a little water in the bottom of it, and a small clownfish-like fish that swims round and round in the water. The glass has reflections that stay put in the world and slide over it as the head turns, it is see-through (clearer in the middle, brighter at the edges), the water has ripples and a shimmer, and the head can be seen through all of it. It fits the fox, the cat and the bear.
- **Where it is:** in the **INVENTORY terminal, COSMETICS tab** (the shop's west wall), as a **FISH BOWL HELMET** row with a small blue "MODERATOR ONLY" line (v205; it said "ADMIN ONLY" in yellow before) and the usual **WEAR / TAKE OFF** button, next to the cane and the hats. An admin (Tobxz, Textr, Brick) sees that row; **nobody else does**. It is never in the SHOP, it is not in `Cosmetics.LIST`, and nobody can unlock, buy, try on or spawn it. (It first was a button in the admin menu: that button is gone, the menu is as in v201.) With five rows the tab uses three rows of two; a player with fewer things sees the same layout as before.
- **Who can have it (checked on the server):** the row appears only when the server has told the game that this player is an admin (`MP.net.admin`, the `joined` message) and the player is in a room. Touching it sends `{ t: 'adm', k: 'bowl', on }`; `server.js` answers it only for a verified admin (name + the device that owns the name), keeps `p.bowl` and puts `bowl: true` on that player's entry of the roster. **The other screens draw the bowl only from that roster flag** (nothing in the pose can switch it on), so a game that is not an admin's cannot make a bowl appear on anyone, and the roster re-checks the admin right every time it is built. The choice is remembered on that device (`protex_bowl`) and sent again when the admin joins the next room. Leaving the room takes it off (and hides the row until the server says "admin" again: outside a room the game cannot know).
- **On the head:** the bowl is a child of the head (on the head layer, like the hat), so it turns and moves exactly with the head and has no motion of its own (tested: 0 rad off while the head tips). Only the water and the fish stay level in the world, as real water would. Your own camera does not draw it (it would fill your view); the mirror and everybody else see it.
- **When it bursts:** only when the wearer **dies** (`Rag.state` 2 on the wearer's own screen, the dead flag in the pose on everybody else's). About 40 glass pieces (24 sharp triangles, 18 odd shards) and 16 drops of water fly out from the bowl, tumble, fall, bounce on the floor under the head (the highest solid under it) and fade out over 2.6 s; the bowl and the fish are gone and a **glass-breaking sound** plays (made by the game's own synth, louder and more to one side the nearer it is, like the other death sounds). A jump, a bump or being knocked out does nothing to it. When the wearer is alive again the whole bowl is back (it bursts again at the next death). A player who is already dead when you see them for the first time never makes a burst.
- **Disguise:** a disguised admin does not show the bowl to the others (the disguise hides every cosmetic); his own row still says TAKE OFF and it comes back when he is himself again. A monster form or a wendigo wearing a body shows no bowl either.
- **Safety:** all bowl code runs inside a guard: after 5 faults it switches itself off, so it can never stop the game loop. The shaders are compiled when the first bowl is made, not at the moment of the first burst. One draw call each for the two glass spheres and the water, and three for the burst while it lasts.
- Changed: `protex.html` and `server.js` (deploy both). The cane, hat, suit, Santa hat, the shop, movement and every game rule are untouched.
- Tests: new `pw_bowl.js` (70 passed: the SHOP does not sell it, only the admin's INVENTORY has the row, a regular player pressing for it anyway gets nothing, a paw really touching WEAR on the row, the roster, seen by two other players, no wobble, level water, swimming fish, no burst on jump/knock-out, burst on death on all three screens with the sound, gone after the clock runs out, back on respawn, second death, disguise, take off / put on, next room, a plain player and a hacked screen can not show one to anyone, the admin menu has only its four old buttons); `test_admin.js` 31 (the server side: plain players ignored, odd requests ignored, roster, disguise, a new seat starts without it). Looked at renders of the fox, cat and bear head with the bowl from the front, the side and above, at the burst frame by frame, and at the inventory screen with 2, 4 and 5 rows. Not tried on a real headset: how the glass looks in the Quest's light and how loud the sound is are best judged there.
- Regression (all unchanged): `pw_admin` 69 (the admin menu is back to its four buttons), `pw_aionline` 24, `pw_bearfight` 26, `pw_safety` 16, `pw_hitbox` 8, `pw_wornsafe` 10, `pw_possbear` 22 (once 21/1 on a timing check while the machine was busy, 22/0 when run alone), `pw_poss` 22, `pw_perm` 17, `pw_quest` 15, `pw_aimon` 37, `test_server` 76, `test_rejoin` 9, `test_away` 3, `test_vote` 43 (+ the same 2 old failures about the AI mode).

## MODERATOR title above a moderator's name (v204)
- **What it is:** the pixel-art "Moderator" lettering (water-textured blue letters with a dark navy outline) floats above a moderator's name tag on everybody else's screen. It is **1.5 times as wide as the name tag** (0.75 against 0.5 in the world; the lettering fills the picture from side to side), sits straight above the tag with a small gap so the two never touch, and moves with the player (it is a child of the avatar, so it also hides when the avatar is hidden). The name tag itself is untouched (same size, same place).
- **Who are moderators:** the players who already have the admin menu (Tobxz, Textr, Brick), checked on the server exactly like freeze, kick and ban (`isAdmin`: the real name, on the device that owns that name).
- **How to equip it:** open the admin menu (A on the right controller) and poke the new **TITLE** button (a fifth button; the four old ones are as before, just a little closer together so five fit). It lights up with **ON**, the menu says "MODERATOR TITLE ON", and poking it again takes it off. It starts **off**, and the choice is remembered on that device (`protex_title`) and sent again when the moderator joins a new room.
- **Server:** `{ t: 'adm', k: 'title', on: true | false }`. Anybody who is not an admin is ignored (as with every `adm` message), anything that is not true or false is ignored, and an admin's answer is `admres { k: 'title', ok, on }`. The server keeps `p.title` and puts `title: true` on that player's roster entry **only** while he is an admin right now and not disguised. The other screens draw the title from that roster flag and nothing else (nothing in the pose can switch it on), so a game that is not a moderator's cannot put a title above anybody, not even its own name on other people's screens.
- **Disguise:** a disguised moderator shows no title (a stranger's name with the "Moderator" picture above it would give him away); it comes back when he is himself again. A monster form shows none either.
- **Not drawn for yourself:** your own screen has no name tag above you, so you do not see your own title (the button shows ON); the others do.
- **The picture:** a 1024 x 256 PNG (27 KB, 96 colours, transparent background) stored inside `protex.html` as a data address, so nothing is downloaded. All titles share one texture; each avatar has only its own small sprite, made the first time it is needed.
- **Safety:** the title code runs inside a guard (after 5 faults it stops drawing); it adds no light, no physics and no new network traffic apart from the one `adm` message when the button is poked.
- Changed: `protex.html` and `server.js` (deploy both). The fish bowl, the other cosmetics, the shop, movement and every game rule are untouched.
- Tests: new `pw_title.js` (50 passed: the picture is inside the game and loads with the right shape, the shop does not sell it, a plain player asking for it and a hacked screen that believes it is an admin get nothing on anybody's screen, the admin menu has five buttons in a column above the hint line, a paw really pokes TITLE, the server says yes and it is remembered, B and C draw it exactly 1.5 times the name tag's width and straight above it, it follows him when he walks, non-moderators have none, disguise hides it and it comes back, off and on again, leaving and joining the next room puts it back, no script errors). `test_admin.js` is now 44 checks (13 new: plain player ignored, odd requests ignored, roster, every moderator, independent of the bowl, disguise hides it, nothing a plain player sends makes a title appear, a new seat starts without it).
- Regression (all unchanged): `pw_admin` 69, `pw_bowl` 70 (its menu check now expects the fifth button), `pw_wornsafe` 10, `pw_quest` 15, `pw_safety` 16, `pw_perm` 17, `pw_hitbox` 8, `pw_poss` 22, `pw_bearfight` 26, `pw_aionline` 24, `pw_possbear` 22 (once 21/1 on a timing check while the machine was busy, 22/0 when run alone), `pw_aimon` 37, `test_server` 76, `test_rejoin` 9, `test_away` 3, `test_vote` 43 (the same two old failures as before: "time is up after 5 minutes" and "the monster goes round in turns").

## Shop wording: MODERATOR ONLY, in blue (v205)
- The Fish Bowl Helmet row in the INVENTORY terminal's COSMETICS tab now has the small line **MODERATOR ONLY** (it said ADMIN ONLY) and it is **blue** (the blue of the Moderator title) instead of the yellow of EXCLUSIVE. On a lit (worn) row it turns dark blue so it stays readable on the green. The other rows (EXCLUSIVE in yellow) are unchanged.
- Changed: `protex.html` only (the server is as in v204). Only the wording and colour of that one line; nothing else in the shop, the bowl or the title.
- Tests: pictures of the terminal with 2, 3 and 5 cosmetics (admin and plain player); `pw_bowl` 70 and `pw_title` 50 re-run, unchanged.

## Torn-off limbs drawn like the living fox (v206)
- **What was wrong:** a torn-off arm was a smooth plain-coloured tube with faceted ball joints and a bare ball for a paw (no toes, no claws, no fur texture), so it looked flat and low-poly next to the fox it came from. The torn-off head used the plain colour too (no fur texture).
- **Now:** the piece is made of the **same fur as the living fox** (`FoxLook.furMat`: the fox's colour, the fur texture and the same glow), so the arm and head match the body they were torn from. The arm's tubes and its elbow, wrist and torn-end joints use **finer shapes** (32-sided tubes with 8 rings, 28 x 20 spheres, made once and shared by every piece). The end of the arm is the fox's **real paw** (`buildHand`: palm, dark pad, three toes with claws), a little limp, in the darker paw colour; a right arm's paw is the mirror of a left one's, as on a living fox. The torn end (raw flesh, blood, tendons) and the spine hanging from a head are as before.
- **Where it shows:** wherever a piece is drawn: flying, lying on the floor, in your own paw and in another player's paw (the same code builds all of them).
- **Cost:** about 8,300 triangles per arm (the old arm was about 1,300), at most 8 pieces lie about at a time. The paw's shapes are built once (lazily, the first time a piece is torn off) and shared; if that ever failed the old ball paw is used instead.
- **Unchanged:** how pieces fly, land, rest, are found by a paw, held, thrown, put back on by the cat and taken by another screen (`FAR`, the radii and the pose of a held piece are the same); the blood-off setting; the stumps on the body.
- Changed: `protex.html` only (the server is as in v205).
- Tests: new `pw_limbs.js` (14 passed: fur texture and the fox's colour and glow on the arms and head, the finer shapes, three claws on each arm's paw and the mirror, triangle count, and the pieces still fly, land, rest, are found, held, dropped and taken). Pictures before and after from the front, the side, close to the paw and of the head. Regression: `pw_posshead` 8, `pw_poss` 22 (once 21/1 on the usual "still frozen after G" timing check while the machine was busy, 22/0 alone), `pw_possbear` 22, `pw_wornsafe` 10, `pw_bearfight` 26, `pw_safety` 16, `pw_hitbox` 8, `pw_quest` 15, `pw_perm` 17, `pw_bowl` 70, `pw_title` 50, `pw_admin` 69, `pw_aionline` 24.

## Torn-off arms are ragdolls (v207)
- **What was wrong:** a torn-off arm was one stiff stick with two collision balls (the torn end and the wrist). When it stopped it "settled" by turning flat about the torn end without ever dropping, so an arm that came to rest standing on one end, or leaning on something, ended up lying in the air 0.3 to 0.75 m above the floor (reproduced with 8 test throws: three floated).
- **Now:** the arm is a **jointed ragdoll**, like the limp arms of a thrown body: three points (the torn end, the elbow, the wrist) that fall under gravity, two bones that keep their exact length, and an elbow that bends but does not fold shut (about 110 degrees at most). The torn end, the elbow, the wrist, the middle of each bone and the tips of the toes all collide with the floor, walls and furniture. A touch makes it bounce a little and slide; on the floor it loses sideways speed fast, so it tumbles, whips at the elbow, hits, flops and stops. It stays where it lies once it has been still for half a second while touching something (or after 7 s of touching), so it can only ever stop **on** something. It still sprays a smear and a few drops on a hard knock and trails blood from the torn end while it moves.
- **How it is drawn:** the group is the upper arm and a child group, hinged at the elbow, holds the forearm and the paw; both are turned from the points by the shortest turn, so the arm never snaps round its own axis. The bones are re-measured after every collision, so the drawn arm and the physics never come apart at a joint (worst error 0.0 cm).
- **Picking up and throwing:** a paw finds a bent arm along both bones (the torn end to the elbow, then the elbow to the wrist); picked up, the forearm straightens in the paw as before; let go or thrown, it starts a new fall from where it is, with the throw's speed and a random spin. A piece that another player drops is the same. Heads are as before (a rolling ball with its swinging spine).
- **Cost:** a flying arm costs 6 collision probes a step (about 0.4 ms for 8 arms at once on the slow test machine); an arm lying still costs nothing.
- Changed: `protex.html` only (the server is as in v205). The test hook also exposes `pushOut` for the tests.
- Tests: `pw_limbs.js` is now 23 checks: 8 arms thrown 8 ways all stop within 4 s after really flying, every one lies on something (none in the air), the elbow flops (up to 109 degrees), the bones keep their length, the drawn wrist is within 2 cm of the physics, a paw next to the elbow of a bent arm finds it, a picked-up arm hangs straight, and a dropped one falls and lies on something again; plus the v206 checks. A contact sheet of one throw (flying, hitting, flopping, lying) was looked at.
- Regression (all unchanged): `pw_posshead` 8, `pw_poss` 22, `pw_possbear` 22, `pw_wornsafe` 10, `pw_bearfight` 26, `pw_safety` 16, `pw_hitbox` 8, `pw_quest` 15, `pw_perm` 17.

## A new map: the DARK FOREST (v208)
- **What it is:** a third map in the vote, next to the Backrooms and the Pool Rooms. A moonlit pine forest, 120 m by 120 m, **dark enough that you want your headlight** (B on the right controller, E on the keyboard) but not black: with the light off you still see the trunks, the grass and the sky; with it on, a cone lights the ground, the trunks, the boulders and the grass in front of you.
- **In the hall:** the map vote now has three boards (BACKROOMS, DARK FOREST in the middle, POOL ROOMS) and the TV shows the forest while it is the chosen map. Everything that works in the other maps works here: KILL THE NPCS, 1 MONSTER, AI MONSTER (the monster finds its way between the trunks and the 5 generators are spread over the forest), the 8 AI foxes, the safety net under the map and the return to the lobby when the round ends. The vote engine and the server list the map (`'br', 'pool', 'forest'`); it is placed far to the west (x -300 to -180) because the server accepts positions only within 400 m of the middle.
- **High-resolution look (all made in the page, no files to load):** trees, grass and sky are not low-resolution pictures.
  - *Trees:* three kinds (pine, spruce, dead snag). A tree near you has about 2,300 to 2,700 triangles (curved trunk with root flare, a bark texture of 1024 x 1024, drooping branches with 1024 x 1024 needle cards); farther trees switch to a cheap model (about 200 to 280 triangles). 337 trees, 16 fallen logs, 20 boulders; the layout is fixed so every player sees the same forest.
  - *Grass:* tufts of crossed blades with a 512 x 512 blade texture, grown around you (about 1,100 to 1,500 tufts within 24 m), swaying in the wind; the ground is a 2048 x 2048 forest floor (needles, leaves, moss, dirt) with a big soft patchiness so it does not repeat.
  - *Sky:* drawn **per pixel** by a shader, so it is sharp at any size and on the headset: gradient, two layers of stars, the Milky Way, a cratered moon and slow clouds.
  - Trunks, grass and leaves are lit by the moon and the headlight in the page's own shader code (on the shared grade, fog and headlight), and thin foliage is cut out by a distance-aware alpha test so far trees do not go black or shimmer.
- **Sound:** wind in the trees (a moving band of noise) and, now and then, a far owl.
- **Collision:** every trunk, fallen log and boulder is a box; the edge of the map is a wall of big trees plus an invisible wall; the floor is a slab. Out of the map or under it you are put back at the last place that was inside (in a round, back to the lobby route as in the Pool Rooms).
- **Cost (measured, slow software renderer, so only the numbers matter):** the forest is about 15 draw calls and 135,000 to 160,000 triangles in the open, about 200,000 triangles and 80 to 170 draw calls with everything else and the 8 foxes. Trees rebuild only when you move more than 2.5 m, grass more than 1.6 m. **Not tried on a real headset yet.**
- **Fixed on the way:** instance colours were black (they were allocated after the count was set to 0), grass tufts had no colour attribute, far foliage went black through the texture's mip levels (now a distance-aware alpha test over textures that keep a green under the transparency).
- Changed: `protex.html` (module `Forest`, hall plinths and vote lists, bots, AI monster, ambience, main loop) and `server.js` (the map list). Nothing else.
- Tests: new `pw_forest.js` (57 passed: counts and collision boxes, only in the world while inside, inside the 400 m limit and clear of the other maps, no overlapping trees and a bare clearing, three maps in the vote, a KILL THE NPCS round starts on the forest and you stand in the clearing, 8 foxes on free ground, trunks / edge / floor push a body out, camera 110 m, detailed trees are the near ones, the picture is brighter with the headlight and not black without it, put back inside when carried out, everything restored on leaving, the TV peek shows it and puts it all back, an AI MONSTER round with 5 generators, the monster finds a path through the trees and grabs you, no script errors). `test_vote.js` is now 49 passed with the same two old failures ("time is up after 5 minutes", "the monster goes round in turns"): forest vote counted, unknown map refused, forest beats another map, a KILL round starts on it, a pose at x = -250 is relayed unclamped.
- Regression (all unchanged): `test_server` 76, `test_rejoin` 9, `test_admin` 44, `test_away` 3, `pw_aimon` 37, `pw_hitbox` 8, `pw_quest` 15, `pw_perm` 17, `pw_limbs` 23, `pw_admin` 69, `pw_title` 50, `pw_bowl` 70, `pw_safety` 16, `pw_poss` 22, `pw_aionline` 24. (`pw_pool_v195.js` is an old test of the v195 pool design that was replaced when the Pool Rooms were put back; it does not run any more and is not part of the list.)

## Forest: no more floating specks above the grass, boulders sunk deeper; the Fish Bowl Helmet fits round the head (v209)
- **The specks above the grass (found and fixed):** a thin, bright, one-or-two-pixel line floated along the top of the grass, most of all in the distance. Cause: the grass blade picture (and the needle picture of the trees) was set to **wrap round** at its edges. At the top edge of every grass card the filter mixed the top row of the picture (empty) with the **bottom** row (the solid base of the blades), so each card got a thin opaque green line along its upper edge; far away the picture is shrunk, the line gets thicker and shows as a streak of a few pixels hovering above the grass. Found by hiding the grass (streaks gone), then removing far tufts (streaks stayed, so not the distance), then looking at one card. Now the grass cards are **clamped** on both axes and the needle cards at the top and bottom (they only repeat sideways, round the tier). Pictures of the same view before and after, brightened 3 times and enlarged: the lines are gone.
- **Also changed on the way (far grass):** tufts near the edge of the grass ring (24 m) used to shrink down to 10 % of their size (tiny things that can only be a pixel or two); now the far ones are **thinned out** (every tuft that is left is at least 55 % of its size) and grass farther than 8 m is blended towards the colour of the ground (full by 20 m) so a far tuft does not stand out as a bright patch. Near grass is as it was.
- **Boulders sunk deeper:** the middle of a boulder was 0.55 of its height above the floor (about 80 % of it showed); it is now at 0.04, so only about **half shows** (54 % of the tallest) and the lower half is in the ground. The collision box is a little lower to match (0.72 of the height, was 0.85).
- **Fish Bowl Helmet smaller, round the head:** the glass was a ball of radius 0.235 (head units; 29 cm in the world) with its middle at (0.01, 0.01) and stood far off the fox's head. The smallest ball that holds the whole head (ear tips, snout, whiskers, back of the skull; 4,218 points measured on the real model) has radius 0.194 about (0, 0.02, 0.03), so the glass is now **0.205 about (0.02, 0.03)** (25.6 cm in the world; the head comes within 1.3 cm of it). The water level scales with it (-0.103 below the middle), and the fish (a clownfish, now 60 % of its old size) swims in a circle of 0.107 round the neck at a depth where it stays **inside the glass and under the water line all the way round**; before the change it had touched the glass (103 % of the radius) and its top fin stuck 8 mm out of the water; both fixed. The burst (shards) scales with the radius as before. Pictures of the fox with the bowl from the side, the front and three-quarters.
- Changed: `protex.html` only (the server is as in v208).
- Tests: new `pw_bowlfit.js` (6 passed: the glass is smaller than 0.215, every one of the 4,218 head points is inside it, it is a snug fit, the fish stays inside the glass at 24 moments of its swim and under the water line, no script errors). `pw_forest.js` is now 60 checks (3 new: the grass and needle cards are clamped, every boulder is more than 40 % buried and still stands out, each sinks at least half its height).
- Regression: `pw_bowl` 70 (its "centred on the head" check now expects the new middle, 0, 0.02, 0.03), `pw_title` 50, `pw_admin` 69, `pw_wornsafe` 10, `pw_forest` 60. (The two new tests load the page from the test server on port 8080 like the others; set `BASE` to run them against another address.)

## Fish Bowl Helmet: smaller again, and it still holds the ears and the back of the head (v210)
- **What was asked:** after v209 the bowl was "still too big"; a first, plainly smaller round ball (radius 0.164) then "doesn't fit the ears, or back of head" (it cut the ear tips, the snout and the back of the skull and neck through the glass). That ball was thrown away.
- **Why a round ball can't do both:** measured on all 4,218 head points, the smallest ROUND glass that holds the whole fox head (ears, snout, back of the skull) has a radius of 0.194 (head units) and v209 was already at 0.205 - there is no round bowl that is much smaller and still holds the ears and the back of the head. The head is narrow side to side (about 0.24 wide, but 0.32 tall and 0.33 front to back), so the glass is now an **egg**: a ball of radius 0.215 squeezed to **72 % of its width** side to side, middle at (0, 0.035, 0.04). About **38 cm across** the ears (it was 51 cm), 53 cm front to back and top to bottom, and it holds about 83 % of the air of the v209 ball; every head point is inside, the nearest is 0.6 cm from the glass.
- **How it is built:** the glass root (a child of the head, as before) now has `scale (0.72, 1, 1)`, so the glass, the water cap and the water surface squeeze together and stay flush. The water line, fish size/orbit and the burst shards (sized from the average width) are tuned to it; the fish is squashed side to side with the glass but stays inside it and under the water all the way round.
- **Water stays level** when the head turns or nods (the squeeze is along the head's side-to-side axis, so a nod does not change it); only when the head ROLLS (ear to shoulder) the water plane shears very slightly, which is not visible.
- Changed: `protex.html` only (the server is as in v208).
- Tests: `pw_bowlfit.js` rewritten (7 passed: the egg is 72 % wide, the WHOLE head of 4,218 points is inside it, within 0.6 cm of the glass, only 83 % of the v209 air, the fish stays inside the glass at 24 moments of its swim and under the water, no script errors). `pw_bowl.js`: the "on the head" check now expects the middle (0, 0.035, 0.04) and the 72 % squeeze, and the "stays level" check now measures where the water's "up" points (a decomposed rotation is meaningless under a squeeze).
- Regression: `pw_bowl` 70, `pw_bowlfit` 7, `pw_title` 50, `pw_admin` 69, `pw_wornsafe` 10, `pw_forest` 60, `syn.js` 0 bad blocks. Not tried on a real headset.

## The forest's trees are solid all the way up: needles and branches have hitboxes (v211)
- **What was missing:** the trunks were always solid (a thin box round each trunk), but the needles and branches were not: you could walk straight through the green skirt of a spruce (it hangs down to the ground, 7 m wide) and put your hands through a pine's crown.
- **Now:** every pine and spruce also has **stacked collision boxes round its needle cones** (three of the cone's tiers to a box, from the lowest ring to the top), about half as wide as the needles at that height, so a body or a hand is stopped a little way inside the green instead of at the trunk. The crown of a pine (it starts 5 m up, the trunk below is bare) can be stood on and climbed like a ledge; a spruce is a solid cone down to the ground. A dead tree keeps only its trunk (its branches are thin). The trunk boxes still go all the way up.
- **1,294 new boxes** (about 4 a tree) would have made every `pushOut` (body, hands, NPCs, limbs) about ten times slower in the forest, so they are not in the world's `solids` list: they live in a **grid of 4 m cells** (`cano`), and `pushOut` tests only the few boxes in the cells round the body, and only while somebody is in the forest. Blood splats and sight lines still go through the needles (only the push-out looks at these boxes).
- **The forest is still a place to walk:** with the boxes in, 70 % of the ground is open for a body 0.35 m wide (93 % before, with trunks only) and 99.8 % of that is connected to the spawn (checked on a 0.25 m grid); the nearest needle box is far from the spawn clearing.
- Changed: `protex.html` only (the server is as in v208).
- Tests: `pw_forest.js` now 68 checks (new: the boxes are in the grid, off while nobody is inside and on when somebody is; 47 of 47 lone spruces and 56 of 56 pines push a body out of their needles; you can still stand under a pine's crown at the trunk; a dead tree is trunk only; the walk-through check of the whole map). Regression: `pw_limbs` 23, `pw_quest` 15, `pw_hitbox` 8, `pw_poss` 22, `pw_aionline` 24, `pw_safety` 16, `pw_aimon` 37 (its "starts to hunt" check was flaky: the monster sometimes already caught an NPC fox within the 6 s and is feeding, so it now accepts hunt or feed), `syn.js` 0 bad blocks.

## Trees: only the wood is solid, not the leaves; the Fish Bowl is a perfectly round ball again (v212)
- **v211 went too far:** the needle boxes of the pines and spruces (about 1,300 of them) are **removed**: leaves and needles are not solid, you walk through them like before. (v211 was on `test` only; it is replaced, not on `main`.)
- **The wood is solid and fits the real trunk:** the old trunk was ONE straight box the width of the trunk at hip height, from the ground up to 40 m, so the foot of the tree (the root flare is twice as wide as the trunk at the ground) stuck out of it, and high up, where the trunk is thin and leans and bends, there was an invisible post twice as wide as the wood. Now: **a box in the world's list for the lower 3 m of each trunk** (what the NPCs' map, sight lines and blood see), **plus slices in the grid of v211 (`cano`, 4 m cells, only `pushOut` looks there, only while somebody is in the forest)**: three slices of the root flare at the foot (the first one is 2.1 times the trunk's radius) and then a slice every 3 m up, each as thick as the trunk is at the bottom of the slice (a square box of 0.92 r has the area of the round trunk of radius r), placed on the real middle of the trunk at that height (the tree's lean and the trunk's bend are applied). The trunk now ends at the top of the tree (the old post went up to 40 m, also above a broken dead tree). 2,622 slices for 337 trees. A dead tree has the same trunk collision; its thin branches are not solid.
- **Fish Bowl Helmet: perfectly round again, not squashed:** the egg of v210 is gone (scale 1, 1, 1). A round ball that holds the WHOLE fox head (ear tips, nose, back of the skull, measured on all 4,218 points of the model) cannot have a radius below 0.194 (head units); it is now **0.197** (3 mm margin), middle (0, 0.02, 0.03) as in v209: 49 cm across in the world (v209: 51 cm, the very first bowl: 59 cm). Fish: 0.57 size, orbit 0.102, height -0.128, so it stays inside the glass and under the water line (the water line is the old one scaled to the bowl).
- Changed: `protex.html` only (the server is as in v208).
- Tests: `pw_forest.js` 69 (the needles are not solid: 47 of 47 lone spruces and 56 of 56 pines walk free in the green; the trunk slices are on only while somebody is in the forest; the middle of a pine trunk at 0.8, 2, 5, 9 and 12 m is solid (280 of 280); the roots 50 cm from the middle at the ground are solid; 45 cm beside the trunk at 12 m is open (the old post was 33 cm wide there); 84 % of the ground is open and 100 % of it reachable from the spawn), `pw_bowlfit.js` 6 (round, radius 0.19 to 0.2, the WHOLE head inside and within 3 mm of the glass, fish inside and under the water), `pw_bowl.js` 70 (centre (0, 0.02, 0.03) and no scale).
- Regression: `pw_bowl` 70, `pw_bowlfit` 6, `pw_wornsafe` 10, `pw_title` 50, `pw_aimon` 37, `pw_aionline` 24, `pw_forest` 69 (its walk-through check also runs the AI monster and NPC rounds in the forest), `syn.js` 0 bad blocks. The v211 checks of `pw_limbs`/`pw_quest`/`pw_hitbox`/`pw_poss`/`pw_safety` (same `pushOut`, same grid) still stand. Not tried on a real headset.

## Fish Bowl Helmet: the glass ends at the neck, nothing goes through the body (v213)
- **What was wrong:** the glass was a whole ball, so its lower half (and the water and the fish in it) went down through the fox's shoulders and chest.
- **Now (answer: "water and glass only"):** the glass is the ball from the top **down to a plane at the neck** (`YC = -0.080` from the middle of the ball, 6 mm above the top of the fox's body; the ball is perfectly round, radius 0.197, as in v212) and **open at the bottom**: the neck goes out of it. The head (every point above the plane) is still inside the glass; only the chin and the neck are below the plane. The water is a layer on that plane up to a little above the chin (`WL = -0.050`). **The fish is gone**: the head fills the dome and there is no room left for a fish to swim round it (only along the two sides).
- **The water is cut by the same plane in the shader** (`uCut`, a world plane that is rebuilt every frame from the head's turn), so it ends exactly at the rim of the glass however the head tips, while it still stays level in the world (each bowl has a water material of its own for this; the ripples are shared). The burst is as before (the shards start on the ball).
- Changed: `protex.html` only (the server is as in v208).
- Tests: `pw_bowlfit.js` rewritten (9 passed: round, 0.19 to 0.2; every head point above the neck plane inside the glass, within 0.4 cm of it; the glass ends at the plane; **none of the fox's body but its neck column is inside the glass** (0 of 2,233 body points); the water line is between the plane and the nose; the cut plane follows the head when it is tipped and the water stays level; no script errors). `pw_bowl.js` 70 (the bowl is two glass meshes and two water meshes, no fish; the level check no longer moves a fish).
- Regression: `pw_bowl` 70, `pw_bowlfit` 9, `pw_wornsafe` 10, `pw_title` 50, `syn.js` 0 bad blocks. Not tried on a real headset.

## Fish Bowl Helmet: the glass is whole again (not cut), tight round just the head (v214)
- **"No, don't cut the glass. Make it around just the head."** v213's cut at the neck is gone: the glass is a **whole, perfectly round ball** again. It is now fitted to the HEAD only, not to the head and the neck: radius **0.190** (v212: 0.197; v209: 0.205; the first one: 0.235), middle (0, 0.035, 0.015) (higher and further forward than before, on the skull and not on the neck). The smallest round ball that holds every point of the fox's head above the chin (ears, nose, whiskers, back of the skull; 3,393 of the 4,218 model points) is 0.187; this has 3 mm to spare. The chin's underside and the neck (825 points) are lower and go out of the bottom of the ball (the back of the neck, 3 cm).
- **Honest limit:** the head sits right on the shoulders, so a whole ball round a head still dips about **10 cm** into the chest and shoulders at the bottom. There is no round ball that holds the ears, the nose and the back of the skull and does not (that is why v213 cut it). The glass is nearly clear, so it is only a faint edge where it goes into the fur.
- **The water no longer goes down into the body:** it is a layer ONLY above the neck (the plane `YC`, 8 mm above the top of the fox's body) up to a little above the chin (`WL`). It is cut by that plane in the shader (as v213), follows the head when it tips and stays level in the world. No fish (as v213).
- Changed: `protex.html` only (the server is as in v208).
- Tests: `pw_bowlfit.js` 10 (round, the whole head above the chin inside the glass within 0.4 cm, the glass is a whole ball, tighter than v212, no body point in the water layer, the plane follows the tipped head, the water stays level, no script errors); `pw_bowl.js` 70 (centre now (0, 0.035, 0.015)).
- Regression: `pw_bowl` 70, `pw_bowlfit` 10, `pw_wornsafe` 10, `pw_title` 50, `syn.js` 0 bad blocks. Not tried on a real headset.

## A new monster: THE LONGLEGS, a spider (v215) — modelling only, no ability yet
- **Added from the picture ("add this into the game as a monster, 45 core shards, and don't add an ability YET! Just focus on modeling"):** a fifth monster, separate from the plain monster, the stalker, the wendigo and the shy guy: id `spider`, shown as **THE LONGLEGS** (the name is one string in `Monsters.LIST`, easy to change). It is **45 Core Shards** in the shop (`PRICE.spider = { shards: 45 }`), bought in MONSTERS like the others, kept in the wallet (`WAL.spider`, saved with the rest), picked in INVENTORY > MONSTERS, and the choice is saved.
- **The model (`SpiderLook`, all low-poly and faceted, mottled brown and tan skin with red patches, drawn in code):** a thin sinewy torso that twists as it goes down (a flat oval section that turns about one and a quarter times, three strands along it, a ridge of thorns down the back); **four very long, thick, angular legs** (a front pair and a back pair) that rise from the shoulders to a sharp peak far above them, run out and down in a bow and end in a long point at the floor (the legs are stretched or squashed so the points reach the ground whatever the height of the head: x0.4 to x1.6); a **cluster of thin arm-like limbs folded** at the top of the torso; a **small pointed head** hanging forward with a long beak and two fangs, **six small dark eyes in two clusters** (three each side, each with a dim red glint) and small horns. Idle motion: the legs twitch, the body sways, every few seconds the head snaps to one side and settles.
- **Your own arms** are the same hide: long, thin and angular with a spur at each elbow and two barbs along the forearm, and a plain thin hand (the same long fingers as the shy guy's). Other players see the same head, body, legs and arms (built the first time somebody plays it, 4 leg meshes + 5 others, so about 9 draw calls).
- **No ability:** the ability key does nothing for it (no rage, no cooldown), the bar says `NO ABILITY YET` and the key line says `monster: no ability yet`. Speed, arm length, throw, punch and gravity are the plain monster's.
- **How other players know:** a new pose flag, **bit 26** of slot 29 (`Monsters.spiderCode()` / `spiderOf()`); the code in the fraction of slot 32 stays the plain monster's 0 because that slot is full. **`server.js` changed:** the slot-29 limit in `validState` was 2^26-1 (26 bits) and would have thrown away the whole pose of a longlegs player, so it is now 2^27-1 (27 bits). `makeVote` is untouched and still identical in both files. **An old server cannot show the longlegs: the server and the game go to `main` together.**
- **The shop screen:** MONSTERS now sells four things, so the four rows are a little tighter (34 px apart, 30 tall) and the inventory's five monster rows tighter still (21 px apart, 19 tall); all are on the 305 px screen (checked).
- Changed: `protex.html`, `server.js`.
- Tests: new `pw_spider.js` 37 (the list and the name, 45 shards and nothing else bought, four and five rows on the screen, select and save, flags, own head and body with four legs and both arms changed, no ability and the bar text, no speed/arm/throw/punch/gravity change, another player sees it and the pose flag arrives, the legs scale to the floor, back to the plain monster / the shy guy / the fox hides it and puts the plain arms back, still owned after a reload, no page errors).
- Regression: `pw_bear` 25, `pw_title` 50, `pw_wornsafe` 10, `pw_poss` 22, `pw_posshead` 8, `pw_possbear` 22, `pw_hitbox` 8, `pw_bearfur` 7, `pw_bearfight` 26, `pw_limbs` 23, `pw_safety` 16, `pw_quest` 15, `pw_perm` 17, `pw_aionline` 24, `syn.js` 0 bad blocks. (`pw_admin` times out loading its sixth page on this machine now; it does exactly the same on the untouched v214, so it is the machine, not this change. `pw_title` had one flaky check in a long run and passed 50 of 50 on its own.) Not tried on a real headset.

## The spider monster is called THE SNAPPER (v216)
- **"It should be named the Snapper":** the spider monster added in v215 (called THE LONGLEGS there) is now **THE SNAPPER** everywhere the player can read it (the shop and the inventory list it by that name). Nothing else changed: same model, same 45 Core Shards, still no ability. Its internal id is still `spider` (that is what is saved in the wallet and in the browser, so nobody who already owns it loses it).
- Changed: `protex.html` (the name and the comments), `server.js` (one comment). Test: `pw_spider.js` 37 (now checks the name THE SNAPPER).

## The Snapper: bigger side arms, eyes on the skull (v217)
- **"Make the side arms bigger, and put the eyes further back, cuz they are floating":** the six eyes were placed about 3.5 cm in front of the skull, so they hung in the air. They are now computed from the skull's own surface (each eye sunk half into it, its red glint on the side that faces outwards), which moves them back on the head. A horn base that also stood in front of the skull was moved onto it.
- The four thin arm-like limbs folded on either side of the torso are now about twice as thick (radius 0.0085 to 0.017) and about twice as long, reach further out to the sides, and have a ball joint at the shoulder and at the elbow. (I took "side arms" to mean these; your own two arms are unchanged.)
- Changed: `protex.html` (`SpiderLook.fillHead`, `fillBody`). Test: `pw_spider.js` 37, `syn.js` 0 bad blocks.

## The Snapper's side arms hang on springs (v218)
- **"Soft animations for the side arms: when I jump they go down a LITTLE and smoothen out, when I land they go down. So add physics to arms":** the four folded side arms are now two-piece limbs (an upper piece hinged at the shoulder end, a lower piece hinged at the elbow) on springs. What drives them is how much the body's upward speed *grows* (smoothed over about 50 ms): a **jump** (pushed up) and a **landing** (stopped) both swing them down, a harder landing swings them further, **falling does nothing** (so they never float up), and a **teleport** (more than 1.5 m in one frame) is not taken for a landing. They settle back softly (the upper piece lightly under-damped, ratio 0.5, the lower piece softer and a moment later, like a whip), and there is a slow breathing sway all the time. A normal jump swings them about 9 degrees, a hard landing about 20 degrees; the limits are 34 degrees for the upper piece and 46 for the lower.
- It works the same on your own body and on the one other players see (it only looks at how the body moves up and down, so nothing is sent over the network). Cost: 8 small meshes instead of 1 for the side arms.
- Changed: `protex.html` (`SpiderLook.fillBody`, `sideArms`). Test: `pw_spider.js` 48 (new: standing still no droop; a jump 9 degrees; the lower piece peaks after the upper one; falling does not lift; a landing; settles in under 1.6 s; hard against soft; teleport ignored; angle limits; your own body and the other player's view of a real fall), `syn.js` 0 bad blocks.
