// The Index: a file for every level and every creature there is, and what one person has found out so far. Only data and sums here; src/track.js watches the game, src/ui/index.js shows it.
// A new level or creature needs an entry here and, if its file should grow, the keys in notes. Everything that is said about it has to be true in the game.
import { ARC } from './config.js';
const OUT = 'From midnight to six there is no power.';
export const LEVELS = [
  { id: '0', no: 'HS-0000', n: 'Level 0', t: 'The Lobby', pic: 'idx_0', risk: 3, risks: 'Worse at night', ents: ['dimmer', 'gaunt'], text: [
    ['Description', ['Empty office rooms that nobody ever moved into, one after another, without an end. This is where everybody arrives. Most never learn that there is anything else.']],
    ['Environment', ['Yellow wallpaper, a damp carpet, ceiling boards, and square lamps that hum all day. Now and then a hall with a ceiling far up.', 'Furniture is rare. A desk, a locker, a water cooler, a machine with a few snacks left. Somewhere there is a steel door with five empty slots.']],
    ['Known dangers', ['- ' + OUT + ' Every lamp goes out at once.', '- Thirst comes first, then hunger. There is very little to eat.', '- Darkness and being alone wear the mind down.', '- Do not eat the walls. Two pieces of drywall stay down. The third one kills.']],
    ['Survival', ['- Have a light in your bag before midnight.', '- If you collapse, you wake up where you last rested. Rest near your things.', '- Mark the walls with chalk. Everything here looks alike.', '- Torn places in the wall lead to other levels. In the room with the steel door, four of them never close.']]] },
  { id: '37', no: 'HS-0037', n: 'Level 37', t: 'The Poolrooms', pic: 'idx_37', risk: 1, risks: 'Calm, so far', ents: [], text: [
    ['Description', ['White tiles, warm water, and daylight from a sky that is not there. One pool opens into the next. People who come here stop hurrying.']],
    ['Environment', ['Tiled halls with arches and round columns. Skylights with clouds that move. Slides, floats, and basins deep enough to stand up in.', 'The water is always the same temperature as you are.']],
    ['Known dangers', ['- Under water you can only see a few steps.', '- ' + OUT + ' The sky goes dark too.', '- Every hall looks like the last one.', '- Food is as rare as anywhere else.']],
    ['Survival', ['- The yellow doors under EXIT signs lead back to Level 0. You can hear the old hum behind them from far away.', '- Swimming goggles make the water clear.', '- You do not run out of breath down there.', '- Look at the bottom of the deep basins. A brass wheel lies in some of them. The steel door needs it.']]] },
  { id: '5', no: 'HS-0005', n: 'Level 5', t: 'The Hotel', pic: 'idx_5', risk: 2, risks: 'No guests seen', ents: [], text: [
    ['Description', ['A grand hotel that is ready for guests and has none. The chandeliers are lit, a waltz is playing, the desk is empty. The elevators work.']],
    ['Environment', ['A lobby with red marble columns and a patterned floor. Above it, long hallways with numbered doors, eight floors in all, and suites at the top.', 'The ceilings are a little higher than they should be.']],
    ['Known dangers', ['- ' + OUT + ' The hallways go black.', '- Champagne and beer. The floor leans, your hands come late, and you drop things.', '- Steps on the floor above, a door, the bell of an elevator. Nobody was ever found there.']],
    ['Survival', ['- Room keys have a number. Floors 7 and 8 need the gold key.', '- A real bed is the best sleep you can get.', '- The master key for the steel door is in a suite on the top floor.', '- Hallways under a red EXIT sign lead back to Level 0.']]] },
  { id: String(ARC), no: 'HS-3999', n: 'Level 3999', t: 'The ARCADE', pic: 'idx_64', risk: 2, risks: 'Easy to get lost', ents: [], text: [
    ['Description', ['An arcade as big as a town. Thousands of games are running and nobody is playing. It smells of carpet and old pizza.']],
    ['Environment', ['Dark halls lit by screens and neon. Between them closed shops, a food court, a cinema, and a counter where prizes were handed out.', 'The music comes from a few halls away. It always does.']],
    ['Known dangers', ['- ' + OUT + ' Then it is the darkest place of all.', '- The halls are large and the games are loud. It is easy to lose the way back.', '- The change machines give a few quarters a day and no more.']],
    ['Survival', ['- Hallways under a red EXIT sign lead back to Level 0.', '- Look on the tables of the food court. Sometimes there is something left.', '- Win three different games and a machine gives you a golden token. The steel door needs it.']]] },
  { id: '94', no: 'HS-0094', n: 'Level 94', t: 'The Hills', pic: 'idx_94', risk: 4, risks: 'Do not be outside at night', ents: ['watcher'], text: [
    ['Description', ['Green hills, a road that winds between them, and houses with white fences. The lawns are mown. There is no mower, and nobody has ever moved in.', 'It is the only level with a real day in it. The sun goes down at eight.']],
    ['Environment', ['Every house has the same rooms: a kitchen, a living room, a cupboard under the stairs, a bedroom. Beds, plates, curtains. Behind some windows there is light.', 'Water towers, power lines, mailboxes without a name. The air is warm by day and cold at night.']],
    ['Known dangers', ['- From eight in the evening to six one of the houses is not a house.', '- Houses change when nobody looks. A chair, a picture, a window. Some have lost their stairs.', '- The cupboard under the stairs does not always lead back into the same kitchen.', '- From far away every hill looks like the one before.']],
    ['Survival', ['- The red EXIT doors that stand by themselves beside the road lead back to Level 0.', '- Be indoors at night. Stay away from the windows.', '- Count the houses on the hill. Count them again.', '- Somewhere there is a house with the number 94. Upstairs beside the bed lies a brass doorknob. The steel door needs it.']]] }
];
export const ENTITIES = [
  { id: 'dimmer', no: 'HS-E01', n: 'The Dimmer', t: 'It comes at night', pic: 'idx_dimmer', shape: 'idx_dimmer_s', risk: 4, risks: 'Hunts people', where: ['0'], text: [
    ['Appearance', ['It is made of the place itself. Four long legs of rolled carpet that end in hands. A body of soaked ceiling board with ribs in it, and torn wallpaper hanging down on both sides.', 'The head is a ceiling lamp that somebody tore out. One of its two tubes still burns. Broken pieces stand round the edge like teeth, and something behind them chews.', 'It is more than two metres long.']],
    ['Habitat', ['Level 0 only. Between midnight and six, in about one night out of three.']],
    ['Behavior', ['@hunt', '@eat', '@leave']], ['Abilities', ['@hit', '@mind']], ['Movement', ['@move']], ['Weaknesses', ['@flash', '@scent', '@shot']]],
    notes: {
      hunt: ['Light and noise bring it. It comes when you carry a burning light or run. It calls once, and then it hunts. Crouch and keep still in the dark, and it walks past.', 'See it hunt.'],
      eat: ['It eats light. Anything that burns on the floor is worth more to it than you are. After the second one it goes away.', 'Leave something burning on the floor.'],
      leave: ['It never stays longer than nine minutes, and it is always gone by six.', 'Last until it goes.'],
      hit: ['One strike takes a third of your health. It also knocks the light out of your hand.', 'Nobody has filed this on purpose.'],
      mind: ['Being near it wears your mind down. Closer than six metres it goes a lot faster.', 'Stay close to it. Or do not.'],
      move: ['When it wanders it is half as fast as you walk. When it hunts it is faster than you walk, but slower than you run. You can hear every foot.', 'Watch it move for longer.'],
      flash: ['The flash of a camera blinds it for about four seconds. So does a foam dart.', 'It has only one eye, if that is an eye.'],
      scent: ['Perfume from the hotel hides you from it for a little over a minute.', 'It sniffs. What does it smell?'],
      shot: ['Bullets hurt it. Three in the lamp or six in the body and it falls, gets up and leaves for the night. It does not die, and it hears every shot.', 'It flinches from foam. What about something harder?']
    } },
  { id: 'gaunt', no: 'HS-E02', n: 'The Gaunt', t: 'It was a man', pic: 'idx_gaunt', shape: 'idx_gaunt_s', risk: 5, risks: 'Kills people', where: ['0'], text: [
    ['Appearance', ['Two metres thirty of skin, bone and raw meat. Half of the skin is gone and the rest hangs off it. The eyes are white and nothing in them moves.', 'It still wears the trousers it came in. Nobody has been able to say whose they were.']],
    ['Habitat', ['Level 0 only. Between seven in the morning and late evening, in a little less than half of all days. It stays about seven minutes.']],
    ['Behavior', ['@track', '@hunt', '@leave']], ['Abilities', ['@door', '@throw', '@kill']], ['Movement', ['@move', '@crawl']], ['Weaknesses', ['@quiet', '@flash', '@shot']]],
    notes: {
      track: ['It follows footsteps. Running is heard twenty metres off, walking eleven. It goes from one step to the next until it finds who made them.', 'Let it hear you walk.'],
      hunt: ['When it sees you, or you are too close, it screams and runs.', 'See it hunt.'],
      leave: ['It goes away after about seven minutes.', 'Last until it goes.'],
      door: ['A shut door holds it for two blows.', 'Shut a door behind you.'],
      throw: ['It throws what it finds: chairs, bins, signs, anything that lies about. A chair takes a fifth of your health. It throws at where you are going, so turn.', 'Keep your distance, near a chair.'],
      kill: ['It pulls you in, puts a hand into you, lifts you up and throws you away. Nobody has lived through all of it. A shot or the flash of a camera in the first two seconds makes it let go.', 'Nobody has filed this on purpose.'],
      move: ['When it runs it is a little slower than you running. It does not get tired. You do.', 'Watch it move for longer.'],
      crawl: ['It climbs over what is lower than your chest and goes through windows on all fours. A half wall does not stop it.', 'Put something between you and it.'],
      quiet: ['Whoever goes slowly or crouches makes no sound that it hears. Perfume and slippers help.', 'Be near it and do not let it hear you.'],
      flash: ['The flash of a camera or a foam dart stops it for about three seconds.', 'Its eyes are always open.'],
      shot: ['Bullets hurt it. When it has had enough it falls, gets up, and leaves. It does not die.', 'It can bleed.']
    } },
  { id: 'watcher', no: 'HS-E03', n: 'The Neighborhood Watcher', t: 'It was there before, was it not?', pic: 'idx_watcher', shape: 'idx_watcher_s', risk: 4, risks: 'Hunts people outdoors', where: ['94'], text: [
    ['Appearance', ['Six metres of what houses are built from. Beams for arms and legs, pickets for fingers, the posts of a railing for a neck. In its chest hangs a lamp that is always on.', 'The face is the front of a small house: two crooked windows, shutters that open and close, and a red door where a mouth would be.']],
    ['Habitat', ['Level 94 only, every night from eight in the evening to six. By day nobody has ever seen it.']],
    ['Behavior', ['@still', '@window', '@hunt', '@leave']], ['Abilities', ['@pose', '@turn', '@hit']], ['Movement', ['@move']], ['Weaknesses', ['@safe', '@noise', '@shot']]],
    notes: {
      still: ['While you look at it, it does not move at all. When you look away it comes closer. It always knows when nobody is looking.', 'Look at it for a while. Then look again.'],
      window: ['It goes round a house you are in and looks in through the windows, upstairs too. If you look back for too long it beats on the wall.', 'Go indoors when it is near.'],
      hunt: ['Closer than about eight metres it does not pretend any more. The red door opens, every shutter shakes, and it runs. It is a little slower than you running.', 'See it hunt.'],
      leave: ['It goes away for a minute or two and comes back. At six it is gone.', 'Last until it goes.'],
      pose: ['It kneels on a hill, folds its arms and legs in, and lights its windows. From far away it is one more house. When you come close the light goes out.', 'Count the houses on the hill.'],
      turn: ['Where it has been, houses are not quite right any more.', 'Go into a house twice.'],
      hit: ['One blow takes a quarter of your health. Then it lets you go and watches what you do.', 'Nobody has filed this on purpose.'],
      move: ['Long slow steps. It steps over fences. You hear the wood before you hear the feet.', 'Watch it walk. It is not easy.'],
      safe: ['It does not fit through a door. Indoors it can only look at you.', 'Run from it, and get inside.'],
      noise: ['It goes to see what made a noise. A ball against a wall is enough.', 'Throw something.'],
      shot: ['Bullets splinter it. After enough of them it falls apart at the knees, gets up, and stays away for the night. Until then a shot only makes it angry.', 'It is made of wood.']
    } }
];
export const RISK = 5, all = k => k === 'e' ? ENTITIES : LEVELS, entry = (k, id) => all(k).find(q => q.id === id);
export const blank = () => ({ l: {}, e: {} });
const num = v => typeof v === 'number' && isFinite(v) && v > 0 ? v : 0, obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
// two records of the same person become one: nothing that was found is ever lost
export function join(a, b) {
  for (const k of ['l', 'e']) { a[k] = obj(a[k]); const B = obj(obj(b)[k]); for (const id of Object.keys(B)) { const q = obj(B[id]); if (!num(q.at)) continue; const p = a[k][id] || (a[k][id] = { at: q.at, n: 0 }); p.at = Math.min(num(p.at) || q.at, q.at); p.n = Math.max(num(p.n), num(q.n)); if (k === 'e') { p.k = obj(p.k); const K = obj(q.k); for (const x of Object.keys(K)) if (num(K[x])) p.k[x] = Math.min(num(p.k[x]) || K[x], K[x]); } } } return a;
}
// worlds from before there was an Index: where somebody has been is in the list of things he has done. Creatures were not written down, so they stay closed
export function before(a, body, when) { const M = obj(obj(body).miles), L = { pools: '37', hotel: '5', arcade: String(ARC) }, b = blank(), at = num(when) || 1; if (num(obj(body).t)) b.l['0'] = { at, n: 1 }; for (const m in L) if (m in M) b.l[L[m]] = { at, n: 1 }; for (const id in b.l) if (a.l[id]) delete b.l[id]; return join(a, b); }
// a visit or a meeting; says whether it was the first
export function found(a, k, id, at) { if (!entry(k, id)) return false; const p = a[k][id]; if (p) { p.n = num(p.n) + 1; return false; } a[k][id] = { at, n: 1, ...(k === 'e' ? { k: {} } : {}) }; return true; }
// something new about a creature one has already seen
export function noted(a, id, key, at) { const e = entry('e', id), p = a.e[id]; if (!e || !p || !e.notes[key]) return false; p.k = obj(p.k); if (p.k[key]) return false; p.k[key] = at; return true; }
export const known = (a, id) => { const e = entry('e', id), p = a.e[id]; return [e && p ? Object.keys(e.notes).filter(k => obj(p.k)[k]).length : 0, e ? Object.keys(e.notes).length : 0]; };
export function progress(a) { const l = LEVELS.filter(q => a.l[q.id]).length, e = ENTITIES.filter(q => a.e[q.id]).length; let s = l; for (const q of ENTITIES) if (a.e[q.id]) { const [n, m] = known(a, q.id); s += (1 + n) / (1 + m); } return { l, e, L: LEVELS.length, E: ENTITIES.length, pct: Math.floor(s / (LEVELS.length + ENTITIES.length) * 100 + 1e-6) }; }
export const recent = (a, k, n = 3) => all(k).filter(q => a[k][q.id]).sort((p, q) => a[k][q.id].at - a[k][p.id].at).slice(0, n);
