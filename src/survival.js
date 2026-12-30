// The body's needs. All rates are in config.js, per in-game hour; nothing here draws anything.
import { NEEDS, DIFF } from './config.js';
export const freshBody = () => ({ health: 100, hunger: NEEDS.hungerStart, thirst: NEEDS.thirstStart, stamina: 100, fatigue: NEEDS.fatigueStart, sanity: 92, condition: 100, stomach: [], t: 0, ate: 0, drank: 0, slept: 0, dist: 0, died: 0, miles: {}, places: 0 });
const cl = v => Math.max(0, Math.min(100, v)), ramp = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)));
export class Survival {
  constructor(b, diff) { this.b = { ...freshBody(), ...b }; this.setDiff(diff); this.warned = {}; this.sprint = false; this.windedT = 0; }
  setDiff(d) { this.diff = d; this.D = DIFF[d] || DIFF.standard; }
  // secs: in-game seconds; real: real seconds; e: { light 0..1.5, rest 0..1, sleep, near (others close by), walking, sprinting }
  tick(secs, real, e) {
    const b = this.b, D = this.D, h = secs / 3600, N = NEEDS, slow = e.sleep ? N.sleepNeed : 1; b.t += secs; b.ate += secs; b.drank += secs; b.slept = e.sleep ? 0 : b.slept + secs;
    b.hunger = cl(b.hunger + h * N.hunger * D.need * slow * (e.sprinting ? N.sprintHunger : 1)); b.thirst = cl(b.thirst + h * N.thirst * D.need * slow * (e.sprinting ? N.sprintThirst : 1));
    for (let i = b.stomach.length - 1; i >= 0; i--) { const s = b.stomach[i], n = Math.min(s.left, secs); const k = n / s.over; b.hunger = cl(b.hunger - s.hunger * k); b.thirst = cl(b.thirst - s.thirst * k); s.left -= n; if (s.left <= 0.01) b.stomach.splice(i, 1); }
    if (e.sleep) b.fatigue = cl(b.fatigue - h * N.sleepRate * e.rest * D.recover); else if (e.rest > 0) b.fatigue = Math.max(Math.min(b.fatigue, 20), cl(b.fatigue - h * N.restRate * e.rest * D.recover)); else b.fatigue = cl(b.fatigue + h * N.fatigue * D.need);
    const hs = ramp(b.hunger, N.severe, 100), ts = ramp(b.thirst, N.severe, 100), fs = ramp(b.fatigue, 70, 100), bad = Math.max(hs, ts, fs * .7, ramp(100 - b.health, 40, 100) * .8);
    b.condition = cl(b.condition + h * (bad > 0.05 ? -N.condition.down * (0.4 + bad * 1.6) * D.harm : N.condition.up * D.recover * (b.hunger < N.warn && b.thirst < N.warn ? 1 : .35)));
    const St = N.stamina, weak = (1 - .55 * hs) * (1 - .6 * ts) * (1 - .55 * fs) * (.45 + .55 * b.condition / 100); if (e.sprinting) b.stamina = cl(b.stamina - real * St.sprint * (1 + .8 * (1 - weak))); else b.stamina = cl(Math.min(b.stamina + real * (e.walking ? St.walkRegen : St.regen) * weak, 100)); if (b.fatigue >= 99.9 && !e.sleep && !(e.rest > 0)) b.stamina = cl(b.stamina - real * (N.spent + (St.regen + 1) * weak)); if (b.stamina <= 0.5) this.windedT = 4; else this.windedT = Math.max(0, this.windedT - real);
    let dh = 0; if (b.thirst > 97) dh -= N.dehydrate * ramp(b.thirst, 97, 100) * D.harm; if (b.hunger > 97) dh -= N.starve * ramp(b.hunger, 97, 100) * D.harm; if (dh === 0 && b.hunger < N.severe && b.thirst < N.severe) dh = N.healthHeal * D.recover * (e.rest > 0 || e.sleep ? 2 : 1) * (b.condition / 100); b.health = cl(b.health + dh * h);
    const sn = N.sanity; let ds = 0; const dark = ramp(.22 - e.light, 0, .2); ds -= sn.dark * dark; if (fs > 0) ds -= sn.tired * fs; if (e.near) ds += sn.company; else ds -= sn.alone; if (e.sleep || e.rest > 0) ds += sn.rest * (e.sleep ? .6 : 1) * e.rest; else if (dark === 0 && b.sanity < 60) ds += sn.calm * .4; b.sanity = cl(b.sanity + ds * h * (ds < 0 ? D.harm : D.recover));
    return b.health <= 0;
  }
  canSprint() { return this.b.stamina > 4 && this.windedT <= 0; }
  jump() { if (this.b.stamina < NEEDS.stamina.jump) return false; this.b.stamina -= NEEDS.stamina.jump; return true; }
  pace() { const b = this.b, N = NEEDS; return 1 - .10 * ramp(b.thirst, N.severe, 100) - .08 * ramp(b.hunger, N.severe, 100) - .10 * ramp(b.fatigue, 82, 100) - .10 * ramp(60 - b.condition, 0, 50); }
  eat(hunger, thirst, sanity = 0) { const b = this.b; b.stomach.push({ hunger: hunger * .7, thirst: 0, left: 900, over: 900 }); b.hunger = cl(b.hunger - hunger * .3); b.thirst = cl(b.thirst - thirst); b.sanity = cl(b.sanity + sanity); b.ate = 0; }
  drink(thirst, sanity = 0, hunger = 0) { const b = this.b; b.thirst = cl(b.thirst - thirst); b.sanity = cl(b.sanity + sanity); b.hunger = cl(b.hunger - hunger); b.drank = 0; }
  heal(h, c) { const b = this.b; b.health = cl(b.health + h); b.condition = cl(b.condition + c); }
  word(k) { const v = this.b[k]; const T = { hunger: [[NEEDS.notice, 'Not hungry'], [25, 'A little hungry'], [NEEDS.warn, 'Hungry'], [NEEDS.severe, 'Very hungry'], [NEEDS.danger, 'Weak with hunger'], [101, 'Starving']], thirst: [[NEEDS.notice, 'Not thirsty'], [25, 'Dry mouth'], [NEEDS.warn, 'Thirsty'], [NEEDS.severe, 'Very thirsty'], [NEEDS.danger, 'Dizzy with thirst'], [101, 'Dehydrated']], fatigue: [[20, 'Awake'], [45, 'A little tired'], [68, 'Tired'], [85, 'Very tired'], [101, 'Exhausted']], stamina: [[12, 'Out of breath'], [45, 'Breathing hard'], [80, 'Steady'], [101, 'Fresh']], sanity: [[18, 'Not sure what is real'], [40, 'Unsettled'], [70, 'Uneasy'], [101, 'Calm']], health: [[20, 'In a bad way'], [50, 'Hurt'], [80, 'Aching'], [101, 'Unhurt']], condition: [[25, 'Failing'], [50, 'Weak'], [78, 'Worn'], [101, 'Good']] }[k]; for (const [m, w] of T) if (v < m || m === 101) return w; return ''; }
  warnings() {                                                                    // each level is told once, and again only after it was better in between
    const out = [], lv = { thirst: [[NEEDS.notice, 'Your mouth is a little dry.'], [NEEDS.warn, 'You are thirsty.'], [NEEDS.severe, 'You need water soon.'], [NEEDS.danger, 'You need water now.']], hunger: [[NEEDS.notice + 1, 'You could eat something.'], [NEEDS.warn, 'You are hungry.'], [NEEDS.severe, 'You need to eat soon.'], [NEEDS.danger, 'You are getting weak. Eat.']], fatigue: [[45, 'You are getting tired.'], [70, 'You should find somewhere to lie down.'], [88, 'You can hardly keep your eyes open.'], [99.9, 'You have nothing left. Sleep.']] };
    for (const k in lv) { let n = 0; lv[k].forEach(([m], i) => { if (this.b[k] >= m) n = i + 1; }); const w = this.warned[k] || 0; if (n > w) out.push({ k, n, text: lv[k][n - 1][1], serious: n >= 3 }); if (n > w || (n < w && this.b[k] < lv[k][w - 1][0] - 6)) this.warned[k] = n; }
    if (this.b.health < 35 && !this.warned.health) { this.warned.health = 1; out.push({ k: 'health', n: 3, text: 'You are badly hurt.', serious: true }); } if (this.b.health > 50) this.warned.health = 0; return out;
  }
}
