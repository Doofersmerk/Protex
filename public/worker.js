(() => {
  // src/config.js
  var PX = 0.2;
  var CH = 120;
  var BL = 240;
  var CHM = CH * PX;
  var BLM = BL * PX;
  var H = 2.7;
  var HEAD = 2.1;
  var HALF = 1.04;
  var OPEN = 0;
  var WALL = 1;
  var LINTEL = 2;
  var LOW = 3;
  var BUILT = 4;
  var REINF = 5;
  var HALFB = 6;
  var WINDOW = 7;
  var LINB = 8;
  var WOODW = 14;
  var SILL = 0.9;
  var WTOP = 2;
  var SOLID = [[], [[0, H]], [[HEAD, H]], [[0, HALF]], [[0, H]], [[0, H]], [[0, HALF]], [[0, SILL], [WTOP, H]], [[HEAD, H]], [[0, H]], [[HEAD, H]], [[0, SILL], [WTOP, H]], [[0, H]], [[HEAD, H]], [[0, H]], [[0, HALF]], [[0, 5.5]], [[0, 0.9], [2, 3.6], [4.7, 5.5]], [[0, 0.9], [2, 5.5]], [[0, 3.6], [4.7, 5.5]], [[HEAD, 5.5]], [[0, 0.98]]];
  var COL = 12;
  var DOORX = 13;
  var POOLB = 120;
  var POOLZ = POOLB * BLM;
  var HOTB = -120;
  var HOTZ = (HOTB + 1) * BLM;
  var HTALL = 1.15;
  var HOTH = H * HTALL;
  var ARCB = -190;
  var ARCZ = ARCB * BLM;
  var ARC = 64;
  var HILB = 200;
  var HILZ = HILB * BLM;
  var levelAt = (z) => z >= HILZ ? 94 : z >= POOLZ ? 37 : z < ARCZ ? ARC : z < HOTZ ? 5 : 0;
  var DIFF = {
    explorer: { name: "Explorer", need: 0.6, recover: 1.5, loot: 1.5, harm: 0.6, guard: 96 },
    standard: { name: "Standard", need: 1, recover: 1, loot: 1, harm: 1, guard: 144 },
    hardcore: { name: "Hardcore", need: 1.25, recover: 0.6, loot: 0.65, harm: 1.5, guard: 192 }
  };
  var LOOT = {
    // how often a place that could hold something does
    container: 0.42,
    surface: 0.3,
    vending: 0.5,
    tiers: { common: 60, uncommon: 27, rare: 10.5, veryrare: 2.5 }
  };

  // src/rng.js
  function hash(a, b, c, d) {
    let h = (a | 0) ^ 2654435769;
    h = Math.imul(h ^ h >>> 16, 2246822507);
    h ^= Math.imul((b | 0) + 668265263, 3266489909);
    h = Math.imul(h ^ h >>> 13, 2654435761);
    h ^= Math.imul((c | 0) + 374761393, 2246822519);
    h = Math.imul(h ^ h >>> 15, 3266489917);
    h ^= Math.imul((d | 0) + 625341585, 668265263);
    h = Math.imul(h ^ h >>> 13, 374761393);
    return (h ^ h >>> 16) >>> 0;
  }
  function rand(a, b, c, d) {
    let s = hash(a, b, c, d);
    const f = function() {
      s = s + 1831565813 | 0;
      let t = Math.imul(s ^ s >>> 15, 1 | s);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
    f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1));
    f.pick = (l) => l[Math.floor(f() * l.length)];
    f.chance = (p) => f() < p;
    return f;
  }
  var sm = (t) => t * t * (3 - 2 * t);
  function vnoise(seed, x, y) {
    const i = Math.floor(x), j = Math.floor(y), u = sm(x - i), v = sm(y - j), g = (a, b) => hash(seed, a, b, 77) / 4294967296;
    return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v;
  }
  function weighted(r, table) {
    let t = 0;
    for (const k in table) t += table[k];
    let v = r() * t;
    for (const k in table) if ((v -= table[k]) < 0) return k;
    return Object.keys(table)[0];
  }

  // src/build/wood.js
  var WOODS = [
    { id: "oak", name: "Oak", c: [[196, 154, 100], [138, 98, 56]], k: [0.9, 0.5, 0.5, 0], say: "Light brown, straight grain. Older than the wallpaper." },
    { id: "spruce", name: "Spruce", c: [[124, 84, 52], [78, 48, 30]], k: [1, 0.5, 0.9, 0], say: "Dark brown with a little red in it, and knots." },
    { id: "birch", name: "Birch", c: [[226, 208, 170], [200, 174, 130]], k: [0.55, 0.35, 0, 1], say: "Pale as cream, with short dark dashes." },
    { id: "darkoak", name: "Dark oak", c: [[78, 52, 30], [42, 27, 15]], k: [0.9, 0.6, 0.3, 0], say: "Nearly black. Heavy for its size." },
    { id: "jungle", name: "Jungle", c: [[182, 124, 84], [138, 86, 54]], k: [0.7, 0.7, 0.3, 0], say: "Warm orange-brown. It smells of rain." },
    { id: "acacia", name: "Acacia", c: [[196, 104, 50], [146, 70, 32]], k: [0.9, 0.45, 0.3, 0], say: "Orange, all the way through." },
    { id: "cherry", name: "Cherry", c: [[228, 178, 166], [194, 134, 126]], k: [0.7, 0.4, 0.25, 0], say: "Soft pink. Somebody put this inside a wall." },
    { id: "mangrove", name: "Mangrove", c: [[126, 50, 40], [82, 28, 24]], k: [0.8, 0.6, 0.35, 0], say: "Deep red-brown. It has stood in water." }
  ];
  var WBASE = ["stud", "plank", "wbeam", "wpanel", "wdeco", "batten"];
  var isW = new Set(WBASE);
  var kindOf = (b, w) => w > 0 && w < 8 && isW.has(b) ? b + "_" + WOODS[w].id : b;
  var ALIAS = new Map(WBASE.flatMap((b) => WOODS.map((_, w) => [kindOf(b, w), { b, w }])));
  var WHAT = {
    stud: { n: "stud", kg: 0.9, stack: 12, tool: "bash", t: "Out of a wall. A saw bench makes planks of it." },
    plank: { n: "planks", kg: 0.45, stack: 24, tool: "bash", t: "Sawn and ready. For walls, floors and roofs." },
    wbeam: { n: "beam", kg: 1.8, stack: 8, tool: "bash", t: "Squared off. For what has to hold something up." },
    wpanel: { n: "panel", kg: 0.8, stack: 16, t: "Planks joined edge to edge." },
    wdeco: { n: "carved panel", kg: 0.9, stack: 12, t: "A frame and a rosette. For a wall one wants to look at." },
    batten: { n: "battens", kg: 0.2, stack: 30, tool: "bash", t: "Thin strips, tied together." }
  };
  var entry = (b, w) => ({ name: WOODS[w].name + " " + WHAT[b].n, kg: WHAT[b].kg, stack: WHAT[b].stack, raw: 1, ...WHAT[b].tool ? { tool: WHAT[b].tool } : {}, text: WOODS[w].say + " " + WHAT[b].t });
  var OAKSTUD = entry("stud", 0);
  var WOODITEMS = Object.fromEntries(WBASE.flatMap((b) => WOODS.map((_, w) => [kindOf(b, w), entry(b, w)])).filter(([k]) => k !== "stud"));

  // src/build/materials.js
  var SALVAGE = {
    // entries for ITEMS
    drywall: { name: "Drywall", kg: 0.5, stack: 20, raw: 1, eat: { hunger: 4, bites: 4, thirst: -5 }, text: "A broken piece of gypsum board, still yellow on one side. You could bite into it. More than two would kill you." },
    stud: OAKSTUD,
    scrap: { name: "Scrap metal", kg: 0.35, stack: 30, raw: 1, tool: "bash", text: "Brackets, a junction box, a piece of track." },
    wire: { name: "Wire", kg: 0.12, stack: 30, raw: 1, text: "Copper, cloth-covered. Dead, as far as you can tell." },
    insul: { name: "Insulation", kg: 0.1, stack: 24, raw: 1, text: "It itches. It is also the softest thing in here." },
    nails: { name: "Nails", kg: 0.05, stack: 100, raw: 1, text: "A handful, some straight." },
    concrete: { name: "Concrete", kg: 0.8, stack: 12, raw: 1, tool: "bash", text: "From inside a pillar." },
    fabricr: { name: "Cloth", kg: 0.15, stack: 24, raw: 1, text: "Cut from a couch or a mattress." },
    tile: { name: "Tile", kg: 0.25, stack: 50, raw: 1, text: "Glazed, cream, twenty centimetres. Still a little warm." },
    hammer: { name: "Hammer", kg: 0.6, stack: 1, tier: "rare", tool: "hammer", text: "Goes through a wall better than you do." },
    crowbar: { name: "Crowbar", kg: 1.1, stack: 1, tier: "veryrare", tool: "hammer", text: "Takes a wall apart." }
  };
  var RAW = ["drywall", "stud", "scrap", "wire", "insul", "nails", "concrete", "fabricr", "tile", ...Object.keys(WOODITEMS)];
  var PW = 4;
  var PWm = PW * PX;

  // src/items.js
  var ITEMS = {
    ...SALVAGE,
    bar: { name: "Oat bar", kg: 0.06, stack: 10, tier: "common", eat: { hunger: 13, bites: 3, thirst: -1 }, text: "Oats and molasses. The date on the wrapper has rubbed off." },
    crackers: { name: "Soda crackers", kg: 0.45, stack: 4, tier: "uncommon", eat: { hunger: 34, bites: 12, thirst: -7 }, text: "Four stacks in waxed paper. Dry, filling, makes you thirsty." },
    can_beans: { name: "Baked beans", kg: 0.48, stack: 4, tier: "uncommon", eat: { hunger: 30, bites: 6, thirst: 3 }, open: true, text: "Pull ring. Cold beans are still beans." },
    can_peaches: { name: "Sliced peaches", kg: 0.48, stack: 4, tier: "uncommon", eat: { hunger: 21, bites: 6, thirst: 11 }, open: true, text: "In light syrup. The syrup counts as a drink." },
    can_soup: { name: "Vegetable soup", kg: 0.46, stack: 4, tier: "uncommon", eat: { hunger: 23, bites: 6, thirst: 13 }, open: true, text: "Ready to eat, it says. It does not say when." },
    ration: { name: "Unmarked ration", kg: 0.38, stack: 4, tier: "rare", eat: { hunger: 46, bites: 6, thirst: 0, sanity: -4 }, open: true, text: "A plain tin, five zeros. It tastes like something you ate as a child." },
    fruit: { name: "Dried fruit", kg: 0.17, stack: 6, tier: "common", eat: { hunger: 20, bites: 6, thirst: -3 }, text: "Apricots and raisins, a little hard." },
    cookies: { name: "Butter cookies", kg: 0.25, stack: 6, tier: "common", eat: { hunger: 22, bites: 9, thirst: -4, sanity: 3 }, text: "Nana Dell never existed. The cookies are good." },
    crisps: { name: "Corn crisps", kg: 0.05, stack: 8, tier: "common", eat: { hunger: 9, bites: 5, thirst: -4 }, text: "Mostly salt and air." },
    apple: { name: "Apple", kg: 0.17, stack: 6, tier: "veryrare", eat: { hunger: 11, bites: 5, thirst: 7, sanity: 8 }, spoils: 72, text: "Fresh. There is no tree within any distance you can imagine." },
    water: { name: "Bottled water", kg: 0.52, stack: 4, tier: "common", drink: { ml: 500, thirst: 34, sips: 8 }, refill: true, text: "Half a litre. The seal is unbroken." },
    almond: { name: "Almond water", kg: 0.42, stack: 4, tier: "rare", drink: { ml: 355, thirst: 30, sips: 6, sanity: 9, hunger: 4 }, text: "Sweet, faintly of vanilla. It calms you down and nobody knows why." },
    jug: { name: "Water jug", kg: 4, stack: 1, tier: "rare", drink: { ml: 3780, thirst: 257, sips: 60 }, refill: true, text: "A gallon. Heavy enough that you have to decide." },
    syringe: { name: "Adrenaline syringe", kg: 0.05, stack: 1, jab: 1, text: "One dose. Never two in a row." },
    aid: { name: "First aid tin", kg: 0.3, stack: 3, tier: "rare", heal: { health: 35, condition: 12, uses: 3 }, text: "Gauze, tape, six pads." },
    notebook: { name: "Notebook", kg: 0.25, stack: 1, tier: "uncommon", tool: "notebook", text: "Write, draw, glue photographs in, tear pages out. With a pencil or chalk in your pocket it also draws a map of where you have been." },
    pencil: { name: "Pencil", kg: 0.01, stack: 6, tier: "uncommon", tool: "pencil", text: "Hold it to a notebook page or a wall." },
    chalk: { name: "Chalk", kg: 0.02, stack: 8, tier: "uncommon", tool: "chalk", text: "Marks walls. Marks stay." },
    compass: { name: "Compass", kg: 0.09, stack: 1, tier: "rare", tool: "compass", text: "It does not point north. In Level 0 it points to the steel door. Tap it on a lodestone and it points there. Trigger: how far." },
    map: { name: "Drawn map", kg: 0.01, stack: 1, tier: "veryrare", tool: "map", text: "Somebody measured the rooms round this spot." },
    note: { name: "Note", kg: 5e-3, stack: 1, tier: "uncommon", tool: "note", text: "Handwriting that is not yours." },
    coin: { name: "Quarter", kg: 6e-3, stack: 40, tier: "uncommon", tool: "coin", text: "For the machines. 1974, all of them." },
    watch: { name: "Digital watch", kg: 0.04, stack: 1, tier: "veryrare", wear: "wrist", text: "Still running, and it agrees with nothing. Pull the trigger to put it on, or hold it to your other wrist." },
    satchel: { name: "Leather satchel", kg: 0.9, stack: 1, tier: "rare", pack: { slots: 18, carry: 28 }, text: "Eighteen more places, and it takes the weight off your hands. Hold it over your shoulder to wear it." },
    torch: { name: "Flashlight", kg: 0.55, stack: 1, tier: "uncommon", tool: "torch", burn: 2700, text: "Two cells, forty-five minutes. Trigger: on and off. Hold a battery to it to fill it up." },
    battery: { name: "Battery", kg: 0.14, stack: 4, tier: "uncommon", tool: "battery", text: "Size D. Hold it to a flashlight." },
    glow: { name: "Glow stick", kg: 0.03, stack: 6, tier: "uncommon", tool: "glow", burn: 900, text: "Trigger: snap it. Fifteen minutes of green light, and it cannot be stopped. Leave them behind you, or throw them ahead." },
    camera: { name: "Instant camera", kg: 0.6, stack: 1, tier: "veryrare", tool: "camera", text: "Trigger: take a picture. Ten to a pack. Look at them well afterwards." },
    photo: { name: "Photo", kg: 4e-3, stack: 1, tool: "photo", text: "Hold it to a wall and let go: it stays there." },
    banana: { name: "Banana", kg: 0.14, stack: 6, eat: { hunger: 14, bites: 4, thirst: 1, sanity: 2 }, spoils: 60, text: "Yellow, with a few spots. Pull at the stem." },
    orange: { name: "Orange", kg: 0.18, stack: 6, eat: { hunger: 11, bites: 5, thirst: 12, sanity: 4 }, spoils: 120, text: "It smells of a kitchen in winter. Peel it." },
    donut: { name: "Doughnut", kg: 0.07, stack: 6, eat: { hunger: 16, bites: 4, thirst: -3, sanity: 6 }, spoils: 48, text: "Pink icing. Somebody baked this today, whatever today is." },
    muffin: { name: "Blueberry muffin", kg: 0.11, stack: 6, eat: { hunger: 19, bites: 5, thirst: -3, sanity: 4 }, spoils: 72, text: "Still a little warm. The lights are the only thing here that gives off heat." },
    sandw: { name: "Egg sandwich", kg: 0.19, stack: 3, eat: { hunger: 33, bites: 7, thirst: 1, sanity: 4 }, spoils: 48, text: "Eat within forty-eight hours of now. It does not say which now." },
    bread: { name: "Loaf of bread", kg: 0.5, stack: 2, eat: { hunger: 48, bites: 12, thirst: -8 }, spoils: 120, text: "Twelve slices. The ends count." },
    slice: { name: "Slice of bread", kg: 0.04, stack: 1, eat: { hunger: 4, bites: 3, thirst: -0.7 }, spoils: 120, text: "White, soft, not much to it." },
    noodles: { name: "Cup noodles", kg: 0.09, stack: 4, eat: { hunger: 27, bites: 6, thirst: 8 }, open: true, text: "Add hot water, or do not. Somebody already did." },
    can_tuna: { name: "Tuna", kg: 0.19, stack: 6, eat: { hunger: 24, bites: 5, thirst: 2 }, open: true, text: "Pull ring. In water, which counts." },
    can_ravioli: { name: "Ravioli", kg: 0.48, stack: 4, eat: { hunger: 34, bites: 6, thirst: 5 }, open: true, text: "In meat sauce. Cold, and better than it should be." },
    pbutter: { name: "Peanut butter", kg: 0.51, stack: 2, eat: { hunger: 62, bites: 14, thirst: -12 }, open: false, text: "Crunchy. The best thing to carry, for what it weighs." },
    jar_lid: { name: "Jar lid", kg: 0.02, stack: 20, text: "Red." },
    jerky: { name: "Beef jerky", kg: 0.09, stack: 6, eat: { hunger: 28, bites: 8, thirst: -9 }, text: "Smoked and peppered. It never goes bad. It was never good." },
    jerkys: { name: "Strip of jerky", kg: 0.011, stack: 1, eat: { hunger: 3.5, bites: 2, thirst: -1.1 }, text: "Hard work." },
    pretzels: { name: "Pretzels", kg: 0.14, stack: 6, eat: { hunger: 20, bites: 9, thirst: -7 }, text: "More salt than pretzel." },
    pretzel: { name: "Pretzel", kg: 0.015, stack: 1, eat: { hunger: 2.2, bites: 2, thirst: -0.8 }, text: "Three holes. Always three." },
    cereal: { name: "Moon Loops", kg: 0.35, stack: 2, eat: { hunger: 40, bites: 12, thirst: -6, sanity: 5 }, text: "Cereal that never sets. The prize inside is more cereal." },
    cheese: { name: "Wedge of cheese", kg: 0.22, stack: 4, eat: { hunger: 32, bites: 6, thirst: -3, sanity: 3 }, spoils: 240, text: "In red wax. It will outlast you." },
    pizza: { name: "Slice of pizza", kg: 0.15, stack: 3, eat: { hunger: 26, bites: 6, thirst: -4, sanity: 5 }, spoils: 40, text: "Pepperoni. From the food court, still warm, and there is no oven." },
    radio: { name: "Transistor radio", kg: 0.62, stack: 1, only: "Level 0", tool: "odd", text: "Trigger: on and off. Mostly static. It gets loud when something comes near." },
    spirit: { name: "Spirit level", kg: 0.34, stack: 1, only: "Level 0", tool: "odd", text: "The bubble leans to where a portal has opened. Trigger: how far." },
    exitl: { name: "Exit sign", kg: 1.1, stack: 1, only: "Level 0", tool: "odd", burn: 1e9, text: "Trigger: on and off. A green lamp that never runs out. Not an exit." },
    duck: { name: "Rubber duck", kg: 0.06, stack: 1, only: "the pools", tool: "odd", text: "Trigger: squeak. It floats. It has seen everything down there." },
    goggles: { name: "Swimming goggles", kg: 0.05, stack: 1, only: "the pools", tool: "odd", text: "Trigger: put them on. Under water you see as far as above it." },
    shell: { name: "Sea shell", kg: 0.21, stack: 1, only: "the pools", tool: "odd", text: "Hold it to your ear and listen for a while. It calms you." },
    globe: { name: "Snow globe", kg: 0.45, stack: 1, only: "the hotel", tool: "odd", text: "A house, three trees, and weather. Shake it." },
    perfume: { name: "Perfume", kg: 0.3, stack: 1, only: "the hotel", tool: "odd", text: "Eau de Nuit. Trigger: spray. For a minute what hunts you cannot find you. Twelve sprays." },
    slippers: { name: "Hotel slippers", kg: 0.25, stack: 1, only: "the hotel", tool: "odd", text: "Trigger: put them on. Nobody hears you walk, not even when you run." },
    plush: { name: "Lumen the moth", kg: 0.18, stack: 1, only: "the ARCADE", tool: "odd", text: "A prize nobody came back for. Hold it to your chest. It helps." },
    yoyo: { name: "Yo-yo", kg: 0.06, stack: 1, only: "the ARCADE", tool: "odd", text: "Trigger: let it go. Trigger again: it comes back." },
    blaster: { name: "Foam blaster", kg: 0.4, stack: 1, only: "the ARCADE", tool: "odd", text: "Trigger: shoot. Six darts; push them in at the front again. What walks at night does not like it." },
    dart: { name: "Foam dart", kg: 4e-3, stack: 12, text: "It goes into the front of a foam blaster." },
    wchime: { name: "Wind chime", kg: 0.35, stack: 1, only: "the hills", tool: "odd", text: "Trigger: ring it. It also rings by itself when something tall is near, wind or no wind." },
    gnome: { name: "Garden gnome", kg: 0.9, stack: 1, only: "the hills", tool: "odd", text: "Put it down and look away. At night it does not look at you, it looks at what you should look at." },
    baseball: { name: "Baseball", kg: 0.145, stack: 1, only: "the hills", tool: "odd", text: "Throw it. Whatever listens goes to see what that was." },
    water_cap: { name: "Bottle cap", kg: 2e-3, stack: 6, text: "Fits a water bottle." },
    almond_cap: { name: "Metal cap", kg: 3e-3, stack: 20, text: "Smells of vanilla." },
    jug_cap: { name: "Jug cap", kg: 5e-3, stack: 20, text: "Fits a water jug." },
    lid: { name: "Tin lid", kg: 8e-3, stack: 20, text: "Sharp edge. No use for it." },
    cracker: { name: "Cracker", kg: 6e-3, stack: 1, eat: { hunger: 2.9, bites: 2, thirst: -0.6 }, text: "One of forty-eight." },
    cookie: { name: "Butter cookie", kg: 0.014, stack: 1, eat: { hunger: 2.5, bites: 2, thirst: -0.4, sanity: 0.3 }, text: "A little stale, still good." },
    chip: { name: "Corn crisp", kg: 3e-3, stack: 1, eat: { hunger: 1.8, bites: 1, thirst: -0.8 }, text: "Salt." },
    apricot: { name: "Dried apricot", kg: 0.01, stack: 1, eat: { hunger: 3.4, bites: 2, thirst: -0.5 }, text: "Chewy." },
    gauze: { name: "Bandage", kg: 0.03, stack: 1, wrap: { health: 35, condition: 12 }, text: "Lay the end on your knuckles or your arm, go round three times, and pull the roll away. After 20 minutes grab it and pull it off: healed." },
    fuse: { name: "Main fuse", kg: 0.32, stack: 1, tool: "way", text: "Sixty amps. It goes between the two clips on the panel by the steel door." },
    valve: { name: "Brass wheel", kg: 1.9, stack: 1, tool: "way", text: "Wet and heavy. It fits a square spindle, somewhere." },
    mkey: { name: "Master key", kg: 0.12, stack: 1, tool: "way", text: "An M on the bow. It opens nothing in the hotel." },
    gtoken: { name: "Golden token", kg: 0.03, stack: 1, tool: "way", text: "ONE WAY, it says. No machine in the arcade takes it." },
    bknob: { name: "Brass doorknob", kg: 0.28, stack: 1, tool: "way", text: "From number 94. Cold, and worn by one hand. It belongs to a heavier door." },
    hkey: { name: "Room key", kg: 0.09, stack: 1, tool: "key", text: "Brass, with the number of the room on the fob. Hold it to the lock." },
    bell: { name: "Reception bell", kg: 0.22, stack: 1, tool: "bell", text: "Trigger: ring it. Somebody always came, once." },
    candle: { name: "Silver candlestick", kg: 0.5, stack: 1, tool: "candle", burn: 5400, text: "Trigger: light it, or put it out. An hour and a half of warm light." },
    mbox: { name: "Music box", kg: 0.35, stack: 1, tool: "mbox", text: "Trigger: let it play. It takes the edge off." },
    champ: { name: "Champagne", kg: 1.3, stack: 1, drink: { ml: 750, thirst: 22, sips: 12, sanity: 5, tipsy: 84 }, text: "Still cold, and nobody knows why. Your legs will notice." },
    beer: { name: "Beer", kg: 0.55, stack: 4, drink: { ml: 330, thirst: 11, sips: 6, hunger: 3, tipsy: 26 }, text: "House beer. One is fine. After three the corridor is not straight any more." },
    choco: { name: "Box of chocolates", kg: 0.3, stack: 2, eat: { hunger: 30, bites: 12, thirst: -5, sanity: 14 }, text: "Twelve, with a gold ribbon. With the compliments of the house." },
    bonbon: { name: "Chocolate", kg: 0.012, stack: 12, eat: { hunger: 2.6, bites: 1, thirst: -0.4, sanity: 1.4 }, text: "From the pillow of somebody who did not come." },
    champ_cap: { name: "Champagne cork", kg: 6e-3, stack: 20, text: "It hit the ceiling." },
    beer_cap: { name: "Crown cap", kg: 3e-3, stack: 20, text: "Red, a little bent." },
    trunk: { name: "Travelling case", kg: 2.4, stack: 1, pack: { slots: 30, carry: 70 }, text: "A porter\u2019s case with shoulder straps. Thirty places, and room for seventy kilos." },
    pistol: { name: "Pistol", kg: 1.05, stack: 1, tool: "gun", text: "Put together from what was left of another one. It holds seven. Everything in these halls hears it." },
    mag: { name: "Pistol magazine", kg: 0.09, stack: 1, tool: "ammo", text: "Takes seven rounds. Push them in from the top, then push it up into the grip." },
    round: { name: "Pistol round", kg: 0.012, stack: 24, tier: "veryrare", tool: "ammo", text: "Brass, a little green at the rim. Nobody makes these any more, except you." },
    gunparts: { name: "Old gun parts", kg: 0.6, stack: 2, tier: "veryrare", tool: "part", text: "A frame, a barrel and a spring in an oily rag. Somebody took it apart and never came back. At a workbench it could be a pistol again." },
    pack: { name: "Canvas rucksack", kg: 1.4, stack: 1, tier: "veryrare", pack: { slots: 30, carry: 45 }, text: "Thirty places, room for forty-five kilos. Hold it over your shoulder to wear it." },
    cords: { name: "Cord compass", kg: 0.14, stack: 1, tier: "rare", tool: "cords", text: "No needle: it shows where you are. X and Z across the floor, Y is the height. Trigger: it remembers this spot, and shows how far away it is." },
    ...WOODITEMS
  };
  var SNACKS = ["bar", "crisps", "cookies", "fruit"];
  var NOTES = [
    "Day 3. The hum stops if you stand still long enough. Then it starts again and you realise it never stopped, you did.",
    "If you can read this you are going the right way. I have also written this on the wrong way.",
    "Counted the lamps. 412. Walked back. 409.",
    "DO NOT sleep where the carpet is wet.",
    "Marta, I went on ahead. I will leave the doors open. I am not leaving you, I am going on ahead.",
    "The water in the cooler is fine. I have been drinking from it for a week and I am fine.",
    "There is a chair in a room with nothing else. It faces the corner. I turned it round. When I came back it faced the corner.",
    "Inventory: 2 tins, 1 bottle (half), chalk, this pencil. Not enough. Enough for today.",
    "I measured the hallway with my shoes. 61 there, 58 back.",
    "Someone is drawing maps. They are not wrong. They are just not of here any more.",
    "Things I remember about outside: rain on a car. The smell of a garage. My sister\u2019s phone number, all but one digit.",
    "The machines take quarters. Do not ask me where the quarters come from.",
    "It is always about four in the afternoon in here.",
    "Turn left at every opening and you come back to this note. I have checked eleven times.",
    "Heard someone two rooms over. Called out. They called out the same thing.",
    "Rule 1: write down where the water is. Rule 2: write down where you wrote it down.",
    "To whoever has this room after me: get a watch. I sat up three nights and nothing came. On the fourth, a little past twelve, the hum stopped. Then the lamps went out, one after the other, in a line toward me. I had my flashlight on. I do not know why I threw it, but it went after the flashlight and not after me. E.",
    "The lamps are not breaking. Something is going past them. Only ever between twelve and six, and not every night, which is worse.",
    "If it goes quiet at night: light off, sit down on the floor, breathe slowly. It is not looking for you. It is looking for what you are holding.",
    "I found my own handwriting today. I do not remember this corridor.",
    "Rest when you are not tired yet. When you are tired it is too late to be careful.",
    "To whoever took the rucksack: good. Use it.",
    "There used to be a door here."
  ];

  // src/world/stock.js
  var ONLY = { 0: ["radio", "spirit", "exitl"], 37: ["duck", "goggles", "shell"], 5: ["globe", "perfume", "slippers"], [ARC]: ["plush", "yoyo", "blaster"], 94: ["wchime", "gnome", "baseball"] };
  var MEALS = { 0: ["noodles", "can_tuna", "can_ravioli", "pbutter", "jerky", "pretzels", "cereal", "bread", "jerky", "pretzels", "noodles", "sandw", "banana", "orange"], 37: ["banana", "orange", "orange", "banana", "muffin", "sandw", "jerky", "pretzels"], 5: ["muffin", "orange", "cheese", "sandw", "bread", "donut", "banana", "cheese"], [ARC]: ["pizza", "pizza", "pretzels", "donut", "cereal", "noodles", "jerky", "pretzels", "muffin"], 94: ["pbutter", "bread", "cereal", "jerky", "orange", "banana", "cheese", "muffin"] };
  var OLD = /* @__PURE__ */ new Set(["bar", "crackers", "can_beans", "can_peaches", "can_soup", "fruit", "cookies", "crisps"]);
  var KEEP = /* @__PURE__ */ new Set(["water", "almond", "jug", "aid", "ration", "apple", "valve", "mkey", "hkey", "watch", "satchel", "pack", "trunk", "map", "camera", "compass", "cords", "bell", "torch", "battery", "gunparts", "round", "mag", "syringe", "bknob", "wchime", "gnome", "baseball", ...OLD]);
  var ODDS = { 0: 0.24, 37: 0.26, 5: 0.22, [ARC]: 0.5 };
  var SLOT = /* @__PURE__ */ new Set(["pretzels", "jerky", "noodles", "donut", "muffin"]);
  function stock(b) {
    if (b.way || b.stocked) return b;
    b.stocked = 1;
    const l = levelAt((b.bz + 0.5) * BLM), M = MEALS[l], O = ONLY[l];
    if (!M) return b;
    const u = (n2, m) => hash(b.seed, b.bx * 4099 + n2, b.bz, m) / 4294967296;
    let n = 0;
    const can = [];
    for (const p of b.props) {
      if (p.loot) for (const q of p.loot) {
        n++;
        if (OLD.has(q.k)) {
          if (u(n, 7101) < 0.55) {
            const k = M[Math.floor(u(n, 7102) * M.length)], big = k === "cereal" || k === "bread";
            if (!(big && q.s[0] === "d")) {
              q.k = k;
              delete q.c;
            }
          }
        } else if (q.k === "compass") {
          if (u(n, 7121) < 0.45) q.k = "cords";
        } else if (!KEEP.has(q.k) && /^[tsf]/.test(q.s)) can.push(q);
      }
      if (p.stock) p.stock = p.stock.map((k, i) => {
        n++;
        if (!OLD.has(k) || u(n, 7103) > 0.45) return k;
        const L = M.filter((q) => SLOT.has(q));
        return L.length ? L[Math.floor(u(n + i, 7104) * L.length)] : k;
      });
    }
    if (l === ARC) for (const p of b.props) {
      n++;
      const o = p.k === "a_table" ? u(n, 7112) < 0.09 ? M[Math.floor(u(n, 7113) * M.length)] : 0 : p.k === "a_prize" ? u(n, 7112) < 0.6 ? O[Math.floor(u(n, 7113) * 3)] : 0 : 0;
      if (o && !(p.loot && p.loot.length)) p.loot = [{ u: p.id + ":0", k: o, s: "t0" }];
    }
    if (l !== 94 && u(0, 7105) < ODDS[l]) {
      const k = O[Math.floor(u(2, 7107) * 3)];
      let q = can.length ? can[Math.floor(u(1, 7106) * can.length)] : null;
      if (!q) {
        const p = spot(b, u);
        if (p) {
          p.loot = [q = { u: p.id + ":0", s: "f", a: u(4, 7108) * 6.28 }];
          b.props.push(p);
        }
      }
      if (q) {
        q.k = k;
        for (const x of ["c", "q", "n", "o"]) delete q[x];
        can.splice(can.indexOf(q) >>> 0, 1);
      }
    }
    guns(b, l, u, can);
    return b;
  }
  var GUNS = { 0: [0.022, 0.05, 8e-3], 37: [0.014, 0.03, 0.013], 5: [0.035, 0.06, 0.065], [ARC]: [0.08, 0.15, 0.03], 94: [0.02, 0.05, 0.02] };
  function guns(b, l, u, can) {
    const P = GUNS[l];
    if (!P) return;
    [["gunparts", P[0], 7401], ["round", P[1], 7405], ["syringe", P[2], 7431]].forEach(([k, odds, m]) => {
      if (u(0, m) >= odds) return;
      if (!can.length && l === 5) {
        for (const p of b.props) for (const x of p.loot || []) if (x.s[0] === "d" && !KEEP.has(x.k) && !x.keep) can.push(x);
      }
      let q = can.length ? can.splice(Math.floor(u(1, m + 1) * can.length), 1)[0] : null;
      if (!q && l === 94) return;
      if (!q) {
        const p = spot(b, (i, n) => u(i, n + m));
        if (!p) return;
        p.id = b.bx + "," + b.bz + "," + ({ round: 7102, syringe: 7103 }[k] || 7101);
        p.loot = [q = { u: p.id + ":0", s: "f", a: u(4, m + 2) * 6.28 }];
        b.props.push(p);
      }
      for (const x of ["c", "q", "n", "o"]) delete q[x];
      q.k = k;
      if (k === "round") {
        const c = 1 + Math.floor(u(3, m + 3) * 4);
        if (c > 1) q.c = c;
      }
    });
  }
  var LEFT = { shelf: 0.05, box: 0.18, food: 0.05, snack: 0.07, drink: 0.12, owedW: 0.28, owedF: 0.22, tap: 0.2, green: 0.7 };
  var TAPS = /* @__PURE__ */ new Set(["cooler", "fountain", "h_sink"]);
  var home = (b, opt) => {
    const n = Math.max(2, Math.round((DIFF[opt && opt.diff] || DIFF.standard).guard / 48));
    return b.bx >= -1 && b.bz >= -1 && b.bx < n - 1 && b.bz < n - 1;
  };
  function thin(b, opt) {
    if (b.thin) return b;
    b.thin = 1;
    const kind = { explorer: 1.7, hardcore: 0.8 }[opt && opt.diff] || 1, own = new Set(opt && opt.keep || []), first = home(b, opt), u = (n, m) => hash(b.seed, b.bx * 6151 + n, b.bz, m) / 4294967296, food = (l) => {
      const t = ITEMS[l.k];
      return t && (t.eat || t.drink) ? t : null;
    }, dear = (l) => l.keep && !food(l) || ["fuse", "valve", "mkey", "gtoken", "hkey", "watch", "gunparts", "round", "syringe"].includes(l.k);
    let ate = 0, drank = 0;
    b.props = b.props.filter((p, i) => {
      if (TAPS.has(p.k) && p.left && u(i, 7390) > LEFT.tap * kind) p.left = 0;
      if (p.stock) p.stock = p.stock.filter((_, j) => u(i, 7300 + j) < LEFT.snack * kind);
      let owed = 0;
      if (p.loot) {
        const was = p.loot.length;
        p.loot = p.loot.filter((l, j) => {
          const t = food(l);
          if (!t) return true;
          if (l.keep || p.keep && p.k === "spot") {
            const one2 = !(t.eat ? ate++ : drank++);
            if (one2 && (first || u(i, 7350 + j) < (t.eat ? LEFT.owedF : LEFT.owedW) * kind)) {
              owed = 1;
              return true;
            }
            return false;
          }
          return u(i, 7320 + j) < (t.eat ? LEFT.food : LEFT.drink) * kind;
        });
        if (p.k === "spot" && was && !p.loot.length) return false;
      }
      if (p.k === "shelf" && owed && !first && !own.has(p.id) && !p.loot.some(dear) && u(i, 7340) > LEFT.shelf * kind) {
        const l = p.loot.find(food);
        p.loot = [{ u: l.u, k: l.k, s: "f", a: u(i, 7341) * 6.28, ...l.q ? { q: l.q } : {} }];
        p.k = "spot";
        delete p.keep;
        return true;
      }
      if ((p.k === "shelf" || p.k === "box") && !owed && !own.has(p.id) && !(p.loot || []).some(dear) && u(i, 7340) > LEFT[p.k] * kind) return false;
      return true;
    });
    let one = first;
    for (const p of b.props) {
      const n = +String(p.id).split(",")[2] || 0;
      if (TAPS.has(p.k) && u(n, 7391) < LEFT.green) p.foul = 1;
      for (const l of p.loot || []) if (ITEMS[l.k] && ITEMS[l.k].refill) {
        if (one && (l.keep || p.keep)) {
          one = false;
          continue;
        }
        if (u(n * 16 + (+l.u.split(":")[1] || 0), 7392) < LEFT.green) l.dt = 1;
      }
    }
    return b;
  }
  function spot(b, u) {
    for (let i = 0; i < 60; i++) {
      const x = 6 + Math.floor(u(i, 7110) * (BL - 12)), z = 6 + Math.floor(u(i, 7111) * (BL - 12));
      let ok = 1;
      for (let a = -4; a <= 4 && ok; a += 2) for (let c = -4; c <= 4; c += 2) {
        const m = (z + c) * BL + x + a;
        if (b.M[m] !== OPEN || b.D && b.D[m]) {
          ok = 0;
          break;
        }
      }
      const X = (x + 0.5) * PX, Z3 = (z + 0.5) * PX;
      if (ok && b.P && ((b.P.mach || []).some((q) => Math.hypot(q.x - X, q.z - Z3) < 1.5) || (b.P.keep || []).some((k) => x > k[0] - 3 && x < k[2] + 3 && z > k[1] - 3 && z < k[3] + 3))) ok = 0;
      if (ok && !b.props.some((p) => Math.hypot(p.x - X, p.z - Z3) < 1.6)) return { id: b.bx + "," + b.bz + ",7100", k: "spot", x: X, z: Z3, r: 0, v: 1 };
    }
    return null;
  }

  // src/furniture.js
  var F = {
    desk: { w: 1.4, h: 0.75, d: 0.7, block: 1, top: [[-0.45, 0.752, 0.05], [0, 0.752, -0.1], [0.4, 0.752, 0.08]], drawers: { model: "desk_drawer", at: [[0.45, 0.6, 0.33], [0.45, 0.42, 0.33], [0.45, 0.245, 0.33]], out: 0.36, in: [0, -0.055, -0.17] }, sound: "drawer" },
    cabinet: { w: 0.46, h: 1.32, d: 0.62, block: 1, top: [[0, 1.322, 0]], drawers: { model: "cabinet_drawer", at: [[0, 1.143, 0.3], [0, 0.828, 0.3], [0, 0.513, 0.3], [0, 0.198, 0.3]], out: 0.46, in: [0, -0.115, -0.2] }, sound: "drawer" },
    locker: { w: 0.9, h: 1.86, d: 0.45, block: 1, top: [], doors: { model: "locker_door", at: [[-0.445, 0.955, 0.225, 1], [0.445, 0.955, 0.225, -1]], max: 1.9 }, shelves: [[-0.2, 0.468, 0], [0.2, 0.468, 0.02], [-0.2, 0.888, 0.02], [0.2, 0.888, 0], [-0.18, 1.308, 0], [0.2, 1.308, 0], [0, 0.072, 0]], store: 24, at: [0, 1, 0.1], sound: "locker" },
    shelf: { w: 1, h: 1.8, d: 0.42, block: 1, shelves: [[-0.3, 0.525, 0], [0.05, 0.525, 0.03], [0.33, 0.525, 0], [-0.3, 0.945, 0], [0.1, 0.945, 0.04], [0.35, 0.945, 0], [-0.25, 1.365, 0], [0.2, 1.365, 0.02], [-0.2, 0.105, 0], [0.25, 0.105, 0]], openShelf: true, store: 10, at: [0, 0.98, 0.2], show: [[-0.3, 0.53], [0, 0.53], [0.3, 0.53], [-0.3, 0.95], [0, 0.95], [0.3, 0.95], [-0.3, 1.37], [0, 1.37], [0.3, 1.37], [0, 0.11]] },
    box: { w: 0.46, h: 0.3, d: 0.34, block: 1, flaps: "box_open", shelves: [[-0.11, 0.01, 0], [0.1, 0.01, 0.05], [0.08, 0.01, -0.07]], sound: "box" },
    vending: { w: 0.94, h: 1.82, d: 0.8, block: 1, vend: { slot: [0.385, 1.36, 0.395], keys: [0.33, 1.18, 0.39], tray: [-0.14, 0.27, 0.42] }, hum: "fridge" },
    cooler: { w: 0.31, h: 1.38, d: 0.31, block: 1, tap: { at: [-0.06, 0.78, 0.2], ml: 9500 }, extra: [["cooler_bottle", 0, 0.94, 0]] },
    fountain: { w: 0.42, h: 0.95, d: 0.34, block: 1, wall: 1, tap: { at: [0, 0.86, 0.35], jet: [0.03, 0.97, 0.12], ml: 12e3 }, hum: "fridge" },
    couch: { w: 1.95, h: 0.8, d: 0.82, block: 1, low: 0.44, sit: [[-0.43, 0.46, 0.1], [0.43, 0.46, 0.1]], rest: 0.85, lie: [0, 0.46, 0.05] },
    mattress: { w: 0.92, h: 0.2, d: 1.9, low: 0.2, sit: [[0, 0.2, 0.5]], rest: 1, lie: [0, 0.2, 0] },
    chair: { w: 0.46, h: 0.86, d: 0.5, block: 1, low: 0.52, sit: [[0, 0.52, 0.02]], rest: 0.6 },
    bin: { w: 0.3, h: 0.33, d: 0.3, block: 1 },
    sign: { w: 0.3, h: 0.62, d: 0.34, block: 1 },
    phone: { w: 0.24, h: 0.13, d: 0.24, phone: 1 },
    boombox: { w: 0.44, h: 0.3, d: 0.13 },
    panel: { w: 0.4, h: 0.6, d: 0.1, wall: 1, y: 1.45, breaker: 1, supply: 6, doors: { model: "panel_door", at: [[-0.195, 0, 0.1, 1]], max: 2.1 } },
    clock: { w: 0.3, h: 0.3, d: 0.05, wall: 1, y: 2.12 },
    outlet: { w: 0.08, h: 0.12, d: 0.01, wall: 1, y: 0.36 },
    vent: { w: 0.6, h: 0.3, d: 0.02, wall: 1, y: 2.42 },
    exit: { w: 0.34, h: 0.24, d: 0.05, y: 2.695 },
    tile_bad: { w: 0.6, h: 0.03, d: 0.6 },
    papers: { w: 0.5, h: 0.02, d: 0.5 },
    wires: { w: 0.1, h: 0.8, d: 0.1, y: 2.75 },
    c_chair: { w: 0.46, h: 0.95, d: 0.46, block: 1, low: 0.47, sit: [[0, 0.47, 0.02]], rest: 0.55 },
    c_armchair: { w: 0.82, h: 0.95, d: 0.8, block: 1, low: 0.47, sit: [[0, 0.47, 0.05]], rest: 0.8 },
    c_couch: { w: 1.82, h: 0.95, d: 0.84, block: 1, low: 0.47, sit: [[-0.42, 0.47, 0.05], [0.42, 0.47, 0.05]], rest: 0.92 },
    c_bed: { w: 0.98, h: 0.95, d: 2, block: 1, low: 0.47, sit: [[0, 0.47, 0.45]], rest: 1.12 },
    c_bed2: { w: 1.54, h: 0.95, d: 2, block: 1, low: 0.47, sit: [[-0.36, 0.47, 0.45], [0.36, 0.47, 0.45]], rest: 1.12 },
    c_table: { w: 1.2, h: 0.755, d: 0.72, block: 1 },
    c_desk: { w: 1.3, h: 0.755, d: 0.6, block: 1, store: 18, at: [0.4, 0.55, 0.28] },
    c_nightstand: { w: 0.44, h: 0.52, d: 0.38, block: 1, store: 12, at: [0, 0.36, 0.18] },
    c_workbench: { w: 1.5, h: 0.885, d: 0.74, block: 1, store: 18, at: [0, 0.3, 0.33], bench: 1 },
    c_crate: { w: 0.62, h: 0.47, d: 0.42, block: 1, store: 30, at: [0, 0.47, 0.2], lid: { k: "c_crate_lid", at: [0, 0.462, -0.205], a: -1.75 } },
    // single: nothing is stacked in it, each thing has a place of its own
    c_chest: { w: 0.98, h: 0.55, d: 0.6, block: 1, store: 86, single: 1, at: [0, 0.47, 0.28], lid: { k: "c_chest_lid", at: [0, 0.42, -0.264], a: -1.2 } },
    c_bookshelf: { w: 0.88, h: 1.9, d: 0.28, block: 1, store: 10, at: [0, 1, 0.14], show: [[-0.24, 0.46], [0.02, 0.46], [0.26, 0.46], [-0.24, 0.82], [0.02, 0.82], [0.26, 0.82], [-0.24, 1.18], [0.02, 1.18], [0.26, 1.18], [0, 1.54]] },
    c_shelf: { w: 1.18, h: 1.8, d: 0.46, block: 1, store: 12, at: [0, 0.98, 0.22], show: [[-0.38, 0.22], [-0.13, 0.22], [0.13, 0.22], [0.38, 0.22], [-0.38, 0.74], [-0.13, 0.74], [0.13, 0.74], [0.38, 0.74], [-0.38, 1.26], [-0.13, 1.26], [0.13, 1.26], [0.38, 1.26]] },
    c_cabinet: { w: 0.94, h: 0.92, d: 0.5, block: 1, store: 24, doors: { model: "c_cabinet_door", at: [[-0.435, 0.46, 0.222, 1], [0.435, 0.46, 0.222, -1]], max: 1.9 }, at: [0, 0.5, 0.1], sound: "locker" },
    c_barrel: { w: 0.58, h: 0.88, d: 0.58, block: 1, tap: { at: [0, 0.14, 0.34], ml: 6e4 }, fill: { y0: 0.6, y1: 0.95, r: 0.27 } },
    // the purifier: poured into the funnel (fill), it comes out of the tap clean. jet: where the water leaves it. tray: where a bottle stands under it
    c_pure: { w: 0.34, h: 1.1, d: 0.34, block: 1, tap: { at: [0, 0.545, 0.206], jet: [0, 0.459, 0.244], ml: 6e3, clean: 1 }, fill: { y0: 0.97, y1: 1.16, r: 0.185 }, jar: [0.4735, 0.238], tray: [0, 0.1872, 0.244] },
    c_lode: { w: 0.32, h: 0.34, d: 0.28, block: 1, low: 0.32, lode: 1 },
    c_lamp: { w: 0.3, h: 1.6, d: 0.3, block: 1, lamp: { units: 1, w: 0.62, y: 1.48 } },
    c_cam: { w: 0.14, h: 0.24, d: 0.3, wall: 1, y: 2.2 },
    c_mon: { w: 0.52, h: 0.44, d: 0.25, wall: 1, y: 1.5, mon: 1 },
    c_lampw: { w: 0.16, h: 0.3, d: 0.2, wall: 1, y: 1.85, lamp: { units: 1, w: 0.5, y: 1.75, z: 0.12 } },
    c_lampc: { w: 0.3, h: 0.36, d: 0.3, y: 2.698, hang: 1, lamp: { units: 2, w: 1, y: 2.38 } },
    c_picture: { w: 0.52, h: 0.52, d: 0.03, wall: 1, y: 1.6 },
    c_plant: { w: 0.24, h: 0.7, d: 0.24, block: 1 },
    c_tiles: { w: 1.2, h: 0.016, d: 1.2 },
    c_tilew: { w: 1.2, h: 2.4, d: 0.016, wall: 1, y: 1.2 },
    c_tbench: { w: 1.4, h: 0.44, d: 0.48, block: 1, low: 0.44, sit: [[-0.35, 0.44, 0.04], [0.35, 0.44, 0.04]], rest: 0.55 },
    c_tub: { w: 1.62, h: 0.52, d: 0.92, block: 1, low: 0.52, sit: [[-0.25, 0.14, 0]], rest: 0.95, liq: "c_tub_l" },
    c_tlight: { w: 0.32, h: 0.95, d: 0.32, block: 1, lamp: { units: 1, w: 0.72, y: 0.9 } },
    c_rug: { w: 1.5, h: 0.02, d: 1 },
    c_floor: { w: 1.2, h: 0.1, d: 1.2, deck: 1 },
    c_ceil: { w: 1.2, h: 0.08, d: 1.2, hang: 1, up: 1 },
    // of wood (build/wood.js)
    w_wall: { w: 0.8, h: 2.7, d: 0.2 },
    w_walll: { w: 2.4, h: 2.7, d: 0.2 },
    w_half: { w: 0.8, h: 1.04, d: 0.2 },
    w_pillar: { w: 0.2, h: 2.7, d: 0.2 },
    w_beam: { w: 2.4, h: 0.19, d: 0.16, hang: 1, y: 2.698 },
    w_ceil: { w: 1.2, h: 0.08, d: 1.2, hang: 1, up: 1 },
    w_roof: { w: 1.2, h: 0.72, d: 1.2, hang: 1, up: 1 },
    w_panel: { w: 0.8, h: 1.2, d: 0.03, wall: 1, y: 0.98 },
    w_saw: { w: 1, h: 0.84, d: 0.68, block: 1, saw: 1 },
    c_stairs: { w: 0.8, h: 0.92, d: 1.3, steps: [[-0.48, 0.18], [-0.24, 0.36], [0, 0.54], [0.24, 0.72], [0.48, 0.9]] },
    c_window: { w: 0.8, h: 2.7, d: 0.2 },
    c_doorframe: { w: 1, h: 2.1, d: 0.22, frame: 1 },
    c_door: { w: 0.9, h: 2.05, d: 0.05, swing: 1, leaf: "c_door", alone: 1 },
    door: { w: 1, h: 2.1, d: 0.24, y: 0, swing: 1, leaf: "door", casing: "doorframe" },
    pdoor: { w: 1.1, h: 2.14, d: 0.2, swing: 1, lim: 1, own: 1, posts: [[-0.505, -0.044], [0.505, -0.044]] },
    // the ARCADE
    a_door: { w: 1, h: 2.4, d: 0.2, swing: 1, leaf: "a_door", tall: 2.33 },
    a_table: { w: 0.8, h: 0.75, d: 0.8, block: 1, top: [[0, 0.75, 0]] },
    a_chair: { w: 0.52, h: 0.82, d: 0.52, block: 1, low: 0.455, sit: [[0, 0.455, 0.02]], rest: 0.55 },
    a_bin: { w: 0.66, h: 1.14, d: 0.6, block: 1 },
    a_kiosk: { w: 1.18, h: 1.1, d: 0.7, block: 1 },
    a_bench: { w: 1.76, h: 0.455, d: 0.44, block: 1, low: 0.455, sit: [[-0.4, 0.455, 0], [0.4, 0.455, 0]], rest: 0.6 },
    a_plant: { w: 0.66, h: 0.54, d: 0.66, block: 1 },
    a_totem: { w: 0.72, h: 1.92, d: 0.34, block: 1, ad: 1, pic: [[-1, 0.57, 0.855, 0, 1.24, 0.1085, 0], [-1, 0.57, 0.855, 0, 1.24, -0.1085, 1]] },
    w_exit: { w: 2.5, h: 2.6, d: 0.34, wall: 1, way: 1 },
    a_claw: { w: 0.86, h: 1.96, d: 0.9, block: 1, lit: 1, pic: [[10, 0.78, 0.165, 0, 1.84, 0.4405, 0]] },
    a_hock: { w: 1.22, h: 0.86, d: 2.2, block: 1 },
    a_change: { w: 0.56, h: 1.68, d: 0.46, block: 1, change: 1, pic: [[8, 0.44, 0.22, 0, 1.48, 0.2425, 0]] },
    a_prize: { w: 1.7, h: 1.03, d: 0.58, block: 1, top: [[0, 1.03, 0]], prize: 1 },
    a_stool: { w: 0.36, h: 0.72, d: 0.36, block: 1, low: 0.72, sit: [[0, 0.72, 0]], rest: 0.4 },
    a_esc: { w: 1.3, h: 1.02, d: 2.2, esc: 1 },
    // Level 5
    h_door: { w: 1, h: 2.4, d: 0.2, swing: 1, leaf: "h_door", tall: 2.33 },
    h_shut: { w: 1, h: 2.4, d: 0.1, fake: 1 },
    h_call: { w: 0.1, h: 0.22, d: 0.03, call: 1 },
    h_bed: { w: 1.9, h: 0.75, d: 2.16, block: 1, low: 0.64, sit: [[-0.5, 0.64, 0.4], [0.5, 0.64, 0.4]], rest: 1.35, lie: [0, 0.64, 0] },
    h_night: { w: 0.5, h: 0.62, d: 0.39, block: 1, top: [[0.13, 0.622, 0.05]], drawers: { model: "h_night_dr", at: [[0, 0.485, 0.178]], out: 0.26, in: [0, -0.055, -0.13] }, sound: "drawer" },
    h_lamp: { w: 0.33, h: 0.55, d: 0.33, lit: 1 },
    h_ward: { w: 1.3, h: 2.16, d: 0.6, block: 1, top: [], doors: { model: "h_ward_door", at: [[-0.61, 1.06, 0.285, 1], [0.61, 1.06, 0.285, -1]], max: 1.8 }, shelves: [[-0.35, 0.115, 0], [0.1, 0.115, 0.05], [0.4, 0.115, 0], [0, 1.735, 0], [-0.4, 1.735, 0.05]], store: 30, at: [0, 1, 0.1], sound: "locker" },
    h_desk: { w: 1.24, h: 0.765, d: 0.58, block: 1, top: [[-0.35, 0.766, 0.05], [0.35, 0.766, 0], [0, 0.766, -0.1]], drawers: { model: "h_desk_dr", at: [[0, 0.66, 0.245]], out: 0.3, in: [0, -0.04, -0.16] }, sound: "drawer" },
    h_wing: { w: 0.8, h: 1.17, d: 0.72, block: 1, low: 0.49, sit: [[0, 0.49, 0.08]], rest: 0.85 },
    h_sofa: { w: 1.96, h: 0.98, d: 0.84, block: 1, low: 0.5, sit: [[-0.5, 0.5, 0.08], [0.5, 0.5, 0.08]], rest: 0.95, lie: [0, 0.5, 0.05] },
    h_chair: { w: 0.42, h: 0.94, d: 0.45, block: 1, low: 0.52, sit: [[0, 0.52, 0.02]], rest: 0.6 },
    h_center: { w: 1.32, h: 0.77, d: 1.32, block: 1 },
    h_palm: { w: 0.46, h: 0.46, d: 0.46, block: 1 },
    h_recep: { w: 2.46, h: 1.1, d: 0.72, block: 1, top: [[0.6, 1.1, 0.1], [-0.15, 1.1, 0.12], [0.95, 1.1, 0]] },
    h_keys: { w: 1.74, h: 1.4, d: 0.25, wall: 1, y: 1.72 },
    h_art1: { w: 1.05, h: 0.82, d: 0.07, wall: 1, y: 1.75 },
    h_art2: { w: 1, h: 0.8, d: 0.07, wall: 1, y: 1.75 },
    h_art3: { w: 0.86, h: 0.7, d: 0.07, wall: 1, y: 1.75 },
    h_clock: { w: 0.52, h: 2.28, d: 0.32, block: 1 },
    h_bath: { w: 1.72, h: 0.63, d: 0.8, block: 1, low: 0.6, sit: [[0.1, 0.2, 0]], rest: 0.75 },
    h_sink: { w: 0.6, h: 0.92, d: 0.52, block: 1, tap: { at: [0, 0.93, -0.04], ml: 4e4 } },
    h_wc: { w: 0.4, h: 0.46, d: 0.62, block: 1, low: 0.46, sit: [[0, 0.46, 0.05]], rest: 0.3 },
    h_piano: { w: 1.5, h: 1, d: 1.85, block: 1, keys: 1 },
    h_book: { w: 1.24, h: 2.5, d: 0.4, block: 1 },
    h_fire: { w: 1.62, h: 1.11, d: 0.42, block: 1, lit: 1 },
    h_cart: { w: 1.16, h: 1.7, d: 0.62, block: 1 },
    h_btable: { w: 1.25, h: 0.75, d: 1.25, block: 1, lit: 1 },
    h_coffee: { w: 1.1, h: 0.46, d: 0.62, block: 1, top: [[0, 0.464, 0.1]] }
  };

  // src/world/hall.js
  var DECK = 4.14;
  var DECK2 = 7.2;
  var RISE = 0.18;
  var RUN = 0.28;
  var EVERY = 46;
  function isHall(seed, bx, bz) {
    if (bz >= POOLB - 1 || bz <= HOTB + 1 || Math.max(Math.abs(bx), Math.abs(bz)) < 2) return false;
    const h = (x, z) => hash(seed, x, z, 771) % EVERY === 0;
    if (!h(bx, bz)) return false;
    return !(h(bx - 1, bz) || h(bx, bz - 1) || h(bx - 1, bz - 1) || h(bx + 1, bz - 1));
  }
  var plans = /* @__PURE__ */ new Map();
  function hallPlan(seed, bx, bz) {
    const k = seed + ":" + bx + ":" + bz;
    if (plans.has(k)) return plans.get(k);
    let P = null;
    if (isHall(seed, bx, bz)) {
      const r = rand(seed, bx, bz, 772), v = r(), type = v < 0.42 ? "stairs" : v < 0.74 ? "house" : "both";
      P = { bx, bz, type, cols: [], decks: [], stairs: [], rails: [], house: null, spots: [] };
      const E = BL * PX, W0 = PX;
      const flight = (x, z, dir, w, y0, y1) => {
        const n = Math.round((y1 - y0) / RISE), len = n * RUN;
        P.stairs.push({ x, z, dir, w, y0, n });
        const s = [0, 1, 0, -1][dir], c = [1, 0, -1, 0][dir];
        return { x: x + s * len, z: z + c * len, len };
      };
      const rail = (x0, z0, x1, z1, y) => {
        if (Math.hypot(x1 - x0, z1 - z0) > 0.15) P.rails.push({ x0, z0, x1, z1, y });
      }, rails = (x0, z0, x1, z1, y, gaps2) => {
        const al = Math.abs(x1 - x0) > Math.abs(z1 - z0), a = al ? x0 : z0, b = al ? x1 : z1;
        let p = a;
        for (const [g0, g1] of [...gaps2].sort((q, w) => q[0] - w[0])) {
          if (g0 > p) al ? rail(p, z0, g0, z0, y) : rail(x0, p, x0, g0, y);
          p = Math.max(p, g1);
        }
        if (b > p) al ? rail(p, z0, b, z0, y) : rail(x0, p, x0, b, y);
      };
      if (type !== "house") {
        const D2 = 3.4, D22 = 3, both = type === "both" || r() < 0.6, sx = 10 + Math.round(r() * 26), w = 2.4, mid2 = both && type === "stairs" ? 18 + Math.round(r() * 10) : null;
        P.decks.push({ x0: W0, z0: W0, x1: E, z1: W0 + D2, y: DECK });
        const len = Math.round(DECK / RISE) * RUN, gapN = [[sx - w / 2, sx + w / 2]], gapS = [];
        flight(sx, W0 + D2 + len, 2, w, 0, DECK);
        if (both) {
          P.decks.push({ x0: W0, z0: E - D2, x1: E, z1: E, y: DECK });
          const s2 = 48 - sx;
          gapS.push([s2 - w / 2, s2 + w / 2]);
          flight(s2, E - D2 - len, 0, w, 0, DECK);
          if (mid2 != null && Math.abs(mid2 - sx) > 4 && Math.abs(mid2 - s2) > 4) {
            P.decks.push({ x0: mid2 - 1.1, z0: W0 + D2, x1: mid2 + 1.1, z1: E - D2, y: DECK });
            rails(mid2 - 1.1, W0 + D2, mid2 - 1.1, E - D2, DECK, []);
            rails(mid2 + 1.1, W0 + D2, mid2 + 1.1, E - D2, DECK, []);
            gapN.push([mid2 - 1.1, mid2 + 1.1]);
            gapS.push([mid2 - 1.1, mid2 + 1.1]);
          }
          rails(W0, E - D2, E, E - D2, DECK, gapS);
        }
        rails(W0, W0 + D2, E, W0 + D2, DECK, gapN);
        const up = r() < 0.5 ? 1 : 3, l2 = Math.round((DECK2 - DECK) / RISE) * RUN, x2 = up === 1 ? E - 3.4 - l2 : W0 + 3.4 + l2;
        const e = flight(x2, W0 + 0.8, up, 1.5, DECK, DECK2), dx0 = up === 1 ? e.x : W0, dx1 = up === 1 ? E : e.x;
        P.decks.push({ x0: dx0, z0: W0, x1: dx1, z1: W0 + D22, y: DECK2 });
        rail(dx0, W0 + D22, dx1, W0 + D22, DECK2);
        rail(up === 1 ? dx0 : dx1, W0 + 1.6, up === 1 ? dx0 : dx1, W0 + D22, DECK2);
        P.spots.push({ x: (dx0 + dx1) / 2, z: W0 + 0.5, y: DECK2, rich: 1, r: 0 }, { x: sx < 24 ? 40 : 8, z: W0 + 0.5, y: DECK, r: 0 });
        P.door = { x: (dx0 + dx1) / 2 + (up === 1 ? 0.9 : -0.9), z: W0, y: DECK2 };
        for (const s of P.stairs) s.w0 = s.w;
      }
      if (type !== "stairs") {
        const w = 44, d = 36, X = 92 + r.int(0, 14), Z3 = 104 + r.int(0, 18), f = r.int(0, 1) * 2;
        P.house = { X, Z: Z3, w, d, f, door: X + 20 + r.int(-4, 4), split: X + (r() < 0.5 ? 15 : 28), lit: r() < 0.8 };
      }
      const S = 5, blocked = (x, z) => {
        const a = (x - 2) * PX, b = (z - 2) * PX, c = (x + S + 2) * PX, d = (z + S + 2) * PX;
        if (P.house && x < P.house.X + P.house.w + 14 && x + S > P.house.X - 14 && z < P.house.Z + P.house.d + 14 && z + S > P.house.Z - 14) return true;
        for (const q of P.decks) if (a < q.x1 && c > q.x0 && b < q.z1 && d > q.z0) return true;
        for (const q of P.stairs) {
          const l = q.n * RUN, s = [0, 1, 0, -1][q.dir], g2 = [1, 0, -1, 0][q.dir], x0 = Math.min(q.x, q.x + s * l) - q.w / 2 - 0.5, x1 = Math.max(q.x, q.x + s * l) + q.w / 2 + 0.5, z0 = Math.min(q.z, q.z + g2 * l) - q.w / 2 - 0.5, z1 = Math.max(q.z, q.z + g2 * l) + q.w / 2 + 0.5;
          if (a < x1 && c > x0 && b < z1 && d > z0) return true;
        }
        return false;
      };
      const g = 42 + r.int(0, 3) * 4;
      for (let x = 36; x + S < 216; x += g) for (let z = 36; z + S < 216; z += g) if (!blocked(x, z)) P.cols.push([x, z, S]);
    }
    plans.set(k, P);
    if (plans.size > 400) plans.delete(plans.keys().next().value);
    return P;
  }
  var HOUSE = 9;
  var HDOOR = 10;
  var HWIN = 11;
  function drawHall(P, fill, WALL2) {
    for (const [x, z, s] of P.cols) fill(x, z, x + s, z + s, WALL2);
    const h = P.house;
    if (!h) return;
    const x1 = h.X + h.w, z1 = h.Z + h.d;
    fill(h.X, h.Z, x1, h.Z + 1, HOUSE);
    fill(h.X, z1 - 1, x1, z1, HOUSE);
    fill(h.X, h.Z, h.X + 1, z1, HOUSE);
    fill(x1 - 1, h.Z, x1, z1, HOUSE);
    fill(h.split, h.Z + 1, h.split + 1, z1 - 1, HOUSE);
    fill(h.split, h.Z + 20, h.split + 1, h.Z + 25, HDOOR);
    const fz = h.f ? h.Z : z1 - 1;
    fill(h.door, fz, h.door + 5, fz + 1, HDOOR);
    for (const [a, b] of [[h.X + 4, h.X + 10], [x1 - 10, x1 - 4]]) if (b < h.door - 1 || a > h.door + 6) fill(a, fz, b, fz + 1, HWIN);
    fill(h.X + 16, h.f ? z1 - 1 : h.Z, h.X + 22, h.f ? z1 : h.Z + 1, HWIN);
    for (const X of [h.X, x1 - 1]) fill(X, h.Z + 8, X + 1, h.Z + 14, HWIN);
  }
  var inHouse = (P, x, z) => {
    const h = P && P.house;
    return !!h && x > h.X * PX && x < (h.X + h.w) * PX && z > h.Z * PX && z < (h.Z + h.d) * PX;
  };

  // src/world/way.js
  var ROOM = { x0: 84, z0: 92, x1: 156, z1: 144 };
  var RINGW = 10;
  var RINGB = [[2, 0], [0, 2], [-2, 0], [0, -2], [2, 1], [2, -1], [-2, 1], [-2, -1], [1, 2], [-1, 2], [1, -2], [-1, -2]];
  var memo = /* @__PURE__ */ new Map();
  function wayBlock(seed) {
    let b = memo.get(seed);
    if (b) return b;
    const s = hash(seed, 0, 0, 9301) % 12;
    for (let i = 0; i < 12; i++) {
      b = RINGB[(s + i) % 12];
      if (!isHall(seed, b[0], b[1])) break;
    }
    if (memo.size > 40) memo.clear();
    memo.set(seed, b);
    return b;
  }
  var isWay = (seed, bx, bz) => {
    const b = wayBlock(seed);
    return b[0] === bx && b[1] === bz;
  };
  function carveWay(fill, OPEN2, WALL2, LINTEL2) {
    const { x0, z0, x1, z1 } = ROOM, g = RINGW + 1;
    fill(x0 - g, z0 - g, x1 + g, z1 + g, OPEN2);
    fill(x0 - 1, z0 - 1, x1 + 1, z1 + 1, WALL2);
    fill(x0, z0, x1, z1, OPEN2);
    fill(x0 + 5, z1, x0 + 14, z1 + 1, LINTEL2);
    fill(x1 - 14, z1, x1 - 5, z1 + 1, LINTEL2);
  }
  var inWay = (x, z, e = 0) => x > (ROOM.x0 - RINGW - 1) * PX - e && x < (ROOM.x1 + RINGW + 1) * PX + e && z > (ROOM.z0 - RINGW - 1) * PX - e && z < (ROOM.z1 + RINGW + 1) * PX + e;
  function wayThings(b, add, put) {
    const m = (v) => v * PX, X = m((ROOM.x0 + ROOM.x1) / 2), Z3 = m(ROOM.z0);
    add("w_exit", X, Z3, 0, {});
    const d = add("desk", m(ROOM.x1) - 1.5, Z3 + 0.42, 0, {});
    put(d, 0, "note", "t0", { n: 900 });
    put(d, 0, "chalk", "t1", {});
    add("chair", d.x - 0.15, d.z + 0.85, 1.9);
    const s = add("mattress", m(ROOM.x0) + 0.55, m(ROOM.z1) - 5.9 + 1.6, 1);
    const c = add("box", m(ROOM.x0) + 0.42, m(ROOM.z0) + 0.5, 0);
    put(c, 0, "wire", "s0", { c: 2 });
    put(c, 0, "scrap", "s1", { c: 2 });
    add("papers", X - 1.9, Z3 + 2.2, 1.2);
    void s;
    const mark = (x, z, n, y, k, v, sz, a = 0) => b.decals.push({ x, z, n, y, k, v, s: sz, a });
    mark(X - 2.5, Z3, 0, 1.62, "tally", 2, 0.62, 0.03);
    mark(X - 3.6, Z3, 0, 1.35, "tally", 1, 0.55, -0.05);
    mark(X - 3, Z3, 0, 1.05, "words", 5, 0.6, 0.02);
  }
  function wayArrows(b, seed) {
    const [wx, wz] = wayBlock(seed), D2 = Math.max(Math.abs(b.bx - wx), Math.abs(b.bz - wz));
    if (D2 > 2) return;
    const r = rand(seed, b.bx, b.bz, 9302), N = 240, own = !D2, tx = (wx - b.bx) * BLM + 24, tz = (wz - b.bz) * BLM + (own ? 29.5 : 24), n0 = own ? 9 : D2 === 1 ? 7 : 5, at = (x, z) => b.M[z * N + x], L = [];
    for (let i = 0; i < 900 && L.length < n0; i++) {
      const n = Math.floor(r() * 4), nx = [0, 1, 0, -1][n], nz = [1, 0, -1, 0][n], x = 6 + Math.floor(r() * 228), z = 6 + Math.floor(r() * 228);
      if (at(x, z) !== 1 || at(x + nx, z + nz) !== 0) continue;
      let ok = 1;
      for (let s = -4; s <= 4 && ok; s++) {
        if (at(x + nz * s, z + nx * s) !== 1) ok = 0;
        for (let k = 1; k <= 4 && ok; k++) if (at(x + nx * k + nz * s, z + nz * k + nx * s) !== 0) ok = 0;
      }
      if (!ok) continue;
      const X = (x + 0.5) * PX + nx * PX / 2, Z3 = (z + 0.5) * PX + nz * PX / 2;
      if (own && inWay(X, Z3, 0.1) && X > 16.9 && X < 31.1 && Z3 > 18.5 && Z3 < 28.7) continue;
      if (L.some((q) => Math.hypot(q[0] - X, q[1] - Z3) < 7) || b.props.some((p) => Math.hypot(p.x - X - nx * 0.4, p.z - Z3 - nz * 0.4) < 1.3)) continue;
      const dx = tx - X, dz = tz - Z3, side = dx * nz - dz * nx, out = dx * nx + dz * nz;
      if (Math.abs(side) < 2.5 || Math.abs(side) < Math.abs(out) * 0.5) continue;
      L.push([X, Z3]);
      b.decals.push({ x: X, z: Z3, n, y: 1.35 + 0.35 * r(), k: "arrow", v: side > 0 ? 0 : 1, s: 0.85 + 0.3 * r(), a: (r() - 0.5) * 0.14 });
    }
  }
  function valveSpot(seed, bx, bz, P) {
    if (hash(seed, bx, bz, 9311) % 2) return null;
    const r = rand(seed, bx, bz, 9312);
    for (let i = 0; i < 160; i++) {
      const x = 2 + r() * 44, z = 2 + r() * 44, d = P.low(x, z);
      if (d < 24 || d > 32) continue;
      if ([[0.5, 0], [-0.5, 0], [0, 0.5], [0, -0.5]].some(([a, c]) => P.low(x + a, z + c) !== d)) continue;
      if (P.cols.some((q) => Math.hypot(q[0] - x, q[1] - z) < 1.2) || P.spiral.some((q) => Math.hypot(q.x - x, q.z - z) < 3)) continue;
      return { x, z, d };
    }
    return null;
  }

  // src/world/furnish.js
  var TIER = {};
  for (const k in ITEMS) (TIER[ITEMS[k].tier] = TIER[ITEMS[k].tier] || []).push(k);
  var FOOD = ["bar", "bar", "crackers", "can_beans", "can_beans", "can_peaches", "can_soup", "fruit", "cookies", "crisps", "ration"];
  var TOOLS = ["chalk", "torch", "pencil", "battery", "notebook", "compass", "coin", "glow", "aid", "note", "glow", "battery"];
  function guarded(seed, bx, bz, guard) {
    const n = Math.max(2, Math.round(guard / 48)), gx = Math.floor((bx + 1) / n), gz = Math.floor((bz + 1) / n);
    let q = hash(seed, gx, gz, 901);
    let ox = q % n, oz = (q >>> 8) % n;
    if (gx * n - 1 + ox === 0 && gz * n - 1 + oz === 0) ox = (ox + 1) % n;
    return gx * n - 1 + ox === bx && gz * n - 1 + oz === bz;
  }
  function furnish(b, diff) {
    const r = rand(b.seed, b.bx, b.bz, 3), P = b.props = [], M = b.M, used = new Uint8Array(BL * BL), id = () => b.bx + "," + b.bz + "," + P.length;
    b.decals = [];
    b.holes = [];
    const px = (x, z) => x < 0 || z < 0 || x >= BL || z >= BL ? WALL : M[z * BL + x], ok = (x0, z0, x1, z1) => {
      for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) if (px(x, z) !== OPEN || used[z * BL + x]) return false;
      return true;
    }, take = (x0, z0, x1, z1) => {
      for (let z = Math.max(0, z0); z < Math.min(BL, z1); z++) for (let x = Math.max(0, x0); x < Math.min(BL, x1); x++) used[z * BL + x] = 1;
    };
    b.doors.forEach((d) => take(Math.floor(d.x - 5), Math.floor(d.z - 5), Math.ceil(d.x + 5), Math.ceil(d.z + 5)));
    if (!b.bx && !b.bz) take(100, 100, 140, 140);
    if (b.way) take(72, 80, 168, 156);
    const add = (k, x, z, rot, o) => {
      const p = { id: id(), k, x, z, r: rot, v: Math.floor(r() * 1e3), ...o };
      P.push(p);
      return p;
    };
    const against = (q, k, gap = 0.02, tries = 26) => {
      const f = F[k], W = Math.ceil((f.w + 0.06) / PX), Dp = Math.max(1, Math.ceil((f.d + gap) / PX)), front = f.wall && !f.block ? 2 : 4;
      for (let t = 0; t < tries; t++) {
        const n = Math.floor(r() * 4), v = n % 2, w = v ? q.z1 - q.z0 : q.x1 - q.x0;
        if (w < W + 1) continue;
        const a = (v ? q.z0 : q.x0) + Math.floor(r() * (w - W + 1));
        let line = n === 0 ? q.z0 : n === 2 ? q.z1 : n === 1 ? q.x0 : q.x1;
        let back = true;
        for (let i = 0; i < W; i++) {
          const c2 = v ? px(n === 1 ? line - 1 : line, a + i) : px(a + i, n === 0 ? line - 1 : line);
          if (c2 !== WALL && c2 !== 9) {
            back = false;
            break;
          }
        }
        if (!back && !(line === BL && (n === 2 || n === 3))) continue;
        if (line === BL) continue;
        const D2 = Dp + front, box = v ? n === 1 ? [line, a, line + D2, a + W] : [line - D2, a, line, a + W] : n === 0 ? [a, line, a + W, line + D2] : [a, line - D2, a + W, line];
        if (!ok(...box)) continue;
        const s = f.d / 2 + gap, c = (a + W / 2) * PX, L = line * PX, back0 = f.wall ? 3e-3 : s;
        const x = v ? L + (n === 1 ? back0 : -back0) : c, z = v ? c : L + (n === 0 ? back0 : -back0);
        const fp = v ? n === 1 ? [line, a, line + Dp + 1, a + W] : [line - Dp - 1, a, line, a + W] : n === 0 ? [a, line, a + W, line + Dp + 1] : [a, line - Dp - 1, a + W, line];
        if (f.wall && !f.block) take(...v ? [box[0], box[1], box[2], box[3]] : box);
        else take(...fp);
        return { x, z, n };
      }
      return null;
    };
    const wall = (q, k, o, gap) => {
      const s = against(q, k, gap);
      return s ? add(k, s.x, s.z, s.n, o) : null;
    };
    const loose = (q, k, o, m = 4) => {
      for (let t = 0; t < 16; t++) {
        const x = q.x0 + 2 + Math.floor(r() * (q.x1 - q.x0 - 4)), z = q.z0 + 2 + Math.floor(r() * (q.z1 - q.z0 - 4));
        if (!ok(x - m, z - m, x + m, z + m)) continue;
        take(x - 2, z - 2, x + 2, z + 2);
        return add(k, x * PX, z * PX, r() * 4, o);
      }
      return null;
    };
    const put = (p, list, k, slot, extra) => {
      (p.loot = p.loot || []).push({ u: p.id + ":" + p.loot.length, k, s: slot, ...extra });
    };
    const any = () => {
      const t = weighted(r, LOOT.tiers);
      return r.pick(TIER[t]);
    };
    const things = (p, chance, pool2) => {
      const f = F[p.k], slots = [];
      if (f.drawers) f.drawers.at.forEach((_, i) => slots.push("d" + i));
      if (f.doors && f.shelves || f.flaps || f.openShelf) f.shelves.forEach((_, i) => slots.push("s" + i));
      if (f.top && !f.doors) f.top.forEach((_, i) => slots.push("t" + i));
      for (const s of slots) if (r() < chance * diff.loot * (s[0] === "t" ? 0.35 : 1) / Math.sqrt(slots.length)) put(p, 0, pool2 ? r.pick(pool2) : any(), s, {});
      return p;
    };
    const deco = (q, k, n, p) => {
      for (let i = 0; i < n; i++) if (r() < p) wall(q, k);
    };
    const rooms = b.rooms.filter((q) => !q.hall && Math.min(q.x1 - q.x0, q.z1 - q.z0) >= 10), small = rooms.filter((q) => q.big < 900), shuffle = (L) => {
      for (let i = L.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [L[i], L[j]] = [L[j], L[i]];
      }
      return L;
    };
    shuffle(small);
    const nextRoom = () => {
      while (small.length) {
        const q = small.pop();
        if (!q.use && !(q.x0 < 150 && q.x1 > 90 && q.z0 < 150 && q.z1 > 90 && !b.bx && !b.bz)) return q;
      }
      return null;
    };
    const ROOM2 = {
      break: (q) => {
        q.use = "break";
        if (r() < 0.75) {
          const v = wall(q, "vending", {}, 0.05);
          if (v) {
            v.stock = [];
            const n = r() < 0.72 ? r.int(1, 3) : 0;
            for (let i = 0; i < n; i++) v.stock.push(r.pick(SNACKS));
            v.power = r() < 0.8;
          }
        }
        if (r() < 0.6) {
          const c = wall(q, r() < 0.72 ? "cooler" : "fountain", {}, 0.03);
          if (c) c.left = r() < 0.22 ? 0 : 0.15 + 0.85 * r();
        }
        for (let i = r.int(0, 3); i-- > 0; ) loose(q, "chair");
        const d = wall(q, "desk");
        if (d) things(d, 0.5, [...FOOD, "coin", "water"]);
        if (r() < 0.5) wall(q, "bin");
        wall(q, "clock");
      },
      supply: (q) => {
        q.use = "supply";
        const n = r.int(1, 3);
        for (let i = 0; i < n; i++) {
          const s = wall(q, "shelf");
          if (s) things(s, 0.55);
        }
        for (let i = r.int(1, 4); i-- > 0; ) {
          const s = wall(q, "box", {}, 0.05);
          if (s) things(s, 0.5);
        }
        if (r() < 0.45) {
          const s = wall(q, "locker");
          if (s) things(s, 0.6, [...FOOD, ...TOOLS, "water", "water", "almond", "satchel"]);
        }
      },
      maint: (q) => {
        q.use = "maint";
        wall(q, "panel");
        if (r() < 0.8) wall(q, "panel");
        wall(q, "vent");
        const s = wall(q, r() < 0.5 ? "locker" : "shelf");
        if (s) things(s, 0.5, [...TOOLS, "water", "bar", "jug"]);
        if (r() < 0.6) loose(q, "wires", { hole: 1 });
        if (r() < 0.4) loose(q, "sign");
      },
      office: (q) => {
        q.use = "office";
        for (let i = r.int(1, 3); i-- > 0; ) {
          const d = wall(q, "desk");
          if (d) {
            things(d, 0.42, ["pencil", "notebook", "coin", "torch", "bar", "note", "chalk", "battery", "map", "compass"]);
            if (r() < 0.35) add("phone", d.x, d.z, d.r, { on: d.id, y: 0.752, dx: -0.4, dz: 0 });
          }
        }
        for (let i = r.int(1, 3); i-- > 0; ) {
          const s = wall(q, "cabinet");
          if (s) things(s, 0.3, ["note", "note", "pencil", "notebook", "coin", "bar", "map"]);
        }
        for (let i = r.int(1, 3); i-- > 0; ) loose(q, "chair");
        if (r() < 0.6) loose(q, "papers", {}, 2);
        wall(q, "clock");
        if (r() < 0.5) wall(q, "bin");
      },
      rest: (q) => {
        q.use = "rest";
        const s = r() < 0.5 ? wall(q, "couch", {}, 0.04) : wall(q, "mattress", {}, 0.05);
        if (s && r() < 0.6) {
          const c = wall(q, "box", {}, 0.05);
          if (c) things(c, 0.45);
        }
        if (r() < 0.35) loose(q, "papers", {}, 2);
        if (r() < 0.6 && s) floorItem(q, r.pick(["note", "note", "water", "glow", "torch"]));
      },
      camp: (q) => {
        q.use = "camp";
        const s = wall(q, "mattress", {}, 0.05);
        for (let i = r.int(1, 2); i-- > 0; ) {
          const c = wall(q, "box", {}, 0.05);
          if (c) things(c, 0.5);
        }
        floorItem(q, "note");
        if (r() < 0.25) floorItem(q, r() < 0.3 ? "pack" : "satchel");
        mark(q, "tally");
        mark(q, r.pick(["words", "arrow"]));
        if (r() < 0.6) loose(q, "papers", {}, 2);
      },
      odd: (q) => {
        q.use = "odd";
        const v = r();
        if (v < 0.3) {
          const cx = (q.x0 + q.x1) / 2, cz = (q.z0 + q.z1) / 2, n = r.int(5, 9);
          for (let i = 0; i < n; i++) {
            const a = i / n * 6.283, x = Math.round(cx + Math.cos(a) * 6.5), z = Math.round(cz + Math.sin(a) * 6.5);
            if (ok(x - 1, z - 1, x + 2, z + 2)) {
              take(x - 1, z - 1, x + 2, z + 2);
              add("chair", x * PX, z * PX, (Math.atan2(-Math.cos(a), -Math.sin(a)) / (Math.PI / 2) + 4) % 4);
            }
          }
        } else if (v < 0.5) {
          const s = wall(q, "chair", {}, 0.12);
          if (s) s.r = (s.r + 2) % 4;
        } else if (v < 0.7) {
          for (let i = r.int(3, 6); i-- > 0; ) wall(q, "clock");
        } else if (v < 0.85) loose(q, "phone", { ring: 1 }, 3);
        else for (let i = r.int(4, 7); i-- > 0; ) loose(q, "sign", {}, 3);
      }
    };
    const floorItem = (q, k) => {
      for (let t = 0; t < 20; t++) {
        const x = q.x0 + 1 + Math.floor(r() * (q.x1 - q.x0 - 2)), z = q.z0 + 1 + Math.floor(r() * (q.z1 - q.z0 - 2));
        if (!ok(x, z, x + 1, z + 1)) continue;
        const p = add("spot", x * PX + 0.1, z * PX + 0.1, 0);
        put(p, 0, k, "f", { a: r() * 6.28 });
        return p;
      }
    };
    const mark = (q, kind) => {
      const s = against(q, "vent", 0, 12);
      if (s) b.decals.push({ x: s.x, z: s.z, n: s.n, y: 1.25 + 0.45 * r(), k: kind, v: Math.floor(r() * 64), s: 0.7 + 0.5 * r(), a: (r() - 0.5) * 0.16 });
    };
    const must = guarded(b.seed, b.bx, b.bz, diff.guard), near = Math.abs(b.bx) + Math.abs(b.bz) === 0;
    if (must) {
      const q = nextRoom() || shuffle(rooms.filter((q2) => !q2.use && (b.bx || b.bz)))[0] || rooms.find((q2) => !q2.use);
      if (q) {
        ROOM2.supply(q);
        q.must = 1;
        const spots = P.filter((p) => p.loot || F[p.k].shelves);
        let s = P.find((p) => p.k === "shelf") || P.find((p) => p.k === "box") || wall(q, "shelf") || wall(q, "box");
        if (s) for (const [i, k] of ["water", r.pick(FOOD), "water", r.pick(FOOD)].entries()) {
          if (i > 1 && r() > 0.5 * diff.loot) continue;
          const free = F[s.k].shelves.map((_, j) => "s" + j).filter((j) => !(s.loot || []).some((l) => l.s === j));
          s.keep = 1;
          if (free.length) put(s, 0, k, r.pick(free), { keep: 1 });
          else {
            const o = floorItem(q, k);
            if (o) o.keep = 1;
          }
        }
        else for (const k of ["water", r.pick(FOOD)]) {
          const o = floorItem(q, k);
          if (o) o.keep = 1;
        }
      }
    }
    const odds = b.st === "office" ? { office: 3.2, break: 1, supply: 0.3, rest: 0.4, odd: 0.4, maint: 0.4, camp: 0 } : { office: 0.24, break: 0.3, supply: near ? 0 : 0.14, rest: 0.34, odd: 0.18, maint: 0.24, camp: 0.13 };
    for (const k in odds) {
      let n = odds[k];
      while (n > 0) {
        if (r() < n) {
          const q = nextRoom();
          if (q) ROOM2[k](q);
        }
        n -= 1;
      }
    }
    if (r() < 0.055) {
      const L = P.filter((p) => F[p.k] && (F[p.k].drawers || F[p.k].flaps || F[p.k].doors && F[p.k].shelves));
      if (L.length) {
        const p = r.pick(L), f = F[p.k], n = f.drawers ? f.drawers.at.length : f.shelves.length, s = (f.drawers ? "d" : "s") + r.int(0, n - 1);
        if (!(p.loot || []).some((l) => l.s === s)) put(p, 0, "watch", s, {});
      }
    }
    rooms.forEach((q) => {
      if (q.use) return;
      const v = r();
      if (v < 0.03) loose(q, "chair");
      else if (v < 0.045) wall(q, "cabinet");
      else if (v < 0.058) wall(q, "box", {}, 0.05);
      else if (v < 0.066) loose(q, "papers", {}, 2);
      else if (v < 0.074) loose(q, "sign", {}, 3);
      else if (v < 0.079) floorItem(q, r.pick(["coin", "chalk", "pencil", "note", "bar"]));
    });
    P.forEach((p) => {
      if (!p.loot && (p.k === "cabinet" || p.k === "box") && r() < 0.25) things(p, 0.3);
    });
    b.rooms.forEach((q) => {
      if (r() < 0.13) wall(q, "outlet");
      if (r() < 0.035) wall(q, "vent");
      if (r() < 0.018 && !q.use) wall(q, "panel");
      if (r() < 0.05) mark(q, r.pick(["number", "number", "arrow", "words", "cross", "tally"]));
      if (r() < 0.1) mark(q, "tear");
      if (!b.hall && r() < 0.012 && q.big > 150) {
        const l = b.lamps.find((l2) => b.R[l2.z * BL + l2.x] === q.n);
        if (l) add("exit", l.x * PX, (l.z + 5) * PX, r.int(0, 3), { y: H - 5e-3 });
      }
    });
    const lampAt = (x, z) => b.lamps.some((l) => Math.abs(l.x * PX - x) < 1 && Math.abs((l.z + 1.5) * PX - z) < 0.7), dens = b.hall ? 0 : b.dark ? 26 : 11;
    for (let i = 0; i < dens; i++) {
      const x = r.int(1, 79) * 0.6 - 0.3, z = r.int(1, 79) * 0.6 - 0.3, X = Math.floor(x / PX), Z3 = Math.floor(z / PX);
      let c = true;
      for (let a = -2; a <= 2 && c; a++) for (let d = -2; d <= 2; d++) if (px(X + a, Z3 + d) !== OPEN) {
        c = false;
        break;
      }
      if (!c || lampAt(x, z)) continue;
      b.holes.push({ x, z, v: r.int(0, 99) });
      if (r() < 0.4 && ok(X - 1, Z3 - 1, X + 2, Z3 + 2)) add("tile_bad", x + 0.1, z - 0.08, r() * 4);
      if (r() < 0.3) add("wires", x, z, r() * 4);
    }
    if (b.hall) {
      for (const s of b.hall.spots) {
        const p = add(s.rich ? "shelf" : "box", s.x, s.z + 0.1, s.r, { y: s.y });
        things(p, s.rich ? 1.6 : 1);
        if (s.rich) {
          const c = add("couch", s.x + (s.x < 24 ? 1.35 : -1.35), s.z + 0.25, 0, { y: s.y });
          c.v = 1;
        }
      }
      const h = b.hall.house;
      if (h) {
        const A = { x0: h.X + 1, z0: h.Z + 1, x1: h.split, z1: h.Z + h.d - 1 }, B = { x0: h.split + 1, z0: h.Z + 1, x1: h.X + h.w - 1, z1: h.Z + h.d - 1 }, big = A.x1 - A.x0 > B.x1 - B.x0 ? A : B, sm4 = big === A ? B : A;
        take(h.split - 5, h.Z + 19, h.split + 6, h.Z + 26);
        take(h.door - 1, h.Z - 6, h.door + 6, h.Z + 6);
        take(h.door - 1, h.Z + h.d - 6, h.door + 6, h.Z + h.d + 6);
        wall(big, "couch", {}, 0.04);
        const d = wall(big, "desk");
        if (d) things(d, 0.8, ["note", "coin", "bar", "map", "pencil", "cookies"]);
        const s = wall(big, "shelf");
        if (s) things(s, 1.3);
        wall(big, "clock");
        loose(big, "chair");
        loose(big, "chair");
        wall(sm4, "mattress", {}, 0.05);
        const c = wall(sm4, "cabinet");
        if (c) things(c, 0.8);
        const x = wall(sm4, "box", {}, 0.05);
        if (x) things(x, 1.2);
        if (r() < 0.5) floorItem(sm4, "note");
        if (r() < 0.4) {
          const t = d || s;
          if (t && t.k === "desk") add("phone", t.x, t.z, t.r, { on: t.id, y: 0.752, dx: -0.4, dz: 0, ring: r() < 0.5 ? 1 : 0 });
        }
      }
    }
    b.doors.forEach((d) => {
      if (d.w === 5 && d.th === 1 && r() < (b.st === "office" ? 0.4 : 0.07)) add("door", d.x * PX, d.z * PX, d.az ? 1 : 0, { open: r() < 0.7 ? 0.25 + 1.5 * r() : 0, side: r() < 0.5 ? 1 : -1 });
    });
    const few = (s, n) => hash(b.seed, b.bx * 977 + b.bz, n, s) / 4294967296;
    P.forEach((p, i) => {
      if (p.stock) p.stock = p.stock.filter((_, j) => few(41 + j, i) < 0.5);
      if (p.keep) return;
      if (p.k === "shelf" && few(31, i) < 0.62) {
        p.cut = 1;
        return;
      }
      if (p.loot) {
        p.loot = p.loot.filter((l, j) => l.keep || !ITEMS[l.k].eat || few(51 + j, i) > 0.55);
        if (p.k === "spot" && !p.loot.length) p.cut = 1;
      }
    });
    b.props = P.filter((p) => !p.cut);
    if (b.way) {
      b.decals = b.decals.filter((d) => !inWay(d.x, d.z, 0.3));
      b.holes = b.holes.filter((d) => !inWay(d.x, d.z, 0.3));
      wayThings(b, add, put);
      b.props = P.filter((p) => !p.cut);
    }
    wayArrows(b, b.seed);
    P.forEach((p) => {
      if (p.on) {
        const t = P.find((q) => q.id === p.on), a = t.r * Math.PI / 2;
        p.x = t.x + Math.cos(a) * p.dx + Math.sin(a) * p.dz;
        p.z = t.z - Math.sin(a) * p.dx + Math.cos(a) * p.dz;
      }
      (p.loot || []).forEach((l) => {
        if (l.k === "note" && l.n == null) l.n = Math.floor(r() * NOTES.length);
        if (l.k === "coin") l.c = r.int(1, 4);
        if (l.k === "glow") l.c = r.int(1, 3);
        if (l.k === "torch") l.q = Math.round((0.25 + 0.7 * r()) * 100) / 100;
        if (l.k === "map") {
          l.n = r.int(0, 2);
          l.m = [Math.round(b.bx * 48 + p.x), Math.round(b.bz * 48 + p.z)];
        }
        if (ITEMS[l.k].drink && r() < 0.3) l.q = Math.round((0.3 + 0.6 * r()) * 100) / 100;
        if (ITEMS[l.k].spoils) l.f = 1;
      });
    });
  }

  // src/world/pool.js
  var CELL = 80;
  var TW = 3;
  var CM = 0.05;
  var COLR = 0.4456;
  var isPool = (bz) => bz >= POOLB && bz < HILB;
  var DEEP = 25;
  var inside = (P, x, z) => {
    let o = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > z !== P[j][1] > z && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) o = !o;
    return o;
  };
  function basin(poly, deep, sd, base) {
    const X = poly.map((p) => p[0]), Z3 = poly.map((p) => p[1]), e = [Math.min(...Z3), Math.max(...X), Math.max(...Z3), Math.min(...X)][sd], v = sd === 0 ? (x, z) => z - e : sd === 1 ? (x, z) => e - x : sd === 2 ? (x, z) => e - z : (x, z) => x - e, n = Math.round((deep - base) / 5) - 1, cut = [], d = [];
    for (let i = 0; i < n; i++) {
      cut.push(0.62 + i * 0.42);
      d.push(base + 5 * (i + 1));
    }
    d.push(deep);
    const at = (q) => {
      let i = 0;
      while (i < n && q >= cut[i]) i++;
      return d[i];
    };
    return { poly, deep, sd, base, cut, d, v, at, e, x0: Math.min(...X), x1: Math.max(...X), z0: Math.min(...Z3), z1: Math.max(...Z3) };
  }
  var mid = (gx, gz) => (gx % 3 + 3) % 3 === 1 && (gz % 3 + 3) % 3 === 1;
  function outsideAt(seed, gx, gz) {
    if (mid(gx, gz) || gz <= POOLB * 3) return false;
    const h = hash(seed, gx, gz, 3730);
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) if ((a || b) && !mid(gx + a, gz + b)) {
      const q = hash(seed, gx + a, gz + b, 3730);
      if (q < h || q === h && (b < 0 || !b && a < 0)) return false;
    }
    return true;
  }
  var DX = [0, 1, 0, -1];
  var DZ = [-1, 0, 1, 0];
  function hallKind(seed, gx, gz) {
    if (outsideAt(seed, gx, gz)) return { kind: "out", S: -1 };
    const bx = Math.floor(gx / 3), bz = Math.floor(gz / 3), h = hash(seed, gx, gz, 3704), k = hash(seed, gx, gz, 3702) % 1e3 / 1e3, w = [0, 1, 2, 3].filter((d) => outsideAt(seed, gx + DX[d], gz + DZ[d])), S = w.length ? w[0] : -1;
    if (mid(gx, gz) && hash(seed, bx >> 1, bz >> 1, 3703) % 4 === (bx & 1) + 2 * (bz & 1)) return { kind: "exit", S };
    if (w.length === 1 && h % 7 < 3) return { kind: "canal", S };
    if (w.length === 1 && h % 7 < 5) return { kind: "arcade", S };
    return { kind: k < 0.36 ? "big" : k < 0.52 ? "flood" : k < 0.7 ? "cols" : k < 0.82 ? "play" : k < 0.88 ? "steps" : "spiral", S };
  }
  var LONG = /* @__PURE__ */ new Set(["canal", "arcade"]);
  var SPAN = CELL - TW;
  var INW = 30;
  function gateOf(seed, gx, gz, s) {
    const A = hallKind(seed, gx, gz), B = hallKind(seed, s ? gx : gx - 1, s ? gz - 1 : gz);
    if (A.kind === "out") return { out: 1, open: [], hall: B };
    if (B.kind === "out") return { out: 2, open: [], hall: A };
    if (s && gz === POOLB * 3) return { out: 0, open: [] };
    const across = (q) => LONG.has(q.kind) && q.S % 2 === 0 !== !!s ? q.S === 0 || q.S === 3 ? 1 : 2 : 0, a = across(A), b = across(B);
    if (a || b) return { out: 0, open: a && b && a !== b ? [[33, 44]] : (a || b) === 1 ? [[10, 20], [46, 66]] : [[SPAN - 66, SPAN - 46], [SPAN - 20, SPAN - 10]] };
    const v = hash(seed, gx, gz, 3710 + s) % 1e3 / 1e3, h = hash(seed, gx, gz, 3704), open = [];
    if (v < 0.64) {
      const n = 1 + (h >>> 3 + s) % 3, w = [22, 18, 14][n - 1], gap = (SPAN - n * w) / (n + 1);
      for (let k = 0; k < n; k++) {
        const p = Math.round(gap + k * (w + gap));
        open.push([p, p + w]);
      }
    } else {
      const w = (SPAN - 16 - 12) / 4;
      for (let k = 0; k < 4; k++) open.push([8 + Math.round(k * (w + 4)), 8 + Math.round(k * (w + 4) + w)]);
    }
    return { out: 0, open };
  }
  var ROUND = 1.45;
  var plans2 = /* @__PURE__ */ new Map();
  function poolPlan(seed, bx, bz) {
    const key = seed + ":" + bx + ":" + bz;
    if (plans2.has(key)) return plans2.get(key);
    const P = { bx, bz, cells: [], gates: [], cols: [], exit: null, wins: [], spiral: [], doors: [], stairs: [] };
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
      const gx = bx * 3 + i, gz = bz * 3 + j, x0 = i * CELL + TW, z0 = j * CELL + TW, x1 = (i + 1) * CELL, z1 = (j + 1) * CELL, h = hash(seed, gx, gz, 3704), { kind, S } = hallKind(seed, gx, gz), r = rand(seed, gx, gz, 3705);
      const c = { n: j * 3 + i, gx, gz, i, j, x0, z0, x1, z1, kind, S, h, base: kind === "flood" ? 5 : 0, pools: [], sky: [], areas: [] };
      P.cells.push(c);
      for (const s of [0, 1]) {
        const g = gateOf(seed, gx, gz, s), a0 = s ? x0 : z0;
        P.gates.push({ s, line: s ? z0 - TW : x0 - TW, a0, open: g.open.map((q) => [q[0] + a0, q[1] + a0]), out: g.out, cell: c });
        if (g.out) windows(P, g.hall.kind, hash(seed, gx, gz, 3712 + s), s, s ? z0 - TW : x0 - TW, a0, g.out === 1 ? 0 : 1);
      }
      if (kind === "out") continue;
      const X0 = x0 * PX, Z0 = z0 * PX, X1 = x1 * PX, Z1 = z1 * PX, mx = (X0 + X1) / 2, mz = (Z0 + Z1) / 2, sd = (h >>> 5) % 4, L = SPAN * PX / 2;
      c.sd = sd;
      c.slide = kind === "big" && h % 5 < 2;
      const curve = (cx, cz, hx, hz, wave, bay) => {
        const o = [], a1 = r() * 6.28, a2 = r() * 6.28, pw = 2.5 + r() * 1.3, N = 64, ba = [-Math.PI / 2, 0, Math.PI / 2, Math.PI][(sd + 1) % 4] + (r() - 0.5) * 0.5;
        for (let q = 0; q < N; q++) {
          const a = q / N * 6.28318, C = Math.cos(a), E = Math.sin(a);
          let R2 = 1 / Math.pow(Math.pow(Math.abs(C), pw) + Math.pow(Math.abs(E), pw), 1 / pw);
          R2 *= 1 - wave * (0.5 + 0.5 * Math.sin(2 * a + a1)) - wave * 0.7 * (0.5 + 0.5 * Math.sin(3 * a + a2));
          if (bay) {
            const d = Math.atan2(Math.sin(a - ba), Math.cos(a - ba));
            R2 *= 1 - bay * Math.exp(-d * d / 0.16);
          }
          o.push([cx + C * R2 * hx, cz + E * R2 * hz]);
        }
        if (bay) {
          const R2 = 1 - bay;
          c.bay = [cx + Math.cos(ba) * hx * (R2 + 0.19), cz + Math.sin(ba) * hz * (R2 + 0.19)];
        }
        return o;
      }, ring2 = (cx, cz, R2, n = 64) => {
        const o = [];
        for (let q = 0; q < n; q++) o.push([cx + Math.cos(q / n * 6.28318) * R2, cz + Math.sin(q / n * 6.28318) * R2]);
        return o;
      };
      const box = (a, b, d, e, q) => {
        const o = [];
        for (const [cx, cz, t] of [[d - q, b + q, -Math.PI / 2], [d - q, e - q, 0], [a + q, e - q, Math.PI / 2], [a + q, b + q, Math.PI]]) for (let k = 0; k <= 6; k++) o.push([cx + Math.cos(t + k / 12 * Math.PI) * q, cz + Math.sin(t + k / 12 * Math.PI) * q]);
        return o;
      };
      if ((h >>> 9) % 9 && !LONG.has(kind) && kind !== "spiral") c.sky.push([8.4, 8.4]);
      if (kind === "big") {
        const m = c.slide ? 2.35 : 1.5 + r() * 0.8, bay = !c.slide && r() < 0.62 ? 0.42 : 0;
        c.pools.push(basin(curve(mx, mz, L - m, L - m, 0.05, bay), DEEP, sd, 0));
        if (bay) P.cols.push(c.bay);
      } else if (kind === "cols") {
        c.pools.push(basin(curve(mx, mz, L - 1.6, L - 1.6, 0.1, 0), DEEP, sd, 0));
        for (const [a, b] of [[2.2, 2.2], [14.6, 2.2], [2.2, 14.6], [14.6, 14.6], [8.4, 4.5], [4.5, 8.4], [12.3, 8.4], [8.4, 12.3]]) if (r() < 0.92) P.cols.push([X0 - 0.6 + a, Z0 - 0.6 + b]);
      } else if (kind === "flood") {
        if (h % 3) c.pools.push(basin(curve(mx, mz, L - 3.4, L - 3.4, 0.08, 0), DEEP + 5, sd, 5));
        if (h % 2) for (const a of [2.6, 14.2]) for (const b of [2.6, 14.2]) P.cols.push([X0 - 0.6 + a, Z0 - 0.6 + b]);
      } else if (kind === "steps" || kind === "spiral") {
        const n = kind === "steps" ? 5 : 4;
        for (let q = 0; q < n; q++) {
          const b = basin(ring2(mx, mz, (n === 5 ? 6 : 6.2) - q * (n === 5 ? 0.62 : 0.55)), 5 * (q + 1), 0, 5 * q);
          b.cut = [];
          b.d = [5 * (q + 1)];
          c.pools.push(b);
        }
        c.nest = true;
        if (n === 4) P.spiral.push({ x: mx, z: mz, r: SPIRAL.r0, k: (h >>> 7) % 4, a0: (h >>> 7) % 4 * Math.PI / 2 - (SPIRAL.n - 1) * SPIRAL.turn - SPIRAL.land * 0.72, c });
      } else if (kind === "play") c.pools.push(basin(curve(mx + 3.2, mz, 3.3, 5.6, 0.06, 0), 15, 3, 0));
      if (LONG.has(kind)) {
        const low = S === 0 || S === 3, tf = (u, v) => S === 0 ? [X0 + u, Z0 + v] : S === 2 ? [X0 + u, Z1 - v] : S === 3 ? [X0 + v, Z0 + u] : [X1 - v, Z0 + u], R4 = (u0, v0, u1, v1, q) => {
          const a = tf(u0, v0), b = tf(u1, v1);
          return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), q];
        }, w = INW * PX, far2 = 2 * L, line = low ? (S === 0 ? z0 : x0) + INW : (S === 2 ? z1 : x1) - INW - TW, a0 = S % 2 ? z0 : x0, e = h & 16 ? 5 : SPAN - 19;
        c.tf = tf;
        P.gates.push({ s: S % 2 ? 0 : 1, line, a0, open: [[a0 + e, a0 + e + 14]], out: 0, cell: c, inner: 1 });
        c.areas.push(R4(0, 0, far2, w, 1.2), R4(0, w + 0.6, far2, far2, ROUND));
        const end = h & 16 ? S % 2 ? 2 : 1 : S % 2 ? 0 : 3;
        if (kind === "canal") c.pools.push(basin(box(...R4(0.9, 1.9, far2 - 0.9, 4.1, 0.35)), 15, end, 0));
        else c.pools.push(basin(box(...R4(0.8, 0.95, far2 - 0.8, w - 0.55, 0.5)), DEEP, end, 0));
        const m = tf(L, w + 0.6 + (far2 - w - 0.6) / 2);
        c.pools.push(basin(ring2(m[0], m[1], 2.7), 15, (S + 2) % 4, 0));
        c.sky.push([m[0] - X0 + 0.6, m[1] - Z0 + 0.6]);
      } else c.areas.push([X0, Z0, X1, Z1, ROUND]);
    }
    const G = (gx, gz, s) => {
      const g = gateOf(seed, gx, gz, s);
      return g.open.map((q) => [q[0] * PX, q[1] * PX]);
    };
    for (const c of P.cells) {
      if (c.kind === "out") continue;
      const X0 = c.x0 * PX, Z0 = c.z0 * PX, side = [G(c.gx, c.gz, 1), G(c.gx + 1, c.gz, 0), G(c.gx, c.gz + 1, 1), G(c.gx, c.gz, 0)], inn = P.gates.find((g) => g.cell === c && g.inner);
      c.areas = c.areas.map(([x0, z0, x1, z1, R2], ai) => {
        const wall = [z0, x1, z1, x0], outer = [Math.abs(z0 - Z0) < 0.01, Math.abs(x1 - c.x1 * PX) < 0.01, Math.abs(z1 - c.z1 * PX) < 0.01, Math.abs(x0 - X0) < 0.01], hits = (sd, at) => {
          const L = outer[sd] ? side[sd] : inn.open.map((q) => [(q[0] - inn.a0) * PX, (q[1] - inn.a0) * PX]), p = at - (sd % 2 ? Z0 : X0);
          return L.some((q) => p > q[0] - R2 && p < q[1] + R2);
        };
        const cs = [[x1, z0, 0, 1], [x1, z1, 2, 1], [x0, z1, 2, 3], [x0, z0, 0, 3]].map(([x, z, a, b]) => hits(a, x) || hits(b, z) ? 0 : R2);
        return { x0, z0, x1, z1, cs };
      });
    }
    P.solid = (x, z) => {
      for (const c of P.cells) for (const q of c.areas) {
        if (x < q.x0 || x > q.x1 || z < q.z0 || z > q.z1) continue;
        const [a, b, d, e] = q.cs, R2 = Math.max(a, b, d, e);
        if (!R2) continue;
        const k = x > q.x1 - a && z < q.z0 + a && a ? [q.x1 - a, q.z0 + a, a] : b && x > q.x1 - b && z > q.z1 - b ? [q.x1 - b, q.z1 - b, b] : d && x < q.x0 + d && z > q.z1 - d ? [q.x0 + d, q.z1 - d, d] : e && x < q.x0 + e && z < q.z0 + e ? [q.x0 + e, q.z0 + e, e] : null;
        if (k && Math.hypot(x - k[0], z - k[1]) > k[2] + 0.02) return true;
      }
      return false;
    };
    P.low = (x, z) => {
      const i = Math.floor(x / PX / CELL), j = Math.floor(z / PX / CELL), c = P.cells[j * 3 + i];
      if (!c || x < c.x0 * PX || z < c.z0 * PX) return 0;
      let d = c.base;
      for (const b of c.pools) if (x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 && inside(b.poly, x, z)) d = b.at(b.v(x, z));
      return d;
    };
    const tone = (h) => (h >>> 13) % 6;
    for (const c of P.cells) {
      const W0 = c.x0 * PX, Z0 = c.z0 * PX, mz = (c.z0 + c.z1) / 2 * PX, h = c.h, q = rand(seed, c.gx, c.gz, 3760), ajar = () => q() < 0.3 ? 0.25 + q() * 1.1 : 0, D2 = (x, z, r, y, t = 0, open = 0) => P.doors.push({ x, z, r, y, tone: (tone(h) + t) % 6, open });
      if (c.kind === "play") {
        if (h % 3 === 0) {
          P.stairs.push({ x: W0 + 2.2, z: Z0 + 3, w: 1.6, n: 7, run: 0.34, rise: 0.25, top: 2.3 });
          D2(W0 + 3, Z0 + 3 + 7 * 0.34 + 1, 0, 1.75, 0, ajar());
        } else if (h % 3 === 1) {
          if (h % 2) D2(W0 + 4.2, mz, q.int(0, 3), 0.155, 0, ajar());
        } else {
          const n = 2 + q.int(0, 2);
          for (let i = 0; i < n; i++) D2(W0 + 3 + i % 2 * 1.5, mz + (i - (n - 1) / 2) * 2.7, q.int(0, 3), 0, i, ajar());
        }
      } else if (c.kind === "flood" && h % 4 === 0) for (let k = 0; k < 6; k++) {
        const x = W0 + 1.75 + q() * 0.5, z = Z0 + 4 + q() * 7.4;
        let ok = true;
        for (let a = 0; a < 8; a++) if (P.low(x + Math.cos(a * 0.785) * 1.35, z + Math.sin(a * 0.785) * 1.35) !== 5) ok = false;
        if (!ok || P.cols.some((e) => Math.hypot(e[0] - x, e[1] - z) < 1.9)) continue;
        D2(x, z, q.int(0, 3), -5 * CM, 0, ajar());
        break;
      }
      else if (c.kind === "spiral") {
        const p = P.spiral.find((e) => e.c === c), dx = [1, 0, -1, 0][p.k], dz = [0, 1, 0, -1][p.k];
        p.door = [p.x + dx * (SPIRAL.hole - 0.13), p.z + dz * (SPIRAL.hole - 0.13), [3, 2, 1, 0][p.k]];
        D2(...p.door, SPIRAL.y0 + (SPIRAL.n - 1) * SPIRAL.rise);
      }
    }
    const ce = P.cells[4];
    if (ce.kind === "exit") P.exit = { x: (ce.x0 + 24) * PX, z: (ce.z0 + 40) * PX, r: hash(seed, bx, bz, 3706) % 4 };
    plans2.set(key, P);
    if (plans2.size > 120) plans2.delete(plans2.keys().next().value);
    return P;
  }
  function windows(P, kind, h, s, line, a0, side) {
    const slit = kind === "canal" || kind !== "arcade" && h % 2;
    if (slit) for (let q = 0; q < 11; q++) P.wins.push({ s, line, u: a0 + 9 + q * 6 - 0.5, w: 2, side, y0: 0.32, y1: 3.42, arch: 0 });
    else for (let q = 0; q < 4; q++) P.wins.push({ s, line, u: a0 + 13.5 + q * 16.6667, w: 11, side, y0: 0.3, y1: 3.52, arch: 1 });
  }
  var SPIRAL = { r0: 1.28, r: 3.15, hole: 3.55, top: 7.6, n: 22, rise: 0.25, turn: 0.33, y0: -0.75, land: 1.75, slab: 0.27 };
  function makePool(seed, bx, bz, LAMP2) {
    const P = poolPlan(seed, bx, bz), M = new Uint8Array(BL * BL).fill(OPEN), D2 = new Uint8Array(BL * BL), R2 = new Int16Array(BL * BL), r = rand(seed, bx, bz, 3720), f = (A, x0, z0, x1, z1, v) => {
      for (let z = Math.max(0, z0); z < Math.min(BL, z1); z++) for (let x = Math.max(0, x0); x < Math.min(BL, x1); x++) A[z * BL + x] = v;
    }, props = [], add = (k, x, z, rot, o) => {
      const p = { id: bx + "," + bz + "," + props.length, k, x: x * PX, z: z * PX, r: rot, v: Math.floor(r() * 1e3), ...o };
      props.push(p);
      return p;
    };
    for (const c of P.cells) f(R2, c.x0 - TW, c.z0 - TW, c.x1, c.z1, c.n);
    for (let z = 0; z < BL; z++) for (let x = 0; x < BL; x++) D2[z * BL + x] = P.low((x + 0.5) * PX, (z + 0.5) * PX);
    for (const g of P.gates) {
      const w = (a, b, v) => g.s ? f(M, a, g.line, b, g.line + TW, v) : f(M, g.line, a, g.line + TW, b, v);
      w(g.a0 - TW, g.a0 + CELL - TW, WALL);
      for (const [a, b] of g.open) w(a, b, LINTEL);
    }
    for (const [x, z] of P.cols) for (let b = Math.floor((z - 0.5) / PX); b <= Math.floor((z + 0.5) / PX); b++) for (let a = Math.floor((x - 0.5) / PX); a <= Math.floor((x + 0.5) / PX); a++) if (Math.hypot((a + 0.5) * PX - x, (b + 0.5) * PX - z) < COLR - 0.02 && a >= 0 && b >= 0 && a < BL && b < BL) M[b * BL + a] = COL;
    const lamps2 = [];
    for (const c of P.cells) for (const [x, z] of c.sky) {
      const X = c.x0 - TW + x / PX, Z3 = c.z0 - TW + z / PX;
      lamps2.push({ x: X, z: Z3, s: LAMP2.on, w: 0.02, big: 27 });
      for (const [a, b] of [[-7, -7], [7, -7], [-7, 7], [7, 7]]) lamps2.push({ x: X + a, z: Z3 + b, s: LAMP2.on, w: 0.8, hid: 1 });
    }
    for (const c of P.cells) if (c.kind === "out") f(M, c.x0, c.z0, c.x1, c.z1, WALL);
    for (let z = 0; z < BL; z++) for (let x = 0; x < BL; x++) if (M[z * BL + x] === OPEN && P.solid((x + 0.5) * PX, (z + 0.5) * PX)) M[z * BL + x] = COL;
    for (const w of P.wins) {
      const a = Math.round(w.u - w.w / 2);
      if (w.s) f(D2, a, w.line, a + w.w, w.line + TW, 40);
      else f(D2, w.line, a, w.line + TW, a + w.w, 40);
    }
    for (const g of P.gates) if (g.out) for (let q = 0; q < 6; q++) {
      const u = g.a0 + (q + 0.5) * (CELL - TW) / 6, v = g.line + (g.out === 1 ? -4 : TW + 4);
      if (v > 1 && v < BL - 1) lamps2.push({ x: g.s ? u : v, z: g.s ? v : u, s: LAMP2.on, w: 0.62, hid: 1 });
    }
    for (const q of P.spiral) {
      const x = q.x / PX, z = q.z / PX;
      for (let k = 0; k < 6; k++) lamps2.push({ x: x + Math.cos(k * 1.047) * 12, z: z + Math.sin(k * 1.047) * 12, s: LAMP2.on, w: 0.5, hid: 1 });
      lamps2.push({ x, z, s: LAMP2.on, w: 0.02, big: 26, ghost: 1 });
      for (let b = Math.floor(z - 7); b <= z + 7; b++) for (let a = Math.floor(x - 7); a <= x + 7; a++) if (Math.hypot(a + 0.5 - x, b + 0.5 - z) * PX < q.r - 0.02) M[b * BL + a] = COL;
    }
    const loot = (p, k, slot, o) => {
      (p.loot = p.loot || []).push({ u: p.id + ":" + p.loot.length, k, s: slot, ...o });
    }, GOOD = ["water", "almond", "almond", "bar", "cookies", "fruit", "can_peaches", "crisps", "crackers", "chalk", "note", "coin"], cells = P.cells.filter((c) => c.kind !== "flood" && c.kind !== "out" && !(c.slide && c.sd === 1)), free = (x, z) => P.doors.every((d) => Math.hypot(d.x - x * PX, d.z - z * PX) > 1.75) && P.stairs.every((q) => x * PX < q.x - 0.5 || x * PX > q.x + q.w + 0.5 || z * PX < q.z - 0.5 || z * PX > q.z + q.n * q.run + q.top + 0.5) && P.cols.every((q) => Math.hypot(q[0] - x * PX, q[1] - z * PX) > 1.1) && [[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2]].every(([a, b]) => {
      const X = Math.floor(x + a), Z3 = Math.floor(z + b);
      return M[Z3 * BL + X] === OPEN && D2[Z3 * BL + X] === 0;
    }), put = (k, dx, z0, zr, rot, o) => {
      if (!cells.length) return null;
      for (let q = 0; q < 8; q++) {
        const c = r.pick(cells), x = c.x0 + dx, z = c.z0 + z0 + r() * zr;
        if (free(x, z)) return add(k, x, z, rot, o);
      }
      return null;
    };
    for (let i = 0; i < 3; i++) if (r() < 0.55) {
      const p = put("spot", 3 + r() * 2, 4, 66, 0);
      if (p) loot(p, r.pick(GOOD), "f", { a: r() * 6.28 });
    }
    if (r() < 0.42) {
      const p = put("box", 3.5, 8, 50, 1);
      if (p) {
        loot(p, r.pick(GOOD), "s0", {});
        if (r() < 0.6) loot(p, r.pick(["water", "almond", "watch", "aid", "cookies"]), "s1", {});
      }
    }
    if (r() < 0.5) put("chair", 4, 6, 50, r() * 4);
    if (r() < 0.16) put("phone", 4, 20, 36, r() * 4, { ring: 1 });
    for (const p of props) for (const l of p.loot || []) {
      if (l.k === "coin") l.c = 2;
      if (l.k === "note") l.n = 0;
    }
    const VS = valveSpot(seed, bx, bz, P);
    if (VS) loot(add("spot", VS.x / PX, VS.z / PX, 0, { y: -VS.d * CM }), "valve", "f", { a: r() * 6.28 });
    for (const d of P.doors) add("pdoor", d.x / PX, d.z / PX, d.r, { y: d.y, tone: d.tone, open: d.open, side: -1 });
    const rooms = P.cells.map((c) => ({ n: c.n, x0: c.x0, z0: c.z0, x1: c.x1, z1: c.z1, big: 5900, links: 4, use: "pool" }));
    return { seed, bx, bz, st: "pool", M, R: R2, D: D2, rooms, doors: [], dark: 0, lamps: lamps2, props, decals: [], holes: [], pool: 1 };
  }

  // src/world/hills.js
  var isHills = (bz) => bz >= HILB;
  var STEP = 192;
  var RW = 2.7;
  var EXSTEP = 288;
  var FH = 2.7;
  var OW = 16;
  var WIN2 = 17;
  var WIN0 = 18;
  var WIN1 = 19;
  var ODOOR = 20;
  var PICK = 21;
  var sm2 = (a, b, v) => {
    const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  var q5 = (v) => Math.round(v * 20) / 20;
  var phase = (seed) => [hash(seed, 9401, 1) / 4294967296 * 6.283, hash(seed, 9401, 2) / 4294967296 * 6.283];
  var PS = null;
  var PH = [0, 0];
  var ph = (seed) => {
    if (PS !== seed) {
      PS = seed;
      PH = phase(seed);
    }
    return PH;
  };
  var roadX = (seed, i, z) => {
    const [a, b] = ph(seed);
    return i * STEP + 96 + 34 * Math.sin(z / 58 + i * 2.4 + a) + 9 * Math.sin(z / 21 + i * 1.7 + b);
  };
  var roadZ = (seed, j, x) => {
    const [a, b] = ph(seed);
    return j * STEP + 96 + 34 * Math.sin(x / 58 + j * 2.1 + b) + 9 * Math.sin(x / 21 + j * 1.3 + a);
  };
  function road(seed, x, z9, full2) {
    const z = z9 - HILZ, [pa, pb] = ph(seed);
    let best = 1e9, o = null;
    const i0 = Math.round((x - 96) / STEP), j0 = Math.round((z - 96) / STEP);
    for (let i = i0 - 1; i <= i0 + 1; i++) {
      const d = x - roadX(seed, i, z);
      if (Math.abs(d) > 130) continue;
      const s = 34 / 58 * Math.cos(z / 58 + i * 2.4 + pa) + 9 / 21 * Math.cos(z / 21 + i * 1.7 + pb), l = Math.sqrt(1 + s * s), e = Math.abs(d) / l;
      if (e < best) {
        best = e;
        if (full2) o = { d: e, v: 1, n: i, nx: -Math.sign(d) / l, nz: Math.sign(d) * s / l, tx: s / l, tz: 1 / l };
      }
    }
    for (let j = j0 - 1; j <= j0 + 1; j++) {
      const d = z - roadZ(seed, j, x);
      if (Math.abs(d) > 130) continue;
      const s = 34 / 58 * Math.cos(x / 58 + j * 2.1 + pb) + 9 / 21 * Math.cos(x / 21 + j * 1.3 + pa), l = Math.sqrt(1 + s * s), e = Math.abs(d) / l;
      if (e < best) {
        best = e;
        if (full2) o = { d: e, v: 0, n: j, nx: Math.sign(d) * s / l, nz: -Math.sign(d) / l, tx: 1 / l, tz: s / l };
      }
    }
    return full2 ? o : best;
  }
  function bare(seed, x, z) {
    const d = road(seed, x, z), u = vnoise(seed + 9411, x / 84, z / 84), a = vnoise(seed + 9412, x / 66, z / 66), b = vnoise(seed + 9413, x / 29, z / 29);
    return 6 * sm2(0.3, 0.95, u) + (15.5 * sm2(0.1, 0.95, a) + 2.2 * b) * sm2(3.4, 47, d);
  }
  var exits9 = /* @__PURE__ */ new Map();
  function exitOf(seed, i, m) {
    const k = seed + ":" + i + ":" + m;
    let e = exits9.get(k);
    if (e) return e;
    let z = m * EXSTEP + (i & 1 ? 150 : 24) + 40, x;
    for (let q = 0; q < 8; q++) {
      x = roadX(seed, i, z) + 7.4;
      if (Math.min(road(seed, x, z + HILZ), road(seed, x, z + 3 + HILZ), road(seed, x, z - 3 + HILZ), road(seed, x - 1.5, z + HILZ)) > RW + 1.1 && Math.abs(z - roadZ(seed, Math.round((z - 96) / STEP), x)) > 14) break;
      z += 11;
    }
    e = { x: Math.round(x * 20) / 20, z: Math.round((z + HILZ) * 20) / 20, n: 3, i, m };
    exits9.set(k, e);
    return e;
  }
  function exitsNear(seed, x, z9, r) {
    const o = [], z = z9 - HILZ;
    for (let i = Math.floor((x - r - 150) / STEP); i <= Math.ceil((x + r) / STEP); i++) for (let m = Math.floor((z - r - 200) / EXSTEP); m <= Math.ceil((z + r) / EXSTEP); m++) {
      const e = exitOf(seed, i, m);
      if (Math.abs(e.x - x) < r && Math.abs(e.z - z9) < r && e.z > HILZ + 20) o.push(e);
    }
    return o;
  }
  var flat = (h, p, x, z) => {
    const dx = Math.max(0, Math.abs(x - p.x) - p.w), dz = Math.max(0, Math.abs(z - p.z) - p.d), d = Math.hypot(dx, dz);
    return d >= p.b ? h : h + (p.y - h) * (1 - sm2(0, p.b, d));
  };
  var HW = 45;
  var HD = 40;
  var plans3 = /* @__PURE__ */ new Map();
  var sites = /* @__PURE__ */ new Map();
  function siteOf(seed, bx, bz) {
    const k = seed + ":" + bx + ":" + bz;
    let L = sites.get(k);
    if (L) return L;
    L = [];
    if (isHills(bz)) {
      const r = rand(seed, bx, bz, 9420), X = bx * BLM, Z3 = bz * BLM, ex = exitsNear(seed, X + 24, Z3 + 24, 68), want = r() < 0.54 ? 1 : 0;
      if (want) {
        let best = null, bs = 1e9;
        for (let i = 0; i < 14; i++) {
          const cx = X + 12 + r() * 24, cz = Z3 + 12 + r() * 24, o = road(seed, cx, cz, 1);
          if (!o || o.d < 12 || ex.some((e) => Math.hypot(e.x - cx, e.z - cz) < 43)) continue;
          const n = Math.abs(o.nx) > Math.abs(o.nz) ? o.nx > 0 ? 1 : 3 : o.nz > 0 ? 0 : 2, y = bare(seed, cx, cz), t = Math.max(Math.abs(bare(seed, cx + 5, cz) - y), Math.abs(bare(seed, cx - 5, cz) - y), Math.abs(bare(seed, cx, cz + 5) - y), Math.abs(bare(seed, cx, cz - 5) - y)), s = t + r() * 1.5 + (o.d > 40 ? 0.6 : 0);
          if (s < bs) {
            bs = s;
            best = [cx, cz, n, y];
          }
        }
        if (best && bs < 3.4) {
          const [cx, cz, n, y] = best, w = n & 1 ? HD : HW, d = n & 1 ? HW : HD, x0 = Math.round((cx - X) / PX - w / 2), z0 = Math.round((cz - Z3) / PX - d / 2), H2 = { id: bx + "," + bz + ",h", bx, bz, k94: hash(seed, bx, bz, 9495) % 9 === 0 ? 1 : 0, n, x0, z0, w, d, y: q5(y), tone: Math.floor(r() * 5), roof: Math.floor(r() * 3), lit: r() < 0.3 ? 1 : 0, mir: r() < 0.5 ? 1 : 0, v: Math.floor(r() * 1e6) };
          H2.x = X + (x0 + w / 2) * PX;
          H2.z = Z3 + (z0 + d / 2) * PX;
          H2.pad = { x: H2.x, z: H2.z, w: w * PX / 2 + 1.4, d: d * PX / 2 + 1.4, y: H2.y, b: 12 };
          L.push(H2);
        }
      }
    }
    sites.set(k, L);
    if (sites.size > 3e3) sites.delete(sites.keys().next().value);
    return L;
  }
  var housesNear = (seed, x, z, r) => {
    const o = [];
    for (let b = Math.floor((z - r) / BLM); b <= Math.floor((z + r) / BLM); b++) for (let a = Math.floor((x - r) / BLM); a <= Math.floor((x + r) / BLM); a++) for (const h of siteOf(seed, a, b)) if (Math.abs(h.x - x) < r + 5 && Math.abs(h.z - z) < r + 5) o.push(h);
    return o;
  };
  var near9 = /* @__PURE__ */ new Map();
  function padsOf(seed, bx, bz) {
    const k = seed + ":" + bx + ":" + bz;
    let L = near9.get(k);
    if (L) return L;
    L = [];
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) for (const h of siteOf(seed, bx + a, bz + b)) L.push(h.pad);
    for (const e of exitsNear(seed, bx * BLM + 24, bz * BLM + 24, 24 + 38)) L.push({ x: e.x - 1.2, z: e.z, w: 3.4, d: 2.6, y: 0, b: 30 });
    near9.set(k, L);
    if (near9.size > 1500) near9.delete(near9.keys().next().value);
    return L;
  }
  function land(seed, x, z) {
    let h = bare(seed, x, z);
    for (const p of padsOf(seed, Math.floor(x / BLM), Math.floor(z / BLM))) h = flat(h, p, x, z);
    return h;
  }
  var houseAt = (H2, lx, lz) => {
    const a = H2.n & 3, c = [1, 0, -1, 0][a], s = [0, 1, 0, -1][a];
    return [H2.x + lx * c + lz * s, H2.z - lx * s + lz * c];
  };
  var houseIn = (H2, x, z) => {
    const a = H2.n & 3, c = [1, 0, -1, 0][a], s = [0, 1, 0, -1][a], dx = x - H2.x, dz = z - H2.z;
    return [dx * c - dz * s, dx * s + dz * c];
  };
  var inHouse2 = (H2, x, z, o = 0) => {
    const [u, v] = houseIn(H2, x, z);
    return Math.abs(u) < HW * PX / 2 + o && Math.abs(v) < HD * PX / 2 + o;
  };
  var HOLES = [{ s: 0, a: 4, b: 10, f: 2 }, { s: 0, a: 14, b: 20, f: 2 }, { s: 0, a: 27, b: 32, f: 9 }, { s: 0, a: 36, b: 41, f: 1 }, { s: 3, a: 24, b: 30, f: 2 }, { s: 3, a: 6, b: 12, f: 2 }, { s: 1, a: 5, b: 11, f: 2 }, { s: 1, a: 30, b: 35, f: 1 }, { s: 2, a: 7, b: 13, f: 2 }, { s: 2, a: 22, b: 27, f: 9 }, { s: 2, a: 35, b: 40, f: 1 }];
  var KIND = { 2: WIN2, 0: WIN0, 1: WIN1, 9: ODOOR };
  function spin(H2, u, v) {
    if (H2.mir) u = HW - 1 - u;
    switch (H2.n & 3) {
      case 0:
        return [H2.x0 + u, H2.z0 + v];
      case 2:
        return [H2.x0 + HW - 1 - u, H2.z0 + HD - 1 - v];
      case 1:
        return [H2.x0 + v, H2.z0 + HW - 1 - u];
      default:
        return [H2.x0 + HD - 1 - v, H2.z0 + u];
    }
  }
  var planAt = (H2, u, v) => houseAt(H2, ((H2.mir ? HW - u : u) - HW / 2) * PX, (v - HD / 2) * PX);
  var doorAt = (H2, back) => {
    const h = HOLES.find((q) => q.f === 9 && q.s === (back ? 2 : 0)), [x, z] = planAt(H2, (h.a + h.b) / 2, back ? 0.5 : HD - 0.5);
    return { x, z, n: H2.n + (back ? 2 : 0) & 3 };
  };
  var windowsOf = (H2) => HOLES.filter((q) => q.f !== 9).flatMap((q) => (q.f === 2 ? [0, 1] : [q.f]).map((f) => {
    const m = (q.a + q.b) / 2, [u, v] = [[m, HD - 0.5], [HW - 0.5, m], [m, 0.5], [0.5, m]][q.s], [x, z] = planAt(H2, u, v), s = H2.mir && q.s & 1 ? q.s + 2 & 3 : q.s;
    return { x, z, n: H2.n + s & 3, f, y: H2.y + (f ? 3.6 : 0.9) };
  }));
  function hillPlan(seed, bx, bz) {
    const k = seed + ":" + bx + ":" + bz;
    let P = plans3.get(k);
    if (P) return P;
    const r = rand(seed, bx, bz, 9440), X = bx * BLM, Z3 = bz * BLM, houses = siteOf(seed, bx, bz), fences = [], trees = [], towers = [], signs = [], boxes = [], bushes = [];
    const exits = exitsNear(seed, X + 24, Z3 + 24, 24).filter((e) => e.x >= X && e.z >= Z3 && e.x < X + BLM && e.z < Z3 + BLM), ex9 = exitsNear(seed, X + 24, Z3 + 24, 50);
    const far2 = [], around = housesNear(seed, X + 24, Z3 + 24, 24 + 20);
    for (let i = Math.floor((X - 150) / STEP); i <= Math.ceil((X + 60) / STEP); i++) for (let j = Math.floor((Z3 - HILZ - 150) / STEP); j <= Math.ceil((Z3 - HILZ + 60) / STEP); j++) {
      let x = i * STEP + 96, z = j * STEP + 96;
      for (let q = 0; q < 24; q++) {
        x = x * 0.5 + 0.5 * roadX(seed, i, z);
        z = z * 0.5 + 0.5 * roadZ(seed, j, x);
      }
      for (const [a, b, n] of [[4.4, 5.2, 0], [-4.4, -5.2, 2]]) {
        const sx = x + a, sz = z + HILZ + b;
        if (sx > X - 9 && sz > Z3 - 9 && sx < X + BLM + 9 && sz < Z3 + BLM + 9 && road(seed, sx, sz) > RW + 0.35) (sx >= X && sz >= Z3 && sx < X + BLM && sz < Z3 + BLM ? signs : far2).push({ x: sx, z: sz, n });
      }
    }
    const poles = [], rocks = [], weeds = [], pole = (i, k2) => {
      const z = k2 * 34 + 9, x = roadX(seed, i, z) - 4.9 - k2 % 3 * 0.25;
      return [x, z + HILZ];
    }, lost = (x, z) => road(seed, x, z) < RW + 0.5 || z < HILZ + 4 || [...signs, ...far2].some((q) => Math.hypot(q.x - x, q.z - z) < 1.3) || exitsNear(seed, x, z, 8).some((e) => Math.hypot(e.x - x, e.z - z) < 2.5), line = [], posts = [...signs, ...far2].map((q) => [q.x, q.z, 0.1]);
    for (let i = Math.floor((X - 190) / STEP); i <= Math.ceil((X + 90) / STEP); i++) for (let k2 = Math.floor((Z3 - HILZ - 60) / 34); k2 <= Math.ceil((Z3 - HILZ + 70) / 34); k2++) {
      const [x, z] = pole(i, k2), [nx, nz] = pole(i, k2 + 1);
      if (x < X - 14 || x > X + BLM + 14) continue;
      const bare2 = lost(x, z);
      let wire = !bare2 && !lost(nx, nz);
      if (wire) for (let q = 0; q <= 12 && wire; q++) {
        const a = x + (nx - x) * q / 12, b = z + (nz - z) * q / 12;
        if (housesNear(seed, a, b, 8).some((h) => inHouse2(h, a, b, 1.9))) wire = false;
      }
      if (!bare2) posts.push([x, z, 0.16]);
      if (wire) line.push([x, z, nx, nz]);
      if (x < X || z < Z3 || x >= X + BLM || z >= Z3 + BLM) continue;
      poles.push({ x, z, nx, nz, bare: bare2 ? 1 : 0, wire: wire ? 1 : 0, v: k2 & 3 });
    }
    for (const e of ex9) for (const q of [-0.58, 0.58]) posts.push([e.x, e.z + q, 0.12]);
    const offWire = (x, z, r2) => line.every(([a, b, c, d]) => {
      const ex = c - a, ez = d - b, t = Math.max(0, Math.min(1, ((x - a) * ex + (z - b) * ez) / (ex * ex + ez * ez)));
      return Math.hypot(a + ex * t - x, b + ez * t - z) > r2;
    }), offPost = (x, z, r2) => posts.every((q) => Math.hypot(q[0] - x, q[1] - z) > r2 + q[2]), offFence = (x, z, r2) => fences.every((f) => {
      const a = X + (f.x + 0.5) * PX, b = Z3 + (f.z + 0.5) * PX, l = f.n * PX, u = f.az ? z - b : x - a, v = f.az ? x - a : z - b;
      return Math.hypot(Math.max(0, -u, u - l), v) > r2;
    }), offHouse = (x, z, r2) => around.every((h) => {
      const [u, v] = houseIn(h, x, z);
      return Math.hypot(Math.max(0, Math.abs(u) - HW * PX / 2 - 0.5), Math.max(0, Math.abs(v) - HD * PX / 2 - 1.3)) > r2;
    });
    const free = (x, z, o, e = o) => road(seed, x, z) > RW + e && !houses.some((h) => inHouse2(h, x, z, o)) && !ex9.some((q) => Math.hypot(q.x - x, q.z - z) < 4.5), fence = (x, z, az, n) => {
      const L = [];
      for (let i = 0; i < n; i++) {
        const px = x + (az ? 0 : i), pz = z + (az ? i : 0);
        if (px < 1 || pz < 1 || px > BL - 2 || pz > BL - 2 || !free(X + (px + 0.5) * PX, Z3 + (pz + 0.5) * PX, 0.5, 1.1) || !offPost(X + (px + 0.5) * PX, Z3 + (pz + 0.5) * PX, 0.34) || fences.some((f) => f.az !== az && Math.hypot(f.az ? f.x - px : Math.max(f.x - px, px - f.x - f.n, 0), f.az ? Math.max(f.z - pz, pz - f.z - f.n, 0) : f.z - pz) < 2 && !(i < 2 || i > n - 3))) {
          L.push(0);
          continue;
        }
        L.push(1);
      }
      let a = -1;
      for (let i = 0; i <= n; i++) {
        if (i < n && L[i]) {
          if (a < 0) a = i;
        } else if (a >= 0) {
          if (i - a >= 8) fences.push({ x: x + (az ? 0 : a), z: z + (az ? a : 0), az, n: i - a });
          a = -1;
        }
      }
    };
    for (const H2 of houses) {
      const d = doorAt(H2), fx = [0, 1, 0, -1][H2.n], fz = [1, 0, -1, 0][H2.n], at = 24 + r.int(0, 8), cx = Math.round((d.x - X) / PX + fx * at), cz = Math.round((d.z - Z3) / PX + fz * at), L = r.int(18, 46), R2 = r.int(18, 46), az = H2.n & 1;
      if (r() < 0.85) {
        if (az) {
          fence(cx, cz - L - 5, 1, L);
          fence(cx, cz + 5, 1, R2);
        } else {
          fence(cx - L - 5, cz, 0, L);
          fence(cx + 5, cz, 0, R2);
        }
      }
      if (r() < 0.5) {
        const s = r() < 0.5 ? -1 : 1, a9 = s < 0 ? -L - 5 : 5 + R2, n = r.int(20, 50);
        if (az) fence(Math.min(cx, cx - fx * n), cz + a9, 0, n);
        else fence(cx + a9, Math.min(cz, cz - fz * n), 1, n);
      }
      const mx = d.x + fx * (at * PX + 0.5) + (az ? 0 : 1.2), mz = d.z + fz * (at * PX + 0.5) + (az ? 1.2 : 0);
      if (free(mx, mz, 0.4, 0.5) && offPost(mx, mz, 0.5) && offFence(mx, mz, 0.3)) posts.push([mx, mz, 0.25]), boxes.push({ x: mx, z: mz, n: H2.n, up: r() < 0.3 ? 1 : 0, v: r.int(0, 99) });
      for (let i = 0; i < 5; i++) if (r() < 0.55) {
        const s = r.int(0, 3), u = (r() - 0.5) * 6, [x, z] = s & 1 ? houseAt(H2, s === 1 ? 5.15 : -5.15, u) : houseAt(H2, u, s ? -4.6 : 4.6);
        const o = [doorAt(H2), doorAt(H2, 1)];
        if (!o.some((q) => Math.hypot(q.x - x, q.z - z) < 1.5)) bushes.push({ x, z, s: 0.5 + 0.5 * r() });
      }
    }
    for (let i = r.int(0, 2); i > 0; i--) fence(r.int(4, 190), r.int(6, 230), r() < 0.5 ? 1 : 0, r.int(30, 110));
    const nt = r() < 0.62 ? r.int(1, 3) : 0;
    for (let i = 0; i < nt; i++) {
      const x = X + 2.5 + r() * 43, z = Z3 + 2.5 + r() * 43;
      const s = 0.8 + 0.6 * r(), a = r() * 6.28, v = r.int(0, 2);
      if (free(x, z, 3.2, 1.6) && offHouse(x, z, 2.45 * s + 0.1) && offPost(x, z, 2.2 * s + 1) && offWire(x, z, 2.1 * s + 1.1) && offFence(x, z, 0.6) && !trees.some((t) => Math.hypot(t.x - x, t.z - z) < (t.s + s) * 1.7)) trees.push({ x, z, s, a, v });
    }
    if (hash(seed, bx, bz, 9450) / 4294967296 < 0.11) {
      let b = null;
      for (let i = 0; i < 16; i++) {
        const x = X + 6 + r() * 36, z = Z3 + 6 + r() * 36, y = bare(seed, x, z);
        if (free(x, z, 5, 8) && offHouse(x, z, 5.6) && offWire(x, z, 5) && offFence(x, z, 3.4) && (!b || y > b.y)) b = { x, z, y };
      }
      if (b && b.y > 9) {
        const s = 2.1, h = [[-s, -s], [s, -s], [s, s], [-s, s]].map(([a, c]) => land(seed, b.x + a, b.z + c));
        towers.push({ x: b.x, z: b.z, y: Math.max(...h), lo: Math.min(...h), rot: 0 });
        for (let i = trees.length; i--; ) if (Math.hypot(trees[i].x - b.x, trees[i].z - b.z) < 7.2) trees.splice(i, 1);
      }
    }
    for (let i = r.int(1, 5); i > 0; i--) {
      const x = X + 1 + r() * 46, z = Z3 + 1 + r() * 46;
      const s = 0.1 + 0.3 * r() * r();
      if (free(x, z, 1.2, 0.5) && offPost(x, z, 1.35 * s + 0.05) && offFence(x, z, 1.45 * s + 0.05) && !trees.some((t) => Math.hypot(t.x - x, t.z - z) < s * 1.35 + 0.35) && !towers.some((t) => Math.hypot(t.x - x, t.z - z) < 4)) rocks.push({ x, z, s, a: r() * 6.28 });
    }
    for (const f of fences) for (let i = 1; i < f.n; i += 2) if (hash(f.x + i, f.z, bx * 31 + bz, 7) % 5 < 3) {
      const o = (hash(f.x, f.z + i, bx, 9) % 100 / 100 - 0.5) * 0.34;
      weeds.push([X + (f.x + (f.az ? 0.5 : i)) * PX + (f.az ? o : 0), Z3 + (f.z + (f.az ? i : 0.5)) * PX + (f.az ? 0 : o), hash(i, f.x, f.z, 3) % 1e3 / 1e3]);
    }
    P = { seed, bx, bz, houses, fences, trees, towers, signs, mail: boxes, bushes, exits, poles, rocks, weeds };
    plans3.set(k, P);
    if (plans3.size > 400) plans3.delete(plans3.keys().next().value);
    return P;
  }
  function mask(P, M) {
    for (const f of P.fences) for (let i = 0; i < f.n; i++) M[(f.z + (f.az ? i : 0)) * BL + f.x + (f.az ? 0 : i)] = PICK;
    for (const H2 of P.houses) {
      for (let v = 0; v < HD; v++) for (let u = 0; u < HW; u++) {
        const e = u === 0 || v === 0 || u === HW - 1 || v === HD - 1, [x, z] = spin(H2, u, v);
        M[z * BL + x] = e ? OW : OPEN;
      }
      for (const h of HOLES) for (let i = h.a; i < h.b; i++) {
        const [x, z] = spin(H2, ...[[i, HD - 1], [HW - 1, i], [i, 0], [0, i]][h.s]);
        M[z * BL + x] = KIND[h.f];
      }
    }
  }
  var FINDS = { kit: ["can_beans", "can_soup", "can_peaches", "pretzels", "cereal", "water", "pbutter", "bread", "crackers", "water"], liv: ["note", "coin", "pencil", "battery", "candle", "glow", "note", "pencil"], bed: ["gauze", "battery", "torch", "fabricr", "note", "coin", "notebook", "aid"], shed: ["nails", "scrap", "wire", "battery", "torch", "hammer"] };
  var SPOTS = [["kit", 6, 2.6, 0.93], ["kit", 10, 2.6, 0.93], ["kit", 16, 2.6, 0.93], ["liv", 9, 27.5, 0.47], ["liv", 17, 36, 0], ["bed", 4, 32, 3.24], ["bed", 27, 5, 2.7], ["liv", 38, 4, 2.7]];
  var KNOB = [2.3, 17.6, 3.226];
  function makeHills(seed, bx, bz, ITEMS2) {
    const P = hillPlan(seed, bx, bz), M = new Uint8Array(BL * BL), R2 = new Int16Array(BL * BL).fill(-1), r = rand(seed, bx, bz, 9460), props = [], rooms = [];
    mask(P, M);
    const add = (k, x, z, rot, o) => {
      const p = { id: bx + "," + bz + "," + props.length, k, x: x - bx * BLM, z: z - bz * BLM, r: rot, v: Math.floor(r() * 1e3), ...o };
      props.push(p);
      return p;
    };
    for (const H2 of P.houses) {
      rooms.push({ x0: H2.x0 + 1, z0: H2.z0 + 1, x1: H2.x0 + H2.w - 1, z1: H2.z0 + H2.d - 1, n: rooms.length, big: H2.w * H2.d, links: 1, use: "house" });
      for (let z = H2.z0 + 1; z < H2.z0 + H2.d - 1; z++) for (let x = H2.x0 + 1; x < H2.x0 + H2.w - 1; x++) R2[z * BL + x] = rooms.length - 1;
      for (const b of [0, 1]) {
        const d = doorAt(H2, b);
        add("door", d.x, d.z, d.n, { y: H2.y, side: b ? 1 : -1, open: r() < 0.2 ? 0.4 + r() : 0, hill: H2.id });
      }
      {
        const [x, z] = planAt(H2, 6.2, 11), a = H2.n + (H2.mir ? 3 : 1) & 3;
        add("c_bed2", x, z, a, { y: H2.y + FH });
      }
      {
        const [x, z] = planAt(H2, 5, 27.5), a = H2.n + (H2.mir ? 3 : 1) & 3;
        add("couch", x, z, a, { y: H2.y });
      }
      for (const [pool2, u, v, y] of SPOTS) {
        if (r() > 0.34) continue;
        let k = r.pick(FINDS[pool2]);
        if (k.endsWith("_") || !ITEMS2[k]) continue;
        const [x, z] = planAt(H2, u, v), p = add("spot", x, z, 0, { y: H2.y + y }), l = { u: p.id + ":0", k, s: "f", a: r() * 6.28 };
        if (k === "note") l.n = Math.floor(r() * 60);
        if (k === "coin") l.c = r.int(1, 3);
        if (k === "torch") l.q = Math.round((0.25 + 0.7 * r()) * 100) / 100;
        p.loot = [l];
      }
    }
    for (const H2 of P.houses) if (H2.k94) {
      const [x, z] = planAt(H2, ...KNOB), p = add("spot", x, z, 0, { y: H2.y + KNOB[2] });
      p.id = bx + "," + bz + ",k94";
      p.loot = [{ u: p.id + ":0", k: "bknob", s: "f", a: 1.1 }];
    }
    for (const H2 of P.houses) {
      const q = (n) => hash(seed, bx, bz, 9500 + n) / 4294967296;
      if (q(0) > 0.3) continue;
      const k = ["wchime", "gnome", "baseball"][Math.floor(q(1) * 3)];
      let x, z, y;
      if (k === "wchime") {
        [x, z] = planAt(H2, 25.6, HD + 5.6);
        y = H2.y + 0.02;
      } else if (k === "gnome") {
        [x, z] = planAt(H2, 36.5 + q(2) * 4, HD + 5.2);
        y = land(seed, x, z);
      } else if (q(3) < 0.5) {
        [x, z] = planAt(H2, 19, 28);
        y = H2.y + FH;
      } else {
        [x, z] = planAt(H2, 8 + q(2) * 8, HD + 9 + q(4) * 8);
        y = land(seed, x, z);
      }
      const X0 = Math.floor((x - bx * BLM) / PX), Z0 = Math.floor((z - bz * BLM) / PX);
      if (X0 < 1 || Z0 < 1 || X0 > BL - 2 || Z0 > BL - 2 || M[Z0 * BL + X0] !== OPEN || y < H2.y + 1 && P.bushes.some((b) => Math.hypot(b.x - x, b.z - z) < 0.42 * b.s + 0.16)) continue;
      const p = add("spot", x, z, 0, { y: Math.round(y * 1e3) / 1e3 });
      p.id = bx + "," + bz + ",o94";
      p.loot = [{ u: p.id + ":0", k, s: "f", a: Math.atan2(...[[0, 1], [1, 0], [0, -1], [-1, 0]][H2.n]) + (q(5) - 0.5) * 0.8 }];
    }
    if (r() < 0.16) for (let i = 0; i < 20; i++) {
      const x = bx * BLM + 4 + r() * 40, z = bz * BLM + 4 + r() * 40;
      if (M[Math.floor((z - bz * BLM) / PX) * BL + Math.floor((x - bx * BLM) / PX)] !== OPEN || P.houses.some((h) => inHouse2(h, x, z, 0.6))) continue;
      const p = add("spot", x, z, 0, { y: Math.round(land(seed, x, z) * 1e3) / 1e3 });
      p.loot = [{ u: p.id + ":0", k: r.pick(["coin", "chalk", "glow", "scrap", "battery", "stud"]), s: "f", a: r() * 6.28 }];
      break;
    }
    return { seed, bx, bz, st: "hills", M, R: R2, rooms, doors: [], lamps: [], props, decals: [], holes: [], dark: 0, hills: P, P };
  }

  // src/world/hotel.js
  var BAY = 24;
  var NB = 10;
  var WID = 13;
  var Z = { none: 0, edge: 2, hall: 31, end: 32, bath: 33, lobby: 34, ball: 35, exit: 36, lounge: 37, cab: 38, room: 40 };
  var CORR = [[54, 67], [174, 187]];
  var ROWS = [{ z0: 1, z1: 53, door: 53, n: 0, c: 0 }, { z0: 68, z1: 120, door: 67, n: 2, c: 0 }, { z0: 121, z1: 173, door: 173, n: 0, c: 1 }, { z0: 188, z1: 240, door: 187, n: 2, c: 1 }];
  var isHotel = (bz) => bz <= HOTB && bz >= ARCB;
  var U = (s, ...a) => hash(s, ...a) / 4294967296;
  var plans4 = /* @__PURE__ */ new Map();
  var conn = (seed, bx) => [building(seed, Math.floor((bx + 4) / PITCH))].some((s) => s.lx === bx || s.lx2 === bx) ? 2 : 1 + hash(seed, bx, 5051) % 8;
  var PITCH = 16;
  var FLOORS = 8;
  var FP = 6;
  var FM = FP * BL * PX;
  var sites2 = /* @__PURE__ */ new Map();
  function building(seed, i) {
    const k = seed + ":" + i;
    let s = sites2.get(k);
    if (!s) {
      const r = rand(seed, i, 5049);
      s = { i, x0: i * PITCH, w: r.int(4, 6), d: r.int(2, 4) };
      s.lx = s.x0 + Math.floor(s.w / 2);
      s.lz = Math.floor(s.d / 2);
      s.lx2 = s.x0;
      s.lz2 = (s.lz + Math.floor(s.d / 2)) % s.d;
      s.dim = [0, 0, 0, 0, 0, 0, 0, 0].map((_, f) => f === 0 || f === 7 ? 0 : r() < 0.22 ? 1 : 0);
      s.gold = r.int(1, 5);
      sites2.set(k, s);
      if (sites2.size > 60) sites2.delete(sites2.keys().next().value);
    }
    return s;
  }
  function site(seed, bx, bz) {
    const f = Math.floor((HOTB - 1 - bz) / FP);
    if (f < 0 || f >= FLOORS) return null;
    const s = building(seed, Math.floor((bx + 4) / PITCH)), z1 = HOTB - 1 - f * FP, z0 = z1 - s.d + 1;
    return bx >= s.x0 && bx < s.x0 + s.w && bz >= z0 && bz <= z1 ? { ...s, f, z0, z1, li: bx === s.lx2 && bz === z0 + s.lz2 ? 1 : 0, lift: bx === s.lx && bz === z0 + s.lz || bx === s.lx2 && bz === z0 + s.lz2 } : null;
  }
  function kindOf2(seed, bx, bz) {
    const q = U(seed, bx, bz, 5052), s = site(seed, bx, bz);
    if (!s) return "none";
    if (s.lift) return s.f === 0 ? "lobby" : "rooms";
    return q < 0.22 ? "ball" : q < 0.46 ? "lounge" : "rooms";
  }
  function hotelPlan(seed, bx, bz) {
    const key = seed + ":" + bx + ":" + bz;
    let P = plans4.get(key);
    if (P) return P;
    const r = rand(seed, bx, bz, 5053), kind = kindOf2(seed, bx, bz), c = conn(seed, bx), S0 = site(seed, bx, bz);
    P = { bx, bz, kind, c, S: S0, rooms: [], keys: [], hall: null, exits: [], lifts: [], nums: S0 ? (S0.f + 1) * 1e3 + (bx - S0.x0 + (bz - S0.z0) * S0.w) * 40 : 0, lift: S0 && S0.lift, dim: S0 ? S0.dim[S0.f] : 0 };
    if (!S0) {
      P.none = 1;
      plans4.set(key, P);
      return P;
    }
    P.west = bx === S0.x0;
    P.east = bx === S0.x0 + S0.w - 1;
    P.north = bz === S0.z0;
    P.south = bz === S0.z1;
    let s = -1, e = -1;
    if (kind === "lobby") {
      s = 2;
      e = 10;
    } else if (kind !== "rooms") {
      if (c >= 5) {
        s = c - 5;
        e = c;
      } else {
        s = c + 1;
        e = c + 6;
      }
      s = Math.max(0, s);
      e = Math.min(NB, e);
    }
    if (s >= 0) P.hall = { s, e, x0: s * BAY + 1, x1: e * BAY, z0: 68, z1: 173, kind };
    if (P.hall && kind !== "lobby") {
      P.hall.lock = kind === "ball" ? 1 : r() < 0.5 ? 1 : 0;
      P.hall.gate = s + 1 + Math.floor(r() * (e - s - 2));
      P.hall.side = r() < 0.5 ? 0 : 1;
      P.hall.num = kind === "ball" ? "ballroom" : "lounge";
    }
    let n = 0;
    const luxury = Math.floor(r() * 4), exitRow = r() < 0.55 || kind === "lobby" ? r() < 0.5 ? 0 : 3 : -1, exitBay = c >= 5 ? Math.floor(r() * (c - 1)) : c + 1 + Math.floor(r() * (8 - c));
    ROWS.forEach((w, row) => {
      let skip = 0;
      for (let i = 0; i < NB; i++) {
        n++;
        if (i === c || P.lift && i === 1 && (row === 1 || row === 2) || P.hall && (row === 1 || row === 2) && i >= s && i < e) continue;
        const num = P.nums + row * 10 + i + 1;
        if (skip > 0) {
          skip--;
          continue;
        }
        if (row === exitRow && i === exitBay) {
          P.exits.push({ row, i });
          continue;
        }
        const v = r(), next = i + 1 < NB && i + 1 !== c && !(P.lift && i + 1 === 1 && (row === 1 || row === 2)) && !(P.hall && (row === 1 || row === 2) && i + 1 >= s && i + 1 < e) && !(row === exitRow && i + 1 === exitBay), wide = next && row === luxury && !P.rooms.some((q2) => q2.wide);
        const q = { row, i, num, x0: i * BAY + 1, x1: (i + 1) * BAY, z0: w.z0, z1: w.z1, n: w.n, seed: hash(seed, bx, bz, n, 5054) };
        if (wide) {
          q.wide = 1;
          q.x1 = (i + 2) * BAY;
          q.lock = 1;
          skip = 1;
        } else if (v > 0.5) q.shut = 1;
        else if (v < 0.07) q.lock = 1;
        q.tone = Math.floor(r() * 4);
        {
          const v2 = r();
          q.was = v2 < (P.dim ? 0.18 : 0.62);
          q.lit = v2 < (P.dim ? 0.35 : 0.78);
          q.bed = !q.lit && U(q.seed, 3) < 0.75;
        }
        q.flip = r() < 0.5 ? 1 : 0;
        q.dx = i * BAY + 12.5;
        P.rooms.push(q);
        if (q.lock) P.keys.push(num);
      }
    });
    if (P.hall && P.hall.lock) P.keys.push(P.nums + 11 + P.hall.s);
    if (P.hall) P.hall.code = P.nums + 11 + P.hall.s;
    for (const q of P.rooms) {
      const I = inside2(q), nz = q.n === 0 ? -1 : 1, zd = q.n === 0 ? q.z1 : q.z0, span = (a, b) => nz > 0 ? [zd + a, zd + b] : [zd - b, zd - a], [z0, z1] = span(0, I.B), [d0, d1] = span(6, 11);
      q.bath = { x0: q.x0 + I.bx0, x1: q.x0 + I.bx1, z0, z1, wx: q.flip ? q.x0 + I.bx0 - 1 : q.x0 + I.bx1, dz: (d0 + d1) / 2 };
    }
    for (const e2 of P.exits) {
      const w = ROWS[e2.row];
      e2.nz = w.n === 0 ? -1 : 1;
      e2.zd = (w.n === 0 ? w.z1 : w.z0) * PX;
      e2.x = (e2.i * BAY + 12.5) * PX;
      e2.z = e2.zd + e2.nz * 1.4;
    }
    if (P.hall && P.hall.gate != null) {
      P.hall.gx = (P.hall.gate * BAY + 12) * PX;
      P.hall.gz = ((P.hall.side ? 173 : 67) + 0.5) * PX;
    }
    plans4.set(key, P);
    if (plans4.size > 60) plans4.delete(plans4.keys().next().value);
    return P;
  }
  function inside2(q) {
    const w = q.x1 - q.x0, B = 14;
    return { w, d: 52, B, bx0: q.flip ? w - 8 : 0, bx1: q.flip ? w : 8 };
  }
  function columns(H2) {
    const o = [];
    if (H2.kind !== "lobby") return o;
    for (let i = H2.s + 1; i < H2.e; i++) for (const z of [84, 153]) o.push([i * BAY - 1, z, 4]);
    return o;
  }
  function makeHotel(seed, bx, bz, LAMP2, stuff) {
    const P = hotelPlan(seed, bx, bz), M = new Uint8Array(BL * BL).fill(WALL), R2 = new Int16Array(BL * BL).fill(-1), Q = new Uint8Array(BL * BL), r = rand(seed, bx, bz, 5060), lamps2 = [], rooms = [];
    let id = 0;
    const f = (x0, z0, x1, z1, v, zone) => {
      x0 = Math.max(0, Math.round(x0));
      z0 = Math.max(0, Math.round(z0));
      x1 = Math.min(BL, Math.round(x1));
      z1 = Math.min(BL, Math.round(z1));
      for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) {
        if (v != null) M[z * BL + x] = v;
        if (zone != null) Q[z * BL + x] = zone;
      }
    }, room = (x0, z0, x1, z1, use) => {
      const q = { n: id++, x0, z0, x1, z1, big: (x1 - x0) * (z1 - z0), links: 1, use };
      rooms.push(q);
      for (let z = Math.max(0, z0); z < Math.min(BL, z1); z++) for (let x = Math.max(0, x0); x < Math.min(BL, x1); x++) R2[z * BL + x] = q.n;
      return q;
    }, lamp = (x, z, w, o) => lamps2.push({ x, z, s: LAMP2.on, w, hid: 1, ...o });
    if (P.none) {
      const b2 = { seed, bx, bz, st: "hotel", M, R: R2, Q, rooms: [{ n: 0, x0: 0, z0: 0, x1: 1, z1: 1, big: 1, links: 1, use: "none" }], doors: [], dark: 1, lamps: lamps2, props: [], decals: [], holes: [], hotel: 1, P };
      return b2;
    }
    for (const [a, b2] of CORR) {
      f(P.west ? 1 : 0, a, BL, b2, OPEN, Z.hall);
      if (P.west) f(1, a, 3, b2, null, Z.end);
      if (P.east) f(BL - 2, a, BL, b2, null, Z.end);
      room(0, a, BL, b2, "corridor");
      for (let i = 0; i < NB; i++) lamp(i * BAY + 12.5, (a + b2) / 2, 0.92, { s: P.dim ? U(seed, bx, bz, i, a, 5061) < 0.3 ? LAMP2.on : U(seed, bx, bz, i, a, 5061) < 0.42 ? LAMP2.flick : LAMP2.off : U(seed, bx, bz, i, a, 5061) < 0.04 ? LAMP2.flick : LAMP2.on });
    }
    const cx = P.c * BAY + 6;
    f(cx, P.north ? 1 : 0, cx + WID, BL, OPEN, Z.hall);
    if (P.north) f(cx, 1, cx + WID, 3, null, Z.end);
    if (P.south) f(cx, BL - 2, cx + WID, BL, null, Z.end);
    for (const [a, b2] of CORR) f(cx, a, cx + WID, b2, OPEN, Z.hall);
    room(cx, 0, cx + WID, BL, "corridor");
    for (const z of [27, 82, 96, 110, 131, 145, 159, 214]) lamp(cx + 6.5, z, z === 27 || z === 214 ? 0.9 : 0.62);
    for (const q of P.rooms) {
      if (q.shut) {
        f(q.dx - 2.5, ROWS[q.row].door, q.dx + 2.5, ROWS[q.row].door + 1, DOORX, Z.edge);
        continue;
      }
      const I = inside2(q), nz = q.n === 0 ? -1 : 1, zd = q.n === 0 ? q.z1 : q.z0, at = (d) => zd + nz * d, span = (d02, d12) => nz > 0 ? [at(d02), at(d12)] : [at(d12), at(d02)];
      f(q.x0, q.z0, q.x1, q.z1, OPEN, Z.room + q.tone);
      room(q.x0, q.z0, q.x1, q.z1, q.wide ? "suite" : "guest");
      const door = ROWS[q.row].door;
      f(q.dx - 2.5, door, q.dx + 2.5, door + 1, DOORX, Z.edge);
      const [z0, z1] = span(0, I.B);
      f(q.x0 + I.bx0, z0, q.x0 + I.bx1, z1, OPEN, Z.bath);
      const wx = q.flip ? q.x0 + I.bx0 - 1 : q.x0 + I.bx1, [w0, w1] = span(I.B, I.B + 1);
      f(wx, z0, wx + 1, z1, WALL, 0);
      f(q.x0 + Math.min(I.bx0, q.flip ? I.bx0 - 1 : 0), w0, q.x0 + Math.max(I.bx1, q.flip ? 0 : I.bx1 + 1), w1, WALL, 0);
      const [d0, d1] = span(6, 11);
      f(wx, d0, wx + 1, d1, DOORX, Z.edge);
      const mz = at(34), mx = (q.x0 + q.x1) / 2;
      if (q.lit) {
        lamp(mx, mz, 0.62);
        lamp(q.x0 + 3.5, at(44), 0.3);
        lamp(q.x1 - 3.5, at(44), 0.3);
        lamp((q.bath.x0 + q.bath.x1) / 2, (z0 + z1) / 2, 0.55);
        lamp(q.flip ? q.x0 + 5 : q.x1 - 5, at(7), 0.34);
      } else if (q.bed) lamp((q.wide ? 1 : q.flip ? -1 : 1) < 0 ? q.x0 + 3.5 : q.x1 - 3.5, at(38), 0.4);
    }
    for (const e of P.exits) {
      const w = ROWS[e.row], x = e.i * BAY + 12.5, nz = w.n === 0 ? -1 : 1, zd = w.n === 0 ? w.z1 : w.z0;
      f(x - 5, Math.min(zd, zd + nz * 16), x + 6, Math.max(zd, zd + nz * 16), OPEN, Z.exit);
      f(x - 2.5, w.door, x + 2.5, w.door + 1, LINTEL, Z.edge);
      room(Math.round(x - 5), Math.min(zd, zd + nz * 16), Math.round(x + 6), Math.max(zd, zd + nz * 16), "exit");
      lamp(x, zd + nz * 9, 0.75, { s: LAMP2.on });
    }
    if (P.lift) {
      if (!P.hall) f(49, 92, 54, 148, OPEN, Z.hall);
      for (const z of [105, 132]) {
        f(40, z - 4, 48, z + 4, OPEN, Z.cab);
        f(48, z - 3, 49, z + 3, DOORX, Z.edge);
        lamp(44, z, 0.55);
        room(40, z - 4, 48, z + 4, "lift");
      }
      if (!P.hall) for (const z of [105, 119, 132]) lamp(51, z, 0.4);
    }
    if (P.hall) {
      const H2 = P.hall, zone = { lobby: Z.lobby, ball: Z.ball, lounge: Z.lounge }[H2.kind];
      f(H2.x0, H2.z0, H2.x1, H2.z1, OPEN, zone);
      room(H2.x0, H2.z0, H2.x1, H2.z1, H2.kind);
      for (const [x, z, s] of columns(H2)) f(x, z, x + s, z + s, WALL, 0);
      if (H2.kind === "lobby") {
        for (const z of [67, 173]) for (let i = H2.s; i < H2.e; i++) if (i === P.c || (i - H2.s) % 3 === 2) {
          f(i * BAY + 4, z, i * BAY + 21, z + 1, LINTEL, Z.edge);
        }
        for (let x = H2.x0 + 20; x < H2.x1 - 8; x += 36) for (const z of [100, 141]) lamp(x, z, 1.05);
        for (const [x, z] of columns(H2)) {
          lamp(x + 2, z < 120 ? z + 7 : z - 3, 0.42);
        }
      } else {
        const x = H2.gate * BAY + 12, z = H2.side ? 173 : 67;
        f(x - 5, z, x + 5, z + 1, DOORX, Z.edge);
        for (let a = H2.x0 + 14; a < H2.x1 - 6; a += 32) for (const b2 of [92, 120, 149]) lamp(a, b2, H2.kind === "ball" ? 0.72 : 0.74);
      }
    }
    const b = { seed, bx, bz, st: "hotel", M, R: R2, Q, rooms, doors: [], dark: 0, lamps: lamps2, props: [], decals: [], holes: [], hotel: 1, P };
    stuff && stuff(b, P, r);
    return b;
  }

  // src/world/hotelstuff.js
  var GOLD = 9999;
  var NIGHT = ["bonbon", "bonbon", "note", "coin", "candle", "choco", "pencil", "battery", "gauze", "photo_", "chalk", "glow"];
  var DESK = ["note", "note", "pencil", "coin", "candle", "torch", "battery", "map_", "notebook", "compass", "bar"];
  var WARD = ["fabricr", "fabricr", "torch", "candle", "beer", "champ", "crackers", "water", "glow", "cookies", "aid", "crackers", "cookies", "fruit", "fabricr", "satchel"];
  function stuffHotel(b, P, r) {
    const L = b.props, m = (v) => v * PX, add = (k, x, z, rot, o) => {
      const p = { id: b.bx + "," + b.bz + "," + L.length, k, x, z, r: rot, v: Math.floor(r() * 1e3), ...o };
      L.push(p);
      return p;
    }, put = (p, k, s, o) => {
      if (!k || k.endsWith("_")) return null;
      const l = { u: p.id + ":" + (p.loot = p.loot || []).length, k, s, ...o };
      if (k === "coin") l.c = r.int(1, 4);
      if (k === "glow") l.c = r.int(1, 3);
      if (k === "fabricr") l.c = r.int(1, 3);
      if (k === "torch") l.q = Math.round((0.25 + 0.7 * r()) * 100) / 100;
      if (k === "note") l.n = Math.floor(r() * NOTES.length);
      p.loot.push(l);
      return l;
    }, id = (q) => P.bx + "," + P.bz + ":" + q, hide = [];
    if (P.none) return;
    const cx = m(P.c * BAY + 12.5), H2 = P.hall;
    for (const q of P.rooms) {
      const I = inside2(q), nz = q.n === 0 ? -1 : 1, zd = m(q.n === 0 ? q.z1 : q.z0), x0 = m(q.x0), x1 = m(q.x1), at = (d2) => zd + nz * d2, rm = id(q.num), W = x1 - x0, door = m(ROWS[q.row].door + 0.5), far2 = nz < 0 ? 0 : 2, toFar = nz < 0 ? 2 : 0;
      if (q.shut) {
        add("h_shut", m(q.dx), door, nz < 0 ? 0 : 2, { num: q.num });
        continue;
      }
      const R0 = nz < 0 ? 0 : 2, far0 = R0 === 2 === !q.flip;
      add("h_door", m(q.dx), door, far0 ? R0 : (R0 + 2) % 4, { num: q.num, lock: q.lock ? q.num : 0, side: far0 ? 1 : -1, open: q.lock ? 0 : r() < 0.22 ? 0.3 + r() * 1.1 : 0, gate: rm, lim: 2 });
      const o = { rm }, s = q.flip ? 1 : -1;
      const wall = (sd, d2, k, e) => {
        const f = F[k];
        return add(k, sd < 0 ? x0 + (f.wall ? 4e-3 : f.d / 2 + 0.03) : x1 - (f.wall ? 4e-3 : f.d / 2 + 0.03), at(d2), sd < 0 ? 1 : 3, { ...o, ...e });
      }, slot = (p, pool2, c, s2) => {
        if (r() < c) put(p, r.pick(pool2), s2);
        hide.push([p, s2, q]);
      };
      const suite = q.wide, bs = s, bd = 6.3, bedSide = suite ? 1 : -s;
      wall(bedSide, bd, "h_bed");
      for (const e of [-1.32, 1.32]) {
        const n = wall(bedSide, bd + e, "h_night");
        slot(n, NIGHT, 0.42, "d0");
        if (r() < 0.12) put(n, r.pick(["bonbon", "choco", "candle", "mbox"]), "t0");
        add("h_lamp", n.x - (bedSide < 0 ? -0.02 : 0.02), n.z + (n.r === 1 ? 0.1 : -0.1) * 0, n.r, { ...o, y: 0.622, on: (q.was || r(), q.lit || q.bed && e > 0) ? 1 : 0, dx: 1 });
      }
      wall(bedSide, bd, r.pick(["h_art1", "h_art2", "h_art3"]), { y: 2.12 });
      const w = add("h_ward", m((q.bath.x0 + q.bath.x1) / 2), at(3 + 0.02 + F.h_ward.d / 2), toFar, o);
      for (const k of ["s0", "s1", "s3"]) if (r() < 0.13) put(w, r.pick(WARD), k);
      hide.push([w, "s2", q]);
      if (r() < 8e-3) put(w, "trunk", "s4");
      const op = -bedSide, d = wall(op, 6.9, "h_desk");
      slot(d, DESK, 0.45, "d0");
      if (r() < 0.25) put(d, r.pick(["note", "candle", "coin", "pencil", "beer"]), "t0");
      wall(op, 6.9, r.pick(["h_art1", "h_art3"]), { y: 1.78 });
      add("h_chair", d.x + op * -0.52, d.z, op < 0 ? 3 : 1, o);
      add("h_wing", op < 0 ? x0 + 0.72 : x1 - 0.72, at(9.15), nz < 0 ? op < 0 ? 0.5 : 3.5 : op < 0 ? 1.5 : 2.5, o);
      if (suite) {
        const mx = x0 + W * 0.42;
        add("h_sofa", mx, at(9.35), far2, o);
        const c = add("h_coffee", mx, at(8.2), far2, o);
        {
          const k2 = r() < 0.6 ? r.pick(["champ", "choco", "mbox", "champ"]) : null;
          if (P.S.f === 7) put(c, "mkey", "t0", { a: 0 });
          else if (k2) put(c, k2, "t0");
        }
        add("h_wing", mx - 1.5, at(8.1), 1, o);
        add("h_wing", mx + 1.5, at(8.1), 3, o);
        add("h_clock", x1 - 0.9, at(3.4), toFar, o);
        const k = wall(op, 3.6 + 1, "h_book");
        add("h_palm", x0 + 0.45, at(9.9), 0, o);
        const d2 = r() < 0.22 ? "trunk" : "mbox";
        put(w, d2, "s4");
        put(w, "champ", "s1");
      }
      const B = q.bath, bx0 = m(B.x0), bx1 = m(B.x1), out = s < 0 ? bx0 : bx1;
      add("h_bath", out - s * (0.42 + 0.03), at(1.05), nz < 0 ? 1 : 3, o);
      add("h_sink", (bx0 + bx1) / 2 - s * 0.47, at(2.8 - 0.29), far2 === 0 ? 0 : 2, o).left = r() < 0.25 ? 0 : 1;
      L[L.length - 1].r = nz < 0 ? 0 : 2;
      add("h_wc", out - s * 0.36, at(2.8 - 0.36), nz < 0 ? 0 : 2, o);
    }
    for (const [a, z1] of CORR) {
      if (r() < 0.5) {
        const n = r() < 0.5 ? 0 : 2, i = r.int(0, NB - 1);
        if (Math.abs(i - P.c) > 1) add("h_cart", m(i * BAY + (r() < 0.5 ? 4.5 : 19.5)), m(n ? z1 : a) + (n ? -0.36 : 0.36), 0, {});
      }
      const zc = m((a + z1) / 2);
      for (const s of [-1, 1]) if (r() < 0.5) add(r() < 0.6 ? "h_palm" : "h_wing", cx + s * 1.62, m(a) + 0.38, s < 0 ? 0.4 : 3.6, {});
      if (r() < 0.4) {
        const p = add("spot", m(8 + r() * (BL - 16)), zc + (r() - 0.5) * 1.4, 0);
        put(p, r.pick(["bonbon", "coin", "note", "glow", "candle"]), "f", { a: r() * 6.28 });
      }
    }
    for (const z of [22, 30, 200, 210, 218]) if (r() < 0.5) {
      const s = r() < 0.5 ? 1 : -1;
      add(r.pick(["h_art1", "h_art2", "h_art3"]), cx + s * (1.3 - 4e-3), z === 200 ? m(202) : m(z === 22 ? 12.5 : z === 30 ? 36.5 : z === 210 ? 204.5 : 228.5), s > 0 ? 3 : 1, {});
    }
    if (P.lift) {
      const X = m(49) + 0.042;
      for (const [k, z] of [105, 132].entries()) add("h_call", X, m(z) + 1, 1, { y: 1.14, cab: k + 2 * P.S.li, f: P.S.f, site: P.S.i });
      if (!H2) {
        add("h_wing", m(49) + 0.5, m(118.5) - 0.55, 1, {});
        add("h_wing", m(49) + 0.5, m(118.5) + 0.55, 1, {});
      }
    }
    if (H2) {
      const x0 = m(H2.x0), x1 = m(H2.x1), z0 = m(H2.z0), z1 = m(H2.z1), o = H2.kind === "lobby" ? {} : { rm: id(H2.kind) }, mid2 = (z0 + z1) / 2;
      if (H2.kind !== "lobby") {
        const gz = H2.gz, n = H2.side ? 0 : 2, sr = n === 0 ? 1 : -1;
        for (const e of [-1, 1]) add("h_door", H2.gx + e * 0.455, gz, e * sr < 0 ? n : n + 2, { num: H2.code, lock: H2.lock ? H2.code : 0, gate: id(H2.kind), side: e * sr < 0 ? 1 : -1, pair: 1, lim: 2 });
      }
      if (H2.kind === "lobby") {
        const rx = x1 - 1.9;
        for (let i = -1; i <= 1; i++) {
          const d = add("h_recep", rx, mid2 + i * 2.44, 3, {});
          if (i === 0) put(d, "bell", "t1");
          else if (r() < 0.7) put(d, r.pick(["note", "choco", "candle", "map_"]), "t0");
          hide.push([d, "t2", null]);
        }
        for (const i of [-1, 1]) add("h_keys", x1 - 4e-3, mid2 + i * 0.95, 3, {});
        add("h_clock", x1 - 0.22, mid2 + 3, 3, {});
        add("h_clock", x1 - 0.22, mid2 - 3, 3, {});
        add("h_center", (x0 + x1) / 2, mid2, 0, {});
        for (const [a, c] of columns(H2)) {
          const X = m(a + 2), Z3 = m(c + 2), s = c < 120 ? 1 : -1;
          if (r() < 0.75) add("h_palm", X + 0.8, Z3 + s * 0.25, r() * 4, {});
          if (r() < 0.75) add("h_palm", X - 0.8, Z3 + s * 0.25, r() * 4, {});
        }
        const seats = [[x0 + 5.2, mid2], [x0 + 12.4, mid2 - 4.2], [x0 + 12.4, mid2 + 4.2], [x1 - 9.2, mid2 - 4.2], [x1 - 9.2, mid2 + 4.2]];
        for (const [X, Z3] of seats) {
          const c = add("h_coffee", X, Z3, 0, {});
          if (r() < 0.4) put(c, r.pick(["note", "candle", "bonbon", "champ"]), "t0");
          add("h_sofa", X, Z3 - 1.15, 0, {});
          add("h_wing", X - 0.75, Z3 + 1.2, 2.2, {});
          add("h_wing", X + 0.75, Z3 + 1.2, 1.8, {});
        }
        add("h_cart", rx - 2, mid2 + 5.2, 0.3, {});
        for (const s of [-1, 1]) for (let i = H2.s, n = 0; i < H2.e; i++) {
          if (i === P.c || (i - H2.s) % 3 === 2) continue;
          add(["h_art1", "h_art2", "h_art3"][n++ % 3], m(i * BAY + 12), s < 0 ? z0 + 4e-3 : z1 - 4e-3, s < 0 ? 0 : 2, { y: 2.05 });
        }
      } else if (H2.kind === "ball") {
        const e = H2.gate - H2.s < (H2.e - H2.s) / 2 ? 1 : 0, sx = e ? x1 - 2.2 : x0 + 2.2, a0 = e ? x0 + 1.6 : x0 + 6.2, a1 = e ? x1 - 6.2 : x1 - 1.6;
        add("h_piano", sx, mid2 - 2, e ? 3 : 1, { ...o, y: 0.54 });
        for (let i = 0; i < 3; i++) add("h_chair", sx + (e ? 0.4 : -0.4), mid2 + 1.2 + i * 0.9, e ? 3 : 1, { ...o, y: 0.54 });
        for (let x = a0; x <= a1; x += 2.9) for (const z of [z0 + 2, z1 - 2]) {
          if (Math.abs(x - H2.gx) < 1.9 && Math.abs(z - H2.gz) < 3.4 || r() < 0.12) continue;
          const t = add("h_btable", x, z, r() * 4, { ...o, on: 1 });
          for (let i = 0; i < 4; i++) {
            if (r() < 0.15) continue;
            const an = i * 1.5708 + 0.785, X = x + Math.sin(an) * 0.92, Z3 = z + Math.cos(an) * 0.92;
            add("h_chair", X, Z3, (an / 1.5708 + 2) % 4, o);
          }
        }
        for (const s of [-1, 1]) for (let i = 0; i < 2; i++) {
          const p = add("spot", a0 + r() * (a1 - a0), mid2 + s * r() * 3, 0, o);
          put(p, r.pick(["champ", "candle", "beer", "bonbon", "champ"]), "f", { a: r() * 6.28 });
        }
        const c = add("h_coffee", e ? x0 + 1 : x1 - 1, mid2, 1, o);
        put(c, "champ", "t0");
        hide.push([c, "t0b", null]);
      } else {
        const bk = (x, z, rot) => add("h_book", x, z, rot, o);
        for (let x = x0 + 1.2; x < x1 - 0.8; x += 1.26) for (const s of [-1, 1]) {
          const z = s < 0 ? z0 + 0.23 : z1 - 0.23;
          if (Math.abs(x - H2.gx) < 1.8 && Math.abs(z - H2.gz) < 1.5) continue;
          if (Math.abs(x - (x0 + x1) / 2) < 1.5 && s === (H2.side ? -1 : 1)) continue;
          bk(x, z, s < 0 ? 0 : 2);
        }
        const fs = H2.side ? -1 : 1, fx = (x0 + x1) / 2, fz = fs < 0 ? z0 + 0.24 : z1 - 0.24;
        add("h_fire", fx, fz, fs < 0 ? 0 : 2, { ...o, on: 1 });
        add("h_art3", fx, fs < 0 ? z0 + 4e-3 : z1 - 4e-3, fs < 0 ? 0 : 2, { ...o, y: 1.95 });
        for (const e of [-1, 1]) add("h_wing", fx + e * 1.25, fz - fs * 1.7, fs < 0 ? e < 0 ? 1.4 : 2.6 : e < 0 ? 0.6 : 3.4, o);
        add("h_sofa", fx, fz - fs * 3.6, fs < 0 ? 2 : 0, o);
        const c = add("h_coffee", fx, fz - fs * 2.55, 0, o);
        put(c, r.pick(["mbox", "champ", "candle", "choco", "beer"]), "t0");
        hide.push([c, "t0b", null]);
        const nx = Math.max(2, Math.round((x1 - x0 - 6.8) / 6) + 1);
        for (let j = 0; j < nx; j++) for (const z of [mid2 - 5.4, mid2 + 0.2, mid2 + 5.2]) {
          const x = x0 + 3.4 + (x1 - x0 - 6.8) * j / (nx - 1);
          if (Math.hypot(x - H2.gx, z - H2.gz) < 3 || Math.abs(x - fx) < 3.4 && Math.abs(z - fz) < 6 || r() < 0.22) continue;
          const q = add("h_coffee", x, z, 0, o);
          if (r() < 0.4) put(q, r.pick(["note", "beer", "candle", "bonbon"]), "t0");
          add("h_wing", x - 0.9, z + 0.9, 2.4, o);
          add("h_wing", x + 0.9, z - 0.9, 0.4, o);
          if (r() < 0.4) add("h_palm", x + 1.3, z + 1.3, 0, o);
        }
        add("h_clock", x0 + 0.2, mid2, 1, o);
      }
    }
    const free = hide.filter((h) => h[2] && !h[2].lock && /^[ds]/.test(h[1])), desk = hide.filter((h) => h[1] === "t2"), lay = (n, h) => {
      const [p, s] = h, l = (p.loot || []).find((q) => q.s === s);
      if (l) {
        p.loot.splice(p.loot.indexOf(l), 1);
        p.loot.forEach((q, i) => {
          q.u = p.id + ":" + i;
        });
      }
      put(p, "hkey", s, { n });
    };
    P.keys.forEach((n, i) => {
      const L2 = free.length ? free : desk;
      if (!L2.length) return;
      const h = L2.splice(Math.floor(r() * L2.length), 1)[0];
      lay(n, h);
    });
    const S = P.S, B0 = building(b.seed, S.i);
    if (S.f === B0.gold && P.bx === S.x0 + hash(b.seed, S.i, 881) % S.w && P.bz === S.z0 + hash(b.seed, S.i, 882) % S.d && free.length) lay(GOLD, free[Math.floor(r() * free.length)]);
  }

  // src/world/arcade.js
  var isArcade = (bz) => bz < ARCB;
  var Z2 = { none: 0, edge: 2, exit: 36, space: 40, rings: 41, food: 42, walk: 43, entry: 44, cine: 45, back: 46 };
  var TOPS = { none: 3.1, space: 3.1, rings: 3.1, food: 3.72, walk: 4.8, entry: 7, cine: 5.4, back: 3.1, exit: 3.1 };
  var HUE = [[1, 0.13, 0.52], [0.08, 0.76, 1], [0.46, 0.14, 1], [1, 0.74, 0.12], [1, 0.36, 0.09], [1, 0.07, 0.06], [0.16, 1, 0.34], [1, 0.86, 0.74], [0.13, 0.24, 1], [0.92, 0.16, 1]];
  var PINK = 0;
  var CYAN = 1;
  var PURP = 2;
  var YEL = 3;
  var AMB = 4;
  var RED = 5;
  var GRN = 6;
  var WHI = 7;
  var BLU = 8;
  var MAG = 9;
  var GAMES = 12;
  var GLOWS = [CYAN, YEL, PINK, GRN, AMB, BLU, RED, CYAN, MAG, YEL, GRN, WHI];
  var isOpenKind = (k) => k === "walk" || k === "food" || k === "entry" || k === "cine";
  var U2 = (s, ...a) => hash(s, ...a) / 4294967296;
  var malls = /* @__PURE__ */ new Map();
  var plans5 = /* @__PURE__ */ new Map();
  var PITCHA = 20;
  function mall(seed, i) {
    const k = seed + ":" + i;
    let m = malls.get(k);
    if (m) return m;
    const r = rand(seed, i, 6101);
    m = { i, x0: i * PITCHA, w: r.int(9, 12), d: r.int(6, 8) };
    m.z1 = ARCB - 1;
    m.z0 = m.z1 - m.d + 1;
    m.s = m.z0 + Math.floor(m.d / 2);
    m.e = m.x0 + Math.floor(m.w / 2);
    malls.set(k, m);
    if (malls.size > 40) malls.delete(malls.keys().next().value);
    return m;
  }
  function mallAt(seed, bx, bz) {
    if (!isArcade(bz)) return null;
    const m = mall(seed, Math.floor((bx + 4) / PITCHA));
    return bx >= m.x0 && bx < m.x0 + m.w && bz >= m.z0 && bz <= m.z1 ? m : null;
  }
  function kindOf3(seed, bx, bz) {
    const m = mallAt(seed, bx, bz);
    if (!m) return "none";
    const dx = bx - m.e, dz = bz - m.s, a = Math.abs(dx), style = U2(seed, Math.floor(bx / 2), Math.floor(bz / 2), 6102) < 0.55 ? "space" : "rings";
    if (!dz) return a === 0 ? "entry" : a % 4 === 2 ? "food" : a % 4 === 0 ? "cine" : "walk";
    if (!dx && Math.abs(dz) === 1) return "rings";
    const q = U2(seed, bx, bz, 6104);
    if (q < 0.1) return "food";
    if (q < 0.17) return "cine";
    if (q < 0.25) return "walk";
    return style;
  }
  function gaps(seed, bx, bz, ax) {
    const A = kindOf3(seed, bx, bz), B = ax ? kindOf3(seed, bx, bz - 1) : kindOf3(seed, bx - 1, bz);
    if (A === "none" || B === "none") return [];
    const r = rand(seed, bx, bz, ax, 6103), oa = isOpenKind(A), ob = isOpenKind(B);
    if (oa && ob) {
      const w2 = A === "entry" || B === "entry" ? 34 : 40;
      return [[120 - w2, 120 + w2]];
    }
    if (oa !== ob) return [[96, 144]];
    if (r() < 0.34) return [[70, 170]];
    const u = r.int(48, 58), v = r.int(160, 170), w = r.int(20, 28);
    return r() < 0.22 ? [[108, 108 + w]] : [[u, u + w], [v, v + w]];
  }
  function arcadePlan(seed, bx, bz) {
    const key = seed + ":" + bx + ":" + bz;
    let P = plans5.get(key);
    if (P) return P;
    const m = mallAt(seed, bx, bz), kind = kindOf3(seed, bx, bz), r = rand(seed, bx, bz, 6105);
    P = { bx, bz, kind, mall: m, game: kind === "space" || kind === "rings", none: !m, exits: [], backs: [], cols: [], mach: [], neon: [], lamps: [], signs: [], keep: [], gaps: [], v: Math.floor(r() * 4), top: TOPS[kind] };
    plans5.set(key, P);
    if (plans5.size > 90) plans5.delete(plans5.keys().next().value);
    if (!m) return P;
    const G = P.gaps = [gaps(seed, bx, bz + 1, 1), gaps(seed, bx + 1, bz, 0), gaps(seed, bx, bz, 1), gaps(seed, bx, bz, 0)];
    const kinds = P.next = [kindOf3(seed, bx, bz + 1), kindOf3(seed, bx + 1, bz), kindOf3(seed, bx, bz - 1), kindOf3(seed, bx - 1, bz)];
    P.dead = P.game && r() < 0.16 && !(bx === m.e && Math.abs(bz - m.s) === 1) ? 1 : 0;
    G.forEach((L, s) => {
      for (const [a, b] of L) P.keep.push(s === 0 ? [a - 3, 222, b + 3, 240] : s === 2 ? [a - 3, 0, b + 3, 18] : s === 1 ? [222, a - 3, 240, b + 3] : [0, a - 3, 18, b + 3]);
    });
    if (kind !== "entry") for (let c = 0; c < 4; c++) {
      const sx = c & 1, sz = c >> 1, q = r();
      if (q < 0.13) {
        const w = 11, d = 20, x0 = sx ? 240 - w : 1, z0 = sz ? 240 - d : 1;
        P.exits.push({ x0, z0, x1: x0 + w, z1: z0 + d, sx, sz, nz: sz ? 1 : -1, door: sz ? z0 - 1 : z0 + d, dx: x0 + 5.5 });
      } else if (q < 0.13 + (P.game || kind === "food" ? 0.3 : 0.14)) {
        const w = 34, d = 26, x0 = sx ? 240 - w : 1, z0 = sz ? 240 - d : 1;
        P.backs.push({ x0, z0, x1: x0 + w, z1: z0 + d, sx, sz, door: sz ? z0 - 1 : z0 + d, dx: x0 + 17, seed: hash(seed, bx, bz, c, 6106) });
      }
    }
    for (const e of P.backs) e.lit = U2(e.seed, 1) < 0.75 ? 1 : 0;
    for (const e of P.exits) {
      e.x = e.dx * PX;
      e.zd = (e.sz ? e.z0 : e.z1) * PX;
      P.keep.push([e.x0 - 3, e.z0 - (e.sz ? 12 : 1), e.x1 + 3, e.z1 + (e.sz ? 0 : 12)]);
    }
    for (const e of P.backs) P.keep.push([e.x0 - 1, e.z0 - (e.sz ? 1 : 1), e.x1 + 1, e.z1 + 1], [e.dx - 6, e.door - 9, e.dx + 6, e.door + 10]);
    if (P.game) hallPlan2(P, r);
    else ({ food: foodPlan, walk: walkPlan, entry: entryPlan, cine: cinePlan })[kind](P, r);
    shops(P, kinds, G);
    {
      const rooms = [...P.exits, ...P.backs], in_ = (x, z, y = 3, R2 = 0) => y < 3.13 && rooms.some((e) => x > (e.x0 - 1.4) * PX - R2 && x < (e.x1 + 1.4) * PX + R2 && z > (e.z0 - 1.4) * PX - R2 && z < (e.z1 + 1.4) * PX + R2);
      const bad = (P.halos || []).filter((q) => in_(q[0], q[1], 2.6, q[2]));
      P.neon = P.neon.filter((n) => {
        if (bad.some((q) => Math.abs(Math.hypot(n.a[0] - q[0], n.a[2] - q[1]) - q[2]) < 0.02 && Math.abs(Math.hypot(n.b[0] - q[0], n.b[2] - q[1]) - q[2]) < 0.02)) return false;
        for (const t of [0, 0.25, 0.5, 0.75, 1]) if (in_(n.a[0] + (n.b[0] - n.a[0]) * t, n.a[2] + (n.b[2] - n.a[2]) * t, (n.a[1] + n.b[1]) / 2)) return false;
        return true;
      });
      if (P.halos) P.halos = P.halos.filter((q) => !bad.includes(q));
      if (P.stars) P.stars = P.stars.filter((q) => !in_(q[0], q[1], 2.5, 0.25));
      if (P.spots) P.spots = P.spots.filter((q) => !in_(q[0], q[1], 2.9, 0.1));
    }
    return P;
  }
  var L3 = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  function tube(P, a, b, c, o = {}) {
    P.neon.push({ a, b, c, cap: 1, r: o.r || 0.013, f: o.f || 0, on: o.on == null ? 1 : o.on, g: o.g == null ? 1 : o.g });
    if (o.w === 0 || o.on === 0) return;
    const l = L3(a, b), n = Math.max(1, Math.round(l / (o.step || 2.6)));
    for (let i = 0; i < n; i++) {
      const k = (i + 0.5) / n;
      glow(P, (a[0] + (b[0] - a[0]) * k) / PX, (a[2] + (b[2] - a[2]) * k) / PX, c, (o.w || 0.3) * Math.min(1, l / n / 2.2), o.R || 34);
    }
  }
  function ring(P, x, y, z, rad, c, o = {}) {
    const n = o.n || 20, a0 = o.a0 || 0, a1 = o.a1 == null ? Math.PI * 2 : o.a1;
    let p = null;
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0) * i / n, q = [x + Math.cos(a) * rad, y, z + Math.sin(a) * rad];
      if (p) P.neon.push({ a: p, b: q, c, ta: [-Math.sin(a - (a1 - a0) / n), 0, Math.cos(a - (a1 - a0) / n)], tb: [-Math.sin(a), 0, Math.cos(a)], r: o.r || 0.013, f: o.f || 0, on: o.on == null ? 1 : o.on, g: o.g == null ? 1 : o.g });
      p = q;
    }
    if (o.w && o.on !== 0) glow(P, x / PX, z / PX, c, o.w, o.R || 38);
  }
  function glow(P, x, z, c, w, R2 = 34) {
    P.lamps.push({ x, z, c: typeof c === "number" ? HUE[c] : c, w, R: R2 });
  }
  var inside3 = (K, x0, z0, x1, z1) => K.some((k) => x1 > k[0] && x0 < k[2] && z1 > k[1] && z0 < k[3]);
  var MACH = [{ w: 0.68, d: 0.84, h: 1.8 }, { w: 0.74, d: 0.92, h: 1.9 }, { w: 0.74, d: 1.62, h: 1.86 }, { w: 0.62, d: 1.36, h: 1.72 }];
  var quadOf = (x, z, w, d, a) => {
    const s = Math.sin(a), c = Math.cos(a);
    return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [x + c * u * w / 2 + s * v * d / 2, z - s * u * w / 2 + c * v * d / 2]);
  };
  function meet(A, B, gap = 0.012) {
    for (const P of [A, B]) for (let i = 0; i < 4; i++) {
      const a = P[i], b = P[(i + 1) % 4], nx = b[1] - a[1], nz = a[0] - b[0], l = Math.hypot(nx, nz);
      let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
      for (const p of A) {
        const v = (p[0] * nx + p[1] * nz) / l;
        a0 = Math.min(a0, v);
        a1 = Math.max(a1, v);
      }
      for (const p of B) {
        const v = (p[0] * nx + p[1] * nz) / l;
        b0 = Math.min(b0, v);
        b1 = Math.max(b1, v);
      }
      if (a1 < b0 + gap || b1 < a0 + gap) return false;
    }
    return true;
  }
  function machine(P, r, x, z, ang, t, n) {
    const M = MACH[t], s = Math.sin(ang), c = Math.cos(ang), d = M.d / PX / 2 + 0.3, X = x + s * d, Z3 = z + c * d, R2 = Math.max(M.w, M.d) / PX / 2 * (Math.abs(s * c) > 0.2 ? 0.92 : 1), hx = Math.abs(c) > 0.9 ? M.w / PX / 2 : Math.abs(s) > 0.9 ? M.d / PX / 2 : R2, hz = Math.abs(c) > 0.9 ? M.d / PX / 2 : Math.abs(s) > 0.9 ? M.w / PX / 2 : R2;
    if (X - hx < 1.2 || Z3 - hz < 1.2 || X + hx > 239.8 || Z3 + hz > 239.8 || inside3(P.keep, X - hx, Z3 - hz, X + hx, Z3 + hz) || P.cols.some((q2) => Math.abs(q2.x - X) < hx + q2.s + 1.2 && Math.abs(q2.z - Z3) < hz + q2.s + 1.2)) return null;
    const me = quadOf(X * PX, Z3 * PX, M.w, M.d, ang);
    for (const o of P.mach) if (Math.abs(o.x - X * PX) < 2.4 && Math.abs(o.z - Z3 * PX) < 2.4 && meet(me, o.me || (o.me = quadOf(o.x, o.z, MACH[o.t].w, MACH[o.t].d, o.a)))) return null;
    const q = { x: X * PX, z: Z3 * PX, a: ang, t, n, on: r() < (P.dead ? 0.16 : 0.8) ? r() < 0.07 ? 2 : 1 : 0, id: P.mach.length, s: Math.floor(r() * 1e3) };
    P.mach.push(q);
    if (q.on) glow(P, X + s * (M.d / PX / 2 + 1.6), Z3 + c * (M.d / PX / 2 + 1.6), GLOWS[n], t === 3 ? 0.13 : 0.2, 15);
    return q;
  }
  var TYPE = (r) => {
    const q = r();
    return q < 0.36 ? 0 : q < 0.72 ? 1 : q < 0.85 ? 3 : 2;
  };
  function hallPlan2(P, r) {
    const { kind } = P, sp = kind === "space";
    for (const x of [60, 120, 180]) for (const z of [60, 120, 180]) if (!(x === 120 && z === 120)) P.cols.push({ x, z, s: 2, k: "sq" });
    const used = /* @__PURE__ */ new Set(), pickG = () => {
      let n = Math.floor(r() * GAMES);
      if (used.size > 8) used.clear();
      while (used.has(n)) n = (n + 1) % GAMES;
      used.add(n);
      return n;
    };
    const run = (x, z, ux, uz, ang, len, t) => {
      let p = 0, k = 0;
      while (p < len) {
        const T = t == null ? 0 : t < 2 ? k % 3 === 2 ? 1 - t : t : t, w = MACH[T].w / PX + 0.35;
        if (p + w > len) break;
        if (r() > 0.06) machine(P, r, x + ux * (p + w / 2), z + uz * (p + w / 2), ang, T, pickG());
        p += w;
        k++;
      }
    };
    for (const [n, x, z, ux, uz, a] of [[2, 0, 1, 1, 0, 0], [0, 0, 239.9, 1, 0, Math.PI], [3, 1, 0, 0, 1, Math.PI / 2], [1, 239.9, 0, 0, 1, -Math.PI / 2]]) {
      let p = 5 + r() * 4;
      while (p < 232) {
        const l = 16 + r() * 26;
        if (r() < 0.78) run(x + ux * p, z + uz * p, ux, uz, a, Math.min(l, 235 - p), TYPE(r));
        p += l + 5 + r() * 12;
      }
    }
    const lay = P.lay = Math.floor(r() * 4), dbl = (x, z, l, along, t) => {
      if (along) {
        run(x, z + 0.2, 1, 0, 0, l, t);
        run(x, z - 0.2, 1, 0, Math.PI, l, t);
      } else {
        run(x + 0.2, z, 0, 1, Math.PI / 2, l, t);
        run(x - 0.2, z, 0, 1, -Math.PI / 2, l, t);
      }
    };
    if (lay === 0) {
      for (const z of [42, 80, 100, 140, 160, 198]) for (const x of [30, 74, 134, 178]) if (r() < 0.4) dbl(x, z, 22 + r() * 16, 1, TYPE(r));
    } else if (lay === 1) {
      for (const x of [42, 80, 100, 140, 160, 198]) for (const z of [30, 74, 134, 178]) if (r() < 0.4) dbl(x, z, 22 + r() * 16, 0, TYPE(r));
    } else if (lay === 2) {
      for (const [cx, cz] of [[90, 90], [150, 90], [90, 150], [150, 150], [120, 120], [36, 90], [204, 150], [90, 204], [150, 36]]) {
        if (r() < 0.12) continue;
        const t = r() < 0.7 ? 0 : 1, n = 8, R2 = 8.6;
        for (let i = 0; i < n; i++) if (r() > 0.1) machine(P, r, cx + Math.sin(i / n * 6.28319) * (R2 - MACH[t].d / PX - 0.4), cz + Math.cos(i / n * 6.28319) * (R2 - MACH[t].d / PX - 0.4), i / n * 6.28319, t, pickG());
      }
    } else {
      const d = Math.SQRT1_2, s = r() < 0.5 ? 1 : -1;
      for (const [cx, cz] of [[34, 90], [90, 34], [90, 90], [150, 90], [90, 150], [150, 150], [206, 150], [150, 206], [34, 150], [206, 90]]) {
        if (r() < 0.34) continue;
        const l = 25 + r() * 15, t = r() < 0.5 ? 0 : 1, a = s > 0 ? -Math.PI / 4 : Math.PI / 4;
        run(cx - d * l / 2 + Math.sin(a) * 0.6, cz - s * d * l / 2 + Math.cos(a) * 0.6, d, s * d, a, l, t);
        run(cx - d * l / 2 - Math.sin(a) * 0.6, cz - s * d * l / 2 - Math.cos(a) * 0.6, d, s * d, a + Math.PI, l, t);
      }
    }
    if (sp) {
      for (let x = 18; x < 236; x += 34) for (let z = 18; z < 236; z += 34) {
        const o = P.dead ? r() < 0.2 : r() < 0.74, b = r() < 0.16 ? BLU : PURP, al = (Math.round(x / 34) + Math.round(z / 34)) % 2, f = r() < 0.06 ? 1 + Math.floor(r() * 90) : 0, y = 3.02;
        tube(P, [x * PX - (al ? 0.6 : 0), y, z * PX - (al ? 0 : 0.6)], [x * PX + (al ? 0.6 : 0), y, z * PX + (al ? 0 : 0.6)], b, { on: o ? 1 : 0, f, w: 0.95, r: 0.019, R: 45, fix: 1 });
        P.neon[P.neon.length - 1].fix = al ? 1 : 2;
      }
      P.stars = [];
      for (let i = 0; i < 26; i++) {
        const x = 12 + r() * 216, z = 12 + r() * 216;
        if (P.cols.some((q) => Math.hypot(q.x - x, q.z - z) < 7)) continue;
        P.stars.push([x * PX, z * PX, r() < 0.8 ? 1 : 0]);
        if (r() < 0.5) glow(P, x, z, BLU, 0.16, 16);
      }
    } else {
      for (const [x, z] of [[90, 90], [150, 90], [90, 150], [150, 150], [30, 120], [210, 120], [120, 30], [120, 210], [30, 30], [210, 210], [30, 210], [210, 30]]) {
        if (r() < (P.dead ? 0.72 : 0.26)) continue;
        const R2 = 1 + r() * 0.7, c = r() < 0.62 ? CYAN : r() < 0.5 ? MAG : PURP;
        ring(P, x * PX, 2.62, z * PX, R2, c, { n: 26, r: 0.024, w: 1.05, R: 45, f: r() < 0.08 ? 1 + Math.floor(r() * 90) : 0 });
        (P.halos = P.halos || []).push([x * PX, z * PX, R2]);
      }
      P.spots = [];
      for (let i = 0; i < 14; i++) {
        const x = 14 + r() * 212, z = 14 + r() * 212, c = r() < 0.7 ? MAG : AMB;
        if (P.cols.some((q) => Math.hypot(q.x - x, q.z - z) < 7)) continue;
        P.spots.push([x * PX, z * PX, c]);
        glow(P, x, z, c, 0.4, 26);
      }
    }
  }
  var FCOL = [[56, 98], [120, 98], [184, 98], [56, 142], [120, 142], [184, 142]];
  function foodPlan(P, r) {
    for (const [x, z] of FCOL) {
      P.cols.push({ x, z, s: 2.9, k: "rd", r: 0.56 });
      for (const y2 of [2.36, 2.52]) ring(P, x * PX, y2, z * PX, 0.66, YEL, { n: 22, r: 0.012, w: y2 > 2.4 ? 0.34 : 0, R: 26 });
    }
    P.vend = [r() < 0.5, 0, r() < 0.5, 0].map((v) => v ? 1 : 0);
    for (const n of [0, 2]) if (!P.vend[n]) for (const [a, b] of [[14, 44], [196, 226]]) P.keep.push(n ? [a - 2, 0, b + 2, 12] : [a - 2, 228, b + 2, 240]);
    P.steps = [];
    P.slabs = [];
    const f = P.v & 1 ? -1 : 1, E = 27 * PX / 2, y = 3.33;
    for (const s of [0, 1]) {
      const n = s ? -1 : 1, L = [];
      for (let i = 0; i < 7; i++) {
        const x = 26 + i * 27, k = f > 0 ? i : 6 - i, z = s ? 220 - k * 11 : 20 + k * 11, X = x * PX, zz = z * PX, on = r() < 0.94 ? 1 : 0, o = { x: X, z: zz, w: 3.7, d: 2.2, n, on, e: zz - n * 1.52, x0: i ? X - E : 0.2, x1: i < 6 ? X + E : 48 };
        P.steps.push(o);
        L.push(o);
        if (on) glow(P, x, z, CYAN, 0.66, 36);
        const fl = r() < 0.05 ? 40 : 0;
        o.pk = r() < 0.95 ? 1 : 0;
        tube(P, [o.x0 + 0.06, y, o.e + n * 0.07], [o.x1 - 0.06, y, o.e + n * 0.07], PINK, { on: o.pk, w: 0.48, r: 0.017, R: 45, step: 3, f: fl });
      }
      for (let i = 0; i < 6; i++) {
        const a = L[i], b = L[i + 1], x = a.x1, lo = Math.min(a.e, b.e), hi = Math.max(a.e, b.e), side = (n > 0 ? a.e > b.e : a.e < b.e) ? 1 : -1;
        tube(P, [x + side * 0.07, y, lo + 0.1], [x + side * 0.07, y, hi - 0.1], PINK, { on: a.pk, w: 0, r: 0.017 });
      }
      P.slabs.push({ n, L });
    }
    for (const [x, z] of [[120, 120], [40, 120], [200, 120]]) glow(P, x, z, [0.78, 0.6, 0.92], 0.46, 45);
  }
  var HOLE = { x0: 109, z0: 98, x1: 131, z1: 142 };
  function walkPlan(P, r) {
    for (const x of [66, 174]) for (const z of [66, 174]) P.cols.push({ x, z, s: 3, k: "rd", r: 0.6 });
    P.hole = HOLE;
    P.keep.push([HOLE.x0 - 3, HOLE.z0 - 7, HOLE.x1 + 3, HOLE.z1 + 3]);
    const cx = 24, cz = 24;
    for (let i = 0; i < 5; i++) ring(P, cx, 3.62 + i * 0.2, cz, 5.2, CYAN, { n: 40, r: 0.016, w: 0 });
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * 6.28319;
      glow(P, 120 + Math.cos(a) * 28, 120 + Math.sin(a) * 28, CYAN, 0.4, 36);
    }
    P.waves = [];
    for (const s of [0, 1, 2, 3]) for (const [a, b] of [[44, 78], [162, 196]]) {
      if (P.gaps[s].some((g) => g[1] > a - 2 && g[0] < b + 2) || P.keep.some((k) => k.length === 4 && s === 0 && k[3] > 236 && k[0] < b && k[2] > a && k[1] < 218)) continue;
      P.waves.push({ s, a, b });
      const pt = (u, y, o) => {
        const t = u * PX;
        return s === 0 ? [t, y, 48 - o] : s === 2 ? [t, y, 0.2 + o] : s === 1 ? [48 - o, y, t] : [0.2 + o, y, t];
      };
      let p = null;
      const n = 14;
      for (let i = 0; i <= n; i++) {
        const u = a + (b - a) * i / n, q = pt(u, 1.62 + Math.sin(i / n * 6.28319 * (P.v & 1 ? 1 : -1)) * 0.42 + i / n * 0.5, 0.16);
        if (p) tube(P, p, q, PINK, { w: i % 3 === 1 ? 0.46 : 0, r: 0.015, R: 34 });
        p = q;
      }
      for (let i = 0; i < 4; i++) {
        const u = a + 4 + i * (b - a - 8) / 3.4;
        tube(P, pt(u - 2.5, 2.92, 0.3), pt(u + 3.5, 2.92, 0.3), i % 2 ? WHI : CYAN, { w: 0.22, r: 0.012, R: 26 });
      }
    }
    for (const [a, b] of [[[2.52, 2.52], [45.68, 2.52]], [[45.68, 2.52], [45.68, 45.68]], [[45.68, 45.68], [2.52, 45.68]], [[2.52, 45.68], [2.52, 2.52]]]) tube(P, [a[0], 4.36, a[1]], [b[0], 4.36, b[1]], PINK, { w: 0.42, r: 0.017, R: 40, step: 5.4 });
    P.lean = [];
    for (const s of [0, 1, 2, 3]) for (const [u, d] of [[40, 1], [200, -1]]) {
      if (P.gaps[s].some((g) => g[0] < u + 7 && g[1] > u - 7) || r() < 0.3) continue;
      const a = wallOf(s, u * PX - d * 0.55, 3.95, 0.16), b = wallOf(s, u * PX + d * 0.35, 0.62, 0.16);
      if ([...P.exits, ...P.backs].some((e) => b[0] / PX > e.x0 - 3 && b[0] / PX < e.x1 + 3 && b[2] / PX > e.z0 - 3 && b[2] / PX < e.z1 + 3)) continue;
      const c = r() < 0.6 ? PINK : CYAN;
      tube(P, a, b, c, { w: 0.34, r: 0.018, R: 30 });
      P.lean.push([s, u * PX + d * 0.35, c]);
    }
    {
      let i = 0;
      for (const [x, z, al] of [[24, 11.4, 0], [24, 36.8, 0], [12.4, 24, 1], [35.6, 24, 1]]) {
        i++;
        if (r() < 0.3) continue;
        const c = [PINK, YEL, CYAN, GRN][(P.v + i) % 4];
        isle(P, x, z, al ? 1.6 : 2.8, al ? 2.8 : 1.6, 1, [4, 7, 3, 7][(P.v + i) % 4], c);
      }
    }
    for (const [x, z] of [[40, 120], [200, 120], [120, 40], [120, 200], [40, 40], [200, 200], [40, 200], [200, 40]]) glow(P, x, z, r() < 0.5 ? [1, 0.56, 0.74] : [0.86, 0.62, 0.92], 0.4, 45);
  }
  function entryPlan(P, r) {
    for (const x of [44, 84, 156, 196]) for (const z of [62, 178]) P.cols.push({ x, z, s: 3, k: "rd", r: 0.62 });
    P.big = 1;
    for (const n of [1, -1]) {
      const z = n > 0 ? 0.34 : 47.86;
      for (let i = 0; i < 9; i++) {
        const y = 3.62 + i * 0.266, out = 8.4, inn = i < 1 || i > 7 ? 0 : 4.7;
        if (!inn) tube(P, [24 - out, y, z], [24 + out, y, z], RED, { w: i ? 0 : 0.5, r: 0.013, R: 45, step: 3.5 });
        else for (const s of [-1, 1]) tube(P, [24 + s * inn, y, z], [24 + s * out, y, z], i % 2 ? RED : AMB, { w: i === 4 ? 0.3 : 0, r: 0.012, R: 45, step: 4 });
      }
      for (const x of [-5.4, -1.8, 1.8, 5.4]) tube(P, [24 + x, 0.1, z + n * 0.04], [24 + x, 3, z + n * 0.04], WHI, { w: 0.3, r: 0.02, R: 26 });
      for (const x of [96, 120, 144]) glow(P, x, n > 0 ? 9 : 231, RED, 0.7, 45);
    }
    for (const [x, z] of [[60, 120], [120, 120], [180, 120], [60, 60], [180, 60], [60, 180], [180, 180], [24, 24], [216, 24], [24, 216], [216, 216], [120, 70], [120, 170]]) glow(P, x, z, [1, 0.27, 0.1], 0.42, 45);
  }
  var CIRC = [[-3.3, -2.2, 1.5, CYAN], [-1.2, -1, 1.9, CYAN], [1.6, -2.4, 1.1, PURP], [2.9, 0.6, 1.7, CYAN], [0.3, 2, 1.2, PURP], [-2.8, 2.1, 1.35, YEL], [4.3, 2.8, 0.9, PURP], [-4.6, 0.1, 0.8, PURP]];
  function cinePlan(P, r) {
    for (const x of [70, 170]) for (const z of [70, 170]) {
      P.cols.push({ x, z, s: 2.4, k: "rd", r: 0.46 });
      for (const y of [4.6, 4.86]) ring(P, x * PX, y, z * PX, 0.6, PURP, { n: 20, r: 0.016, w: y > 4.7 ? 0.5 : 0, R: 34 });
    }
    isle(P, 24, 24, 6.4, 2.6, 0, 1, YEL);
    for (const [cx, cz] of [[24, 24], [24, 8.6], [24, 39.4], [8.6, 24], [39.4, 24]]) for (const [i, [x, z, R2, c]] of CIRC.entries()) ring(P, cx + x, 5.22 - i * 0.034, cz + z, R2, c, { n: 22, r: 0.012, w: R2 > 1.4 ? 0.34 : 0.16, R: 36 });
    const Y = [[3.36, PURP], [3.86, YEL], [4.24, PURP], [2.66, CYAN], [2.58, AMB]];
    for (const s of [0, 1, 2, 3]) {
      const L = P.gaps[s];
      for (const [y, c] of Y) {
        const E = y < 3.1 ? [[1, ...L[0] ? [L[0][0] - 2] : [239]], ...L[0] ? [[L[0][1] + 2, 239]] : []] : [[1, 239]];
        for (const [a, b] of E) {
          const o = y < 3 ? 0.1 : 0.34, p = (u) => s === 0 ? [u * PX, y, 48 - o] : s === 2 ? [u * PX, y, 0.2 + o] : s === 1 ? [48 - o, y, u * PX] : [0.2 + o, y, u * PX];
          tube(P, p(a), p(b), c, { w: y === 3.86 ? 0.26 : y === 4.24 ? 0.32 : 0, r: 0.013, R: 40, step: 4.4 });
        }
      }
    }
  }
  function isle(P, x, z, w, d, t, n, c) {
    const X = x / PX, Z3 = z / PX, W = w / PX / 2, D2 = d / PX / 2;
    if (P.keep.some((k) => X + W + 3 > k[0] && X - W - 3 < k[2] && Z3 + D2 + 3 > k[1] && Z3 - D2 - 3 < k[3]) || P.cols.some((k) => Math.abs(k.x - X) < W + 7 && Math.abs(k.z - Z3) < D2 + 7)) return;
    (P.isles = P.isles || []).push({ x, z, w, d, t, n, c });
    P.keep.push([X - W - 6, Z3 - D2 - (t ? 6 : 15), X + W + 6, Z3 + D2 + (t ? 6 : 15)]);
    const y = t ? 2.3 : 2.4, a = w / 2 + 0.2, b = d / 2 + 0.2;
    for (const [p, q] of [[[-a, -b], [a, -b]], [[a, -b], [a, b]], [[a, b], [-a, b]], [[-a, b], [-a, -b]]]) for (const [h, k, g] of [[y - 0.02, c, 0.5], [y + 0.66, t ? c : PURP, 0]]) tube(P, [x + p[0], h, z + p[1]], [x + q[0], h, z + q[1]], k, { w: g, r: 0.014, R: 26, step: 3 });
  }
  var NAMES = 6;
  function shops(P, kinds, G) {
    if (P.game || P.kind === "entry") return;
    for (let s = 0; s < 4; s++) if (G[s].length && kinds[s] !== "none" && kinds[s] !== "entry" && kinds[s] !== P.kind && !(kinds[s] === "walk" && P.kind !== "cine" && P.kind !== "food")) {
      if (kinds[s] === "walk") continue;
      const to = { food: 8, cine: 9 }[kinds[s]], z = 0.06, h = 3.48, at = [[24, 48 - z], [48 - z, 24], [24, 0.2 + z], [0.2 + z, 24]][s];
      P.signs.push({ s, x: at[0], z: at[1], y: h, n: to || hash(P.bx, P.bz, s, 6107) % NAMES, c: to === 8 ? PINK : to === 9 ? CYAN : [PINK, CYAN, YEL, GRN, PURP, AMB][hash(P.bx, P.bz, s, 6108) % 6] });
    }
  }
  var wallOf = (s, u, y, o) => s === 0 ? [u, y, 48 - o] : s === 2 ? [u, y, 0.2 + o] : s === 1 ? [48 - o, y, u] : [0.2 + o, y, u];
  function makeArcade(seed, bx, bz, LAMP2, stuff) {
    const P = arcadePlan(seed, bx, bz), M = new Uint8Array(BL * BL).fill(WALL), R2 = new Int16Array(BL * BL).fill(-1), Q = new Uint8Array(BL * BL), lamps2 = [], rooms = [], b = { seed, bx, bz, st: "arcade", M, R: R2, Q, rooms, doors: [], dark: 1, lamps: lamps2, props: [], decals: [], holes: [], arc: 1, P, glow: P.neon };
    if (P.none) {
      rooms.push({ n: 0, x0: 0, z0: 0, x1: 1, z1: 1, big: 1, links: 1, use: "none" });
      return b;
    }
    const f = (x0, z0, x1, z1, v, zone) => {
      x0 = Math.max(0, Math.round(x0));
      z0 = Math.max(0, Math.round(z0));
      x1 = Math.min(BL, Math.round(x1));
      z1 = Math.min(BL, Math.round(z1));
      for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) {
        if (v != null) M[z * BL + x] = v;
        if (zone != null) Q[z * BL + x] = zone;
      }
    }, room = (x0, z0, x1, z1, use) => {
      const q = { n: rooms.length, x0, z0, x1, z1, big: (x1 - x0) * (z1 - z0), links: 1, use };
      rooms.push(q);
      for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) R2[z * BL + x] = q.n;
    };
    f(1, 1, BL, BL, OPEN, Z2[P.kind]);
    room(0, 0, BL, BL, P.kind);
    for (const [a, c] of P.gaps[3]) f(0, a, 1, c, OPEN, Z2[P.kind]);
    for (const [a, c] of P.gaps[2]) f(a, 0, c, 1, OPEN, Z2[P.kind]);
    for (const c of P.cols) {
      if (c.k === "sq") f(c.x - c.s, c.z - c.s, c.x + c.s, c.z + c.s, WALL, 0);
      else {
        const r2 = (c.r / PX) ** 2;
        for (let z = -4; z < 4; z++) for (let x = -4; x < 4; x++) if ((x + 0.5) ** 2 + (z + 0.5) ** 2 < r2) M[(c.z + z) * BL + c.x + x] = COL;
      }
    }
    const box = (e, zone, v, w) => {
      f(e.x0 - (e.sx ? 1 : 0), e.z0 - (e.sz ? 1 : 0), e.x1 + (e.sx ? 0 : 1), e.z1 + (e.sz ? 0 : 1), WALL, 0);
      f(e.x0, e.z0, e.x1, e.z1, OPEN, zone);
      f(e.dx - w, e.door, e.dx + w, e.door + 1, v, Z2.edge);
    };
    for (const e of P.exits) {
      box(e, Z2.exit, LINTEL, 2.5);
      room(e.x0, e.z0, e.x1, e.z1, "exit");
      lamps2.push({ x: e.dx, z: (e.z0 + e.z1) / 2, s: LAMP2.on, w: 0.8, hid: 1, c: [1, 0.92, 0.62], R: 34 });
      glow2(lamps2, LAMP2, e.dx, e.door + (e.sz ? -3 : 4), HUE[RED], 0.22, 18);
    }
    for (const e of P.backs) {
      box(e, Z2.back, DOORX, 2.5);
      room(e.x0, e.z0, e.x1, e.z1, "staff");
      if (e.lit) lamps2.push({ x: (e.x0 + e.x1) / 2, z: (e.z0 + e.z1) / 2, s: LAMP2.on, w: 0.74, hid: 1, c: [0.8, 0.95, 0.84], R: 40 });
    }
    for (const l of P.lamps) if (![...P.exits, ...P.backs].some((e) => l.x > e.x0 - 1.5 && l.x < e.x1 + 1.5 && l.z > e.z0 - 1.5 && l.z < e.z1 + 1.5)) glow2(lamps2, LAMP2, l.x, l.z, l.c, l.w, l.R);
    stuff && stuff(b, P, rand(seed, bx, bz, 6110));
    return b;
  }
  var glow2 = (L, LAMP2, x, z, c, w, R2) => L.push({ x, z, s: LAMP2.on, w, hid: 1, c, R: R2 });

  // src/world/arcadestuff.js
  var SNACK = ["crisps", "crisps", "cookies", "water", "water", "bar", "crackers", "choco", "almond", "fruit"];
  var DROP = ["coin", "coin", "coin", "coin", "glow", "note", "crisps", "water", "photo"];
  var BACK = ["water", "water", "crisps", "cookies", "can_soup", "can_beans", "battery", "battery", "torch", "aid", "coin", "coin", "coin", "notebook", "satchel", "chalk", "hammer", "glow", "gauze", "scrap", "wire"];
  function stuffArcade(b, P, r) {
    const L = b.props, m = (v) => v * PX, add = (k, x, z, rot, o) => {
      const p = { id: b.bx + "," + b.bz + "," + L.length, k, x, z, r: rot, v: Math.floor(r() * 1e3), ...o };
      L.push(p);
      return p;
    }, put = (p, k, s, o) => {
      if (!k || !p || k === "photo") return null;
      const l = { u: p.id + ":" + (p.loot = p.loot || []).length, k, s, ...o };
      if (k === "coin") l.c = r.int(1, 5);
      if (k === "glow") l.c = r.int(1, 3);
      if (k === "scrap" || k === "wire") l.c = r.int(1, 3);
      if (k === "torch" || k === "battery") l.q = Math.round((0.3 + 0.7 * r()) * 100) / 100;
      if (k === "note") l.n = Math.floor(r() * NOTES.length);
      p.loot.push(l);
      return l;
    };
    if (P.none) return;
    const used = [], ok = (x, z, R2) => {
      const X = x / PX, Z3 = z / PX;
      if (X < 3 || Z3 < 3 || X > 237 || Z3 > 237) return false;
      for (let a = 0; a < 12; a++) {
        const i = Math.floor(X + Math.cos(a / 12 * 6.283) * R2 / PX), j = Math.floor(Z3 + Math.sin(a / 12 * 6.283) * R2 / PX);
        if (i < 1 || j < 1 || i > 239 || j > 239 || b.M[j * BL + i]) return false;
      }
      if (b.M[Math.floor(Z3) * BL + Math.floor(X)]) return false;
      if (P.keep.some((k) => X + R2 / PX > k[0] && X - R2 / PX < k[2] && Z3 + R2 / PX > k[1] && Z3 - R2 / PX < k[3])) return false;
      if (P.cols.some((c) => Math.hypot(c.x * PX - x, c.z * PX - z) < R2 + (c.k === "sq" ? 0.6 : P.kind === "food" ? 0.86 : c.r + 0.08))) return false;
      if (P.mach.some((q) => Math.hypot(q.x - x, q.z - z) < R2 + (q.t > 1 ? 1 : 0.66))) return false;
      return !used.some((q) => Math.hypot(q[0] - x, q[1] - z) < q[2] + R2);
    }, take = (x, z, R2) => used.push([x, z, R2]), seats2 = [], ok2 = (X, Z3) => {
      const i = Math.floor(X / PX), j = Math.floor(Z3 / PX);
      return i > 2 && j > 2 && i < 237 && j < 237 && !b.M[j * BL + i] && !P.cols.some((c) => Math.hypot(c.x * PX - X, c.z * PX - Z3) < 1.25) && !P.keep.some((k) => i > k[0] && i < k[2] && j > k[1] && j < k[3]) && !seats2.some((q) => Math.hypot(q[0] - X, q[1] - Z3) < 0.74) && !used.some((q) => q[2] !== 1.15 && Math.hypot(q[0] - X, q[1] - Z3) < q[2] + 0.4) && !used.some((q) => q[2] === 1.15 && Math.hypot(q[0] - X, q[1] - Z3) < 0.74);
    };
    const free = (R2, n = 60) => {
      for (let i = 0; i < n; i++) {
        const x = 1.5 + r() * 45, z = 1.5 + r() * 45;
        if (ok(x, z, R2)) return [x, z];
      }
      return null;
    }, group = (x, z, seats) => {
      add("a_table", x, z, r() * 4, {});
      take(x, z, 1.15);
      const a0 = r() * 6.28;
      for (let i = 0; i < seats; i++) {
        const a = a0 + i / seats * 6.283 + (r() - 0.5) * 0.3, out = r() < 0.16, d = out ? 1.02 + r() * 0.5 : 0.74 + r() * 0.12, X = x + Math.sin(a) * d, Z3 = z + Math.cos(a) * d;
        if (out && !ok2(X, Z3)) continue;
        seats2.push([X, Z3]);
        add("a_chair", X, Z3, (a / 1.5708 + 2 + (out ? (r() - 0.5) * 1.4 : (r() - 0.5) * 0.2) + 8) % 4, {});
      }
    };
    if (P.kind === "food") {
      const w = P.v >> 1 ? 1 : -1;
      for (let x = 5; x < 44; x += 3.4) for (let z = 5; z < 44; z += 3.4) {
        const X = x + (r() - 0.5) * 0.9, Z3 = z + (r() - 0.5) * 0.9, e = w > 0 ? Z3 / 48 : 1 - Z3 / 48;
        if (r() < (e < 0.3 ? 0.62 : e < 0.42 ? 0.22 : e > 0.86 ? 0.3 : 0.02) && ok(X, Z3, 1.25)) group(X, Z3, r.int(2, 4));
      }
      for (let i = 0; i < 4; i++) {
        const q = free(0.75);
        if (q) {
          add(r() < 0.55 ? "a_bin" : "a_kiosk", q[0], q[1], Math.floor(r() * 4), {});
          take(q[0], q[1], 0.8);
        }
      }
      for (const [n, x, z, rot] of [[2, 5.2 + r() * 6, 0.2, 0], [0, 36 + r() * 6, 48, 2]]) if (P.vend[n] && !P.gaps[n].some((g) => m(g[0]) < x + 1 && m(g[1]) > x - 1) && ok(x, z + (n ? 0.8 : -0.8), 0.5)) {
        const v = add("vending", x, z + (n ? 0.44 : -0.44), rot, { power: r() < 0.8 ? 1 : 0, stock: [] });
        for (let i = r.int(2, 5); i-- > 0; ) v.stock.push(r.pick(SNACK));
      }
    } else if (P.kind === "walk") {
      const cx = (m(HOLE.x0) + m(HOLE.x1)) / 2;
      for (const s of [-1, 1]) add("a_esc", cx + s * 0.98, m(HOLE.z0) + 1.02, 0, {});
      for (const [x, z, a] of [[9, 24, 1], [39, 24, 3], [24, 8, 0], [24, 40, 2], [17, 24, 1], [31, 24, 3]]) if (r() < 0.85 && ok(x, z, 0.9)) {
        add("a_bench", x, z, a + 0, {});
        take(x, z, 1);
        if (r() < 0.4) {
          const p = add("spot", x + 0.6, z + 0.8, 0);
          put(p, r.pick(DROP), "f", { a: r() * 6 });
        }
      }
      for (const x of [10, 38]) for (const z of [10, 38]) if (r() < 0.8) {
        const X = x + r() * 2, Z3 = z + r() * 2;
        if (ok(X, Z3, 0.5)) {
          add("a_plant", X, Z3, r() * 4, {});
          take(X, Z3, 0.6);
        }
      }
      for (let i = 0; i < 3; i++) {
        const q = free(0.6);
        if (q) {
          add("a_totem", q[0], q[1], Math.floor(r() * 4), { ad: Math.floor(r() * 8) });
          take(q[0], q[1], 0.8);
        }
      }
      if (r() < 0.7) {
        const q = free(0.6);
        if (q) add("a_bin", q[0], q[1], Math.floor(r() * 4), {});
      }
    } else if (P.kind === "entry") {
      for (const x of [44, 84, 156, 196]) for (const z of [80, 160]) if (r() < 0.75) {
        const X = m(x) + (x < 120 ? 1.2 : -1.2), Z3 = m(z);
        if (ok(X, Z3, 0.4)) {
          add("a_plant", X, Z3, r() * 4, {});
          take(X, Z3, 0.5);
        }
      }
      for (const [x, z, a] of [[18, 24, 1], [30, 24, 3]]) if (ok(x, z, 0.9)) {
        add("a_bench", x, z, a, {});
        take(x, z, 1);
      }
      for (const s of [-1, 1]) {
        const X = 24 + s * 8.2;
        if (ok(X, 5, 0.5)) {
          add("a_totem", X, 5, 0, { ad: Math.floor(r() * 8) });
          take(X, 5, 0.8);
        }
      }
      const c = add("a_change", 24 + 10.5, 0.52, 0, {});
      void c;
    } else if (P.kind === "cine") {
      {
        const q = free(1.1);
        if (q) {
          add("a_prize", q[0], q[1], Math.floor(r() * 4), {});
          take(q[0], q[1], 1.3);
        }
      }
      for (let i = 0; i < 2; i++) {
        const q = free(0.8);
        if (q) {
          add(i ? "a_bin" : "a_kiosk", q[0], q[1], Math.floor(r() * 4), {});
          take(q[0], q[1], 0.9);
        }
      }
      for (let i = 0; i < 7; i++) {
        const q = free(1.25);
        if (q) group(q[0], q[1], r.int(2, 3));
      }
      for (let i = 0; i < 4; i++) {
        const q = free(0.6);
        if (q) {
          add("a_totem", q[0], q[1], Math.floor(r() * 4), { ad: Math.floor(r() * 8) });
          take(q[0], q[1], 0.8);
        }
      }
      for (let i = 0; i < 3; i++) {
        const q = free(0.95);
        if (q) {
          add("a_bench", q[0], q[1], Math.floor(r() * 2), {});
          take(q[0], q[1], 1);
        }
      }
    } else {
      for (let i = r.int(1, 2); i-- > 0; ) {
        const q = free(1.35);
        if (q) {
          add("a_hock", q[0], q[1], Math.floor(r() * 2), {});
          take(q[0], q[1], 1.4);
        }
      }
      for (let i = r.int(2, 4); i-- > 0; ) {
        const q = free(0.75);
        if (q) {
          add("a_claw", q[0], q[1], Math.floor(r() * 4), { lit: r() < 0.8 ? 1 : 0 });
          take(q[0], q[1], 0.9);
        }
      }
      if (r() < 0.6) {
        const q = free(0.6);
        if (q) {
          add("a_change", q[0], q[1], Math.floor(r() * 4), {});
          take(q[0], q[1], 0.7);
        }
      }
      if (r() < 0.45) {
        const q = free(1.1);
        if (q) {
          const p = add("a_prize", q[0], q[1], Math.floor(r() * 4), {});
          take(q[0], q[1], 1.2);
          if (r() < 0.6) put(p, r.pick(["glow", "choco", "mbox", "bonbon", "coin"]), "t0");
        }
      }
      for (const q of P.mach) if (q.t < 2 && r() < 0.05) {
        const x = q.x + Math.sin(q.a) * 0.95 + (r() - 0.5) * 0.3, z = q.z + Math.cos(q.a) * 0.95 + (r() - 0.5) * 0.3;
        if (!P.mach.some((o) => o !== q && Math.hypot(o.x - x, o.z - z) < (o.t > 1 ? 1.2 : 0.85)) && !used.some((u) => Math.hypot(u[0] - x, u[1] - z) < u[2] + 0.3) && !b.M[Math.floor(z / PX) * BL + Math.floor(x / PX)]) add("a_stool", x, z, 0, {});
      }
    }
    for (let i = P.kind === "food" ? 5 : 3; i-- > 0; ) {
      const q = free(0.25);
      if (q && r() < 0.75) {
        const p = add("spot", q[0], q[1], 0);
        put(p, P.kind === "food" ? r.pick([...SNACK, "coin", "coin"]) : r.pick(DROP), "f", { a: r() * 6.28 });
      }
    }
    for (const e of P.exits) void e;
    for (const e of P.backs) {
      const s = e.sz ? -1 : 1, z = m(e.door + 0.5), rot = e.sz ? 0 : 2;
      add("a_door", m(e.dx), z, rot, { side: r() < 0.5 ? 1 : -1, open: r() < 0.3 ? 0.4 + r() : 0 });
      const x0 = m(e.x0), x1 = m(e.x1), zb = m(e.sz ? e.z1 : e.z0), back = (d) => zb + s * d;
      const face = e.sz ? 2 : 0;
      let x = x0 + 0.75;
      const n = r.int(1, 2);
      for (let i = 0; i < n; i++) {
        const p = add("shelf", x, back(0.27), face, {});
        for (const sl of [0, 2, 3, 5, 6]) if (r() < 0.42) put(p, r.pick(BACK), "s" + sl);
        x += 1.15;
      }
      if (r() < 0.75) {
        const d = add("desk", x1 - 1, back(0.42), face, {});
        for (const q of ["d0", "d1", "d2", "t0"]) if (r() < 0.4) put(d, r.pick(["coin", "coin", "pencil", "battery", "note", "bar", "torch", "chalk"]), q);
        add("chair", x1 - 1, back(1.15), (face + 2) % 4, {});
      }
      for (let i = r.int(1, 3); i-- > 0; ) {
        const c = add("box", x0 + 0.45 + r() * 0.5, back(2 + i * 0.62), 1, {});
        if (r() < 0.6) put(c, r.pick(BACK), "s0");
        if (r() < 0.4) put(c, r.pick(SNACK), "s1");
      }
      if (r() < 0.5) {
        const l = add("locker", x1 - 0.3, back(2.6), 3, {});
        for (const q of ["s0", "s3", "s5"]) if (r() < 0.4) put(l, r.pick(BACK), q);
      }
    }
  }

  // src/world/gen.js
  var TH = 1;
  function styleOf(seed, bx, bz) {
    if (Math.abs(bx) + Math.abs(bz) === 0) return "classic";
    const a = vnoise(seed + 11, bx * 0.43 + 0.37, bz * 0.43 + 0.71), b = vnoise(seed + 23, bx * 0.61, bz * 0.61), r = hash(seed, bx, bz, 5) / 4294967296;
    if (isHall(seed, bx, bz)) return "hall";
    if (r > 0.93) return "vast";
    if (r < 0.055) return "office";
    if (a > 0.63) return b > 0.5 ? "pillars" : "open";
    if (a < 0.33) return b > 0.52 ? "cramped" : "long";
    return r > 0.86 ? "pillars" : "classic";
  }
  function darkOf(seed, bx, bz) {
    if (Math.abs(bx) <= 1 && Math.abs(bz) <= 1) return 0;
    const d = vnoise(seed + 41, bx * 0.55 + 9.3, bz * 0.55 + 4.1);
    return d > 0.9 ? 1 : d > 0.85 ? 0.55 : 0;
  }
  var STYLE = {
    classic: { min: 13, max: 44, hall: 0.3, open: 0.42, extra: 0.62, wide: 0.62 },
    pillars: { min: 34, max: 110, hall: 0.12, open: 0.55, extra: 0.8, wide: 0.8 },
    open: { min: 40, max: 160, hall: 0.05, open: 0.6, extra: 0.9, wide: 0.85 },
    vast: { min: 96, max: 260, hall: 0, open: 0.7, extra: 0.95, wide: 0.95 },
    hall: { min: 300, max: 300, hall: 0, open: 0, extra: 0.6, wide: 0.75 },
    cramped: { min: 7, max: 22, hall: 0.42, open: 0.18, extra: 0.42, wide: 0.3 },
    long: { min: 9, max: 70, hall: 0.72, open: 0.2, extra: 0.4, wide: 0.45 },
    office: { min: 15, max: 32, hall: 0.4, open: 0.1, extra: 0.35, wide: 0.12 }
  };
  function partition(seed, bx, bz) {
    const st = styleOf(seed, bx, bz), S = STYLE[st], r = rand(seed, bx, bz, 1), rooms = [], q3 = (v) => Math.round(v / 3) * 3;
    const put = (x0, z0, x1, z1, hall) => {
      rooms.push({ x0, z0, x1, z1, hall: !!hall, n: rooms.length });
    };
    const cut = (x0, z0, x1, z1, depth) => {
      const w = x1 - x0, h = z1 - z0, big = Math.max(w, h), lim = S.min + (S.max - S.min) * r() * (0.5 + 0.5 * r());
      if (w <= lim && h <= lim || depth > 9 || big < S.min * 2 + 2 || Math.min(w, h) < 6) return put(x0, z0, x1, z1, Math.min(w, h) < 12 && big > 26);
      const alongX = w === h ? r() < 0.5 : r() < 0.86 ? w > h : w <= h, len = alongX ? w : h;
      if (len < S.min * 2 + 2) return put(x0, z0, x1, z1, Math.min(w, h) < 12 && big > 26);
      const th = r() < 0.72 ? 1 : r() < 0.75 ? 2 : 4, cross = alongX ? h : w;
      if (r() < S.hall && len > S.min * 2 + 14 && cross > 24) {
        const cw = r.pick(st === "cramped" ? [5, 6, 6, 7] : [7, 8, 9, 10, 12]), a2 = S.min + q3(r() * (len - S.min * 2 - cw - 2 * th));
        const p = a2 + th, e = p + cw;
        if (alongX) {
          cut(x0, z0, x0 + a2, z1, depth + 1);
          put(x0 + p, z0, x0 + e, z1, true);
          cut(x0 + e + th, z0, x1, z1, depth + 1);
        } else {
          cut(x0, z0, x1, z0 + a2, depth + 1);
          put(x0, z0 + p, x1, z0 + e, true);
          cut(x0, z0 + e + th, x1, z1, depth + 1);
        }
        return;
      }
      const a = Math.max(S.min, Math.min(len - S.min - th, q3(len * (0.25 + 0.5 * r()))));
      if (alongX) {
        cut(x0, z0, x0 + a, z1, depth + 1);
        cut(x0 + a + th, z0, x1, z1, depth + 1);
      } else {
        cut(x0, z0, x1, z0 + a, depth + 1);
        cut(x0, z0 + a + th, x1, z1, depth + 1);
      }
    };
    cut(TH, TH, BL, BL, 0);
    return { st, rooms };
  }
  var parts = /* @__PURE__ */ new Map();
  function partOf(seed, bx, bz) {
    const k = seed + ":" + bx + ":" + bz;
    let p = parts.get(k);
    if (!p) {
      p = partition(seed, bx, bz);
      parts.set(k, p);
      if (parts.size > 160) parts.delete(parts.keys().next().value);
    }
    return p;
  }
  function join(r, S, s0, s1, must) {
    const L = s1 - s0;
    if (L < 5) return null;
    if (!must && !r.chance(S.extra)) return null;
    const v = r();
    if (v < S.open && L >= 7) {
      const stub = L > 16 && r.chance(0.6);
      const a2 = stub ? r.int(2, Math.floor(L * 0.3)) : 0, b = stub && r.chance(0.6) ? r.int(2, Math.floor(L * 0.3)) : 0;
      return { a: s0 + a2, b: s1 - b, t: OPEN, w: "open" };
    }
    if (r.chance(S.wide) && L >= 10) {
      const w2 = Math.min(L - 2, r.int(7, 20)), a2 = s0 + 1 + Math.floor(r() * (L - w2 - 1));
      return { a: a2, b: a2 + w2, t: r.chance(0.4) ? LINTEL : OPEN, w: "wide" };
    }
    const w = r.chance(0.8) ? 5 : 6;
    if (L < w) return null;
    const a = L <= w + 2 ? s0 : s0 + 1 + Math.floor(r() * (L - w - 1));
    return { a, b: a + w, t: LINTEL, w: "door" };
  }
  var overlap = (a0, a1, b0, b1) => [Math.max(a0, b0), Math.min(a1, b1)];
  function sideJoins(seed, bx, bz, side) {
    const A = partOf(seed, side ? bx : bx - 1, side ? bz - 1 : bz), B = partOf(seed, bx, bz), r = rand(seed, bx, bz, 50 + side), S = STYLE[B.st], pairs = [];
    A.rooms.forEach((a) => {
      if ((side ? a.z1 : a.x1) !== BL) return;
      B.rooms.forEach((b) => {
        if ((side ? b.z0 : b.x0) !== TH) return;
        const o = side ? overlap(a.x0, a.x1, b.x0, b.x1) : overlap(a.z0, a.z1, b.z0, b.z1);
        if (o[1] - o[0] >= 5) pairs.push([a, b, o]);
      });
    });
    for (let i = pairs.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = pairs[i];
      pairs[i] = pairs[j];
      pairs[j] = t;
    }
    const out = [];
    pairs.forEach((p, i) => {
      const j = join(r, S, p[2][0], p[2][1], out.length < 2 || i < 2);
      if (j) {
        j.ra = p[0].n;
        j.rb = p[1].n;
        out.push(j);
      }
    });
    return out;
  }
  var blocks = /* @__PURE__ */ new Map();
  function block(seed, bx, bz, opt) {
    const b = raw(seed, bx, bz, opt);
    return seed === MENU ? b : thin(stock(b), opt);
  }
  function raw(seed, bx, bz, opt) {
    const k = seed + ":" + bx + ":" + bz;
    let b = blocks.get(k);
    if (b) return b;
    b = isHills(bz) ? makeHills(seed, bx, bz, ITEMS) : isPool(bz) ? makePool(seed, bx, bz, LAMP) : isArcade(bz) ? makeArcade(seed, bx, bz, LAMP, stuffArcade) : isHotel(bz) ? makeHotel(seed, bx, bz, LAMP, stuffHotel) : make(seed, bx, bz, opt || {});
    blocks.set(k, b);
    if (blocks.size > 40) blocks.delete(blocks.keys().next().value);
    return b;
  }
  function forget() {
    blocks.clear();
    parts.clear();
  }
  function make(seed, bx, bz, opt) {
    const { st, rooms: plan } = partOf(seed, bx, bz), rooms = plan.map((q) => ({ ...q })), S = STYLE[st], r = rand(seed, bx, bz, 2), M = new Uint8Array(BL * BL).fill(WALL), R2 = new Int16Array(BL * BL).fill(-1), keep = [], doors = [];
    const fill = (x0, z0, x1, z1, v) => {
      x0 = Math.max(0, x0);
      z0 = Math.max(0, z0);
      x1 = Math.min(BL, x1);
      z1 = Math.min(BL, z1);
      for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) M[z * BL + x] = v;
    };
    rooms.forEach((q) => {
      fill(q.x0, q.z0, q.x1, q.z1, OPEN);
      for (let z = q.z0; z < q.z1; z++) for (let x = q.x0; x < q.x1; x++) R2[z * BL + x] = q.n;
      q.links = 0;
    });
    const open = (alongZ, w0, w1, j) => {
      if (alongZ) {
        fill(w0, j.a, w1, j.b, j.t);
        keep.push([w0 - 6, j.a - 1, w1 + 6, j.b + 1]);
      } else {
        fill(j.a, w0, j.b, w1, j.t);
        keep.push([j.a - 1, w0 - 6, j.b + 1, w1 + 6]);
      }
      if (j.w === "door" && w1 - w0 <= 2) doors.push(alongZ ? { x: (w0 + w1) / 2, z: (j.a + j.b) / 2, w: j.b - j.a, th: w1 - w0, az: true } : { x: (j.a + j.b) / 2, z: (w0 + w1) / 2, w: j.b - j.a, th: w1 - w0, az: false });
    };
    const adj = [];
    for (let i = 0; i < rooms.length; i++) for (let j = i + 1; j < rooms.length; j++) {
      const a = rooms[i], b2 = rooms[j];
      let o;
      for (const [p, q] of [[a, b2], [b2, a]]) {
        if (q.x0 - p.x1 >= 1 && q.x0 - p.x1 <= 4) {
          o = overlap(a.z0, a.z1, b2.z0, b2.z1);
          if (o[1] - o[0] >= 5) adj.push({ i, j, z: true, w0: p.x1, w1: q.x0, o });
        }
        if (q.z0 - p.z1 >= 1 && q.z0 - p.z1 <= 4) {
          o = overlap(a.x0, a.x1, b2.x0, b2.x1);
          if (o[1] - o[0] >= 5) adj.push({ i, j, z: false, w0: p.z1, w1: q.z0, o });
        }
      }
    }
    for (let i = adj.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = adj[i];
      adj[i] = adj[j];
      adj[j] = t;
    }
    const uf = rooms.map((_, i) => i), find = (i) => {
      while (uf[i] !== i) i = uf[i] = uf[uf[i]];
      return i;
    };
    const extra = [];
    adj.forEach((e) => {
      if (find(e.i) !== find(e.j)) {
        const j = join(r, S, e.o[0], e.o[1], true);
        if (j) {
          uf[find(e.i)] = find(e.j);
          open(e.z, e.w0, e.w1, j);
          rooms[e.i].links++;
          rooms[e.j].links++;
        }
      } else extra.push(e);
    });
    extra.forEach((e) => {
      const j = join(r, S, e.o[0], e.o[1], false);
      if (j) {
        open(e.z, e.w0, e.w1, j);
        rooms[e.i].links++;
        rooms[e.j].links++;
      }
    });
    for (let s = 0; s < 2; s++) {
      sideJoins(seed, bx, bz, s).forEach((j) => {
        open(s === 0, 0, TH, j);
        rooms[j.rb].links++;
      });
      sideJoins(seed, s ? bx : bx + 1, s ? bz + 1 : bz, s).forEach((j) => {
        rooms[j.ra].links++;
        if (s === 0) keep.push([BL - 6, j.a - 1, BL, j.b + 1]);
        else keep.push([j.a - 1, BL - 6, j.b + 1, BL]);
      });
    }
    const free = (x0, z0, x1, z1) => !keep.some((k) => x0 < k[2] && x1 > k[0] && z0 < k[3] && z1 > k[1]);
    const spawnBlock = bx === 0 && bz === 0;
    const hall = st === "hall" ? hallPlan(seed, bx, bz) : null;
    if (hall) drawHall(hall, fill, WALL);
    else rooms.forEach((q) => {
      const w = q.x1 - q.x0, h = q.z1 - q.z0, m = Math.min(w, h), put = (x0, z0, x1, z1, v) => {
        if (x0 >= q.x0 && z0 >= q.z0 && x1 <= q.x1 && z1 <= q.z1 && free(x0, z0, x1, z1)) {
          fill(x0, z0, x1, z1, v);
          return true;
        }
        return false;
      };
      q.big = w * h;
      if (q.hall || m < 12) {
        if (Math.max(w, h) > 40 && r.chance(0.4)) {
          const n2 = r.int(1, 3);
          for (let i = 0; i < n2; i++) if (w > h) {
            const x = q.x0 + r.int(6, w - 8);
            fill(x, q.z0, x + 1, q.z1, LINTEL);
          } else {
            const z = q.z0 + r.int(6, h - 8);
            fill(q.x0, z, q.x1, z + 1, LINTEL);
          }
        }
        return;
      }
      if (m >= 24 && r.chance(st === "pillars" ? 0.92 : st === "vast" ? 0.5 : st === "open" ? 0.6 : 0.34)) {
        const s = r.pick([3, 3, 4, 5, 6, 6]), gx = r.pick([15, 18, 21, 24]), gz = r.pick([15, 18, 21, 24]), ox = r.int(6, 12), oz = r.int(6, 12), miss = 0.08 + 0.25 * r();
        for (let x = q.x0 + ox; x + s + 4 < q.x1; x += gx) for (let z = q.z0 + oz; z + s + 4 < q.z1; z += gz) {
          if (r.chance(miss)) continue;
          const lx = r.chance(0.07) ? s + r.int(3, 9) : s, lz = r.chance(0.07) ? s + r.int(3, 9) : s;
          put(x, z, Math.min(x + lx, q.x1 - 4), Math.min(z + lz, q.z1 - 4), WALL);
        }
      }
      const n = st === "vast" ? r.int(0, 3) : Math.min(9, Math.round(w * h / 520 * (0.5 + r()) * (st === "cramped" ? 1.5 : 1)));
      for (let i = 0; i < n; i++) {
        const v = r(), t = r.chance(0.7) ? 1 : r.int(2, 4), L = Math.min(r.int(5, 20), m - 5);
        if (v < 0.42) {
          const d = r.int(0, 3), a = r.int(5, (d < 2 ? h : w) - 6), f = r.chance(0.12) ? LOW : WALL;
          if (d === 0) put(q.x0, q.z0 + a, q.x0 + L, q.z0 + a + t, f);
          else if (d === 1) put(q.x1 - L, q.z0 + a, q.x1, q.z0 + a + t, f);
          else if (d === 2) put(q.x0 + a, q.z0, q.x0 + a + t, q.z0 + L, f);
          else put(q.x0 + a, q.z1 - L, q.x0 + a + t, q.z1, f);
        } else if (v < 0.66) {
          const x = q.x0 + r.int(5, Math.max(5, w - 6)), z = q.z0 + r.int(5, Math.max(5, h - 6)), f = r.chance(0.16) ? LOW : WALL;
          if (r.chance(0.5)) put(x, z, Math.min(x + L, q.x1 - 4), z + t, f);
          else put(x, z, x + t, Math.min(z + L, q.z1 - 4), f);
        } else if (v < 0.9) {
          const a = r.int(4, Math.max(4, Math.floor(w * 0.34))), b2 = r.int(4, Math.max(4, Math.floor(h * 0.34))), c = r.int(0, 3);
          put(c & 1 ? q.x1 - a : q.x0, c & 2 ? q.z1 - b2 : q.z0, c & 1 ? q.x1 : q.x0 + a, c & 2 ? q.z1 : q.z0 + b2, WALL);
        } else {
          const x = q.x0 + r.int(5, Math.max(5, w - 14)), z = q.z0 + r.int(5, Math.max(5, h - 14)), a = r.int(5, 11), b2 = r.int(5, 11);
          if (x + a < q.x1 - 4 && z + b2 < q.z1 - 4 && free(x, z, x + a, z + b2)) {
            put(x, z, x + a, z + 1, WALL);
            put(x, z, x + 1, z + b2, WALL);
          }
        }
      }
    });
    if (spawnBlock) fill(112, 112, 128, 128, OPEN);
    if (seed === MENU && spawnBlock) menuRoom(fill);
    else if (!hall) mend(M, rooms, fill);
    if (hall) rooms.forEach((q) => {
      q.big = (q.x1 - q.x0) * (q.z1 - q.z0);
    });
    const way = seed !== MENU && !hall && isWay(seed, bx, bz);
    if (way) {
      carveWay(fill, OPEN, WALL, LINTEL);
      const g = RINGW + 1;
      for (let i = doors.length; i--; ) {
        const d = doors[i];
        if (d.x > ROOM.x0 - g - 3 && d.x < ROOM.x1 + g + 3 && d.z > ROOM.z0 - g - 3 && d.z < ROOM.z1 + g + 3) doors.splice(i, 1);
      }
      const q = { ...ROOM, hall: false, n: rooms.length, links: 2, use: "way" };
      q.big = (q.x1 - q.x0) * (q.z1 - q.z0);
      rooms.push(q);
      for (let z = q.z0; z < q.z1; z++) for (let x = q.x0; x < q.x1; x++) R2[z * BL + x] = q.n;
    }
    const b = { seed, bx, bz, st, M, R: R2, rooms, doors, dark: hall || way ? 0 : darkOf(seed, bx, bz), hall, way };
    b.lamps = lamps(b, r);
    if (way) {
      for (const l of b.lamps) if (l.x > ROOM.x0 && l.x < ROOM.x1 && l.z > ROOM.z0 && l.z < ROOM.z1) l.s = l.z < ROOM.z0 + 20 && Math.abs(l.x - 120) < 16 ? LAMP.on : (l.x + l.z) % 5 === 0 ? LAMP.dim : LAMP.off;
    }
    furnish(b, DIFF[opt.diff] || DIFF.standard);
    if (seed === MENU && spawnBlock) menuThings(b);
    return b;
  }
  var MENU = 1296387669;
  function menuRoom(fill) {
    fill(96, 98, 190, 152, WALL);
    fill(107, 109, 143, 141, OPEN);
    fill(143, 122, 145, 134, LINTEL);
    fill(145, 104, 186, 148, OPEN);
    fill(158, 112, 162, 116, WALL);
    fill(158, 134, 162, 138, WALL);
    fill(174, 112, 178, 116, WALL);
    fill(174, 134, 178, 138, WALL);
    fill(106, 127, 107, 132, LINTEL);
    fill(98, 127, 106, 132, OPEN);
    fill(98, 100, 102, 150, OPEN);
  }
  function menuThings(b) {
    const inn = (p) => p.x > 19 && p.x < 38.4 && p.z > 19.4 && p.z < 30.6;
    b.props = b.props.filter((p) => !inn(p));
    b.decals = b.decals.filter((p) => !inn(p));
    b.holes = b.holes.filter((p) => !inn(p));
    const add = (k, x, z, r, o) => b.props.push({ id: "0,0," + (9100 + b.props.length), k, x, z, r, v: 1, ...o });
    b.props.push({ id: "0,0,9001", k: "boombox", x: 27.02, z: 22.12, y: 0.752, r: -0.14, v: 1 });
    add("desk", 27.2, 22.18, 0);
    add("chair", 27.5, 23.1, 0.35);
    add("bin", 28.2, 22.1, 0);
    add("outlet", 23.2, 21.803, 0);
    add("clock", 28.597, 23.2, 3);
    add("papers", 23, 25.8, 1.3);
    add("cooler", 21.62, 23.4, 1, { left: 0 });
    add("vent", 28.597, 26.4, 3);
    b.lamps.forEach((l) => {
      const x = l.x * PX, z = l.z * PX;
      if (x > 21 && x < 29 && z > 21 && z < 29) {
        l.s = z < 24 && x > 23.5 && x < 26.5 ? LAMP.on : z > 25 && x < 25 ? LAMP.dim : LAMP.off;
        if (l.s === LAMP.on) l.w = 1.12;
      } else if (x >= 29 && x < 38 && z > 19 && z < 31) l.s = x < 31 ? LAMP.flick : LAMP.off;
    });
  }
  function reach(M) {
    const N = BL, F3 = new Uint8Array(N * N), walk = (v) => v === OPEN || v === LINTEL || v === 10;
    for (let z = 1; z < N - 1; z++) for (let x = 1; x < N - 1; x++) {
      let ok = 1;
      for (let a = -1; a <= 1 && ok; a++) for (let b = -1; b <= 1; b++) if (!walk(M[(z + a) * N + x + b])) {
        ok = 0;
        break;
      }
      F3[z * N + x] = ok;
    }
    const C = new Int32Array(N * N), sizes = [0], st = [];
    let n = 0;
    for (let i = 0; i < N * N; i++) {
      if (!F3[i] || C[i]) continue;
      n++;
      let s = 0;
      st.push(i);
      C[i] = n;
      while (st.length) {
        const k = st.pop();
        s++;
        for (const d of [1, -1, N, -N]) if (F3[k + d] && !C[k + d]) {
          C[k + d] = n;
          st.push(k + d);
        }
      }
      sizes.push(s);
    }
    return { C, sizes, n };
  }
  function mend(M, rooms, fill) {
    for (let pass = 0; pass < 5; pass++) {
      const { C, sizes, n } = reach(M);
      if (n <= 1) return;
      let main = 1;
      for (let i = 2; i <= n; i++) if (sizes[i] > sizes[main]) main = i;
      const bad = /* @__PURE__ */ new Set();
      for (const q of rooms) for (let z = q.z0; z < q.z1; z++) for (let x = q.x0; x < q.x1; x++) {
        const c = C[z * BL + x];
        if (c && c !== main) {
          if (sizes[c] < 30) {
            M[z * BL + x] = M[z * BL + x] === OPEN ? OPEN : M[z * BL + x];
            bad.add(q);
          } else bad.add(q);
        }
      }
      if (!bad.size) return;
      bad.forEach((q) => fill(q.x0, q.z0, q.x1, q.z1, OPEN));
    }
  }
  var LAMP = { off: 0, on: 1, dim: 2, flick: 3 };
  function lamps(b, r) {
    const L = [], X0 = b.bx * BL, Z0 = b.bz * BL, mod3 = (a, n) => (a % n + n) % n, D2 = b.dark, has = /* @__PURE__ */ new Set();
    const clear = (x, z) => {
      for (let j = -3; j < 3; j++) for (let i = -4; i < 4; i++) {
        const px = x + i, pz = z + j;
        if (px < 0 || pz < 0 || px >= BL || pz >= BL || b.M[pz * BL + px] !== OPEN) return false;
      }
      return true;
    };
    const add = (x, z) => {
      const v = r(), s = D2 ? v < (D2 < 1 ? 0.6 : 0.08) ? LAMP.on : v < (D2 < 1 ? 0.64 : 0.12) ? LAMP.flick : v < (D2 < 1 ? 0.68 : 0.15) ? LAMP.dim : LAMP.off : v < 0.962 ? LAMP.on : v < 0.98 ? LAMP.off : v < 0.99 ? LAMP.dim : LAMP.flick;
      L.push({ x, z, s, w: 0.86 + 0.24 * r() });
      const q = b.R[z * BL + x];
      if (q >= 0) {
        has.add(q);
        if (s === LAMP.on) b.rooms[q].lit = (b.rooms[q].lit || 0) + 1;
      }
    };
    for (let z = 6 - mod3(Z0, 18); z < BL; z += 18) for (let x = 9 - mod3(X0, 24); x < BL; x += 24) if (z > 0 && x > 0 && clear(x, z)) add(x, z);
    b.rooms.forEach((q) => {
      if (has.has(q.n)) return;
      const x = Math.round((q.x0 + q.x1) / 6) * 3, z = Math.round((q.z0 + q.z1) / 6) * 3;
      if (clear(x, z)) {
        add(x, z);
        if (Math.max(q.x1 - q.x0, q.z1 - q.z0) > 40) for (const s of [-24, 24, -48, 48]) {
          const X = q.x1 - q.x0 > q.z1 - q.z0 ? x + s : x, Z3 = X === x ? z + Math.sign(s) * Math.abs(s) : z;
          if (X > q.x0 + 4 && X < q.x1 - 4 && Z3 > q.z0 + 3 && Z3 < q.z1 - 3 && clear(X, Z3)) add(X, Z3);
        }
      }
    });
    if (b.hall) {
      const h = b.hall.house;
      for (const l of L) {
        const x = l.x * PX, z = l.z * PX;
        if (inHouse(b.hall, x, z)) l.s = LAMP.off, l.gone = 1;
        else l.w *= 0.82;
      }
      const M2 = L.filter((l) => !l.gone);
      if (h) for (const [x, z] of [[(h.X + h.split) / 2, h.Z + h.d / 2], [(h.split + h.X + h.w) / 2, h.Z + h.d / 2]]) M2.push({ x: Math.round(x), z: Math.round(z), s: h.lit ? LAMP.on : LAMP.off, w: 0.72, in: 1 });
      return M2;
    }
    return L;
  }

  // src/world/bake.js
  var MG = 75;
  var RN = CH + 2 * MG;
  var IN = 30;
  var DN = CH + 2 * IN;
  var R = 45;
  var NA = 384;
  var mod = (a, n) => (a % n + n) % n;
  var dep = new Uint8Array(RN * RN);
  var zon = new Uint8Array(RN * RN);
  var pool = false;
  var hot = false;
  var arc = false;
  var tubes = [];
  var foot = [];
  var reg = new Uint8Array(RN * RN);
  var D = new Float32Array(DN * DN);
  var DX2 = new Float32Array(DN * DN);
  var DZ2 = new Float32Array(DN * DN);
  var F2 = new Float32Array(DN * DN);
  var far = new Float32Array(NA + 1);
  var la = new Float32Array(NA + 1);
  var lb = new Float32Array(NA + 1);
  var tmp = new Float32Array(DN * DN);
  var acc = new Float32Array(DN * DN);
  var CA = new Float32Array(NA);
  var SA = new Float32Array(NA);
  for (let i = 0; i < NA; i++) {
    CA[i] = Math.cos(i / NA * 2 * Math.PI);
    SA[i] = Math.sin(i / NA * 2 * Math.PI);
  }
  var mods = null;
  var modX = 0;
  var modZ = 0;
  function region(seed, cx, cz, opt, edit) {
    const X0 = cx * CH - MG, Z0 = cz * CH - MG, lamps2 = [];
    pool = isPool(Math.floor(cz / 2));
    if (pool) dep.fill(0);
    arc = isArcade(Math.floor(cz / 2));
    tubes = [];
    foot = [];
    hot = arc || isHotel(Math.floor(cz / 2));
    if (hot) zon.fill(0);
    const b0 = Math.floor(X0 / BL), b1 = Math.floor((X0 + RN - 1) / BL), c0 = Math.floor(Z0 / BL), c1 = Math.floor((Z0 + RN - 1) / BL);
    for (let bz = c0; bz <= c1; bz++) for (let bx = b0; bx <= b1; bx++) {
      const b = block(seed, bx, bz, opt), ox = bx * BL - X0, oz = bz * BL - Z0, x0 = Math.max(0, ox), x1 = Math.min(RN, ox + BL), z0 = Math.max(0, oz), z1 = Math.min(RN, oz + BL);
      for (let z = z0; z < z1; z++) {
        reg.set(b.M.subarray((z - oz) * BL + x0 - ox, (z - oz) * BL + x1 - ox), z * RN + x0);
        if (b.Q) zon.set(b.Q.subarray((z - oz) * BL + x0 - ox, (z - oz) * BL + x1 - ox), z * RN + x0);
        if (b.D) dep.set(b.D.subarray((z - oz) * BL + x0 - ox, (z - oz) * BL + x1 - ox), z * RN + x0);
      }
      for (const l of b.lamps) {
        const x = l.x + ox, z = l.z + oz + (pool || b.hotel || b.arc ? 0 : 1.5);
        if (x > 3 && z > 3 && x < RN - 3 && z < RN - 3) lamps2.push({ x, z, s: l.s, w: l.w, big: l.big, hid: l.hid, ghost: l.ghost, c: l.c, R: l.R });
      }
      if (b.arc) for (const q of b.P.mach) foot.push([q.x / PX + ox, q.z / PX + oz, q.a, q.t, 0, 0]);
      if (b.arc) for (const q of b.P.isles || []) foot.push([q.x / PX + ox, q.z / PX + oz, 0, 0, q.w, q.d]);
      if (b.glow) {
        for (const n of b.glow) if (n.on && n.a[1] > 2) tubes.push([n.a[0] / PX + ox, n.a[2] / PX + oz, n.b[0] / PX + ox, n.b[2] / PX + oz, n.c]);
      }
      for (const p of b.props) if (p.k === "vending" && p.power) {
        const a = p.r * Math.PI / 2, x = p.x / PX + ox + Math.sin(a) * 4, z = p.z / PX + oz + Math.cos(a) * 4;
        if (x > 3 && z > 3 && x < RN - 3 && z < RN - 3) lamps2.push({ x, z, s: LAMP.on, w: 0.34, hid: 1 });
      }
    }
    mods = null;
    if (edit) {
      modX = X0;
      modZ = Z0;
      mods = /* @__PURE__ */ new Map();
      for (const [x, z, v] of edit.px || []) {
        const i = x - X0, j = z - Z0;
        if (i < 0 || j < 0 || i >= RN || j >= RN) continue;
        reg[j * RN + i] = v;
        mods.set(j * RN + i, v);
      }
      for (const l of edit.lamps || []) {
        const x = l[0] / PX - X0, z = l[1] / PX - Z0;
        if (x > 3 && z > 3 && x < RN - 3 && z < RN - 3) lamps2.push({ x, z, s: LAMP.on, w: l[2], hid: 1 });
      }
    }
    return lamps2;
  }
  function shineC(l) {
    const RR = l.R || 34, I = l.w, hh = 90, [cr, cg, cb] = l.c || [1, 0.9, 0.8];
    for (let a = 0; a < NA; a++) {
      let f = RR;
      const c = CA[a], s = SA[a];
      for (let t = 0.5; t < f; t += 0.5) {
        const v = reg[(l.z + s * t | 0) * RN + (l.x + c * t | 0)];
        if (v === OPEN) continue;
        if (v === LINTEL) {
          f = Math.min(f, t * H / (H - HEAD));
          continue;
        }
        f = t;
        break;
      }
      far[a] = f;
    }
    const x0 = Math.max(0, Math.floor(l.x - RR) - MG + IN), x1 = Math.min(DN, Math.ceil(l.x + RR) - MG + IN), z0 = Math.max(0, Math.floor(l.z - RR) - MG + IN), z1 = Math.min(DN, Math.ceil(l.z + RR) - MG + IN), K = NA / (2 * Math.PI);
    for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) {
      const dx = x + 0.5 + MG - IN - l.x, dz = z + 0.5 + MG - IN - l.z, d2 = dx * dx + dz * dz;
      if (d2 >= RR * RR) continue;
      const d = Math.sqrt(d2), w = 1 - d2 / (RR * RR), e0 = I * hh / (d2 + hh) * w * w;
      if (e0 < 12e-4) continue;
      const a = Math.atan2(dz, dx) * K + NA, sp = Math.min(9, 2.4 * K / (d + 1.5));
      let v = 0;
      for (let q = -2; q <= 2; q++) if (d <= far[Math.round(a + q * sp * 0.5) % NA] + 0.2) v++;
      if (!v) continue;
      const e = e0 * v / 5, i = z * DN + x;
      D[i] += e * cr;
      F2[i] += e * cg;
      DX2[i] += e * cb;
    }
  }
  function shine(l) {
    const flick = l.s === LAMP.flick, I = l.w * (l.s === LAMP.dim ? 0.38 : 1), hh = H / PX * (H / PX);
    for (let a = 0; a < NA; a++) {
      let f = R, A = 1e9, B = 0;
      const c = CA[a], s = SA[a];
      for (let t = 0.5; t < f; t += 0.5) {
        const v = reg[(l.z + s * t | 0) * RN + (l.x + c * t | 0)];
        if (v === OPEN) continue;
        if (v === WALL || v === BUILT || v === REINF || v === 9 || v === COL || v === DOORX || v === WOODW) {
          f = t;
          break;
        }
        if (v === LINTEL || v === LINB || v === 10) f = Math.min(f, t * H / (H - HEAD));
        else {
          if (v === WINDOW || v === 11) f = Math.min(f, t * 3.9);
          if (A > 1e8) {
            A = t;
            B = t * H / (H - (v === WINDOW || v === 11 ? SILL : HALF));
          }
        }
      }
      far[a] = f;
      la[a] = A;
      lb[a] = B;
    }
    const x0 = Math.max(0, Math.floor(l.x - R) - MG + IN), x1 = Math.min(DN, Math.ceil(l.x + R) - MG + IN), z0 = Math.max(0, Math.floor(l.z - R) - MG + IN), z1 = Math.min(DN, Math.ceil(l.z + R) - MG + IN), K = NA / (2 * Math.PI);
    for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) {
      const dx = x + 0.5 + MG - IN - l.x, dz = z + 0.5 + MG - IN - l.z, d2 = dx * dx + dz * dz;
      if (d2 >= R * R) continue;
      const d = Math.sqrt(d2), w = 1 - d2 / (R * R);
      let e = I * hh / (d2 + hh);
      e = e * e / I * w * w;
      if (e < 15e-4) continue;
      const a = Math.atan2(dz, dx) * K + NA, sp = Math.min(9, 2.4 * K / (d + 1.5));
      let v = 0;
      for (let q = -2; q <= 2; q++) {
        const k = Math.round(a + q * sp * 0.5) % NA;
        if (d <= far[k] + 0.2 && !(d > la[k] && d < lb[k])) v++;
      }
      if (!v) continue;
      e *= v / 5;
      const i = z * DN + x;
      if (flick) F2[i] += e;
      else {
        D[i] += e;
        if (d > 0.5) {
          DX2[i] -= e * dx / (d + 4);
          DZ2[i] -= e * dz / (d + 4);
        }
      }
    }
  }
  function bounce(src, k) {
    const PS2 = [0.915, 0, 0.6, 0.45, 0, 0, 0.45, 0.3, 0.6, 0, 0.6, 0.3, 0, 0], pass = (v) => PS2[v], n = DN, off = MG - IN;
    const T = new Float32Array(n * n);
    for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) T[z * n + x] = pass(reg[(z + off) * RN + x + off]);
    tmp.set(src);
    for (let it = 0; it < 3; it++) {
      acc.fill(0);
      for (let z = 0; z < n; z++) {
        let a = 0;
        for (let x = 0; x < n; x++) {
          const i = z * n + x;
          a = T[i] ? a * T[i] + tmp[i] * 0.085 : 0;
          acc[i] += a;
        }
        a = 0;
        for (let x = n - 1; x >= 0; x--) {
          const i = z * n + x;
          a = T[i] ? a * T[i] + tmp[i] * 0.085 : 0;
          acc[i] += a;
        }
      }
      for (let x = 0; x < n; x++) {
        let a = 0;
        for (let z = 0; z < n; z++) {
          const i = z * n + x;
          a = T[i] ? a * T[i] + tmp[i] * 0.085 : 0;
          acc[i] += a;
        }
        a = 0;
        for (let z = n - 1; z >= 0; z--) {
          const i = z * n + x;
          a = T[i] ? a * T[i] + tmp[i] * 0.085 : 0;
          acc[i] += a;
        }
      }
      for (let i = 0; i < n * n; i++) tmp[i] = acc[i] * 0.25;
    }
    for (let i = 0; i < n * n; i++) src[i] = src[i] * (1 - k * 0.35) + tmp[i] * k;
  }
  var enc = (v) => Math.max(0, Math.min(255, Math.round(Math.sqrt(Math.max(0, v) / 2) * 255)));
  var GAIN = 0.92;
  var full = (v) => v === WALL || v === BUILT || v === REINF || v === 9 || v === COL || v === WOODW;
  function bakeLight(lamps2) {
    D.fill(0);
    DX2.fill(0);
    DZ2.fill(0);
    F2.fill(0);
    let fl = false;
    for (const l of lamps2) {
      if (l.s === LAMP.off) continue;
      const far2 = IN + R;
      if (l.x < MG - far2 || l.z < MG - far2 || l.x > MG + CH + far2 || l.z > MG + CH + far2) continue;
      if (l.s === LAMP.flick) fl = true;
      arc ? shineC(l) : shine(l);
    }
    bounce(D, 0.8);
    if (arc) {
      bounce(F2, 0.8);
      bounce(DX2, 0.8);
    } else if (fl) bounce(F2, 0.8);
    const lm = new Uint8Array(CH * CH * 4), at = (x, z) => reg[(z + MG) * RN + x + MG], i0 = (x, z) => (z + IN) * DN + x + IN;
    for (let z = 0; z < CH; z++) for (let x = 0; x < CH; x++) {
      const o = (z * CH + x) * 4, i = i0(x, z);
      let d = D[i], f = F2[i], gx = DX2[i], gz = DZ2[i];
      if (full(at(x, z))) {
        let m = 1e9, mf = 1e9, n = 0;
        for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
          if ((a || b) && !full(at(x + a, z + b))) {
            const j = i0(x + a, z + b);
            m = Math.min(m, D[j]);
            mf = Math.min(mf, F2[j]);
            n++;
          }
        }
        d = n ? m * 0.62 : 0;
        f = n ? mf * 0.62 : 0;
        gx = gz = 0;
      }
      if (arc) {
        let b = DX2[i];
        if (full(at(x, z))) {
          let m = 1e9;
          for (let q = -1; q <= 1; q++) for (let a = -1; a <= 1; a++) if ((a || q) && !full(at(x + a, z + q))) m = Math.min(m, DX2[i0(x + a, z + q)]);
          b = m > 1e8 ? 0 : m * 0.62;
        }
        lm[o] = enc(d);
        lm[o + 1] = enc(f);
        lm[o + 2] = enc(b);
        lm[o + 3] = 255;
        continue;
      }
      lm[o] = enc(d * GAIN + 0.012);
      lm[o + 1] = 127.5 + 127 * Math.max(-1, Math.min(1, gx / (d + 0.06)));
      lm[o + 2] = 127.5 + 127 * Math.max(-1, Math.min(1, gz / (d + 0.06)));
      lm[o + 3] = enc(f * GAIN);
    }
    if (arc) for (const [x, z, a, t, iw, id] of foot) {
      const X = x - MG, Z3 = z - MG, W = (iw || MACH[t].w) / PX / 2, L = (id || MACH[t].d) / PX / 2, s = Math.sin(a), c = Math.cos(a);
      const Q = iw ? 24 : 6;
      if (X < -Q || Z3 < -Q || X > CH + Q || Z3 > CH + Q) continue;
      for (let j = Math.floor(Z3 - Q); j <= Z3 + Q; j++) for (let i = Math.floor(X - Q); i <= X + Q; i++) {
        if (i < 0 || j < 0 || i >= CH || j >= CH) continue;
        const dx = i + 0.5 - X, dz = j + 0.5 - Z3, u = Math.abs(dx * c - dz * s) - W, v = Math.abs(dx * s + dz * c) - L, d = Math.hypot(Math.max(0, u), Math.max(0, v));
        if (d > 1.6) continue;
        const k = 0.42 + 0.58 * d / 1.6, o = (j * CH + i) * 4;
        for (let q = 0; q < 3; q++) lm[o + q] *= Math.sqrt(k);
      }
    }
    if (pool) {
      const win = (x, z) => dep[(z + MG) * RN + x + MG] > 32 && full(at(x, z)), sl = 0.17;
      for (let z = 0; z < CH; z++) for (let x = 0; x < CH; x++) {
        const o = (z * CH + x) * 4;
        lm[o + 3] = 0;
        if (full(at(x, z))) continue;
        let best = 0;
        for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let t = 1; t < 49; t++) {
          const X = Math.round(x + a * t - b * t * sl), Z3 = Math.round(z + b * t + a * t * sl);
          if (!full(at(X, Z3))) continue;
          if (win(X, Z3) && (!best || t < best)) best = t;
          break;
        }
        lm[o + 3] = Math.min(255, best * PX / 10 * 255);
      }
    }
    return lm;
  }
  function tubeMap() {
    const n = CH + 16, a = new Float32Array(n * n * 3), t2 = new Float32Array(n * n * 3), out = new Uint8Array(CH * CH * 4), hue = HUE;
    for (const [x0, z0, x1, z1, c] of tubes) {
      const L = Math.hypot(x1 - x0, z1 - z0), k = Math.max(1, Math.ceil(L * 2));
      for (let i = 0; i <= k; i++) {
        const x = Math.floor(x0 + (x1 - x0) * i / k - MG + 8), z = Math.floor(z0 + (z1 - z0) * i / k - MG + 8);
        if (x < 0 || z < 0 || x >= n || z >= n) continue;
        const o = (z * n + x) * 3;
        for (let j = 0; j < 3; j++) a[o + j] = Math.max(a[o + j], hue[c][j]);
      }
    }
    const G = [0.12, 0.22, 0.32, 0.22, 0.12];
    for (let z = 0; z < n; z++) for (let x = 2; x < n - 2; x++) for (let j = 0; j < 3; j++) {
      let s = 0;
      for (let k = -2; k <= 2; k++) s += a[(z * n + x + k) * 3 + j] * G[k + 2];
      t2[(z * n + x) * 3 + j] = s;
    }
    for (let z = 0; z < CH; z++) for (let x = 0; x < CH; x++) {
      const o = (z * CH + x) * 4;
      for (let j = 0; j < 3; j++) {
        let s = 0;
        for (let k = -2; k <= 2; k++) s += t2[((z + 8 + k) * n + x + 8) * 3 + j] * G[k + 2];
        out[o + j] = Math.min(255, Math.sqrt(s * 2.2) * 200);
      }
      out[o + 3] = 255;
    }
    return out;
  }
  function lampMap(lamps2) {
    if (arc) return tubeMap();
    const n = CH + 16, a = new Float32Array(n * n), out = new Uint8Array(CH * CH * 4);
    for (const l of lamps2) {
      if (l.hid && !hot || l.s === LAMP.off || l.s === LAMP.flick) continue;
      const v = l.big ? 1.16 : l.w * (l.s === LAMP.dim ? 0.38 : 1), w = hot ? 3 : l.big || 6, d = l.big || 3, x0 = Math.round(l.x - MG + 8 - w / 2), z0 = Math.round(l.z - MG + 8 - d / 2);
      for (let z = Math.max(0, z0); z < Math.min(n, z0 + d); z++) for (let x = Math.max(0, x0); x < Math.min(n, x0 + w); x++) a[z * n + x] = v;
    }
    const b = new Float32Array(n * n), c = new Float32Array(n * n), g = [0.06, 0.09, 0.12, 0.15, 0.16, 0.15, 0.12, 0.09, 0.06];
    for (let z = 0; z < n; z++) for (let x = 4; x < n - 4; x++) {
      let s = 0;
      for (let k = -4; k <= 4; k++) s += a[z * n + x + k] * g[k + 4];
      b[z * n + x] = s;
    }
    for (let z = 4; z < n - 4; z++) for (let x = 0; x < n; x++) {
      let s = 0;
      for (let k = -4; k <= 4; k++) s += b[(z + k) * n + x] * g[k + 4];
      c[z * n + x] = s;
    }
    for (let z = 0; z < CH; z++) for (let x = 0; x < CH; x++) {
      const i = (z + 8) * n + x + 8, o = (z * CH + x) * 4;
      out[o] = Math.min(255, a[i] * 220);
      out[o + 1] = Math.min(255, c[i] * 220);
    }
    if (!pool) return out;
    const s0 = new Float32Array(n * n);
    for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) s0[z * n + x] = full(reg[(z - 8 + MG) * RN + x - 8 + MG]) ? 1 : 0;
    for (let z = 0; z < n; z++) for (let x = 4; x < n - 4; x++) {
      let s = 0;
      for (let k = -4; k <= 4; k++) s += s0[z * n + x + k] * g[k + 4];
      b[z * n + x] = s;
    }
    for (let z = 0; z < CH; z++) for (let x = 0; x < CH; x++) {
      const X = x + 8, Z3 = z + 8, o = (z * CH + x) * 4, v = reg[(z + MG) * RN + x + MG];
      let s = 0;
      for (let k = -4; k <= 4; k++) s += b[(Z3 + k) * n + X] * g[k + 4];
      out[o + 2] = full(v) ? 255 : v === LINTEL ? 178 : Math.min(127, s * 150);
      out[o + 3] = Math.min(255, dep[(z + MG) * RN + x + MG] * (full(v) ? 8 : 7));
    }
    return out;
  }
  var EXP = {};
  function exposed(a, b) {
    const k = a * 16 + b;
    if (EXP[k]) return EXP[k];
    let L = a === b ? [] : SOLID[b].map((q) => [...q]);
    for (const [c, d] of SOLID[a]) {
      const o = [];
      for (const [y0, y1] of L) {
        if (d <= y0 || c >= y1) {
          o.push([y0, y1]);
          continue;
        }
        if (c > y0) o.push([y0, c]);
        if (d < y1) o.push([d, y1]);
      }
      L = o;
    }
    return EXP[k] = L.filter((q) => q[1] - q[0] > 0.01);
  }
  var KIND2 = [0, 0, 0, 0, 3, 4, 3, 3, 3, 6, 6, 6, 0, 0, 0, 0];
  function wallMesh(skip) {
    const P = [], N = [], I = [], at = (x, z) => {
      const v = reg[(z + MG) * RN + x + MG];
      return v === COL ? OPEN : v;
    }, opened = (x, z) => mods && mods.get((z + MG) * RN + x + MG) !== void 0 && !full(at(x, z));
    const B = hot ? 0.13 : 0.09, T = hot ? 0.02 : 0.013, zone = (x, z) => zon[(z + MG) * RN + x + MG];
    const quad = (a, b, c, d, n, k) => {
      const s = P.length / 3;
      P.push(...a, ...b, ...c, ...d);
      for (let i = 0; i < 4; i++) N.push(n[0], n[1], n[2], k);
      I.push(s, s + 1, s + 2, s, s + 2, s + 3);
    };
    for (let ax = 0; ax < 2; ax++) for (const s of [-1, 1]) for (let j = 0; j < CH; j++) for (let part = 0; part < 2; part++) {
      let run = null;
      const g = ax ? (i, q) => at(q, i) : (i, q) => at(i, q), op = ax ? (i, q) => opened(q, i) : (i, q) => opened(i, q), nn = ax ? s > 0 ? 1 : 3 : s > 0 ? 0 : 2, solid0 = (v) => SOLID[v].length && SOLID[v][0][0] === 0;
      const close = (i1) => {
        if (!run) return;
        const { i0, y0, y1, k } = run;
        run = null;
        const w = (s > 0 ? j + 1 : j) * PX;
        let a = i0 * PX, b = i1 * PX;
        const n = ax ? [s * 127, 0, 0] : [0, 0, s * 127], V2 = (u, y, o) => ax ? [w + s * o, y, u] : [u, y, w + s * o];
        const cc = ax === 0 === s > 0;
        const Q = (u0, u1, v0, v1, o, m, k2) => cc ? quad(V2(u0, v0, o), V2(u1, v0, o), V2(u1, v1, o), V2(u0, v1, o), m, k2) : quad(V2(u1, v0, o), V2(u0, v0, o), V2(u0, v1, o), V2(u1, v1, o), m, k2);
        Q(a, b, y0, y1, 0, n, k);
        if (y0 === 0 && !pool && (k === 0 || k === 6 || k > 33 && k !== 36)) {
          const ea = solid0(g(i0 - 1, j)) ? 0 : T, eb = solid0(g(i1, j)) ? 0 : T;
          a -= ea;
          b += eb;
          Q(a, b, 0, B, T, n, 1);
          const up = [0, 127, 0], p = [V2(a, B, T), V2(b, B, T), V2(b, B, 0), V2(a, B, 0)];
          if (cc) quad(p[0], p[1], p[2], p[3], up, 1);
          else quad(p[1], p[0], p[3], p[2], up, 1);
        }
      };
      for (let i = 0; i <= CH; i++) {
        let e = null, k = 0;
        if (i < CH) {
          const v = g(i, j);
          if (v !== OPEN && v < WOODW) {
            e = exposed(g(i, j + s), v)[part] || null;
            if (e && skip && skip.has(ax ? nn + "," + j + "," + i : nn + "," + i + "," + j)) e = null;
            k = op(i, j + s) && v < 4 ? 5 : KIND2[v];
            if (hot && e) k = ax ? zone(j + s, i) : zone(i, j + s);
          }
        }
        if (run && (!e || e[0] !== run.y0 || e[1] !== run.y1 || k !== run.k)) close(i);
        if (e && !run) run = { i0: i, y0: e[0], y1: e[1], k };
      }
    }
    for (const [t, y, ny] of [[LINTEL, HEAD, -127], [DOORX, HEAD, -127], [LOW, HALF, 127], [LINB, HEAD, -127], [HALFB, HALF, 127], [WINDOW, SILL, 127], [WINDOW, 2, -127], [10, HEAD, -127], [11, SILL, 127], [11, 2, -127]]) {
      const done = new Uint8Array(CH * CH);
      for (let z = 0; z < CH; z++) for (let x = 0; x < CH; x++) {
        if (done[z * CH + x] || at(x, z) !== t) continue;
        let w = 1, h = 1;
        while (x + w < CH && at(x + w, z) === t && !done[z * CH + x + w]) w++;
        out: while (z + h < CH) {
          for (let k = 0; k < w; k++) if (at(x + k, z + h) !== t || done[(z + h) * CH + x + k]) break out;
          h++;
        }
        for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) done[(z + b) * CH + x + a] = 1;
        const X = x * PX, Z3 = z * PX, X1 = (x + w) * PX, Z1 = (z + h) * PX;
        if (ny < 0) quad([X, y, Z3], [X1, y, Z3], [X1, y, Z1], [X, y, Z1], [0, ny, 0], 2);
        else quad([X, y, Z1], [X1, y, Z1], [X1, y, Z3], [X, y, Z3], [0, ny, 0], 2);
      }
    }
    return { pos: new Float32Array(P), nor: new Int8Array(N), idx: P.length / 3 > 65535 ? new Uint32Array(I) : new Uint16Array(I) };
  }
  function roomIds(b, ox, oz) {
    const o = new Int16Array(CH * CH), X = Math.round(ox / PX), Z3 = Math.round(oz / PX);
    for (let z = 0; z < CH; z++) o.set(b.R.subarray((z + Z3) * BL + X, (z + Z3) * BL + X + CH), z * CH);
    return o;
  }
  function bakeChunk(seed, cx, cz, opt, edit, only) {
    const t0 = performance.now(), lamps2 = region(seed, cx, cz, opt, edit), mask2 = new Uint8Array(CH * CH);
    for (let z = 0; z < CH; z++) mask2.set(reg.subarray((z + MG) * RN + MG, (z + MG) * RN + MG + CH), z * CH);
    let deep = null;
    if (pool) {
      deep = new Uint8Array(CH * CH);
      for (let z = 0; z < CH; z++) deep.set(dep.subarray((z + MG) * RN + MG, (z + MG) * RN + MG + CH), z * CH);
    }
    const mesh = wallMesh(edit && edit.skip && edit.skip.length ? new Set(edit.skip) : null);
    if (only) return { cx, cz, mask: mask2, deep, mesh, only: 1, ms: performance.now() - t0 };
    const lm = bakeLight(lamps2), sm4 = lampMap(lamps2), mine = [];
    for (const l of lamps2) {
      if (l.hid || l.ghost) continue;
      const x = l.x - MG, z = l.z - MG;
      if (x >= 0 && z >= 0 && x < CH && z < CH) mine.push(x * PX, z * PX, l.s, l.w);
    }
    const bx = Math.floor(cx / 2), bz = Math.floor(cz / 2), b = block(seed, bx, bz, opt), ox = mod(cx, 2) * CH * PX, oz = mod(cz, 2) * CH * PX, S = CH * PX, props = b.props.filter((p) => p.x >= ox && p.x < ox + S && p.z >= oz && p.z < oz + S).map((p) => ({ ...p, x: p.x - ox, z: p.z - oz }));
    const near = (q) => q.x >= ox && q.x < ox + S && q.z >= oz && q.z < oz + S, loc = (q) => ({ ...q, x: q.x - ox, z: q.z - oz });
    return { decals: b.decals.filter(near).map(loc), holes: b.holes.filter(near).map(loc), rooms: roomIds(b, ox, oz), uses: Object.fromEntries(b.rooms.filter((q) => q.use).map((q) => [q.n, q.use])), cx, cz, mask: mask2, deep, mesh, lm, sm: sm4, lamps: new Float32Array(mine), props, st: b.st, dark: b.dark, ms: performance.now() - t0 };
  }

  // src/world/water.js
  function waterPicture() {
    const N = 256, D2 = new Uint8Array(N * N * 4), R2 = /* @__PURE__ */ ((s) => () => {
      s = s * 16807 % 2147483647;
      return s / 2147483647;
    })(4711), W = [];
    while (W.length < 26) {
      const a = Math.round(R2() * 18 - 9), b = Math.round(R2() * 18 - 9), k = Math.hypot(a, b);
      if (k < 2.2 || k > 9.5) continue;
      W.push([a * 6.28318 / N, b * 6.28318 / N, R2() * 6.283, 1 / Math.pow(k, 1.55), k]);
    }
    const gx = new Float32Array(N * N), gy = new Float32Array(N * N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      let u = 0, v = 0;
      for (const [a, b, p, A] of W) {
        const c = Math.cos(a * x + b * y + p) * A * N / 6.28318;
        u += c * a;
        v += c * b;
      }
      gx[y * N + x] = u;
      gy[y * N + x] = v;
    }
    const Q = new Float32Array(N * N), F3 = 11.5;
    for (let y = 0; y < N * 2; y++) for (let x = 0; x < N * 2; x++) {
      const i = (y >> 1) * N + (x >> 1), i1 = (y >> 1) * N + ((x >> 1) + 1) % N, i2 = ((y >> 1) + 1) % N * N + (x >> 1), fx = (x & 1) * 0.5, fy = (y & 1) * 0.5, u = gx[i] + (gx[i1] - gx[i]) * fx + (gx[i2] - gx[i]) * fy, v = gy[i] + (gy[i1] - gy[i]) * fx + (gy[i2] - gy[i]) * fy, X = x / 2 + u * F3, Y = y / 2 + v * F3, a = Math.floor(X), b = Math.floor(Y), p = X - a, q = Y - b, w = (m, n, k) => {
        Q[(n % N + N) % N * N + (m % N + N) % N] += k;
      };
      w(a, b, (1 - p) * (1 - q));
      w(a + 1, b, p * (1 - q));
      w(a, b + 1, (1 - p) * q);
      w(a + 1, b + 1, p * q);
    }
    const val = (n) => {
      const G = [...Array(n * n)].map(() => R2());
      return (x, y) => {
        const u = x / N * n, v = y / N * n, i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g), q = (p, r) => G[(r % n + n) % n * n + (p % n + n) % n];
        return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b;
      };
    }, oc = [4, 8, 16, 32, 64].map(val);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const i = y * N + x;
      let c = 0, k = 0.5;
      for (const f of oc) {
        c += f(x, y) * k;
        k *= 0.5;
      }
      D2[i * 4] = Math.min(255, Q[i] / 4 * 62);
      D2[i * 4 + 1] = Math.round(255 * Math.min(1, Math.max(0, (c - 0.3) / 0.42)));
      D2[i * 4 + 2] = Math.round(127.5 + 127.5 * Math.max(-1, Math.min(1, gx[i] * 0.55)));
      D2[i * 4 + 3] = Math.round(127.5 + 127.5 * Math.max(-1, Math.min(1, gy[i] * 0.55)));
    }
    return D2;
  }

  // src/world/hillbake.js
  var GN = 25;
  var enc2 = (v) => Math.max(0, Math.min(255, Math.round(Math.sqrt(Math.max(0, v) / 2) * 255)));
  var sm3 = (a, b, v) => {
    const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  var mod2 = (a, n) => (a % n + n) % n;
  var NX = [0, 1, 0, -1];
  var NZ = [1, 0, -1, 0];
  var U3 = HW * PX / 2;
  var V = HD * PX / 2;
  function pathOf(seed, H2) {
    const d = doorAt(H2), g = [d.x + NX[H2.n] * 5.6, d.z + NZ[H2.n] * 5.6], o = road(seed, g[0], g[1], 1), L = [[d.x, d.z], g];
    if (o && o.d < 46) {
      const r = o.d - RW + 0.6;
      L.push([g[0] + o.nx * r * 0.5 + o.tx * 1.5, g[1] + o.nz * r * 0.5 + o.tz * 1.5], [g[0] + o.nx * r, g[1] + o.nz * r]);
    }
    return L;
  }
  function bakeHills(seed, cx, cz, opt, re) {
    const t0 = performance.now(), bx = Math.floor(cx / 2), bz = Math.floor(cz / 2), b = block(seed, bx, bz, opt), X = cx * CHM, Z3 = cz * CHM, ox = mod2(cx, 2) * CH, oz = mod2(cz, 2) * CH, mask2 = new Uint8Array(CH * CH), rooms = new Int16Array(CH * CH), hgt = new Float32Array(GN * GN), lm = new Uint8Array(CH * CH * 4), sm4 = new Uint8Array(CH * CH * 4);
    for (let z = 0; z < CH; z++) {
      mask2.set(b.M.subarray((z + oz) * BL + ox, (z + oz) * BL + ox + CH), z * CH);
      rooms.set(b.R.subarray((z + oz) * BL + ox, (z + oz) * BL + ox + CH), z * CH);
    }
    const E = GN + 2, H9 = new Float32Array(E * E), nrm = new Int8Array(GN * GN * 3);
    for (let j = 0; j < E; j++) for (let i = 0; i < E; i++) H9[j * E + i] = land(seed, X + i - 1, Z3 + j - 1);
    for (let j = 0; j < GN; j++) for (let i = 0; i < GN; i++) {
      const k = (j + 1) * E + i + 1, a = H9[k - 1] - H9[k + 1], c = H9[k - E] - H9[k + E], l = Math.hypot(a, 2, c), q = j * GN + i;
      hgt[q] = H9[k];
      nrm[q * 3] = a / l * 127;
      nrm[q * 3 + 1] = 2 / l * 127;
      nrm[q * 3 + 2] = c / l * 127;
    }
    const HS = housesNear(seed, X + 12, Z3 + 12, 12 + 52), near = HS.filter((H2) => Math.abs(H2.x - X - 12) < 12 + 13 && Math.abs(H2.z - Z3 - 12) < 12 + 13).map((H2) => ({ H: H2, W: windowsOf(H2) })), paths = HS.map((H2) => pathOf(seed, H2)).filter((L) => L.some((p) => p[0] > X - 12 && p[0] < X + 36 && p[1] > Z3 - 12 && p[1] < Z3 + 36)), trees = [];
    for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) {
      const P = hillPlan(seed, bx + p, bz + q);
      for (const t of P.trees) if (Math.abs(t.x - X - 12) < 17 && Math.abs(t.z - Z3 - 12) < 17) trees.push(t);
    }
    for (let j = 0; j < CH; j++) for (let i = 0; i < CH; i++) {
      const x = X + (i + 0.5) * PX, z = Z3 + (j + 0.5) * PX, k = (j * CH + i) * 4;
      let sun = 1, lamp = 0, dx = 0, dz = 0, way = 0, worn = 0;
      for (const t of trees) {
        const d = Math.hypot(x - t.x, z - t.z) / (2.3 * t.s);
        if (d < 1.3) sun *= 1 - 0.46 * sm3(1.3, 0.35, d);
      }
      for (const { H: H2, W } of near) {
        const [u, v] = houseIn(H2, x, z), du = Math.abs(u) - U3, dv = Math.abs(v) - V, out = Math.hypot(Math.max(0, du), Math.max(0, dv));
        if (du < -0.12 && dv < -0.12) {
          sun = 0.05;
          for (const w of W) {
            const rx = x - w.x, rz = z - w.z, f = -(rx * NX[w.n] + rz * NZ[w.n]);
            if (f <= 0) continue;
            const d2 = rx * rx + rz * rz, c = f / Math.sqrt(d2 + 0.01);
            sun += (w.f ? 0.1 : 0.3) * c * (0.35 + 0.65 * c) / (1 + d2 / 3.2);
          }
          sun = Math.min(0.95, sun);
          if (H2.lit) {
            const r = Math.hypot(u, v);
            lamp = 0.95 / (1 + r * r / 11);
          }
        } else {
          sun *= 0.66 + 0.34 * sm3(0, 1.7, out);
          worn = Math.max(worn, sm3(0.9, 0.1, out));
          if (H2.lit && out < 9) for (const w of W) {
            const rx = x - w.x, rz = z - w.z, f = rx * NX[w.n] + rz * NZ[w.n];
            if (f <= 0) continue;
            const d2 = rx * rx + rz * rz, c = f / Math.sqrt(d2 + 0.01);
            lamp += (w.f ? 0.1 : 0.26) * c * c / (1 + d2 / 4) * sm3(9, 5, Math.sqrt(d2));
          }
        }
      }
      for (const L of paths) for (let q = 0; q < L.length - 1; q++) {
        const [ax, az] = L[q], [qx, qz] = L[q + 1], ex = qx - ax, ez = qz - az, l2 = ex * ex + ez * ez || 1, t = Math.max(0, Math.min(1, ((x - ax) * ex + (z - az) * ez) / l2)), d = Math.hypot(x - ax - ex * t, z - az - ez * t) + 0.13 * Math.sin(x * 2.1 + z * 1.3) + 0.07 * Math.sin(x * 5.3 - z * 4.1);
        way = Math.max(way, sm3(0.78, 0.4, d));
      }
      lm[k] = enc2(sun);
      lm[k + 1] = lm[k + 2] = 127;
      lm[k + 3] = enc2(lamp);
      sm4[k + 2] = Math.round(way * 255);
      sm4[k + 3] = Math.round(worn * 255);
      void dx;
      void dz;
    }
    const S = CHM, lx = ox * PX, lz = oz * PX, props = b.props.filter((p) => p.x >= lx && p.x < lx + S && p.z >= lz && p.z < lz + S).map((p) => ({ ...p, x: p.x - lx, z: p.z - lz }));
    const wy = new Uint8Array(CH * CH);
    for (let i = 0; i < CH * CH; i++) wy[i] = Math.max(sm4[i * 4 + 2], sm4[i * 4 + 3]);
    return { cx, cz, mask: mask2, hgt, nrm, way: wy, deep: null, mesh: { pos: new Float32Array(9), nor: new Int8Array(12), idx: new Uint16Array(0) }, lm, sm: sm4, lamps: new Float32Array(0), props, rooms, uses: Object.fromEntries(b.rooms.map((q) => [q.n, q.use])), decals: [], holes: [], st: b.st, dark: 0, hills: 1, ms: performance.now() - t0 };
  }

  // src/world/worker.js
  self.onmessage = (e) => {
    const m = e.data;
    if (m.t === "reset") {
      forget();
      return;
    }
    if (m.t === "water") {
      const d = waterPicture();
      self.postMessage({ water: d }, [d.buffer]);
      return;
    }
    if (m.t !== "chunk") return;
    try {
      const hill = isHills(Math.floor(m.cz / 2)), c = hill ? bakeHills(m.seed, m.cx, m.cz, m.opt) : bakeChunk(m.seed, m.cx, m.cz, m.opt, m.mod, m.only);
      c.job = m.job;
      c.re = m.re;
      if (c.only) {
        self.postMessage(c, [c.mask.buffer, c.mesh.pos.buffer, c.mesh.nor.buffer, c.mesh.idx.buffer]);
        return;
      }
      self.postMessage(c, [c.mask.buffer, c.mesh.pos.buffer, c.mesh.nor.buffer, c.mesh.idx.buffer, c.lm.buffer, c.sm.buffer, c.lamps.buffer]);
    } catch (err) {
      self.postMessage({ job: m.job, cx: m.cx, cz: m.cz, re: m.re, err: String(err && err.stack || err) });
    }
  };
})();
