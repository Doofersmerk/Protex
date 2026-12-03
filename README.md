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
| `test_vote.js` | 23 checks for the voting hall (queue, 12 s map timer, 8 s mode timer, map and mode vote, 1 MONSTER needs 2, rounds); runs with `VOTE_SCALE=0.1` on its own port |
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
- **Alone (no room) or in the Claude preview** the page runs the same lift by itself exactly as before. If you leave a room (or lose the server for good) during a ride, the page finishes that ride by itself.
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

### Tearing a fox apart (monster only, gore)
While the monster **holds a fox** (see "Grabbing as the monster") it can tear the fox's limbs off. It is cartoon-fox horror-game gore: blood, flying parts, screams, nothing more.
**Blood off:** the **Blood** setting (the page's settings, or the BLOOD button in the headset panel) takes **all the blood out** of what you see while arms and heads **still come off**: the torn-off piece flies, bounces, rolls and can be picked up as before, and the stump, the raw flesh and splinter of bone at the tear, the sounds and the screams are the same. What goes: the spray of droplets, the splats on walls and floors, the pools under a body, the blood on your view, the red smears on stumps, on the torn-off pieces and on a fox's chest, and the little flesh chunks that bounce about. The dark red frame that closes in while you bleed out stays (it is a warning, not blood). Turning blood off wipes what is already on screen; turning it back on only affects what is torn after that. Each player has their own setting.
**Computer:** while you hold a fox, **Z** tears off its **left arm**, **X** its **right arm** and **V** its **head** (clicking no longer tears; while you hold a fox **X** tears instead of changing your form, **F** still changes form).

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
- The lift is off for the people in a round. When the round ends everybody is returned to the hall as a fox.
- **Online** the server runs the vote (`makeVote` in `server.js`, the same engine the page uses on its own when you play alone). Messages: client -> server `{t:'vote',k:'map'|'mode',v}` and `{t:'npcdone'}`; server -> client `vote` (snapshot: `ph, rem, q, v, mapWin, modeWin, can, round`), `round {map,mode,ids,mon,el}` and `roundend {why,who,map,mode,mon}`. **After updating you must redeploy the server** (`server.js` changed); alone/offline the page runs the same vote locally.
- Tests: `node test_vote.js` (server only, 23 checks).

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

## Not yet synced (ready to add)
Monsters, objectives and doors are not synced between players yet (the elevator is: the server runs it). Remote players are visual avatars only (they do not collide). The server's `room.phase` and event messages are the place to add them.
