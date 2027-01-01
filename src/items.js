// What can be carried. kg; stack: how many share one pocket; food takes hunger away over a while, water takes thirst away.
// dt on a bottle or a jug: the water in it is green and has to go through a purifier before anybody can drink it
import { SALVAGE } from './build/materials.js'; import { WOODITEMS } from './build/wood.js';
export const ITEMS = {
  ...SALVAGE,
  bar:         { name: 'Oat bar', kg: 0.06, stack: 10, tier: 'common', eat: { hunger: 13, bites: 3, thirst: -1 }, text: 'Oats and molasses. The date on the wrapper has rubbed off.' },
  crackers:    { name: 'Soda crackers', kg: 0.45, stack: 4, tier: 'uncommon', eat: { hunger: 34, bites: 12, thirst: -7 }, text: 'Four stacks in waxed paper. Dry, filling, makes you thirsty.' },
  can_beans:   { name: 'Baked beans', kg: 0.48, stack: 4, tier: 'uncommon', eat: { hunger: 30, bites: 6, thirst: 3 }, open: true, text: 'Pull ring. Cold beans are still beans.' },
  can_peaches: { name: 'Sliced peaches', kg: 0.48, stack: 4, tier: 'uncommon', eat: { hunger: 21, bites: 6, thirst: 11 }, open: true, text: 'In light syrup. The syrup counts as a drink.' },
  can_soup:    { name: 'Vegetable soup', kg: 0.46, stack: 4, tier: 'uncommon', eat: { hunger: 23, bites: 6, thirst: 13 }, open: true, text: 'Ready to eat, it says. It does not say when.' },
  ration:      { name: 'Unmarked ration', kg: 0.38, stack: 4, tier: 'rare', eat: { hunger: 46, bites: 6, thirst: 0, sanity: -4 }, open: true, text: 'A plain tin, five zeros. It tastes like something you ate as a child.' },
  fruit:       { name: 'Dried fruit', kg: 0.17, stack: 6, tier: 'common', eat: { hunger: 20, bites: 6, thirst: -3 }, text: 'Apricots and raisins, a little hard.' },
  cookies:     { name: 'Butter cookies', kg: 0.25, stack: 6, tier: 'common', eat: { hunger: 22, bites: 9, thirst: -4, sanity: 3 }, text: 'Nana Dell never existed. The cookies are good.' },
  crisps:      { name: 'Corn crisps', kg: 0.05, stack: 8, tier: 'common', eat: { hunger: 9, bites: 5, thirst: -4 }, text: 'Mostly salt and air.' },
  apple:       { name: 'Apple', kg: 0.17, stack: 6, tier: 'veryrare', eat: { hunger: 11, bites: 5, thirst: 7, sanity: 8 }, spoils: 72, text: 'Fresh. There is no tree within any distance you can imagine.' },
  water:       { name: 'Bottled water', kg: 0.52, stack: 4, tier: 'common', drink: { ml: 500, thirst: 34, sips: 8 }, refill: true, text: 'Half a litre. The seal is unbroken.' },
  almond:      { name: 'Almond water', kg: 0.42, stack: 4, tier: 'rare', drink: { ml: 355, thirst: 30, sips: 6, sanity: 9, hunger: 4 }, text: 'Sweet, faintly of vanilla. It calms you down and nobody knows why.' },
  jug:         { name: 'Water jug', kg: 4.0, stack: 1, tier: 'rare', drink: { ml: 3780, thirst: 257, sips: 60 }, refill: true, text: 'A gallon. Heavy enough that you have to decide.' },
  aid:         { name: 'First aid tin', kg: 0.3, stack: 3, tier: 'rare', heal: { health: 35, condition: 12, uses: 3 }, text: 'Gauze, tape, six pads.' },
  notebook:    { name: 'Notebook', kg: 0.25, stack: 1, tier: 'uncommon', tool: 'notebook', text: 'A hundred wide-ruled sheets. You need something to write with.' },
  pencil:      { name: 'Pencil', kg: 0.01, stack: 6, tier: 'uncommon', tool: 'pencil', text: 'Hold it to a notebook page or a wall.' },
  chalk:       { name: 'Chalk', kg: 0.02, stack: 8, tier: 'uncommon', tool: 'chalk', text: 'Marks walls. Marks stay.' },
  compass:     { name: 'Compass', kg: 0.09, stack: 1, tier: 'rare', tool: 'compass', text: 'It does not point north. In Level 0 it points to the steel door. Tap it on a lodestone and it points there. Trigger: how far.' },
  map:         { name: 'Drawn map', kg: 0.01, stack: 1, tier: 'veryrare', tool: 'map', text: 'Somebody measured the rooms round this spot.' },
  note:        { name: 'Note', kg: 0.005, stack: 1, tier: 'uncommon', tool: 'note', text: 'Handwriting that is not yours.' },
  coin:        { name: 'Quarter', kg: 0.006, stack: 40, tier: 'uncommon', tool: 'coin', text: 'For the machines. 1974, all of them.' },
  watch:       { name: 'Digital watch', kg: 0.04, stack: 1, tier: 'veryrare', wear: 'wrist', text: 'Still running, and it agrees with nothing. Pull the trigger to put it on, or hold it to your other wrist.' },
  satchel:     { name: 'Leather satchel', kg: 0.9, stack: 1, tier: 'rare', pack: { slots: 18, carry: 28 }, text: 'Eighteen more places, and it takes the weight off your hands. Hold it over your shoulder to wear it.' },
  torch:       { name: 'Flashlight', kg: 0.55, stack: 1, tier: 'uncommon', tool: 'torch', burn: 2700, text: 'Two cells, forty-five minutes. Trigger: on and off. Hold a battery to it to fill it up.' },
  battery:     { name: 'Battery', kg: 0.14, stack: 4, tier: 'uncommon', tool: 'battery', text: 'Size D. Hold it to a flashlight.' },
  glow:        { name: 'Glow stick', kg: 0.03, stack: 6, tier: 'uncommon', tool: 'glow', burn: 900, text: 'Trigger: snap it. Fifteen minutes of green light, and it cannot be stopped. Leave them behind you, or throw them ahead.' },
  camera:      { name: 'Instant camera', kg: 0.6, stack: 1, tier: 'veryrare', tool: 'camera', text: 'Trigger: take a picture. Ten to a pack. Look at them well afterwards.' },
  photo:       { name: 'Photo', kg: 0.004, stack: 1, tool: 'photo', text: 'Hold it to a wall and let go: it stays there.' },
  banana:      { name: 'Banana', kg: 0.14, stack: 6, eat: { hunger: 14, bites: 4, thirst: 1, sanity: 2 }, spoils: 60, text: 'Yellow, with a few spots. Pull at the stem.' },
  orange:      { name: 'Orange', kg: 0.18, stack: 6, eat: { hunger: 11, bites: 5, thirst: 12, sanity: 4 }, spoils: 120, text: 'It smells of a kitchen in winter. Peel it.' },
  donut:       { name: 'Doughnut', kg: 0.07, stack: 6, eat: { hunger: 16, bites: 4, thirst: -3, sanity: 6 }, spoils: 48, text: 'Pink icing. Somebody baked this today, whatever today is.' },
  muffin:      { name: 'Blueberry muffin', kg: 0.11, stack: 6, eat: { hunger: 19, bites: 5, thirst: -3, sanity: 4 }, spoils: 72, text: 'Still a little warm. The lights are the only thing here that gives off heat.' },
  sandw:       { name: 'Egg sandwich', kg: 0.19, stack: 3, eat: { hunger: 33, bites: 7, thirst: 1, sanity: 4 }, spoils: 48, text: 'Eat within forty-eight hours of now. It does not say which now.' },
  bread:       { name: 'Loaf of bread', kg: 0.5, stack: 2, eat: { hunger: 48, bites: 12, thirst: -8 }, spoils: 120, text: 'Twelve slices. The ends count.' }, slice: { name: 'Slice of bread', kg: 0.04, stack: 1, eat: { hunger: 4, bites: 3, thirst: -0.7 }, spoils: 120, text: 'White, soft, not much to it.' },
  noodles:     { name: 'Cup noodles', kg: 0.09, stack: 4, eat: { hunger: 27, bites: 6, thirst: 8 }, open: true, text: 'Add hot water, or do not. Somebody already did.' },
  can_tuna:    { name: 'Tuna', kg: 0.19, stack: 6, eat: { hunger: 24, bites: 5, thirst: 2 }, open: true, text: 'Pull ring. In water, which counts.' },
  can_ravioli: { name: 'Ravioli', kg: 0.48, stack: 4, eat: { hunger: 34, bites: 6, thirst: 5 }, open: true, text: 'In meat sauce. Cold, and better than it should be.' },
  pbutter:     { name: 'Peanut butter', kg: 0.51, stack: 2, eat: { hunger: 62, bites: 14, thirst: -12 }, open: false, text: 'Crunchy. The best thing to carry, for what it weighs.' }, jar_lid: { name: 'Jar lid', kg: 0.02, stack: 20, text: 'Red.' },
  jerky:       { name: 'Beef jerky', kg: 0.09, stack: 6, eat: { hunger: 28, bites: 8, thirst: -9 }, text: 'Smoked and peppered. It never goes bad. It was never good.' }, jerkys: { name: 'Strip of jerky', kg: 0.011, stack: 1, eat: { hunger: 3.5, bites: 2, thirst: -1.1 }, text: 'Hard work.' },
  pretzels:    { name: 'Pretzels', kg: 0.14, stack: 6, eat: { hunger: 20, bites: 9, thirst: -7 }, text: 'More salt than pretzel.' }, pretzel: { name: 'Pretzel', kg: 0.015, stack: 1, eat: { hunger: 2.2, bites: 2, thirst: -0.8 }, text: 'Three holes. Always three.' },
  cereal:      { name: 'Moon Loops', kg: 0.35, stack: 2, eat: { hunger: 40, bites: 12, thirst: -6, sanity: 5 }, text: 'Cereal that never sets. The prize inside is more cereal.' },
  cheese:      { name: 'Wedge of cheese', kg: 0.22, stack: 4, eat: { hunger: 32, bites: 6, thirst: -3, sanity: 3 }, spoils: 240, text: 'In red wax. It will outlast you.' },
  pizza:       { name: 'Slice of pizza', kg: 0.15, stack: 3, eat: { hunger: 26, bites: 6, thirst: -4, sanity: 5 }, spoils: 40, text: 'Pepperoni. From the food court, still warm, and there is no oven.' },
  radio:       { name: 'Transistor radio', kg: 0.62, stack: 1, only: 'Level 0', tool: 'odd', text: 'Trigger: on and off. Mostly static. It gets loud when something comes near.' },
  spirit:      { name: 'Spirit level', kg: 0.34, stack: 1, only: 'Level 0', tool: 'odd', text: 'The bubble leans to where a portal has opened. Trigger: how far.' },
  exitl:       { name: 'Exit sign', kg: 1.1, stack: 1, only: 'Level 0', tool: 'odd', burn: 1e9, text: 'Trigger: on and off. A green lamp that never runs out. Not an exit.' },
  duck:        { name: 'Rubber duck', kg: 0.06, stack: 1, only: 'the pools', tool: 'odd', text: 'Trigger: squeak. It floats. It has seen everything down there.' },
  goggles:     { name: 'Swimming goggles', kg: 0.05, stack: 1, only: 'the pools', tool: 'odd', text: 'Trigger: put them on. Under water you see as far as above it.' },
  shell:       { name: 'Sea shell', kg: 0.21, stack: 1, only: 'the pools', tool: 'odd', text: 'Hold it to your ear and listen for a while. It calms you.' },
  globe:       { name: 'Snow globe', kg: 0.45, stack: 1, only: 'the hotel', tool: 'odd', text: 'A house, three trees, and weather. Shake it.' },
  perfume:     { name: 'Perfume', kg: 0.3, stack: 1, only: 'the hotel', tool: 'odd', text: 'Eau de Nuit. Trigger: spray. For a minute what hunts you cannot find you. Twelve sprays.' },
  slippers:    { name: 'Hotel slippers', kg: 0.25, stack: 1, only: 'the hotel', tool: 'odd', text: 'Trigger: put them on. Nobody hears you walk, not even when you run.' },
  plush:       { name: 'Lumen the moth', kg: 0.18, stack: 1, only: 'the ARCADE', tool: 'odd', text: 'A prize nobody came back for. Hold it to your chest. It helps.' },
  yoyo:        { name: 'Yo-yo', kg: 0.06, stack: 1, only: 'the ARCADE', tool: 'odd', text: 'Trigger: let it go. Trigger again: it comes back.' },
  blaster:     { name: 'Foam blaster', kg: 0.4, stack: 1, only: 'the ARCADE', tool: 'odd', text: 'Trigger: shoot. Six darts; push them in at the front again. What walks at night does not like it.' }, dart: { name: 'Foam dart', kg: 0.004, stack: 12, text: 'It goes into the front of a foam blaster.' },
  water_cap:   { name: 'Bottle cap', kg: 0.002, stack: 6, text: 'Fits a water bottle.' }, almond_cap: { name: 'Metal cap', kg: 0.003, stack: 20, text: 'Smells of vanilla.' }, jug_cap: { name: 'Jug cap', kg: 0.005, stack: 20, text: 'Fits a water jug.' }, lid: { name: 'Tin lid', kg: 0.008, stack: 20, text: 'Sharp edge. No use for it.' },
  cracker:     { name: 'Cracker', kg: 0.006, stack: 1, eat: { hunger: 2.9, bites: 2, thirst: -0.6 }, text: 'One of forty-eight.' }, cookie: { name: 'Butter cookie', kg: 0.014, stack: 1, eat: { hunger: 2.5, bites: 2, thirst: -0.4, sanity: 0.3 }, text: 'A little stale, still good.' }, chip: { name: 'Corn crisp', kg: 0.003, stack: 1, eat: { hunger: 1.8, bites: 1, thirst: -0.8 }, text: 'Salt.' }, apricot: { name: 'Dried apricot', kg: 0.01, stack: 1, eat: { hunger: 3.4, bites: 2, thirst: -0.5 }, text: 'Chewy.' }, gauze: { name: 'Bandage', kg: 0.03, stack: 1, wrap: { health: 35, condition: 12 }, text: 'Lay the end on your knuckles or your arm, go round three times, and pull the roll away.' },
  fuse:        { name: 'Main fuse', kg: 0.32, stack: 1, tool: 'way', text: 'Sixty amps. It goes between the two clips on the panel by the steel door.' },
  valve:       { name: 'Brass wheel', kg: 1.9, stack: 1, tool: 'way', text: 'Wet and heavy. It fits a square spindle, somewhere.' },
  mkey:        { name: 'Master key', kg: 0.12, stack: 1, tool: 'way', text: 'An M on the bow. It opens nothing in the hotel.' },
  gtoken:      { name: 'Golden token', kg: 0.03, stack: 1, tool: 'way', text: 'ONE WAY, it says. No machine in the arcade takes it.' },
  hkey:        { name: 'Room key', kg: 0.09, stack: 1, tool: 'key', text: 'Brass, with the number of the room on the fob. Hold it to the lock.' },
  bell:        { name: 'Reception bell', kg: 0.22, stack: 1, tool: 'bell', text: 'Trigger: ring it. Somebody always came, once.' },
  candle:      { name: 'Silver candlestick', kg: 0.5, stack: 1, tool: 'candle', burn: 5400, text: 'Trigger: light it, or put it out. An hour and a half of warm light.' },
  mbox:        { name: 'Music box', kg: 0.35, stack: 1, tool: 'mbox', text: 'Trigger: let it play. It takes the edge off.' },
  champ:       { name: 'Champagne', kg: 1.3, stack: 1, drink: { ml: 750, thirst: 22, sips: 12, sanity: 5, tipsy: 84 }, text: 'Still cold, and nobody knows why. Your legs will notice.' },
  beer:        { name: 'Beer', kg: 0.55, stack: 4, drink: { ml: 330, thirst: 11, sips: 6, hunger: 3, tipsy: 26 }, text: 'House beer. One is fine. After three the corridor is not straight any more.' },
  choco:       { name: 'Box of chocolates', kg: 0.3, stack: 2, eat: { hunger: 30, bites: 12, thirst: -5, sanity: 14 }, text: 'Twelve, with a gold ribbon. With the compliments of the house.' },
  bonbon:      { name: 'Chocolate', kg: 0.012, stack: 12, eat: { hunger: 2.6, bites: 1, thirst: -0.4, sanity: 1.4 }, text: 'From the pillow of somebody who did not come.' },
  champ_cap:   { name: 'Champagne cork', kg: 0.006, stack: 20, text: 'It hit the ceiling.' }, beer_cap: { name: 'Crown cap', kg: 0.003, stack: 20, text: 'Red, a little bent.' },
  trunk:       { name: 'Travelling case', kg: 2.4, stack: 1, pack: { slots: 30, carry: 70 }, text: 'A porter’s case with shoulder straps. Thirty places, and room for seventy kilos.' },
  pack:        { name: 'Canvas rucksack', kg: 1.4, stack: 1, tier: 'veryrare', pack: { slots: 30, carry: 45 }, text: 'Thirty places, room for forty-five kilos. Hold it over your shoulder to wear it.' },
  cords:       { name: 'Cord compass', kg: 0.14, stack: 1, tier: 'rare', tool: 'cords', text: 'No needle: it shows where you are. X and Z across the floor, Y is the height. Trigger: it remembers this spot, and shows how far away it is.' },
  ...WOODITEMS
};
// half eaten
export const BIT = { donut: 'donut_x', muffin: 'muffin_x', cheese: 'cheese_x', pizza: 'pizza_x' };
export const SNACKS = ['bar', 'crisps', 'cookies', 'fruit'];
export const POCKETS = 8, BELT = 4;
export const NOTES = [
  'Day 3. The hum stops if you stand still long enough. Then it starts again and you realise it never stopped, you did.', 'If you can read this you are going the right way. I have also written this on the wrong way.', 'Counted the lamps. 412. Walked back. 409.', 'DO NOT sleep where the carpet is wet.',
  'Marta, I went on ahead. I will leave the doors open. I am not leaving you, I am going on ahead.', 'The water in the cooler is fine. I have been drinking from it for a week and I am fine.', 'There is a chair in a room with nothing else. It faces the corner. I turned it round. When I came back it faced the corner.', 'Inventory: 2 tins, 1 bottle (half), chalk, this pencil. Not enough. Enough for today.',
  'I measured the hallway with my shoes. 61 there, 58 back.', 'Someone is drawing maps. They are not wrong. They are just not of here any more.', 'Things I remember about outside: rain on a car. The smell of a garage. My sister’s phone number, all but one digit.', 'The machines take quarters. Do not ask me where the quarters come from.',
  'It is always about four in the afternoon in here.', 'Turn left at every opening and you come back to this note. I have checked eleven times.', 'Heard someone two rooms over. Called out. They called out the same thing.', 'Rule 1: write down where the water is. Rule 2: write down where you wrote it down.',
  'To whoever has this room after me: get a watch. I sat up three nights and nothing came. On the fourth, a little past twelve, the hum stopped. Then the lamps went out, one after the other, in a line toward me. I had my flashlight on. I do not know why I threw it, but it went after the flashlight and not after me. E.', 'The lamps are not breaking. Something is going past them. Only ever between twelve and six, and not every night, which is worse.', 'If it goes quiet at night: light off, sit down on the floor, breathe slowly. It is not looking for you. It is looking for what you are holding.',
  'I found my own handwriting today. I do not remember this corridor.', 'Rest when you are not tired yet. When you are tired it is too late to be careful.', 'To whoever took the rucksack: good. Use it.', 'There used to be a door here.'
];

// what it is called, and what is said about it
export const nameOf = it => it.dt ? (it.k === 'water' ? 'Unpurified water' : it.k === 'jug' ? 'Jug of unpurified water' : ITEMS[it.k].name + ' with green water in it') : ITEMS[it.k].name;
export const textOf = it => it.dt ? 'A little green. Nobody can drink this. Pour it into a water purifier (Building, Storage) and fill the bottle again at its tap.' : ITEMS[it.k].text;
// so little green water at the bottom is rinsed out by the clean water that runs in
export const REST = .2;
