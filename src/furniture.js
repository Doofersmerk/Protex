// What stands in Level 0. w (x), h, d (z) in metres; the front looks to +z. Places where things can lie are given in the piece's own space.
export const F = {
  desk:     { w: 1.4, h: 0.75, d: 0.7, block: 1, top: [[-0.45, 0.752, 0.05], [0, 0.752, -0.1], [0.4, 0.752, 0.08]], drawers: { model: 'desk_drawer', at: [[0.45, 0.60, 0.33], [0.45, 0.42, 0.33], [0.45, 0.245, 0.33]], out: 0.36, in: [0, -0.055, -0.17] }, sound: 'drawer' },
  cabinet:  { w: 0.46, h: 1.32, d: 0.62, block: 1, top: [[0, 1.322, 0]], drawers: { model: 'cabinet_drawer', at: [[0, 1.143, 0.30], [0, 0.828, 0.30], [0, 0.513, 0.30], [0, 0.198, 0.30]], out: 0.46, in: [0, -0.115, -0.2] }, sound: 'drawer' },
  locker:   { w: 0.9, h: 1.86, d: 0.45, block: 1, top: [], doors: { model: 'locker_door', at: [[-0.445, 0.955, 0.225, 1], [0.445, 0.955, 0.225, -1]], max: 1.9 }, shelves: [[-0.2, 0.468, 0], [0.2, 0.468, 0.02], [-0.2, 0.888, 0.02], [0.2, 0.888, 0], [-0.18, 1.308, 0], [0.2, 1.308, 0], [0, 0.072, 0]], sound: 'locker' },
  shelf:    { w: 1.0, h: 1.8, d: 0.42, block: 1, shelves: [[-0.3, 0.525, 0], [0.05, 0.525, 0.03], [0.33, 0.525, 0], [-0.3, 0.945, 0], [0.1, 0.945, 0.04], [0.35, 0.945, 0], [-0.25, 1.365, 0], [0.2, 1.365, 0.02], [-0.2, 0.105, 0], [0.25, 0.105, 0]], openShelf: true },
  box:      { w: 0.46, h: 0.30, d: 0.34, block: 1, flaps: 'box_open', shelves: [[-0.11, 0.01, 0], [0.1, 0.01, 0.05], [0.08, 0.01, -0.07]], sound: 'box' },
  vending:  { w: 0.94, h: 1.82, d: 0.8, block: 1, vend: { slot: [0.385, 1.36, 0.395], keys: [0.33, 1.18, 0.39], tray: [-0.14, 0.27, 0.42] }, hum: 'fridge' },
  cooler:   { w: 0.31, h: 1.38, d: 0.31, block: 1, tap: { at: [-0.06, 0.78, 0.20], ml: 9500 }, extra: [['cooler_bottle', 0, 0.94, 0]] },
  fountain: { w: 0.42, h: 0.95, d: 0.34, block: 1, wall: 1, tap: { at: [0, 0.86, 0.35], jet: [0.03, 0.97, 0.12], ml: 12000 }, hum: 'fridge' },
  couch:    { w: 1.95, h: 0.8, d: 0.82, block: 1, low: 0.44, sit: [[-0.43, 0.46, 0.1], [0.43, 0.46, 0.1]], rest: 0.85, lie: [0, 0.46, 0.05] },
  mattress: { w: 0.92, h: 0.2, d: 1.9, low: 0.2, sit: [[0, 0.2, 0.5]], rest: 1, lie: [0, 0.2, 0] },
  chair:    { w: 0.46, h: 0.86, d: 0.5, block: 1, low: 0.52, sit: [[0, 0.52, 0.02]], rest: 0.6 },
  bin:      { w: 0.3, h: 0.33, d: 0.3, block: 1 }, sign: { w: 0.3, h: 0.62, d: 0.34, block: 1 }, phone: { w: 0.24, h: 0.13, d: 0.24, phone: 1 }, radio: { w: 0.44, h: 0.3, d: 0.13 },
  panel:    { w: 0.4, h: 0.6, d: 0.1, wall: 1, y: 1.45, breaker: 1, doors: { model: 'panel_door', at: [[-0.195, 0, 0.1, 1]], max: 2.1 } }, clock: { w: 0.3, h: 0.3, d: 0.05, wall: 1, y: 2.12 }, outlet: { w: 0.08, h: 0.12, d: 0.01, wall: 1, y: 0.36 }, vent: { w: 0.6, h: 0.3, d: 0.02, wall: 1, y: 2.42 },
  exit:     { w: 0.34, h: 0.24, d: 0.05, y: 2.695 }, tile_bad: { w: 0.6, h: 0.03, d: 0.6 }, papers: { w: 0.5, h: 0.02, d: 0.5 }, wires: { w: 0.1, h: 0.8, d: 0.1, y: 2.75 },
  door:     { w: 1.0, h: 2.1, d: 0.24, y: 0, swing: 1 }
};
