import { L, T, variant } from '../../waterfall-fishing-sushi/src/config.js';
import { makeCarousel } from './carousel.js';
import { filletParts } from '../../waterfall-fishing-sushi/src/fillets.js';

L.start = [0.04, 2.25];
L.startHeading = -0.96;
L.introFocus = [0.53, 0.92, 4.84];
L.staffFocus = [0.1, 1, 4.55];
L.walk.yard[3] = 5.65;  // 留出回转台内侧一排的空间
L.grill = [3.24, 2.7];
L.grillBlock = [2.37, 4.05, 1.35, 4.04];
L.grillSpot = [1.50, 2.72];
L.pads.hire.price = 580;
L.pads.belt.c = [-2.36, 0.30];
L.pads.belt.price = 300;
L.pads.staff.c = [2.64, 4.87];
L.pads.staff.price = 500;
Object.assign(T, {
  starterPacks: 6, slots: 12, lap: 3.25,
  grillDt: 0.17, roastDt: 0.94, packPrice: 40,
  heroFishCap: [10, 14, 14], meatCap: [12, 14, 14],
  need: [4, 5], cashOffset: 0.47, staffSpeed: 6, staffCap: 4, payDt: 0.047,
});
Object.assign(variant, { makeCarousel, filletParts });
