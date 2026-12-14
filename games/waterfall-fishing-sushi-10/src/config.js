import { L, T, ORDER, variant } from '../../waterfall-fishing-sushi/src/config.js';
import { makeGoldenSchool } from './golden.js';
import { filletParts } from '../../waterfall-fishing-sushi/src/fillets.js';
import { makeCounter } from './counter.js';

L.start = [0.52, -4.06];
L.introFocus = [0.62, 0.8, -6.55];
L.stand = [-0.65, 1.78, L.stand[2], L.stand[3]];
L.staffPick = [-2.42, 5.72];
L.playerStandX = -0.22;
ORDER.splice(0, ORDER.length, 'staff', 'hire', 'belt');
L.pads.staff.c = [2.48, 3.82];
L.pads.staff.price = 200;
L.pads.hire.price = 420;
L.pads.belt.c = [-2.36, 0.30];
L.pads.belt.price = 600;
Object.assign(T, {
  netR: 3.05, catchDt: 0.56, haul: 3, goldYield: 3, goldReturn: 7,
  roastDt: 0.83,
  heroFishCap: [10, 13, 13], meatCap: [12, 14, 14], cutDt: 0.32,
  beltTravel: 1.1, cashOffset: 0.48, payDt: 0.047, need: [4, 5],
});
Object.assign(variant, { makeGoldenSchool, filletParts, makeCounter });
