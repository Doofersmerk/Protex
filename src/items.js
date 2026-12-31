// What can be carried. kg; stack: how many share one pocket; food takes hunger away over a while, water takes thirst away.
import { SALVAGE } from './build/materials.js';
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
  compass:     { name: 'Compass', kg: 0.09, stack: 1, tier: 'rare', tool: 'compass', text: 'It points somewhere, and always the same way.' },
  map:         { name: 'Drawn map', kg: 0.01, stack: 1, tier: 'veryrare', tool: 'map', text: 'Somebody measured the rooms round this spot.' },
  note:        { name: 'Note', kg: 0.005, stack: 1, tier: 'uncommon', tool: 'note', text: 'Handwriting that is not yours.' },
  coin:        { name: 'Quarter', kg: 0.006, stack: 40, tier: 'uncommon', tool: 'coin', text: 'For the machines. 1974, all of them.' },
  watch:       { name: 'Digital watch', kg: 0.04, stack: 1, tier: 'veryrare', wear: 'wrist', text: 'Still running, and it agrees with nothing. Hold it to your other wrist to put it on.' },
  satchel:     { name: 'Leather satchel', kg: 0.9, stack: 1, tier: 'rare', pack: { slots: 18, carry: 28 }, text: 'Eighteen more places, and it takes the weight off your hands. Hold it over your shoulder to wear it.' },
  torch:       { name: 'Flashlight', kg: 0.55, stack: 1, tier: 'uncommon', tool: 'torch', burn: 2700, text: 'Two cells, forty-five minutes. Trigger: on and off. Hold a battery to it to fill it up.' },
  battery:     { name: 'Battery', kg: 0.14, stack: 4, tier: 'uncommon', tool: 'battery', text: 'Size D. Hold it to a flashlight.' },
  glow:        { name: 'Glow stick', kg: 0.03, stack: 6, tier: 'uncommon', tool: 'glow', burn: 900, text: 'Trigger: snap it. Fifteen minutes of green light, and it cannot be stopped. Leave them behind you, or throw them ahead.' },
  camera:      { name: 'Instant camera', kg: 0.6, stack: 1, tier: 'veryrare', tool: 'camera', text: 'Trigger: take a picture. Ten to a pack. Look at them well afterwards.' },
  photo:       { name: 'Photo', kg: 0.004, stack: 1, tool: 'photo', text: 'Hold it to a wall and let go: it stays there.' },
  water_cap:   { name: 'Bottle cap', kg: 0.002, stack: 6, text: 'Fits a water bottle.' }, almond_cap: { name: 'Metal cap', kg: 0.003, stack: 20, text: 'Smells of vanilla.' }, jug_cap: { name: 'Jug cap', kg: 0.005, stack: 20, text: 'Fits a water jug.' }, lid: { name: 'Tin lid', kg: 0.008, stack: 20, text: 'Sharp edge. No use for it.' },
  cracker:     { name: 'Cracker', kg: 0.006, stack: 1, eat: { hunger: 2.9, bites: 2, thirst: -0.6 }, text: 'One of forty-eight.' }, cookie: { name: 'Butter cookie', kg: 0.014, stack: 1, eat: { hunger: 2.5, bites: 2, thirst: -0.4, sanity: 0.3 }, text: 'A little stale, still good.' }, chip: { name: 'Corn crisp', kg: 0.003, stack: 1, eat: { hunger: 1.8, bites: 1, thirst: -0.8 }, text: 'Salt.' }, apricot: { name: 'Dried apricot', kg: 0.01, stack: 1, eat: { hunger: 3.4, bites: 2, thirst: -0.5 }, text: 'Chewy.' }, gauze: { name: 'Bandage', kg: 0.03, stack: 1, wrap: { health: 35, condition: 12 }, text: 'Wrap it round your other arm.' },
  pack:        { name: 'Canvas rucksack', kg: 1.4, stack: 1, tier: 'veryrare', pack: { slots: 30, carry: 45 }, text: 'Thirty places, room for forty-five kilos. Hold it over your shoulder to wear it.' }
};
export const SNACKS = ['bar', 'crisps', 'cookies', 'fruit'];
export const POCKETS = 8, BELT = 4;
export const NOTES = [
  'Day 3. The hum stops if you stand still long enough. Then it starts again and you realise it never stopped, you did.', 'If you can read this you are going the right way. I have also written this on the wrong way.', 'Counted the lamps. 412. Walked back. 409.', 'DO NOT sleep where the carpet is wet.',
  'Marta, I went on ahead. I will leave the doors open. I am not leaving you, I am going on ahead.', 'The water in the cooler is fine. I have been drinking from it for a week and I am fine.', 'There is a chair in a room with nothing else. It faces the corner. I turned it round. When I came back it faced the corner.', 'Inventory: 2 tins, 1 bottle (half), chalk, this pencil. Not enough. Enough for today.',
  'I measured the hallway with my shoes. 61 there, 58 back.', 'Someone is drawing maps. They are not wrong. They are just not of here any more.', 'Things I remember about outside: rain on a car. The smell of a garage. My sister’s phone number, all but one digit.', 'The machines take quarters. Do not ask me where the quarters come from.',
  'It is always about four in the afternoon in here.', 'Turn left at every opening and you come back to this note. I have checked eleven times.', 'Heard someone two rooms over. Called out. They called out the same thing.', 'Rule 1: write down where the water is. Rule 2: write down where you wrote it down.',
  'I found my own handwriting today. I do not remember this corridor.', 'Rest when you are not tired yet. When you are tired it is too late to be careful.', 'To whoever took the rucksack: good. Use it.', 'There used to be a door here.'
];
