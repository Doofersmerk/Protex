// Hollow Reality: every number that decides how the game plays, in one place.
export const DARK = [0, 6];             // hours of the clock on the wrist between which every light is out
export const START = 13;                // a new world begins at one in the afternoon
export const isDark = t => { const h = t % 86400 / 3600; return h >= DARK[0] && h < DARK[1]; };
export const CLOCK = 12;                // a minute on that clock takes five real seconds: a day is two hours, the dark half an hour. Hunger, thirst and batteries go by real time
export const VERSION = '1.8.0';
export const PX = 0.2;                 // metres per pixel of the floor plan
export const CH = 120;                 // pixels per chunk (24 m)
export const BL = 240;                 // pixels per block (2 x 2 chunks, 48 m): rooms are laid out a block at a time
export const CHM = CH * PX, BLM = BL * PX;
export const H = 2.7;                  // ceiling height
export const HEAD = 2.1;               // underside of a lintel
export const HALF = 1.04;              // top of a half-height wall
export const OPEN = 0, WALL = 1, LINTEL = 2, LOW = 3;       // what a pixel of the plan can be

export const BUILT = 4, REINF = 5, HALFB = 6, WINDOW = 7, LINB = 8;      // what players build: board wall, sheet metal wall, half wall, window, opening with a header
export const WOODW = 14, WOODH = 15, SILL = 0.9, WTOP = 2.0;
// where a pixel is solid, from the floor up
export const SOLID = [[], [[0, H]], [[HEAD, H]], [[0, HALF]], [[0, H]], [[0, H]], [[0, HALF]], [[0, SILL], [WTOP, H]], [[HEAD, H]], [[0, H]], [[HEAD, H]], [[0, SILL], [WTOP, H]], [[0, H]], [[HEAD, H]], [[0, H]], [[0, HALF]], [[0, 5.5]], [[0, .9], [2.0, 3.6], [4.7, 5.5]], [[0, .9], [2.0, 5.5]], [[0, 3.6], [4.7, 5.5]], [[HEAD, 5.5]], [[0, .98]]];       // 14, 15: walls of wood, drawn as things (c_ and w_ models), not as part of the walls; 9 to 11: the walls, doors and windows of a house in a hall; 12: a round column in the pools; 16 to 21: the outer walls of the houses in the hills (wall, windows on both floors, below, above, a door) and a picket fence; 13: the doorway of a hotel room, closed as far as light goes
export const COL = 12, DOORX = 13;

export const POOLB = 120, POOLZ = POOLB * BLM;      // from this block on it is Level 37
export const HOTB = -120, HOTZ = (HOTB + 1) * BLM, HTALL = 1.15, HOTH = H * HTALL;      // up to this block it is Level 5, and everything there is a little higher
export const ARCB = -190, ARCZ = ARCB * BLM, ARC = 64;      // before this block it is the ARCADE, a level without a number
export const HILB = 200, HILZ = HILB * BLM;      // from this block on it is Level 94: hills under an open sky
export const levelAt = z => z >= HILZ ? 94 : z >= POOLZ ? 37 : (z < ARCZ ? ARC : (z < HOTZ ? 5 : 0));

export const DIFF = {
  explorer: { name: 'Explorer', need: 0.6, recover: 1.5, loot: 1.5, harm: 0.6, guard: 96 },
  standard: { name: 'Standard', need: 1.0, recover: 1.0, loot: 1.0, harm: 1.0, guard: 144 },
  hardcore: { name: 'Hardcore', need: 1.25, recover: 0.6, loot: 0.65, harm: 1.5, guard: 192 }
};

// Needs run from 0 (none) to 100 (as bad as it gets). Rates are per in-game hour; one in-game hour is one real hour.
export const NEEDS = {
  timeScale: 1,                        // in-game seconds per real second (only the developer tools change it)
  hunger: 6.0, thirst: 8.5,            // noticeable (12) after about two hours of hunger, about 1.4 hours of thirst; dangerous (85) after 14 and 10 hours
  hungerStart: 4, thirstStart: 3,      // so the first pangs come after roughly an hour
  notice: 9, warn: 45, severe: 72, danger: 88,
  sprintThirst: 1.6, sprintHunger: 1.3,
  // how warm it is, in degrees Fahrenheit, from and to: the ARCADE is the warmest, from all its machines. water: what a pool takes off, wet: what wet clothes do, run: what running adds. From sweat on one sweats and is thirsty sooner
  air: { 0: [70, 73], 37: [64, 67], 5: [66, 69], 64: [74, 79], 94: [69, 77] }, water: 20, wet: 10, run: 12.5, sleep: 4, dries: 240, chilly: 59, shiver: 54, freeze: 47, sweat: 90, boil: 106,
  fatigue: 25, fatigueStart: 0,        // the sleep bar: full to empty in four hours (Standard)
  restRate: 28, sleepRate: 75,         // what an hour of rest and an hour of sleep give back (on a mattress; less on a couch, a chair, the floor)
  spent: 3.2,                          // sleep bar empty: stamina lost per real second
  sleepNeed: 0.55,                     // hunger and thirst run slower while asleep
  stamina: { sprint: 7.5, jump: 9, regen: 11, walkRegen: 7 },          // per real second
  healthHeal: 5, starve: 4, dehydrate: 7,                              // per hour
  condition: { up: 5, down: 6 },
  sanity: { alone: 0.9, dark: 7, tired: 2.2, calm: 5, company: 6, rest: 14 }
};

// adrenaline: per real second up and down, how long the syringe holds it at the top, how long until a second one is safe and what it costs before that, how long one is worn out afterwards. fast, breath, numb: at the most, how much faster one runs, how much less breath it takes, how much less a blow does
export const RUSH = { up: 34, down: 1.7, holds: 45, apart: 180, twice: 35, low: 60, fast: .18, breath: .5, numb: .25, warm: 3 };
export const PLAYER = { radius: 0.21, height: 1.65, walk: 1.75, sprint: 3.5, crouch: 0.85, gravity: 9.8, jump: 2.9, carry: 15, carryPack: 28 };

export const LOOT = {                  // how often a place that could hold something does
  container: 0.42, surface: 0.3, vending: 0.5,
  tiers: { common: 60, uncommon: 27, rare: 10.5, veryrare: 2.5 }
};

export const AUTOSAVE = 60;            // seconds
export const NET = { hz: 15, delay: 0.14, max: 8 };

export const PRESETS = {
  quest:  { name: 'Quest Optimized', scale: 0.9, view: 2, rd: 48, sd: 16, normal: 1, fovea: 1.0, aniso: 4, props: 26, probe: 1, tex: 1 },
  low:    { name: 'Low', scale: 0.8, view: 2, rd: 30, sd: 10, normal: 0, fovea: 1.0, aniso: 2, props: 18, probe: 0, tex: 0.5 },
  medium: { name: 'Medium', scale: 1.1, view: 2, rd: 48, sd: 22, normal: 1, fovea: 0.6, aniso: 8, props: 32, probe: 1, tex: 1 },
  high:   { name: 'High', scale: 1.3, view: 3, rd: 72, sd: 32, normal: 1, fovea: 0.0, aniso: 16, props: 45, probe: 1, tex: 1 }
};
