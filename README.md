# Hollow Reality

A Backrooms survival game for Meta Quest, in the browser (WebXR, three.js). Level 0 only, endless, built so that more can follow.

- `src/` the game, `src/config.js` every balancing number, `src/items.js` things to carry, `src/furniture.js` what stands in rooms
- `src/world/` plan (`gen.js`), placement (`furnish.js`), baked light and walls (`bake.js`), streaming (`stream.js`)
- `public/` what the browser gets. `npm run build` writes `game.js` and `worker.js` there; they are committed, so the server only runs `npm start`
- `server.js`, `server/` the server (no dependencies)
- `tools/` makes textures, labels, models (Blender as a Python module), sounds, music and letters. Nothing is downloaded
- `tests/` `node tests/gen.test.mjs`, `loot`, `survival`, `items`
- `server/social.js`, `server/ws.js` people, friends, invitations, open worlds and the wire between players. Worlds live in the headset of their host; the server only passes messages on. Friend lists are kept by the headsets too, so a server without a lasting disk loses nothing (set `DATA_DIR` where there is one)
- `server/smp.js`, `src/server/realm.js` the SMP: one big world that lives on the server, always open, up to 60 players. It is kept in `DATA_DIR/smp` (on Render: add a disk at `/var/data`, or the world starts over with every update. Without a disk `HANDOVER_KEY`, a secret of 24 signs or more, lets the new server fetch it from the old one: `server/handover.js`; that does not help when the machine dies by itself). `SMP_OWNER` is the four digit number of its owner.
- `src/archive.js`, `src/track.js`, `src/ui/index.js` the Index: a file for every level and creature (what is written there has to be true in the game), what one person has found, and the folder that shows it. A new level or creature needs an entry in `archive.js` and its pictures `public/tex/idx_*`.
- `src/tall.js` everybody is equally tall: the real height of the headset is measured and the view raised or lowered to 1.62 m.
- `src/cams.js` cameras on walls and the monitors that show them: a second small world is loaded round the camera and painted into a picture a few times a second. Models: `tools/make_cams.py`.
- `src/build/wood.js` the eight woods in the walls: which region has which, their colours, and what is sawn out of them
- `src/net/` the same from the headset's side: `link.js` sign-in and friends, `net.js` hosting and joining, `people.js` the bodies of the others, `voice.js` voices
- `legacy/` the earlier multiplayer server and its tests, kept as it was

Branches: `test` is the test site, `main` is the real one.

`/?dev` opens the page without a headset, for tests.

Hands: `generic-hand` from WebXR Input Profiles (MIT). Fonts: SIL Open Font Licence. three.js: MIT.
