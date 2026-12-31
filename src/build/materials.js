// Salvage: what is inside the walls. Everything about quantities is here; a wall's contents come from its place and the world's seed, so they never change and are never given twice.
import { rand, hash } from '../rng.js'; import { PX, H } from '../config.js';
export const SALVAGE = {                                                          // entries for ITEMS
  drywall:  { name: 'Drywall', kg: 0.5, stack: 20, raw: 1, eat: { hunger: 4, bites: 4, thirst: -5 }, text: 'A broken piece of gypsum board, still yellow on one side. You could bite into it. More than two would kill you.' },
  stud:     { name: 'Wooden stud', kg: 0.9, stack: 12, raw: 1, tool: 'bash', text: 'Pine, dry as paper. Older than the wallpaper.' },
  scrap:    { name: 'Scrap metal', kg: 0.35, stack: 30, raw: 1, tool: 'bash', text: 'Brackets, a junction box, a piece of track.' },
  wire:     { name: 'Wire', kg: 0.12, stack: 30, raw: 1, text: 'Copper, cloth-covered. Dead, as far as you can tell.' },
  insul:    { name: 'Insulation', kg: 0.1, stack: 24, raw: 1, text: 'It itches. It is also the softest thing in here.' },
  nails:    { name: 'Nails', kg: 0.05, stack: 100, raw: 1, text: 'A handful, some straight.' },
  concrete: { name: 'Concrete', kg: 0.8, stack: 12, raw: 1, tool: 'bash', text: 'From inside a pillar.' },
  fabricr:  { name: 'Cloth', kg: 0.15, stack: 24, raw: 1, text: 'Cut from a couch or a mattress.' },
  tile:     { name: 'Tile', kg: 0.25, stack: 50, raw: 1, text: 'Glazed, cream, twenty centimetres. Still a little warm.' },
  hammer:   { name: 'Hammer', kg: 0.6, stack: 1, tier: 'rare', tool: 'hammer', text: 'Goes through a wall better than you do.' },
  crowbar:  { name: 'Crowbar', kg: 1.1, stack: 1, tier: 'veryrare', tool: 'hammer', text: 'Takes a wall apart.' }
};
export const RAW = ['drywall', 'stud', 'scrap', 'wire', 'insul', 'nails', 'concrete', 'fabricr', 'tile'];
// a wall is dealt with in panels: one side of it, 0.8 m wide, floor to ceiling. Mask: 2.5 cm per point
export const PW = 4, PWm = PW * PX, MW = 32, MH = 108, TEX = 0.025, TILE = 34, TILEH = 110;
export const HIT = { fist: { r: .072, k: .46 }, bash: { r: .098, k: .70 }, hammer: { r: .135, k: 1.1 }, rip: { r: .19, k: 1.8 }, weak: 1.7, speed: 1.35, open: .62, thick: .0127 };
export const SORE = { drywall: 1.15, stud: 5, concrete: 7.5, red: 22, bleed: 45, worst: 88, heal: 26 };      // per blow; healing per hour
const NX = [0, 1, 0, -1], NZ = [1, 0, -1, 0];
// panel key: n (which way the side looks), line (global pixel of the wall's surface row), a (global index along, in panels)
export const pkey = (n, line, a) => n + ':' + line + ':' + a;
export const punkey = k => k.split(':').map(Number);
export function inside(seed, n, line, a, thick) {                                   // the things in the cavity behind this panel. The same for both sides of a thin wall: it is one cavity
  const v = n % 2, r = rand(seed, line * 2 + v, a, 7001), L = []; if (thick) { const c = r.int(1, 2); for (let i = 0; i < c; i++) L.push({ k: r.chance(.72) ? 'concrete' : 'scrap', x: r() * .7 + .05, y: .3 + r() * 2 }); return L; }
  for (let i = 0; i < 2; i++) L.push({ k: 'stud', x: .1 + i * .4, y: 1.35, col: i, full: 1 }); const kind = r(); if (kind < .55) { const m = r.int(1, 2); for (let i = 0; i < m; i++) L.push({ k: 'insul', x: .3 + (r.chance(.5) ? .4 : 0), y: .45 + r() * 1.7 }); }
  if (r.chance(.34)) L.push({ k: 'wire', x: .3 + (r.chance(.5) ? .4 : 0), y: 1.0 + r() * .9 }); if (r.chance(.30)) L.push({ k: 'scrap', x: .22 + r() * .4, y: .35 + r() * 1.4 }); return L.map(q => ({ ...q, x: Math.min(.76, q.x) }));
}
export function sheet(seed, n, line, a) { const r = rand(seed, line * 4 + n, a, 7002); return { drywall: r.int(2, 4), nails: r.int(1, 3) }; }        // what the board itself gives when it is broken up
export const salt = (...a) => hash(...a) / 4294967296;
